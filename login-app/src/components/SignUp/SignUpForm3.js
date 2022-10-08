import { useEffect } from "react";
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
    const value = passwordValue;
    validatePassword({
      value,
      type: "text password",
    });
  }, [validatePassword, passwordValue]);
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

export default SignUpForm3;
