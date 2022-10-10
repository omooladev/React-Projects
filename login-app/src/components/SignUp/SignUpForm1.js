import React from "react";

import { useEffect } from "react";
import useInput from "../../hooks/useInput";

import FormControl from "../UI/FormControl";
//* import styles

//TODO this contains just two form controls
const SignUpForm1 = (props) => {
  // console.log("signed up 1");
  const {
    inputState: lastNameState,
    changeInputHandler: changeLastName,
    validateInput: validateLastName,
  } = useInput();
  const {
    inputState: firstNameState,
    changeInputHandler: changeFirstName,
    validateInput: validateFirstName,
  } = useInput();

  const {
    value: lastNameValue,
    isValid: lastNameIsValid,
    errorName: lastNameErrorName,
  } = lastNameState;

  const {
    value: firstNameValue,
    isValid: firstNameIsValid,
    errorName: firstNameErrorName,
  } = firstNameState;

  useEffect(() => {
    const timeOut = setTimeout(() => {
      validateLastName({
        value: lastNameValue,
        type: "text",
      });
    }, 500);
    return () => {
      clearTimeout(timeOut);
    };
  }, [lastNameValue, validateLastName]);
  useEffect(() => {
    const timeOut = setTimeout(() => {
      validateFirstName({
        value: firstNameValue,
        type: "text",
      });
    }, 500);

    return () => {
      clearTimeout(timeOut);
    };
  }, [firstNameValue, validateFirstName]);

  useEffect(() => {
    const timeOut = setTimeout(() => {
      props.getData({
        lastname: lastNameValue,
        firstname: firstNameValue,
      });
    }, 500);
    return () => {
      clearTimeout(timeOut);
    };
  }, [lastNameValue, firstNameValue, props]);

  return (
    <>
      <FormControl
        Input={{
          type: "text",
          id: "lastname",
          onChange: changeLastName,
        }}
        Label={{
          child: { label: "Last Name" },
          properties: {
            htmlFor: "lastname",
          },
        }}
        errorName={lastNameErrorName}
        inputIsValid={lastNameIsValid}
      />

      <FormControl
        Input={{
          type: "text",
          id: "firstname",
          onChange: changeFirstName,
        }}
        Label={{
          child: { label: "First Name" },
          properties: {
            htmlFor: "firstname",
          },
        }}
        errorName={firstNameErrorName}
        inputIsValid={firstNameIsValid}
      />
    </>
  );
};

export default React.memo(SignUpForm1);
