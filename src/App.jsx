import { createContext } from 'react'
import CompA from "./compA";
import './App.css'

const FirstName = createContext();
 const LastName = createContext()
function App() {
 

  return (
    <>
     <FirstName.Provider value="Trisha">
        <LastName.Provider value = "Dutta">
          <CompA/>
        </LastName.Provider>
     </FirstName.Provider>
    </>
  )
}

export default App
export {FirstName, LastName}
