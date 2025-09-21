import { DraggableNode } from './draggableNode';
import { theme } from './theme';

// Simple SVG icons
const Icons = {
  Input: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 12l2 2 4-4"/>
      <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"/>
      <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"/>
    </svg>
  ),
  Output: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 18l6-6-6-6"/>
    </svg>
  ),
  LLM: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  Text: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14,2 14,8 20,8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10,9 9,9 8,9"/>
    </svg>
  ),
  Math: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="3" width="16" height="18" rx="2" ry="2"/>
    <line x1="8" y1="9" x2="16" y2="9"/>
    <line x1="8" y1="13" x2="16" y2="13"/>
    <line x1="12" y1="17" x2="12" y2="17"/>
  </svg>
  ),
  Filter: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/>
    </svg>
  ),
  Delay: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12,6 12,12 16,14"/>
    </svg>
  ),
  Conditional: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 12l2 2 4-4"/>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  ),
  Transform: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="16,3 21,3 21,8"/>
      <line x1="4" y1="20" x2="21" y2="3"/>
      <polyline points="21,16 21,21 16,21"/>
      <line x1="15" y1="15" x2="21" y2="21"/>
      <line x1="4" y1="4" x2="9" y2="9"/>
    </svg>
  ),
};

export const PipelineToolbar = () => {
    const toolbarStyle = {
        backgroundColor: theme.colors.gray[50],
        borderBottom: `1px solid ${theme.colors.gray[200]}`,
        boxShadow: theme.shadows.md,
        position: 'sticky',
        top: 0,
        zIndex: 10,
        padding: theme.spacing[4],
    };

    const titleStyle = {
        fontSize: theme.typography.fontSize.lg,
        fontWeight: theme.typography.fontWeight.semibold,
        color: theme.colors.gray[800],
        marginBottom: theme.spacing[4],
        lineHeight: theme.typography.lineHeight.tight,
    };

    const nodeGridStyle = {
        display: 'flex', 
        flexWrap: 'wrap', 
        gap: theme.spacing[3],
        alignItems: 'center',
    };

    const nodes = [
        { type: 'customInput', label: 'Input', icon: Icons.Input },
        { type: 'llm', label: 'LLM', icon: Icons.LLM },
        { type: 'customOutput', label: 'Output', icon: Icons.Output },
        { type: 'text', label: 'Text', icon: Icons.Text },
        { type: 'math', label: 'Math', icon: Icons.Math },
        { type: 'filter', label: 'Filter', icon: Icons.Filter },
        { type: 'delay', label: 'Delay', icon: Icons.Delay },
        { type: 'conditional', label: 'Conditional', icon: Icons.Conditional },
        { type: 'transform', label: 'Transform', icon: Icons.Transform },
    ];

    return (
        <div style={toolbarStyle}>
            <h2 style={titleStyle}>Components</h2>
            <div style={nodeGridStyle}>
                {nodes.map(node => (
                    <DraggableNode 
                        key={node.type}
                        type={node.type} 
                        label={node.label} 
                        icon={node.icon}
                    />
                ))}
            </div>
        </div>
    );
};