import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Select, Label } from '../components/StyledComponents';
import { useStore } from '../store';

// Calculator icon (different from delete X)
const MathIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="3" width="16" height="18" rx="2" ry="2"/>
    <line x1="8" y1="9" x2="16" y2="9"/>
    <line x1="8" y1="13" x2="16" y2="13"/>
    <line x1="12" y1="17" x2="12" y2="17"/>
  </svg>
);

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || 'add');
  const deleteNode = useStore(state => state.deleteNode);

  const handles = [
    { type: 'target', id: 'a', style: { top: '30%' } },
    { type: 'target', id: 'b', style: { top: '70%' } },
    { type: 'source', id: 'result' }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Math"
      icon={MathIcon}
      handles={handles}
      nodeType="math"
      width={160}
      minHeight={90}
      onDelete={deleteNode}
    >
      <div>
        <Label size="xs">Operation</Label>
        <Select 
          value={operation} 
          onChange={(e) => setOperation(e.target.value)}
          size="sm"
        >
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </Select>
      </div>
    </BaseNode>
  );
};