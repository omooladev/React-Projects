//* import statements
import { useState, useEffect } from "react";
import Navigation from "./Navigation";
import styles from "./Header.module.css";
import MobileMenu from "../../MobileMenu/MobileMenu";
const Header = (props) => {
  const { isLoggedIn } = props;
  //*states
  const [showNavigation, setShowNavigation] =
    useState(false);
  //* functions
  const showNavigationHandler = (bool) => {
    setShowNavigation(bool);
  };
  const logoutHandler = (bool) => {
    props.onLogout(bool);
  };
  useEffect(() => {
    if (!isLoggedIn) {
      setShowNavigation(false);
    }
  }, [isLoggedIn]);
  return (
    <div className={styles["header"]}>
      <h1 id={styles["header-logo"]}>
        A typical Page
      </h1>
      {isLoggedIn && (
        <Navigation
          className={styles["header__navigation"]}
          onLogout={logoutHandler}
        />
      )}
      {isLoggedIn && showNavigation && (
        <Navigation
          className={
            styles["mobile-menu__navigation"]
          }
          onLogout={logoutHandler}
        />
      )}

      {isLoggedIn && (
        <MobileMenu
          onShowNavigation={showNavigationHandler}
        />
      )}
    </div>
  );
};

export default Header;
