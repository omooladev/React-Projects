import React, { useEffect } from "react";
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
    const timeOut = setTimeout(() => {
      validateEmail({
        value: emailValue,
        type: "text email",
      });
    }, 500);
    return () => {
      clearTimeout(timeOut);
    };
  }, [validateEmail, emailValue]);

  useEffect(() => {
    const timeOut = setTimeout(() => {
      props.getData({
        email: emailValue,
      });
    }, 500);
    return () => {
      clearTimeout(timeOut);
    };
  }, [emailValue, props]);
  return (
    <FormControl
      Input={{
        type: "email",
        id: "email",

        onChange: changeEmail,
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

export default React.memo(SignUpForm2);
