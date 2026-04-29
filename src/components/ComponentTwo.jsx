import React from 'react'
import { GlobalContext } from '../context/Context';
import { useContext } from "react";

const ComponentTwo = () => {
      let { state, dispatch } = useContext(GlobalContext);
       const handleChange=()=>{
   const nextTheme = state.darkTheme ? "light" :"dark"
   dispatch({
    type:"CHANGE_THEME",
    payload :nextTheme
   })
   }
      const handleClick =() =>{
     dispatch({
      type :"CHANGE_NAME",
      payload : "Seher",


     }
     )
      }
  return (
    <div style={{
        backgroundColor:state.darkTheme ? "#000000" :"#bdbdbd",
        color:state.darkTheme ? "#ffffff" :"#000000",
        height:"100vh",
        display:"flex",
        flexDirection:"column",
        alignItems:"center",
        gap:"15px",
        justifyContent:"center",

    }}>
      <h1 >Component two</h1>
     <h1 >{state.name}</h1>
         <button onClick={handleClick}>Change name</button>
          <button onClick={handleChange}>Change theme</button>
    </div>
  )
}

export default ComponentTwo
