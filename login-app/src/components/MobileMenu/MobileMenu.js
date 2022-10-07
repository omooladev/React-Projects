import { useContext } from "react";
import { AuthContext } from "../../store/auth-context";
import styles from "./MobileMenu.module.css";

const MobileMenu = (props) => {
  const {
    ToggleNavigationHandler,
    showNavigation,
  } = useContext(AuthContext);
  const clickMobileMenuHandler = (event) => {
    ToggleNavigationHandler();
    // let element;
    // const className = event.target.className;
    // if (className === "mobile-menu-list") {
    //   element = event.target.parentElement;
    // } else {
    //   element = event.target;
    // }
    // element.classList.toggle(styles["active"]);
    // ToggleNavigationHandler();
  };
  return (
    <ul
      className={`${styles["mobile-menu"]} ${
        showNavigation ? styles["active"] : ""
      }`}
      onClick={clickMobileMenuHandler}
    >
      <li className="mobile-menu-list"></li>
      <li className="mobile-menu-list"></li>
      <li className="mobile-menu-list"></li>
    </ul>
  );
};

export default MobileMenu;
