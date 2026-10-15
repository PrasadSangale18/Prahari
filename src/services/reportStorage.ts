import { SafetyReport } from '../types/safety';
import { mockReports } from '../data/mockReports';
import { db } from '../db';

const STORAGE_KEY_REPORTS = 'prahari_persisted_reports';
const STORAGE_KEY_UPDATES = 'prahari_report_updates';
const STORAGE_KEY_DELETED = 'prahari_deleted_reports';

export class ReportStorageService {
  private static instance: ReportStorageService;
  public isInitialized = false;

  private constructor() {
    this.hydrateFromIndexedDBAndLocalStorage();
    
    // Background sync with /api/reports if network is available
    if (typeof window !== 'undefined') {
      setTimeout(() => this.syncFromBackend(), 200);
      window.addEventListener('online', () => this.syncFromBackend());
    }
  }

  public static getInstance(): ReportStorageService {
    if (!ReportStorageService.instance) {
      ReportStorageService.instance = new ReportStorageService();
    }
    return ReportStorageService.instance;
  }

  /**
   * Hydrates in-memory reports from IndexedDB (Dexie) and localStorage synchronously & asynchronously
   */
  public hydrateMockReports(): void {
    this.hydrateFromIndexedDBAndLocalStorage();
  }

  private async hydrateFromIndexedDBAndLocalStorage(): Promise<void> {
    if (typeof window === 'undefined') return;

    try {
      // 1. First fast-load from localStorage for zero-latency synchronous rendering
      const persistedJson = localStorage.getItem(STORAGE_KEY_REPORTS);
      const updatesJson = localStorage.getItem(STORAGE_KEY_UPDATES);
      const deletedJson = localStorage.getItem(STORAGE_KEY_DELETED);

      const customReports: SafetyReport[] = persistedJson ? JSON.parse(persistedJson) : [];
      const updates: Record<string, Partial<SafetyReport>> = updatesJson ? JSON.parse(updatesJson) : {};
      const deletedIds: string[] = deletedJson ? JSON.parse(deletedJson) : [];

      // Remove deleted reports from in-memory array
      if (deletedIds.length > 0) {
        for (let i = mockReports.length - 1; i >= 0; i--) {
          if (deletedIds.includes(mockReports[i].id)) {
            mockReports.splice(i, 1);
          }
        }
      }

      // Apply updates to existing mockReports
      for (const report of mockReports) {
        if (updates[report.id]) {
          Object.assign(report, updates[report.id]);
        }
      }

      // Prepend custom reports to in-memory mockReports
      for (const report of customReports) {
        const existingIdx = mockReports.findIndex(r => r.id === report.id);
        if (existingIdx !== -1) {
          Object.assign(mockReports[existingIdx], report, updates[report.id] || {});
        } else if (!deletedIds.includes(report.id)) {
          mockReports.unshift({
            ...report,
            ...(updates[report.id] || {})
          });
        }
      }

      // 2. Query IndexedDB for permanent long-term storage
      try {
        await db.seedInitialReports();
        const dbReports = await db.reports.toArray();
        if (dbReports && dbReports.length > 0) {
          // Merge db reports into mockReports and localStorage
          let hasNewReports = false;
          const currentCustom = this.getCustomReports();

          for (const rep of dbReports) {
            if (!deletedIds.includes(rep.id)) {
              const inMemIdx = mockReports.findIndex(m => m.id === rep.id);
              if (inMemIdx === -1) {
                mockReports.unshift(rep);
                if (!currentCustom.some(c => c.id === rep.id)) {
                  currentCustom.unshift(rep);
                  hasNewReports = true;
                }
              }
            }
          }

          if (hasNewReports) {
            localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(currentCustom));
          }
        }
      } catch (dbErr) {
        console.debug('IndexedDB read fallback:', dbErr);
      }

      this.isInitialized = true;
    } catch (e) {
      console.warn('Failed to hydrate reports from storage:', e);
    }
  }

  /**
   * Fetch latest reports from /api/reports serverless endpoint and merge into IndexedDB + localStorage
   */
  public async syncFromBackend(): Promise<void> {
    try {
      const response = await fetch('/api/reports', { method: 'GET' });
      if (response.ok) {
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const data = await response.json();
          if (data && Array.isArray(data.reports)) {
            const remoteReports: SafetyReport[] = data.reports;
            const currentCustom = this.getCustomReports();

            let changed = false;
            for (const r of remoteReports) {
              if (!currentCustom.some(c => c.id === r.id)) {
                currentCustom.unshift(r);
                changed = true;
                // Save to IndexedDB
                await db.reports.put(r).catch(() => {});
              }
            }

            if (changed) {
              localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(currentCustom));
              this.hydrateMockReports();
              window.dispatchEvent(new CustomEvent('prahari-reports-updated'));
            }
          }
        }
      }
    } catch (err) {
      console.debug('Background backend sync skipped (offline or local):', err);
    }
  }

  /**
   * Get all custom reports from localStorage
   */
  public getCustomReports(): SafetyReport[] {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY_REPORTS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  /**
   * Return full active list of safety reports (synchronous for components)
   */
  public getActiveReports(): SafetyReport[] {
    this.hydrateMockReports();
    return mockReports;
  }

  /**
   * Asynchronous getter from IndexedDB (guaranteed persistent across browser refreshes)
   */
  public async getReportsFromDatabase(): Promise<SafetyReport[]> {
    try {
      await db.seedInitialReports();
      const dbList = await db.reports.toArray();
      
      const customReports = this.getCustomReports();
      const deletedJson = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY_DELETED) : null;
      const deletedIds: string[] = deletedJson ? JSON.parse(deletedJson) : [];
      
      const map = new Map<string, SafetyReport>();
      if (dbList && dbList.length > 0) {
        dbList.forEach(r => map.set(r.id, r));
      }
      customReports.forEach(r => {
        if (!map.has(r.id)) {
          map.set(r.id, r);
          db.reports.put(r).catch(() => {});
        }
      });
      
      deletedIds.forEach(id => map.delete(id));
      
      const all = Array.from(map.values());
      if (all.length > 0) {
        return all.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      }
    } catch (err) {
      console.warn('Dexie getReportsFromDatabase fallback:', err);
    }
    return this.getActiveReports();
  }

  /**
   * Save a single safety report permanently to IndexedDB, localStorage, and Backend
   */
  public async saveReport(report: SafetyReport): Promise<SafetyReport> {
    // 1. Write to IndexedDB immediately (Rock-solid local database)
    try {
      await db.reports.put(report);
    } catch (dbErr) {
      console.warn('Dexie put error:', dbErr);
    }

    // 2. Persist to localStorage (Instant secondary backup)
    const customReports = this.getCustomReports();
    const updated = [report, ...customReports.filter(r => r.id !== report.id)];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(updated));
        localStorage.setItem('prahari_last_submitted_report', JSON.stringify(report));
      } catch (lsErr) {
        console.warn('LocalStorage save error:', lsErr);
      }
    }

    // 3. Update in-memory mockReports so all views update immediately
    const existingIdx = mockReports.findIndex(r => r.id === report.id);
    if (existingIdx !== -1) {
      mockReports[existingIdx] = report;
    } else {
      mockReports.unshift(report);
    }

    // 4. Asynchronously push to backend serverless API
    try {
      fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(report)
      }).catch(err => console.debug('Backend report save skipped:', err));
    } catch {
      // ignore
    }

    // 5. Broadcast global event so any active component can re-render
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('prahari-report-saved', { detail: report }));
      window.dispatchEvent(new CustomEvent('prahari-reports-updated'));
    }

    return report;
  }

  /**
   * Save multiple reports permanently (e.g. from Bulk Import)
   */
  public async saveMultipleReports(newReports: SafetyReport[]): Promise<void> {
    // 1. Bulk put into IndexedDB
    try {
      await db.reports.bulkPut(newReports);
    } catch (dbErr) {
      console.warn('Dexie bulkPut error:', dbErr);
    }

    // 2. Update localStorage
    const customReports = this.getCustomReports();
    const map = new Map<string, SafetyReport>();
    newReports.forEach(r => map.set(r.id, r));
    customReports.forEach(r => {
      if (!map.has(r.id)) map.set(r.id, r);
    });

    const merged = Array.from(map.values());
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(merged));
      } catch (lsErr) {
        console.warn('LocalStorage bulk save error:', lsErr);
      }
    }

    // 3. Prepend to mockReports in memory
    for (let i = newReports.length - 1; i >= 0; i--) {
      const r = newReports[i];
      if (!mockReports.some(m => m.id === r.id)) {
        mockReports.unshift(r);
      }
    }

    // 4. Background push to backend
    for (const r of newReports.slice(0, 10)) {
      try {
        fetch('/api/reports', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(r)
        }).catch(() => {});
      } catch {
        // ignore
      }
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('prahari-reports-updated'));
    }
  }

  /**
   * Update report status or actionTaken permanently
   */
  public async updateReport(id: string, updates: Partial<SafetyReport>): Promise<boolean> {
    // 1. Update in IndexedDB
    try {
      await db.reports.update(id, updates);
    } catch (dbErr) {
      console.warn('Dexie update error:', dbErr);
    }

    // 2. Update in-memory
    const rep = mockReports.find(r => r.id === id);
    if (rep) {
      Object.assign(rep, updates);
    }

    // 3. Persist update in localStorage
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(STORAGE_KEY_UPDATES);
        const map = raw ? JSON.parse(raw) : {};
        map[id] = { ...(map[id] || {}), ...updates };
        localStorage.setItem(STORAGE_KEY_UPDATES, JSON.stringify(map));

        const custom = this.getCustomReports();
        const cIdx = custom.findIndex(c => c.id === id);
        if (cIdx !== -1) {
          Object.assign(custom[cIdx], updates);
          localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(custom));
        }
      } catch (e) {
        console.warn('Update persistence error:', e);
      }
    }

    // 4. Sync to backend
    try {
      fetch('/api/reports', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, updates })
      }).catch(() => {});
    } catch {
      // ignore
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('prahari-reports-updated'));
    }

    return true;
  }

  /**
   * Delete report permanently from IndexedDB, localStorage, and backend
   */
  public async deleteReport(id: string): Promise<boolean> {
    // 1. Delete from IndexedDB
    try {
      await db.reports.delete(id);
    } catch (dbErr) {
      console.warn('Dexie delete error:', dbErr);
    }

    // 2. Remove from in-memory mockReports
    const idx = mockReports.findIndex(r => r.id === id);
    if (idx !== -1) {
      mockReports.splice(idx, 1);
    }

    // 3. Record deletion in localStorage
    if (typeof window !== 'undefined') {
      try {
        const rawDeleted = localStorage.getItem(STORAGE_KEY_DELETED);
        const deleted: string[] = rawDeleted ? JSON.parse(rawDeleted) : [];
        if (!deleted.includes(id)) {
          deleted.push(id);
          localStorage.setItem(STORAGE_KEY_DELETED, JSON.stringify(deleted));
        }

        const custom = this.getCustomReports();
        const filtered = custom.filter(r => r.id !== id);
        localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(filtered));
      } catch (e) {
        console.warn('Delete persistence error:', e);
      }
    }

    // 4. Sync delete to backend
    try {
      fetch('/api/reports', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      }).catch(() => {});
    } catch {
      // ignore
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('prahari-reports-updated'));
    }

    return true;
  }
}

export const reportStorage = ReportStorageService.getInstance();
