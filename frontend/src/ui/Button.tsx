import React from 'react';
import { Button as MuiButton, ButtonProps as MuiButtonProps, styled } from '@mui/material';
import { colors } from '../styles/theme';

const StyledButton = styled(MuiButton)({
  background: colors.primary.gradient,
  color: '#fff',
  fontWeight: 600,
  fontSize: '1rem',
  padding: '12px 32px',
  borderRadius: 12,
  textTransform: 'none',
  boxShadow: '0 4px 14px rgba(99, 102, 241, 0.3)',
  transition: 'all 0.3s ease-in-out',
  border: 'none',

  '&:hover': {
    background: colors.primary.gradient,
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 20px rgba(99, 102, 241, 0.4)',
  },

  '&:active': {
    transform: 'translateY(0)',
    boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)',
  },

  '&:disabled': {
    background: '#e2e8f0',
    color: '#94a3b8',
    boxShadow: 'none',
  },
});

interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
  return (
    <StyledButton variant="contained" {...props}>
      {children}
    </StyledButton>
  );
};
