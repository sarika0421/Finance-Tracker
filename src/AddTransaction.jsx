import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import PostAddOutlinedIcon from '@mui/icons-material/PostAddOutlined';
import './AddTransaction.css';
import { useState } from 'react';

export default function AddTransaction({ onAddTransaction }) {
  const [formData, setFormData] = useState({
    type: 'income',
    amount: '',
    category: '',
    description: '',
    date: '',
  });

  const handleInput = (evt) => {
    const { name, value } = evt.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  let formSubmission = async (evt) => {
    evt.preventDefault();
    onAddTransaction(formData);

    setFormData({
      type: 'income',
      amount: '',
      category: '',
      description: '',
      date: '',
    });
  };

  return (
    <div className="add-transaction-card">
      <div className="add-transaction-header">
        <PostAddOutlinedIcon sx={{ color: '#2563eb' }} />
        <h3>Add Transaction</h3>
      </div>

      <form onSubmit={formSubmission}>
        <div className="styling">
          <div className="field-group">
            <label>Type</label>
            <TextField
              select
              size="small"
              name="type"
              value={formData.type}
              onChange={handleInput}
              fullWidth
            >
              <MenuItem value="income">Income</MenuItem>
              <MenuItem value="expense">Expense</MenuItem>
            </TextField>
          </div>

          <div className="field-group">
            <label>Amount</label>
            <TextField
              size="small"
              placeholder="Enter amount"
              variant="outlined"
              value={formData.amount}
              name="amount"
              onChange={handleInput}
              fullWidth
            />
          </div>

          <div className="field-group">
            <label>Category</label>
            <TextField
              select
              size="small"
              displayEmpty
              name="category"
              value={formData.category}
              onChange={handleInput}
              fullWidth
              SelectProps={{
                displayEmpty: true,
                renderValue: (selected) => selected || <span className="placeholder-text">Select category</span>,
              }}
            >
              <MenuItem value="Salary">Salary</MenuItem>
              <MenuItem value="Freelance">Freelance</MenuItem>
              <MenuItem value="Food">Food</MenuItem>
              <MenuItem value="Utilities">Utilities</MenuItem>
              <MenuItem value="Shopping">Shopping</MenuItem>
              <MenuItem value="Others">Others</MenuItem>
            </TextField>
          </div>

          <div className="field-group">
            <label>Description</label>
            <TextField
              size="small"
              placeholder="Enter description (optional)"
              variant="outlined"
              value={formData.description}
              name="description"
              onChange={handleInput}
              fullWidth
            />
          </div>

          <div className="field-group">
            <label>Date</label>
            <TextField
              size="small"
              type="date"
              variant="outlined"
              value={formData.date}
              name="date"
              onChange={handleInput}
              fullWidth
            />
          </div>

          <Button type="submit" variant="contained" fullWidth className="submit-btn">
            Add Transaction
          </Button>
        </div>
      </form>
    </div>
  );
}
