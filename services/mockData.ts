import { House, RoomType } from '../types';

const generateRooms = (beds: number, baths: number): any[] => {
  const rooms = [];
  for (let i = 1; i <= beds; i++) {
    rooms.push({ type: RoomType.BEDROOM, width: 12, length: 14, area: 168 });
  }
  for (let i = 1; i <= baths; i++) {
    rooms.push({ type: RoomType.BATHROOM, width: 8, length: 10, area: 80 });
  }
  rooms.push({ type: RoomType.KITCHEN, width: 15, length: 15, area: 225 });
  rooms.push({ type: RoomType.LIVING, width: 20, length: 18, area: 360 });
  return rooms;
};

export const MOCK_HOUSES: House[] = [
  {
    id: 'h-1001',
    name: 'The Aspen Lodge',
    yearDrawn: 2023,
    stats: {
      sqFt: 2400,
      bedrooms: 3,
      bathrooms: 2.5,
      floors: 2,
      width: 45,
      depth: 60,
      style: 'Mountain Modern'
    },
    rooms: generateRooms(3, 2.5),
    images: {
      exterior: ['https://picsum.photos/id/10/800/600', 'https://picsum.photos/id/11/800/600'],
      interior: ['https://picsum.photos/id/12/800/600'],
      render3d: 'https://picsum.photos/id/13/800/600'
    }
  },
  {
    id: 'h-1002',
    name: 'Coastal Retreat',
    yearDrawn: 2022,
    stats: {
      sqFt: 1850,
      bedrooms: 2,
      bathrooms: 2,
      floors: 1,
      width: 40,
      depth: 50,
      style: 'Contemporary Cottage'
    },
    rooms: generateRooms(2, 2),
    images: {
      exterior: ['https://picsum.photos/id/14/800/600', 'https://picsum.photos/id/15/800/600'],
      interior: ['https://picsum.photos/id/16/800/600'],
      render3d: 'https://picsum.photos/id/17/800/600'
    }
  },
  {
    id: 'h-1003',
    name: 'Urban Farmhouse',
    yearDrawn: 2024,
    stats: {
      sqFt: 3200,
      bedrooms: 4,
      bathrooms: 3.5,
      floors: 2,
      width: 50,
      depth: 70,
      style: 'Modern Farmhouse'
    },
    rooms: generateRooms(4, 3.5),
    images: {
      exterior: ['https://picsum.photos/id/18/800/600', 'https://picsum.photos/id/19/800/600'],
      interior: ['https://picsum.photos/id/20/800/600'],
      render3d: 'https://picsum.photos/id/21/800/600'
    }
  },
  {
    id: 'h-1004',
    name: 'Mid-Century Revival',
    yearDrawn: 2021,
    stats: {
      sqFt: 2100,
      bedrooms: 3,
      bathrooms: 2,
      floors: 1,
      width: 60,
      depth: 40,
      style: 'Mid-Century Modern'
    },
    rooms: generateRooms(3, 2),
    images: {
      exterior: ['https://picsum.photos/id/22/800/600', 'https://picsum.photos/id/23/800/600'],
      interior: ['https://picsum.photos/id/24/800/600'],
      render3d: 'https://picsum.photos/id/25/800/600'
    }
  },
    {
    id: 'h-1005',
    name: 'The Glass Horizon',
    yearDrawn: 2023,
    stats: {
      sqFt: 4500,
      bedrooms: 5,
      bathrooms: 4,
      floors: 3,
      width: 55,
      depth: 65,
      style: 'Ultra Modern'
    },
    rooms: generateRooms(5, 4),
    images: {
      exterior: ['https://picsum.photos/id/26/800/600', 'https://picsum.photos/id/27/800/600'],
      interior: ['https://picsum.photos/id/28/800/600'],
      render3d: 'https://picsum.photos/id/29/800/600'
    }
  }
];