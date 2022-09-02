export const getLoggedIn = () => {
  const isLoggedIn =
    localStorage.getItem("isLoggedIn");
  if (isLoggedIn) {
    return isLoggedIn;
  }
};
