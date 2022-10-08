import { useEffect } from "react";
import useInput from "../../hooks/useInput";
import FormControl from "../UI/FormControl";

//TODO this contains just two form controls
const SignUpForm2 = (props) => {
  const {
    inputState: emailState,
    changeInputHandler: changeEmail,
    validateInput: validateEmail,
  } = useInput();

  const {
    value: emailValue,
    isValid: emailIsValid,
    errorName: emailErrorName,
  } = emailState;

  useEffect(() => {
    const value = emailValue;
    validateEmail({
      value,
      type: "text email",
    });
  }, [validateEmail, emailValue]);
  return (
    <FormControl
      Input={{
        type: "email",
        id: "email",
        // value: formState.emailValue,
        onChange: changeEmail,
        // onBlur: blurInputHandler,
      }}
      Label={{
        child: { label: "Email Address" },
        properties: {
          htmlFor: "email",
        },
      }}
      errorName={emailErrorName}
      inputIsValid={emailIsValid}
    />
  );
};

export default SignUpForm2;
