import { useState } from "react";
import useFilter from "../Hooks/useFilter";
import ContextManu from "./ContextManu";

const ExpenceTable = ({
  expenses,
  setExpenses,
  setExpense,
  setEditingRowId,
}) => {
  //filter in table
  const [filterData, setQuery] = useFilter(expenses, (data) => data.category);
  const [rowId, setRowId] = useState("");

  const [manuPosition, setManuPosition] = useState({});

  const [sortCallBack, setSortCallBack] = useState(() => {});

  //amount calculation
  const totalAmount = filterData.reduce((acc, data) => {
    return acc + parseInt(data.amount);
  }, 0);

  return (
    <>
      <ContextManu
        setEditingRowId={setEditingRowId}
        manuPosition={manuPosition}
        setManuPosition={setManuPosition}
        setExpenses={setExpenses}
        expenses={expenses}
        rowId={rowId}
        setExpense={setExpense}
      ></ContextManu>
      <table
        className="expense-table"
        onClick={() => {
          if (manuPosition.left) {
            setManuPosition({});
          }
        }}
      >
        <thead>
          <tr>
            <th className="title-column">
              <div>
                <span>Title</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow up-arrow"
                  onClick={() => {
                    setSortCallBack(
                      () => (a, b) => a.title.localeCompare(b.title)
                    );
                  }}
                >
                  <title>Ascending</title>
                  <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow down-arrow"
                  onClick={() => {
                    setSortCallBack(
                      () => (a, b) => b.title.localeCompare(a.title)
                    );
                  }}
                >
                  <title>Descending</title>
                  <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
                </svg>
              </div>
            </th>
            <th>
              <select
              value={`${JSON.parse(localStorage.getItem("query"))}`}
                name="category"
                onChange={(e) => {
                  setQuery(e.target.value);
                }}
              >
                <option value="">All</option>
                <option value="grocery">Grocery</option>
                <option value="clothes">Clothes</option>
                <option value="bills">Bills</option>
                <option value="education">Education</option>
                <option value="medicine">Medicine</option>
              </select>
            </th>
            <th className="amount-column">
              <div>
                <span>Amount</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow up-arrow"
                  onClick={() => {
                    setSortCallBack(() => (a, b) => a.amount - b.amount);
                  }}
                >
                  <title>Ascending</title>
                  <path d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z" />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="10"
                  viewBox="0 0 384 512"
                  className="arrow down-arrow"
                  onClick={() => {
                    setSortCallBack(() => (a, b) => b.amount - a.amount);
                  }}
                >
                  <title>Descending</title>
                  <path d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
                </svg>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {filterData.sort(sortCallBack).map((data) => {
            return (
              <tr
                key={data.id}
                onContextMenu={(e) => {
                  e.preventDefault();
                  setManuPosition({ left: e.clientX, top: e.clientY });
                  setRowId(data.id);
                }}
              >
                <td>{data.title}</td>
                <td>{data.category}</td>
                <td>₹{data.amount}</td>
              </tr>
            );
          })}
          <tr>
            <th>Total</th>
            <th
              className="clear-sort"
              onClick={() => {
                setSortCallBack(() => () => {});
              }}
            >
              Clear Sort
            </th>
            <th>₹{totalAmount}</th>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default ExpenceTable;
