const Navigation = (props) => {
  const classes = props.className;
  const logoutHandler = () => {
    props.onLogout(true);
  };
  return (
    <nav className={classes}>
      <ul>
        <li>Users</li>
        <li>Admin</li>
        <li onClick={logoutHandler}>Logout</li>
      </ul>
    </nav>
  );
};

export default Navigation;
