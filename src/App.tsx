import { useState } from "react";
import Header from "./cont/Header";
import Sidbar from "./cont/Sidbar";

function App(){
  const[show,setShow]=useState(false)
  function toggle(){
    setShow(!show)
  }
  return(

    <>
    <Header toggleShow={toggle}/>
    <Sidbar toggleShow={show}/>

    </>
  )
}
export  default App;