import FormControl from "../UI/FormControl";
//* import styles
//TODO this contains just two form controls
const SignUpForm3 = (props) => {
  return (
    <FormControl
      Input={{
        type: "password",
        id: "password",
        placeholder: "at least 8 characters",
        // value: formState.passwordValue,
        // onChange: changePasswordHandler,
        // onBlur: blurInputHandler,
      }}
      Label={{
        child: {
          label: "Password",
        },
        properties: {
          htmlFor: "password",
        },
      }}
    />
  );
};

export default SignUpForm3;
