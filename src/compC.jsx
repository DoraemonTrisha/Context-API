import React from 'react'
import { FirstName, LastName, Address } from './App'
const CompC = () => {
  return (
    <>
      {/* <FirstName.Consumer>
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
       
      </FirstName.Consumer> */}
      <FirstName.Consumer>
        {(fname) => {
          return(
            <>
              <LastName.Consumer>
                {
                  (lname) => {
                    return(
                      <>
                       <Address.Consumer>
                        {(add) => {
                          return(
                            <> 
                            <h2>{fname} {lname} lives in {add}</h2>
                            </>
                          )
                        }}
                       </Address.Consumer>
                      </>
                    )
                  }
                }
              </LastName.Consumer>
            </>
          )
        }}
      </FirstName.Consumer>
    </>
  )
}

export default CompC
