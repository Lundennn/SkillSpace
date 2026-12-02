import { admissionsPrograms } from './admissionsData';

const storageKey = 'skillspace.favorite-programs';
const initialIds = admissionsPrograms.filter((program) => program.initialFavorite).map((program) => program.id);
const validIds = new Set(admissionsPrograms.map((program) => program.id));

export function readFavoriteProgramIds() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === null) return new Set(initialIds);
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((id) => typeof id === 'string' && validIds.has(id)));
  } catch {
    return new Set(initialIds);
  }
}

export function saveFavoriteProgramIds(ids) {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...ids]));
  } catch {
    // Keep the current UI usable when browser storage is disabled.
  }
}
