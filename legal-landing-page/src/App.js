import { Fragment } from "react";
import Header from "./components/Header/Header";
import logo from "./assets/logo.png";
import headerBackground from "./assets/banner-bg.jpg";
import faceOfHeader from "./assets/banner-left.png";
import "./App.css";

function App() {
  const headerImages = {
    logo,
    headerBackground,
    faceOfHeader,
  };
  return (
    <Fragment>
      <Header {...headerImages} />
    </Fragment>
  );
}

export default App;
