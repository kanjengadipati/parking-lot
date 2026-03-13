export type VehicleSize = "S" | "M" | "L"

export type SlotSize = "SP" | "MP" | "LP"

export interface Ticket {
  vehicleId: string
  slotId: number
  slotSize: SlotSize
  startTime: number
}