// src/components/PositionForm.tsx
'use client';

import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { 
  Button, 
  TextInput, 
  NativeSelect,
  Textarea, 
  Group, 
  Title, 
  Alert,
  LoadingOverlay,
  Box,
  Text
} from '@mantine/core';
import { IconCheck, IconX, IconLoader, IconArrowBack } from '@tabler/icons-react';
import { Position } from '@/types/position';
import { usePositions } from '@/hooks/usePositions';
import { createPosition, updatePosition } from '@/api/positions';
import { useQueryClient } from '@tanstack/react-query';
import { POSITION_PARENT_OPTIONS_QUERY_KEY } from '@/hooks/usePositions';

const schema = yup.object({
  title: yup
    .string()
    .required('Position title is required')
    .matches(
      /^[a-zA-Z0-9\s\-_]+$/,  // Allows: letters, numbers, spaces, hyphens, underscores
      'Only letters, numbers, spaces, hyphens (-), and underscores (_) are allowed'
    )
    .min(2, 'Title must be at least 2 characters')
    .max(100, 'Title cannot exceed 100 characters'),
    
  description: yup
    .string()
    .default('')
    .max(200, 'Description cannot exceed 200 characters')
    .matches(
      /^[a-zA-Z0-9\s\.\,\!\?\-\_]*$/,  
      'Only letters, numbers, spaces, and basic punctuation are allowed'
    ),
    
  parentId: yup.string().nullable().default(null),
});

type FormValues = yup.InferType<typeof schema>;

interface PositionFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
  initialValues?: Partial<Position>;
  isLoading?: boolean;
}

export default function PositionForm({
  onSuccess,
  onCancel,
  initialValues,
  isLoading = false
}: PositionFormProps) {
  const queryClient = useQueryClient();
  const { positions } = usePositions();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isEditing, setIsEditing] = useState(!!initialValues);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: initialValues?.title ?? '',
      description: initialValues?.description ?? '',
      parentId: initialValues?.parentId ?? null,
    }
  });

  useEffect(() => {
    if (initialValues) {
      setIsEditing(true);
      reset({
        title: initialValues.title || '',
        description: initialValues.description || '',
        parentId: initialValues.parentId || null,
      });
    } else {
      setIsEditing(false);
      reset({
        title: '',
        description: '',
        parentId: null,
      });
    }
  }, [initialValues, reset]);

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    setSubmitError(null);

    setSubmitSuccess(false);

    try {
      if (isEditing && initialValues?.id) {
        await updatePosition(initialValues.id, {
          title: data.title,
          description: data.description || undefined,
          parentId: data.parentId || null,
        });
      } else {
        await createPosition({
          title: data.title,
          description: data.description || undefined,
          parentId: data.parentId || null,
        });
      }
      await queryClient.invalidateQueries({
        queryKey: POSITION_PARENT_OPTIONS_QUERY_KEY,
      });
      
      setSubmitSuccess(true);
      reset({
        title: '',
        description: '',
        parentId: null,
      });
      setTimeout(() => {
        setSubmitSuccess(false);
        onSuccess?.();
      }, 800);
    } catch (error) {
      setSubmitError('Failed to save position. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const parentCandidates =
    initialValues?.id != null
      ? positions?.filter((p) => p.id !== initialValues.id) ?? []
      : positions ?? [];

  const parentOptions = [
    { value: '', label: 'No Parent (Root Position)' },
    ...parentCandidates.map((pos) => ({
      value: pos.id,
      label: pos.title,
    })),
  ];

  return (
    <Box pos="relative">
      {isLoading && <LoadingOverlay visible />}
      
      <div className="space-y-4">
        <div>
          <Title order={3} fw={600} className="text-slate-100">
            {isEditing ? 'Edit Position' : 'Add New Position'}
          </Title>
          <Text c="dimmed" size="sm" className="text-slate-400">
            {isEditing 
              ? 'Update the position details below' 
              : 'Create a new position in your organization structure'}
          </Text>
        </div>

        {submitSuccess && (
          <Alert 
            icon={<IconCheck size={16} />} 
            color="green" 
            title="Success"
            className="mb-4"
          >
            {isEditing ? 'Position updated successfully!' : 'Position created successfully!'}
          </Alert>
        )}

        {submitError && (
          <Alert 
            icon={<IconX size={16} />} 
            color="red" 
            title="Error"
            className="mb-4"
          >
            {submitError}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <TextInput
            label="Position Title"
            placeholder="fill inthe name of the role"
            {...register('title')}
            error={errors.title?.message}
            required
            disabled={isSubmitting}
          />

          <Textarea
            label="Description:"
            description={`${watch('description')?.length ?? 0}/200 characters. Optional.`}
            placeholder="Describe the role and responsibilities"
            {...register('description')}
            error={errors.description?.message}
            disabled={isSubmitting}
            minRows={3}
            maxRows={5}
          />

          <Controller
            name="parentId"
            control={control}
            render={({ field }) => (
              <NativeSelect
                label="Reporting To:"
                data={parentOptions}
                value={field.value ?? ''}
                onChange={(e) => field.onChange(e.target.value || null)}
                disabled={isSubmitting}
                error={errors.parentId?.message}
                rightSection={null} 
                className="[&_select]:bg-[var(--app-surface)] [&_select]:text-slate-100 [&_select]:border-[var(--app-border)] [&_select]:appearance-none"              />
            )}
          />

          <Group justify="flex-end" mt="md">
            {onCancel && (
              <Button 
                variant="subtle" 
                color="gray" 
                onClick={onCancel}
                leftSection={<IconArrowBack size={16} />}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            )}
            <Button 
              type="submit" 
              color="teal"
              loading={isSubmitting}
              leftSection={isSubmitting ? <IconLoader size={16} /> : undefined}
            >
              {isEditing ? 'Update Position' : 'Create Position'}
            </Button>
          </Group>
        </form>
      </div>
    </Box>
  );
}