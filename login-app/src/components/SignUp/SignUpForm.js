import SignUpForm1 from "./SignUpForm1";
import styles from "./SignUpForm.module.css";
import SignUpForm2 from "./SignUpForm2";
import SignUpForm3 from "./SignUpForm3";
import SignUpFormActions from "./SignUpFormActions";
import { useContext } from "react";
import  {AuthContext} from "../../store/auth-context"
const SignUpForm = () => {
  const {
    showNavigation,
    ToggleNavigationHandler,
  } = useContext(AuthContext);

  const focusFormHandler = () => {
    if (showNavigation) {
      return ToggleNavigationHandler();
    }
  };
  return (
    <>
      <form
        className={styles.form}
        onFocus={focusFormHandler}
      >
        <div className={styles["form-controls"]}>
          <SignUpForm1 />
          <SignUpForm2 />
          <SignUpForm3 />
        </div>
        <p className="error">Reply</p>
        <div className={styles["form-actions"]}>
          <SignUpFormActions />
        </div>
      </form>
    </>
  );
};

export default SignUpForm;
