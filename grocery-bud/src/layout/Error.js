import ErrorModal from "../Components/UI/ErrorModal";
import { useContext } from "react";
import { AuthContext } from "../store/auth-context";
const Error = () => {
  const { message, showModal, onShowModal } =
    useContext(AuthContext);
  return (
    <>
      {showModal && message.type === "error" && (
        <ErrorModal
          title={message.name}
          onConfirm={() => onShowModal(false)}
        />
      )}
    </>
  );
};

export default Error;
