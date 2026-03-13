import type { VehicleSize, SlotSize } from "../types/parking"

export class ParkingSlot {

  id:number
  size:SlotSize
  distances:number[]
  occupied:boolean=false

  constructor(id:number,size:SlotSize,distances:number[]){
    this.id=id
    this.size=size
    this.distances=distances
  }

  canFit(vehicle:VehicleSize){

    if(vehicle==="S") return true
    if(vehicle==="M") return this.size!=="SP"
    if(vehicle==="L") return this.size==="LP"

    return false
  }
}