import { useContext } from "react";
import { DataContext } from "../../store/data-context";
import styles from "./Section2.module.css";
const Section2 = () => {
  const { section2Data } =
    useContext(DataContext);
  const {
    whyChooseImage,
    headerText,
    paragraphText,
  } = section2Data;

  return (
    <section
      className={styles["main-section__2"]}
    >
      <div
        className={
          styles["main-section__2__image"]
        }
        style={{
          backgroundImage: `url(${whyChooseImage})`,
        }}
      ></div>
      <div
        className={
          styles["main-section__2__text"]
        }
      >
        <h2>{headerText}</h2>
        <p>{paragraphText}</p>
        <p>{paragraphText}</p>
      </div>
    </section>
  );
};

export default Section2;
