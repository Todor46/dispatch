import Fuse from "fuse.js";
import { mockAddresses } from "./mockData";

const fuse = new Fuse(mockAddresses, {
  keys: ["address"],
  threshold: 0.4,
  includeScore: true,
});

const orders = [];

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function searchAddresses(query) {
  await delay(100 + Math.random() * 100);
  if (!query || query.trim().length === 0) {
    return mockAddresses.slice(0, 8).map((a) => a.address);
  }
  const results = fuse.search(query);
  return results.map((r) => r.item.address);
}

export async function createOrder(data) {
  await delay(150);
  const order = {
    id: crypto.randomUUID(),
    ...data,
    status: "pending",
    createdAt: new Date(),
  };
  orders.push(order);
  return order;
}

export async function getOrders() {
  await delay(100);
  return [...orders];
}

export async function getActiveTrips() {
  await delay(100);
  return orders.filter((o) => o.status === "active" || o.status === "assigned");
}

export async function updateOrder(id, updates) {
  await delay(100);
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) throw new Error("Order not found");
  orders[index] = { ...orders[index], ...updates };
  return orders[index];
}

export async function cancelOrder(id) {
  await delay(100);
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) throw new Error("Order not found");
  orders[index].status = "cancelled";
  return orders[index];
}
