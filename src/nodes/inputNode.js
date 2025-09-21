import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Input, Select, Label } from '../components/StyledComponents';
import { useStore } from '../store';

// Input icon
const InputIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 12l2 2 4-4"/>
    <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"/>
    <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"/>
  </svg>
);

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');
  const deleteNode = useStore(state => state.deleteNode);

  const handles = [
    { type: 'source', id: 'value' }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      icon={InputIcon}
      handles={handles}
      nodeType="input"
      width={160}
      minHeight={90}
      onDelete={deleteNode}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div>
          <Label size="xs">Name</Label>
          <Input 
            type="text" 
            value={currName} 
            onChange={(e) => setCurrName(e.target.value)}
            size="sm"
          />
        </div>
        <div>
          <Label size="xs">Type</Label>
          <Select 
            value={inputType} 
            onChange={(e) => setInputType(e.target.value)}
            size="sm"
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </Select>
        </div>
      </div>
    </BaseNode>
  );
};