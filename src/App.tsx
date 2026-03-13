import ParkingUI from "./components/ParkingUI"
import { ParkingLot } from "./services/ParkingLot"
import { slots } from "./data/ParkingMap"
import "./App.css"

const parkingLot=new ParkingLot(slots)

function App(){

  return(

    <div className="app-container">

      <ParkingUI parkingLot={parkingLot}/>

    </div>

  )
}

export default App