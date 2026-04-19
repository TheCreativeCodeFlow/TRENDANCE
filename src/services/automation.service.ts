import type { AutomationAction } from '../types/automation';

const mockAutomations: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject'],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient'],
  },
];

const wait = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

const fetchAutomations = async (): Promise<AutomationAction[]> => {
  await wait(80);
  return mockAutomations;
};

export { fetchAutomations };
