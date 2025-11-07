import { combineReducers, createStore } from "redux";
import { expenseReducer } from "./reducers/expenseReducer";

const rootReducer = combineReducers({
  expense: expenseReducer,
});

const store = createStore(rootReducer);

export default store;
