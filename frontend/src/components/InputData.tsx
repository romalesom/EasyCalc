import { TextField, Box } from '@mui/material';
import { SectionHeader } from '../ui/SectionHeader';
import { inputDataFields } from '../constants/formFields';
import { FormValues } from '../hooks/useFormFields';
import { splitFields } from '../utils/formatNumber';

const [leftFields, rightFields] = splitFields(inputDataFields);

interface InputDataProps {
  values: FormValues;
  handleChange: (label: string) => (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleBlur: (label: string) => () => void;
}

const InputData: React.FC<InputDataProps> = ({ values, handleChange, handleBlur }) => {
  return (
    <Box>
      <SectionHeader
        title="Input Data"
        icon={
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        }
      />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'center' }}>
        <Box sx={{ flex: '1 1 250px', minWidth: 0 }}>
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
        <Box sx={{ flex: '1 1 250px', minWidth: 0 }}>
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

export default InputData;
