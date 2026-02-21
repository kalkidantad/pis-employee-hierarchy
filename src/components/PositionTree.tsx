// src/components/PositionTree.tsx
'use client';

import { useState, useEffect, useMemo } from 'react';
import { 
  Text, 
  Button, 
  ActionIcon, 
  Menu, 
  Box, 
  ScrollArea, 
  Title, 
  Group, 
  Badge,
  Loader,
  Alert
} from '@mantine/core';
import { 
  IconChevronDown, 
  IconChevronRight, 
  IconEdit, 
  IconTrash, 
  IconPlus, 
  IconRefresh,
  IconX
} from '@tabler/icons-react';
import { PositionNode } from '@/components/PositionNode';
import { Position } from '@/types/position';
import { usePositions } from '@/hooks/usePositions';
import { deletePositionById } from '@/api/positions';
import PositionForm from '@/components/PositionForm';

interface PositionTreeProps {
  showAddButton?: boolean;
}

export function PositionTree({ showAddButton = true }: PositionTreeProps) {
  const { positions, isLoading, isError, refetch } = usePositions();
  const [expanded, setExpanded] = useState<string[]>([]);
  const [editingPosition, setEditingPosition] = useState<Position | null>(null);
  const [deletePosition, setDeletePosition] = useState<Position | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState(false);
  const [editingForm, setEditingForm] = useState<Partial<Position> | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  

  // Transform positions into a tree structure
  const tree = useMemo(() => {
    if (!positions) return [];
    
    const map = new Map<string, Position>();
    const roots: Position[] = [];
    
    // Create a map of all positions
    positions.forEach(position => {
      map.set(position.id, { ...position, children: [] });
    });
    
    // Build the tree structure
    positions.forEach(position => {
      const node = map.get(position.id);
      if (node) {
        if (position.parentId && map.has(position.parentId)) {
          const parent = map.get(position.parentId);
          if (parent) {
            parent.children?.push(node);
          }
        } else {
          roots.push(node);
        }
      }
    });
    
    return roots;
  }, [positions]);

  const toggleExpand = (id: string) => {
    setExpanded(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleEdit = (position: Position) => {
    setEditingPosition(position);
    setEditingForm({
      id: position.id,
      title: position.title,
      description: position.description,
      parentId: position.parentId
    });
    setIsEditing(true);
  };

  const handleDelete = (position: Position) => {
    setDeletePosition(position);
    setDeleteConfirmation(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletePosition) return;
    setIsDeleting(true);
    try {
      await deletePositionById(deletePosition.id);
      setDeleteConfirmation(false);
      setDeletePosition(null);
      refetch();
    } catch {
      setFormError('Failed to delete position.');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCancelDelete = () => {
    setDeleteConfirmation(false);
    setDeletePosition(null);
    setFormError(null);
  };

  const handleEditSuccess = () => {
    setIsEditing(false);
    setEditingForm(null);
    setEditingPosition(null);
    refetch();
  };

  const handleAddSuccess = () => {
    setIsAdding(false);
    refetch();
  };

  if (isError) {
    return (
      <Alert 
        color="red" 
        title="Error" 
        icon={<IconRefresh size={18} />}
        className="mb-4"
      >
        <p className="mb-3">Failed to load positions. Please try again.</p>
        <Button variant="light" color="red" size="sm" leftSection={<IconRefresh size={16} />} onClick={() => refetch()}>
          Retry
        </Button>
      </Alert>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <Title order={2} fw={600} className="text-slate-100">Organization Structure</Title>
        {showAddButton && (
          <Button 
            variant="outline" 
            color="teal" 
            leftSection={<IconPlus size={18} />}
            onClick={() => setIsAdding(true)}
            loading={isAdding}
          >
            Add Position
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader size="lg" />
        </div>
      ) : tree.length === 0 ? (
        <div className="py-12 text-center">
          <IconPlus size={64} className="mx-auto mb-4 text-slate-500" />
          <Title order={3} className="mb-2 text-slate-200">No positions created yet</Title>
          <Text color="dimmed" className="mb-4 text-slate-400">Add your first position to get started</Text>
          {showAddButton && (
            <Button 
              variant="outline" 
              color="teal" 
              leftSection={<IconPlus size={18} />}
              onClick={() => setIsAdding(true)}
              loading={isAdding}
            >
              Add First Position
            </Button>
          )}
        </div>
      ) : (
        <div className="space-y-1">
          <ScrollArea type="auto" h={500} offsetScrollbars>
            <div className="space-y-4">
              {tree.map(position => (
                <PositionNode
                  key={position.id}
                  node={position}
                  expanded={expanded}
                  onToggle={toggleExpand}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </ScrollArea>
        </div>
      )}

      {/* Add Position Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <Title order={3} className="text-slate-100">Add New Position</Title>
              <Button variant="subtle" color="gray" onClick={() => setIsAdding(false)}>
                <IconX size={20} />
              </Button>
            </div>
            <div style={{ overflow: 'visible' }}>
              <PositionForm 
                onSuccess={handleAddSuccess}
                onCancel={() => setIsAdding(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Position Modal */}
      {isEditing && editingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <Title order={3} className="text-slate-100">Edit Position</Title>
              <Button variant="subtle" color="gray" onClick={() => setIsEditing(false)}>
                <IconX size={20} />
              </Button>
            </div>
            <div style={{ overflow: 'visible' }}>
              <PositionForm 
                initialValues={editingForm}
                onSuccess={handleEditSuccess}
                onCancel={() => {
                  setIsEditing(false);
                  setEditingForm(null);
                  setEditingPosition(null);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirmation && deletePosition && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl border border-[var(--app-border)] bg-[var(--app-surface)] p-6 shadow-2xl">
            <Title order={3} className="mb-4 text-slate-100">Confirm Deletion</Title>
            {formError && (
              <Alert color="red" title="Error" className="mb-4">
                {formError}
              </Alert>
            )}
            <Text className="mb-4 text-slate-300">
              Are you sure you want to delete <strong>{deletePosition.title}</strong>? 
              This action cannot be undone.
            </Text>
            <div className="flex justify-end gap-2">
              <Button variant="subtle" color="gray" onClick={handleCancelDelete}>
                Cancel
              </Button>
              <Button 
                color="red" 
                onClick={handleConfirmDelete}
                loading={isDeleting}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}