//* import statements
import { Fragment } from "react";
import Header from "./Header/Header";
import LoginForm from "./LoginForm/LoginForm";
const Home = (props) => {
  const { isLoggedIn } = props;

  const loginHandler = (details) => {
    props.onLogin(details);
  };
  const logoutHandler = (bool) => {
    props.onLogout(bool);
  };

  return (
    <Fragment>
      <Header
        isLoggedIn={isLoggedIn}
        onLogout={logoutHandler}
      />
      {!isLoggedIn && (
        <LoginForm onLogin={loginHandler} />
      )}
    </Fragment>
  );
};

export default Home;
