'use client'
import React, {useState, useEffect} from 'react'
import { inventarioService } from '@/modules/inventary/service/inventario.service';
import { useLoading } from '@/Context/LoadingContext';
export default function useInventario(tiendaId = 1) {
  const {withLoading} = useLoading();
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [productosByTienda, setProductosByTienda] = useState([]);

  const fetchAll = React.useCallback(() => {
    setLoading(true);
    withLoading(
      Promise.all([
        inventarioService.getProductos(),
        inventarioService.getCategorias(),
        inventarioService.getProductosByTienda(tiendaId)
      ]),
    )
      .then(([prods, cats, prodsByTienda]) => {
        setProductos(prods);
        setCategorias(cats);
        setProductosByTienda(Array.isArray(prodsByTienda) ? prodsByTienda : prodsByTienda?.data ?? prodsByTienda?.content ?? []);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, [tiendaId]);

  useEffect(() => { fetchAll(); }, [tiendaId]);

  return { categorias, productos, productosByTienda, loading, error, refetch: fetchAll };
}
