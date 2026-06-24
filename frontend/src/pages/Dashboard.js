import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import ExpenseForm from "../components/ExpenseForm";
import ExpenseCard from "../components/ExpenseCard";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [expenses, setExpenses] = useState([]);
  const [editExpense, setEditExpense] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));

    if (!loggedUser) {
      navigate("/");
    } else {
      setUser(loggedUser);
      fetchExpenses();
    }
  }, [navigate]);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/expenses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setExpenses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="dashboard">
      <h1>Expense Tracker</h1>

      <h2>Welcome, {user.name} 👋</h2>

      <ExpenseForm
        fetchExpenses={fetchExpenses}
        editExpense={editExpense}
        setEditExpense={setEditExpense}
      />

      <hr />

      <h2>Your Expenses</h2>

      {expenses.length === 0 ? (
        <p>No Expenses Found</p>
      ) : (
        expenses.map((expense) => (
          <ExpenseCard
            key={expense._id}
            expense={expense}
            fetchExpenses={fetchExpenses}
            setEditExpense={setEditExpense}
          />
        ))
      )}

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
