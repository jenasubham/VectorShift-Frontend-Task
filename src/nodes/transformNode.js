import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Select, Label } from '../components/StyledComponents';
import { useStore } from '../store';

// Transform icon
const TransformIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="16,3 21,3 21,8"/>
    <line x1="4" y1="20" x2="21" y2="3"/>
    <polyline points="21,16 21,21 16,21"/>
    <line x1="15" y1="15" x2="21" y2="21"/>
    <line x1="4" y1="4" x2="9" y2="9"/>
  </svg>
);

export const TransformNode = ({ id, data }) => {
  const [transform, setTransform] = useState(data?.transform || 'uppercase');
  const deleteNode = useStore(state => state.deleteNode);

  const handles = [
    { type: 'target', id: 'input' },
    { type: 'source', id: 'output' }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      icon={TransformIcon}
      handles={handles}
      nodeType="transform"
      width={160}
      minHeight={90}
      onDelete={deleteNode}
    >
      <div>
        <Label size="xs">Transform</Label>
        <Select 
          value={transform} 
          onChange={(e) => setTransform(e.target.value)}
          size="sm"
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="reverse">Reverse</option>
          <option value="trim">Trim</option>
        </Select>
      </div>
    </BaseNode>
  );
};