import { ParkingSlot } from "../models/ParkingSlot"
import type { Ticket, VehicleSize } from "../types/parking"
import { FeeCalculator } from "./feeCalculator"

export class ParkingLot{

  slots:ParkingSlot[]
  tickets:Map<string,Ticket>=new Map()
  lastExit:Map<string,{time:number,ticket:Ticket}>=new Map()

  constructor(slots:ParkingSlot[]){
    this.slots=slots
  }

  park(vehicleId:string,vehicleSize:VehicleSize,entry:number){

    const last=this.lastExit.get(vehicleId)

    if(last){

      const diff=(Date.now()-last.time)/(1000*60)

      if(diff<=60){
        this.tickets.set(vehicleId,last.ticket)
        return last.ticket.slotId
      }
    }

    let bestSlot:ParkingSlot|null=null
    let bestDistance=Infinity

    for(const slot of this.slots){

      if(slot.occupied) continue
      if(!slot.canFit(vehicleSize)) continue

      const distance=slot.distances[entry]

      if(distance<bestDistance){

        bestDistance=distance
        bestSlot=slot
      }
    }

    if(!bestSlot) return null

    bestSlot.occupied=true

    const ticket:Ticket={
      vehicleId,
      slotId:bestSlot.id,
      slotSize:bestSlot.size,
      startTime:Date.now()
    }

    this.tickets.set(vehicleId,ticket)

    return bestSlot.id
  }

  unpark(vehicleId:string){

    const ticket=this.tickets.get(vehicleId)

    if(!ticket) return null

    const hours=(Date.now()-ticket.startTime)/(1000*60*60)

    const fee=FeeCalculator.calculate(hours,ticket.slotSize)

    const slot=this.slots.find(s=>s.id===ticket.slotId)

    if(slot) slot.occupied=false

    this.tickets.delete(vehicleId)

    this.lastExit.set(vehicleId,{
      time:Date.now(),
      ticket
    })

    return fee
  }
}