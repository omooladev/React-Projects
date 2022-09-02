export const formDefaultState = {
  emailValue: "",
  passwordValue: "",
  emailIsValid: null,
  passwordIsValid: null,
  formIsValid: null,
};
export const FormReducer = (state, action) => {
  if (action.type === "EMAIL_INPUT") {
    return {
      ...state,
      emailValue: action.value,
      emailIsValid: action.value.includes("@"),
    };
  }
  if (action.type === "PASSWORD_INPUT") {
    return {
      ...state,
      passwordValue: action.value,
      passwordIsValid:
        action.value.trim().length > 6,
    };
  }
  if (action.type === "EMAIL_BLUR") {
    return {
      ...state,
      emailIsValid:
        state.emailValue.includes("@"),
    };
  }
  if (action.type === "PASSWORD_BLUR") {
    return {
      ...state,
      passwordIsValid:
        state.passwordValue.trim().length > 6,
    };
  }
  if (action.type === "FORM_VALIDITY") {
    return {
      ...state,
      formIsValid:
        state.emailIsValid &&
        state.passwordIsValid,
    };
  }

  throw new Error("action type invalid");
};
