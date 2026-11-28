import { useCallback, useEffect, useState } from 'react';
import { send } from '../shared/messages';
import { getItem } from '../shared/storage';
import type { Profile } from '../shared/types';

export function useProfiles() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [activeId, setActiveId] = useState<string>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // read storage directly (it is the only copy) so the panel never waits on a sleeping service worker
  const load = useCallback(async () => {
    try {
      const all = (await getItem('lf_profile_cache')) ?? [];
      setProfiles([...all].sort((a, b) => a.name.localeCompare(b.name)));
      setActiveId(await getItem('lf_active_profile_id'));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not read your profiles.');
    }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const on = (c: Record<string, chrome.storage.StorageChange>, area: string) => {
      if (area === 'local' && (c.lf_profile_cache || c.lf_active_profile_id)) load();
    };
    chrome.storage.onChanged.addListener(on);
    return () => chrome.storage.onChanged.removeListener(on);
  }, [load]);

  const active = profiles.find((p) => p.id === activeId) ?? profiles[0];
  const select = useCallback(async (id: string) => {
    setActiveId(id);
    await send({ action: 'setActiveProfile', id });
  }, []);

  return { profiles, active, loading, error, select, reload: load };
}
