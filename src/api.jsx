import { useState } from "react";
export default function Api({updateInfo}){
    const url="https://api.cricapi.com/v1/countries?apikey=dd51c2a9-d62f-4550-9d54-fb45871813b4&offset=0";
    let [country,setCountry]=useState("");
    const [error,setError]=useState(false);
    const getFlag=async ()=>{
        try{
        let response = await fetch(url);
        let jsonResponse=await response.json();
        let obj=jsonResponse.data.find((item)=>{
            return item.name && item.name.toLowerCase().trim() === country.toLowerCase().trim();
        });
        console.log(jsonResponse);
        return obj;
    }
    catch(err){
        throw err;
    }
    }
    let handleSubmit=async (e)=>{
        try{
        e.preventDefault();
        setCountry("");
        let newInfo=await getFlag();
        updateInfo(newInfo);
        }
        catch(err){
            setError(true);
        }
    }
    let handleChange=(e)=>{
        setCountry(e.target.value);
    }
    return(
        < >
            <form onSubmit={handleSubmit} className="search">
                <label htmlFor="Country">Country:</label> &nbsp;
            <input placeholder="enter Country name" id="Country" name="Country" value={country} onChange={handleChange} 
                    style={{height:"20px",width:"250px"}}/>
            <br></br>
            <br></br>
            <button onClick={()=>getFlag()} style={{color:"aqua"}}>Country Flag</button>
            <br></br>
            <br></br>
            {error && <h5 style={{color:"red"}}>Not a Country Name</h5>}
            </form>
        </>
    )
}