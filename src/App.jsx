import { createContext } from "react";
import CompA from "./compA";
import "./App.css";

const FirstName = createContext();
const LastName = createContext();
const Address = createContext();
function App() {
  return (
    <>
      <FirstName.Provider value="Trisha">
        <LastName.Provider value="Dutta">
          <Address.Provider value="Durgapur">
            <CompA />
          </Address.Provider>
        </LastName.Provider>
      </FirstName.Provider>
    </>
  );
}

export default App;
export { FirstName, LastName, Address };
