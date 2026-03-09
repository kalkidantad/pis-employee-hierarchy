// PositionNode component renders correctly
// Conditional UI logic (expand icon visibility)
// Accessibility attributes (aria-labels)
// Props are handled properly



// import { render } from '@testing-library/react';
// import { screen } from '@testing-library/dom';
import { PositionNode } from '../PositionNode';
import { Position } from '@/types/position';
import { render, screen } from '@/test-utils'; 

describe('PositionNode', () => {
  const mockProps = {
    expanded: [],
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn(),
  };

  test('renders position title', () => {
    const node: Position = {
      id: '1',
      title: 'CEO',
      description: 'Chief Executive Officer',
      children: [],
    };

    render(<PositionNode node={node} {...mockProps} />);
    
    expect(screen.getByText('CEO')).toBeInTheDocument();
  });

  test('does not show expand icon when no children', () => {
    const node: Position = {
      id: '1',
      title: 'Intern',
      children: [],
    };

    render(<PositionNode node={node} {...mockProps} />);
    
    expect(screen.queryByLabelText('Expand')).not.toBeInTheDocument();
  });
});