const COUNTDOWN_SECONDS = 5;

function getStore() {
  if (!globalThis.__launchSignal) {
    globalThis.__launchSignal = {
      started: false,
      startedAt: null,
    };
  }

  return globalThis.__launchSignal;
}

export function getLaunchSignal() {
  const store = getStore();

  return {
    started: store.started,
    startedAt: store.startedAt,
    countdownSeconds: COUNTDOWN_SECONDS,
  };
}

export function startLaunchSignal() {
  const store = getStore();

  if (!store.started) {
    store.started = true;
    store.startedAt = Date.now();
  }

  return getLaunchSignal();
}

export function resetLaunchSignal() {
  const store = getStore();
  store.started = false;
  store.startedAt = null;
  return getLaunchSignal();
}
