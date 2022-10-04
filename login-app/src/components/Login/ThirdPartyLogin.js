import { FcGoogle } from "react-icons/fc";
import {
  BsFacebook,
  BsTwitter,
} from "react-icons/bs";
import Button from "../UI/Button";
import styles from "./ThirdPartyLogin.module.css";
const ThirdPartyLogin = () => {
  return (
    <section className={styles.icons}>
      <Button>
        <FcGoogle />
      </Button>
      <Button>
        <BsTwitter />
      </Button>
      <Button>
        <BsFacebook />
      </Button>
    </section>
  );
};

export default ThirdPartyLogin;
