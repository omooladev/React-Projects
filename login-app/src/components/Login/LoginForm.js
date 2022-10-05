import {
  Link,
  useRouteMatch,
} from "react-router-dom";
import FormControl from "../UI/FormControl";

import Button from "../UI/Button";
import styles from "./LoginForm.module.css";
import ThirdPartyLogin from "./ThirdPartyLogin";
import NoAccount from "./NoAccount";

import useInput from "../../hooks/useInput";
const LoginForm = () => {
  const match = useRouteMatch();
  const { formState, changeInputHandler } =
    useInput();

  const {
    emailIsValid,
    emailIsTouched,
    emailErrorName,
  } = formState.emailState;
  const {
    passwordIsValid,
    passwordIsTouched,
    passwordErrorName,
  } = formState.passwordState;
  const emailInputIsValid =
    emailIsValid && emailIsTouched;
  const passwordInputIsValid =
    passwordIsValid && passwordIsTouched;
  // console.log(emailIsValid, emailIsTouched);
  // console.log(emailInputIsValid);

  const changeEmailHandler = (event) => {
    changeInputHandler(event, { type: "EMAIL" });
    // changeInputHandler({ type: "EMAIL" });
  };
  const changePasswordHandler = (event) => {
    changeInputHandler(event, {
      type: "PASSWORD",
    });
    // changeInputHandler({ type: "EMAIL" });
  };

  return (
    <form className={styles.form}>
      <section
        className={styles["form-controls"]}
      >
        <FormControl
          Input={{
            type: "email",
            id: "email",
            value: formState.emailState["email"],
            onChange: changeEmailHandler,
          }}
          Label={{
            child: { label: "Email" },
            properties: {
              htmlFor: "email",
            },
          }}
          inputIsValid={emailInputIsValid}
          errorName={emailErrorName}
        />
        <FormControl
          Input={{
            type: "password",
            id: "password",

            // value: formState.passwordValue,
            onChange: changePasswordHandler,
          }}
          Label={{
            child: { label: "Password" },
            properties: {
              htmlFor: "password",
            },
          }}
          inputIsValid={passwordInputIsValid}
          errorName={passwordErrorName}
        />
      </section>
      <h4 className="reply">Reply</h4>
      <section className={styles.form_actions}>
        <Button id={styles["login-button"]}>
          Log In
        </Button>
        <Link
          to={match.path.replace(
            "/login",
            "/forgot-password"
          )}
        >
          Forgot Password?
        </Link>
      </section>
      <section
        className={styles["continue_with"]}
      >
        <hr />
        <p>Or continue with</p>
        <hr />
      </section>
      <ThirdPartyLogin />
      <NoAccount />
    </form>
  );
};

export default LoginForm;

// import {
//   useReducer,
//   useEffect,
//   useContext,
// } from "react";

//
// import { AuthContext } from "../../store/auth-context";
// import { formDefaultState } from "../../Reducers/FormDefaultState";
// import FormReducer from "../../Reducers/FormReducer";
// const LoginForm = () => {
//   //* states
//   const [formState, dispatchForm] = useReducer(
//     FormReducer,
//     formDefaultState
//   );
//   const changeEmailHandler = (event) => {
//     const value = event.target.value;
//     dispatchForm({
//       type: "EMAIL_INPUT",
//       value,
//     });
//   };

//   const changePasswordHandler = (event) => {
//     const value = event.target.value;
//     dispatchForm({
//       type: "PASSWORD_INPUT",
//       value,
//     });
//   };

//   //*context
//   const authCtx = useContext(AuthContext);
//   const clickSignUpHandler = () => {
//     authCtx.onSaveLoginState(false, false, "");
//     authCtx.onSignUp(true);
//   };

//   //*validity
//   const {
//     emailIsValid,
//     passwordIsValid,
//     formIsValid,
//   } = formState;

//   const submitFormHandler = (event) => {
//     event.preventDefault();
//     const loginDetails = {
//       email: formState.emailValue,
//       password: formState.passwordValue,
//     };
//     authCtx.onLogin(loginDetails);
//   };

//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       dispatchForm({ type: "FORM_VALIDITY" });
//     }, 500);
//     return () => {
//       clearTimeout(timeout);
//     };
//   }, [emailIsValid, passwordIsValid]);

// export default LoginForm;
