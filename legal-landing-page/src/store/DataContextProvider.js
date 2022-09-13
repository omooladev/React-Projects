import { DataContext } from "./data-context";
import {
  section1Data,
  section2Data,
} from "../data";
const DataContextProvider = (props) => {
  return (
    <DataContext.Provider
      value={{
        section1Data,
        section2Data,
      }}
    >
      {props.children}
    </DataContext.Provider>
  );
};

export default DataContextProvider;
