import Card from "../UI/Card";
import LoginForm from "./LoginForm";
import styles from "./Login.module.css";
import { useContext } from "react";
import { AuthContext } from "../../store/auth-context";

const Login = () => {
  const { userData } = useContext(AuthContext);

  const surname = userData.lastname || "";
  return (
    <Card className="form-card">
      <h1 id={styles.user_surname}>
        <span id={styles.welcome}>
          {`Welcome ${surname ? "back" : ""}`}
        </span>
        <span id={styles.surname}>{surname}</span>
      </h1>
      <p id={styles.welcome_message}>
        {`Welcome ${
          surname ? "back!" : ""
        } Please enter your details`}
      </p>
      <LoginForm />
    </Card>
  );
};

export default Login;
