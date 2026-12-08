import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { supabase } from './supabase';

// Loads every sale, newest first, and reloads whenever the screen using it
// comes back into view (for example after recording a new sale).
export function useSales() {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadSales = useCallback(async () => {
    const { data, error } = await supabase
      .from('sales')
      .select('id, sales_date, degF, sales_icecream, sales_coffee')
      .order('sales_date', { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setError(null);
      setSales(data);
    }
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadSales();
    }, [loadSales])
  );

  async function refresh() {
    setRefreshing(true);
    await loadSales();
    setRefreshing(false);
  }

  return { sales, loading, refreshing, error, refresh };
}

export function formatDate(value, month = 'long') {
  return new Date(value).toLocaleDateString(undefined, { month, day: 'numeric', year: 'numeric' });
}

export function bestDay(sales, field) {
  return sales.reduce((best, s) => (!best || s[field] > best[field] ? s : best), null);
}
