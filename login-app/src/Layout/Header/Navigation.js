import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../store/auth-context";

import styles from "./Navigation.module.css";
const Navigation = (props) => {
  const { showNavigation, isLoggedIn } =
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
            <Link
              className={styles["logout"]}
              to="/logout"
            >
              Logout
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default React.memo(Navigation);
