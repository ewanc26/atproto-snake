// Donation notice rules. Pure logic: no DOM, no storage, no clock of its own,
// so it can be exercised without a browser.
//
// Rules:
// - Nothing is shown until FIRST_VISIT_DELAY_MS after the first visit.
// - At most one notice per SHOW_INTERVAL_MS.
// - Dismissing is a single click; "don't show again" is a persistent opt-out.

export const FIRST_VISIT_DELAY_MS = 14 * 24 * 60 * 60 * 1000;
export const SHOW_INTERVAL_MS = 180 * 24 * 60 * 60 * 1000;
export const STORAGE_KEY = 'donation-notice:v1';

export interface NoticeState {
	firstSeen: number | null;
	lastShown: number | null;
	optOut: boolean;
}

export const emptyState: NoticeState = { firstSeen: null, lastShown: null, optOut: false };

/** Parse stored JSON defensively; anything malformed becomes the empty state. */
export function parseState(raw: string | null): NoticeState {
	if (!raw) return { ...emptyState };
	try {
		const data: unknown = JSON.parse(raw);
		if (typeof data !== 'object' || data === null) return { ...emptyState };
		const d = data as Record<string, unknown>;
		const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
		return {
			firstSeen: num(d.firstSeen),
			lastShown: num(d.lastShown),
			optOut: d.optOut === true
		};
	} catch {
		return { ...emptyState };
	}
}

/** Record the first visit if it hasn't been recorded yet. */
export function recordVisit(state: NoticeState, now: number): NoticeState {
	return state.firstSeen === null ? { ...state, firstSeen: now } : state;
}

export function shouldShow(state: NoticeState, now: number): boolean {
	if (state.optOut || state.firstSeen === null) return false;
	if (now - state.firstSeen < FIRST_VISIT_DELAY_MS) return false;
	if (state.lastShown !== null && now - state.lastShown < SHOW_INTERVAL_MS) return false;
	return true;
}

export function markShown(state: NoticeState, now: number): NoticeState {
	return { ...state, lastShown: now };
}

export function optOut(state: NoticeState): NoticeState {
	return { ...state, optOut: true };
}
