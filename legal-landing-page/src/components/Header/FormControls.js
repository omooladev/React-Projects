import Input from "../UI/Input";
import styles from "./FormControls.module.css";

const FormControls = () => {
  return (
    <div className={styles.form_controls}>
      <div className={styles.form_control}>
        <label>Name</label>
        <Input type="text" />
      </div>
      <div className={styles.form_control}>
        <label>Mobile</label>
        <Input type="tel" />
      </div>
      <div className={styles.form_control}>
        <label>Email</label>
        <Input type="email" />
      </div>
      <div className={styles.form_control}>
        <label>Available Practice</label>
        <Input type="text" />
      </div>
      <div className={styles.form_control}>
        <label>Attorneys</label>
        <Input type="text" />
      </div>
    </div>
  );
};

export default FormControls;
