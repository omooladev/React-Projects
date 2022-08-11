//? styles
import styles from "./profile.module.css";
const Profile = (props) => {
  const { name, age, picture } = props;
  return (
    
      <section className={styles.profile}>
        <div className={styles["image"]}>
          <img src={picture} alt="person" />
        </div>
        <div className={styles["details"]}>
          <h2>{name}</h2>
          <h4>{age + " years"}</h4>
        </div>
      </section>
      

  );
};

export default Profile;
