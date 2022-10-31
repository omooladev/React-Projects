import {
  Link,
  useHistory,
  useRouteMatch,
} from "react-router-dom";
import React, {
  useContext,
  useState,
  useEffect,
} from "react";
import Card from "../UI/Card";
import styles from "./Account.module.css";
import { AuthContext } from "../../store/auth-context";
import Button from "../UI/Button";
import { useCallback } from "react";
const Account = (props) => {
  const match = useRouteMatch();
  const history = useHistory();
  const { revealProfile } = props;
  const [showProfile, setShowProfile] =
    useState(false);
  const toggleProfileHandler = useCallback(() => {
    if (!showProfile) {
      history.push(`${match.url}/profile`);
    } else {
      const url = match.url.split("/")[1];
      history.push(`/${url}`);
    }
  }, []);
  const { userData } = useContext(AuthContext);
  useEffect(() => {
    if (revealProfile) {
      setShowProfile((prevState) => {
        return { ...prevState, revealProfile };
      });
    } else {
      setShowProfile(false);
    }
  }, [revealProfile]);
  return (
    <Card className={styles["home-card"]}>
      <h2>Welcome back!</h2>
      <Button onClick={toggleProfileHandler}>
        {showProfile
          ? "Hide my profile"
          : "Show my profile"}
      </Button>
      {showProfile && (
        <div className={styles.profile}>
          <h3>
            Last Name:<p>{userData.lastName}</p>
          </h3>
          <h3>
            First Name:
            <p>{userData.firstName}</p>
          </h3>
          <h3>
            Email Address:
            <p>{userData.emailAddress}</p>
          </h3>
          <Link
            to={`${match.url}/change-password`}
            className={styles.change_password}
          >
            Change Password
          </Link>
        </div>
      )}
    </Card>
  );
};

export default React.memo(Account);
