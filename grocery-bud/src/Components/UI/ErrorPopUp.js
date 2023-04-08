import { useCallback, useEffect } from "react";
import PopUp from "./PopUp";

const ErrorPopUp = () => {
  const closePopUpHandler = useCallback(() => {}, []);
  return (
    <PopUp onClick={closePopUpHandler}>
      <h1>Please provide a value</h1>
    </PopUp>
  );
};

export default ErrorPopUp;
