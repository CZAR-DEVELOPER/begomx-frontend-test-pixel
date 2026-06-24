import { useEffect, useState } from "react";
import { mapOrderDetail } from "../models/orderDetailModel";
import type { OrderDetailModel } from "../models/orderDetailModel";

interface UseGetOrderDetailResult {
  order: OrderDetailModel | null;
  loading: boolean;
  error: string | null;
}

/**
 * Obtiene el detalle completo de una orden.
 * Si se pasa `id`, llama a /orders/:id; si no, al mock base /orders.
 */
export function useGetOrderDetail(id?: string): UseGetOrderDetailResult {
  const [order, setOrder] = useState<OrderDetailModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDetail() {
      setLoading(true);
      setError(null);
      try {
        const base = import.meta.env.VITE_ORDERS_URL;
        const url = id ? `${base}/${id}` : base;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        setOrder(mapOrderDetail(json));
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchDetail();
    return () => controller.abort();
  }, [id]);

  return { order, loading, error };
}
