import { useState } from 'react';
import { Box, Alert } from '@mui/material';
import MasterData from './MasterData';
import InputData from './InputData';
import { TabButton } from '../ui/TabButton';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { masterDataFields } from '../constants/formFields';
import { FormValues } from '../hooks/useFormFields';

type TabType = 'master' | 'input';

interface DataTabsProps {
  onCalculate: () => void;
  masterDataValues: FormValues;
  masterDataHandleChange: (label: string) => (e: React.ChangeEvent<HTMLInputElement>) => void;
  masterDataHandleBlur: (label: string) => () => void;
  inputDataValues: FormValues;
  inputDataHandleChange: (label: string) => (e: React.ChangeEvent<HTMLInputElement>) => void;
  inputDataHandleBlur: (label: string) => () => void;
}

export const DataTabs: React.FC<DataTabsProps> = ({
  onCalculate,
  masterDataValues,
  masterDataHandleChange,
  masterDataHandleBlur,
  inputDataValues,
  inputDataHandleChange,
  inputDataHandleBlur
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('master');
  const [showError, setShowError] = useState(false);

  const validateMasterData = (): boolean => {
    // Check if all master data fields have values
    const missingFields = masterDataFields.filter(
      field => !masterDataValues[field] || masterDataValues[field].trim() === ''
    );
    return missingFields.length === 0;
  };

  const handleCalculation = () => {
    if (!validateMasterData()) {
      setShowError(true);
      // Auto-hide error after 5 seconds
      setTimeout(() => setShowError(false), 5000);
    } else {
      setShowError(false);
      onCalculate();
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {/* Tab Buttons */}
      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
        <TabButton
          active={activeTab === 'master'}
          onClick={() => setActiveTab('master')}
        >
          Master Data
        </TabButton>
        <TabButton
          active={activeTab === 'input'}
          onClick={() => setActiveTab('input')}
        >
          Input Data
        </TabButton>
      </Box>

      {/* Error Message */}
      {showError && (
        <Alert
          severity="error"
          onClose={() => setShowError(false)}
          sx={{
            maxWidth: 700,
            mx: 'auto',
            borderRadius: 3,
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)',
          }}
        >
          Please fill in all Master Data fields before starting the calculation.
        </Alert>
      )}

      {/* Tab Content */}
      <Box sx={{ minHeight: '500px' }}>
        {activeTab === 'master' ? (
          <Card sx={{ maxWidth: 900, mx: 'auto' }}>
            <MasterData
              values={masterDataValues}
              handleChange={masterDataHandleChange}
              handleBlur={masterDataHandleBlur}
            />

            {/* Check Profitability Button */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button onClick={handleCalculation}>
                Check Profitability
              </Button>
            </Box>

            {/* Error Message under button in Master Data tab */}
            {showError && (
              <Box sx={{ mt: 3 }}>
                <Alert
                  severity="error"
                  onClose={() => setShowError(false)}
                  sx={{
                    borderRadius: 3,
                    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)',
                  }}
                >
                  Please fill in all Master Data fields before starting the calculation.
                </Alert>
              </Box>
            )}
          </Card>
        ) : (
          <Card sx={{ maxWidth: 900, mx: 'auto' }}>
            <InputData
              values={inputDataValues}
              handleChange={inputDataHandleChange}
              handleBlur={inputDataHandleBlur}
            />

            {/* Check Profitability Button */}
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button onClick={handleCalculation}>
                Check Profitability
              </Button>
            </Box>
          </Card>
        )}
      </Box>
    </Box>
  );
};
