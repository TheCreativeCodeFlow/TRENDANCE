import { useEffect, useState } from 'react';

import { fetchAutomations } from '../../services/automation.service';
import type { AutomationAction } from '../../types/automation';

const useAutomations = () => {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);

  useEffect(() => {
    let mounted = true;

    const loadAutomations = async () => {
      const data = await fetchAutomations();

      if (mounted) {
        setAutomations(data);
      }
    };

    void loadAutomations();

    return () => {
      mounted = false;
    };
  }, []);

  return automations;
};

export { useAutomations };
