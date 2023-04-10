import { Fragment, useCallback } from "react";
import PopUp from "./PopUp";
import { useDispatch } from "react-redux";
import { appActions } from "../../store/appStore";

const ErrorPopUp = ({ error, onSetError }) => {
  const dispatch = useDispatch();
  const closePopUpHandler = useCallback(() => {
    onSetError("");
    dispatch(appActions.makeBodyFixed({ bodyIsFixed: false }));
  }, [dispatch, onSetError]);
  return (
    <Fragment>
      {error && (
        <PopUp onClick={closePopUpHandler}>
          <h1>Please provide a value</h1>
        </PopUp>
      )}
    </Fragment>
  );
};

export default ErrorPopUp;
