import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addIncome, addExpense, editIncome, editExpense } from "../actions/expense";

const initialState = {
  type: "",
  category: "",
  amount: 0,
  date: new Date(),
}

function MainPage() {
  const [formData, setFormData] = useState(initialState);
  const { type, category, amount, date } = formData;

  const [editIndex, setEditIndex] = useState(null);
  const [editType, setEditType] = useState(null)

  // console.log("type:", type);
  // console.log("category:", category);
  // console.log("amount:", amount);
  // console.log("date:", date);

  const dispatch = useDispatch()
  const { income, expense, balance } = useSelector((state) => state.expense);

  const incomeAmount = income?.reduce((acc, inc) => {
    return acc + Number(inc.amount)
  }, 0);

  const expenseAmount = expense?.reduce((acc, exp) => {
    return acc + Number(exp.amount)
  }, 0);


  const handleEdit = (index, listType) => {
    const item = listType === "income" ? income[index] : expense[index];

    setFormData(item);

    setEditIndex(index);
    setEditType(listType);

  }


  // console.log("income:", income);
  // console.log("expense:", expense);


  // const [type, setType] = useState("");
  // const [category, setCategory] = useState("");
  // const [amount, setAmount] = useState("");
  // const [date, setDate] = useState("");



  // const handleChange = (e) => {
  //   setType(e.target.value);
  //   setExpenseType(e.target.value)
  // }

  const handleSubmit = () => {
    // if (!amount || !type || !date || !amount) {
    //   alert("Please fill all required fields");
    //   return;
    // }


    if (editIndex !== null && editType === type) {

      if (type === "income") {
        dispatch(editIncome(formData, editIndex))
      } else if (type === "expense") {
        dispatch(editExpense(formData, editIndex))
      }
      setEditIndex(null);
      setEditType(null);
    } else {

      if (type === "income") {
        dispatch(addIncome(formData));

      } else if (type === "expense") {
        dispatch(addExpense(formData));
      }

    }

    setFormData(initialState)

  };

  // const balance = income - expense;

  return (
    <div className="min-h-screen bg-[url('/bg-image.png')] bg-cover flex items-center justify-center">
      <div className="flex flex-wrap justify-center gap-6 w-full max-w-6xl px-4 py-10">


        <div className="bg-white rounded-2xl shadow-md p-6 w-full sm:w-80 text-center border-b-4 border-green-400">
          <h2 className="text-2xl font-semibold mb-2">Income</h2>
          <p className="text-3xl font-bold text-gray-700">${incomeAmount}</p>

          <div className="text-center">
            {income?.length === 0 ? (
              <p className="text-sm text-gray-400">No income entries yet</p>
            ) : (
              income?.map((itm, idx) => (
                <div key={idx} className="flex justify-between items-center border border-gray-200 rounded-lg px-3 py-2 bg-green-50">

                  <div className="flex flex-col ">
                    <h3 className="font-bold"> ⭐{itm.category}</h3>
                    <p>${itm.amount}</p>
                    <p>{itm.date}</p>
                  </div>

                  <div className="space-x-2">
                    <button
                      // onClick={() => handleDelete(idx, "income")}
                      className="bg-red-500 text-white text-xs px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleEdit(idx, "income")}
                      className="bg-blue-500 text-white text-xs px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </div>

                </div>
              ))
            )}
          </div>
        </div>


        <div className="bg-white rounded-2xl shadow-md p-8 w-full sm:w-[420px] text-center">
          <h2 className="text-2xl font-bold mb-2">Expense Tracker</h2>
          <h3 className="text-xl font-semibold text-gray-600 mb-6">
            Total Balance ${balance}
          </h3>

          <div className="space-y-4 text-left">

            <div className="flex justify-between gap-4">
              <div className="flex-1">
                <label className="block text-sm text-gray-500">Expense Type</label>
                <select
                  value={type}
                  // onChange={(e) => setType(e.target.value)}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                >
                  <option value="">Select Type</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>

              <div className="flex-1">
                <label className="block text-sm text-gray-500">Category</label>
                <select
                  value={category}
                  // onChange={(e) => setCategory(e.target.value)}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none">

                  <option value="">Select Category</option>

                  {type === "expense" ? (

                    <>
                      <option value="food">Food</option>
                      <option value="transport">Transport</option>
                      <option value="shopping">Shopping</option>
                      <option value="bills">Bills</option>
                    </>
                  ) : type === "income" ? (
                    <>
                      <option value="food">Salary</option>
                      <option value="transport">Bonus</option>
                      <option value="shopping">Intrest</option>
                      <option value="bills">Investment</option>
                    </>
                  ) : null}

                </select>
              </div>
            </div>


            <div className="flex justify-between gap-4">
              <div className="flex-1">
                <label className="block text-sm text-gray-500">Amount</label>
                <input
                  type="number"
                  value={amount}
                  // onChange={(e) => setAmount(e.target.value)}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  placeholder="Enter Amount"
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>

              <div className="flex-1">
                <label className="block text-sm text-gray-500">Date</label>
                <input
                  type="date"
                  value={date}
                  // onChange={(e) => setDate(e.target.value)}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                />
              </div>
            </div>


            <button
              onClick={handleSubmit}
              className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition-colors mt-4"
            >
              {/* {editIndex !== null ? "Create Entry" : "Update Entry"} */}
              {editIndex !== null ? "Update Entry" : "Create Entry"}
            </button>
          </div>
        </div>


        <div className="bg-white rounded-2xl shadow-md p-6 w-full sm:w-80 text-center border-b-4 border-red-400">
          <h2 className="text-2xl font-semibold mb-2">Expense</h2>
          <p className="text-3xl font-bold text-gray-700">${expenseAmount}</p>


          <div className="text-center">
            {expense?.length === 0 ? (
              <p className="text-sm text-gray-400">No expense entries yet</p>
            ) : (
              expense?.map((item, index) => (
                <div key={index} className="flex justify-between items-center border border-gray-200 rounded-lg px-3 py-2 bg-green-50">


                  <div className="flex flex-col ">
                    <h3 className="font-bold"> ⭐{item.category}</h3>
                    <p>${item.amount}</p>
                    <p>{item.date}</p>
                  </div>


                  <div className="space-x-2">
                    <button
                      // onClick={() => handleDelete(index, "income")}
                      className="bg-red-500 text-white text-xs px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                    <button
                      onClick={() => handleEdit(index, "expense")}
                      className="bg-blue-500 text-white text-xs px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>
                  </div>

                </div>
              ))
            )}
          </div>


        </div>

      </div>
    </div>
  );
}

export default MainPage;







