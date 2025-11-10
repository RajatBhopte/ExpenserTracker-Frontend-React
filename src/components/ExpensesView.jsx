import { useState } from "react";

function ExpensesView({ expenses, onEdit, onDelete }) {
  const [filterPeriod, setFilterPeriod] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const filterExpenses = () => {
    let filtered = [...expenses];

    // Filter by period
    if (filterPeriod !== "all") {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      filtered = filtered.filter((expense) => {
        const expDate = new Date(expense.createdAt || expense.date);

        switch (filterPeriod) {
          case "today":
            return expDate.toDateString() === now.toDateString();
          case "week":
            const weekAgo = new Date(today);
            weekAgo.setDate(weekAgo.getDate() - 7);
            return expDate >= weekAgo;
          case "month":
            const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
            return expDate >= monthStart;
          default:
            return true;
        }
      });
    }

    // Filter by category
    if (filterCategory !== "all") {
      filtered = filtered.filter(
        (expense) => expense.category === filterCategory
      );
    }

    return filtered;
  };

  const filteredExpenses = filterExpenses();

  const getCategoryEmoji = (category) => {
    const emojis = {
      Food: "🍔",
      Transport: "🚗",
      Entertainment: "🎬",
      Bills: "💡",
      Shopping: "🛍️",
      Healthcare: "💊",
      Other: "📦",
    };
    return emojis[category] || "📦";
  };

  return (
    <div className="view active">
      <div className="expense-section">
        <div className="section-header">
          <h2 className="section-title">All Expenses</h2>
          <div className="filter-group">
            <select
              id="filterPeriod"
              value={filterPeriod}
              onChange={(e) => setFilterPeriod(e.target.value)}
            >
              <option value="all">All Time</option>
              <option value="month">This Month</option>
              <option value="week">This Week</option>
              <option value="today">Today</option>
            </select>
            <select
              id="filterCategory"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Bills">Bills</option>
              <option value="Shopping">Shopping</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div id="expenseListContainer">
          {filteredExpenses.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📭</div>
              <h3>No expenses found</h3>
              <p>Add your first expense to get started!</p>
            </div>
          ) : (
            filteredExpenses.map((expense) => (
              <div key={expense._id} className="expense-item">
                <div className="expense-info">
                  <div className="expense-title">{expense.title}</div>
                  <div className="expense-meta">
                    <span className="expense-category">
                      {getCategoryEmoji(expense.category)} {expense.category}
                    </span>
                    <span>
                      {new Date(
                        expense.createdAt || expense.date
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    {expense.description && <span>{expense.description}</span>}
                  </div>
                </div>
                <div className="expense-right">
                  <div className="expense-amount">
                    ₹{parseFloat(expense.amount).toFixed(2)}
                  </div>
                  <div className="expense-actions">
                    <button
                      className="btn btn-warning"
                      onClick={() => onEdit(expense)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => onDelete(expense._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ExpensesView;
