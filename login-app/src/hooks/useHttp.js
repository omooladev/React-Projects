import axios from "axios";
import { useCallback } from "react";
const useHttp = () => {
  const sendRequest = useCallback(
    async (url, data) => {
      try {
        const request = await fetch(url, {
          method: "POST",
          body: JSON.stringify({
            ...data,
          }),

          headers: {
            "Content-type": "application/json",
          },
        });

        const response = await request.json();

        if (request.ok) {
          return { response };
        }
        const error = response.error;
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
        } else if (
          err.message === "invalid_password"
        ) {
          error =
            "Incorrect Email Address or Password";
        } else {
          error =
            "an error has occurred,please try again";
        }
        return {
          error,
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
      } catch (err) {
        let error;
        if (
          err.message ===
          "Request failed with status code 404"
        ) {
          error = "an error occurred,try again";
        }
        return { error };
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
