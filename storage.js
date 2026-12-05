const STORAGE_KEY = 'e-ridesafe-sample-data-v1';

const DEFAULT_DATA = {
  hotspots: [
    { name: 'Main Street crossing', level: 'High', note: 'Demo record: watch for turning cars.' },
    { name: 'Park Avenue sidewalk', level: 'Medium', note: 'Demo record: slow down near pedestrians.' },
    { name: 'School zone', level: 'High', note: 'Demo record: use extra care during arrival and dismissal.' },
  ],
  updates: [
    { title: 'School-zone reminder', detail: 'Slow down and expect more pedestrians during arrival and dismissal.' },
    { title: 'Community note', detail: 'Sample information only—check official local traffic advisories before riding.' },
  ],
};

function cloneDefaults() { return JSON.parse(JSON.stringify(DEFAULT_DATA)); }

export function loadAppData() {
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? { ...cloneDefaults(), ...JSON.parse(saved) } : cloneDefaults(); } catch { return cloneDefaults(); }
}

export function saveAppData(data) { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }
