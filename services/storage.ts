
import { CVData, VisitLog } from '../types';
import { INITIAL_CV_DATA } from '../constants';

const CV_STORAGE_KEY = 'procv_cv_data_v1'; // Versioned key
const LOGS_STORAGE_KEY = 'procv_visit_logs_v1';

export const storage = {
  getCVData: (): CVData => {
    const data = localStorage.getItem(CV_STORAGE_KEY);
    return data ? JSON.parse(data) : INITIAL_CV_DATA;
  },

  saveCVData: (data: CVData) => {
    localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(data));
  },

  getVisitLogs: (): VisitLog[] => {
    const logs = localStorage.getItem(LOGS_STORAGE_KEY);
    return logs ? JSON.parse(logs) : [];
  },

  addVisitLog: (log: Omit<VisitLog, 'id'>) => {
    const logs = storage.getVisitLogs();
    const newLog: VisitLog = {
      ...log,
      id: Math.random().toString(36).substr(2, 9)
    };
    logs.push(newLog);
    // Keep only last 100 logs to prevent localStorage bloat
    const limitedLogs = logs.slice(-100);
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(limitedLogs));
  },

  clearLogs: () => {
    localStorage.removeItem(LOGS_STORAGE_KEY);
  }
};
