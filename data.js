// Replace these sample photos and details with your own work.
const photo = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const studio = {
  name: 'Frame & Field',
  email: 'hello@example.com',
  location: 'Available worldwide',
  hero: photo('photo-1470770841072-f978cf4d019e', 2400),
};

export const categories = ['All work', 'Landscape', 'Portrait', 'Architecture', 'Editorial'];

export const photos = [
  { title: 'Alpine Stillness', category: 'Landscape', id: 'photo-1501785888041-af3ef285b470', shape: 'wide', location: 'Lake landscape' },
  { title: 'Quiet Gaze', category: 'Portrait', id: 'photo-1534528741775-53994a69daeb', shape: 'tall', location: 'Studio portrait' },
  { title: 'Concrete Lines', category: 'Architecture', id: 'photo-1487958449943-2429e8be8625', shape: 'wide', location: 'Modern architecture' },
  { title: 'Desert Light', category: 'Landscape', id: 'photo-1500530855697-b586d89ba3ee', shape: 'tall', location: 'Open landscape' },
  { title: 'The Gathering', category: 'Editorial', id: 'photo-1492684223066-81342ee5ff30', shape: 'wide', location: 'Live event' },
  { title: 'Soft Focus', category: 'Portrait', id: 'photo-1506794778202-cad84cf45f1d', shape: 'tall', location: 'Portrait study' },
  { title: 'City Geometry', category: 'Architecture', id: 'photo-1511818966892-d7d671e672a2', shape: 'tall', location: 'Built environment' },
  { title: 'Ocean Air', category: 'Landscape', id: 'photo-1473116763249-2faaef81ccda', shape: 'wide', location: 'Coastal study' },
  { title: 'Everyday Objects', category: 'Editorial', id: 'photo-1490312278390-ab64016e0aa9', shape: 'wide', location: 'Editorial study' },
  { title: 'Mountain Passage', category: 'Landscape', id: 'photo-1464822759023-fed622ff2c3b', shape: 'wide', location: 'Mountain landscape' },
  { title: 'In Natural Light', category: 'Portrait', id: 'photo-1524504388940-b1c1722653e1', shape: 'tall', location: 'Natural light portrait' },
  { title: 'Spaces Within', category: 'Architecture', id: 'photo-1600210492486-724fe5c67fb0', shape: 'wide', location: 'Interior study' },
];

export const imageUrl = (id, width = 1200) => photo(id, width);
