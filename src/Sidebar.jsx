import * as React from 'react';

import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import AssessmentIcon from '@mui/icons-material/Assessment';
import LightbulbIcon from '@mui/icons-material/EmojiObjects';

import './Sidebar.css';

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
  { key: 'transactions', label: 'Transactions', icon: <ReceiptLongIcon /> },
  { key: 'summary', label: 'Summary', icon: <AssessmentIcon /> },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <BarChartRoundedIcon className="sidebar-brand-icon" />
        <span>Finance Tracker</span>
      </div>

      <List className="sidebar-nav" disablePadding>
        {navItems.map((item) => {
          const isActive = activePage === item.key;
          return (
            <ListItemButton
              key={item.key}
              className={`sidebar-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setActivePage(item.key)}
              disableRipple
            >
              <ListItemIcon className="sidebar-nav-icon">
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>

      <div className="sidebar-tip">
        <LightbulbIcon className="sidebar-tip-icon" />
        <span>Track your income and expenses easily.</span>
      </div>
    </div>
  );
}
