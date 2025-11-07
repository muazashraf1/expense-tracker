export const addIncome = (entry) => {
  return {
    type: "ADD_INCOME",
    payload: entry,
  };
};

export const addExpense = (entry) => {
  return {
    type: "ADD_EXPENSE",
    payload: entry,
  };
};

export const editIncome = (data, index) => {
  return {
    type: "UPDATE_INCOME",
    payload: { data, index },
  };
};

export const editExpense = (data, index) => {
  return {
    type: "UPDATE_EXPENSE",
    payload: { data, index },
  };
};
