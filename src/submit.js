import { theme } from './theme';

// Right-pointing triangle (play icon)
const PlayIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5,3 19,12 5,21"/>
  </svg>
);

export const SubmitButton = () => {
    const containerStyle = {
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'flex-end',
        padding: `${theme.spacing[3]} ${theme.spacing[6]}`,
        backgroundColor: theme.colors.white,
        borderBottom: `1px solid ${theme.colors.gray[200]}`,
        minHeight: '60px',
    };

    const buttonStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        gap: theme.spacing[2],
        padding: `${theme.spacing[1]} ${theme.spacing[3]}`,
        backgroundColor: '#dcfce7', // green-100
        color: '#166534', // green-800
        border: '1px solid #3ac26aff', // green-200 (very thin border)
        borderRadius: theme.borderRadius.md,
        fontSize: theme.typography.fontSize.sm,
        fontWeight: theme.typography.fontWeight.medium,
        fontFamily: theme.typography.fontFamily,
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        boxShadow: theme.shadows.sm,
        outline: 'none',
        textShadow: 'none',
    };

    return (
        <div style={containerStyle}>
            <button 
                style={buttonStyle}
                onClick={() => console.log('Run clicked!')}
                onMouseEnter={(e) => {
                    e.target.style.backgroundColor = '#bbf7d0'; // green-200
                    e.target.style.borderColor = '#86efac'; // green-300
                    e.target.style.transform = 'translateY(-1px)';
                    e.target.style.boxShadow = theme.shadows.md;
                }}
                onMouseLeave={(e) => {
                    e.target.style.backgroundColor = '#dcfce7'; // green-100
                    e.target.style.borderColor = '#bbf7d0'; // green-200
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = theme.shadows.sm;
                }}
            >
                <PlayIcon />
                <span>Run</span>
            </button>
        </div>
    );
};