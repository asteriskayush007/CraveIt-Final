import type { Order } from "@/types";

export const STAGES = [
  { key: "confirmed", label: "Order confirmed", note: "Restaurant ne haan bol diya." },
  { key: "preparing", label: "Preparing", note: "Kadhai garam hai, masala chadh gaya." },
  { key: "out", label: "Out for delivery", note: "Rider raaste mein hai. Plate taiyaar rakho." },
  { key: "delivered", label: "Delivered", note: "Kha lo, phir batana kaisa laga." },
] as const;

export interface Progress {
  stage: number;
  within: number;
  overall: number;
  minutesLeft: number;
  delivered: boolean;
  cancelled?: boolean;
}

export function progressOf(order: Order, _now: number): Progress {
  const status = (order.backendStatus || "confirmed").toLowerCase();
  if (status === "cancelled") {
    return { stage: 0, within: 0, overall: 0, minutesLeft: 0, delivered: false, cancelled: true };
  }
  if (status === "delivered") {
    return { stage: 3, within: 1, overall: 1, minutesLeft: 0, delivered: true };
  }
  if (status === "out_for_delivery" || status === "out") {
    return { stage: 2, within: 0.65, overall: 0.8, minutesLeft: Math.max(5, Math.round(order.etaMin * 0.25)), delivered: false };
  }
  if (status === "preparing" || status === "ready") {
    return {
      stage: 1,
      within: status === "ready" ? 0.9 : 0.45,
      overall: status === "ready" ? 0.55 : 0.4,
      minutesLeft: Math.max(10, Math.round(order.etaMin * 0.6)),
      delivered: false,
    };
  }
  return {
    stage: 0,
    within: 0.5,
    overall: 0.15,
    minutesLeft: order.etaMin,
    delivered: false,
  };
}
