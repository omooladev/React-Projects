import Card from "../UI/Card";
import LoginForm from "./LoginForm";
import styles from "./Login.module.css";

const Login = () => {
  const surname = "olawole";
  return (
    <Card className="form-card">
      <h1 id={styles.user_surname}>
        <span id={styles.welcome}>
          {"Welcome back"}
        </span>
        <span id={styles.surname}>{surname}</span>
      </h1>
      <p id={styles.welcome_message}>
        Welcome back! Please enter your details
      </p>
      <LoginForm />
    </Card>
  );
};

export default Login;
