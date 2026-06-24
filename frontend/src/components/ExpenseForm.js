import { useState, useEffect } from "react";
import API from "../services/api";

function ExpenseForm({ fetchExpenses, editExpense, setEditExpense }) {
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    description: "",
  });

  useEffect(() => {
    if (editExpense) {
      setExpense({
        title: editExpense.title || "",
        amount: editExpense.amount || "",
        category: editExpense.category || "",
        date: editExpense.date ? editExpense.date.substring(0, 10) : "",
        description: editExpense.description || "",
      });
    }
  }, [editExpense]);

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      if (editExpense) {
        // Update Expense
        await API.put(`/expenses/${editExpense._id}`, expense, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Expense Updated Successfully");
        setEditExpense(null);
      } else {
        // Add Expense
        await API.post("/expenses", expense, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Expense Added Successfully");
      }

      // Clear form
      setExpense({
        title: "",
        amount: "",
        category: "",
        date: "",
        description: "",
      });

      // Refresh expense list
      fetchExpenses();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="form-box">
      <h2>{editExpense ? "Update Expense" : "Add Expense"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Expense Title"
          value={expense.title}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={expense.amount}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={expense.category}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={expense.date}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={expense.description}
          onChange={handleChange}
          rows="4"
        />

        <button type="submit">
          {editExpense ? "Update Expense" : "Add Expense"}
        </button>

        {editExpense && (
          <button
            type="button"
            onClick={() => {
              setEditExpense(null);
              setExpense({
                title: "",
                amount: "",
                category: "",
                date: "",
                description: "",
              });
            }}
            style={{ marginTop: "10px", backgroundColor: "gray" }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default ExpenseForm;
