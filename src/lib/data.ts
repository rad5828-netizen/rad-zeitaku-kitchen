import { ImageSourcePropType } from 'react-native';

export const BRAND = 'RAD Zeitaku Kitchen';
const a = (x: ImageSourcePropType) => x;
export const IMG = {
  feast: a(require('../../assets/uz/feast.jpg')), table: a(require('../../assets/uz/table.jpg')), set: a(require('../../assets/uz/extra.jpg')),
  plovPhoto: a(require('../../assets/uz/plov-photo.jpg')), plov: a(require('../../assets/uz/plov.jpg')), lamb: a(require('../../assets/uz/lamb.jpg')),
  manti: a(require('../../assets/uz/manti.jpg')), samsa: a(require('../../assets/uz/samsa.jpg')), grill: a(require('../../assets/uz/grill.jpg')),
  non: a(require('../../assets/uz/non.jpg')), tea: a(require('../../assets/uz/tea.jpg')), tart: a(require('../../assets/uz/tart.jpg')),
  fruit: a(require('../../assets/uz/fruit.jpg')), salad: a(require('../../assets/uz/salad.jpg')),
};

// Types follow the UML class diagram.
export type Category = 'Soups' | 'Mains' | 'Salads' | 'Snacks' | 'Desserts' | 'Drinks';
export type Status = 'requested' | 'confirmed' | 'cancelled';
export type MenuItem = { id: string; name: string; category: Category; price: number; prepMinutes: number; emoji: string; description: string; img?: ImageSourcePropType };
export type Table = { number: number; seats: number };
export type Customer = { name: string; phone: string };
export type OrderItem = { menuItemId: string; quantity: number };
export type PreOrder = { items: OrderItem[] };
export type Booking = { id: string; code: string; customer: Customer; tableNumber: number; date: string; time: string; guests: number; status: Status; preOrder?: PreOrder };

export const CATEGORIES: Category[] = ['Soups', 'Mains', 'Salads', 'Snacks', 'Desserts', 'Drinks'];
export const MENU: MenuItem[] = [
  { id: 'plov', name: 'Plov', category: 'Mains', price: 55000, prepMinutes: 60, emoji: '🍚', img: IMG.plovPhoto, description: 'Festive rice with lamb, carrots, chickpeas, quail eggs and horse-meat kazy, cooked in a kazan. It takes an hour, so pre-order it.' },
  { id: 'shashlik', name: 'Shashlik', category: 'Mains', price: 38000, prepMinutes: 25, emoji: '🍢', img: IMG.grill, description: 'Lamb skewers grilled over coals with baked tomato, pepper and onion.' },
  { id: 'lamb', name: 'Lamb with mushrooms', category: 'Mains', price: 85000, prepMinutes: 45, emoji: '🥘', img: IMG.lamb, description: 'Tender lamb served in a copper pan with forest mushrooms and herbs.' },
  { id: 'shurpa', name: 'Shurpa', category: 'Soups', price: 42000, prepMinutes: 40, emoji: '🍲', description: 'Rich lamb soup with potatoes, carrots and fresh dill.' },
  { id: 'lagman', name: 'Lagman', category: 'Soups', price: 48000, prepMinutes: 30, emoji: '🍜', description: 'Hand-pulled noodles with beef and vegetables.' },
  { id: 'achichuk', name: 'Achichuk', category: 'Salads', price: 18000, prepMinutes: 5, emoji: '🍅', img: IMG.salad, description: 'Thin tomato and onion salad with herbs. Perfect with plov.' },
  { id: 'samsa', name: 'Samsa', category: 'Snacks', price: 15000, prepMinutes: 20, emoji: '🥐', img: IMG.samsa, description: 'Flaky pastry baked in the tandoor with lamb and onion.' },
  { id: 'manti', name: 'Manti', category: 'Snacks', price: 42000, prepMinutes: 40, emoji: '🥟', img: IMG.manti, description: 'Golden dumplings with meat and onion.' },
  { id: 'non', name: 'Non (bread)', category: 'Snacks', price: 8000, prepMinutes: 5, emoji: '🥖', img: IMG.non, description: 'Warm tandoor bread with sesame seeds.' },
  { id: 'tart', name: 'Honey tart', category: 'Desserts', price: 28000, prepMinutes: 10, emoji: '🥧', img: IMG.tart, description: 'Sweet tart with berries.' },
  { id: 'fruit', name: 'Baked fruit', category: 'Desserts', price: 32000, prepMinutes: 10, emoji: '🍑', img: IMG.fruit, description: 'Baked fruit with blackberries and syrup.' },
  { id: 'tea', name: 'Choy (tea)', category: 'Drinks', price: 8000, prepMinutes: 5, emoji: '🍵', img: IMG.tea, description: 'A pot of tea served in a painted piala.' },
];
export const dish = (id: string) => MENU.find(m => m.id === id)!;

