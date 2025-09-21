import { BaseNode } from './BaseNode';
import { theme } from '../theme';
import { useStore } from '../store';

// Conditional icon
const ConditionalIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 12l2 2 4-4"/>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

export const ConditionalNode = ({ id, data }) => {
  const deleteNode = useStore(state => state.deleteNode);
  
  const handles = [
    { type: 'target', id: 'condition' },
    { type: 'target', id: 'input', style: { top: '70%' } },
    { type: 'source', id: 'true', style: { top: '30%' } },
    { type: 'source', id: 'false', style: { top: '70%' } }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Conditional"
      icon={ConditionalIcon}
      handles={handles}
      nodeType="conditional"
      width={160}
      minHeight={90}
      onDelete={deleteNode}
    >
      <div style={{ 
        fontSize: theme.typography.fontSize.xs, 
        color: theme.colors.gray[600],
        textAlign: 'center',
        fontStyle: 'italic',
        lineHeight: theme.typography.lineHeight.relaxed,
      }}>
        Routes input based on condition
      </div>
    </BaseNode>
  );
};