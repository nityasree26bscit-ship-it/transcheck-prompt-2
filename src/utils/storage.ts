import { CHECKLIST_TEMPLATES } from '../data/templates';
import type { TextScale, UserChecklist } from '../types';
import { createChecklistFromTemplate } from './checklist';

const STORAGE_KEY_CHECKLISTS = 'transcheck_checklists_v1';
const STORAGE_KEY_TEXT_SCALE = 'transcheck_text_scale_v1';
const STORAGE_KEY_WELCOME = 'transcheck_has_seen_welcome_v1';

function createInitialDemoChecklists(): UserChecklist[] {
  const birth = createChecklistFromTemplate(CHECKLIST_TEMPLATES[0], {
    sourceLang: 'Spanish',
    targetLang: 'English',
    authority: 'USCIS / U.S. Immigration',
  });
  birth.items = birth.items.map((item, idx) => ({
    ...item,
    checked: idx < 4,
  }));
  birth.notes = 'Translator contact saved; requested long-form scan from civil registry.';

  const diploma = createChecklistFromTemplate(CHECKLIST_TEMPLATES[2], {
    sourceLang: 'French',
    targetLang: 'English',
    authority: 'University Admissions Office',
  });
  diploma.items = diploma.items.map((item, idx) => ({
    ...item,
    checked: idx < 2,
  }));

  return [birth, diploma];
}

export function loadChecklists(): UserChecklist[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CHECKLISTS);
    if (!raw) {
      const seeded = createInitialDemoChecklists();
      saveChecklists(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    return [];
  } catch {
    return [];
  }
}

export function saveChecklists(checklists: UserChecklist[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_CHECKLISTS, JSON.stringify(checklists));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function loadTextScale(): TextScale {
  try {
    const val = localStorage.getItem(STORAGE_KEY_TEXT_SCALE);
    return val === 'large' ? 'large' : 'standard';
  } catch {
    return 'standard';
  }
}

export function saveTextScale(scale: TextScale): void {
  try {
    localStorage.setItem(STORAGE_KEY_TEXT_SCALE, scale);
  } catch {
    // ignore
  }
}

export function loadHasSeenWelcome(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY_WELCOME) === 'true';
  } catch {
    return false;
  }
}

export function saveHasSeenWelcome(seen: boolean): void {
  try {
    if (seen) {
      localStorage.setItem(STORAGE_KEY_WELCOME, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEY_WELCOME);
    }
  } catch {
    // ignore
  }
}
