import SignUpForm1 from "./SignUpForm1";
import styles from "./SignUpForm.module.css";
import SignUpForm2 from "./SignUpForm2";
import SignUpForm3 from "./SignUpForm3";
import SignUpFormActions from "./SignUpFormActions";
const SignUpForm = () => {
  return (
    <>
      <form className={styles.form}>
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
