import { useEffect, useState } from "react";
import { LoginAppStates } from "../localStorage";
import axios from "axios";
import { AuthContext } from "./auth-context";

const fireBaseUsersUri =
  "https://login-app-01-01-default-rtdb.firebaseio.com/users.json";
const AuthContextProvider = (props) => {
  const [appStates, setAppStates] = useState(
    LoginAppStates
  );
  const [emailExist, setEmailExist] = useState({
    error: "",
    email: "",
  });
  const [
    registerReplyStates,
    setRegisterReplyStates,
  ] = useState({
    isLoading: false,
    error: false,
    reply: "",
  });
  //* functions

  const loginHandler = () => {
    setAppStates((prevStates) => {
      return { ...prevStates, isLoggedIn: true };
    });
  };
  const signUpHandler = (bool) => {
    setAppStates((prevStates) => {
      return { ...prevStates, toSignUp: bool };
    });
  };
  const logoutHandler = () => {
    setAppStates((prevStates) => {
      return { ...prevStates, isLoggedIn: false };
    });
  };

  const registerUserHandler = async (
    userData
  ) => {
    setRegisterReplyStates((prevState) => {
      return {
        ...prevState,
        isLoading: true,
        error: false,
        reply: "",
      };
    });
    try {
      const Users = await fetchUsers();
      if (
        Users.indexOf(userData.emailAddress) ===
        -1
      ) {
        const { data } = await axios.post(
          "https://login-app-01-01-default-rtdb.firebaseio.com/users.json",
          JSON.stringify(userData)
        );

        setRegisterReplyStates((prevState) => {
          return {
            ...prevState,
            isLoading: false,
            error: false,
            reply: "User registered Successfully",
          };
        });
        return data;
      } else {
        setEmailExist((prevState) => {
          return {
            ...prevState,
            error: true,
            email: userData.emailAddress,
          };
        });
        return setRegisterReplyStates(
          (prevState) => {
            return {
              ...prevState,
              isLoading: false,
              error: false,
              reply: "",
            };
          }
        );
      }
    } catch (error) {
      setRegisterReplyStates((prevState) => {
        return {
          ...prevState,
          isLoading: false,
          error: true,
          reply: error.message,
        };
      });
    }
  };
  const fetchUsers = async () => {
    try {
      const { data } = await axios.get(
        `${fireBaseUsersUri}`
      );
      const keys = [];
      const allEmailAddress = [];
      for (const key in data) {
        keys.push(key);
        allEmailAddress.push(
          data[key].emailAddress
        );
      }
      return allEmailAddress;
    } catch (error) {
      throw new Error(error.message);
    }
  };

  useEffect(() => {
    localStorage.setItem(
      "login-app-states",
      JSON.stringify(appStates)
    );
  }, [appStates]);

  return (
    <AuthContext.Provider
      value={{
        appStates,
        emailExist,
        registerReplyStates,
        isLoggedIn: appStates.isLoggedIn,
        toSignUp: appStates.toSignUp,
        onSignUp: signUpHandler,
        onLogin: loginHandler,
        onLogout: logoutHandler,
        onRegister: registerUserHandler,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
