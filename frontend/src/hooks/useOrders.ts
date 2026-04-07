import { useEffect } from 'react';
import { useOrderStore } from '@/stores/orderStore';

export const useOrders = () => {
  const { orders, filteredOrders, loading, error, fetchOrders } = useOrderStore();

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    orders,
    filteredOrders,
    loading,
    error,
    refetch: fetchOrders,
  };
};

export const useOrderStats = () => {
  const { getStats } = useOrderStore();
  return getStats();
};

export const useOrderFilters = () => {
  const { filters, setFilters } = useOrderStore();
  return {
    filters,
    setFilters,
  };
};
