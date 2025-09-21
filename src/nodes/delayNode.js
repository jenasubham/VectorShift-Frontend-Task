import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Input, Label } from '../components/StyledComponents';
import { useStore } from '../store';

// Delay icon
const DelayIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12,6 12,12 16,14"/>
  </svg>
);

export const DelayNode = ({ id, data }) => {
  const [seconds, setSeconds] = useState(data?.seconds || 1);
  const deleteNode = useStore(state => state.deleteNode);

  const handles = [
    { type: 'target', id: 'input' },
    { type: 'source', id: 'output' }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Delay"
      icon={DelayIcon}
      handles={handles}
      nodeType="delay"
      width={160}
      minHeight={90}
      onDelete={deleteNode}
    >
      <div>
        <Label size="xs">Seconds</Label>
        <Input 
          type="number" 
          value={seconds} 
          onChange={(e) => setSeconds(e.target.value)}
          size="sm"
          min="0"
          step="0.1"
        />
      </div>
    </BaseNode>
  );
};