import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "../../components/UI/Button";
import { AuthContext } from "../../store/auth-context";

import styles from "./Navigation.module.css";
const Navigation = (props) => {
  const { showNavigation, isLoggedIn, logout } =
    useContext(AuthContext);

  const logoutHandler = () => {
    logout();
  };

  return (
    <nav
      className={`${styles.navigation} ${
        showNavigation ? styles["active"] : ""
      }`}
    >
      <ul>
        {!isLoggedIn && (
          <li>
            <NavLink
              to="/auth/login"
              activeClassName={
                styles["active_navLink"]
              }
            >
              Log In
            </NavLink>
          </li>
        )}
        {!isLoggedIn && (
          <li>
            <NavLink
              to="/auth/signup"
              activeClassName={
                styles["active_navLink"]
              }
            >
              Sign Up
            </NavLink>
          </li>
        )}
        {isLoggedIn && (
          <li>
            <NavLink
              to="/account/profile"
              activeClassName={
                styles["active_navLink"]
              }
            >
              Profile
            </NavLink>
          </li>
        )}
        {isLoggedIn && (
          <li>
            <Button
              className={styles["logout"]}
              onClick={logoutHandler}
            >
              Logout
            </Button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default React.memo(Navigation);
