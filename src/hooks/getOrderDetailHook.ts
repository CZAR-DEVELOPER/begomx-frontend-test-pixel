import { useEffect, useState } from "react";
import { mapOrderDetail } from "../models/orderDetailModel";
import type { OrderDetailModel } from "../models/orderDetailModel";

interface UseGetOrderDetailResult {
  order: OrderDetailModel | null;
  loading: boolean;
  error: string | null;
}

export function useGetOrderDetail(id?: string): UseGetOrderDetailResult {
  const [order, setOrder] = useState<OrderDetailModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchDetail() {
      setLoading(true);
      setError(null);
      try {
        const base = import.meta.env.VITE_ORDERS_URL;
        const url = id ? `${base}/${id}` : base;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        if (active) setOrder(mapOrderDetail(json));
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Error desconocido");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchDetail();
    return () => {
      active = false;
    };
  }, [id]);

  return { order, loading, error };
}
