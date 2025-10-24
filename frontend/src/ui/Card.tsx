import React from 'react';
import { Paper, PaperProps, styled } from '@mui/material';

const StyledCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: 20,
  background: '#ffffff',
  boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
  transition: 'all 0.3s ease-in-out',
  border: '1px solid rgba(99, 102, 241, 0.08)',

  '&:hover': {
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.12)',
    transform: 'translateY(-2px)',
  },

  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
  },
}));

interface CardProps extends PaperProps {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, ...props }) => {
  return <StyledCard elevation={0} {...props}>{children}</StyledCard>;
};
