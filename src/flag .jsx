import "./Flag_style.css";
export default function Flag({name}){
    const flagUrl = name?.genericFlag;
    const countryName = name?.name || "Country";
    if (!flagUrl) {
        return <div className="loading-message">Invalid Country Name or Name not present in our Database</div>;
    }
    return(
        <div className="flag-container">
            <h2>{countryName}</h2>
            <img 
                src={flagUrl} 
                className="flags" 
                alt={`${countryName} flag`}
            ></img>
        </div>
    );

}