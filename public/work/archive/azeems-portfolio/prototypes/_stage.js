/**
 * Shared stage harness for all prototypes.
 *
 * Drop this in before </body>:
 *   <script src="/prototypes/_stage.js"></script>
 *
 * It wraps the prototype in a centered, resizable, recolorable background and
 * adds a control panel (bottom-left) for background size + color. Choices are
 * persisted in localStorage so they stay consistent across every prototype.
 *
 * Target element: the first element child of <body> by default, or any element
 * marked with [data-stage-target]. The prototype itself is never resized — only
 * the background behind it.
 *
 * All internal classes are namespaced `st-` so they can never collide with a
 * prototype's own CSS (e.g. a prototype's `.row` / `.head` / `.body`).
 */
(function () {
  const DEFAULTS = {
    color: '#e5e5e5',
    w: 1080,
    h: 1080,
    bgImage: null,
    border: false,
    borderColor: '#1c1c1e',
    borderSize: 14,
    scale: 1,
    statusBarOS: 'off', // 'off' | 'ios' | 'android'
    statusBarLight: false, // false = dark icons, true = light icons
    island: false, // iOS Dynamic Island (only meaningful when statusBarOS === 'ios')
    recordDuration: 4, // seconds — Save Recording's static hold length
  };
  const KEY = 'stage:v1';

  const state = Object.assign({}, DEFAULTS, load());

  // recordDuration is shared across every prototype (see below), so a value
  // tuned down for a quick demo silently survives into the next one and can
  // truncate Save Recording before a longer gesture even starts. A prototype
  // can declare window.__recordHoldHint as the minimum seconds its own
  // __recordSettle needs (see _auto-hold.js) — bump the shared value up to
  // that floor now so the panel actually shows what will be recorded, and so
  // the low value doesn't keep haunting whichever prototype loads next.
  if (typeof window.__recordHoldHint === 'number' && window.__recordHoldHint > state.recordDuration) {
    state.recordDuration = window.__recordHoldHint;
    save();
  }

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }

  function init() {
    const target =
      document.querySelector('[data-stage-target]') || document.body.firstElementChild;
    if (!target) return;
    // Prototypes that already bake a real status bar into their own design
    // (013, 023, ...) mark their device root with this attribute so the
    // harness's own OS overlay never draws on top of it — the OS toggle is
    // a *global*, localStorage-persisted preference shared across every
    // prototype, so switching it on while working on one file (which wants
    // it) silently breaks any other file that draws its own, until this
    // check exists. See memory note "leave the panel's status-bar toggle
    // off when a prototype draws its own, or you get two."
    const hasOwnStatusBar = target.hasAttribute('data-own-status-bar');

    // --- Styles (everything scoped under #stage-panel / #stage-bg) ---
    const style = document.createElement('style');
    style.textContent = `
      html, body { height: 100%; }
      body { margin: 0; }
      /* Full-viewport centering frame; scrolls if a prototype is larger than the viewport */
      #stage-wrap {
        position: fixed; inset: 0;
        display: grid; place-items: center;
        overflow: auto;
      }
      /* Background and prototype stack in the SAME centered cell, each at its own size */
      #stage-wrap > * { grid-area: 1 / 1; }
      #stage-bg { flex: none; background-size: cover; background-position: 50%; }
      /* Device bezel wraps the prototype itself; invisible (0 padding, transparent) when off.
         Also carries the resize transform, so everything inside (frame + status bar) scales as one unit. */
      #stage-bezel { grid-area: 1 / 1; display: inline-flex; transform-origin: center; }
      /* Shrink-wraps the prototype's own root element so the status-bar overlay
         (an absolutely-positioned sibling, not a child of the prototype) has
         something to size itself against. Deliberately never clips — some
         prototypes use a zero-size root with children escaping via absolute
         positioning (e.g. 007's card stack), and clipping here would hide them. */
      #stage-stack { position: relative; display: inline-block; }

      /* ---- Status bar overlay: platform chrome drawn OVER the prototype, for
             studies that don't already bake their own status bar into the design ---- */
      #stage-statusbar { position: absolute; top: 0; left: 0; width: 100%; z-index: 20; pointer-events: none; }
      .st-sb { position: relative; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
      .st-sb-row { display: flex; align-items: center; justify-content: space-between; height: 100%; padding: 0 24px; box-sizing: border-box; }
      .st-sb-time { font-size: 15px; font-weight: 600; letter-spacing: -0.2px; }
      .st-sb-icons { display: flex; align-items: center; gap: 6px; }
      .st-sb-batt { display: flex; align-items: center; gap: 4px; font-size: 12px; font-weight: 600; }
      .st-sb-ios { height: 47px; }
      .st-sb-android { height: 32px; }
      .st-sb-island { position: absolute; left: 50%; top: 12px; width: 126px; height: 36px; border-radius: 18px; background: #000; transform: translateX(-50%); }

      #stage-panel, #stage-panel * { box-sizing: border-box; }
      #stage-panel {
        position: fixed; left: 16px; bottom: 16px; z-index: 99999;
        width: 210px; max-height: calc(100vh - 32px); overflow: auto;
        font: 11px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;
        letter-spacing: 0.02em;
        color: #eaeaea;
        background: rgba(18, 18, 22, 0.92);
        border: 1px solid #2c2c34;
        border-radius: 10px;
        backdrop-filter: blur(8px);
        user-select: none;
      }
      #stage-panel .st-head {
        display: flex; align-items: center; justify-content: space-between;
        padding: 9px 12px; cursor: pointer;
        border-bottom: 1px solid #2c2c34;
        text-transform: uppercase; color: #9a9aa5;
      }
      #stage-panel .st-head b { color: #eaeaea; font-weight: 600; }
      #stage-panel .st-body { padding: 12px; display: flex; flex-direction: column; gap: 11px; }
      #stage-panel.collapsed .st-body { display: none; }
      #stage-panel.collapsed .st-head { border-bottom: none; }

      #stage-panel .st-row { display: flex; align-items: center; gap: 8px; }
      #stage-panel .st-row > label { width: 32px; color: #9a9aa5; text-transform: uppercase; flex: 0 0 auto; }
      #stage-panel input[type="text"],
      #stage-panel input[type="number"] {
        flex: 1 1 auto; min-width: 0;
        background: #0e0e12; color: #eaeaea;
        border: 1px solid #2c2c34; border-radius: 6px;
        padding: 5px 7px; font: inherit;
      }
      #stage-panel input:focus { outline: none; border-color: #6ee7b7; }
      #stage-panel .st-sep { color: #5a5a64; flex: 0 0 auto; }
      #stage-panel input[type="color"] {
        flex: 0 0 auto; width: 26px; height: 26px; padding: 0;
        background: none; border: 1px solid #2c2c34; border-radius: 6px; cursor: pointer;
      }
      #stage-panel input[type="color"]::-webkit-color-swatch-wrapper { padding: 2px; }
      #stage-panel input[type="color"]::-webkit-color-swatch { border: none; border-radius: 3px; }

      #stage-panel input[type="file"] {
        flex: 1 1 auto; min-width: 0; color: #9a9aa5; font: inherit;
      }
      #stage-panel .st-clear {
        flex: 0 0 auto; width: 26px; height: 26px;
        background: #0e0e12; color: #9a9aa5;
        border: 1px solid #2c2c34; border-radius: 6px; cursor: pointer; font: inherit;
      }
      #stage-panel .st-clear:hover { border-color: #6ee7b7; color: #fff; }
      #stage-panel label.st-check { width: auto; display: flex; align-items: center; gap: 6px; cursor: pointer; }
      #stage-panel input[type="checkbox"] { accent-color: #6ee7b7; cursor: pointer; }
      #stage-panel .st-sub { padding-left: 40px; }
      #stage-panel .st-sub[hidden] { display: none; }

      #stage-panel .st-seg { flex: 1 1 auto; display: flex; border: 1px solid #2c2c34; border-radius: 6px; overflow: clip; }
      #stage-panel .st-seg button {
        flex: 1 1 0; background: #0e0e12; color: #9a9aa5; border: none;
        padding: 6px 4px; font: inherit; cursor: pointer; border-left: 1px solid #2c2c34;
      }
      #stage-panel .st-seg button:first-child { border-left: none; }
      #stage-panel .st-seg button.active { background: #16261f; color: #6ee7b7; }
      #stage-panel .st-seg button:hover:not(.active) { color: #eaeaea; }
      #stage-panel .st-seg button:disabled { color: #3a3a42; cursor: not-allowed; }
      #stage-panel .st-seg button:disabled.active { background: #1a1a20; color: #52524f; }

      #stage-panel input[type="range"] {
        flex: 1 1 auto; min-width: 0; accent-color: #6ee7b7; cursor: pointer;
      }
      #stage-panel .st-scale-val { flex: 0 0 auto; width: 36px; text-align: right; color: #c8c8cf; }

      #stage-panel .st-presets { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
      #stage-panel .st-presets button {
        background: #0e0e12; color: #c8c8cf;
        border: 1px solid #2c2c34; border-radius: 6px;
        padding: 6px 4px; font: inherit; cursor: pointer;
        text-transform: uppercase; white-space: nowrap;
      }
      #stage-panel .st-presets button:hover { border-color: #6ee7b7; color: #fff; }
      #stage-panel .st-hint { color: #5a5a64; font-size: 10px; }

      #stage-panel .st-record-btn {
        flex: 1 1 auto; background: #6ee7b7; color: #0b0b0f; border: none;
        border-radius: 6px; padding: 8px; font: inherit; font-weight: 600;
        cursor: pointer; text-transform: uppercase;
      }
      #stage-panel .st-record-btn:hover { background: #86edc4; }
      #stage-panel .st-record-btn:disabled { background: #2c2c34; color: #5a5a64; cursor: default; }
      #stage-panel .st-record-status { color: #9a9aa5; font-size: 10px; line-height: 1.4; word-break: break-word; }
      #stage-panel .st-record-status.st-error { color: #f28b82; }
      #stage-panel .st-record-status.st-ok { color: #6ee7b7; }
    `;
    document.head.appendChild(style);

    // --- Centering frame: bg behind, prototype on top, both centered independently ---
    const wrap = document.createElement('div');
    wrap.id = 'stage-wrap';
    const bg = document.createElement('div');
    bg.id = 'stage-bg';
    // Bezel sits between bg and target — a device-border shell that's invisible
    // (zero padding, transparent) until the Border toggle is switched on. It also
    // carries the resize transform, scaling the whole stack (frame + status bar) as one.
    const bezel = document.createElement('div');
    bezel.id = 'stage-bezel';
    // Stack shrink-wraps target so the status-bar overlay (a sibling, not a
    // child of the prototype) has something to size itself against and clip to.
    const stack = document.createElement('div');
    stack.id = 'stage-stack';
    const statusbar = document.createElement('div');
    statusbar.id = 'stage-statusbar';
    target.parentNode.insertBefore(wrap, target);
    wrap.appendChild(bg); // painted first → behind
    wrap.appendChild(bezel);
    bezel.appendChild(stack);
    stack.appendChild(target); // on top, centered, untouched size
    stack.appendChild(statusbar); // painted last → on top of target

    // --- Control panel ---
    const panel = document.createElement('div');
    panel.id = 'stage-panel';
    panel.innerHTML = `
      <div class="st-head"><b>Stage</b><span class="st-chev">–</span></div>
      <div class="st-body">
        <div class="st-row">
          <label>BG</label>
          <input type="color" id="stage-color" />
          <input type="text" id="stage-hex" maxlength="7" spellcheck="false" />
        </div>
        <div class="st-row">
          <label>IMG</label>
          <input type="file" id="stage-img" accept="image/*" />
          <button class="st-clear" id="stage-img-clear" title="Clear image">×</button>
        </div>
        <div class="st-row">
          <label>Size</label>
          <input type="number" id="stage-w" min="0" />
          <span class="st-sep">×</span>
          <input type="number" id="stage-h" min="0" />
        </div>
        <div class="st-presets">
          <button data-w="824" data-h="824">1:1·824</button>
          <button data-w="1080" data-h="1080">1:1·1080</button>
          <button data-w="1080" data-h="1350">4:5</button>
          <button data-w="1920" data-h="1080">16:9</button>
        </div>
        <div class="st-row">
          <label class="st-check"><input type="checkbox" id="stage-border" /> Device border</label>
        </div>
        <div class="st-row st-sub" id="stage-border-sub" hidden>
          <input type="color" id="stage-border-color" />
          <input type="number" id="stage-border-size" min="0" max="80" style="max-width:56px" />
          <span class="st-sep">px</span>
        </div>
        <div class="st-row">
          <label>Zoom</label>
          <input type="range" id="stage-scale" min="25" max="200" step="5" />
          <span class="st-scale-val" id="stage-scale-val">100%</span>
        </div>
        <div class="st-row">
          <label>OS</label>
          <div class="st-seg" id="stage-os-seg">
            <button type="button" data-os="off">Off</button>
            <button type="button" data-os="ios">iOS</button>
            <button type="button" data-os="android">Android</button>
          </div>
        </div>
        <div class="st-row st-sub" id="stage-statusbar-sub" hidden>
          <label class="st-check"><input type="checkbox" id="stage-statusbar-light" /> Light icons</label>
        </div>
        <div class="st-row st-sub" id="stage-island-sub" hidden>
          <label class="st-check"><input type="checkbox" id="stage-island" /> Dynamic Island</label>
        </div>
        <div class="st-row">
          <label>Hold</label>
          <input type="number" id="stage-record-duration" min="1" max="30" step="0.5" style="max-width:56px" />
          <span class="st-sep">sec</span>
        </div>
        <div class="st-row">
          <button type="button" class="st-record-btn" id="stage-record-btn">Save Recording</button>
        </div>
        <div class="st-record-status" id="stage-record-status" hidden></div>
        <div class="st-hint">Press H to hide</div>
      </div>
    `;
    document.body.appendChild(panel);

    const elColor = panel.querySelector('#stage-color');
    const elHex = panel.querySelector('#stage-hex');
    const elImg = panel.querySelector('#stage-img');
    const elImgClear = panel.querySelector('#stage-img-clear');
    const elW = panel.querySelector('#stage-w');
    const elH = panel.querySelector('#stage-h');
    const elBorder = panel.querySelector('#stage-border');
    const elBorderSub = panel.querySelector('#stage-border-sub');
    const elBorderColor = panel.querySelector('#stage-border-color');
    const elBorderSize = panel.querySelector('#stage-border-size');
    const elScale = panel.querySelector('#stage-scale');
    const elScaleVal = panel.querySelector('#stage-scale-val');
    const elOsSeg = panel.querySelector('#stage-os-seg');
    const elStatusbarSub = panel.querySelector('#stage-statusbar-sub');
    const elStatusbarLight = panel.querySelector('#stage-statusbar-light');
    const elIslandSub = panel.querySelector('#stage-island-sub');
    const elIsland = panel.querySelector('#stage-island');
    const elRecordDuration = panel.querySelector('#stage-record-duration');
    const elRecordBtn = panel.querySelector('#stage-record-btn');
    const elRecordStatus = panel.querySelector('#stage-record-status');
    const chev = panel.querySelector('.st-chev');

    // Inner radius of whatever the prototype's own root element declares (falls
    // back to 24 for prototypes with square corners) — the bezel's outer radius
    // is this plus its thickness, so the two corners nest concentrically instead
    // of the bezel looking mismatched against the screen it's wrapping.
    function targetRadius() {
      const r = parseFloat(getComputedStyle(target).borderRadius);
      return Number.isFinite(r) && r > 0 ? r : 24;
    }

    function iosStatusBarHTML(light, island) {
      const c = light ? '#fff' : '#000';
      return `
        <div class="st-sb st-sb-ios">
          <div class="st-sb-row">
            <span class="st-sb-time" style="color:${c}">9:41</span>
            <span class="st-sb-icons">
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none"><rect x="0" y="7" width="3" height="5" rx="1" fill="${c}"/><rect x="5" y="4.5" width="3" height="7.5" rx="1" fill="${c}"/><rect x="10" y="2" width="3" height="10" rx="1" fill="${c}"/><rect x="15" y="0" width="3" height="12" rx="1" fill="${c}"/></svg>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M8 12C8 12 0 6 0 6C0 6 8 0 8 0C8 0 16 6 16 6C16 6 8 12 8 12Z" fill="${c}"/></svg>
              <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="0.5" y="0.5" width="21" height="11" rx="3.2" stroke="${c}"/><rect x="2" y="2" width="18" height="8" rx="1.8" fill="${c}"/><rect x="23" y="3.5" width="1.5" height="5" rx="0.75" fill="${c}"/></svg>
            </span>
          </div>
          ${island ? '<div class="st-sb-island"></div>' : ''}
        </div>
      `;
    }

    function androidStatusBarHTML(light) {
      const c = light ? '#fff' : '#000';
      return `
        <div class="st-sb st-sb-android">
          <div class="st-sb-row">
            <span class="st-sb-time" style="color:${c}">9:41</span>
            <span class="st-sb-icons">
              <svg width="15" height="12" viewBox="0 0 15 12" fill="none"><rect x="0" y="8" width="3" height="4" fill="${c}"/><rect x="4" y="6" width="3" height="6" fill="${c}"/><rect x="8" y="3" width="3" height="9" fill="${c}"/><rect x="12" y="0" width="3" height="12" fill="${c}"/></svg>
              <svg width="14" height="11" viewBox="0 0 14 11" fill="none"><path d="M7 11L0.5 4.8C0.5 4.8 3.2 1 7 1C10.8 1 13.5 4.8 13.5 4.8L7 11Z" fill="none" stroke="${c}" stroke-width="1.4" stroke-linejoin="round"/><circle cx="7" cy="8" r="1.1" fill="${c}"/></svg>
              <span class="st-sb-batt">
                <svg width="19" height="11" viewBox="0 0 19 11" fill="none"><rect x="0.5" y="0.5" width="16" height="10" rx="2.2" stroke="${c}"/><rect x="2" y="2" width="13" height="7" rx="1.1" fill="${c}"/><rect x="17.5" y="3.5" width="1.5" height="4" rx="0.5" fill="${c}"/></svg>
                <span style="color:${c}">100%</span>
              </span>
            </span>
          </div>
        </div>
      `;
    }

    function apply() {
      bg.style.width = state.w + 'px';
      bg.style.height = state.h + 'px';
      bg.style.backgroundColor = state.color;
      bg.style.backgroundImage = state.bgImage ? `url(${state.bgImage})` : 'none';

      bezel.style.transform = `scale(${state.scale})`;

      if (state.border) {
        const size = state.borderSize;
        bezel.style.padding = size + 'px';
        bezel.style.background = state.borderColor;
        bezel.style.borderRadius = targetRadius() + size + 'px';
        bezel.style.boxShadow = '0 20px 60px rgba(0,0,0,0.35)';
      } else {
        bezel.style.padding = '0';
        bezel.style.background = 'transparent';
        bezel.style.borderRadius = '0';
        bezel.style.boxShadow = 'none';
      }

      // Status bar overlay content. Off by default so prototypes that already
      // bake their own status bar into the design (most of them do) are
      // unaffected unless this is explicitly switched on. Forced off
      // regardless of the saved toggle when the prototype declares its own
      // (data-own-status-bar) — see the note on hasOwnStatusBar above.
      if (state.statusBarOS === 'off' || hasOwnStatusBar) {
        statusbar.style.display = 'none';
        statusbar.innerHTML = '';
      } else {
        statusbar.style.display = 'block';
        statusbar.innerHTML =
          state.statusBarOS === 'ios'
            ? iosStatusBarHTML(state.statusBarLight, state.island)
            : androidStatusBarHTML(state.statusBarLight);
      }

      elBorderSub.hidden = !state.border;
      elStatusbarSub.hidden = state.statusBarOS === 'off' || hasOwnStatusBar;
      elIslandSub.hidden = state.statusBarOS !== 'ios' || hasOwnStatusBar;

      elOsSeg.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('active', b.dataset.os === state.statusBarOS);
        b.disabled = hasOwnStatusBar;
      });
      elOsSeg.title = hasOwnStatusBar ? 'This prototype already draws its own status bar' : '';

      save();
    }

    function syncInputs() {
      elColor.value = state.color;
      elHex.value = state.color;
      elW.value = state.w;
      elH.value = state.h;
      elBorder.checked = state.border;
      elBorderColor.value = state.borderColor;
      elBorderSize.value = state.borderSize;
      elScale.value = Math.round(state.scale * 100);
      elScaleVal.textContent = Math.round(state.scale * 100) + '%';
      elStatusbarLight.checked = state.statusBarLight;
      elIsland.checked = state.island;
      elRecordDuration.value = state.recordDuration;
    }

    elColor.addEventListener('input', () => {
      state.color = elColor.value;
      elHex.value = state.color;
      apply();
    });
    elHex.addEventListener('input', () => {
      const v = elHex.value.trim();
      if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) {
        state.color = v;
        elColor.value = v;
        apply();
      }
    });
    elW.addEventListener('input', () => {
      state.w = Math.max(0, parseInt(elW.value, 10) || 0);
      apply();
    });
    elH.addEventListener('input', () => {
      state.h = Math.max(0, parseInt(elH.value, 10) || 0);
      apply();
    });

    elImg.addEventListener('change', () => {
      const file = elImg.files && elImg.files[0];
      if (!file) return;
      const reader = new FileReader();
      // Read as a data URL (not an object URL) so the choice survives a reload —
      // object URLs die with the page, localStorage only stores strings.
      reader.onload = () => {
        state.bgImage = reader.result;
        apply();
      };
      reader.readAsDataURL(file);
    });
    elImgClear.addEventListener('click', () => {
      state.bgImage = null;
      elImg.value = '';
      apply();
    });

    elBorder.addEventListener('change', () => {
      state.border = elBorder.checked;
      elBorderSub.hidden = !state.border;
      apply();
    });
    elBorderColor.addEventListener('input', () => {
      state.borderColor = elBorderColor.value;
      apply();
    });
    elBorderSize.addEventListener('input', () => {
      state.borderSize = Math.max(0, parseInt(elBorderSize.value, 10) || 0);
      apply();
    });

    elScale.addEventListener('input', () => {
      state.scale = parseInt(elScale.value, 10) / 100;
      elScaleVal.textContent = elScale.value + '%';
      apply();
    });

    elOsSeg.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        state.statusBarOS = b.dataset.os;
        apply();
      });
    });
    elStatusbarLight.addEventListener('change', () => {
      state.statusBarLight = elStatusbarLight.checked;
      apply();
    });
    elIsland.addEventListener('change', () => {
      state.island = elIsland.checked;
      apply();
    });

    elRecordDuration.addEventListener('input', () => {
      state.recordDuration = Math.max(0.5, parseFloat(elRecordDuration.value) || 4);
      save();
    });

    // Derives the prototype's own filename (no extension) from the page URL,
    // e.g. /prototypes/011-course-journey-home.html -> 011-course-journey-home.
    function currentProtoName() {
      const m = location.pathname.match(/\/([^/]+)\.html$/);
      return m ? m[1] : null;
    }

    function showRecordStatus(msg, kind) {
      elRecordStatus.hidden = false;
      elRecordStatus.textContent = msg;
      elRecordStatus.classList.toggle('st-error', kind === 'error');
      elRecordStatus.classList.toggle('st-ok', kind === 'ok');
    }

    // Save Recording: a browser button can't run Playwright/ffmpeg itself, so
    // this POSTs the current Stage state to /api/record — a dev-server-only
    // route (see vite.config.js) that runs the exact same offline renderer as
    // `npm run record`, seeding it with this state via page.addInitScript so
    // it renders with the background/border/zoom/status-bar exactly as
    // composed here, then writes record/out/<proto>.mp4. Only works while
    // running via `npm run dev` — a raw file:// open has no server to answer it.
    elRecordBtn.addEventListener('click', async () => {
      const proto = currentProtoName();
      if (!proto) {
        showRecordStatus('Could not determine the prototype name from the URL.', 'error');
        return;
      }

      elRecordBtn.disabled = true;
      elRecordBtn.textContent = 'Rendering…';
      showRecordStatus('Rendering — this can take a bit…', null);

      try {
        const res = await fetch('/api/record', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ proto, stage: state, duration: state.recordDuration }),
        });
        let data = null;
        try {
          data = await res.json();
        } catch {}
        if (res.ok && data && data.ok) {
          showRecordStatus(`Saved → ${data.file}`, 'ok');
        } else {
          showRecordStatus((data && data.error) || `Failed (HTTP ${res.status})`, 'error');
        }
      } catch {
        showRecordStatus(
          'Could not reach the dev server — Save Recording only works while running `npm run dev` (not when this file is opened directly).',
          'error'
        );
      } finally {
        elRecordBtn.disabled = false;
        elRecordBtn.textContent = 'Save Recording';
      }
    });

    panel.querySelectorAll('.st-presets button').forEach((b) => {
      b.addEventListener('click', () => {
        state.w = +b.dataset.w;
        state.h = +b.dataset.h;
        syncInputs();
        apply();
      });
    });

    // Collapse / expand
    panel.querySelector('.st-head').addEventListener('click', () => {
      panel.classList.toggle('collapsed');
      chev.textContent = panel.classList.contains('collapsed') ? '+' : '–';
    });

    // Press H to hide everything (clean recording), again to show
    window.addEventListener('keydown', (e) => {
      if (e.key === 'h' || e.key === 'H') {
        panel.style.display = panel.style.display === 'none' ? '' : 'none';
      }
    });

    // --- Recorder hook -------------------------------------------------------
    // The offline renderer (record/lib/render.mjs) resizes the viewport to the
    // real capture frame AFTER this file has already laid the stage out, so it
    // needs a way to re-apply the composed look against that final frame size.
    // Relying on the localStorage seed alone isn't enough: if the seed ever
    // misses, the stage silently falls back to DEFAULTS and the recording comes
    // out grey, unbezelled and at the wrong size, with the device shoved out of
    // frame. See "Stage geometry during capture" in record/README.md.
    window.__stage = {
      get state() {
        return Object.assign({}, state);
      },
      set(patch) {
        Object.assign(state, patch || {});
        syncInputs();
        apply();
        return this.state;
      },
      apply,
    };

    syncInputs();
    apply();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
