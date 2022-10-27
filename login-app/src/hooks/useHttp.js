import axios from "axios";
import { useCallback } from "react";
const useHttp = () => {
  const sendRequest = useCallback(
    async (url, data) => {
      //signup user in firebase authentication

      try {
        const response = await fetch(url, {
          method: "POST",
          body: JSON.stringify({
            ...data,
            returnSecureToken: true,
          }),

          headers: {
            "Content-type": "application/json",
          },
        });

        const getResponse = await response.json();

        if (response.ok) {
          return { error: "", getResponse };
        }
        const error = getResponse["error"];
        if (error.message) {
          throw new Error(
            error.message.toLowerCase()
          );
        } else {
          throw new Error(error.toLowerCase());
        }
      } catch (err) {
        let error;
        if (err.message === "email_exists") {
          error = "Email Address already exist";
        } else if (
          err.message === "email_not_found"
        ) {
          error = "User not found";
        } else {
          error = err.message;
        }
        return {
          error,
          getResponse: "",
        };
      }
    },
    []
  );
  // const sendEmailVerification = async (
  //   url,
  //   token
  // ) => {
  //   try {
  //     const response = await fetch(url, {
  //       method: "POST",
  //       body: JSON.stringify({
  //         idToken: token,
  //         requestType: "VERIFY_EMAIL",
  //       }),

  //       headers: {
  //         "Content-type": "application/json",
  //       },
  //     });

  //     const getResponse = await response.json();

  //     console.log(getResponse);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const FindUser = (data, userID) => {
    for (const key in data) {
      if (data[key].userID === userID) {
        return data[key];
      }
    }
  };
  const getData = useCallback(
    async (url, userID) => {
      try {
        const { data } = await axios.get(url);

        const userDetails = await FindUser(
          data,
          userID
        );

        return userDetails;
      } catch (error) {
        return error;
      }
    },
    []
  );

  return {
    sendRequest,
    getData,
    //sendEmailVerification,
  };
};

export default useHttp;
