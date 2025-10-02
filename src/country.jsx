import { useState } from "react";
import Api from "./api";
import Flag from "./flag ";

export default function Country(){
    let [countryName,setCountryName]=useState({});
    let updateInfo=(newInfo)=>{
        setCountryName(newInfo);
    }
    return(
        <div>
            <h1><i>Country Flag</i></h1>
    <Api updateInfo={updateInfo}/>
    <Flag name={countryName} />
    </div>
)}