export const TABLES: Table[] = [{ number: 1, seats: 2 }, { number: 2, seats: 2 }, { number: 3, seats: 4 }, { number: 4, seats: 4 }, { number: 5, seats: 4 }, { number: 6, seats: 6 }, { number: 7, seats: 6 }, { number: 8, seats: 8 }];
export const TIMES = ['12:00', '13:00', '14:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
const FULL_TIME = '20:00'; // demo: tables for 4+ are always taken at 20:00, so the "no free table" case can be shown

export const BRANCHES = [
  { id: 'b1', name: 'Chilonzor', address: 'Bunyodkor ave 12', x: 0.28, y: 0.55 },
  { id: 'b2', name: 'Yunusobod', address: 'Amir Temur ave 88', x: 0.62, y: 0.22 },
  { id: 'b3', name: 'Mirzo Ulugbek', address: 'Mustaqillik ave 5', x: 0.72, y: 0.62 },
];
export const BONUSES = [
  { id: 'o1', title: 'Plov Thursdays −15%', text: 'Every Thursday plov is 15% cheaper for guests of level Silver and above. Show the code at the table.', img: IMG.plovPhoto, code: 'PLOV15' },
  { id: 'o2', title: 'Free tea for the family', text: 'Order any 3 dishes in the app and the first pot of choy is on us.', img: IMG.tea, code: 'CHOY3' },
  { id: 'o3', title: 'Friday banquet night', text: 'Live dutor music and a festive table for 6 or more. Book a table and pre-order the set.', img: IMG.set, code: 'FRI6' },
];
export const level = (p: number) => (p >= 2000 ? 'Gold' : p >= 500 ? 'Silver' : 'Bronze');

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const pad = (n: number) => String(n).padStart(2, '0');
export function nextDays(n = 7) {
  const out: { key: string; label: string }[] = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    out.push({ key: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, label: `${DAYS[d.getDay()].slice(0, 3)} ${d.getDate()}` });
  }
  return out;
}
export function dateLabel(key: string) {
  const d = new Date(key + 'T12:00:00');
  return `${DAYS[d.getDay()]} ${d.getDate()}.${pad(d.getMonth() + 1)}`;
}
export const uzs = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS';

export function isFree(t: Table, date: string, time: string, bookings: Booking[]) {
  if (time === FULL_TIME && t.seats >= 4) return false;
  return !bookings.some(b => b.tableNumber === t.number && b.date === date && b.time === time && b.status !== 'cancelled');
}
export function suggestTime(date: string, time: string, guests: number, bookings: Booking[]) {
  const ok = (x: string) => TABLES.some(t => t.seats >= guests && isFree(t, date, x, bookings));
  return TIMES.filter(x => x > time).find(ok) ?? TIMES.find(ok);
}
export const total = (p: PreOrder) => p.items.reduce((s, i) => s + dish(i.menuItemId).price * i.quantity, 0);
export function kitchenStart(time: string, p: PreOrder) {
  const longest = Math.max(...p.items.map(i => dish(i.menuItemId).prepMinutes));
  const [h, m] = time.split(':').map(Number);
  const mins = h * 60 + m - longest;
  return `${pad(Math.floor(mins / 60))}:${pad(mins % 60)}`;
}
