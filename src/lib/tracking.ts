export interface TrackedItem {
  productId: string;
  name: string;
  brand: string;
  variantLabel: string;
  quantity: number;
  size?: number;
}

export interface TrackingStep {
  id: string;
  label: string;
  location: string;
}

export interface TrackedOrder {
  trackingNumber: string;
  createdAt: string;
  customerName: string;
  city: string;
  items: TrackedItem[];
  stepIndex: number;
}

export const TRACKING_STEPS: TrackingStep[] = [
  { id: "preparation", label: "Préparation au labo de Nîmes", location: "Laboratoire Phytocontrol, Nîmes" },
  { id: "controle", label: "Contrôle qualité Phytocontrol", location: "Salle de contrôle, Nîmes" },
  { id: "plateforme", label: "Plateforme logistique", location: "Hub logistique, Lyon" },
  { id: "livraison", label: "En cours de livraison", location: "Tournée régionale" },
  { id: "livre", label: "Livré", location: "Adresse indiquée" },
];

const STEP_HOURS = 16;

export function seedOrders(now = new Date("2026-12-18T09:30:00")): TrackedOrder[] {
  const daysAgo = (days: number, hours = 9) => {
    const date = new Date(now);
    date.setDate(date.getDate() - days);
    date.setHours(hours, 15, 0, 0);
    return date.toISOString();
  };
  return [
    {
      trackingNumber: "PHY-2026-1842",
      createdAt: daysAgo(4, 8),
      customerName: "Inès Martin",
      city: "Lyon",
      stepIndex: 2,
      items: [
        {
          productId: "tanglune",
          name: "Chaussures à roulettes déployables",
          brand: "TANGLUNE",
          variantLabel: "Paire TANGLUNE",
          quantity: 1,
          size: 39,
        },
        {
          productId: "power-ade",
          name: "Boisson énergisante caméléon",
          brand: "Power Ade",
          variantLabel: "50 cL",
          quantity: 4,
        },
      ],
    },
    {
      trackingNumber: "PHY-2026-2210",
      createdAt: daysAgo(1, 16),
      customerName: "Karim Benali",
      city: "Nantes",
      stepIndex: 0,
      items: [
        {
          productId: "wash-auto",
          name: "Wash Auto",
          brand: "Shimadzu",
          variantLabel: "Laveur de pots",
          quantity: 1,
        },
        {
          productId: "ia-food",
          name: "Robot cuisinier autonome « IA Food »",
          brand: "Pudducc",
          variantLabel: "IA Food",
          quantity: 1,
        },
      ],
    },
  ];
}

export function stepTimestamp(order: TrackedOrder, index: number): Date {
  const date = new Date(order.createdAt);
  date.setHours(date.getHours() + index * STEP_HOURS);
  return date;
}

export function estimatedDelivery(order: TrackedOrder): Date {
  const date = new Date(order.createdAt);
  const remaining = Math.max(0, TRACKING_STEPS.length - 1 - order.stepIndex);
  date.setDate(date.getDate() + 2 + remaining);
  date.setHours(18, 0, 0, 0);
  return date;
}

export function currentStep(order: TrackedOrder): TrackingStep {
  const index = Math.min(Math.max(order.stepIndex, 0), TRACKING_STEPS.length - 1);
  const step = TRACKING_STEPS[index]!;
  if (step.id === "livre") return { ...step, location: order.city };
  return step;
}

export function advanceTracking(order: TrackedOrder): TrackedOrder {
  return { ...order, stepIndex: Math.min(order.stepIndex + 1, TRACKING_STEPS.length - 1) };
}

export function normalizeQuery(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .trim();
}

export function searchOrders(orders: TrackedOrder[], query: string): TrackedOrder[] {
  const needle = normalizeQuery(query);
  if (!needle) return orders;
  return orders.filter((order) => {
    const haystack = normalizeQuery(
      [
        order.trackingNumber,
        order.customerName,
        order.city,
        ...order.items.flatMap((item) => [item.name, item.brand, item.variantLabel]),
      ].join(" "),
    );
    return haystack.includes(needle);
  });
}

export function nextTrackingNumber(existing: string[], random = Math.random): string {
  const taken = new Set(existing);
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const digits = Math.floor(1000 + random() * 9000).toString();
    const number = `PHY-2026-${digits}`;
    if (!taken.has(number)) return number;
  }
  return `PHY-2026-${Date.now().toString().slice(-4)}`;
}

export function createTrackedOrder(input: {
  createdAt: Date;
  customerName: string;
  city: string;
  items: TrackedItem[];
  existingNumbers: string[];
  random?: () => number;
}): TrackedOrder {
  return {
    trackingNumber: nextTrackingNumber(input.existingNumbers, input.random),
    createdAt: input.createdAt.toISOString(),
    customerName: input.customerName,
    city: input.city,
    items: input.items,
    stepIndex: 0,
  };
}

export function isTrackedOrder(value: unknown): value is TrackedOrder {
  if (!value || typeof value !== "object") return false;
  const order = value as TrackedOrder;
  return (
    typeof order.trackingNumber === "string" &&
    order.trackingNumber.startsWith("PHY-") &&
    typeof order.createdAt === "string" &&
    Array.isArray(order.items) &&
    typeof order.stepIndex === "number"
  );
}
