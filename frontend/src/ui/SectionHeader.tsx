import React from 'react';
import { Box, Typography, styled } from '@mui/material';
import { colors } from '../styles/theme';

const HeaderContainer = styled(Box)(({ theme }) => ({
  background: colors.primary.gradient,
  padding: theme.spacing(3, 4),
  borderRadius: 16,
  marginBottom: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: 72,
  boxShadow: '0 8px 24px rgba(99, 102, 241, 0.25)',

  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2, 3),
    minHeight: 60,
  },
}));

const Title = styled(Typography)({
  fontWeight: 700,
  color: '#ffffff',
  letterSpacing: '0.5px',
  textAlign: 'center',
});

interface SectionHeaderProps {
  title: string;
  icon?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, icon }) => {
  return (
    <HeaderContainer>
      {icon && <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>{icon}</Box>}
      <Title variant="h4">{title}</Title>
    </HeaderContainer>
  );
};
