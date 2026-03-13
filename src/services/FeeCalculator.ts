import type { SlotSize } from "../types/parking"

export class FeeCalculator{

  static calculate(hours:number,slotSize:SlotSize):number{

    const rounded=Math.ceil(hours)

    if(rounded<=3) return 40

    if(rounded>=24){

      const days=Math.floor(rounded/24)
      const remainder=rounded%24

      if(remainder===0) return days*5000

      return days*5000+FeeCalculator.calculate(remainder,slotSize)
    }

    const excess=rounded-3

    const rates={
      SP:20,
      MP:60,
      LP:100
    }

    return 40+excess*rates[slotSize]
  }
}