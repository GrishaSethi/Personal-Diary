import React , {useState , useEffect} from "react"
import "../styles/Tools.css"
export default function Tools(props)
{
    return (
        <React.Fragment>
            <div id = "tool-wrapper">
                <div>
                    Font Size
                    <button onClick={() => props.setSize(previousSize =>previousSize == 0 ? previousSize :  previousSize - 1)} id ="font-control" className="dec">-</button>
                    {props.size}
                    <button onClick={() => props.setSize(previousSize => previousSize + 1)} id ="font-control" className="inc">+   </button>
                </div>

                <div>
                    Text Color  
                    <select id = "text-color" className="select" value={props.textColor} onChange={(event) => 
                    { props.setTextColor(event.target.value) }}>
                            <option value="Black">Black ⬛</option>
                            <option value="White">White ⬜</option>
                            <option value="Blue">Blue   🟦</option>
                            <option value="Orange">Orange   🟧</option>
                            <option value="Green">Green 🟩</option>
                            <option value="Yellow">Yellow 🟨</option>

                    </select>
                </div>

                <div>
                    Page Color  
                    <select id = "page-color" className="select" value={props.pageColor} onChange={(event) => 
                    { props.setPageColor(event.target.value) }}>
                            <option value="White">White ⬜</option>
                            <option value="Black">Black ⬛</option>
                            <option value="Yellow">Yellow 🟨</option>
                            <option value="Green">Green 🟩</option>
                            <option value="Blue">Blue   🟦</option>
                            <option value="Orange">Orange   🟧</option>


                    </select>
                </div>

            </div>
        </React.Fragment>
    )
}