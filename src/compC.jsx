import React from 'react'
import { FirstName, LastName } from './App'
const compC = () => {
  return (
    <>
      <FirstName.Consumer>
        {(fname) => {
             return(
            <>
             <LastName.Consumer>
                {(lname) => {
                     return(
                    <>
                      My name is {fname} {lname}
                    </>
                )
                }}
               
             </LastName.Consumer>
            </>
        )
        }}
       
      </FirstName.Consumer>
    </>
  )
}

export default compC
