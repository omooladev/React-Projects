import ExpenseItem from "./ExpenseItem";
import styles from "./ExpenseList.module.css";
const ExpenseList = (props) => {
  const { expenseData } = props;
  return (
    <ul
      className={styles["expenses-expenseList"]}
    >
      {expenseData.map((expense) => {
        return (
          <ExpenseItem
            key={expense.id}
            expenseData={expense}
          />
        );
      })}
    </ul>
  );
};

export default ExpenseList;
