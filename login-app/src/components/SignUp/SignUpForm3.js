import React, { useEffect } from "react";
import useInput from "../../hooks/useInput";
import FormControl from "../UI/FormControl";
//* import styles
//TODO this contains just two form controls
const SignUpForm3 = (props) => {
  const {
    inputState: passwordState,
    changeInputHandler: changePassword,
    validateInput: validatePassword,
  } = useInput();

  const {
    value: passwordValue,
    isValid: passwordIsValid,
    errorName: passwordErrorName,
  } = passwordState;

  useEffect(() => {
    const timeOut = setTimeout(() => {
      validatePassword({
        value: passwordValue,
        type: "text password",
      });
    }, 500);
    return () => {
      clearTimeout(timeOut);
    };
  }, [validatePassword, passwordValue]);

  useEffect(() => {
    const timeOut = setTimeout(() => {
      props.getData({
        password: passwordValue,
      });
    }, 500);
    return () => {
      clearTimeout(timeOut);
    };
  }, [passwordValue, props]);
  return (
    <FormControl
      Input={{
        type: "password",
        id: "password",
        placeholder: "at least 8 characters",
        onChange: changePassword,
      }}
      Label={{
        child: {
          label: "Password",
        },
        properties: {
          htmlFor: "password",
        },
      }}
      errorName={passwordErrorName}
      inputIsValid={passwordIsValid}
    />
  );
};

export default React.memo(SignUpForm3);
