import Card from "../UI/Card";
import LoginForm from "./LoginForm";
import styles from "./Login.module.css";
const Login = () => {
  return (
    <Card className={styles["form-card"]}>
      <LoginForm />
    </Card>
  );
};

export default Login;
