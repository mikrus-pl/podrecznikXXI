import { clearProfile, loadProfile, parseProfile, saveProfile, type Profile } from '../core/profile';

/**
 * Lista zapisanych dopasowań do wyboru przy starcie. W `npm run dev` leży w pliku profile.json,
 * więc jest taka sama w każdej przeglądarce; bez serwera deweloperskiego zostaje w pamięci przeglądarki.
 */
const KEY = 'gesty.profile';
const same = (a: Profile, b: Profile) => JSON.stringify(a.tuning) === JSON.stringify(b.tuning);

const day = (p: Profile) => new Date(p.createdAt).toLocaleString('pl', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
export const profileName = (p: Profile) => p.name || `Skan ${day(p)}`;

export class ProfileList {
  items: Profile[] = [];
  /** Używany teraz; null oznacza ustawienia domyślne. */
  active: Profile | null = null;
  private onDisk = false;

  async open() {
    let data: unknown = null;
    if (import.meta.env.DEV) {
      const res = await fetch('/__profile').catch(() => null);
      this.onDisk = !!res?.ok;
      if (res?.ok) data = await res.json().catch(() => null);
    }
    if (!this.onDisk) try { data = JSON.parse(localStorage.getItem(KEY) ?? '[]'); } catch { /* uszkodzony zapis = pusta lista */ }
    this.items = (Array.isArray(data) ? data : []).map(parseProfile).filter((p) => p !== null);
    // Dopasowanie zapisane w tej przeglądarce, zanim powstała lista, też ma być do wyboru.
    const last = loadProfile();
    if (last) await this.use(last);
  }

  /** Ustawia dopasowanie jako używane i dopisuje je do listy, jeśli jeszcze go tam nie ma. */
  async use(p: Profile | null) {
    if (!p) { this.active = null; clearProfile(); return; }
    this.active = this.items.find((x) => same(x, p)) ?? p;
    saveProfile(this.active);
    if (this.items.includes(this.active)) return;
    this.items.unshift(this.active);
    await this.write();
  }

  async rename(p: Profile, name: string) {
    p.name = name.trim().slice(0, 40) || undefined;
    if (p === this.active) saveProfile(p);
    await this.write();
  }

  async remove(p: Profile) {
    this.items = this.items.filter((x) => x !== p);
    if (p === this.active) await this.use(null);
    await this.write();
  }

  private async write() {
    const body = JSON.stringify(this.items, null, 2);
    if (!this.onDisk) { localStorage.setItem(KEY, body); return; }
    const res = await fetch('/__profile', { method: 'PUT', body }).catch(() => null);
    if (!res?.ok) throw new Error('nie udało się zapisać listy');
  }
}
