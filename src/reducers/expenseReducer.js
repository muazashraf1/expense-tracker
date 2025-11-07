const initialState = {
  income: [],
  expense: [],
  balance: 0,
};

export const expenseReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_INCOME":
      return {
        ...state,
        // income: state.income + action.payload,
        income: [...state.income, action.payload],
        balance: state.balance + Number(action.payload.amount),
      };

    case "ADD_EXPENSE":
      return {
        ...state,
        // expense: state.expense + action.payload,
        expense: [...state.expense, action.payload],
        balance: state.balance - Number(action.payload.amount),
      };

    case "UPDATE_INCOME":
      const updateIncome = state.income.map((item, idx) =>
        idx === action.payload.index ? action.payload.data : item
      );

      const totalIncome = updateIncome.reduce((acc, i) => acc + i, 0);
      const totalExpense = updateIncome.reduce((acc, i) => acc + i, 0);

      return {
        ...state,
        income: updateIncome,
        balance: totalIncome - totalExpense,
      };

    case "UPDATE_EXPENSE":
      const updateExpense = state.expense.map((itm, idx) =>
        idx === action.payload.index ? action.payload.data : itm
      );

      const incomes = updateExpense.reduce((acc, i) => acc + i, 0);
      const expenses = updateExpense.reduce((acc, i) => acc + i, 0);

      return {
        ...state,
        expense: updateExpense,
        balance: incomes - expenses,
      };

    default:
      return state;
  }
};
