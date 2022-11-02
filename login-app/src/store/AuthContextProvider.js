import { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import useHttp from "../hooks/useHttp";
import { LoginAppStates } from "../localStorage";
import { AuthContext } from "./auth-context";
const WEBKEYAPI =
  "AIzaSyDYCXBho4OfgLlnBTKfh9l5ZUp8M0RviGU";
const REALTIMEDATABASEURL =
  "https://login-app-01-01-default-rtdb.firebaseio.com/users.json";

const AuthContextProvider = (props) => {
  const [appStates, setAppStates] = useState(
    LoginAppStates
  );
  const [userData, setUserData] = useState("");

  const [showNavigation, setShowNavigation] =
    useState(false);
  const [isLoading, setIsLoading] =
    useState(false);
  const { sendRequest, getData } = useHttp();
   const history = useHistory();
  const logoutHandler = () => {
    localStorage.removeItem("login-app-states");
    history.push("/auth");
    setAppStates("");
    setUserData("")
  };

  const ToggleNavigationHandler = () => {
    setShowNavigation((prevState) => {
      return !prevState;
    });
  };
  const loginHandler = async (data) => {
    setIsLoading(true);
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${WEBKEYAPI}`;

    const Response = await sendRequest(url, data);
    if (Response) {
      const error = Response.error || ""; //* check if an error occurred
      if (error) {
        setIsLoading(false);
        return Response;
      } else {
        const { localId, idToken } =
          Response.response;

        const response = await getData(
          REALTIMEDATABASEURL,
          localId
        );

        const error = Response.error || ""; //* check if an error occurred
        if (error) {
          setIsLoading(false);
          return response;
        } else {
          setAppStates((prevStates) => {
            return {
              ...prevStates,
              token: idToken,
              isLoggedIn: true,
            };
          });
          setUserData((prevData) => {
            return {
              ...prevData,
              email: response.email,
              firstname: response.firstname,
              lastname: response.lastname,
            };
          });
          setIsLoading(false);
          return response;
        }
      }
    }
  };
  const signUpHandler = async (data) => {
    setIsLoading(true);
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${WEBKEYAPI}`;
    const Response = await sendRequest(url, {
      email: data["email"],
      password: data["password"],
      returnSecureToken: true,
    });
    if (Response) {
      const error = Response["error"];
      const { localId } = Response["getResponse"];
      if (error) {
        setIsLoading(false);
        return Response;
      } else {
        // const verifyEmail =
        //   await sendEmailVerification(
        //     `https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=${WEBKEYAPI}`,
        //     token
        //   );
        const Response = await sendRequest(
          REALTIMEDATABASEURL,
          {
            userID: localId,
            email: data["email"],
            lastname: data["lastname"],
            firstname: data["firstname"],
          }
        );
        setIsLoading(false);
        const { error } = Response;
        if (!error) {
          setUserData((prevData) => {
            return {
              ...prevData,
              email: data["email"],
              lastname: data["lastname"],
              firstname: data["firstname"],
            };
          });
        }
        return Response;
      }
    }
  };
  const resetPasswordHandler = async (
    password
  ) => {
    setIsLoading(true);
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:update?key=${WEBKEYAPI}`;
    const Response = await sendRequest(url, {
      password,
      idToken: appStates.token,
      returnSecureToken: true,
    });
    if (Response) {
      const error = Response.error || ""; //* check if an error occurred

      if (error) {
        setIsLoading(false);
        return Response;
      } else {
       // const { idToken } = Response.response;
        setIsLoading(false);
        return Response;
      }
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
        isLoading,
        isLoggedIn: appStates.isLoggedIn,
        showNavigation,
        ToggleNavigationHandler,
        onResetPassword: (password) =>
          resetPasswordHandler(password),
        login: loginHandler,
        logout: logoutHandler,
        signUp: signUpHandler,
        userData: userData,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );

  // const [emailExist, setEmailExist] = useState({
  //   error: "",
  //   email: "",
  // });
  // const [loginReplyStates, setLoginReplyStates] =
  //   useState({
  //     isLoading: false,
  //     error: false,
  //     reply: "",
  //   });
  // const [
  //   registerReplyStates,
  //   setRegisterReplyStates,
  // ] = useState({
  //   isLoading: false,
  //   error: false,
  //   reply: "",
  // });
  // //* functions

  // const loginHandler = async (data) => {
  //   setLoginReplyStates((prevState) => {
  //     return {
  //       ...prevState,
  //       isLoading: true,
  //       error: false,
  //       reply: "",
  //     };
  //   });
  //   const USER = await LoginUser(
  //     fireBaseUsersUri,
  //     data
  //   );
  //   if (USER.dataExist === "valid") {
  //     setLoginReplyStates((prevState) => {
  //       return {
  //         ...prevState,
  //         isLoading: false,
  //         error: false,
  //         reply: "",
  //       };
  //     });
  //     saveUserDataHandler(USER.data);
  //   } else if (USER.dataExist === "invalid") {
  //     setLoginReplyStates((prevState) => {
  //       return {
  //         ...prevState,
  //         isLoading: false,
  //         error: true,
  //         reply: USER.errorName,
  //       };
  //     });
  //   } else {
  //     setLoginReplyStates((prevState) => {
  //       return {
  //         ...prevState,
  //         isLoading: false,
  //         error: true,
  //         reply: USER,
  //       };
  //     });
  //   }
  // };
  // const saveUserDataHandler = (data) => {
  //   setAppStates((prevStates) => {
  //     return {
  //       ...prevStates,
  //       isLoggedIn: true,
  //       userData: data,
  //     };
  //   });
  // };
  // const signUpHandler = (bool) => {
  //   setAppStates((prevStates) => {
  //     return { ...prevStates, toSignUp: bool };
  //   });
  // };
  // const logoutHandler = () => {
  //   setAppStates((prevStates) => {
  //     return {
  //       ...prevStates,
  //       isLoggedIn: false,
  //       userData: {},
  //     };
  //   });
  // };
  // const saveEmailExistHandler = (
  //   error,
  //   email
  // ) => {
  //   setEmailExist((prevState) => {
  //     return {
  //       ...prevState,
  //       error,
  //       email,
  //     };
  //   });
  // };
  // const saveLoginStateHandler = (
  //   isLoading,
  //   error,
  //   reply
  // ) => {
  //   setLoginReplyStates((prevState) => {
  //     return {
  //       ...prevState,
  //       isLoading,
  //       error,
  //       reply,
  //     };
  //   });
  // };
  // const saveRegisterStateHandler = (
  //   isLoading,
  //   error,
  //   reply
  // ) => {
  //   setRegisterReplyStates((prevState) => {
  //     return {
  //       ...prevState,
  //       isLoading,
  //       error,
  //       reply,
  //     };
  //   });
  // };

  // return (
  //   <AuthContext.Provider
  //     value={{
  //       appStates,
  //       emailExist,
  //       loginReplyStates,
  //       registerReplyStates,
  //       isLoggedIn: appStates.isLoggedIn,
  //       toSignUp: appStates.toSignUp,
  //       userData: appStates.userData,
  //       onSignUp: signUpHandler,
  //       onLogin: loginHandler,
  //       onLogout: logoutHandler,
  //       onSaveUserData: saveUserDataHandler,
  //       onSaveLoginState: saveLoginStateHandler,
  //       onSaveRegisterState:
  //         saveRegisterStateHandler,
  //       onSaveEmailExist: saveEmailExistHandler,
  //     }}
  //   >
  //     {props.children}
  //   </AuthContext.Provider>
  // );
};

export default AuthContextProvider;
