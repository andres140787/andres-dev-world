export type InteractionType =
  | 'building'
  | 'npc'
  | 'terminal'
  | 'object'

export interface InteractionTarget {
  id: string
  name: string
  type: InteractionType

  x: number
  y: number

  radius: number
}