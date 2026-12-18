import { isTrackedOrder, seedOrders, type TrackedOrder } from "./tracking";

const ORDERS_KEY = "phytoshop2.tracking.v1";
const MEMBER_KEY = "phytoshop2.member.v1";

export function loadOrders(): TrackedOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      const seeded = seedOrders();
      localStorage.setItem(ORDERS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedOrders();
    const orders = parsed.filter(isTrackedOrder);
    return orders.length > 0 ? orders : seedOrders();
  } catch {
    return seedOrders();
  }
}

export function saveOrders(orders: TrackedOrder[]): void {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function loadMember(): boolean {
  return localStorage.getItem(MEMBER_KEY) === "1";
}

export function saveMember(active: boolean): void {
  localStorage.setItem(MEMBER_KEY, active ? "1" : "0");
}
