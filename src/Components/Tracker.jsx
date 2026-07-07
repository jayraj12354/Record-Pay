import React, { useEffect, useState } from "react"
import "./Tracker.css"

const Tracker=()=>{

let [arr,changeArr]=useState([])

const btnclick=(e)=>{
    
e.preventDefault()
changeArr([...arr,[e.target.amount.value,e.target.name.value,e.target.date.value,e.target.options.value]])
console.log(arr)
e.target.reset();

}

// console.log(arr)
let removeEle=(ind)=>{
changeArr([...arr].filter((x,i)=>{
    return i!=ind
}))
}


let copy=arr.map((lis,ind)=>{

    return(<li className="lis" key={ind}>

       <h2 className="amount-lis" style={{ color: lis[3] === "paid" ? "#FF6B6B" : "#5EEAB8" ,fontWeight:"bold"}}>{(lis[3] === "paid" ? "- " : "+ ") + lis[0]}</h2>
        <h2 className="name-lis" style={{color:"#f5ca79",fontWeight:"bold"}}>{lis[1]}</h2>
        <h2 className="date-lis"  style={{color:"#A3ABC2",fontWeight:"bold",cursor:"pointer"}}>{lis[2]}</h2>
        <button className="rm-btn"  onClick={()=>{removeEle(ind)}}>x</button>

        </li>)
})


return(
        <div className="main">
            
            <nav className="nav">

            </nav>

            <form className="form" onSubmit={(e)=>btnclick(e)}>

               
                <div className="box">
                     {/* <label htmlFor="amount">amount</label> */}
                    <input type="number" name="amount" id="amount" className="num" required placeholder="Enter Amount ..." style={{ color: "#5EEAB8" ,fontWeight:"bold"}}/>

                    {/* <label htmlFor="name">name</label> */}
                    <input type="text" name="name" id="name" className="name" required placeholder="Enter Name ..." style={{color:"#f5ca79",fontWeight:"bold"}}/>

                </div>
                <div className="box">
                    {/* <label htmlFor="date">name</label> */}
                    <input type="date" name="date" id="date" className="date" required style={{color:"#A3ABC2",fontWeight:"bold"}}/>

                    {/* <label htmlFor="options">options</label> */}
                    <select id="options" name="options" className="opt" required  style={{color:"#6EE7FF"}}>
                        <option value="received" style={{padding:"10px",border:"1px solid green"}}>Received</option>
                        <option value="paid" style={{padding:"10px"}}>Paid</option>
                    </select>

                    <button id="submit"  className="btn" style={{color:"#F4F4F5"}}>Add Record</button>
                </div>
            </form>

            <div className="divlist" style={{ width:"1000px",margin:"auto"}}>
                <ul className="record">
                    {copy}
                </ul>
            </div>
        </div>
    )
}

export default Tracker