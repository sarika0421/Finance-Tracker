import './RecentTransactions.css';
import IconButton from '@mui/material/IconButton';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

export default function RecentTransactions({ transactions, onDelete }) {
  return (
    <div className="container">
      <div className="recent-header">
        <ReceiptLongIcon sx={{ color: '#2563eb' }} />
        <h3>Recent Transactions</h3>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">No transactions yet — add your first one to get started.</div>
      ) : (
        <>
          <div className="header-row">
            <span>Description</span>
            <span>Category</span>
            <span>Type</span>
            <span>Amount</span>
            <span>Date</span>
            <span className="action-col">Action</span>
          </div>

          {transactions.map((transaction, index) => {
            const isIncome = transaction.type === 'income';
            return (
              <div className="transactions" key={index}>
                <span>{transaction.description}</span>
                <span>
                  <span className={`badge ${isIncome ? 'badge-income' : 'badge-expense'}`}>
                    {transaction.category}
                  </span>
                </span>
                <span className={`type-cell ${isIncome ? 'type-income' : 'type-expense'}`}>
                  {isIncome ? <ArrowUpwardIcon className="type-icon" /> : <ArrowDownwardIcon className="type-icon" />}
                  {isIncome ? 'Income' : 'Expense'}
                </span>
                <span className={isIncome ? 'amount-income' : 'amount-expense'}>
                  ₹{Number(transaction.amount).toLocaleString('en-IN')}
                </span>
                <span>{transaction.date}</span>
                <span className="action-col">
                  <IconButton onClick={() => onDelete(index)} aria-label="delete" size="small" className="delete-btn">
                    <DeleteOutlineIcon fontSize="small" />
                  </IconButton>
                </span>
              </div>
            );
          })}

          <div className="view-all-wrap">
            <button className="view-all-btn">View All Transactions</button>
          </div>
        </>
      )}
    </div>
  );
}
