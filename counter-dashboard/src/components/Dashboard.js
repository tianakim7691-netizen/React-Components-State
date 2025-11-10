import React, { useState } from "react";
import Counter from "./Counter"; // call child component


 // useState[state count, update function] => start both with 0
 //time "-" reset
function Dashboard() {
  const [counts, setCounts] = useState([0, 0]);
  const[timestamps,setTimestamps] = useState (["-","-"])

  // copy current state, change count, update state
  const updateCount = (index, newValue) => {
    const updatedCounts = [...counts]; // copy current array
    const updatedTimestamps = [...timestamps]; 
    updatedCounts[index] = newValue; // change only one counter
    updatedTimestamps[index] = new Date().toLocaleTimeString(); //upsate timestamps
    setCounts(updatedCounts); // update state
    setTimestamps(updatedTimestamps);
  };

  // reset & total
  const resetAll = () => {
    setCounts([0, 0]);
    setTimestamps(["-","-"]);
  };
  const total = counts[0] + counts[1];

  // {total} = JS expression inside JSX
    // <Counter /> = call child components and give value via props
    // onClick={resetAll} = event handler
    //00,11 reson is 0,1 set upper and botom is set!wow!!!!
    
  return (
    <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px" }}>
      <h2>Total Count: {total}</h2>

      <Counter index={0} count={counts[0]} onCountChange={updateCount} timestamp ={timestamps[0]}/>
      <Counter index={1} count={counts[1]} onCountChange={updateCount} timestamp={timestamps[1]}/>
      <button onClick={resetAll} style={{ marginTop: "10px" }}>
        Reset All
      </button>
    </div>
  );
}

export default Dashboard;