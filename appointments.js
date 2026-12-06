export const statuses = Object.freeze(['Scheduled', 'Checked in', 'Waiting', 'Completed']);
export const demo = Object.freeze([
  { id: 'DEMO-01', time: '09:00 AM', status: 'Scheduled' },
  { id: 'DEMO-02', time: '09:15 AM', status: 'Checked in' },
  { id: 'DEMO-03', time: '09:30 AM', status: 'Waiting' },
  { id: 'DEMO-04', time: '09:45 AM', status: 'Completed' },
].map(Object.freeze));
export const storageKey = 'clinic-appointment-demo-v1';

export function updateStatus(list, id, status) {
  if (!statuses.includes(status) || !list.some(item => item.id === id)) return list;
  return list.map(item => item.id === id ? { ...item, status } : item);
}

export function countStatuses(list) {
  return Object.fromEntries(statuses.map(status => [status, list.filter(item => item.status === status).length]));
}

// Restore only known synthetic IDs and valid status values.
export function restoreDemo(serialized) {
  try {
    const parsed = JSON.parse(serialized);
    if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') return demo;
    return demo.map(item => statuses.includes(parsed[item.id]) ? { ...item, status: parsed[item.id] } : item);
  } catch {
    return demo;
  }
}

export function serializeDemo(list) {
  return JSON.stringify(Object.fromEntries(demo.map(({ id, status }) => {
    const current = list.find(item => item.id === id)?.status;
    return [id, statuses.includes(current) ? current : status];
  })));
}
