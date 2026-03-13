import { describe,it,expect } from "vitest"
import { ParkingLot } from "../services/ParkingLot"
import { ParkingSlot } from "../models/ParkingSlot"

describe("ParkingLot",()=>{

  const slots=[

    new ParkingSlot(1,"SP",[1,2,3]),
    new ParkingSlot(2,"MP",[2,1,3]),
    new ParkingSlot(3,"LP",[3,2,1])

  ]

  const lot=new ParkingLot(slots)

  it("should park vehicle in nearest slot",()=>{

    const slot=lot.park("CAR1","S",0)

    expect(slot).toBe(1)
  })

  it("should unpark vehicle",()=>{

    const fee=lot.unpark("CAR1")

    expect(fee).not.toBeNull()
  })

})