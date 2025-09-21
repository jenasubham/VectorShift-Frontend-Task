import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { Input, Select, Label } from '../components/StyledComponents';
import { useStore } from '../store';

// Output icon
const OutputIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 18l6-6-6-6"/>
  </svg>
);

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');
  const deleteNode = useStore(state => state.deleteNode);

  const handles = [
    { type: 'target', id: 'value' }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      icon={OutputIcon}
      handles={handles}
      nodeType="output"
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
            value={outputType} 
            onChange={(e) => setOutputType(e.target.value)}
            size="sm"
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </Select>
        </div>
      </div>
    </BaseNode>
  );
};