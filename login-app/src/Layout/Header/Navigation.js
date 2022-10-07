import React, { useContext } from "react";
import {
  NavLink,
  useRouteMatch,
} from "react-router-dom";
import { AuthContext } from "../../store/auth-context";

import styles from "./Navigation.module.css";
const Navigation = (props) => {
  const match = useRouteMatch();
  console.log(match);
  const isLoggedIn = false;
  const { showNavigation } =
    useContext(AuthContext);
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
        {isLoggedIn && <li>Profile</li>}
        {isLoggedIn && <li>Logout</li>}
      </ul>
    </nav>
  );
};

export default React.memo(Navigation);
