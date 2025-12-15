import { useState } from "react";
import "./App.css";
import ExpenceTable from "./components/ExpenceTable";
import ExpensesForm from "./components/ExpensesForm";
import { expensData } from "./expensData";
import { useLocalStorage } from "./Hooks/useLocalStorage";

function App() {
  const [expense, setExpense] = useLocalStorage("expense",{
    title: "",
    category: "",
    amount: "",
  });
  const [editingRowId, setEditingRowId] = useLocalStorage("editingRowId","");
  const [expenses, setExpenses] = useLocalStorage("expenses",expensData);

  return (
    <>
      <main>
        <h1>Track Your Expense</h1>
        <div className="expense-tracker">
          <ExpensesForm
          expenses={expenses}
          editingRowId={editingRowId}
          setEditingRowId={setEditingRowId}
            setExpenses={setExpenses}
            expense={expense}
            setExpense={setExpense}
          ></ExpensesForm>
          <ExpenceTable
          setEditingRowId={setEditingRowId}
            expenses={expenses}
            setExpenses={setExpenses}
            setExpense={setExpense}
          ></ExpenceTable>
        </div>
      </main>
    </>
  );
}

export default App;
