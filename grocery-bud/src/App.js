import "./App.css";

import Layout from "./layout/Layout";
import AuthContextProvider from "./store/AuthContextProvider";
const App = () => {
  return (
    <AuthContextProvider>
      <Layout />
      
    </AuthContextProvider>
  );
};

export default App;
