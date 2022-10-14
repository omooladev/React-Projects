const useHttp = () => {
  // const [error,setName]
  // https://login-app-01-01-default-rtdb.firebaseio.com/
  // ;
  const sendRequest = async (url, data) => {
    //signup user in firebase authentication
    try {
      const response = await fetch(
        `${url}AIzaSyDYCXBho4OfgLlnBTKfh9l5ZUp8M0RviGU`,
        {
          method: "POST",
          body: JSON.stringify({
            ...data,
            returnSecureToken: true,
          }),

          headers: {
            "Content-type": "application/json",
          },
        }
      );
      const getResponse = await response.json();

      if (response.ok) {
        console.log(getResponse);
        return { error: "", getResponse };
        
      }
      const { message } = getResponse["error"];
      throw new Error(message.toLowerCase());
    } catch (error) {
      return {
        error: error.message,
        getResponse: "",
      };
    }
  };

  return { sendRequest };
};

export default useHttp;
