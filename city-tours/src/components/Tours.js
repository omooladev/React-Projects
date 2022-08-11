import { useState } from "react";
//? import components
import Tour from "./Tour";
//? styles
import styles from "./Tours.module.css";

const Tours = (props) => {
  const [tours, setTours] = useState(props.tours);

  const deleteTourHandler = (id) => {
    const newTour = tours.filter(
      (tour) => tour.id !== id
    );
    setTours(newTour);
  };

  const refreshToursHandler = () => {
    props.onRefreshTour();
  };
  return (
    <>
      {tours.length > 0 && (
        <section
          className={styles["tours-container"]}
        >
          <h1 className={styles["our-tours"]}>
            Our Tours
          </h1>
          <span id={styles["line"]}></span>
          {tours.map((tour) => {
            return (
              <Tour
                key={tour.id}
                {...tour}
                onDeleteTour={() =>
                  deleteTourHandler(tour.id)
                }
              />
            );
          })}
        </section>
      )}
      {tours.length === 0 && (
        <section
          className={styles["tours-container"]}
        >
          <h1 className={styles["our-tours"]}>
            No Tours Left
          </h1>
          <button
            className={styles["button"]}
            type="button"
            onClick={refreshToursHandler}
          >
            Refresh
          </button>
        </section>
      )}
    </>
  );
};

export default Tours;
