import React from "react";
export const AuthContext = React.createContext({
  appStates: {},
  emailExist: { error: "", email: "" },
  toSignUp: false,
  onSignUp: () => {},
  onLogin: () => {},
  onLogout: () => {},
  onRegister: () => {},
  registerReplyStates: {
    isLoading: false,
    error: false,
    reply: "",
  },
});
