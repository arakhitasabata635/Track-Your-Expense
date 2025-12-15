const ContextManu = ({
  manuPosition,
  setManuPosition,
  setExpenses,
  rowId,
  expenses,
  setExpense,
  setEditingRowId
}) => {
  if (!manuPosition.left) return;
  return (
    <div
      className="context-menu"
      style={{
        left: `${manuPosition.left + 4}px`,
        top: `${manuPosition.top + 4}px`,
      }}
    >
      <div
        onClick={(e) => {
          const { title, category, amount } = expenses.find(
            (expense) => expense.id === rowId
          );
          setEditingRowId(rowId)
          setExpense({ title, category, amount });
          setManuPosition({});
        }}
      >
        Edit
      </div>
      <div
        onClick={(e) => {
          setExpenses((prevState) =>
            prevState.filter((expense) => expense.id !== rowId)
          );
          setManuPosition({});
        }}
      >
        Delete
      </div>
    </div>
  );
};

export default ContextManu;
