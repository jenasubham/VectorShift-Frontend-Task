import { theme } from './theme';

export const DraggableNode = ({ type, label, icon: Icon }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };

    const nodeStyle = {
        cursor: 'grab', 
        minWidth: '120px', 
        height: '44px',
        display: 'flex', 
        alignItems: 'center', 
        gap: theme.spacing[2],
        borderRadius: theme.borderRadius.lg,
        backgroundColor: theme.colors.white,
        border: `1px solid ${theme.colors.gray[200]}`,
        boxShadow: theme.shadows.sm,
        transition: 'all 0.2s ease-in-out',
        fontFamily: theme.typography.fontFamily,
        fontWeight: theme.typography.fontWeight.medium,
        fontSize: theme.typography.fontSize.sm,
        color: theme.colors.gray[700],
        userSelect: 'none',
        padding: `${theme.spacing[2]} ${theme.spacing[3]}`,
    };

    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={nodeStyle}
        onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-1px)';
            e.target.style.boxShadow = theme.shadows.md;
            e.target.style.backgroundColor = theme.colors.gray[50];
            e.target.style.borderColor = theme.colors.primary; // light indigo
            e.target.style.color = theme.colors.primary; // light indigo
            
            // Change icon color to light indigo
            const icon = e.target.querySelector('svg');
            if (icon) {
                icon.style.color = theme.colors.primary;
            }
        }}
        onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = theme.shadows.sm;
            e.target.style.backgroundColor = theme.colors.white;
            e.target.style.borderColor = theme.colors.gray[200];
            e.target.style.color = theme.colors.gray[700];
            
            // Reset icon color
            const icon = e.target.querySelector('svg');
            if (icon) {
                icon.style.color = theme.colors.gray[700];
            }
        }}
        draggable
      >
          {Icon && <Icon style={{ transition: 'color 0.2s ease-in-out' }} />}
          <span>{label}</span>
      </div>
    );
};