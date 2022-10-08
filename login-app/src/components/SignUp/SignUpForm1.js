import FormControl from "../UI/FormControl";
//* import styles

//TODO this contains just two form controls
const SignUpForm1 = () => {
  return (
    <>
      <FormControl
        Input={{
          type: "text",
          id: "lastname",
          // value: formState.lastNameValue,
          // onChange: changeLastNameHandler,
        }}
        Label={{
          child: { label: "Last Name" },
          properties: {
            htmlFor: "lastname",
          },
        }}
      />

      <FormControl
        Input={{
          type: "text",
          id: "firstname",
          // value: formState.firstNameValue,
          // onChange: changeFirstNameHandler,
          // onBlur: blurInputHandler,
        }}
        Label={{
          child: { label: "First Name" },
          properties: {
            htmlFor: "firstname",
          },
        }}
      />
    </>
  );
};

export default SignUpForm1;
