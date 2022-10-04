import {
  Link,
  useRouteMatch,
} from "react-router-dom";
import styles from "./NoAccount.module.css";
const NoAccount = () => {
  const match = useRouteMatch();
  return (
    <section className={styles.no_account}>
      <p>Don't have an account?</p>
      <Link
        to={match.path.replace(
          "/login",
          "/signup"
        )}
      >
        Sign up
      </Link>
    </section>
  );
};

export default NoAccount;
