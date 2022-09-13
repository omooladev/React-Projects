import { DataContext } from "./data-context";
import { lawData } from "../data";
const DataContextProvider = (props) => {
  return (
    <DataContext.Provider
      value={{
        section1Data: lawData,
      }}
    >
      {props.children}
    </DataContext.Provider>
  );
};

export default DataContextProvider;
