export interface CityBuilding {
  id: string
  name: string
  x: number
  y: number
  width: number
  height: number
  color: number
}

export const CITY_BUILDINGS: CityBuilding[] = [
  {
    id: 'home',
    name: 'DEVELOPER HOME',
    x: 96,
    y: 64,
    width: 384,
    height: 160,
    color: 0xa855f7,
  },
  {
    id: 'skills',
    name: 'SKILLS LAB',
    x: 800,
    y: 64,
    width: 384,
    height: 160,
    color: 0x22d3ee,
  },
  {
    id: 'projects',
    name: 'PROJECT DISTRICT',
    x: 96,
    y: 352,
    width: 384,
    height: 160,
    color: 0xec4899,
  },
  {
    id: 'office',
    name: 'CORPORATE TOWER',
    x: 800,
    y: 352,
    width: 384,
    height: 160,
    color: 0x818cf8,
  },
  {
    id: 'arcade',
    name: 'ARCADE ZONE',
    x: 96,
    y: 704,
    width: 384,
    height: 160,
    color: 0xf472b6,
  },
  {
    id: 'contact',
    name: 'COMMUNICATIONS',
    x: 800,
    y: 704,
    width: 384,
    height: 160,
    color: 0x2dd4bf,
  },
]