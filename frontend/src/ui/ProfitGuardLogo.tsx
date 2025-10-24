import { Box } from '@mui/material';

export const ProfitGuardLogo: React.FC = () => {
  return (
    <Box
      component="img"
      src="/logo.png"
      alt="ProfitGuard Logo"
      sx={{
        width: 60,
        height: 60,
        objectFit: 'contain',
      }}
    />
  );
};
