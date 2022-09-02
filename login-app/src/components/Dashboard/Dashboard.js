import Card from "../UI/Card";
import styles from "./Dashboard.module.css";

const Dashboard = (props) => {
  return (
    <Card className={styles["dashboard-card"]}>
      <h2>Welcome back!</h2>
    </Card>
  );
};

export default Dashboard;
