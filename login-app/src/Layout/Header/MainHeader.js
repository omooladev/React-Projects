import Navigation from "./Navigation";
import MobileMenu from "../../components/MobileMenu/MobileMenu";
import styles from "./MainHeader.module.css";

const MainHeader = () => {
  const ToggleNavigationHandler = (showNav) => {
    console.log(showNav);
  };
  return (
    <div className={styles["header"]}>
      <h1 id={styles["header-logo"]}>
        A typical Page
      </h1>
      <Navigation />
      <MobileMenu
        onShowNavigation={ToggleNavigationHandler}
      />
    </div>
  );
};

export default MainHeader;
