import styles from "./ContactForm.module.css";
import FormControls from "./FormControls";

const ContactForm = () => {
  return (
    <form className={styles.form}>
      <h3>CONTACT US</h3>
      <h6>
        contact us to know more about our services
      </h6>
      <FormControls />
      <div className={styles.form_actions}></div>
    </form>
  );
};

export default ContactForm;
