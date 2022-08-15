import Accordion from "./accordion";

import styles from "./questions.module.css";
const Questions = (props) => {
  const { questions } = props;

  return (
    <div
      className={styles["questions-container"]}
    >
      {questions.map((question) => {
        return (
          <Accordion
            key={question.id}
            {...question}
          />
        );
      })}
    </div>
  );
};

export default Questions;
