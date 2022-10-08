import FormControl from "../UI/FormControl";
//* import styles
// import styles from "./SignUpForm.module.css";
//TODO this contains just two form controls
const SignUpForm2 = (props) => {
  return (
    <FormControl
      Input={{
        type: "email",
        id: "email",
        // value: formState.emailValue,
        // onChange: changeEmailAddressHandler,
        // onBlur: blurInputHandler,
      }}
      Label={{
        child: { label: "Email Address" },
        properties: {
          htmlFor: "email",
        },
      }}
    />
  );
};

export default SignUpForm2;
