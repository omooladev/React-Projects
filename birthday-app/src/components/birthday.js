import { useState } from "react";
//? styles
import styles from "./birthday.module.css";

//? data
import data from "../data";

//? components
import Profile from "./UI/profile";
const Birthday = () => {
  let originalLengthOfData =
    data.lengthOfData || 0;
  const [lengthOfData, setLengthOfData] =
    useState(originalLengthOfData);
  const clearDataHandler = () => {
    setLengthOfData((prevData) => {
      return (prevData = 0);
    });
  };
  return (
    <section
      className={styles["birthday-container"]}
    >
      {lengthOfData >= 1 && (
        <h1 className={styles["birthday-header"]}>
          {lengthOfData + " birthdays today"}
        </h1>
      )}
      {lengthOfData >= 1 &&
        data.realData.map((people) => {
          return (
            <Profile
              {...people}
              key={people.id}
            />
          );
        })}
      {lengthOfData < 1 && (
        <p className={styles["no-birthday"]}>
          No birthday Available
        </p>
      )}
      {lengthOfData >= 1 && (
        <button
          type="button"
          className={styles["clear-button"]}
          onClick={clearDataHandler}
        >
          Clear All
        </button>
      )}
    </section>
  );
};

export default Birthday;
