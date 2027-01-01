/**
 * A tab left open, or the site on the home screen, would keep the old version for days.
 * When the person comes back, we compare versions. If a new one is online:
 * - the home page reloads, since nothing can be lost there;
 * - elsewhere, the next link opens the page from the network. A lesson or a form is never cut short.
 */

const CHECK_EVERY = 30_000;
const RELOADED_FOR = "reloaded-for-version";

export function watchNewVersion(): () => void {
  if (process.env.NODE_ENV !== "production") return () => {};

  let lastCheck = Date.now();
  let isOld = false;

  async function check() {
    if (document.visibilityState !== "visible") return;
    if (!isOld && Date.now() - lastCheck > CHECK_EVERY) {
      lastCheck = Date.now();
      const online = await getOnlineVersion();
      isOld = online !== null && online !== process.env.NEXT_PUBLIC_BUILD_ID;
      if (isOld && isHomePage() && canReloadFor(online!)) window.location.reload();
    }
  }

  // Before the router sees the click. A link that opens a tab or a file already uses the network.
  function onClick(event: MouseEvent) {
    if (!isOld || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest("a") : null;
    if (!link || link.target || link.hasAttribute("download")) return;
    if (link.origin !== window.location.origin || link.pathname === window.location.pathname) return;
    event.preventDefault();
    window.location.assign(link.href);
  }

  document.addEventListener("visibilitychange", check);
  window.addEventListener("focus", check);
  window.addEventListener("pageshow", check);
  document.addEventListener("click", onClick, true);
  return () => {
    document.removeEventListener("visibilitychange", check);
    window.removeEventListener("focus", check);
    window.removeEventListener("pageshow", check);
    document.removeEventListener("click", onClick, true);
  };
}

/** Null without network: nothing to compare. */
async function getOnlineVersion(): Promise<string | null> {
  try {
    const response = await fetch("/version.txt", { cache: "no-store" });
    return response.ok ? (await response.text()).trim() : null;
  } catch {
    return null;
  }
}

function isHomePage(): boolean {
  return /^\/(fr|en)\/?$/.test(window.location.pathname);
}

/** Once per version, so a mistake on the server can never reload the page in a loop. */
function canReloadFor(version: string): boolean {
  try {
    if (sessionStorage.getItem(RELOADED_FOR) === version) return false;
    sessionStorage.setItem(RELOADED_FOR, version);
    return true;
  } catch {
    return false;
  }
}
