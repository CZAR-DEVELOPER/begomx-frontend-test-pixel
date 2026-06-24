import { useEffect, useState } from "react";
import { mapUpcomingOrders } from "../models/orderUpcomingModel";
import type { OrderUpcomingModel } from "../models/orderUpcomingModel";

interface UseGetUpcomingOrdersResult {
  orders: OrderUpcomingModel[];
  loading: boolean;
  error: string | null;
}

export function useGetUpcomingOrders(): UseGetUpcomingOrdersResult {
  const [orders, setOrders] = useState<OrderUpcomingModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchOrders() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(import.meta.env.VITE_ORDERS_UPCOMING_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (active) setOrders(mapUpcomingOrders(json));
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Error desconocido");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchOrders();
    return () => {
      active = false;
    };
  }, []);

  return { orders, loading, error };
}
