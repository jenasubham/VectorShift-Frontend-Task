import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Select, Label } from '../components/StyledComponents';
import { useStore } from '../store';

// Filter icon
const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/>
  </svg>
);

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'contains');
  const deleteNode = useStore(state => state.deleteNode);

  const handles = [
    { type: 'target', id: 'input' },
    { type: 'source', id: 'output' }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      icon={FilterIcon}
      handles={handles}
      nodeType="filter"
      width={160}
      minHeight={90}
      onDelete={deleteNode}
    >
      <div>
        <Label size="xs">Condition</Label>
        <Select 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)}
          size="sm"
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="startsWith">Starts With</option>
        </Select>
      </div>
    </BaseNode>
  );
};