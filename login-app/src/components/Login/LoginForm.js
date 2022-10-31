import {
  Link,
  useHistory,
  useRouteMatch,
} from "react-router-dom";
import FormControl from "../UI/FormControl";

import Button from "../UI/Button";
import styles from "./LoginForm.module.css";
import ThirdPartyLogin from "./ThirdPartyLogin";
import NoAccount from "./NoAccount";
import { useRef, useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../../store/auth-context";
import LoadingSpinner1 from "../UI/LoadingSpinner1";

const LoginForm = () => {
  const match = useRouteMatch();
  const history = useHistory();

  const {
    isLoading,
    showNavigation,
    ToggleNavigationHandler,
    login,
  } = useContext(AuthContext);
  // const [isLoading, setIsLoading] =
  //   useState(false);
  const [error, setError] = useState("");
  const emailInputRef = useRef();
  const passwordInputRef = useRef();

  const focusFormHandler = () => {
    if (showNavigation) {
      return ToggleNavigationHandler();
    }
    if (error) {
      setError("");
    }
  };

  const loginFormHandler = async (event) => {
    event.preventDefault();
    login();
    return history.replace("/account");
    // const email = emailInputRef.current.value;
    // const password =
    //   passwordInputRef.current.value;
    // const userData = {
    //   email,
    //   password,
    // };

    // if (email && password) {
    //   setError("");

    //   const Response = await login(userData);
    //   const { error } = Response;
    //   if (error) {
    //     setError(error);
    //   } else {
    //     console.log(Response);
    //     history.replace("/account");
    //   }
    // } else if (!email && !password) {
    //   return setError(
    //     "Invalid Email or Password"
    //   );
    // } else if (!email || !email.includes("@")) {
    //   return setError("Invalid Email");
    // } else if (!password) {
    //   return setError("Invalid Password");
    // }
  };

  return (
    <form
      className={styles.form}
      onSubmit={loginFormHandler}
      onFocus={focusFormHandler}
    >
      <section
        className={styles["form-controls"]}
      >
        <FormControl
          Input={{
            type: "email",
            id: "email",
            ref: emailInputRef,
          }}
          Label={{
            child: { label: "Email" },
            properties: {
              htmlFor: "email",
            },
          }}
          inputIsValid={null}
        />
        <FormControl
          Input={{
            type: "password",
            id: "password",
            ref: passwordInputRef,
          }}
          Label={{
            child: { label: "Password" },
            properties: {
              htmlFor: "password",
            },
          }}
          inputIsValid={null}
        />
      </section>
      {error && <p className="error">{error}</p>}
      <section className={styles.form_actions}>
        {isLoading && (
          <div className={`${styles.loader} `}>
            <LoadingSpinner1 />
          </div>
        )}

        <Button
          id={styles["login-button"]}
          disabled={isLoading ? "disabled" : ""}
        >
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
