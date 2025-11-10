function Navbar({ userName, activeView, onViewChange, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">💰 ExpenseTracker</div>

        <div className="nav-tabs">
          <button
            className={`nav-tab ${activeView === "dashboard" ? "active" : ""}`}
            onClick={() => onViewChange("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={`nav-tab ${
              activeView === "add-expense" ? "active" : ""
            }`}
            onClick={() => onViewChange("add-expense")}
          >
            Add Expense
          </button>
          <button
            className={`nav-tab ${activeView === "expenses" ? "active" : ""}`}
            onClick={() => onViewChange("expenses")}
          >
            All Expenses
          </button>
        </div>

        <div className="user-section">
          <span className="user-name">Welcome, {userName}</span>
          <button className="btn-logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
