import { useState, useEffect } from 'react';
import { KIT_ITEMS, type KitId } from '../data/kit-items';
import { useAuth } from './useAuth';
import { kitRecoveryPath } from '../lib/kit-recovery';

export function useKitFiles(id: KitId) {
  const storageKey = id + '-jwt';
  const { token } = useAuth(storageKey);
  const [files, setFiles] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const reconnect = () => {
      if (token === localStorage.getItem(storageKey)) localStorage.removeItem(storageKey);
      window.location.replace(kitRecoveryPath('/' + id));
    };
    if (!token) { reconnect(); return; }
    async function load() {
      const response = await fetch('/.netlify/functions/get-download-urls', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
        signal: controller.signal,
      });
      if ([401, 403].includes(response.status)) return reconnect();
      if (!response.ok) throw new Error('delivery');
      const data = await response.json();
      if (data.product !== id) return reconnect();
      if (!KIT_ITEMS[id].every(item => typeof data.files?.[item.key] === 'string' &&
        data.files[item.key].startsWith('/dl/' + id + '/') &&
        data.files[item.key].endsWith('.' + item.format))) throw new Error('incomplete');
      if (!controller.signal.aborted) setFiles(data.files);
    }
    load().catch(() => { /* Un fallo de red conserva el acceso para poder reintentar. */ })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id, token, storageKey]);
  return { files, loading };
}
