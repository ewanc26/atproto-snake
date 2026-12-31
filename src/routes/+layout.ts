// The game and ATProto OAuth are browser-only: @atproto/oauth-client-browser
// touches BroadcastChannel/localStorage at import time, which crashes SSR
// on Cloudflare Workers (BroadcastChannel is not defined). Render client-side.
export const ssr = false;
