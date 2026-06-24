import { useEffect, useState } from "react";
import { mapUpcomingOrders } from "../models/orderUpcomingModel";
import type { OrderUpcomingModel } from "../models/orderUpcomingModel";

interface UseGetUpcomingOrdersResult {
  orders: OrderUpcomingModel[];
  loading: boolean;
  error: string | null;
}

/** Obtiene las órdenes próximas desde /orders/upcoming. */
export function useGetUpcomingOrders(): UseGetUpcomingOrdersResult {
  const [orders, setOrders] = useState<OrderUpcomingModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchOrders() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(import.meta.env.VITE_ORDERS_UPCOMING_URL, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        setOrders(mapUpcomingOrders(json));
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchOrders();
    return () => controller.abort();
  }, []);

  return { orders, loading, error };
}
