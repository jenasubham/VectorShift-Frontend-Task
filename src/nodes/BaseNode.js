import { useState } from 'react';
import { Handle, Position } from 'reactflow';
import { theme } from '../theme';

// Delete icon
const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

export const BaseNode = ({ 
  id, 
  data, 
  title,
  icon: Icon,
  children,
  handles = [],
  width = 180,
  height = 'auto',
  minHeight = 80,
  nodeType = 'default',
  style = {},
  onDelete,
  selected = false
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const defaultStyle = {
    width,
    minHeight,
    height,
    border: `2px solid ${selected ? theme.colors.primaryDark : theme.colors.primary}`,
    borderWidth: selected ? '3px' : '2px',
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.white,
    boxShadow: isHovered ? theme.shadows.lg : theme.shadows.md,
    transition: 'all 0.2s ease-in-out',
    fontFamily: theme.typography.fontFamily,
    position: 'relative',
    overflow: 'visible',
    padding: theme.spacing[2],
    ...style
  };

  const headerStyle = {
    backgroundColor: theme.colors.indigo[100],
    color: theme.colors.primaryDark,
    padding: `${theme.spacing[2]} ${theme.spacing[3]}`,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.semibold,
    textAlign: 'left',
    lineHeight: theme.typography.lineHeight.tight,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    borderRadius: theme.borderRadius.md,
    margin: `-${theme.spacing[1]}`,
    marginBottom: theme.spacing[2],
    border: `1px solid ${theme.colors.indigo[200]}`,
  };

  const titleContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing[2],
  };

  const deleteButtonStyle = {
    background: 'none',
    border: 'none',
    color: theme.colors.primaryDark,
    cursor: 'pointer',
    padding: theme.spacing[1],
    borderRadius: theme.borderRadius.sm,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease-in-out',
    opacity: 0.7,
  };

  const contentStyle = {
    minHeight: '40px',
    backgroundColor: theme.colors.white,
  };

  // New handle design: white circle with light indigo border and dark indigo center
  const handleStyle = {
    width: '16px',
    height: '16px',
    border: `2px solid ${theme.colors.primary}`,
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.full,
    transition: 'all 0.2s ease-in-out',
    zIndex: 1000,
    position: 'absolute',
    transform: 'none !important', // Prevent movement on hover
  };

  // Inner circle style
  const handleInnerStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '6px',
    height: '6px',
    backgroundColor: theme.colors.primaryDark,
    borderRadius: theme.borderRadius.full,
    transition: 'all 0.2s ease-in-out',
  };

  const inputHandles = handles.filter(h => h.type === 'target');
  const outputHandles = handles.filter(h => h.type === 'source');

  const handleDelete = (e) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(id);
    }
  };

  return (
    <div 
      style={defaultStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Input handles - positioned at the left border */}
      {inputHandles.map((handle, index) => {
        const defaultTop = inputHandles.length === 1 ? '50%' : `${30 + (index * (40 / Math.max(1, inputHandles.length - 1)))}%`;
        return (
          <Handle
            key={`${id}-${handle.id}`}
            type="target"
            position={Position.Left}
            id={`${id}-${handle.id}`}
            style={{
              ...handleStyle,
              top: handle.style?.top || defaultTop,
              left: '-8px', // Position at the border
              transform: 'translateY(-50%)',
              ...handle.style,
            }}
          >
            <div style={handleInnerStyle} />
          </Handle>
        );
      })}
      
      {/* Boxed Header with icon, title, and delete button */}
      <div style={headerStyle}>
        <div style={titleContainerStyle}>
          {Icon && <Icon />}
          <span>{title}</span>
        </div>
        <button 
          style={deleteButtonStyle}
          onClick={handleDelete}
          onMouseEnter={(e) => {
            e.target.style.opacity = '1';
            e.target.style.backgroundColor = 'rgba(99, 102, 241, 0.1)';
          }}
          onMouseLeave={(e) => {
            e.target.style.opacity = '0.7';
            e.target.style.backgroundColor = 'transparent';
          }}
        >
          <DeleteIcon />
        </button>
      </div>
      
      {/* Content */}
      <div style={contentStyle}>
        {children}
      </div>
      
      {/* Output handles - positioned at the right border */}
      {outputHandles.map((handle, index) => {
        const defaultTop = outputHandles.length === 1 ? '50%' : `${30 + (index * (40 / Math.max(1, outputHandles.length - 1)))}%`;
        return (
          <Handle
            key={`${id}-${handle.id}`}
            type="source"
            position={Position.Right}
            id={`${id}-${handle.id}`}
            style={{
              ...handleStyle,
              top: handle.style?.top || defaultTop,
              right: '-8px', // Position at the border
              transform: 'translateY(-50%)',
              ...handle.style,
            }}
          >
            <div style={handleInnerStyle} />
          </Handle>
        );
      })}

      {/* Handle labels for text node variables */}
      {nodeType === 'text' && inputHandles.map((handle, index) => (
        <div
          key={`label-${handle.id}`}
          style={{
            position: 'absolute',
            left: '16px',
            top: handle.style?.top || `${30 + (index * 20)}%`,
            transform: 'translateY(-50%)',
            fontSize: theme.typography.fontSize.xs,
            color: theme.colors.gray[600],
            backgroundColor: theme.colors.white,
            padding: '1px 4px',
            borderRadius: theme.borderRadius.sm,
            border: `1px solid ${theme.colors.gray[200]}`,
            pointerEvents: 'none',
            zIndex: 10,
            boxShadow: theme.shadows.sm,
          }}
        >
          {handle.id}
        </div>
      ))}
    </div>
  );
};