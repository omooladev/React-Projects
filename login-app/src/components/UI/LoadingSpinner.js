import styles from "./LoadingSpinner.module.css";
const LoadingSpinner = () => {
  return (
    <div class={styles.loader}>
      <span></span>
      <span></span>
      <span></span>
    </div>
  );
};

export default LoadingSpinner;
