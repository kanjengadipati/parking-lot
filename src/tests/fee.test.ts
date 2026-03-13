import { describe, it, expect } from "vitest"
import { FeeCalculator } from "../services/feeCalculator"
import type { SlotSize } from "../types/parking"

describe("FeeCalculator", () => {

  it("should charge flat rate for 1 hour", () => {
    const fee = FeeCalculator.calculate(1, "SP")
    expect(fee).toBe(40)
  })

  it("should charge flat rate for exactly 3 hours", () => {
    const fee = FeeCalculator.calculate(3, "SP")
    expect(fee).toBe(40)
  })

  it("should round up hours (3.5 → 4)", () => {
    const fee = FeeCalculator.calculate(3.5, "SP")

    // 40 + (1 * 20)
    expect(fee).toBe(60)
  })

  it("should charge SP hourly rate", () => {
    const fee = FeeCalculator.calculate(5, "SP")

    // 40 + (2 * 20)
    expect(fee).toBe(80)
  })

  it("should charge MP hourly rate", () => {
    const fee = FeeCalculator.calculate(5, "MP")

    // 40 + (2 * 60)
    expect(fee).toBe(160)
  })

  it("should charge LP hourly rate", () => {
    const fee = FeeCalculator.calculate(5, "LP")

    // 40 + (2 * 100)
    expect(fee).toBe(240)
  })

  it("should charge 5000 for exactly 24 hours", () => {
    const fee = FeeCalculator.calculate(24, "LP")

    expect(fee).toBe(5000)
  })

  it("should charge 24 hour chunk + remainder", () => {
    const fee = FeeCalculator.calculate(27, "LP")

    // 5000 + (40)
    expect(fee).toBe(5040)
  })

  it("should charge multiple days correctly", () => {
    const fee = FeeCalculator.calculate(48, "SP")

    expect(fee).toBe(10000)
  })

  it.each<[number, SlotSize, number]>([
    [1, "SP", 40],
    [3, "MP", 40],
    [4, "SP", 60],
    [5, "MP", 160],
    [5, "LP", 240]
  ])(
    "should calculate fee correctly for %i hours in %s",
    (hours, size, expected) => {
      const fee = FeeCalculator.calculate(hours, size)
      expect(fee).toBe(expected)
    }
  )
  

})
