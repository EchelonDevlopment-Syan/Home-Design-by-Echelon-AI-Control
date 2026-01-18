export enum RoomType {
  BEDROOM = 'Bedroom',
  BATHROOM = 'Bathroom',
  KITCHEN = 'Kitchen',
  LIVING = 'Living Room',
  GARAGE = 'Garage',
  OUTDOOR = 'Outdoor'
}

export interface RoomStats {
  type: RoomType;
  width: number; // in feet
  length: number; // in feet
  area: number; // sq ft
}

export interface HouseStats {
  sqFt: number;
  bedrooms: number;
  bathrooms: number;
  floors: number;
  width: number;
  depth: number;
  style: string;
}

export interface House {
  id: string;
  name: string;
  yearDrawn: number;
  stats: HouseStats;
  rooms: RoomStats[];
  description?: string;
  images: {
    exterior: string[];
    interior: string[];
    render3d: string;
  };
}