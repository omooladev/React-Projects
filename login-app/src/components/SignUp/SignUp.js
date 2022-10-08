import Card from "../UI/Card";
import SignUpForm from "./SignUpForm";
import styles from "./SignUp.module.css";

const SignUp = () => {
  return (
    <Card className="form-card">
      <h2 className={styles.create_account}>
        Create an account
      </h2>
      <SignUpForm />
    </Card>
  );
};

export default SignUp;
