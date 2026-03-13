import { ParkingSlot } from "../models/ParkingSlot"

export default function ParkingMap({slots}:{slots:ParkingSlot[]}){

  return (

    <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>

      {slots.map(slot=>{

        const color=slot.occupied?"red":"green"

        return(

          <div
            key={slot.id}
            style={{
              width:80,
              height:80,
              background:color,
              color:"white",
              display:"flex",
              alignItems:"center",
              justifyContent:"center",
              borderRadius:6
            }}
          >
            {slot.id} ({slot.size})
          </div>

        )
      })}

    </div>

  )
}