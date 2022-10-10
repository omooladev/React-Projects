import React, {
  useCallback,
  useState,
} from "react";
import SignUpForm1 from "./SignUpForm1";
import styles from "./SignUpForm.module.css";
import SignUpForm2 from "./SignUpForm2";
import SignUpForm3 from "./SignUpForm3";
import SignUpFormActions from "./SignUpFormActions";
import { useContext } from "react";
import { AuthContext } from "../../store/auth-context";
const SignUpForm = () => {
  const [userData, setUserData] = useState("");
  const [errorMessage, setErrorMessage] =
    useState("");

  // console.log("signup");
  const {
    showNavigation,
    ToggleNavigationHandler,
  } = useContext(AuthContext);

  const focusFormHandler = () => {
    if (showNavigation) {
      return ToggleNavigationHandler();
    }
  };
  const submitFormHandler = (event) => {
    event.preventDefault();
    const {
      lastname,
      firstname,
      email,
      password,
    } = userData;

    try {
      if (
        lastname.trim().length > 0 &&
        firstname.trim().length > 0 &&
        email.trim().length > 0 &&
        email.includes("@") &&
        password.trim().length > 8
      ) {
        return console.log(userData);
      }
      throw new Error("Invalid Details");
    } catch (error) {
      setErrorMessage(error.message);
    }
  };
  const getDataHandler = useCallback((data) => {
    setUserData((prevData) => {
      return { ...prevData, ...data };
    });
  }, []);
  return (
    <>
      <form
        className={styles.form}
        onFocus={focusFormHandler}
        onSubmit={submitFormHandler}
      >
        <div className={styles["form-controls"]}>
          <SignUpForm1 getData={getDataHandler} />
          <SignUpForm2 getData={getDataHandler} />
          <SignUpForm3 getData={getDataHandler} />
        </div>
        <p className="error">{errorMessage}</p>
        <div className={styles["form-actions"]}>
          <SignUpFormActions />
        </div>
      </form>
    </>
  );
};

export default React.memo(SignUpForm);
