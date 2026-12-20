import React, { createContext, ReactNode, useContext, useState } from 'react';
import { Booking, Customer, OrderItem, total } from './data';

export type User = { name: string; email: string };
export type Address = { id: string; name: string; line: string; details: string };
type Store = {
  user?: User; login: (name: string, email: string) => void; logout: () => void;
  cart: Record<string, number>; setQty: (id: string, q: number) => void; clearCart: () => void; cartCount: number;
  addresses: Address[]; addAddress: (a: Omit<Address, 'id'>) => void;
  bookings: Booking[]; last?: Booking; book: (b: { customer: Customer; tableNumber: number; date: string; time: string; guests: number; items: OrderItem[] }) => Booking; cancel: (id: string) => void;
  points: number; earn: (p: number) => void;
};
const Ctx = createContext<Store>(null as unknown as Store);
export const useStore = () => useContext(Ctx);

// Everything lives in memory (no server, no saving yet): it resets when the app reloads.
export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>();
  const [cart, setCart] = useState<Record<string, number>>({});
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [points, setPoints] = useState(0);
  const [last, setLast] = useState<Booking>();

  const book: Store['book'] = ({ items, ...rest }) => {
    const b: Booking = { ...rest, id: String(Date.now()), code: 'SRK-' + Math.floor(1000 + Math.random() * 9000), status: 'confirmed', preOrder: items.length ? { items } : undefined };
    setBookings(old => [b, ...old]);
    setLast(b);
    if (items.length) setPoints(old => old + Math.floor(total({ items }) * 0.05));
    return b;
  };
  const value: Store = {
    user, login: (name, email) => setUser({ name, email }), logout: () => setUser(undefined),
    cart, setQty: (id, q) => setCart(old => ({ ...old, [id]: Math.max(0, q) })), clearCart: () => setCart({}),
    cartCount: Object.values(cart).reduce((s, q) => s + q, 0),
    addresses, addAddress: a => setAddresses(old => [...old, { ...a, id: String(Date.now()) }]),
    bookings, last, book, cancel: id => setBookings(old => old.map(b => (b.id === id ? { ...b, status: 'cancelled' as const } : b))),
    points, earn: p => setPoints(old => old + p),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
