import { useState } from "react";
import Input from "./Input";
import Select from "./Select";

const ExpensesForm = ({
  setExpenses,
  expenses,
  expense,
  setExpense,
  editingRowId,
  setEditingRowId,
}) => {
  const [error, setError] = useState({});

  //validation function
  const validate = (formData) => {
    const errorData = {};
    if (!formData.title) {
      errorData.title = "Title is required";
    }
    if (!formData.category) {
      errorData.category = "Category is required";
    }
    if (!formData.amount) {
      errorData.amount = "Enter an Amount";
    }
    if(formData.amount){
      const regx=/^\d+(\.\d+)?$/;
      if(!regx.test(formData.amount)){
         errorData.amount = "Enter a valid Amount";
      }
    }
    setError(errorData);
    return errorData;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    //check validation
    const validateResult = validate(expense);
    if (Object.keys(validateResult).length) return;

    //if eding the value of any row data in table
    if (editingRowId) {
      setExpenses(
        expenses.map((singleExp) => {
          if (singleExp.id === editingRowId) {
            return { id: editingRowId, ...expense };
          }
          return singleExp;
        })
      );
      setExpense({ title: "", category: "", amount: "" });
      setEditingRowId("")
      return;
    }

    //set add data and create a new obj in data array
    setExpenses((prevState) => [
      ...prevState,
      { id: crypto.randomUUID(), ...expense },
    ]);
    setExpense({
      title: "",
      category: "",
      amount: "",
    });
  };

  //chenge when input method
  const heandleOnChange = (e) => {
    const { name, value } = e.target;
    setExpense((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    setError({});
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <Input
        value={expense.title}
        id="title"
        name="title"
        label="Title"
        error={error.title}
        onchange={heandleOnChange}
      />
      <Select
        value={expense.category}
        id="category"
        name="category"
        label="Category"
        defOption="Select Category"
        options={["Grocery", "Clothes", "Bills", "Education", "Medicine"]}
        error={error.category}
        onchange={heandleOnChange}
      ></Select>

      <Input
        value={expense.amount}
        id="amount"
        name="amount"
        label="Amount"
        error={error.amount}
        onchange={heandleOnChange}
      />
      <button className="add-btn">{editingRowId ? "Save" : "Add"}</button>
    </form>
  );
};

export default ExpensesForm;
