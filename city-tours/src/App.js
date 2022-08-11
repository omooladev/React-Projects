//* import statements
import { useState, useEffect } from "react";
import axios from "axios";

//* import components
import Loading from "./components/Loading";
import Tours from "./components/Tours";

//* import styles
import "./App.css";

//TODO uri to the server
const uri =
  "https://course-api.com/react-tours-project";

const App = () => {
  //TODO states
  const [tours, setTours] = useState([]);
  const [isLoading, setIsLoading] =
    useState(true);

  //? error states
  const [hasError, setHasError] = useState(false);
  const [errorName, setErrorName] = useState("");
  useEffect(() => {
    fetchData();
  }, []);

  //? functions
  const fetchData = async () => {
    try {
      const { data } = await axios.get(uri);
      setHasError(false);
      setTours(data);
    } catch (error) {
      console.log(error.message);
      setHasError(true);
      setErrorName(error.message);
    }
    setIsLoading(false);
  };
  const refreshToursHandler = () => {
    setIsLoading(true);
    fetchData();
  };
  return (
    <section className="container">
      {isLoading && <Loading />}
      {!isLoading && hasError && (
        <h1 className="error">{errorName}</h1>
      )}
      {!isLoading && !hasError && (
        <Tours
          tours={tours}
          onRefreshTour={refreshToursHandler}
        />
      )}
    </section>
  );
};

export default App;
