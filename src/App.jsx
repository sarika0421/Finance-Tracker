import './App.css';
import { useState, useRef } from 'react';
import SelectActionCard from './SelectActionCard';
import AddTransaction from './AddTransaction';
import RecentTransactions from './RecentTranscations';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import WbSunnyOutlinedIcon from '@mui/icons-material/WbSunnyOutlined';
import Sidebar from './Sidebar';
import './Sidebar.css';

const PAGE_META = {
  dashboard: { title: 'Dashboard', subtitle: "Here's your financial overview" },
  transactions: { title: 'Transactions', subtitle: 'All your recorded transactions' },
  summary: { title: 'Summary', subtitle: 'A quick look at your numbers' },
};

function App() {
  const [transactions, setTransactions] = useState([
    { description: 'Food', category: 'Food', type: 'income', amount: 500, date: '14 August', action: '' },
  ]);

  const totalIncome = transactions.reduce((total, transaction) => {
    if (transaction.type === 'income') {
      return total + Number(transaction.amount);
    }
    return total;
  }, 0);

  const totalExpense = transactions.reduce((total, transaction) => {
    if (transaction.type === 'expense') {
      return total + Number(transaction.amount);
    }
    return total;
  }, 0);

  const totalBalance = totalIncome - totalExpense;
  const totalTransaction = transactions.length;

  const addTransaction = (newTransaction) => {
    setTransactions((prev) => [...prev, newTransaction]);
  };

  const deleteTransaction = (index) => {
    setTransactions((prev) => prev.filter((_, i) => i !== index));
  };

  const [activePage, setActivePage] = useState('dashboard');
  const addTransactionRef = useRef(null);

  const handleAddTransactionClick = () => {
    if (activePage !== 'dashboard') setActivePage('dashboard');
    addTransactionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const meta = PAGE_META[activePage];

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="mainContent">
        <div className="topbar">
          <div>
            <h2>{meta.title}</h2>
            <p className="subtitle">{meta.subtitle}</p>
          </div>
          <div className="topbar-actions">
            {activePage === 'dashboard' && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddTransactionClick}
                className="add-transaction-cta"
              >
                Add Transaction
              </Button>
            )}
            <IconButton className="theme-toggle" aria-label="toggle theme">
              <WbSunnyOutlinedIcon fontSize="small" />
            </IconButton>
          </div>
        </div>

        {activePage === 'dashboard' && (
          <>
            <SelectActionCard
              totalIncome={totalIncome}
              totalExpense={totalExpense}
              totalBalance={totalBalance}
              totalTransaction={totalTransaction}
            />

            <div className="dashboard-grid">
              <div ref={addTransactionRef}>
                <AddTransaction onAddTransaction={addTransaction} />
              </div>
              <RecentTransactions transactions={transactions} onDelete={deleteTransaction} />
            </div>
          </>
        )}

        {activePage === 'transactions' && (
          <RecentTransactions transactions={transactions} onDelete={deleteTransaction} />
        )}

        {activePage === 'summary' && (
          <SelectActionCard
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            totalBalance={totalBalance}
            totalTransaction={totalTransaction}
          />
        )}
      </div>
    </div>
  );
}

export default App;
