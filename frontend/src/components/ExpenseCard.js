import API from "../services/api";

function ExpenseCard({ expense, fetchExpenses, setEditExpense }) {
  const deleteExpense = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/expenses/${expense._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Expense Deleted Successfully");

      fetchExpenses();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="expense-card">
      <h3>{expense.title}</h3>

      <p>
        <strong>Amount:</strong> ₹{expense.amount}
      </p>

      <p>
        <strong>Category:</strong> {expense.category}
      </p>

      <p>
        <strong>Date:</strong>{" "}
        {expense.date ? expense.date.substring(0, 10) : "N/A"}
      </p>

      <p>
        <strong>Description:</strong> {expense.description}
      </p>

      <div className="btn-group">
        <button className="edit-btn" onClick={() => setEditExpense(expense)}>
          Edit
        </button>

        <button className="delete-btn" onClick={deleteExpense}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseCard;
