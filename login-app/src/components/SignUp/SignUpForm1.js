import { useEffect } from "react";
import useInput from "../../hooks/useInput";
import FormControl from "../UI/FormControl";
//* import styles

//TODO this contains just two form controls
const SignUpForm1 = () => {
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
    const value = lastNameValue;
    validateLastName({
      value,
      type: "text lastname",
    });
  }, [validateLastName, lastNameValue]);

  useEffect(() => {
    const value = firstNameValue;
    validateFirstName({
      value,
      type: "text firstname",
    });
  }, [validateFirstName, firstNameValue]);

  return (
    <>
      <FormControl
        Input={{
          type: "text",
          id: "lastname",
          onChange: (event) =>
            changeLastName(event, {
              type: "INPUT",
            }),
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
          onChange: (event) =>
            changeFirstName(event, {
              type: "INPUT",
            }),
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

export default SignUpForm1;
