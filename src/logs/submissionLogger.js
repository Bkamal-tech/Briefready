import { buildSupabasePayload } from './supabaseMapper';

const STORAGE_KEY = 'briefready_submission_logs';

export function getSubmissionLogs() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Records the submitted user details and selected template images cleanly
 * to project log files (`submission-logs/<referenceId>/`) in local dev mode,
 * plus browser console and localStorage.
 */
export async function recordSubmissionLog(submission) {
  const userLog = buildSupabasePayload(submission);

  console.info(`[BriefReady] Logged submission ${userLog.reference_id}`, userLog);

  try {
    const existing = getSubmissionLogs();
    const next = [userLog, ...existing].slice(0, 25);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }

  let diskSave = { savedToDisk: false, folder: null, files: [] };
  if (import.meta.env.DEV) {
    try {
      const response = await fetch('/__submission-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userLog),
      });
      if (response.ok) {
        diskSave = await response.json();
      }
    } catch {
      // Non-fatal fallback outside Vite dev server
    }
  }

  return {
    logEntry: userLog,
    diskSave,
  };
}
