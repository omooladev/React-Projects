import { useReducer } from "react";
import { FormDefaultState } from "../Reducers/FormDefaultState";
import FormReducer from "../Reducers/FormReducer";

const useInput = () => {
  const [formState, dispatchForm] = useReducer(
    FormReducer,
    FormDefaultState
  );

  const changeInputHandler = (
    event,
    { type }
  ) => {
    const value = event.target.value;
    dispatchForm({ type, value });
  };

  

  return { formState, changeInputHandler };
};

export default useInput;
