import styles from "./ContactForm.module.css";
import FormAction from "./FormAction";
import FormControls from "./FormControls";

const ContactForm = () => {
  return (
    <form className={styles.form}>
      <h3>CONTACT US</h3>
      <h6>
        contact us to know more about our services
      </h6>
      <FormControls />
      <p>Reply here</p>
      <FormAction />
    </form>
  );
};

export default ContactForm;
