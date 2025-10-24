import { styled, ButtonBase } from '@mui/material';
import { colors } from '../styles/theme';

interface TabButtonProps {
  active?: boolean;
}

export const TabButton = styled(ButtonBase)<TabButtonProps>(({ active }) => ({
  padding: '16px 32px',
  fontSize: '1.1rem',
  fontWeight: 600,
  borderRadius: 12,
  transition: 'all 0.3s ease-in-out',
  background: active ? colors.primary.gradient : 'transparent',
  color: active ? '#ffffff' : colors.text.secondary,
  border: active ? 'none' : `2px solid ${colors.text.disabled}`,
  boxShadow: active ? '0 4px 14px rgba(99, 102, 241, 0.3)' : 'none',
  minWidth: '200px',

  '&:hover': {
    background: active ? colors.primary.gradient : 'rgba(99, 102, 241, 0.08)',
    color: active ? '#ffffff' : colors.primary.main,
    borderColor: active ? 'transparent' : colors.primary.main,
    transform: 'translateY(-2px)',
    boxShadow: active ? '0 8px 20px rgba(99, 102, 241, 0.4)' : '0 4px 12px rgba(99, 102, 241, 0.15)',
  },

  '&:active': {
    transform: 'translateY(0)',
  },
}));
