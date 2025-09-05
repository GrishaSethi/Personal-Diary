import React , {useState , useEffect} from "react";
import "../styles/Diary.css"
import Tools from "./Tools";
export default function Diary(props)
{
    const [data , setData] = useState("")
    const [size , setSize] = useState(32)
    const [textColor , setTextColor] = useState("Black")
    const [pageColor , setPageColor] = useState("White")
    
useEffect(() => {
    if (props.time == "")
        return

        if (props.megaData[props.time] == undefined)
    {
        setData("")
        props.setMegaData(previousMegaData =>  {
        const newData = {...previousMegaData} 
        newData[props.time] = ""
        return newData
        })
    }
    else
    {
        setData(props.megaData[props.time])
    }
    },[props.time])
    
    
    
    
    useEffect(() => {
        document.getElementById("data-area").style.fontSize = String(size + "px")
        document.getElementById("data-area").style.color = textColor
        document.getElementById("data-area").style.backgroundColor = pageColor
    }, [size ,textColor , pageColor])
    
    useEffect(() => {

        props.setMegaData(previousMegaData =>  {
            const newData = {...previousMegaData} 
            newData[props.time] = data
            return newData
            })

    }, [data])
    
    function handleChange(event)
    {
        if (event.target.value == null)
            return
        setData(event.target.value)
    }
    return (
        <React.Fragment>
            <div id="page-wrapper">
                <Tools 
                size = {size} setSize = {setSize}
                textColor = {textColor} setTextColor = {setTextColor}
                pageColor = {pageColor} setPageColor = {setPageColor}
                />
                <textarea value ={data} id = "data-area" onChange={handleChange} spellCheck="false"/>
            </div>
        </React.Fragment>
    )
}