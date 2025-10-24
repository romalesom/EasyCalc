import { TextField, Box } from '@mui/material';
import { SectionHeader } from '../ui/SectionHeader';
import { masterDataFields } from '../constants/formFields';
import { FormValues } from '../hooks/useFormFields';
import { splitFields } from '../utils/formatNumber';

const [leftFields, rightFields] = splitFields(masterDataFields);

interface MasterDataProps {
  values: FormValues;
  handleChange: (label: string) => (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleBlur: (label: string) => () => void;
}

const MasterData: React.FC<MasterDataProps> = ({ values, handleChange, handleBlur }) => {
  return (
    <Box>
      <SectionHeader
        title="Master Data"
        icon={
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
          </svg>
        }
      />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          {leftFields.map((label) => (
            <Box key={label} sx={{ mb: 2.5 }}>
              <TextField
                fullWidth
                variant="outlined"
                size="medium"
                label={label}
                value={values[label] || ''}
                onChange={handleChange(label)}
                onBlur={handleBlur(label)}
                slotProps={{
                  input: {
                    inputMode: 'decimal',
                  },
                  htmlInput: {
                    pattern: '[0-9,]*',
                  },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#f8fafc',
                  },
                }}
              />
            </Box>
          ))}
        </Box>
        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          {rightFields.map((label) => (
            <Box key={label} sx={{ mb: 2.5 }}>
              <TextField
                fullWidth
                variant="outlined"
                size="medium"
                label={label}
                value={values[label] || ''}
                onChange={handleChange(label)}
                onBlur={handleBlur(label)}
                slotProps={{
                  input: {
                    inputMode: 'decimal',
                  },
                  htmlInput: {
                    pattern: '[0-9,]*',
                  },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#f8fafc',
                  },
                }}
              />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default MasterData;
