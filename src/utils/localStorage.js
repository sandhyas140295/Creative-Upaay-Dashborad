export const loadState = () => {
  try {
    const serialized = localStorage.getItem('creativeUpaayState');
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch (err) {
    console.error('Failed to load state', err);
    return undefined;
  }
};

export const saveState = (state) => {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem('creativeUpaayState', serialized);
  } catch (err) {
    console.error('Failed to save state', err);
  }
};
