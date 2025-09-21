import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import { TextParser } from '../utils/textParser';
import { theme } from '../theme';
import { useStore } from '../store';

// Text icon
const TextIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14,2 14,8 20,8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10,9 9,9 8,9"/>
  </svg>
);

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [nodeSize, setNodeSize] = useState({ width: 200, height: 120 });
  const [isValid, setIsValid] = useState(true);
  const textareaRef = useRef(null);
  const deleteNode = useStore(state => state.deleteNode);

  useEffect(() => {
    try {
      const detectedVariables = TextParser.extractVariables(currText);
      setVariables(detectedVariables);
      setIsValid(true);
      
      const dimensions = TextParser.calculateTextDimensions(currText);
      const extraHeight = detectedVariables.length > 0 ? 30 : 0;
      setNodeSize({
        width: Math.min(dimensions.width, 300),
        height: Math.min(dimensions.height + extraHeight, 200)
      });
    } catch (error) {
      setIsValid(false);
    }
  }, [currText]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  // Fixed handle positioning - properly spaced along the left border
  const handles = [
    ...variables.map((variable, index) => ({
      type: 'target',
      id: variable,
      style: { 
        top: variables.length === 1 ? '50%' : `${25 + (index * (50 / Math.max(1, variables.length - 1)))}%`,
        left: '-8px',
        transform: 'translateY(-50%)'
      }
    })),
    {
      type: 'source',
      id: 'output',
      style: { 
        right: '-8px', 
        top: '50%',
        transform: 'translateY(-50%)'
      }
    }
  ];

  const textareaStyle = {
    width: '100%',
    minHeight: '50px',
    maxHeight: '120px',
    padding: theme.spacing[2],
    border: `1px solid ${isValid ? theme.colors.gray[300] : theme.colors.error}`,
    borderRadius: theme.borderRadius.md,
    fontSize: theme.typography.fontSize.xs,
    fontFamily: 'Monaco, Consolas, "Courier New", monospace',
    backgroundColor: theme.colors.white,
    color: theme.colors.gray[900],
    resize: 'none',
    outline: 'none',
    overflow: 'auto',
    lineHeight: theme.typography.lineHeight.normal,
    transition: 'all 0.2s ease-in-out',
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      icon={TextIcon}
      handles={handles}
      nodeType="text"
      width={nodeSize.width}
      height={nodeSize.height}
      onDelete={deleteNode}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing[2] }}>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          style={textareaStyle}
          placeholder="Enter text with {{variables}}"
          onFocus={(e) => {
            e.target.style.borderColor = isValid ? theme.colors.primary : theme.colors.error;
            e.target.style.boxShadow = `0 0 0 3px ${isValid ? theme.colors.primary : theme.colors.error}20`;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = isValid ? theme.colors.gray[300] : theme.colors.error;
            e.target.style.boxShadow = 'none';
          }}
        />
        
        {variables.length > 0 && (
          <div style={{
            fontSize: theme.typography.fontSize.xs,
            color: theme.colors.gray[600],
          }}>
            <div style={{ 
              display: 'flex',
              flexWrap: 'wrap',
              gap: '2px',
            }}>
              {variables.map((variable) => (
                <span 
                  key={variable} 
                  style={{
                    backgroundColor: theme.colors.indigo[100],
                    color: theme.colors.primaryDark,
                    padding: '1px 4px',
                    borderRadius: theme.borderRadius.sm,
                    fontSize: '10px',
                    fontWeight: theme.typography.fontWeight.medium,
                    border: `1px solid ${theme.colors.primary}`,
                  }}
                >
                  {variable}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </BaseNode>
  );
};