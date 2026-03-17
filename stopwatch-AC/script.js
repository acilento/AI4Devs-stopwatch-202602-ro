/**
 * ============================================================
 *  Stopwatch — High-Precision Timer (script.js)
 * ============================================================
 *
 *  Uses performance.now() for sub-millisecond accuracy.
 *  The elapsed time is computed as a delta between timestamps,
 *  so it stays drift-free regardless of frame rate.
 * ============================================================
 */

(function () {
  'use strict';

  // ── DOM References ──────────────────────────────────────────
  const hoursEl   = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const msEl      = document.getElementById('milliseconds');
  const display   = document.getElementById('timeDisplay');
  const ringEl    = document.getElementById('progressRing');

  const startBtn  = document.getElementById('startBtn');
  const pauseBtn  = document.getElementById('pauseBtn');
  const resumeBtn = document.getElementById('resumeBtn');
  const resetBtn  = document.getElementById('resetBtn');

  // ── Timer State ─────────────────────────────────────────────
  let running       = false;   // Is the timer actively counting?
  let startTime     = 0;       // Timestamp when current run began
  let elapsedBefore = 0;       // Accumulated ms from prior runs (before pause)
  let rafId         = null;    // requestAnimationFrame handle

  // Full circumference of the SVG ring (2 * π * r, r = 90)
  const CIRCUMFERENCE = 2 * Math.PI * 90;

  // ── Helpers ─────────────────────────────────────────────────

  /**
   * Pad a number to two digits.
   * @param {number} n
   * @returns {string}
   */
  function pad2(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  /**
   * Convert total milliseconds into { h, m, s, cs } components.
   * cs = centiseconds (hundredths of a second) for cleaner display.
   */
  function decompose(totalMs) {
    const h  = Math.floor(totalMs / 3_600_000);
    const m  = Math.floor((totalMs % 3_600_000) / 60_000);
    const s  = Math.floor((totalMs % 60_000) / 1_000);
    const cs = Math.floor((totalMs % 1_000) / 10); // centiseconds
    return { h, m, s, cs };
  }

  /**
   * Push decomposed time into the DOM and animate the ring.
   */
  function render(totalMs) {
    const { h, m, s, cs } = decompose(totalMs);

    hoursEl.textContent   = pad2(h);
    minutesEl.textContent = pad2(m);
    secondsEl.textContent = pad2(s);
    msEl.textContent      = pad2(cs);

    // Ring completes one full revolution every 60 seconds
    const fraction = (totalMs % 60_000) / 60_000;
    ringEl.style.strokeDashoffset = CIRCUMFERENCE * (1 - fraction);
  }

  // ── Core Loop ───────────────────────────────────────────────

  /**
   * The animation frame callback.  Calculates elapsed time from
   * a high-resolution timestamp to avoid drift.
   */
  function tick() {
    if (!running) return;

    const now     = performance.now();
    const elapsed = elapsedBefore + (now - startTime);

    render(elapsed);

    rafId = requestAnimationFrame(tick);
  }

  // ── Button Handlers ─────────────────────────────────────────

  /** Start the stopwatch from zero. */
  function handleStart() {
    running   = true;
    startTime = performance.now();

    display.classList.add('running');
    toggleButtons('running');

    rafId = requestAnimationFrame(tick);
  }

  /** Pause without resetting. */
  function handlePause() {
    running = false;

    // Accumulate time from this run segment
    elapsedBefore += performance.now() - startTime;

    cancelAnimationFrame(rafId);
    display.classList.remove('running');
    toggleButtons('paused');
  }

  /** Resume from the paused time. */
  function handleResume() {
    running   = true;
    startTime = performance.now(); // new segment starts now

    display.classList.add('running');
    toggleButtons('running');

    rafId = requestAnimationFrame(tick);
  }

  /** Reset everything back to 00:00:00.00. */
  function handleReset() {
    running       = false;
    elapsedBefore = 0;

    cancelAnimationFrame(rafId);
    render(0);
    display.classList.remove('running');
    toggleButtons('idle');
  }

  // ── UI Helpers ──────────────────────────────────────────────

  /**
   * Show / hide the correct buttons for each state.
   * @param {'idle' | 'running' | 'paused'} state
   */
  function toggleButtons(state) {
    startBtn.classList.toggle('hidden',  state !== 'idle');
    pauseBtn.classList.toggle('hidden',  state !== 'running');
    resumeBtn.classList.toggle('hidden', state !== 'paused');
    resetBtn.classList.toggle('hidden',  state === 'idle');
  }

  // ── Event Bindings ──────────────────────────────────────────
  startBtn.addEventListener('click',  handleStart);
  pauseBtn.addEventListener('click',  handlePause);
  resumeBtn.addEventListener('click', handleResume);
  resetBtn.addEventListener('click',  handleReset);

  // ── Keyboard Shortcut (Space to toggle, R to reset) ────────
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (!running && elapsedBefore === 0) handleStart();
      else if (running)                    handlePause();
      else                                 handleResume();
    }
    if (e.code === 'KeyR' && !running && elapsedBefore > 0) {
      handleReset();
    }
  });

  // Ensure display starts at zero
  render(0);
})();
