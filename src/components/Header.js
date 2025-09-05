import React,{useState} from "react";
import "../styles/Header.css"
export default function Header(props)
{
    function handleChange(event)
    {
        props.setTime(event.target.value)
    }
    return (
        <React.Fragment>
            <div id = "header-wrapper">
                <div>
                    Personal Diary Application
                </div>
                <div>

                    Date :  
                    <input type = "date" className="date-sheet"  value={props.time} onChange={handleChange}/>
                    
                </div>
                
            </div>
            </React.Fragment>
    )
}