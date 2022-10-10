import React from "react";
export const AuthContext = React.createContext({
  showNavigation: false,
  ToggleNavigationHandler: () => {},

  appStates: {},
  emailExist: { error: "", email: "" },
  toSignUp: false,

  onSignUp: () => {},
  onLogin: () => {},
  onLogout: () => {},
  onRegister: () => {},

  onSaveLoginState: () => {},
  onSaveRegisterState: () => {},
  loginReplyStates: {
    isLoading: false,
    error: false,
    reply: "",
  },
  registerReplyStates: {
    isLoading: false,
    error: false,
    reply: "",
  },
  onSaveEmailExist: () => {},
});
