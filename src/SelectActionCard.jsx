import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';

import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import CreditCardIcon from '@mui/icons-material/CreditCard';


function SelectActionCard({totalBalance, totalIncome, totalExpense, totalTransaction}) {
  const cards = [
  {
    id: 1,
    label: 'Total Balance',
    value: `₹${totalBalance.toLocaleString('en-IN')}`,
    description: 'Your current balance',
    icon: <AccountBalanceWalletIcon />,
    accent: '#16a34a',
    bg: '#e8f8ee',
  },
  
  {
        id: 2,
        label: 'Total Income',
        value: `₹${totalIncome.toLocaleString('en-IN')}`,
        description: 'All income received',
        icon: <TrendingUpIcon />,
        accent: '#2563eb',
        bg: '#e9f1ff',
      },
      {
        id: 3,
        label: 'Total Expenses',
        value: `₹${totalExpense.toLocaleString('en-IN')}`,
        description: 'All expenses made',
        icon: <TrendingDownIcon />,
        accent: '#dc2626',
        bg: '#fdeaea',
      },
      {
        id: 4,
        label: 'Total Transactions',
        value: `${totalTransaction}`,
        description: 'All time transactions',
        icon: <CreditCardIcon />,
        accent: '#7c3aed',
        bg: '#f0eafe',
      },
];


  return (
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(230px, 100%), 1fr))',
          gap: '20px',
        }}
      >
        {cards.map((card) => (
          <Card
            key={card.id}
            elevation={0}
            sx={{
              borderRadius: '14px',
              border: '1px solid #eef0f4',
              padding: '20px',
              boxShadow: '0 1px 2px rgba(16, 24, 40, 0.04)',
            }}
          >
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: card.bg,
                color: card.accent,
                marginBottom: '14px',
              }}
            >
              {card.icon}
            </Box>
            <Typography sx={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>
              {card.label}
            </Typography>
            <Typography sx={{ fontSize: '24px', fontWeight: 700, color: card.accent, marginBottom: '4px' }}>
              {card.value}
            </Typography>
            <Typography sx={{ fontSize: '12.5px', color: '#9ca3af' }}>
              {card.description}
            </Typography>
          </Card>
        ))}
      </Box>
    );
  }
  
  export default SelectActionCard;
  