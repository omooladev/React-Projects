//* import global component
import { useContext } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import { AuthContext } from "../../store/auth-context";
import Button from "../UI/Button";
import LoadingSpinner1 from "../UI/LoadingSpinner1";
//* import styles
import styles from "./SignUpActions.module.css";
const SignUpFormActions = (props) => {
  const { isLoading } = useContext(AuthContext);
  return (
    <>
      {isLoading && (
        <div className={`${styles.loader} `}>
          <LoadingSpinner1 />
        </div>
      )}
      <Button
        className={`${styles["register-button"]}`}
        type="submit"
        disabled={isLoading ? "disabled" : ""}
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
