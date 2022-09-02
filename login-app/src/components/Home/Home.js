import Card from "../UI/Card";
import styles from "./Home.module.css";

const Home = (props) => {
  return (
    <Card className={styles["home-card"]}>
      <h2>Welcome back!</h2>
    </Card>
  );
};

export default Home;
