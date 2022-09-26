import { useContext } from "react";
import { AuthContext } from "../store/auth-context";

import Error from "./Error";

const Layout = () => {
  const { message } = useContext(AuthContext);
  return (
    <>
      <Error />
      {message.type === "success" && (
        <p id={"success"}>{message.name}</p>
      )}
      <h1 id="grocery-header">Grocery Bud</h1>
    </>
  );
};

export default Layout;
