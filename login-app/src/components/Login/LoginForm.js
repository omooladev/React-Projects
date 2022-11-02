import {
  Link,
  useHistory,
  useRouteMatch,
} from "react-router-dom";
import FormControl from "../UI/FormControl";

import Button from "../UI/Button";
import styles from "./LoginForm.module.css";
// import ThirdPartyLogin from "./ThirdPartyLogin";
// import NoAccount from "./NoAccount";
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

  const [error, setError] = useState("");
  //? Get input data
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

    const email = emailInputRef.current.value;
    const password =
      passwordInputRef.current.value;
    const emailIsValid =
      email.includes("@") &&
      email.trim().length > 0;
    const passwordIsValid =
      password.trim().length > 0;

    if (emailIsValid && passwordIsValid) {
      setError("");

      const Response = await login({
        email,
        password,
      });
      const { error } = Response || ""; //* check if an error occurred
      if (error) {
        setError(error);
      } else {
        return history.replace("/account");
      }
    } else if (
      !emailIsValid &&
      !passwordIsValid
    ) {
      return setError(
        "Invalid Email or Password"
      );
    } else if (!emailIsValid) {
      return setError("Invalid Email");
    } else if (!passwordIsValid) {
      return setError("Invalid Password");
    }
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
      {/* <section
        className={styles["continue_with"]}
      >
        <hr />
        <p>Or continue with</p>
        <hr />
      </section>
      <ThirdPartyLogin />
      <NoAccount />  */}
    </form>
  );
};

export default LoginForm;
