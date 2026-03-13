import { useState } from "react"
import ParkingMap from "./ParkingMap"

export default function ParkingUI({parkingLot}:any){

  const [vehicleId,setVehicleId]=useState("")
  const [size,setSize]=useState("S")
  const [entry,setEntry]=useState(0)
  const [result,setResult]=useState("")

  const park=()=>{

    const slot=parkingLot.park(vehicleId,size,entry)

    if(slot) setResult(`Vehicle parked in slot ${slot}`)
    else setResult("No slot available")
  }

  const unpark=()=>{

    const fee=parkingLot.unpark(vehicleId)

    if(fee) setResult(`Fee ₱${fee}`)
    else setResult("Vehicle not found")
  }

  return(

    <div className="parking-card">

      <h2>OO Parking Lot</h2>

      <input
        placeholder="Vehicle ID"
        onChange={e=>setVehicleId(e.target.value)}
      />

      <select onChange={e=>setSize(e.target.value)}>
        <option value="S">Small</option>
        <option value="M">Medium</option>
        <option value="L">Large</option>
      </select>

      <button onClick={park}>Park</button>
      <button onClick={unpark}>Unpark</button>

      <p>{result}</p>

      <ParkingMap slots={parkingLot.slots}/>

    </div>
  )
}