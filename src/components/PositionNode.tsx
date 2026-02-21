// src/components/PositionNode.tsx
'use client';

import { useState, useEffect, useMemo } from 'react';
import { 
  Text, 
  Button, 
  ActionIcon, 
  Menu, 
  Box, 
  useMantineTheme,
  Group,
  Badge,
  Flex
} from '@mantine/core';
import { 
  IconChevronDown, 
  IconChevronRight, 
  IconEdit, 
  IconTrash, 
  IconX
} from '@tabler/icons-react';
import { Position } from '@/types/position';
import { useMediaQuery } from '@mantine/hooks';

interface PositionNodeProps {
  node: Position;
  expanded: string[];
  onToggle: (id: string) => void;
  onEdit: (position: Position) => void;
  onDelete: (position: Position) => void;
}

export function PositionNode({
  node,
  expanded,
  onToggle,
  onEdit,
  onDelete
}: PositionNodeProps) {
  const theme = useMantineTheme();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Handle initial expansion state
  useEffect(() => {
    setIsExpanded(expanded.includes(node.id));
  }, [expanded, node.id]);

  const toggle = () => {
    onToggle(node.id);
    setIsExpanded(!isExpanded);
  };

  const handleEdit = () => {
    onEdit(node);
    setIsEditing(true);
  };

  const handleDelete = () => {
    onDelete(node);
  };

  const handleMouseEnter = () => {
    setShowActions(true);
  };

  const handleMouseLeave = () => {
    setShowActions(false);
  };

  const hasChildren = node.children && node.children.length > 0;

  return (
    <div 
      onMouseEnter={handleMouseEnter} 
      onMouseLeave={handleMouseLeave}
      className="group"
    >
      <Box 
        className="rounded-lg p-3 transition-colors hover:bg-teal-500/10"
        style={{ 
          borderLeft: `3px solid ${theme.colors.brand[5]}`,
          marginLeft: isMobile ? '0' : '1rem'
        }}
      >
        <Flex align="center" justify="space-between">
          <Flex align="center" gap="xs">
            {hasChildren && (
              <ActionIcon 
                variant="subtle" 
                color="teal"
                onClick={toggle}
                size="sm"
                aria-label={isExpanded ? "Collapse" : "Expand"}
              >
                {isExpanded ? <IconChevronDown size={16} /> : <IconChevronRight size={16} />}
              </ActionIcon>
            )}
            
            <Text fw={600} size="sm" className="max-w-xs truncate text-slate-100">
              {node.title}
            </Text>
            
            {node.description && (
              <Badge 
                variant="light" 
                color="teal" 
                size="xs"
                className="hidden md:block"
              >
                {node.description}
              </Badge>
            )}
          </Flex>
          
          <Group gap="xs">
            {showActions && (
              <>
                <ActionIcon 
                  variant="subtle" 
                  color="teal"
                  onClick={handleEdit}
                  size="sm"
                  aria-label="Edit position"
                >
                  <IconEdit size={16} />
                </ActionIcon>
                <ActionIcon 
                  variant="subtle" 
                  color="red"
                  onClick={handleDelete}
                  size="sm"
                  aria-label="Delete position"
                >
                  <IconTrash size={16} />
                </ActionIcon>
              </>
            )}
          </Group>
        </Flex>
        
        {isExpanded && hasChildren && (
          <Box 
            mt={8}
            style={{ 
              marginLeft: isMobile ? '0' : '1rem',
              paddingLeft: isMobile ? '0' : '1.5rem'
            }}
          >
            {node.children?.map(child => (
              <PositionNode 
                key={child.id} 
                node={child} 
                expanded={expanded} 
                onToggle={onToggle}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </Box>
        )}
      </Box>
    </div>
  );
}