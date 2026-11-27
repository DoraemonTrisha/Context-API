import React, { useContext } from "react"
import { FirstName, LastName } from "./App"
import CompC from "./compC"
const compB = () => {
  const firstnameContext = useContext(FirstName);
  const lastnameContext = useContext(LastName);
  return (
    <>
      <h2>My name is {firstnameContext} {lastnameContext}</h2>
      <br/>
      <CompC />
    </>
  )
}

export default compB
