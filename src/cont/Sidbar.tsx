// import { useState } from "react";

function Sidbar({toggleShow}){
    

    return(
        <>
        <div style={{backgroundColor:"black",width:toggleShow ? "20vw":"0vw",height:"60vh"}}></div>
        </>
    )
}
export default Sidbar;