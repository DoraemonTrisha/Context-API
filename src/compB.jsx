import React, { useContext } from "react"
import { FirstName, LastName, Address } from "./App"
import CompC from "./compC"
const compB = () => {
  // const firstnameContext = useContext(FirstName);
  // const lastnameContext = useContext(LastName);
  // const addressContext = useContext(Address);
  return (
    <>
      {/* <h2>My name is {firstnameContext} {lastnameContext} and I live in {addressContext}</h2> */}
      <br/>
      <CompC />
    </>
  )
}

export default compB
