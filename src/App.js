import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { theme } from './theme';

function App() {
  const pageStyle = {
    fontFamily: theme.typography.fontFamily,
    backgroundColor: theme.colors.gray[100],
    minHeight: '100vh',
    padding: theme.spacing[2],
  };

  const containerStyle = {
    width: '99%',
    height: '98vh',
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius['2xl'],
    border: `1px solid ${theme.colors.gray[200]}`,
    boxShadow: theme.shadows.lg,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    margin: '0 auto',
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        {/* Submit button channel */}
        <SubmitButton />
        <PipelineToolbar />
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;