<script lang="ts">
	// A small, non-blocking card. Not a modal: the game and nav stay usable.
	import { onMount } from 'svelte';
	import {
		STORAGE_KEY,
		markShown,
		optOut,
		parseState,
		recordVisit,
		shouldShow,
		type NoticeState
	} from '$lib/donation/notice';

	let visible = $state(false);
	let noticeState: NoticeState = { firstSeen: null, lastShown: null, optOut: false };

	function save(next: NoticeState) {
		noticeState = next;
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
		} catch {
			// Storage can be unavailable (private mode, blocked); the notice just won't persist.
		}
	}

	onMount(() => {
		const now = Date.now();
		try {
			noticeState = parseState(localStorage.getItem(STORAGE_KEY));
		} catch {
			noticeState = parseState(null);
		}
		noticeState = recordVisit(noticeState, now);
		if (shouldShow(noticeState, now)) {
			noticeState = markShown(noticeState, now);
			visible = true;
		}
		save(noticeState);
	});

	function dismiss() {
		visible = false;
	}

	function dontShowAgain() {
		save(optOut(noticeState));
		visible = false;
	}
</script>

{#if visible}
	<aside
		class="border-canvas-line bg-canvas-900 text-ink-300 fixed right-4 bottom-16 z-20 max-w-xs rounded-lg border p-4 font-mono text-xs shadow-lg"
		aria-label="Support this project"
	>
		<p class="text-ink-100 mb-2">
			Enjoying the game? Snake is free and open source. If you'd like to help keep it going, you can
			support development:
		</p>
		<ul class="mb-3 space-y-1">
			<li>
				<a
					href="https://ko-fi.com/ewancroft"
					target="_blank"
					rel="noopener noreferrer"
					class="text-gold-400 hover:text-gold-300 underline"
				>
					Ko-fi
				</a>
			</li>
			<li>
				<a
					href="https://github.com/sponsors/ewanc26"
					target="_blank"
					rel="noopener noreferrer"
					class="text-gold-400 hover:text-gold-300 underline"
				>
					GitHub Sponsors
				</a>
			</li>
			<li>
				<a
					href="https://liberapay.com/ewanc26/"
					target="_blank"
					rel="noopener noreferrer"
					class="text-gold-400 hover:text-gold-300 underline"
				>
					Liberapay
				</a>
			</li>
		</ul>
		<div class="flex items-center justify-between gap-2">
			<button
				type="button"
				onclick={dontShowAgain}
				class="text-ink-500 hover:text-ink-300 underline"
			>
				Don't show again
			</button>
			<button
				type="button"
				onclick={dismiss}
				class="text-ink-100 hover:text-gold-300 border-canvas-line rounded border px-2 py-1"
			>
				Dismiss
			</button>
		</div>
	</aside>
{/if}
