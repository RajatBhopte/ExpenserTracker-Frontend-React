import { useMemo } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut, Bar } from "react-chartjs-2";
import SummaryCard from "./SummaryCard";

// Register Chart.js components
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function DashboardView({ expenses }) {
  console.log("📦 DashboardView received expenses:", expenses); // DEBUG
  console.log("📦 Expenses count:", expenses?.length || 0); // DEBUG

  // Calculate totals
  const calculateTotals = () => {
    if (!expenses || expenses.length === 0) {
      console.log("⚠️ No expenses to calculate");
      return { monthly: "0.00", weekly: "0.00", daily: "0.00" };
    }

    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    // ✅ FIX: Check BOTH date and createdAt fields
    const monthlyTotal = expenses
      .filter((e) => {
        const expDate = new Date(e.date || e.createdAt);
        return expDate >= monthStart;
      })
      .reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);

    const weeklyTotal = expenses
      .filter((e) => {
        const expDate = new Date(e.date || e.createdAt);
        return expDate >= weekAgo;
      })
      .reduce((sum, e) => sum + parseFloat(e.amount || 0), 0);

    const daysInMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0
    ).getDate();
    const dailyAverage = monthlyTotal / daysInMonth;

    console.log("💰 Calculated totals:", {
      monthlyTotal,
      weeklyTotal,
      dailyAverage,
    }); // DEBUG

    return {
      monthly: monthlyTotal.toFixed(2),
      weekly: weeklyTotal.toFixed(2),
      daily: dailyAverage.toFixed(2),
    };
  };

  const totals = calculateTotals();

  // Category data for pie chart
  const pieChartData = useMemo(() => {
    if (!expenses || expenses.length === 0) {
      return {
        labels: ["No Data"],
        datasets: [
          {
            data: [1],
            backgroundColor: ["#e2e8f0"],
          },
        ],
      };
    }

    const categoryTotals = {};
    expenses.forEach((expense) => {
      const cat = expense.category || "Other";
      categoryTotals[cat] =
        (categoryTotals[cat] || 0) + parseFloat(expense.amount || 0);
    });

    console.log("📊 Category totals:", categoryTotals); // DEBUG

    return {
      labels: Object.keys(categoryTotals),
      datasets: [
        {
          data: Object.values(categoryTotals),
          backgroundColor: [
            "#6366f1",
            "#10b981",
            "#f59e0b",
            "#ef4444",
            "#8b5cf6",
            "#14b8a6",
            "#64748b",
          ],
          borderWidth: 0,
          hoverOffset: 8,
        },
      ],
    };
  }, [expenses]);

  // Last 7 days data for bar chart
  const barChartData = useMemo(() => {
    const dailyData = {};
    const today = new Date();

    // Initialize last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      dailyData[dateStr] = 0;
    }

    // Sum expenses for each day
    if (expenses && expenses.length > 0) {
      expenses.forEach((exp) => {
        // ✅ FIX: Check BOTH date and createdAt fields
        const expDate = new Date(exp.date || exp.createdAt);
        const daysDiff = Math.floor((today - expDate) / (1000 * 60 * 60 * 24));

        if (daysDiff >= 0 && daysDiff < 7) {
          const dateStr = expDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          });
          if (dailyData.hasOwnProperty(dateStr)) {
            dailyData[dateStr] += parseFloat(exp.amount || 0);
          }
        }
      });
    }

    console.log("📈 Daily data:", dailyData); // DEBUG

    return {
      labels: Object.keys(dailyData),
      datasets: [
        {
          label: "Daily Spending",
          data: Object.values(dailyData),
          backgroundColor: "rgba(99, 102, 241, 0.8)",
          borderColor: "#6366f1",
          borderWidth: 2,
          borderRadius: 8,
        },
      ],
    };
  }, [expenses]);

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          padding: 20,
          font: { size: 13, weight: "600" },
          usePointStyle: true,
          pointStyle: "circle",
        },
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
        callbacks: {
          label: function (context) {
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage =
              total > 0 ? ((value / total) * 100).toFixed(1) : 0;
            return ` ₹${value.toFixed(2)} (${percentage}%)`;
          },
        },
      },
    },
    cutout: "65%",
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        padding: 12,
        callbacks: {
          label: function (context) {
            return ` ₹${context.parsed.y.toFixed(2)}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(0, 0, 0, 0.05)" },
        ticks: {
          font: { size: 12, weight: "600" },
          callback: function (value) {
            return "₹" + value;
          },
        },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 12, weight: "600" } },
      },
    },
  };

  return (
    <div className="view active">
      <div className="summary-grid">
        <SummaryCard
          label="Monthly Total"
          amount={totals.monthly}
          icon="📊"
          type="monthly"
        />
        <SummaryCard
          label="Weekly Total"
          amount={totals.weekly}
          icon="📈"
          type="weekly"
        />
        <SummaryCard
          label="Daily Average"
          amount={totals.daily}
          icon="💸"
          type="daily"
        />
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Spending by Category</h3>
          </div>
          <div className="chart-container">
            <Doughnut data={pieChartData} options={pieOptions} />
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Last 7 Days Trend</h3>
          </div>
          <div className="chart-container">
            <Bar data={barChartData} options={barOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardView;
