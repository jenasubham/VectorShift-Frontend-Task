import { BaseNode } from './BaseNode';
import { theme } from '../theme';
import { useStore } from '../store';

// LLM icon
const LLMIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
  </svg>
);

export const LLMNode = ({ id, data }) => {
  const deleteNode = useStore(state => state.deleteNode);
  
  const handles = [
    { type: 'target', id: 'system', style: { top: '35%' } },
    { type: 'target', id: 'prompt', style: { top: '65%' } },
    { type: 'source', id: 'response' }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      icon={LLMIcon}
      handles={handles}
      nodeType="llm"
      width={140}
      minHeight={70}
      onDelete={deleteNode}
    >
      <div style={{ 
        fontSize: theme.typography.fontSize.xs, 
        color: theme.colors.gray[600],
        textAlign: 'center',
        fontStyle: 'italic',
        lineHeight: theme.typography.lineHeight.relaxed,
      }}>
        Language Model
      </div>
    </BaseNode>
  );
};