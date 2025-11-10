import { useState, useEffect } from "react";

function AddExpenseView({ editingExpense, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    description: "",
  });

  useEffect(() => {
    if (editingExpense) {
      setFormData({
        title: editingExpense.title || "",
        amount: editingExpense.amount || "",
        category: editingExpense.category || "",
        description: editingExpense.description || "",
      });
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingExpense) {
      onSubmit(editingExpense._id, formData);
    } else {
      onSubmit(formData);
    }

    // Reset form
    setFormData({
      title: "",
      amount: "",
      category: "",
      description: "",
    });
  };

  return (
    <div className="view active">
      <div className="form-container">
        <div className="form-card">
          <h2 className="form-title">
            {editingExpense ? "Edit Expense" : "Add New Expense"}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="title">Title *</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Lunch at restaurant"
                />
              </div>

              <div className="form-group">
                <label htmlFor="amount">Amount (₹) *</label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  step="0.01"
                  required
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                <option value="Food">🍔 Food & Dining</option>
                <option value="Transport">🚗 Transport</option>
                <option value="Entertainment">🎬 Entertainment</option>
                <option value="Bills">💡 Bills & Utilities</option>
                <option value="Shopping">🛍️ Shopping</option>
                <option value="Healthcare">💊 Healthcare</option>
                <option value="Other">📦 Other</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">Description (Optional)</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Add any additional notes about this expense"
              />
            </div>

            <div className="btn-group">
              <button type="submit" className="btn btn-primary">
                {editingExpense ? "✓ Update Expense" : "✓ Add Expense"}
              </button>
              {editingExpense && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onCancel}
                >
                  ✕ Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddExpenseView;
