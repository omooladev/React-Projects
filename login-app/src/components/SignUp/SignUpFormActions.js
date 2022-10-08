//* import global component
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import Button from "../UI/Button";
//* import styles
import styles from "./SignUpActions.module.css";
const SignUpFormActions = (props) => {
  return (
    <>
      <Button
        className={`${styles["register-button"]}`}
        type="submit"
      >
        Create account
      </Button>
      <Button
        className={styles["third-party_signUp"]}
      >
        <FcGoogle className={styles.icon} />
        <span>Sign up with Google</span>
      </Button>
      <Button
        type="button"
        className={styles.have_Account}
      >
        Already have an account?
        <Link to="/auth/login"> Log In</Link>
      </Button>
    </>
  );
};

export default SignUpFormActions;
