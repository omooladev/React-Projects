import { Fragment } from "react";
import Header from "./components/Header/Header";
import logo from "./assets/logo.png";
import headerBackground from "./assets/banner-bg.jpg";
import faceOfHeader from "./assets/banner-left.png";
import "./App.css";
import Main from "./components/Main/Main";
import DataContextProvider from "./store/DataContextProvider";
import Footer from "./components/Footer/Footer";

function App() {
  const headerImages = {
    logo,
    headerBackground,
    faceOfHeader,
  };
  return (
    <Fragment>
      <Header {...headerImages} />
      <DataContextProvider>
        <Main />
      </DataContextProvider>
      <Footer />
    </Fragment>
  );
}

export default App;
