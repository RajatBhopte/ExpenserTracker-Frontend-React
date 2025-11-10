import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import DashboardView from "../components/DashboardView";
import AddExpenseView from "../components/AddExpenseView";
import ExpensesView from "../components/ExpensesView";
import "../styles/dashboard.css";

const API_URL = "https://expensetracker-backend-8uen.onrender.com/api";

function Dashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState("dashboard");
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState("");
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    setUserName(user.name || "User");

    fetchExpenses();
  }, [navigate]);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(`${API_URL}/expenses`, {
        headers: { "x-auth-token": localStorage.getItem("token") },
      });

      const data = await response.json();
      setExpenses(data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (expenseData) => {
    try {
      const response = await fetch(`${API_URL}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify(expenseData),
      });

      if (response.ok) {
        await fetchExpenses();
        setActiveView("dashboard");
      }
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  const handleUpdateExpense = async (id, expenseData) => {
    try {
      const response = await fetch(`${API_URL}/expenses/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify(expenseData),
      });

      if (response.ok) {
        await fetchExpenses();
        setEditingExpense(null);
        setActiveView("dashboard");
      }
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const handleDeleteExpense = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?"))
      return;

    try {
      const response = await fetch(`${API_URL}/expenses/${id}`, {
        method: "DELETE",
        headers: { "x-auth-token": localStorage.getItem("token") },
      });

      if (response.ok) {
        await fetchExpenses();
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    setActiveView("add-expense");
  };

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="spinner"></div>
          <p className="loading-text">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Navbar
        userName={userName}
        activeView={activeView}
        onViewChange={setActiveView}
        onLogout={handleLogout}
      />

      <div className="dashboard-container">
        <div className={`view-wrapper ${activeView}`}>
          {activeView === "dashboard" && <DashboardView expenses={expenses} />}

          {activeView === "add-expense" && (
            <AddExpenseView
              editingExpense={editingExpense}
              onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
              onCancel={() => {
                setEditingExpense(null);
                setActiveView("dashboard");
              }}
            />
          )}

          {activeView === "expenses" && (
            <ExpensesView
              expenses={expenses}
              onEdit={handleEditExpense}
              onDelete={handleDeleteExpense}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
