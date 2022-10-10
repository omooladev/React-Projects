import { useCallback, useState } from "react";

const useInput = () => {
  const [inputState, setInputState] = useState({
    value: "",
    isValid: null,
    isTouched: false,
    errorName: "",
  });

  const changeInputHandler = useCallback(
    (event) => {
      const value = event.target.value;
      setInputState((prevState) => {
        return {
          ...prevState,
          value,
          isTouched: true,
        };
      });
    },
    []
  );

  const validateEmail = useCallback((value) => {
    const errorName = "Invalid Email Address";
    const isValid = value.includes("@");
    if (isValid) {
      return setInputState((prevState) => {
        return {
          ...prevState,
          isValid,
          errorName: "",
        };
      });
    }
    return setInputState((prevState) => {
      return {
        ...prevState,
        isValid,
        errorName,
      };
    });
  }, []);
  const validatePassword = useCallback(
    (value) => {
      const errorName =
        "password must be at least 8 characters";
      const isValid = value.trim().length >= 8;
      if (isValid) {
        return setInputState((prevState) => {
          return {
            ...prevState,
            isValid,
            errorName: "",
          };
        });
      }
      return setInputState((prevState) => {
        return {
          ...prevState,
          isValid,
          errorName,
        };
      });
    },
    []
  );
  const validateText = useCallback((value) => {
    const isValid = value.trim().length !== 0;
    if (!isValid) {
      const errorName = "This field is required";
      return setInputState((prevState) => {
        return {
          ...prevState,
          isValid,
          errorName,
        };
      });
    }

    return setInputState((prevState) => {
      return {
        ...prevState,
        isValid,
        errorName: "",
      };
    });
  }, []);
  const validateInput = useCallback(
    (validator) => {
      const { value, type } = validator;
      if (
        type.includes("text") &&
        inputState.isTouched
      ) {
        validateText(value);
      }
      if (
        value.trim().length > 0 &&
        type.includes("email") &&
        inputState.isTouched
      ) {
        validateEmail(value);
      }
      if (
        value.trim().length > 0 &&
        type.includes("password") &&
        inputState.isTouched
      ) {
        validatePassword(value);
      }
    },
    [
      validateText,
      validateEmail,
      validatePassword,
      inputState.isTouched,
    ]
  );

  return {
    inputState,
    changeInputHandler,
    validateInput,
  };
};

export default useInput;
