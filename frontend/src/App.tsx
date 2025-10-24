import { useState } from 'react';
import { Container, Box, ThemeProvider } from '@mui/material';
import { DataTabs } from './components/DataTabs';
import { Card } from './ui/Card';
import { ProfitGuardLogo } from './ui/ProfitGuardLogo';
import { theme } from './styles/theme';
import { useFormFields } from './hooks/useFormFields';

function App() {
  const [calcCount, setCalcCount] = useState(0);

  // Separate state management for Master Data and Input Data
  const {
    values: masterDataValues,
    handleChange: masterDataHandleChange,
    handleBlur: masterDataHandleBlur
  } = useFormFields();

  const {
    values: inputDataValues,
    handleChange: inputDataHandleChange,
    handleBlur: inputDataHandleBlur
  } = useFormFields();

  const handleStartCalculation = () => {
    setCalcCount((c) => c + 1);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #f1f5f9 100%)',
          py: 6,
        }}
      >
        <Container maxWidth="xl">
          {/* Logo Header */}
          <Box
            sx={{
              width: '100%',
              mb: 6,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              px: 2,
            }}
          >
            {/* Logo Icon left */}
            <ProfitGuardLogo />

            {/* ProfitGuard Text centered */}
            <Box
              sx={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                fontSize: '2.5rem',
                fontWeight: 800,
                color: '#1e3a5f',
                letterSpacing: '1px',
              }}
            >
              ProfitGuard
            </Box>

            {/* Empty box for spacing */}
            <Box sx={{ width: 60 }} />
          </Box>

          {/* Data Tabs Section */}
          <DataTabs
            onCalculate={handleStartCalculation}
            masterDataValues={masterDataValues}
            masterDataHandleChange={masterDataHandleChange}
            masterDataHandleBlur={masterDataHandleBlur}
            inputDataValues={inputDataValues}
            inputDataHandleChange={inputDataHandleChange}
            inputDataHandleBlur={inputDataHandleBlur}
          />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
