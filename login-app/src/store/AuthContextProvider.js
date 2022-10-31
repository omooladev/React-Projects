import { useState } from "react";
import useHttp from "../hooks/useHttp";

import { AuthContext } from "./auth-context";
// const fireBaseUsersUri =
//   "https://login-app-01-01-default-rtdb.firebaseio.com/users.json";

const WEBKEYAPI =
  "AIzaSyDYCXBho4OfgLlnBTKfh9l5ZUp8M0RviGU";
const REALTIMEDATABASEURL =
  "https://login-app-01-01-default-rtdb.firebaseio.com/users.json";

const AuthContextProvider = (props) => {
  const [userData, setUserData] = useState("");
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);
  const [showNavigation, setShowNavigation] =
    useState(false);
  const [isLoading, setIsLoading] =
    useState(false);
  const { sendRequest } = useHttp();
  //getData

  const ToggleNavigationHandler = () => {
    setShowNavigation((prevState) => {
      return !prevState;
    });
  };
  const loginHandler = async (data) => {
    return setIsLoggedIn(true);
    // setIsLoading(true);
    // const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${WEBKEYAPI}`;

    // const Response = await sendRequest(url, data);
    // if (Response) {
    //   const error = Response["error"];
    //   const { localId } = Response["getResponse"];
    //   if (error) {
    //     setIsLoading(false);
    //     return Response;
    //   } else {
    //     const Response = await getData(
    //       REALTIMEDATABASEURL,
    //       localId
    //     );
    //     setIsLoading(false);
    //     return Response;
    //   }
    // }
  };
  const signUpHandler = async (data) => {
    setIsLoading(true);
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${WEBKEYAPI}`;
    const Response = await sendRequest(url, {
      email: data["email"],
      password: data["password"],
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
  const resetPasswordHandler = () => {
    setIsLoading(true);
  };
  return (
    <AuthContext.Provider
      value={{
        isLoading,
        isLoggedIn,
        showNavigation,
        ToggleNavigationHandler,
        onResetPassword: resetPasswordHandler,
        login: loginHandler,
        signUp: signUpHandler,
        userData: userData,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
  // const [appStates, setAppStates] = useState(
  //   LoginAppStates
  // );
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

  // useEffect(() => {
  //   localStorage.setItem(
  //     "login-app-states",
  //     JSON.stringify(appStates)
  //   );
  // }, [appStates]);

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
