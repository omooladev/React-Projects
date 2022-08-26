import styles from "./Card.module.css";
const Card = (props) => {
  let classes;
  if (props.className) {
    classes = styles.card + " " + props.className;
  } else {
    classes = styles.card;
  }

  return (
    <section className={classes}>
      {props.children}
    </section>
  );
};

export default Card;
