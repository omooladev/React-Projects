import { useContext } from "react";
import { DataContext } from "../../store/data-context";
import styles from "./Section5.module.css";

const Section5 = () => {
  const { section5Data } =
    useContext(DataContext);

  console.log(section5Data);

  return (
    <section
      className={styles["main-section__5"]}
    >
      <h2>Our Testimonials</h2>
      {section5Data.map((data) => {
        return (
          <section
            key={data.id}
            className={
              styles[
                "main-section__5__testimonials"
              ]
            }
          >
            <div
              className={
                styles[
                  "main-section__5__testimonials"
                ]
              }
            >
              <div
                style={{
                  backgroundImage: `url(${data.image})`,
                }}
                id={
                  styles[
                    "main-section__5__testimonials__image"
                  ]
                }
              ></div>
              <div
                id={
                  styles[
                    "main-section__5__testimonials__text"
                  ]
                }
              >
                <h3>{data.name}</h3>
                <h4>{data.location}</h4>
              </div>
            </div>
            <p>{data.about}</p>
          </section>
        );
      })}
    </section>
  );
};

export default Section5;
