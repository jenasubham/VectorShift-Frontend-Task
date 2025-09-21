import { theme } from '../theme';

export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  onClick, 
  disabled = false,
  style = {},
  ...props 
}) => {
  const variants = {
    primary: {
      backgroundColor: theme.colors.primary,
      color: theme.colors.white,
      border: `1px solid ${theme.colors.primary}`,
      '&:hover': {
        backgroundColor: theme.colors.primaryHover,
      }
    },
    secondary: {
      backgroundColor: theme.colors.white,
      color: theme.colors.gray[700],
      border: `1px solid ${theme.colors.gray[300]}`,
      '&:hover': {
        backgroundColor: theme.colors.gray[50],
        borderColor: theme.colors.gray[400],
      }
    },
    success: {
      backgroundColor: theme.colors.success,
      color: theme.colors.white,
      border: `1px solid ${theme.colors.success}`,
      '&:hover': {
        backgroundColor: '#059669',
      }
    }
  };

  const sizes = {
    sm: {
      padding: `${theme.spacing[1]} ${theme.spacing[3]}`,
      fontSize: theme.typography.fontSize.sm,
    },
    md: {
      padding: `${theme.spacing[2]} ${theme.spacing[4]}`,
      fontSize: theme.typography.fontSize.sm,
    },
    lg: {
      padding: `${theme.spacing[3]} ${theme.spacing[6]}`,
      fontSize: theme.typography.fontSize.base,
    }
  };

  const baseStyle = {
    fontFamily: theme.typography.fontFamily,
    fontWeight: theme.typography.fontWeight.medium,
    borderRadius: theme.borderRadius.lg,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease-in-out',
    outline: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    opacity: disabled ? 0.6 : 1,
    boxShadow: theme.shadows.sm,
    lineHeight: theme.typography.lineHeight.tight,
    textShadow: 'none',
    ...variants[variant],
    ...sizes[size],
    ...style
  };

  return (
    <button
      style={baseStyle}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.target.style.transform = 'translateY(-1px)';
          e.target.style.boxShadow = theme.shadows.md;
          if (variant === 'primary') {
            e.target.style.backgroundColor = theme.colors.primaryHover;
          } else if (variant === 'success') {
            e.target.style.backgroundColor = '#059669';
          } else if (variant === 'secondary') {
            e.target.style.backgroundColor = theme.colors.gray[50];
          }
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = theme.shadows.sm;
          if (variant === 'primary') {
            e.target.style.backgroundColor = theme.colors.primary;
          } else if (variant === 'success') {
            e.target.style.backgroundColor = theme.colors.success;
          } else if (variant === 'secondary') {
            e.target.style.backgroundColor = theme.colors.white;
          }
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export const Input = ({ 
  size = 'sm', 
  error = false, 
  style = {}, 
  ...props 
}) => {
  const sizes = {
    sm: {
      padding: `${theme.spacing[1]} ${theme.spacing[2]}`,
      fontSize: theme.typography.fontSize.xs,
    },
    md: {
      padding: `${theme.spacing[2]} ${theme.spacing[3]}`,
      fontSize: theme.typography.fontSize.sm,
    }
  };

  const baseStyle = {
    fontFamily: theme.typography.fontFamily,
    border: `1px solid ${error ? theme.colors.error : theme.colors.gray[300]}`,
    borderRadius: theme.borderRadius.md,
    outline: 'none',
    transition: 'all 0.2s ease-in-out',
    width: '100%',
    backgroundColor: theme.colors.white,
    color: theme.colors.gray[900],
    lineHeight: theme.typography.lineHeight.tight,
    boxShadow: theme.shadows.sm,
    ...sizes[size],
    ...style,
  };

  return (
    <input 
      style={baseStyle} 
      onFocus={(e) => {
        e.target.style.borderColor = error ? theme.colors.error : theme.colors.primary;
        e.target.style.boxShadow = `0 0 0 3px ${error ? theme.colors.error : theme.colors.primary}20`;
      }}
      onBlur={(e) => {
        e.target.style.borderColor = error ? theme.colors.error : theme.colors.gray[300];
        e.target.style.boxShadow = theme.shadows.sm;
      }}
      onMouseEnter={(e) => {
        if (document.activeElement !== e.target) {
          e.target.style.boxShadow = theme.shadows.md;
        }
      }}
      onMouseLeave={(e) => {
        if (document.activeElement !== e.target) {
          e.target.style.boxShadow = theme.shadows.sm;
        }
      }}
      {...props} 
    />
  );
};

export const Select = ({ 
  size = 'sm', 
  error = false, 
  style = {}, 
  children,
  ...props 
}) => {
  const sizes = {
    sm: {
      padding: `${theme.spacing[1]} ${theme.spacing[2]}`,
      fontSize: theme.typography.fontSize.xs,
    },
    md: {
      padding: `${theme.spacing[2]} ${theme.spacing[3]}`,
      fontSize: theme.typography.fontSize.sm,
    }
  };

  const baseStyle = {
    fontFamily: theme.typography.fontFamily,
    border: `1px solid ${error ? theme.colors.error : theme.colors.gray[300]}`,
    borderRadius: theme.borderRadius.md,
    outline: 'none',
    transition: 'all 0.2s ease-in-out',
    width: '100%',
    backgroundColor: theme.colors.white,
    color: theme.colors.gray[900],
    cursor: 'pointer',
    lineHeight: theme.typography.lineHeight.tight,
    appearance: 'none',
    WebkitAppearance: 'none',
    MozAppearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
    backgroundPosition: 'right 8px center',
    backgroundRepeat: 'no-repeat',
    backgroundSize: '16px',
    paddingRight: '32px',
    boxShadow: theme.shadows.sm,
    ...sizes[size],
    ...style
  };

  return (
    <select 
      style={baseStyle} 
      onFocus={(e) => {
        e.target.style.borderColor = error ? theme.colors.error : theme.colors.primary;
        e.target.style.boxShadow = `0 0 0 3px ${error ? theme.colors.error : theme.colors.primary}20`;
      }}
      onBlur={(e) => {
        e.target.style.borderColor = error ? theme.colors.error : theme.colors.gray[300];
        e.target.style.boxShadow = theme.shadows.sm;
      }}
      onMouseEnter={(e) => {
        if (document.activeElement !== e.target) {
          e.target.style.boxShadow = theme.shadows.md;
        }
      }}
      onMouseLeave={(e) => {
        if (document.activeElement !== e.target) {
          e.target.style.boxShadow = theme.shadows.sm;
        }
      }}
      {...props}
    >
      {children}
    </select>
  );
};

export const Card = ({ children, style = {}, hover = false }) => {
  const baseStyle = {
    backgroundColor: theme.colors.white,
    border: `1px solid ${theme.colors.gray[200]}`,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.sm,
    transition: 'all 0.2s ease-in-out',
    ...style
  };

  const hoverStyle = hover ? {
    '&:hover': {
      boxShadow: theme.shadows.md,
      borderColor: theme.colors.gray[300],
    }
  } : {};

  return (
    <div 
      style={{...baseStyle, ...hoverStyle}}
      onMouseEnter={hover ? (e) => {
        e.target.style.boxShadow = theme.shadows.md;
        e.target.style.borderColor = theme.colors.gray[300];
      } : undefined}
      onMouseLeave={hover ? (e) => {
        e.target.style.boxShadow = theme.shadows.sm;
        e.target.style.borderColor = theme.colors.gray[200];
      } : undefined}
    >
      {children}
    </div>
  );
};

export const Label = ({ children, style = {}, size = 'sm' }) => {
  const sizes = {
    xs: theme.typography.fontSize.xs,
    sm: theme.typography.fontSize.sm,
    md: theme.typography.fontSize.base,
  };

  const baseStyle = {
    fontFamily: theme.typography.fontFamily,
    fontSize: sizes[size],
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.gray[700],
    marginBottom: theme.spacing[1],
    display: 'block',
    lineHeight: theme.typography.lineHeight.tight,
    textShadow: 'none',
    ...style
  };

  return <label style={baseStyle}>{children}</label>;
};

export const Textarea = ({ 
  size = 'sm', 
  error = false, 
  style = {}, 
  ...props 
}) => {
  const sizes = {
    sm: {
      padding: `${theme.spacing[2]} ${theme.spacing[2]}`,
      fontSize: theme.typography.fontSize.xs,
    },
    md: {
      padding: `${theme.spacing[2]} ${theme.spacing[3]}`,
      fontSize: theme.typography.fontSize.sm,
    }
  };

  const baseStyle = {
    fontFamily: 'Monaco, Consolas, "Courier New", monospace',
    border: `1px solid ${error ? theme.colors.error : theme.colors.gray[300]}`,
    borderRadius: theme.borderRadius.md,
    outline: 'none',
    transition: 'all 0.2s ease-in-out',
    width: '100%',
    backgroundColor: theme.colors.white,
    color: theme.colors.gray[900],
    lineHeight: theme.typography.lineHeight.normal,
    resize: 'none',
    boxShadow: theme.shadows.sm,
    ...sizes[size],
    ...style,
  };

  return (
    <textarea 
      style={baseStyle} 
      onFocus={(e) => {
        e.target.style.borderColor = error ? theme.colors.error : theme.colors.primary;
        e.target.style.boxShadow = `0 0 0 3px ${error ? theme.colors.error : theme.colors.primary}20`;
      }}
      onBlur={(e) => {
        e.target.style.borderColor = error ? theme.colors.error : theme.colors.gray[300];
        e.target.style.boxShadow = theme.shadows.sm;
      }}
      onMouseEnter={(e) => {
        if (document.activeElement !== e.target) {
          e.target.style.boxShadow = theme.shadows.md;
        }
      }}
      onMouseLeave={(e) => {
        if (document.activeElement !== e.target) {
          e.target.style.boxShadow = theme.shadows.sm;
        }
      }}
      {...props} 
    />
  );
};