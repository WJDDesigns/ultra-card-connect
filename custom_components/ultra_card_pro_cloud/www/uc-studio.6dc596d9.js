/*! For license information please see uc-studio.6dc596d9.js.LICENSE.txt */
export const __webpack_esm_ids__=[4841];export const __webpack_esm_modules__={7258(t,e,i){i.r(e),i.d(e,{UcStudio:()=>Fe});var o=i(2618),s=i(4791),r=i(382),n=i(935);const a=o.AH`
  :host {
    display: block;
    height: 100%;
    min-height: 0;
    color: var(--primary-text-color);
    --st-rgb: var(--rgb-primary-color, 3, 169, 244);
    --st-surface: var(--ha-card-background, var(--card-background-color, #fff));
    --st-surface-2: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
    --st-border: var(--divider-color, rgba(0, 0, 0, 0.1));
    --st-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
    --st-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
    --st-focus: 0 0 0 3px rgba(var(--st-rgb), 0.35);
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, inherit));
  }

  * {
    box-sizing: border-box;
  }

  button {
    font: inherit;
    color: inherit;
  }

  :where(button, input, textarea, [tabindex]):focus-visible {
    outline: none;
    box-shadow: var(--st-focus);
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* ───────────── Home (dashboard gallery) ───────────── */

  .home {
    animation: st-rise 0.35s var(--st-ease) both;
  }

  .home-head {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 20px;
  }

  .home-head h2 {
    margin: 0 0 4px;
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .home-head p {
    margin: 0;
    color: var(--secondary-text-color);
    font-size: 14px;
    max-width: 62ch;
    line-height: 1.5;
  }

  .gallery {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
  }

  .dash {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    text-align: left;
    padding: 0;
    border: 1px solid var(--st-border);
    border-radius: 16px;
    background: var(--st-surface);
    cursor: pointer;
    overflow: hidden;
    transition:
      transform 0.25s var(--st-ease),
      box-shadow 0.25s var(--st-ease),
      border-color 0.2s ease;
    animation: st-rise 0.4s var(--st-ease) both;
    animation-delay: calc(var(--i, 0) * 40ms);
  }

  .dash:hover {
    transform: translateY(-3px);
    border-color: rgba(var(--st-rgb), 0.5);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.12);
  }

  .dash:active {
    transform: translateY(-1px) scale(0.99);
  }

  .dash-art {
    height: 116px;
    display: flex;
    align-items: center;
    justify-content: center;
    background:
      radial-gradient(120% 120% at 0% 0%, rgba(var(--st-rgb), 0.22), transparent 60%),
      radial-gradient(120% 120% at 100% 100%, rgba(var(--st-rgb), 0.12), transparent 60%),
      var(--st-surface-2);
    color: var(--primary-color);
  }

  .dash-art ha-icon {
    --mdc-icon-size: 44px;
    transition: transform 0.35s var(--st-spring);
  }

  .dash:hover .dash-art ha-icon {
    transform: scale(1.12);
  }

  .dash-body {
    padding: 14px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .dash-title {
    font-size: 16px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .chips {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
    min-height: 22px;
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    background: var(--st-surface-2);
    color: var(--secondary-text-color);
  }

  .chip ha-icon {
    --mdc-icon-size: 12px;
  }

  .chip.accent {
    background: rgba(var(--st-rgb), 0.14);
    color: var(--primary-color);
  }

  .chip.warn {
    background: rgba(255, 152, 0, 0.16);
    color: var(--warning-color, #ff9800);
  }

  .dash-wrap {
    position: relative;
    display: grid;
  }

  .dash-more {
    position: absolute;
    z-index: 2;
    top: 8px;
    left: 8px;
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border: 0;
    border-radius: 50%;
    background: var(--st-surface);
    color: var(--secondary-text-color);
    cursor: pointer;
    opacity: 0.85;
  }

  .dash-more:hover,
  .dash-more:focus-visible {
    opacity: 1;
    color: var(--primary-color);
  }

  :host([touch]) .dash-more {
    width: 44px;
    height: 44px;
  }

  .dash-new {
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 160px;
    border-style: dashed;
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 14px;
    font-weight: 600;
  }

  .dash-new ha-icon {
    --mdc-icon-size: 32px;
    color: var(--primary-color);
  }

  .home-dialog .review-scrim,
  .home-dialog .review {
    position: fixed;
  }

  .dash-form {
    padding: 4px 20px 8px;
  }

  .dash-danger {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--st-border);
    font-size: 13px;
    color: var(--secondary-text-color);
  }

  .dash-danger p {
    margin: 0 0 8px;
  }

  .btn.danger {
    background: var(--error-color, #db4437);
    border-color: var(--error-color, #db4437);
    color: #fff;
  }

  .p-note.warn {
    color: var(--error-color, #db4437);
    font-size: 13px;
    margin-top: 8px;
  }

  .msg-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
  }

  .canvas-msg .link {
    color: var(--secondary-text-color);
    font-size: 13px;
  }

  .canvas-msg .msg-actions ha-icon {
    --mdc-icon-size: 18px;
    opacity: 1;
    color: inherit;
  }

  .dash-open {
    position: absolute;
    top: 10px;
    right: 10px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    border-radius: 999px;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    font-size: 12px;
    font-weight: 600;
    opacity: 0;
    transform: translateY(-4px);
    transition:
      opacity 0.2s ease,
      transform 0.25s var(--st-ease);
  }

  .dash:hover .dash-open,
  .dash:focus-visible .dash-open {
    opacity: 1;
    transform: none;
  }

  .skeleton {
    height: 196px;
    border-radius: 16px;
    background: linear-gradient(
      100deg,
      var(--st-surface-2) 30%,
      rgba(var(--st-rgb), 0.08) 50%,
      var(--st-surface-2) 70%
    );
    background-size: 200% 100%;
    animation: st-shimmer 1.2s linear infinite;
  }

  /* ───────────── Workspace frame ───────────── */

  .ws {
    position: relative;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    height: 100%;
    min-height: 0;
    background: var(--primary-background-color);
    animation: st-fade 0.3s ease both;
  }

  .top {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    background: var(--st-surface);
    border-bottom: 1px solid var(--st-border);
    min-width: 0;
    z-index: 5;
  }

  .top-title {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    flex: 0 0 auto;
    max-width: 30%;
    font-weight: 600;
    font-size: 15px;
  }

  .top-title span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 22ch;
  }

  .top-title ha-icon {
    --mdc-icon-size: 20px;
    color: var(--primary-color);
    flex-shrink: 0;
  }

  .pages {
    display: flex;
    align-items: center;
    gap: 2px;
    min-width: 0;
    flex: 1 1 0;
    overflow-x: auto;
    scrollbar-width: none;
    padding: 0 4px;
  }

  .pages.more-left {
    mask-image: linear-gradient(to right, transparent, #000 28px);
  }

  .pages.more-right {
    mask-image: linear-gradient(to left, transparent, #000 28px);
  }

  .pages.more-left.more-right {
    mask-image: linear-gradient(
      to right,
      transparent,
      #000 28px,
      #000 calc(100% - 28px),
      transparent
    );
  }

  .pages::-webkit-scrollbar {
    display: none;
  }

  .page-tab {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
    padding: 8px 12px;
    border: none;
    border-radius: 10px;
    background: none;
    color: var(--secondary-text-color);
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition:
      color 0.15s ease,
      background 0.15s ease;
  }

  .page-tab ha-icon {
    --mdc-icon-size: 16px;
  }

  .page-tab:hover {
    background: var(--st-surface-2);
    color: var(--primary-text-color);
  }

  .page-tab.active {
    color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.12);
    font-weight: 600;
  }

  .top-tools {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }

  .sep {
    width: 1px;
    height: 22px;
    background: var(--st-border);
    margin: 0 4px;
    flex-shrink: 0;
  }

  .ib {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    padding: 0;
    border: none;
    border-radius: 10px;
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    transition:
      background 0.15s ease,
      color 0.15s ease,
      transform 0.15s var(--st-ease);
  }

  .ib ha-icon {
    --mdc-icon-size: 20px;
  }

  .ib:hover:not(:disabled) {
    background: var(--st-surface-2);
    color: var(--primary-text-color);
  }

  .ib:active:not(:disabled) {
    transform: scale(0.92);
  }

  .ib:disabled {
    opacity: 0.35;
    cursor: default;
  }

  .ib.on {
    background: rgba(var(--st-rgb), 0.14);
    color: var(--primary-color);
  }

  .ib.danger:hover:not(:disabled) {
    background: rgba(244, 67, 54, 0.12);
    color: var(--error-color, #f44336);
  }

  .seg {
    display: inline-flex;
    padding: 3px;
    border-radius: 12px;
    background: var(--st-surface-2);
    flex-shrink: 0;
  }

  .seg button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 30px;
    padding: 0 10px;
    border: none;
    border-radius: 9px;
    background: none;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition:
      background 0.2s ease,
      color 0.2s ease,
      box-shadow 0.2s ease;
  }

  .seg button ha-icon {
    --mdc-icon-size: 18px;
  }

  .seg button.on {
    background: var(--st-surface);
    color: var(--primary-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
  }

  .draft {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    background: var(--st-surface-2);
    color: var(--secondary-text-color);
    white-space: nowrap;
    flex-shrink: 0;
    transition:
      background 0.25s ease,
      color 0.25s ease;
  }

  .draft i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--success-color, #43a047);
    transition: background 0.25s ease;
  }

  .draft.dirty {
    background: rgba(255, 152, 0, 0.14);
    color: var(--warning-color, #ff9800);
  }

  .draft.dirty i {
    background: var(--warning-color, #ff9800);
    animation: st-pulse 1.6s ease-in-out infinite;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    height: 36px;
    padding: 0 16px;
    border: 1px solid var(--st-border);
    border-radius: 10px;
    background: var(--st-surface);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    flex-shrink: 0;
    transition:
      background 0.2s ease,
      border-color 0.2s ease,
      transform 0.15s var(--st-ease),
      box-shadow 0.2s ease,
      opacity 0.2s ease;
  }

  .btn ha-icon {
    --mdc-icon-size: 18px;
  }

  .btn:hover:not(:disabled) {
    border-color: rgba(var(--st-rgb), 0.5);
  }

  .btn:active:not(:disabled) {
    transform: scale(0.97);
  }

  .btn:disabled {
    opacity: 0.45;
    cursor: default;
  }

  .btn.primary {
    background: var(--primary-color);
    border-color: transparent;
    color: var(--text-primary-color, #fff);
  }

  .btn.primary:hover:not(:disabled) {
    box-shadow: 0 4px 14px rgba(var(--st-rgb), 0.4);
  }

  .btn.small {
    height: 30px;
    padding: 0 10px;
    font-size: 12px;
  }

  .btn.block {
    width: 100%;
  }

  .spin {
    animation: st-spin 0.9s linear infinite;
  }

  /* ───────────── Body: rail, flyout, canvas, panel ───────────── */

  .body {
    position: relative;
    display: flex;
    min-height: 0;
    min-width: 0;
  }

  .rail {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    width: 72px;
    flex-shrink: 0;
    padding: 10px 0;
    background: var(--st-surface);
    border-right: 1px solid var(--st-border);
    z-index: 4;
  }

  .rail-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    width: 66px;
    height: 50px;
    padding: 0;
    border: none;
    border-radius: 12px;
    background: none;
    color: var(--secondary-text-color);
    font-size: 11px;
    letter-spacing: -0.01em;
    font-weight: 600;
    cursor: pointer;
    transition:
      background 0.15s ease,
      color 0.15s ease,
      transform 0.15s var(--st-ease);
  }

  .rail-btn ha-icon {
    --mdc-icon-size: 22px;
  }

  .rail-btn:hover {
    background: var(--st-surface-2);
    color: var(--primary-text-color);
  }

  .rail-btn:active {
    transform: scale(0.94);
  }

  .rail-btn.on {
    background: rgba(var(--st-rgb), 0.14);
    color: var(--primary-color);
  }

  .fly {
    width: 264px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    min-height: 0;
    background: var(--st-surface);
    border-right: 1px solid var(--st-border);
    overflow: hidden;
    transition:
      width 0.28s var(--st-ease),
      opacity 0.2s ease,
      transform 0.28s var(--st-ease);
    z-index: 3;
  }

  .fly.closed {
    width: 0;
    opacity: 0;
    border-right-color: transparent;
    pointer-events: none;
  }

  .fly-inner {
    width: 264px;
    display: flex;
    flex-direction: column;
    min-height: 0;
    flex: 1;
  }

  /* Layers tray: a recessed, tinted block with its own title bar, so it never
     reads as part of the settings below it. */
  .dock {
    position: relative;
    z-index: 1;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    min-height: 0;
    background:
      linear-gradient(rgba(var(--st-rgb), 0.07), rgba(var(--st-rgb), 0.07)),
      linear-gradient(rgba(0, 0, 0, 0.07), rgba(0, 0, 0, 0.07)), var(--st-surface);
    border-top: 2px solid var(--primary-color);
    border-bottom: 1px solid var(--st-border);
    box-shadow: 0 6px 14px -4px rgba(0, 0, 0, 0.32);
  }
  .dock.folded {
    box-shadow: 0 3px 8px -4px rgba(0, 0, 0, 0.28);
  }
  .dock-head {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 10px 0 12px;
    border: 0;
    background: rgba(var(--st-rgb), 0.06);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-align: left;
    cursor: pointer;
    transition: background 0.15s ease;
  }
  .dock:not(.folded) .dock-head {
    border-bottom: 1px solid var(--st-border);
  }
  .dock-head:hover {
    background: rgba(var(--st-rgb), 0.12);
  }
  .dock-head:focus-visible {
    outline: none;
    box-shadow: inset var(--st-focus);
  }
  .dock-head ha-icon {
    --mdc-icon-size: 18px;
  }
  .dock-head .dock-ic {
    color: var(--primary-color);
  }
  .dock-head .dock-caret {
    color: var(--secondary-text-color);
    transition: transform 0.2s var(--st-ease);
  }
  .dock.folded .dock-caret {
    transform: rotate(-90deg);
  }
  .dock-head .dock-name {
    flex: 1;
  }
  .dock-count {
    min-width: 20px;
    padding: 1px 7px;
    border-radius: 10px;
    background: rgba(var(--st-rgb), 0.18);
    color: var(--primary-text-color);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0;
    text-align: center;
  }
  .dock-body {
    max-height: var(--layers-h, 32vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-top: 6px;
  }
  .dock-body .fly-scroll {
    flex: none;
    overflow: visible;
    padding: 0 8px 6px;
  }
  .dock-body .fly-note {
    display: none;
  }
  .dock-size {
    height: 12px;
    cursor: row-resize;
    touch-action: none;
    position: relative;
  }
  .dock-size::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 4px;
    width: 44px;
    height: 4px;
    margin-left: -22px;
    border-radius: 2px;
    background: var(--primary-color);
    opacity: 0.55;
    transition:
      opacity 0.15s ease,
      width 0.15s ease,
      margin-left 0.15s ease;
  }
  .dock-size:hover::after,
  .dock-size:active::after {
    opacity: 1;
    width: 64px;
    margin-left: -32px;
  }

  .fly-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 12px 8px 8px 16px;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--secondary-text-color);
  }

  .fly-scroll {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 0 8px 16px;
  }

  .sec-label {
    padding: 12px 8px 4px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
    opacity: 0.8;
  }

  .layer {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 40px;
    padding: 6px 8px;
    padding-left: calc(8px + var(--depth, 0) * 16px);
    border: none;
    border-radius: 10px;
    background: none;
    text-align: left;
    cursor: pointer;
    transition: background 0.12s ease;
  }

  .layer ha-icon {
    --mdc-icon-size: 18px;
    color: var(--secondary-text-color);
    flex-shrink: 0;
  }

  .layer .l-text {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .layer .l-name {
    font-size: 13px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .layer .l-type {
    font-size: 11px;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .layer:hover,
  .layer.hover {
    background: var(--st-surface-2);
  }

  .layer.sel {
    background: rgba(var(--st-rgb), 0.14);
  }

  .layer.sel ha-icon,
  .layer.sel .l-name {
    color: var(--primary-color);
  }

  .empty {
    padding: 24px 16px;
    text-align: center;
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.5;
  }

  .empty ha-icon {
    --mdc-icon-size: 36px;
    display: block;
    margin: 0 auto 8px;
    opacity: 0.5;
  }

  .search {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 4px 8px 8px;
    padding: 0 10px;
    height: 38px;
    border: 1px solid var(--st-border);
    border-radius: 10px;
    background: var(--st-surface-2);
  }

  .search ha-icon {
    --mdc-icon-size: 18px;
    color: var(--secondary-text-color);
  }

  .search input {
    flex: 1;
    min-width: 0;
    border: none;
    background: none;
    outline: none;
    box-shadow: none;
    font: inherit;
    font-size: 13px;
    color: var(--primary-text-color);
  }

  .add-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    padding: 0 0 8px;
  }

  .add-tile {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 76px;
    padding: 10px 6px;
    border: 1px solid var(--st-border);
    border-radius: 12px;
    background: var(--st-surface);
    font-size: 12px;
    font-weight: 600;
    text-align: center;
    cursor: pointer;
    transition:
      border-color 0.15s ease,
      transform 0.2s var(--st-ease),
      background 0.15s ease;
  }

  .add-tile ha-icon {
    --mdc-icon-size: 24px;
    color: var(--primary-color);
  }

  .add-tile:hover {
    border-color: rgba(var(--st-rgb), 0.6);
    background: rgba(var(--st-rgb), 0.06);
    transform: translateY(-2px);
  }

  .add-tile:active {
    transform: scale(0.96);
  }

  .add-tile {
    user-select: none;
    -webkit-user-select: none;
    cursor: grab;
  }

  .add-filter {
    display: flex;
    gap: 4px;
    margin: 0 0 10px;
    padding: 3px;
    border-radius: 10px;
    background: rgba(127, 127, 127, 0.12);
  }

  .add-filter button {
    flex: 1;
    padding: 6px 0;
    border: 0;
    border-radius: 8px;
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition:
      background 0.15s,
      color 0.15s;
  }

  .add-filter button.on {
    background: var(--st-surface);
    color: var(--primary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }

  .rail-gap {
    flex: 1 1 auto;
  }

  .pref {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 4px;
    cursor: pointer;
  }

  .pref > ha-icon {
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
    flex: 0 0 auto;
  }

  .pref-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1 1 auto;
    min-width: 0;
    font-size: 13px;
  }

  .pref-text small {
    color: var(--secondary-text-color);
    font-size: 11.5px;
    line-height: 1.35;
  }

  .add-title {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 10px 2px 8px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }

  .add-title ha-icon {
    --mdc-icon-size: 16px;
  }

  .add-title .add-count {
    margin-left: auto;
    font-weight: 600;
    opacity: 0.7;
  }

  .add-tile.free,
  .add-tile.pro {
    position: relative;
    padding-top: 22px;
    text-align: center;
    touch-action: none;
  }

  .add-tag {
    position: absolute;
    top: 6px;
    right: 6px;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 1px 6px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
    background: rgba(127, 127, 127, 0.16);
  }

  .add-tag.pro {
    color: #fff;
    background: linear-gradient(135deg, #7c4dff, #e040fb);
  }

  .add-tag ha-icon,
  .add-tile .add-tag ha-icon {
    --mdc-icon-size: 10px;
    color: inherit;
  }

  .add-tile.wide {
    grid-column: 1 / -1;
    flex-direction: row;
    min-height: 56px;
    background: rgba(var(--st-rgb), 0.1);
    border-color: rgba(var(--st-rgb), 0.35);
  }

  .hist {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 8px;
    border-bottom: 1px solid var(--st-border);
    font-size: 13px;
  }

  .hist small {
    display: block;
    color: var(--secondary-text-color);
    font-size: 11px;
  }

  /* Canvas */

  .canvas {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    min-height: 0;
    overflow: auto;
    background:
      radial-gradient(rgba(127, 127, 127, 0.16) 1px, transparent 1px) 0 0 / 18px 18px,
      var(--secondary-background-color, #f3f3f3);
    -webkit-overflow-scrolling: touch;
  }

  .canvas.full {
    background: var(--lovelace-background, var(--primary-background-color));
  }

  .frame-wrap {
    position: relative;
    min-height: 100%;
    margin: 0 auto;
    width: 100%;
    max-width: var(--frame-w, 100%);
    transition:
      max-width 0.4s var(--st-ease),
      margin 0.4s var(--st-ease),
      border-radius 0.4s var(--st-ease),
      box-shadow 0.4s var(--st-ease);
    background: var(--lovelace-background, var(--primary-background-color));
  }

  .canvas:not(.full) .frame-wrap {
    margin: 20px auto;
    min-height: calc(100% - 40px);
    border-radius: 22px;
    overflow: hidden;
    box-shadow:
      0 0 0 1px var(--st-border),
      0 18px 50px rgba(0, 0, 0, 0.18);
  }

  .canvas {
    display: flex;
    flex-direction: column;
  }

  .canvas-inner {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
  }

  .canvas-inner > .frame-wrap {
    flex: 1 0 auto;
  }

  .layer.fs {
    cursor: pointer;
    gap: 4px;
    padding-left: 2px;
    border-top: 2px solid transparent;
  }

  .layer.fs.drop {
    border-top-color: var(--primary-color);
  }
  .layer.fs {
    padding-left: calc(2px + var(--depth, 0) * 12px);
  }
  .layer.fs.drop-in {
    background: rgba(var(--st-rgb), 0.14);
    box-shadow: inset 0 0 0 2px var(--primary-color);
  }
  .layer.fs.group .l-name {
    font-weight: 600;
  }
  .mod-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 12px 14px 16px;
  }
  .mod-intro {
    font-size: 13px;
    color: var(--secondary-text-color);
    margin-bottom: 4px;
  }
  .mod-place {
    margin-top: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .mod-row {
    display: flex;
    align-items: center;
    gap: 4px;
    margin-left: calc(var(--depth, 0) * 14px);
  }
  .mod-open {
    flex: 1;
    min-width: 0;
    min-height: 48px;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
    border: 1px solid var(--st-border);
    border-radius: 12px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 14px;
    text-align: left;
    cursor: pointer;
    transition:
      background 0.15s ease,
      border-color 0.15s ease;
  }
  .mod-open:hover,
  .mod-open:focus-visible {
    background: var(--st-hover, rgba(127, 127, 127, 0.12));
    border-color: var(--primary-color);
    outline: none;
  }
  .mod-open ha-icon {
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
    flex-shrink: 0;
  }
  .mod-name {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .mod-add {
    min-height: 48px;
    margin-top: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 1px dashed var(--st-border);
    border-radius: 12px;
    background: transparent;
    color: var(--primary-color);
    font: inherit;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
  }
  .mod-add:hover,
  .mod-add:focus-visible {
    border-color: var(--primary-color);
    background: var(--st-hover, rgba(127, 127, 127, 0.12));
    outline: none;
  }
  .add-target {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 12px 8px;
    padding: 8px 10px;
    border-radius: 10px;
    background: var(--st-surface-2);
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  .add-target span {
    flex: 1;
    min-width: 0;
  }
  .add-target b {
    color: var(--primary-text-color);
    font-weight: 600;
  }
  .mod-builder {
    margin-top: 10px;
    align-self: flex-start;
  }
  .mod-back {
    margin: 10px 14px 0;
  }

  /* Tall enough for the row's buttons, so the row does not grow when they appear. */
  .layer.fs.child {
    min-height: 40px;
    padding-top: 0;
    padding-bottom: 0;
  }
  /* Deep rows keep their room for the name: the row's buttons come on hover or when picked. */
  .layer.fs.child .ib.small:not(.caret) {
    display: none;
  }
  .layer.fs.child:hover .ib.small:not(.caret),
  .layer.fs.child.sel .ib.small:not(.caret) {
    display: inline-flex;
  }
  .layer.fs .kind-ic {
    --mdc-icon-size: 18px;
    opacity: 0.8;
    flex: none;
  }
  .layer.fs .caret {
    opacity: 0.8;
    flex: none;
  }
  .l-rename {
    width: 100%;
    box-sizing: border-box;
    font: inherit;
    font-weight: 600;
    color: var(--primary-text-color);
    background: var(--card-background-color, #fff);
    border: 1px solid var(--primary-color);
    border-radius: 6px;
    padding: 2px 6px;
    outline: none;
  }
  .layer-empty {
    padding: 6px 8px 8px calc(30px + var(--depth, 0) * 12px);
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .p-bar[hidden] {
    display: none;
  }
  .many-acts {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(92px, 1fr));
    gap: 8px;
    margin-bottom: 12px;
  }
  .many-act {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 6px;
    border: 1px solid var(--st-border);
    border-radius: 12px;
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
    transition:
      background 0.12s ease,
      border-color 0.12s ease;
  }
  .many-act:hover:not([disabled]) {
    border-color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.06);
  }
  .many-act[disabled] {
    opacity: 0.5;
    cursor: default;
  }
  .many-act.danger {
    color: var(--error-color, #db4437);
  }
  .many-name {
    display: block;
    margin-bottom: 12px;
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .many-name input {
    display: block;
    width: 100%;
    box-sizing: border-box;
    margin-top: 4px;
    padding: 9px 10px;
    font: inherit;
    font-size: 14px;
    color: var(--primary-text-color);
    background: var(--st-surface-2);
    border: 1px solid var(--st-border);
    border-radius: 10px;
    outline: none;
  }
  .many-name input:focus {
    border-color: var(--primary-color);
  }
  .layer.fs .grip-ic,
  .layer.fs .kind-ic {
    touch-action: none;
  }
  .many-look {
    margin: 14px 0 4px;
    padding: 12px;
    border: 1px solid var(--st-border);
    border-radius: 14px;
  }
  .many-look-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .many-look-head .link {
    border: 0;
    background: none;
    padding: 2px 4px;
    font: inherit;
    font-size: 12px;
    text-transform: none;
    letter-spacing: 0;
    color: var(--primary-color);
    cursor: pointer;
  }
  .many-look .hint {
    margin-top: 8px;
  }
  .layer-slot {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 8px 4px calc(10px + var(--depth, 0) * 12px);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
    border-radius: 8px;
  }
  .layer-slot ha-icon {
    --mdc-icon-size: 14px;
  }
  .layer-slot .slot-count {
    margin-left: auto;
    font-weight: 500;
    opacity: 0.7;
  }
  .layer-slot.drop-in,
  .layer-empty.drop-in {
    background: rgba(var(--st-rgb), 0.14);
    box-shadow: inset 0 0 0 2px var(--primary-color);
    border-radius: 8px;
  }
  .p-note.deep {
    margin: 10px 12px 0;
  }
  .layers-group {
    margin: 0 0 8px;
    width: 100%;
    justify-content: center;
  }

  .layer.fs.faded .l-text {
    opacity: 0.5;
  }

  .layer.fs .grip-ic {
    cursor: grab;
    opacity: 0.5;
  }

  .layer.fs .l-text {
    flex: 1;
    min-width: 0;
  }

  .ib.small {
    width: 28px;
    height: 28px;
    --mdc-icon-size: 16px;
    opacity: 0.55;
  }

  .layer.fs:hover .ib.small,
  .ib.small.on {
    opacity: 1;
  }

  .ib.small.on ha-icon {
    color: var(--primary-color);
  }

  .fly-note {
    padding: 2px 10px 10px;
    font-size: 12px;
    line-height: 1.4;
    color: var(--secondary-text-color);
  }

  .frame-bg {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
  }

  #frame {
    position: relative;
    z-index: 1;
    min-height: 240px;
  }

  .menu-scrim {
    position: absolute;
    inset: 0;
    z-index: 40;
  }

  .menu {
    position: absolute;
    z-index: 41;
    width: 228px;
    max-height: calc(100% - 16px);
    overflow-y: auto;
    box-sizing: border-box;
    padding: 6px;
    border-radius: 14px;
    background: var(--st-surface);
    border: 1px solid var(--st-border);
    box-shadow: 0 16px 44px rgba(0, 0, 0, 0.28);
    transform-origin: top left;
    animation: st-pop 0.14s var(--st-ease) both;
  }

  .menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 34px;
    padding: 6px 10px;
    border: 0;
    border-radius: 9px;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 13px;
    text-align: left;
    cursor: pointer;
  }

  .menu-item span {
    flex: 1;
  }

  .menu-item ha-icon {
    --mdc-icon-size: 17px;
    color: var(--secondary-text-color);
  }

  .menu-item kbd {
    font: inherit;
    font-size: 11px;
    color: var(--secondary-text-color);
  }

  .menu-item:hover:not(:disabled),
  .menu-item:focus-visible {
    background: rgba(var(--st-rgb), 0.12);
    outline: none;
  }

  .menu-item:disabled {
    opacity: 0.4;
    cursor: default;
  }

  .menu-item.danger,
  .menu-item.danger ha-icon {
    color: var(--error-color, #db4437);
  }

  .menu-sep {
    height: 1px;
    margin: 5px 8px;
    background: var(--st-border);
  }

  @keyframes st-pop {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
  }

  .btn.wide {
    width: 100%;
    justify-content: center;
    margin-top: 10px;
  }

  .dash-path {
    margin: 2px 0 6px;
    font-size: 12px;
    color: var(--secondary-text-color);
    font-family: var(--code-font-family, ui-monospace, monospace);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .menu-title {
    padding: 6px 12px 4px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  #frame.select {
    user-select: none;
    -webkit-user-select: none;
  }

  .drop-bar {
    position: absolute;
    z-index: 6;
    border-radius: 4px;
    background: var(--primary-color);
    box-shadow: 0 0 0 3px rgba(var(--st-rgb), 0.25);
    pointer-events: none;
    animation: st-pop 0.12s ease;
  }

  .ghost {
    position: absolute;
    z-index: 40;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 240px;
    padding: 6px 10px;
    border-radius: 10px;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transform: translate(12px, 12px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    pointer-events: none;
    --mdc-icon-size: 14px;
  }

  .layer.drop-before {
    box-shadow: inset 0 2px 0 var(--primary-color);
  }

  .layer.drop-after {
    box-shadow: inset 0 -2px 0 var(--primary-color);
  }

  .sec-label {
    cursor: context-menu;
  }

  .bg-kinds {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(78px, 1fr));
    gap: 6px;
    margin-bottom: 10px;
  }

  .bg-kind {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    min-height: 56px;
    padding: 8px 4px;
    border: 1px solid var(--st-border);
    border-radius: 12px;
    background: var(--st-surface);
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition:
      border-color 0.15s ease,
      color 0.15s ease,
      background 0.15s ease;
    --mdc-icon-size: 20px;
  }

  .bg-kind:hover {
    color: var(--primary-text-color);
    background: var(--st-surface-2);
  }

  .bg-kind.on {
    border-color: var(--primary-color);
    color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.1);
    font-weight: 600;
  }

  .arrange {
    border-bottom: 1px solid var(--st-border);
    flex-shrink: 0;
  }

  .ar-head {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 44px;
    padding: 6px 14px;
    border: none;
    background: none;
    color: var(--primary-text-color);
    font-size: 13px;
    font-weight: 600;
    text-align: left;
    cursor: pointer;
    --mdc-icon-size: 18px;
  }

  .ar-head > ha-icon:first-child {
    color: var(--primary-color);
  }

  .ar-title {
    flex: 1;
    min-width: 0;
  }

  .ar-sum {
    font-size: 12px;
    font-weight: 500;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }

  .ar-caret {
    color: var(--secondary-text-color);
    transition: transform 0.18s ease;
  }

  .arrange.open .ar-caret {
    transform: rotate(180deg);
  }

  .ar-body {
    padding: 2px 14px 10px;
    animation: st-pop 0.14s ease;
  }

  .ar-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 6px;
    margin-bottom: 8px;
  }

  .ar-num {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
    font-size: 11px;
    color: var(--secondary-text-color);
  }

  .ar-num input {
    width: 100%;
    min-width: 0;
    height: 34px;
    padding: 0 6px;
    box-sizing: border-box;
    border: 1px solid var(--st-border);
    border-radius: 8px;
    background: var(--st-surface-2);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 13px;
  }

  .ar-num input:focus {
    outline: none;
    border-color: var(--primary-color);
  }

  .ar-num input:disabled {
    opacity: 0.5;
  }

  .ar-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 2px;
    min-height: 36px;
  }

  .ar-row.muted .ar-btn {
    opacity: 0.6;
  }

  .ar-label {
    flex: 1 1 96px;
    min-width: 96px;
    font-size: 12px;
    color: var(--secondary-text-color);
  }

  .ar-btn {
    width: 34px;
    height: 34px;
    --mdc-icon-size: 18px;
  }

  .ar-btn.on {
    background: rgba(var(--st-rgb), 0.14);
  }

  .ar-btn.on ha-icon {
    color: var(--primary-color);
  }

  @media (pointer: coarse) {
    .ar-btn {
      width: 44px;
      height: 44px;
    }
    .ar-num input {
      height: 44px;
    }
  }

  .hint {
    margin-top: 8px;
    font-size: 12px;
    line-height: 1.45;
    color: var(--secondary-text-color);
  }

  @media (pointer: coarse) {
    .menu-item {
      min-height: 44px;
    }
  }

  #frame.select * {
    cursor: default;
  }

  #frame > * {
    display: block;
    min-height: 240px;
    animation: st-fade 0.25s ease both;
  }

  .ring {
    position: absolute;
    pointer-events: none;
    border-radius: 14px;
    z-index: 2;
    transition:
      top 0.2s var(--st-ease),
      left 0.2s var(--st-ease),
      width 0.2s var(--st-ease),
      height 0.2s var(--st-ease),
      opacity 0.15s ease;
  }

  .ring.hover {
    border: 1.5px dashed rgba(var(--st-rgb), 0.75);
    background: rgba(var(--st-rgb), 0.05);
  }

  /* Rows and columns: blue is a row, amber is a column, everywhere they show. */
  :host {
    --st-row: var(--primary-color);
    --st-col: #d98a12;
  }
  .ring.part {
    border-radius: 10px;
    z-index: 3;
  }
  .ring.part.row {
    border: 2px solid var(--st-row);
    background: rgba(var(--st-rgb), 0.08);
  }
  .ring.part.col {
    border: 2px solid var(--st-col);
    background: rgba(217, 138, 18, 0.1);
  }
  .ring.part.hover {
    border-style: dashed;
    border-width: 1.5px;
    background: none;
  }
  .ring.part .ring-tag {
    position: absolute;
    top: -10px;
    left: 8px;
    padding: 1px 7px;
    border-radius: 6px;
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
    color: #fff;
    background: var(--st-row);
    white-space: nowrap;
  }
  .ring.part.col .ring-tag {
    background: var(--st-col);
  }
  .ring.part.hover .ring-tag {
    opacity: 0.85;
  }

  .cmap {
    padding: 10px 12px 12px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
    user-select: none;
    -webkit-user-select: none;
  }
  .cm-intro {
    font-size: 12px;
    line-height: 1.4;
    color: var(--secondary-text-color);
    margin: 0 2px 2px;
  }
  .cm-row {
    border: 1.5px solid rgba(var(--st-rgb), 0.38);
    background: rgba(var(--st-rgb), 0.06);
    border-radius: 12px;
    padding: 6px;
    cursor: pointer;
    transition:
      border-color 0.15s ease,
      box-shadow 0.15s ease,
      background 0.15s ease;
  }
  .cm-row:hover {
    border-color: rgba(var(--st-rgb), 0.7);
  }
  .cm-row.sel {
    border-color: var(--st-row);
    box-shadow: 0 0 0 3px rgba(var(--st-rgb), 0.2);
    background: rgba(var(--st-rgb), 0.1);
  }
  .cm-rh {
    display: flex;
    align-items: center;
    gap: 6px;
    margin: 0 2px 6px;
    min-height: 26px;
  }
  .cm-tag,
  .cm-ctag,
  .layer-part .pt {
    font-style: normal;
    font-size: 10px;
    font-weight: 700;
    line-height: 16px;
    padding: 1px 7px;
    border-radius: 6px;
    color: #fff;
    background: var(--st-row);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 60%;
  }
  .cm-ctag,
  .layer-part .pt.col {
    background: var(--st-col);
  }
  .cm-ctag {
    align-self: flex-start;
    max-width: 100%;
  }
  .cm-sub,
  .layer-part .pt-sub {
    font-size: 11px;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  .cm-rh {
    cursor: grab;
    touch-action: none;
  }
  .cm-grip {
    --mdc-icon-size: 16px;
    opacity: 0.55;
    flex: none;
    margin: 0 -4px 0 -2px;
  }
  .cm-ch {
    display: flex;
    align-items: center;
    gap: 4px;
    min-height: 28px;
    margin: -5px -5px 2px;
    padding: 2px 6px 2px 4px;
    border-radius: 7px 7px 0 0;
    background: rgba(217, 138, 18, 0.2);
    color: var(--primary-text-color);
    font-size: 11px;
    font-weight: 700;
    cursor: grab;
    touch-action: none;
    transition: background 0.15s ease;
  }
  .cm-ch span {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .cm-ch .cm-grip {
    margin: 0;
    color: var(--st-col);
    opacity: 1;
  }
  .cm-ch .cm-open {
    --mdc-icon-size: 14px;
    opacity: 0.5;
    flex: none;
  }
  .cm-col:hover .cm-ch,
  .cm-ch:hover {
    background: rgba(217, 138, 18, 0.34);
  }
  .cm-col.sel .cm-ch {
    background: var(--st-col);
    color: #fff;
  }
  .cm-col.sel .cm-ch .cm-grip,
  .cm-col.sel .cm-ch .cm-open {
    color: #fff;
    opacity: 1;
  }
  .cm-col.ins-before {
    box-shadow: -5px 0 0 -1px var(--st-col);
  }
  .cm-col.ins-after {
    box-shadow: 5px 0 0 -1px var(--st-col);
  }
  .cm-row.ins-before {
    box-shadow: 0 -5px 0 -1px var(--st-row);
  }
  .cm-row.ins-after {
    box-shadow: 0 5px 0 -1px var(--st-row);
  }
  .cm-ghost.part {
    transform: translate(-85%, -60%) rotate(-2deg);
    color: #fff;
    border-color: transparent;
    background: var(--st-row);
  }
  .cm-ghost.part.col {
    background: var(--st-col);
  }
  .cm-ghost.part ha-icon {
    color: #fff;
  }
  :host([touch]) .cm-ch {
    min-height: 40px;
  }
  .cm-mini {
    margin-left: auto;
    width: 28px;
    height: 26px;
    border: 0;
    border-radius: 8px;
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 17px;
  }
  .cm-mini:hover:not([disabled]) {
    background: rgba(var(--st-rgb), 0.16);
    color: var(--primary-color);
  }
  .cm-mini[disabled] {
    opacity: 0.35;
    cursor: default;
  }
  .cm-cols {
    display: flex;
    gap: 6px;
    align-items: stretch;
  }
  .cm-col {
    min-width: 0;
    border: 1.5px dashed rgba(217, 138, 18, 0.55);
    background: rgba(217, 138, 18, 0.07);
    border-radius: 9px;
    padding: 5px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    cursor: pointer;
    transition:
      border-color 0.15s ease,
      box-shadow 0.15s ease;
  }
  .cm-col:hover {
    border-color: var(--st-col);
  }
  .cm-col.sel {
    border-style: solid;
    border-color: var(--st-col);
    box-shadow: 0 0 0 3px rgba(217, 138, 18, 0.22);
  }
  .cm-col.drop {
    border-style: solid;
    border-color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.1);
  }
  .cm-chip {
    display: flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    min-height: 30px;
    padding: 4px 7px;
    border: 1px solid var(--st-border);
    border-radius: 8px;
    background: var(--st-surface);
    color: var(--primary-text-color);
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    text-align: left;
    cursor: grab;
    touch-action: none;
    --mdc-icon-size: 15px;
    transition:
      border-color 0.15s ease,
      transform 0.15s var(--st-ease),
      opacity 0.15s ease;
  }
  .cm-chip ha-icon {
    color: var(--primary-color);
    flex: none;
  }
  .cm-chip span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .cm-chip:hover {
    border-color: var(--primary-color);
  }
  .cm-chip.lifted {
    opacity: 0.35;
  }
  .cmap.dragging,
  .cmap.dragging .cm-chip,
  .cmap.dragging .cm-col,
  .cmap.dragging .cm-row {
    cursor: grabbing;
  }
  .cm-line {
    height: 3px;
    border-radius: 2px;
    background: var(--primary-color);
    margin: -1px 0;
  }
  .cm-plus {
    border: 1px dashed var(--st-border);
    border-radius: 8px;
    background: none;
    color: var(--secondary-text-color);
    min-height: 24px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 15px;
  }
  .cm-plus:hover,
  .cm-addrow:hover {
    border-color: var(--primary-color);
    color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.08);
  }
  .cm-addrow {
    border: 1.5px dashed var(--st-border);
    border-radius: 12px;
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    min-height: 36px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    --mdc-icon-size: 16px;
  }
  .cm-lays {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 2px;
  }
  .cm-lab {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .cm-lay-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .cm-lay {
    flex: 1 1 54px;
    max-width: 90px;
    height: 30px;
    padding: 4px;
    display: flex;
    gap: 3px;
    border: 1.5px solid var(--st-border);
    border-radius: 8px;
    background: none;
    cursor: pointer;
  }
  .cm-lay i {
    background: var(--secondary-text-color);
    opacity: 0.45;
    border-radius: 3px;
  }
  .cm-lay:hover {
    border-color: var(--primary-color);
  }
  .cm-lay.on {
    border-color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.12);
  }
  .cm-lay.on i {
    background: var(--primary-color);
    opacity: 1;
  }
  .cm-ghost {
    position: fixed;
    z-index: 100;
    pointer-events: none;
    transform: translate(-30%, -60%) rotate(-3deg);
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 5px 9px;
    border-radius: 8px;
    border: 1px solid var(--primary-color);
    background: var(--st-surface);
    color: var(--primary-text-color);
    font-size: 12px;
    font-weight: 600;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
    --mdc-icon-size: 15px;
    white-space: nowrap;
  }
  .cm-ghost ha-icon {
    color: var(--primary-color);
  }
  :host([touch]) .cm-chip {
    min-height: 40px;
  }
  :host([touch]) .cm-plus {
    min-height: 36px;
  }
  :host([touch]) .cm-mini {
    width: 40px;
    height: 36px;
  }
  :host([touch]) .cm-addrow,
  :host([touch]) .cm-lay {
    min-height: 44px;
  }

  .layer-part {
    display: flex;
    align-items: center;
    gap: 7px;
    min-height: 30px;
    padding: 2px 8px 2px calc(10px + var(--depth, 0) * 12px);
    border-radius: 8px;
    cursor: pointer;
  }
  .layer-part:hover {
    background: rgba(var(--st-rgb), 0.08);
  }
  .layer-part.sel {
    background: rgba(var(--st-rgb), 0.16);
  }
  .layer-part.drop-in {
    background: rgba(var(--st-rgb), 0.14);
    box-shadow: inset 0 0 0 2px var(--primary-color);
  }
  :host([touch]) .layer-part {
    min-height: 40px;
  }

  .ring.drop-in {
    border: 2px solid var(--primary-color);
    background: rgba(var(--st-rgb), 0.12);
    box-shadow: 0 0 0 4px rgba(var(--st-rgb), 0.18);
    z-index: 4;
    animation: st-pop 0.2s var(--st-spring) both;
  }

  .ring.drop-in .ring-label ha-icon {
    --mdc-icon-size: 14px;
  }

  .ring.sel {
    border: 2px solid var(--primary-color);
    box-shadow:
      0 0 0 4px rgba(var(--st-rgb), 0.18),
      0 8px 24px rgba(var(--st-rgb), 0.18);
    animation: st-pop 0.28s var(--st-spring) both;
  }

  .ring-label {
    position: absolute;
    left: -2px;
    top: -26px;
    max-width: 100%;
    height: 24px;
    padding: 0 8px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 8px 8px 0 0;
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .ring-label.below {
    top: auto;
    bottom: -26px;
    border-radius: 0 0 8px 8px;
  }

  .ring-label.inside {
    top: 0;
    left: 0;
    border-radius: 12px 0 8px 0;
  }

  /* Sits on the ring's top edge, so it covers as little as possible of the card above. */
  .ring-tools {
    position: absolute;
    right: 8px;
    top: -21px;
    display: flex;
    gap: 2px;
    padding: 3px;
    border-radius: 12px;
    background: var(--st-surface);
    box-shadow:
      0 0 0 1px var(--st-border),
      0 6px 18px rgba(0, 0, 0, 0.2);
    pointer-events: auto;
    animation: st-rise 0.22s var(--st-ease) both;
  }

  .ring-tools.below {
    top: auto;
    bottom: -21px;
  }
  :host([touch]) .ring-tools {
    top: -27px;
  }
  :host([touch]) .ring-tools.below {
    top: auto;
    bottom: -27px;
  }

  .ring-tools .ib {
    width: 32px;
    height: 32px;
  }

  .ring-tools .ib ha-icon {
    --mdc-icon-size: 18px;
  }

  .canvas-msg {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-height: 320px;
    padding: 32px;
    text-align: center;
    color: var(--secondary-text-color);
    line-height: 1.5;
  }

  .canvas-msg ha-icon {
    --mdc-icon-size: 44px;
    color: var(--primary-color);
    opacity: 0.8;
  }

  .canvas-msg h3 {
    margin: 0;
    color: var(--primary-text-color);
    font-size: 18px;
  }

  .canvas-msg p {
    margin: 0;
    max-width: 52ch;
    font-size: 14px;
  }

  .banner {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 8px 14px;
    font-size: 13px;
    background: rgba(255, 152, 0, 0.14);
    border-bottom: 1px solid rgba(255, 152, 0, 0.3);
    animation: st-rise 0.25s var(--st-ease) both;
  }

  .banner ha-icon {
    --mdc-icon-size: 18px;
    color: var(--warning-color, #ff9800);
  }

  .banner span {
    flex: 1 1 200px;
  }

  /* FreeSpace canvas tools: a row above the page, never over the cards */

  .fs-bar {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    min-height: 44px;
    box-sizing: border-box;
    border-bottom: 1px solid var(--divider-color);
    background: var(--card-background-color, var(--primary-background-color));
    overflow-x: auto;
    scrollbar-width: none;
    flex: 0 0 auto;
  }
  .fs-bar::-webkit-scrollbar {
    display: none;
  }
  .ft {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 36px;
    height: 36px;
    padding: 0 8px;
    border: 0;
    border-radius: 10px;
    background: transparent;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 13px;
    cursor: pointer;
    white-space: nowrap;
    flex: 0 0 auto;
    transition: background 0.15s var(--st-ease);
  }
  .ft ha-icon {
    --mdc-icon-size: 20px;
  }
  .ft:hover:not([disabled]) {
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
  }
  .ft.on {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.14);
    color: var(--primary-color);
  }
  .ft[disabled] {
    opacity: 0.38;
    cursor: default;
  }
  .ft.zoom {
    min-width: 56px;
    font-variant-numeric: tabular-nums;
  }
  .ft-sep {
    width: 1px;
    height: 22px;
    margin: 0 4px;
    background: var(--divider-color);
    flex: 0 0 auto;
  }
  .ft-seg {
    display: inline-flex;
    gap: 2px;
    padding: 2px;
    border-radius: 12px;
    background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
  }
  .ft-grow {
    flex: 1 1 auto;
  }
  .ft-hint {
    font-size: 12px;
    color: var(--secondary-text-color);
    white-space: nowrap;
  }
  :host([layout='narrow']) .fs-bar .ft {
    min-width: 44px;
    height: 44px;
  }

  /* Right panel */

  .panel {
    position: relative;
    width: var(--panel-w, 440px);
    max-width: 70%;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    min-height: 0;
    background: var(--st-surface);
    border-left: 1px solid var(--st-border);
    transition:
      width 0.28s var(--st-ease),
      opacity 0.2s ease,
      transform 0.3s var(--st-ease);
    z-index: 3;
  }

  .panel.closed {
    width: 0;
    opacity: 0;
    border-left-color: transparent;
    pointer-events: none;
    overflow: hidden;
  }

  .panel.dragging {
    transition: none;
  }

  .grip {
    position: absolute;
    left: -5px;
    top: 0;
    bottom: 0;
    width: 10px;
    cursor: col-resize;
    z-index: 6;
    touch-action: none;
  }

  .grip::after {
    content: '';
    position: absolute;
    left: 4px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--primary-color);
    opacity: 0;
    transition: opacity 0.15s ease;
  }

  .grip:hover::after,
  .panel.dragging .grip::after {
    opacity: 1;
  }

  .p-head {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 12px 10px 16px;
    border-bottom: 1px solid var(--st-border);
    min-width: 0;
  }

  /* The settings title bar: the primary colour with contrasting text, so the panel for
     the thing you picked reads as its own area under Layers. */
  .p-head {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    border-bottom: 0;
    padding: 10px 10px 10px 14px;
  }
  .p-head .p-icon {
    background: rgba(255, 255, 255, 0.2);
    color: inherit;
  }
  .p-head ha-icon,
  .p-head .crumbs,
  .p-head .crumbs button:hover,
  .p-head .ib {
    color: inherit;
  }
  .p-head .crumbs {
    opacity: 0.86;
  }
  .p-head .ib:hover {
    background: rgba(255, 255, 255, 0.2);
  }
  .p-head .ib:focus-visible {
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.55);
  }

  .p-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    border-radius: 10px;
    background: rgba(var(--st-rgb), 0.14);
    color: var(--primary-color);
  }

  .p-icon ha-icon {
    --mdc-icon-size: 20px;
  }

  .p-titles {
    flex: 1;
    min-width: 0;
  }

  .p-name {
    font-size: 15px;
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .crumbs {
    display: flex;
    align-items: center;
    gap: 2px;
    min-width: 0;
    font-size: 12px;
    color: var(--secondary-text-color);
    overflow-x: auto;
    scrollbar-width: none;
    white-space: nowrap;
  }

  .crumbs::-webkit-scrollbar {
    display: none;
  }

  .crumbs button {
    flex: none;
    padding: 0 2px;
    border: none;
    border-radius: 4px;
    background: none;
    color: inherit;
    font-size: 12px;
    cursor: pointer;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 14ch;
  }

  .crumbs button:hover {
    color: var(--primary-color);
    text-decoration: underline;
  }

  .crumbs ha-icon {
    --mdc-icon-size: 14px;
    flex-shrink: 0;
  }

  .p-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 6px 8px;
    padding: 8px 12px 8px 16px;
    border-bottom: 1px solid var(--st-border);
  }

  /* Settings tabs: a sunken track with the active tab as a solid pill. */
  .p-tabs {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: stretch;
    gap: 2px;
    margin: 8px 6px 6px;
    padding: 4px;
    border-radius: 14px;
    background: var(--st-surface-2);
    box-shadow: inset 0 0 0 1px var(--st-border);
    overflow-x: auto;
    scrollbar-width: none;
    flex-shrink: 0;
  }

  .p-tabs::-webkit-scrollbar {
    display: none;
  }

  .p-tabs button {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    flex: 1 1 0;
    min-width: 44px;
    padding: 7px 2px;
    border: 0;
    border-radius: 10px;
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
    transition:
      color 0.18s ease,
      background 0.18s ease,
      box-shadow 0.18s ease,
      transform 0.15s var(--st-ease);
  }

  .p-tabs button ha-icon {
    --mdc-icon-size: 20px;
  }

  .p-tabs button:hover {
    background: rgba(var(--st-rgb), 0.1);
    color: var(--primary-text-color);
  }

  .p-tabs button:active {
    transform: scale(0.96);
  }

  .p-tabs button:focus-visible {
    outline: none;
    box-shadow: var(--st-focus);
  }

  .p-tabs button.on,
  .p-tabs button.on:hover {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    box-shadow: 0 2px 6px rgba(var(--st-rgb), 0.45);
  }

  .p-tabs button.icon-only {
    flex: 0 0 34px;
    min-width: 34px;
    justify-content: center;
  }

  .p-bar.slim {
    padding: 4px 8px 4px 12px;
    min-height: 40px;
  }

  .p-hint {
    min-width: 0;
  }

  .p-hint .link,
  .keys-link,
  .mod-builder,
  .mod-back {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 6px;
    border: 0;
    border-radius: 8px;
    background: none;
    color: var(--secondary-text-color);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
  }

  .keys-link {
    margin: 10px 0 0;
    font-size: 13px;
  }

  @media (pointer: coarse) {
    .keys-link,
    .add-filter button {
      min-height: 44px;
    }
  }

  .p-hint .link:hover,
  .keys-link:hover {
    color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.06);
  }

  .p-hint .link ha-icon {
    --mdc-icon-size: 16px;
  }

  .p-body[hidden] {
    display: none;
  }

  .p-actions {
    display: flex;
    gap: 2px;
  }

  .p-body {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 12px 16px 24px;
    animation: st-fade 0.22s ease both;
  }

  .p-body.flush {
    padding: 0;
  }

  #editor-host {
    display: block;
    min-height: 40px;
  }

  #editor-host[hidden] {
    display: none;
  }

  .p-note {
    display: flex;
    gap: 10px;
    padding: 12px;
    margin-bottom: 12px;
    border-radius: 12px;
    background: var(--st-surface-2);
    font-size: 13px;
    line-height: 1.45;
    color: var(--secondary-text-color);
  }

  .p-note ha-icon {
    --mdc-icon-size: 18px;
    flex-shrink: 0;
    color: var(--primary-color);
  }

  .group-title {
    margin: 18px 0 8px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }

  .group-title:first-child {
    margin-top: 0;
  }

  .row-btns {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }

  .code {
    display: block;
    width: 100%;
    min-height: 320px;
    height: 100%;
    padding: 12px;
    border: 1px solid var(--st-border);
    border-radius: 12px;
    background: var(--code-editor-background-color, var(--st-surface-2));
    color: var(--primary-text-color);
    font-family: var(
      --ha-font-family-code,
      ui-monospace,
      SFMono-Regular,
      Menlo,
      Consolas,
      monospace
    );
    font-size: 13px;
    line-height: 1.5;
    tab-size: 2;
    resize: vertical;
    white-space: pre;
    overflow: auto;
  }

  .code-box {
    min-height: 320px;
    border: 1px solid var(--st-border);
    border-radius: 12px;
    overflow: hidden;
    background: var(--code-editor-background-color, var(--st-surface-2));
  }

  .code-box ha-code-editor {
    display: block;
    --code-mirror-max-height: none;
    font-size: 13px;
  }

  .code-box.bad,
  .code.bad {
    border-color: var(--error-color, #f44336);
  }

  .code-err {
    margin-top: 8px;
    font-size: 12px;
    color: var(--error-color, #f44336);
    white-space: pre-wrap;
  }

  /* Toast */

  .toast {
    position: absolute;
    left: 50%;
    bottom: 24px;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 12px;
    max-width: min(92%, 520px);
    padding: 10px 14px;
    border-radius: 12px;
    background: var(--primary-text-color);
    color: var(--primary-background-color);
    font-size: 13px;
    font-weight: 500;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    z-index: 30;
    animation: st-toast 0.32s var(--st-spring) both;
  }

  .toast button {
    border: none;
    background: none;
    color: var(--primary-color);
    font-weight: 700;
    cursor: pointer;
    padding: 4px 6px;
    border-radius: 6px;
  }

  .toast ha-icon {
    --mdc-icon-size: 18px;
  }

  .scrim {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 8;
    animation: st-fade 0.2s ease both;
  }

  /* "What changed" before publishing */
  .review-scrim {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 30;
    animation: st-fade 0.2s ease both;
  }

  .review {
    position: absolute;
    z-index: 31;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: min(460px, calc(100% - 24px));
    max-height: min(560px, calc(100% - 24px));
    display: flex;
    flex-direction: column;
    background: var(--st-surface, var(--card-background-color));
    color: var(--primary-text-color);
    border: 1px solid var(--st-border);
    border-radius: 16px;
    box-shadow: 0 18px 48px rgba(0, 0, 0, 0.28);
    animation: st-fade 0.18s ease both;
  }

  .size-pane .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin: 2px 0 10px;
  }

  .size-pane .chips button {
    min-width: 44px;
    min-height: 36px;
    padding: 6px 12px;
    border: 1px solid var(--st-border);
    border-radius: 18px;
    background: none;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 13px;
    cursor: pointer;
  }

  .size-pane .chips button.on {
    border-color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.12);
    color: var(--primary-color);
    font-weight: 600;
  }

  .size-rows {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0 0 10px;
    font-size: 13px;
  }

  .size-rows input {
    flex: 1;
    accent-color: var(--primary-color);
  }

  .review .size-pane {
    padding: 0 8px 8px;
  }

  .page-kinds {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(84px, 1fr));
    gap: 6px;
    margin: 4px 0 6px;
  }

  .page-kinds button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 4px 8px;
    min-height: 60px;
    border: 1px solid var(--st-border);
    border-radius: 10px;
    background: none;
    color: var(--primary-text-color);
    font: inherit;
    font-size: 12px;
    cursor: pointer;
  }

  .page-kinds button:hover:not(:disabled) {
    border-color: var(--primary-color);
  }

  .page-kinds button.on {
    border-color: var(--primary-color);
    background: rgba(var(--st-rgb), 0.1);
    color: var(--primary-color);
    font-weight: 600;
  }

  .page-kinds button:disabled {
    opacity: 0.5;
    cursor: default;
  }

  .key-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 7px 8px;
    font-size: 13.5px;
    border-bottom: 1px solid var(--st-border);
  }

  .key-row kbd {
    font:
      12px/1.4 ui-monospace,
      SFMono-Regular,
      Menlo,
      monospace;
    padding: 2px 7px;
    border-radius: 6px;
    border: 1px solid var(--st-border);
    background: var(--secondary-background-color);
    white-space: nowrap;
  }

  .review-head {
    padding: 18px 20px 10px;
  }

  .review-title {
    font-size: 17px;
    font-weight: 600;
  }

  .review-sub,
  .review-where {
    font-size: 12.5px;
    color: var(--secondary-text-color);
    margin-top: 2px;
  }

  .review-list {
    overflow: auto;
    padding: 0 12px;
    flex: 1 1 auto;
    min-height: 0;
  }

  .review-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px;
    border-radius: 10px;
    font-size: 14px;
  }

  .review-row + .review-row {
    border-top: 1px solid var(--st-border);
  }

  .review-row > ha-icon {
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
    flex: none;
  }

  .review-row.added > ha-icon {
    color: var(--success-color, #43a047);
  }

  .review-row.removed > ha-icon {
    color: var(--error-color, #f44336);
  }

  .review-text {
    flex: 1;
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .review-row .btn {
    flex: none;
    min-height: 36px;
  }

  .review-foot {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 16px 16px;
  }

  @media (pointer: coarse) {
    .review-row .btn,
    .review-foot .btn {
      min-height: 44px;
    }
  }

  .bottom {
    display: none;
  }

  .brk {
    display: none;
  }

  .sheet-handle {
    display: none;
  }

  :host([layout='mid']) .panel {
    width: min(var(--panel-w, 400px), 52%);
  }

  :host([layout='mid']) .top-title span {
    max-width: 12ch;
  }

  /* ───────────── Phone: bottom bar and sheets ───────────── */

  :host([layout='narrow']) .ws {
    grid-template-rows: auto minmax(0, 1fr) auto;
  }

  :host([layout='narrow']) .top {
    flex-wrap: wrap;
    padding: 6px 8px;
    gap: 4px;
  }

  :host([layout='narrow']) .top-title {
    flex: 1 1 0;
    max-width: none;
    order: 1;
  }

  :host([layout='narrow']) .top-tools {
    display: contents;
  }

  :host([layout='narrow']) .top-tools > * {
    order: 6;
  }

  :host([layout='narrow']) .top-tools > .draft {
    order: 2;
    padding: 6px;
  }

  :host([layout='narrow']) .top-tools > .btn {
    order: 3;
  }

  :host([layout='narrow']) .brk {
    display: block;
    order: 4;
    flex-basis: 100%;
    height: 0;
  }

  :host([layout='narrow']) .body {
    overflow: hidden;
  }

  :host([layout='narrow']) .top-title span {
    max-width: none;
  }

  :host([layout='narrow']) .pages {
    order: 5;
    flex: 1 1 0;
    padding: 0;
  }

  .mid-only {
    display: none;
  }
  :host([layout='mid']) .full-only,
  :host([layout='narrow']) .full-only,
  :host([layout='narrow']) .top-add {
    display: none;
  }

  /* ───────────── Top bar: Add, and the tools that used to sit in a left rail ───────────── */

  .top-add {
    height: 34px;
    padding: 0 14px 0 10px;
    border-color: transparent;
    background: rgba(var(--st-rgb), 0.14);
    color: var(--primary-color);
    font-weight: 700;
  }
  .top-add ha-icon {
    --mdc-icon-size: 20px;
  }
  .top-add:hover {
    background: rgba(var(--st-rgb), 0.22);
  }
  .top-add.on {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
  }
  /* The two bars. The top bar says where you are and whether it is saved; the strip
     under it holds the tools, on a tinted surface so the two read as separate areas. */
  .head {
    position: relative;
    z-index: 10;
    min-width: 0;
  }
  .tools {
    display: flex;
    align-items: center;
    gap: 6px;
    min-height: 48px;
    padding: 5px 12px;
    box-sizing: border-box;
    background:
      linear-gradient(rgba(var(--st-rgb), 0.06), rgba(var(--st-rgb), 0.06)),
      linear-gradient(rgba(0, 0, 0, 0.05), rgba(0, 0, 0, 0.05)), var(--st-surface);
    border-bottom: 1px solid var(--st-border);
    box-shadow: 0 4px 10px -6px rgba(0, 0, 0, 0.25);
    overflow-x: auto;
    scrollbar-width: none;
  }
  .tools::-webkit-scrollbar {
    display: none;
  }
  .tools .top-add,
  .tools .top-add.on {
    background: var(--primary-color);
    color: var(--text-primary-color, #fff);
    margin-right: 4px;
  }
  .tools .top-add:hover {
    filter: brightness(1.08);
  }
  .tools .top-add.on {
    box-shadow: 0 0 0 3px rgba(var(--st-rgb), 0.3);
  }
  /* A group of tools: one raised capsule. */
  .tg {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 2px;
    border-radius: 12px;
    background: var(--st-surface);
    box-shadow:
      0 1px 2px rgba(0, 0, 0, 0.14),
      inset 0 0 0 1px var(--st-border);
    flex: 0 0 auto;
  }
  .tg.bare {
    padding: 0;
  }
  .tg .seg {
    background: none;
  }
  .tg .seg button.on {
    background: rgba(var(--st-rgb), 0.16);
    box-shadow: none;
  }
  .tg .ft,
  .tg .ib {
    width: auto;
    min-width: 34px;
    height: 32px;
    border-radius: 9px;
  }
  .tg .ft-seg {
    background: var(--st-surface-2);
  }
  .tg .ft-sep {
    height: 18px;
    margin: 0 2px;
  }
  .tl {
    margin: 0 0 0 8px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
    white-space: nowrap;
    flex: 0 0 auto;
  }
  :host([layout='mid']) .tl,
  :host([layout='mid']) .tg .ft span {
    display: none;
  }
  :host([layout='mid']) .tools {
    gap: 5px;
    padding: 5px 8px;
  }
  :host([layout='mid']) .top-add {
    width: 36px;
    padding: 0;
  }
  :host([layout='mid']) .top-add span {
    display: none;
  }
  :host([touch]) .tg .ft,
  :host([touch]) .tg .ib,
  :host([touch]) .tg .seg button {
    min-width: 44px;
    height: 44px;
  }

  /* Away from phones the flyout (Add, History, Settings) drops down from the top bar
     and floats over the canvas, so the canvas keeps its full width. */
  :host(:not([layout='narrow'])) .fly {
    position: absolute;
    top: 8px;
    left: 8px;
    width: 320px;
    max-width: calc(100% - 16px);
    max-height: calc(100% - 16px);
    border: 1px solid var(--st-border);
    border-radius: 16px;
    box-shadow: 0 18px 48px rgba(0, 0, 0, 0.28);
    transform-origin: top left;
    z-index: 9;
    transition:
      opacity 0.16s ease,
      transform 0.2s var(--st-ease);
  }
  :host(:not([layout='narrow'])) .fly.at-end {
    left: auto;
    right: 8px;
    transform-origin: top right;
  }
  :host(:not([layout='narrow'])) .fly.closed {
    width: 320px;
    opacity: 0;
    transform: translateY(-8px) scale(0.98);
    border-color: var(--st-border);
    pointer-events: none;
  }
  :host(:not([layout='narrow'])) .fly.drag-away {
    opacity: 0;
    pointer-events: none;
  }
  :host(:not([layout='narrow'])) .fly-inner {
    width: 100%;
  }
  :host([layout='mid']) .mid-only {
    display: inline-flex;
  }
  :host([layout='mid']) .top-tools .seg,
  :host([layout='mid']) .top-tools .sep.wide-only {
    display: none;
  }
  :host([layout='narrow']) .wide-only {
    display: none;
  }

  :host([layout='narrow']) .rail {
    display: none;
  }

  :host([layout='narrow']) .ib,
  :host([layout='narrow']) .rail-btn,
  :host([layout='narrow']) .layer {
    min-width: 44px;
    min-height: 44px;
  }

  :host([layout='narrow']) .fly,
  :host([layout='narrow']) .panel {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    top: auto;
    width: 100%;
    max-width: none;
    height: var(--sheet-h, min(72%, 640px));
    max-height: 100%;
    border: none;
    border-radius: 20px 20px 0 0;
    box-shadow: 0 -12px 40px rgba(0, 0, 0, 0.28);
    z-index: 10;
    transform: none;
    opacity: 1;
  }

  :host([layout='narrow']) .panel {
    height: var(--sheet-h, min(64%, 620px));
  }

  :host([layout='narrow']) .sheet-drag {
    transition: none !important;
    user-select: none;
  }

  :host([layout='narrow']) .fly.closed,
  :host([layout='narrow']) .panel.closed {
    width: 100%;
    opacity: 1;
    transform: translateY(105%);
  }

  :host([layout='narrow']) .fly-inner {
    width: 100%;
  }

  :host([layout='narrow']) .grip {
    display: none;
  }

  :host([layout='narrow']) .sheet-handle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 24px;
    flex-shrink: 0;
    cursor: grab;
    touch-action: none;
  }

  :host([layout='narrow']) .sheet-handle::before {
    content: '';
    width: 40px;
    height: 5px;
    border-radius: 3px;
    background: var(--secondary-text-color);
    opacity: 0.45;
  }

  :host([layout='narrow']) .sheet-drag .sheet-handle::before {
    opacity: 0.8;
  }

  :host([layout='narrow']) .bottom {
    display: flex;
    justify-content: space-around;
    padding: 4px 8px calc(4px + env(safe-area-inset-bottom, 0px));
    background: var(--st-surface);
    border-top: 1px solid var(--st-border);
    z-index: 4;
  }

  :host([layout='narrow']) .bottom .rail-btn {
    width: 68px;
    height: 48px;
  }

  :host([layout='narrow']) .canvas:not(.full) .frame-wrap {
    margin: 0 auto;
    min-height: 100%;
    border-radius: 0;
    box-shadow: none;
  }

  :host([layout='narrow']) .add-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  /* On phones the sheets come up from the bottom: messages show at the top. */
  :host([layout='narrow']) .toast {
    bottom: auto;
    top: 118px;
  }

  :host([layout='narrow']) .gallery {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px;
  }

  :host([layout='narrow']) .dash-art {
    height: 84px;
  }

  /* ───────────── Motion ───────────── */

  @keyframes st-rise {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @keyframes st-fade {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes st-pop {
    from {
      opacity: 0;
      transform: scale(1.04);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @keyframes st-toast {
    from {
      opacity: 0;
      transform: translate(-50%, 16px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  }

  @keyframes st-pulse {
    0%,
    100% {
      box-shadow: 0 0 0 0 rgba(255, 152, 0, 0.5);
    }
    50% {
      box-shadow: 0 0 0 5px rgba(255, 152, 0, 0);
    }
  }

  @keyframes st-shimmer {
    to {
      background-position: -200% 0;
    }
  }

  @keyframes st-spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* Touch screens: every control at least 44px for a finger (Apple and Google
     guidance). The host gets [touch] when the device has a touch screen. */
  :host([touch]) .page-tab,
  :host([touch]) .seg button,
  :host([touch]) .ib,
  :host([touch]) .ib.small,
  :host([touch]) .btn,
  :host([touch]) .btn.small,
  :host([touch]) .p-tabs button,
  :host([touch]) .ring-tools .ib,
  :host([touch]) .menu-item,
  :host([touch]) .ar-btn,
  :host([touch]) .review-row .btn {
    min-height: 44px;
  }
  :host([touch]) .ib,
  :host([touch]) .ib.small,
  :host([touch]) .ring-tools .ib,
  :host([touch]) .seg button,
  :host([touch]) .ar-btn {
    min-width: 44px;
  }
  :host([touch]) .layer,
  :host([touch]) .layer.fs.child {
    min-height: 44px;
  }
  :host([touch]) .chips > *,
  :host([touch]) .chip-btn {
    min-height: 36px;
  }
  :host([touch]) .ft {
    min-width: 44px;
    height: 44px;
  }
  :host([touch]) .crumbs button,
  :host([touch]) .link {
    min-height: 44px;
  }
  :host([touch]) .p-tabs button.icon-only {
    min-width: 44px;
  }
  .many-colours {
    display: grid;
    gap: 12px;
    margin-top: 12px;
  }
`;var l=i(378);const d=[{id:"layout",label:"Layout",icon:"mdi:view-dashboard-outline",order:1},{id:"content",label:"Content",icon:"mdi:text-box-outline",order:2},{id:"data",label:"Data",icon:"mdi:chart-box-outline",order:3},{id:"interactive",label:"Controls",icon:"mdi:gesture-tap",order:4},{id:"input",label:"Inputs",icon:"mdi:form-textbox",order:5},{id:"media",label:"Media",icon:"mdi:image-multiple-outline",order:6}],c=[{type:"text",title:"Text",description:"Display custom text content",author:"WJD Designs",version:"1.0.0",icon:"mdi:format-text",category:"content",tags:["text","content","typography","template"]},{type:"separator",title:"Separator",description:"Visual dividers and spacing",author:"WJD Designs",version:"1.0.0",icon:"mdi:minus",category:"content",tags:["separator","divider","spacing","layout"]},{type:"image",title:"Images",description:"Display images and photos",author:"WJD Designs",version:"1.0.0",icon:"mdi:image",category:"media",tags:["image","picture","media","photo"]},{type:"info",title:"Info Items",description:"Show entity information values",author:"WJD Designs",version:"1.0.0",icon:"mdi:information",category:"data",tags:["info","entity","data","sensors"]},{type:"bar",title:"Bars",description:"Progress bars for values",author:"WJD Designs",version:"1.0.0",icon:"mdi:chart-bar",category:"data",tags:["bar","progress","chart","value","sensor"]},{type:"gauge",title:"Gauge",description:"Display sensor values as customizable gauges with various styles and pointer options",author:"WJD Designs",version:"1.0.0",icon:"mdi:gauge",category:"data",tags:["gauge","sensor","value","indicator","speedometer","meter"]},{type:"icon",title:"Icons",description:"Interactive icon buttons",author:"WJD Designs",version:"1.0.0",icon:"mdi:circle",category:"interactive",tags:["icon","button","interactive","control"]},{type:"button",title:"Button",description:"Interactive buttons with actions",author:"WJD Designs",version:"1.0.0",icon:"mdi:gesture-tap-button",category:"interactive",tags:["button","action","click","interactive"]},{type:"spinbox",title:"Spinbox",description:"Number input with increment/decrement buttons",author:"WJD Designs",version:"1.0.0",icon:"mdi:numeric",category:"interactive",tags:["spinbox","number","increment","decrement","input","stepper"]},{type:"markdown",title:"Markdown",description:"Display rich markdown content",author:"WJD Designs",version:"1.0.0",icon:"mdi:language-markdown",category:"content",tags:["markdown","content","rich-text","formatting","template"]},{type:"horizontal",title:"Horizontal Layout",description:"Arrange modules in rows with flexible horizontal and vertical alignment and spacing",author:"WJD Designs",version:"1.0.0",icon:"mdi:view-column",category:"layout",tags:["layout","horizontal","vertical","alignment","container","flexbox"]},{type:"vertical",title:"Vertical Layout",description:"Arrange modules in columns with flexible alignment and spacing",author:"WJD Designs",version:"1.0.0",icon:"mdi:view-agenda",category:"layout",tags:["layout","vertical","alignment","container","flexbox"]},{type:"stack",title:"Stack Overlay",description:"Layer modules on top of each other with anchor-based absolute positioning",author:"WJD Designs",version:"1.0.0",icon:"mdi:layers",category:"layout",tags:["layout","stack","overlay","absolute","layer","z-index","anchor","hero"]},{type:"accordion",title:"Accordion",description:"Collapsible container with customizable header for organizing modules",author:"WJD Designs",version:"1.0.0",icon:"mdi:chevron-down",category:"layout",tags:["layout","accordion","collapsible","container","organization"]},{type:"popup",title:"Popup",description:"Modal popup container with customizable trigger and content",author:"WJD Designs",version:"1.0.0",icon:"mdi:window-maximize",category:"layout",tags:["layout","popup","modal","overlay","container"]},{type:"slider",title:"Carousel",description:"Create interactive slideshows with multiple pages of modules",author:"WJD Designs",version:"1.0.0",icon:"mdi:view-carousel",category:"layout",tags:["slider layout","layout","slider","carousel","slideshow","pages","swipe"]},{type:"slider_control",title:"Slider",description:"Interactive slider for controlling entity values",author:"WJD Designs",version:"1.0.0",icon:"mdi:tune-vertical",category:"interactive",tags:["slider control","slider","control","light","cover","fan","interactive","entity"]},{type:"pagebreak",title:"Page Break",description:"Separates slider content into pages",author:"WJD Designs",version:"1.0.0",icon:"mdi:format-page-break",category:"layout",tags:["slider","page","break","separator","divider"]},{type:"camera",title:"Camera",description:"Display live camera feeds with comprehensive control options",author:"WJD Designs",version:"1.0.0",icon:"mdi:camera",category:"content",tags:["camera","live","feed","security","surveillance"]},{type:"camera_grid",title:"Camera Grid",description:"NVR-style multi-camera grid with live tiles, logos, and flexible layouts",author:"WJD Designs",version:"1.0.0",icon:"mdi:view-grid-outline",category:"content",tags:["camera","grid","security","nvr","surveillance","multiview"]},{type:"graphs",title:"Graphs",description:"Display interactive charts and graphs with Home Assistant data",author:"WJD Designs",version:"1.0.0",icon:"mdi:chart-line",category:"data",tags:["charts","graphs","data","visualization","statistics","analytics"]},{type:"dropdown",title:"Dropdown",description:"Interactive dropdown selector with Home Assistant actions",author:"WJD Designs",version:"1.0.0",icon:"mdi:menu-down",category:"interactive",tags:["dropdown","select","menu","scene","service","interactive"]},{type:"light",title:"Light Control",description:"Advanced light control with color, brightness, and effects",author:"WJD Designs",version:"1.0.0",icon:"mdi:lightbulb",category:"interactive",tags:["light","color","brightness","control","smart"]},{type:"map",title:"Map",description:"Interactive map with custom markers and location tracking",author:"WJD Designs",version:"1.0.0",icon:"mdi:map",category:"content",tags:["map","location","tracking","markers","gps"]},{type:"animated_clock",title:"Animated Clock",description:"Beautiful flip clock with smooth animations",author:"WJD Designs",version:"1.0.0",icon:"mdi:clock-outline",category:"content",tags:["clock","time","pro","premium","animated","flip"]},{type:"animated_weather",title:"Animated Weather",description:"Current weather display with animated icons",author:"WJD Designs",version:"1.0.0",icon:"mdi:weather-partly-cloudy",category:"content",tags:["weather","current","pro","premium","animated"]},{type:"animated_forecast",title:"Animated Forecast",description:"Multi-day weather forecast with animated icons",author:"WJD Designs",version:"1.0.0",icon:"mdi:weather-cloudy",category:"content",tags:["weather","forecast","pro","premium","animated"]},{type:"external_card",title:"3rd Party Card",description:"Embed any 3rd party Home Assistant card",author:"Ultra Card",version:"1.0.0",icon:"mdi:card-bulleted",category:"content",tags:["external","integration","3rd-party"]},{type:"native_card",title:"Native HA Card",description:"Native Home Assistant card",author:"Home Assistant",version:"1.0.0",icon:"mdi:home-assistant",category:"content",tags:["native","home-assistant","card"]},{type:"video_bg",title:"Video Background",description:"Add dynamic, conditional video backgrounds to your dashboard view.",author:"WJD Designs",version:"1.0.0",icon:"mdi:video-box",category:"media",tags:["video","background","pro","youtube","vimeo","dynamic","conditional"]},{type:"climate",title:"Climate Control",description:"Interactive circular thermostat control for climate entities",author:"WJD Designs",version:"1.0.0",icon:"mdi:thermostat",category:"interactive",tags:["climate","thermostat","temperature","hvac","heating","cooling","pro"]},{type:"dynamic_weather",title:"Dynamic Weather",description:"Add animated weather effects (rain, snow, fog, sun beams) to your dashboard view.",author:"WJD Designs",version:"1.0.0",icon:"mdi:weather-partly-rainy",category:"media",tags:["weather","effects","pro","premium","animated","rain","snow","fog"]},{type:"background",title:"Background",description:"Add custom background images to your dashboard view",author:"WJD Designs",version:"1.0.0",icon:"mdi:image-outline",category:"media",tags:["background","image","view"]},{type:"status_summary",title:"Status Summary",description:"Display entity activity with timestamps and customizable color coding",author:"WJD Designs",version:"1.0.0",icon:"mdi:format-list-bulleted-square",category:"data",tags:["status","activity","monitor","summary","entities","tracking"]},{type:"toggle",title:"Toggle",description:"Interactive toggles and multi-state switchers with custom actions",author:"WJD Designs",version:"1.0.0",icon:"mdi:toggle-switch",category:"interactive",tags:["toggle","switch","button","state","control","interactive"]},{type:"tabs",title:"Tabs",description:"Tabbed container for organizing modules into switchable sections",author:"WJD Designs",version:"1.0.0",icon:"mdi:tab",category:"layout",tags:["layout","tabs","organization","container","sections"]},{type:"grid_layout",title:"Grid Layout",description:"True CSS-grid container with per-child column and row spans",author:"WJD Designs",version:"1.0.0",icon:"mdi:view-grid-plus",category:"layout",tags:["layout","grid","container","span","columns","responsive","masonry"]},{type:"flip_card",title:"Flip Card",description:"Two-sided container that flips between a front and back face",author:"WJD Designs",version:"1.0.0",icon:"mdi:rotate-3d-variant",category:"layout",tags:["layout","flip","card","container","3d","front","back","reveal"]},{type:"drawer",title:"Drawer",description:"Slide-in panel (side drawer or bottom sheet) opened by a trigger button",author:"WJD Designs",version:"1.0.0",icon:"mdi:page-layout-sidebar-left",category:"layout",tags:["layout","drawer","bottom-sheet","panel","slide","overlay","container"]},{type:"scroll_row",title:"Scroll Row",description:"Horizontally scrollable row with snap points and next-item peek",author:"WJD Designs",version:"1.0.0",icon:"mdi:gesture-swipe-horizontal",category:"layout",tags:["layout","scroll","row","snap","carousel","swipe","horizontal","container"]},{type:"state_switcher",title:"State Switcher",description:"Shows exactly one child at a time — the first whose logic conditions match",author:"WJD Designs",version:"1.0.0",icon:"mdi:swap-horizontal-bold",category:"layout",tags:["layout","switcher","conditional","state","container","transition"]},{type:"calendar",title:"Calendar",description:"Display calendar events with multiple view options",author:"WJD Designs",version:"1.0.0",icon:"mdi:calendar-month",category:"data",tags:["calendar","events","schedule","agenda","planner","pro"]},{type:"sports_score",title:"Sports Score",description:"Display live sports scores, upcoming games, and team info for your favorite teams",author:"WJD Designs",version:"1.0.0",icon:"mdi:scoreboard",category:"data",tags:["sports","scores","nfl","nba","mlb","nhl","soccer","football","pro"]},{type:"badge_of_honor",title:"Badge of Honor",description:"Animated Pro membership badge with rotating text and gradient effects",author:"WJD Designs",version:"1.0.0",icon:"mdi:certificate",category:"content",tags:["badge","pro","premium","certificate","animated"]},{type:"grid",title:"Entity Grid",description:"Display entities in a customizable grid layout with multiple styles",author:"WJD Designs",version:"1.0.0",icon:"mdi:view-grid",category:"data",tags:["grid","entities","dashboard","tiles","display"]},{type:"vacuum",title:"Vacuum Control",description:"Interactive vacuum cleaner control with map, stats, and animations",author:"WJD Designs",version:"1.0.0",icon:"mdi:robot-vacuum",category:"interactive",tags:["vacuum","cleaning","robot","pro"]},{type:"media_player",title:"Media Player",description:"Control media players with album art, progress bar, and playback controls",author:"WJD Designs",version:"1.0.0",icon:"mdi:music",category:"interactive",tags:["media","music","player","audio","video","spotify","chromecast","interactive"]},{type:"people",title:"People",description:"Display person information with customizable data items",author:"WJD Designs",version:"1.0.0",icon:"mdi:account",category:"data",tags:["people","person","presence","location","avatar","user"]},{type:"navigation",title:"Navigation",description:"Add a global navigation bar with routes, popups, and media player controls",author:"WJD Designs",version:"1.0.0",icon:"mdi:compass-outline",category:"layout",tags:["navigation","navbar","menu","routes","layout"]},{type:"timer",title:"Timer",description:"Countdown timer with optional action when time runs out",author:"WJD Designs",version:"1.0.0",icon:"mdi:timer-outline",category:"interactive",tags:["timer","countdown","kitchen","automation"]},{type:"cover",title:"Cover Control",description:"Control blinds, garage doors, and shutters",author:"WJD Designs",version:"1.0.0",icon:"mdi:blinds",category:"interactive",tags:["cover","blinds","garage","shutters"]},{type:"fan",title:"Fan Control",description:"Modern fan control with speed, presets, oscillation, and direction",author:"WJD Designs",version:"1.0.0",icon:"mdi:fan",category:"interactive",tags:["fan","speed","hvac","air","ventilation","interactive"]},{type:"lock",title:"Lock Control",description:"Modern lock control with lock, unlock, and open when supported",author:"WJD Designs",version:"1.0.0",icon:"mdi:lock",category:"interactive",tags:["lock","security","door","interactive"]},{type:"dynamic-list",title:"Dynamic List",description:"Generate a list of modules dynamically using a Jinja2 template",author:"WJD Designs",version:"1.0.0",icon:"mdi:code-braces",category:"data",tags:["dynamic","template","jinja2","list","loop","advanced"]},{type:"qr_code",title:"QR Code",description:"Generate QR codes from URL, text, template, or entity state",author:"WJD Designs",version:"1.0.0",icon:"mdi:qrcode",category:"content",tags:["qr","qrcode","pro","premium","barcode"]},{type:"energy_display",title:"Energy Display",description:"Visualize energy flow between grid, solar, battery, home and devices",author:"WJD Designs",version:"1.0.0",icon:"mdi:lightning-bolt",category:"data",tags:["pro","premium","energy","solar","grid","battery","power","flow","sankey"]},{type:"living_canvas",title:"Living Canvas",description:"Full-view WebGL background (like Dynamic Weather) with presets and optional entity drivers",author:"WJD Designs",version:"1.0.0",icon:"mdi:palette-swatch",category:"media",tags:["pro","premium","canvas","webgl","animated","art","ambient","three","background"]},{type:"text_input",title:"Text Input",description:"Text input field linked to input_text helpers",author:"WJD Designs",version:"1.0.0",icon:"mdi:form-textbox",category:"input",tags:["text","input","form","helper","interactive"]},{type:"datetime_input",title:"Date/Time Input",description:"Date and time picker linked to input_datetime helpers",author:"WJD Designs",version:"1.0.0",icon:"mdi:calendar-clock",category:"input",tags:["date","time","datetime","input","form","helper","interactive","calendar"]},{type:"number_input",title:"Number Input",description:"Number input field with stepper linked to input_number helpers",author:"WJD Designs",version:"1.0.0",icon:"mdi:numeric",category:"input",tags:["number","input","form","helper","interactive","stepper"]},{type:"slider_input",title:"Helper Slider",description:"Range slider linked to input_number helpers",author:"WJD Designs",version:"1.0.0",icon:"mdi:tune-variant",category:"input",tags:["slider input","slider","range","number","input","form","helper","interactive"]},{type:"select_input",title:"Select Input",description:"Dropdown or chip selector linked to input_select helpers",author:"WJD Designs",version:"1.0.0",icon:"mdi:form-dropdown",category:"input",tags:["select","dropdown","input","form","helper","interactive","options"]},{type:"boolean_input",title:"Boolean Input",description:"Toggle switch linked to input_boolean and switch entities",author:"WJD Designs",version:"1.0.0",icon:"mdi:toggle-switch-outline",category:"input",tags:["boolean","toggle","switch","input","form","helper","interactive"]},{type:"button_input",title:"Button Input",description:"Press button linked to input_button helpers",author:"WJD Designs",version:"1.0.0",icon:"mdi:gesture-tap-button",category:"input",tags:["button","press","input","form","helper","interactive","trigger"]},{type:"counter_input",title:"Counter Input",description:"Counter with increment, decrement, and reset linked to counter helpers",author:"WJD Designs",version:"1.0.0",icon:"mdi:counter",category:"input",tags:["counter","increment","decrement","input","form","helper","interactive"]},{type:"color_input",title:"Color Input",description:"Color picker linked to input_text or light entities",author:"WJD Designs",version:"1.0.0",icon:"mdi:palette",category:"input",tags:["color","picker","input","form","helper","interactive","rgb","hex"]},{type:"activity_feed",title:"Activity Feed",description:"Real-time home activity feed with timeline and social views",author:"WJD Designs",version:"1.0.0",icon:"mdi:timeline-text",category:"data",tags:["activity","feed","timeline","history","events","pro","premium"]},{type:"alert_center",title:"Alert Center",description:"Monitor and prioritize active Home Assistant alerts in one place",author:"WJD Designs",version:"1.0.0",icon:"mdi:alert-decagram-outline",category:"data",tags:["alerts","warnings","security","monitoring","safety","status"]},{type:"area_summary",title:"Area / Room Summary",description:"Smart room tile that auto-pulls lights, climate, motion, doors, media, humidity, and presence by Home Assistant area",author:"WJD Designs",version:"1.0.0",icon:"mdi:floor-plan",category:"data",tags:["area","room","summary","floor-plan","climate","presence","lights","dashboard"]},{type:"virtual_pet",title:"Virtual Pet",description:"A digital pet whose mood is driven by your smart home data",author:"WJD Designs",version:"1.0.0",icon:"mdi:paw",category:"interactive",tags:["pet","fun","tamagotchi","animated","interactive","pro","premium"]},{type:"alarm_panel",title:"Alarm Panel",description:"Arm, disarm, and monitor your security alarm with a PIN pad and status ring",author:"WJD Designs",version:"1.0.0",icon:"mdi:shield-home",category:"interactive",tags:["alarm","security","panel","keypad","pro","premium","arm","disarm"]},{type:"solar_analytics",title:"Solar Analytics",description:"Live solar power, grid balance, battery state, and daily energy totals in one glanceable widget",author:"WJD Designs",version:"1.0.0",icon:"mdi:solar-power-variant",category:"data",tags:["solar","energy","analytics","grid","battery","power","pro","premium"]},{type:"screensaver",title:"Screensaver",description:"Kiosk screensaver that activates after idle with clock, weather, and image slideshow",author:"WJD Designs",version:"1.0.0",icon:"mdi:television-play",category:"media",tags:["screensaver","kiosk","clock","slideshow","idle","pro","premium"]},{type:"time_machine",title:"Time Machine",description:"Rewind the entire card with a draggable history timeline and replay",author:"WJD Designs",version:"1.0.0",icon:"mdi:history",category:"data",tags:["time","history","scrubber","rewind","timeline","replay","pro","premium"]},{type:"lunar_phase",title:"Lunar Phase",description:"Animated lunar phase tracker with live moon data, month calendar, and horizon graph",author:"WJD Designs",version:"1.0.0",icon:"mdi:moon-waxing-crescent",category:"content",tags:["moon","lunar","phase","astronomy","calendar","animated","pro","premium"]},{type:"battery_monitor",title:"Battery Monitor",description:"Auto-discover battery sensors and highlight low / critical devices with 5 visual styles",author:"WJD Designs",version:"1.0.0",icon:"mdi:battery-alert",category:"data",tags:["battery","monitor","low","critical","devices","health","auto"]},{type:"auto_entity_list",title:"Auto Entities List",description:"Dynamically list entities using domain, device_class, state, and keyword filters",author:"WJD Designs",version:"1.0.0",icon:"mdi:format-list-bulleted-type",category:"data",tags:["auto","entities","list","filter","dynamic","domain"]},{type:"update_monitor",title:"Update Monitor",description:"Auto-discover update entities and surface pending updates with install actions",author:"WJD Designs",version:"1.0.0",icon:"mdi:update",category:"data",tags:["update","monitor","version","firmware","devices","maintenance","auto"]},{type:"clock",title:"Digital Clock",description:"Clean digital clock with date, 12/24h formats, and timezone support",author:"WJD Designs",version:"1.0.0",icon:"mdi:clock-digital",category:"content",tags:["clock","time","date","digital","timezone"]},{type:"humidifier",title:"Humidifier Control",description:"Control humidifiers and dehumidifiers with target humidity, power, and modes",author:"WJD Designs",version:"1.0.0",icon:"mdi:air-humidifier",category:"interactive",tags:["humidifier","dehumidifier","humidity","control","interactive"]},{type:"boiler",title:"Boiler",description:"Animated boiler card with temperature-driven colors, flame and pipe animations, pressure, and target control",author:"WJD Designs",version:"1.0.0",icon:"mdi:water-boiler",category:"interactive",tags:["boiler","heating","water-heater","temperature","pressure","flame","animated","pro","premium"]},{type:"train",title:"Train Departures",description:"Animated departure board with the next trains as status-colored icons, live countdown, delays, and an LED dot-matrix style",author:"WJD Designs",version:"1.0.0",icon:"mdi:train",category:"data",tags:["train","departures","transit","public transport","commute","timetable","station","animated","pro","premium"]},{type:"washer",title:"Washer",description:"Animated washing machine card with cycle status, remaining time, controls, and energy use",author:"WJD Designs",version:"1.0.0",icon:"mdi:washing-machine",category:"interactive",tags:["washer","washing machine","laundry","appliance","smartthings","cycle","animated","interactive"]},{type:"dryer",title:"Dryer",description:"Animated dryer card with cycle status, remaining time, controls, and energy use",author:"WJD Designs",version:"1.0.0",icon:"mdi:tumble-dryer",category:"interactive",tags:["dryer","tumble dryer","laundry","appliance","smartthings","cycle","animated","interactive"]},{type:"dishwasher",title:"Dishwasher",description:"Animated dishwasher card with cycle status, remaining time, controls, and wash options",author:"WJD Designs",version:"1.0.0",icon:"mdi:dishwasher",category:"interactive",tags:["dishwasher","kitchen","appliance","smartthings","cycle","animated","interactive"]},{type:"fridge",title:"Refrigerator",description:"Refrigerator card with temperatures, setpoints, door alerts, and ice/cooling controls",author:"WJD Designs",version:"1.0.0",icon:"mdi:fridge-outline",category:"interactive",tags:["fridge","refrigerator","freezer","kitchen","appliance","smartthings","animated","interactive"]},{type:"range",title:"Range & Oven",description:"Range card with live cooktop burner indicators, oven status and temperature, dual-oven support, and light control",author:"WJD Designs",version:"1.0.0",icon:"mdi:stove",category:"interactive",tags:["range","oven","stove","cooktop","kitchen","appliance","smartthings","animated","interactive"]},{type:"todo_list",title:"To-Do List",description:"Show, check off, and add items on Home Assistant to-do lists",author:"WJD Designs",version:"1.0.0",icon:"mdi:checkbox-marked-outline",category:"data",tags:["todo","tasks","shopping","list","checklist","interactive"]},{type:"weather",title:"Weather",description:"Current conditions and a simple forecast with clean static icons",author:"WJD Designs",version:"1.0.0",icon:"mdi:weather-partly-cloudy",category:"data",tags:["weather","forecast","temperature","conditions"]},{type:"dog_duty",title:"Dog Duty",description:"Yard map with AI-detected dog waste markers, time scrubber, and cleanup tracking",author:"WJD Designs",version:"1.0.0",icon:"mdi:dog",category:"data",tags:["pro","premium","camera","ai","pets","dog","yard","vision"]},{type:"cleaning_zones",title:"Cleaning Zones",description:"Floorplan with per-room cleaning schedules and staleness heatmap",author:"WJD Designs",version:"1.0.0",icon:"mdi:spray-bottle",category:"data",tags:["pro","premium","cleaning","chores","floorplan","rooms","schedule","housekeeping"]},{type:"battery_fleet",title:"Battery Fleet",description:"Ranked battery health with drain-rate analysis and replacement predictions",author:"WJD Designs",version:"1.0.0",icon:"mdi:battery-heart-variant",category:"data",tags:["pro","premium","battery","fleet","prediction","maintenance","devices","forecast"]},{type:"plant_care",title:"Plant Care",description:"Watering and fertilizing schedules with optional moisture sensors",author:"WJD Designs",version:"1.0.0",icon:"mdi:sprout",category:"data",tags:["pro","premium","plants","garden","watering","schedule","moisture","houseplants"]},{type:"laundry_tracker",title:"Laundry Tracker",description:"Detects wash and dry cycles from power sensors and nags about forgotten loads",author:"WJD Designs",version:"1.0.0",icon:"mdi:washing-machine",category:"data",tags:["pro","premium","laundry","washer","dryer","cycle","power","appliance"]},{type:"vehicle_maintenance",title:"Vehicle Maintenance",description:"Odometer and time based service intervals with a cost-tracked service log",author:"WJD Designs",version:"1.0.0",icon:"mdi:car-wrench",category:"data",tags:["pro","premium","vehicle","car","maintenance","service","odometer","garage"]},{type:"vampire_power",title:"Vampire Power",description:"Finds always-on standby loads and ranks them by what they cost you",author:"WJD Designs",version:"1.0.0",icon:"mdi:power-plug-off",category:"data",tags:["pro","premium","energy","standby","phantom","power","cost","savings"]},{type:"unifi",title:"UniFi Network",description:"Virtual rack, live ports, topology and clients for UniFi gear",author:"WJD Designs",version:"1.0.0",icon:"mdi:lan",category:"data",tags:["pro","premium","unifi","ubiquiti","network","rack","ports","topology","server-room"]},{type:"bambu",title:"Bambu Lab",description:"Live Bambu Lab printer card with AMS, camera, controls, and farm view",author:"WJD Designs",version:"1.0.0",icon:"mdi:printer-3d-nozzle",category:"data",tags:["pro","premium","bambu","bambu lab","3d printer","ams","x1c","p1s","a1","print"]},{type:"printer_3d",title:"3D Printer",description:"Generic 3D printer card with temps, progress, camera, and controls for any integration",author:"WJD Designs",version:"1.0.0",icon:"mdi:printer-3d",category:"interactive",tags:["3d printer","octoprint","moonraker","klipper","prusa","print","filament","interactive"]},{type:"irrigation",title:"Irrigation",description:"Sprinkler and valve zones for any integration with timed runs, rain delay, and moisture",author:"WJD Designs",version:"1.0.0",icon:"mdi:sprinkler-variant",category:"interactive",tags:["irrigation","sprinkler","garden","lawn","valve","watering","opensprinkler","rachio","interactive"]},{type:"floorplan",title:"Floorplan",description:"Your floor plan picture with live entity markers, light glow, and rooms that light up",author:"WJD Designs",version:"1.0.0",icon:"mdi:floor-plan",category:"data",tags:["floorplan","floor plan","rooms","house","picture elements"]},{type:"energy_price",title:"Energy Price & EV",description:"Electricity price curve with cheap and expensive hours, the cheapest time to run appliances, and a smart EV charge plan",author:"WJD Designs",version:"1.0.0",icon:"mdi:ev-station",category:"data",tags:["pro","premium","energy","electricity price","nordpool","tibber","octopus","ev","charging","cheapest hours","tariff"]},{type:"vehicle",title:"Vehicle",description:"Car or EV status: battery or fuel, range, charging with a charge limit, lock, climate and location",author:"WJD Designs",version:"1.0.0",icon:"mdi:car-electric",category:"interactive",tags:["vehicle","car","ev","tesla","charging","battery","range","fuel","interactive"]},{type:"tv_remote",title:"TV Remote",description:"Full TV remote: d-pad, back and home, volume, channels, inputs and app shortcuts",author:"WJD Designs",version:"1.0.0",icon:"mdi:remote-tv",category:"interactive",tags:["remote","tv","android tv","apple tv","roku","samsung","lg","harmony","media","interactive"]},{type:"lawn_mower",title:"Lawn Mower",description:"Robot lawn mower control with live status, battery, start / pause / dock and blade stats",author:"WJD Designs",version:"1.0.0",icon:"mdi:robot-mower",category:"interactive",tags:["pro","premium","lawn mower","mower","robot","garden","husqvarna","automower","worx","interactive"]},{type:"bin_collection",title:"Bin Collection",description:"Which bin goes out next: recycling, garden, general waste and more, with days to go",author:"WJD Designs",version:"1.0.0",icon:"mdi:trash-can-outline",category:"data",tags:["bin","waste","garbage","trash","recycling","collection","waste collection schedule","rubbish"]},{type:"scheduler",title:"Scheduler",description:"See and edit weekly schedules (heating, lights, anything) right on the dashboard",author:"WJD Designs",version:"1.0.0",icon:"mdi:calendar-clock",category:"interactive",tags:["pro","premium","scheduler","schedule","timer","heating","thermostat","weekly","timeline","interactive"]},{type:"detection_events",title:"Detection Events",description:'Latest person, car, animal and package detections with snapshots, "last seen" times and clips',author:"WJD Designs",version:"1.0.0",icon:"mdi:cctv",category:"content",tags:["pro","premium","frigate","detection","events","person","camera","security","snapshots","clips"]},{type:"assist_chat",title:"Assist Chat",description:"Type or talk to Home Assistant Assist from the dashboard, with quick prompts and spoken replies",author:"WJD Designs",version:"1.0.0",icon:"mdi:message-processing-outline",category:"interactive",tags:["assist","voice","chat","conversation","ai","llm","speech","interactive"]},{type:"daily_briefing",title:"Daily Briefing",description:"Your AI writes a short morning or evening summary of your home: plans, weather and anything that needs attention",author:"WJD Designs",version:"1.0.0",icon:"mdi:newspaper-variant-outline",category:"content",tags:["pro","premium","ai","briefing","summary","assistant","morning","llm","ai task"]},{type:"anomaly_watch",title:"Anomaly Watch",description:"Learns what is normal in your home and flags the odd stuff: power spikes, doors left open, water at 3 AM",author:"WJD Designs",version:"1.0.0",icon:"mdi:radar",category:"data",tags:["pro","premium","anomaly","unusual","alerts","insights","history","energy","doors","monitor"]},{type:"right_now",title:"Right Now",description:"A card that rearranges itself: it shows only what matters in your home at this moment, most urgent first",author:"WJD Designs",version:"1.0.0",icon:"mdi:lightning-bolt-circle",category:"interactive",tags:["pro","premium","right now","smart","contextual","alerts","priority","dynamic","home status"]},{type:"family_board",title:"Family Board",description:"The fridge door for your dashboard: notes, chores with points and a weekly leaderboard, and the meal plan",author:"WJD Designs",version:"1.0.0",icon:"mdi:account-group",category:"interactive",tags:["pro","premium","family","chores","notes","meals","meal plan","kids","points","leaderboard","wall tablet"]},{type:"linked_row",title:"Linked Row",description:"A shared block of modules: edit it once and it updates on every dashboard",author:"WJD Designs",version:"1.0.0",icon:"mdi:link-box-variant-outline",category:"layout",tags:["pro","premium","layout","container","shared","linked","sync","reuse"]},{type:"rain_radar",title:"Weather Radar",description:"Animated rain radar over a map, centered on your home, with a play and scrub timeline and optional weather layers",author:"WJD Designs",version:"1.0.0",icon:"mdi:weather-pouring",category:"data",tags:["rain","radar","weather","precipitation","map","rainviewer","storm","temperature","wind","clouds","air quality","open-meteo"]},{type:"rss_feed",title:"RSS Feed",description:"Latest headlines from RSS, Atom or JSON feeds, merged newest first",author:"WJD Designs",version:"1.0.0",icon:"mdi:rss",category:"content",tags:["rss","atom","feed","news","headlines","blog","podcast","content"]}];var h=i(1145);const p=["auto_h","locked","hidden","keep_ratio"],u=["left","center","right","stretch"],g={canvas_width:1200,min_height:800,grid:8,narrow:"stack"},m=["desktop","laptop","tablet","phone"],_={desktop:["desktop"],laptop:["laptop","desktop"],tablet:["tablet","desktop"],phone:["phone","desktop"]},v={desktop:{id:"desktop",minWidth:1440,canvasWidth:1200,label:"Desktop",icon:"mdi:monitor"},laptop:{id:"laptop",minWidth:1024,canvasWidth:1100,label:"Laptop",icon:"mdi:laptop"},tablet:{id:"tablet",minWidth:768,canvasWidth:768,label:"Tablet",icon:"mdi:tablet"},phone:{id:"phone",minWidth:0,canvasWidth:390,label:"Phone",icon:"mdi:cellphone"}};function f(t,e){return!e||e<=0?t:Math.round(t/e)*e}function y(t,e){return b(!e||e<=0?t:Object.assign(Object.assign({},t),{x:f(t.x,e),y:f(t.y,e),w:Math.max(80,f(t.w,e)),h:Math.max(60,f(t.h,e))}))}function b(t){const e={x:Number.isFinite(t.x)?t.x:0,y:Number.isFinite(t.y)?Math.max(0,t.y):0,w:Number.isFinite(t.w)?Math.max(80,t.w):320,h:Number.isFinite(t.h)?Math.max(60,t.h):160,r:Number.isFinite(t.r)?w(t.r):0,z:Number.isFinite(t.z)?Math.round(t.z):0};t.pin&&"left"!==t.pin&&Number.isFinite(t.ref_w)&&t.ref_w>0&&(e.pin=t.pin,e.ref_w=Math.round(t.ref_w));for(const i of p)!0===t[i]&&(e[i]=!0);return"string"==typeof t.group&&t.group&&(e.group=t.group),e}function w(t){let e=t%360;return e>180&&(e-=360),e<=-180&&(e+=360),e}function x(t){if(!t.r)return{left:t.x,top:t.y,right:t.x+t.w,bottom:t.y+t.h};const{cx:e,cy:i}=function(t){return{cx:t.x+t.w/2,cy:t.y+t.h/2}}(t),o=t.r*Math.PI/180,s=Math.abs(Math.cos(o)),r=Math.abs(Math.sin(o)),n=(t.w*s+t.h*r)/2,a=(t.w*r+t.h*s)/2;return{left:e-n,top:i-a,right:e+n,bottom:i+a}}function $(t,e,i=8){const o=x(t),s=x(e);return!(o.right+i<=s.left||s.right+i<=o.left||o.bottom+i<=s.top||s.bottom+i<=o.top)}function k(t,e,i=320,o=160,s=8){const r=Math.max(s||8,i),n=Math.max(s||8,o),a=Math.max(1,Math.floor((e-i)/r)+1),l=t.length?Math.max(...t.map(t=>t.z))+1:0;for(let e=0;e<200;e++)for(let d=0;d<a;d++){const a=b({x:d*r,y:e*n,w:i,h:o,r:0,z:l});if(!t.some(t=>$(a,t)))return s>0?y(a,s):a}return b({x:0,y:t.reduce((t,e)=>Math.max(t,x(e).bottom),0)+16,w:i,h:o,r:0,z:l})}function D(t){return!!t&&"object"==typeof t&&!Array.isArray(t)}function C(t,e){const i="number"==typeof t?t:Number(t);return Number.isFinite(i)?i:e}const S=["fit_width","cover","contain","stretch","repeat","original"];function A(t){return"string"==typeof t&&t.trim()?t.trim():void 0}function E(t){return D(t)?A(t.media_content_id):A(t)}function z(t){return D(t)?function(t){const e=D(t)?t:{},i="scale"===e.narrow?"scale":"stack",o=Math.max(320,Math.round(C(e.canvas_width,g.canvas_width))),s=Math.max(200,Math.round(C(e.min_height,g.min_height))),r=Math.max(0,Math.round(C(e.grid,g.grid))),n=function(t){if(!D(t))return;const e={};let i=!1;for(const o of m){if(void 0===t[o]||null===t[o]||""===t[o])continue;const s=Math.round(C(t[o],NaN));Number.isFinite(s)&&(e[o]=Math.max(280,s),i=!0)}return i?e:void 0}(e.canvas_widths),a={canvas_width:o,min_height:s,grid:r,narrow:i};"screen"===e.fit&&(a.fit="screen");const l=function(t){var e;if(!D(t))return;const i=E(t.image),o=A(t.color),s={};if(D(t.images))for(const e of["laptop","tablet","phone"]){const i=E(t.images[e]);i&&(s[e]=i)}if(!i&&!o&&!Object.keys(s).length)return;const r={size:S.includes(t.size)?t.size:"fit_width",position:null!==(e=A(t.position))&&void 0!==e?e:"top center",opacity:Math.min(100,Math.max(0,Math.round(C(t.opacity,100))))};return i&&(r.image=i),o&&(r.color=o),Object.keys(s).length&&(r.images=s),r}(e.background);return l&&(a.background=l),n&&(a.canvas_widths=n,n.desktop&&(a.canvas_width=n.desktop)),a}(t.freespace):Object.assign({},g)}function P(t,e){var i;const o=null===(i=t.canvas_widths)||void 0===i?void 0:i[e];return"number"==typeof o&&Number.isFinite(o)?Math.max(280,Math.round(o)):"desktop"===e?t.canvas_width:v[e].canvasWidth}function O(t){if(!function(t){return!!D(t)&&Number.isFinite(Number(t.x))&&Number.isFinite(Number(t.y))&&Number.isFinite(Number(t.w))&&Number.isFinite(Number(t.h))}(t))return null;const e=C(t.r,0),i=Math.round(C(t.z,0)),o={x:Number(t.x),y:Number(t.y),w:Number(t.w),h:Number(t.h),r:e,z:i};u.includes(t.pin)&&(o.pin=t.pin,o.ref_w=C(t.ref_w,NaN));for(const e of p)!0===t[e]&&(o[e]=!0);return"string"==typeof t.group&&t.group&&(o.group=t.group),b(o)}function q(t){if(!D(t))return{};const e={};if(function(t){if(!t||"object"!=typeof t||Array.isArray(t))return!1;const e=t;return m.some(t=>{const i=e[t];return i&&"object"==typeof i&&!Array.isArray(i)})}(t))for(const i of m){const o=O(t[i]);o&&(e[i]=o)}if(function(t){if(!t||"object"!=typeof t||Array.isArray(t))return!1;const e=t;return Number.isFinite(Number(e.x))&&Number.isFinite(Number(e.y))&&Number.isFinite(Number(e.w))&&Number.isFinite(Number(e.h))}(t)&&!e.desktop){const i=O(t);i&&(e.desktop=i)}return e}function M(t,e,i){if(!D(t))return null;const o=function(t,e){for(const i of _[e]){const e=t[i];if(e)return{layout:Object.assign({},e),from:i}}return null}(q(t.view_layout),e);return o?o.from===e?o.layout:function(t,e){return t.pin&&"left"!==t.pin&&e>0?Object.assign(Object.assign({},t),{ref_w:Math.round(e)}):t}(o.layout,i):null}function T(t){const e=t.replace(/^custom:/,"").replace(/-card$/,"").replace(/[-_]+/g," ").trim();return e?e.charAt(0).toUpperCase()+e.slice(1):t}function L(t,e,i){const o=null!=e?e:z(t),s=Array.isArray(null==t?void 0:t.cards)?[...t.cards]:[],r=Array.isArray(null==t?void 0:t.sections)?t.sections:[];for(const t of r){if(!D(t))continue;const e=Array.isArray(t.cards)?t.cards:[];for(const t of e)s.push(t)}let n;if(null==i?void 0:i.some(Boolean)){const t=function(t){const e=t.map(t=>t?Object.assign({},t):null),i=e.map((t,e)=>({b:t,i:e})).filter(t=>!!t.b).sort((t,e)=>t.b.y-e.b.y);for(const{b:t}of i){const e=60-t.h;if(e<=0)continue;const o=t.y+t.h;for(const{b:s}of i)s===t||s.y<o-1||s.x<t.x+t.w-1&&s.x+s.w>t.x+1&&(s.y+=e);t.h=60}return e}(i),e=Math.max(0,...t.map(t=>t?t.y+t.h:0));let o=0;n=s.map((i,s)=>{const r=t[s];if(r&&r.w>0&&r.h>0)return b({x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.w),h:Math.round(r.h),r:0,z:s+1});const n={x:16+o%3*336,y:e+24+176*Math.floor(o/3),w:320,h:160,r:0,z:s+1};return o+=1,n})}const a=function(t,e,i,o="desktop"){var s;const r=P(e,o),n=[];for(let a=0;a<t.length;a++){const l=null!==(s=null==i?void 0:i[a])&&void 0!==s?s:null,d=null!=l?l:M(t[a],o,r);d?n.push(d):n.push(k(n,r,320,160,e.grid))}return n}(s,o,n,"desktop"),l=s.map((t,e)=>{const i=D(t)?Object.assign({},t):{};return i.view_layout=function(t){const e=m.filter(e=>t[e]);if(0===e.length)return{};if(1===e.length&&"desktop"===e[0]&&t.desktop)return Object.assign({},t.desktop);const i={};for(const o of e)i[o]=Object.assign({},t[o]);return i}({desktop:a[e]}),i}),d=Object.assign(Object.assign({},t),{cards:l});return delete d.sections,d}new Set(["primary","accent","disabled","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white"]);function R(t,e){let i=t;for(const t of e){if(null==i)return;i=i[t]}return i}function j(t,e,i){if(0===e.length)return i;const[o,...s]=e,r=t,n=null==r?void 0:r[o],a=j(n,s,i);if(a===n&&null!=r&&o in r)return t;if(Array.isArray(r)){const t=r.slice();return t[o]=a,t}return Object.assign(Object.assign({},null!=r?r:{}),{[o]:a})}function W(t,e){const i=e.slice(0,-1),o=e[e.length-1],s=R(t,i);if(!Array.isArray(s)||o<0||o>=s.length)return t;const r=s.slice();return r.splice(o,1),j(t,i,r)}function F(t,e,i,o){const s=R(t,e),r=Array.isArray(s)?s.slice():[],n=void 0===o||o>r.length?r.length:Math.max(0,o);return r.splice(n,0,i),j(t,e,r)}function J(t,e,i){const o=e.slice(0,-1),s=e[e.length-1],r=R(t,o);if(!Array.isArray(r))return{config:t,path:e};const n=Math.max(0,Math.min(r.length-1,s+i));if(n===s)return{config:t,path:e};const a=r.slice(),[l]=a.splice(s,1);return a.splice(n,0,l),{config:j(t,o,a),path:[...o,n]}}function I(t){var e;if(!t||"object"!=typeof t)return"";if("string"==typeof t.title&&t.title.trim())return t.title.trim();const i=(Array.isArray(t.cards)?t.cards:[]).find(t=>"heading"===(null==t?void 0:t.type)&&"string"==typeof t.heading);return(null===(e=null==i?void 0:i.heading)||void 0===e?void 0:e.trim())||""}const N=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i,H=/^linear-gradient\(\s*([^,]+?)\s*,\s*(#[0-9a-f]{3,6})\s*,\s*(#[0-9a-f]{3,6})\s*\)$/i;function B(t){if("string"==typeof t){const e=t.trim();return e?N.test(e)?"color":H.test(e)?"gradient":"css":"none"}return t&&"object"==typeof t&&t.image?"image":"none"}function U(t){let e=t.trim().replace("#","");3===e.length&&(e=e.replace(/./g,t=>t+t));const i=parseInt(e,16);return Number.isFinite(i)&&6===e.length?[i>>16&255,i>>8&255,255&i]:[0,0,0]}function Y(t){const e=Array.isArray(t)?t:[0,0,0];return`#${[0,1,2].map(t=>Math.max(0,Math.min(255,Math.round(Number(e[t])||0))).toString(16).padStart(2,"0")).join("")}`}const G=t=>!!t&&"object"==typeof t&&!Array.isArray(t)&&"string"==typeof t.type,K=["cards","card"];function V(t,e,i,o,s){s.push({path:e,config:t,depth:i,section:o});for(const r of K){const n=t[r];Array.isArray(n)?n.forEach((t,n)=>{G(t)&&V(t,[...e,r,n],i+1,o,s)}):G(n)&&V(n,[...e,r],i+1,o,s)}}function X(t,e){var i,o;const s=null!==(o=null===(i=null==t?void 0:t.views)||void 0===i?void 0:i[e])&&void 0!==o?o:{},r=["views",e];if("sections"===s.type||Array.isArray(s.sections)){const t=Array.isArray(s.sections)?s.sections.length:0;return[...r,"sections",Math.max(0,t-1),"cards"]}return[...r,"cards"]}const Z=t=>"custom:ultra-card"===t||"custom:ultra-vehicle-card"===t;function Q(t){return"string"!=typeof t?"Card":Z(t)?"Ultra Card":(t.startsWith("custom:")?t.slice(7):t).replace(/[-_]+/g," ").replace(/\bcard\b/gi,"").trim().replace(/^./,t=>t.toUpperCase())||"Card"}function tt(t){return Z(t)?"mdi:cards":"string"==typeof t&&{tile:"mdi:square-rounded",button:"mdi:gesture-tap-button",entities:"mdi:format-list-bulleted",entity:"mdi:square-outline",markdown:"mdi:language-markdown",heading:"mdi:format-header-1",gauge:"mdi:gauge","picture-entity":"mdi:image",picture:"mdi:image","vertical-stack":"mdi:view-agenda","horizontal-stack":"mdi:view-column",grid:"mdi:view-grid",weather:"mdi:weather-partly-cloudy","weather-forecast":"mdi:weather-partly-cloudy",thermostat:"mdi:thermostat","media-control":"mdi:play-circle",map:"mdi:map","history-graph":"mdi:chart-line",sensor:"mdi:chart-bell-curve",light:"mdi:lightbulb",area:"mdi:texture-box",conditional:"mdi:help-rhombus"}[t]||"mdi:card-outline"}class et{constructor(t,e=100){this.present=t,this._limit=e,this._past=[],this._future=[]}push(t){t!==this.present&&(this._past.push(this.present),this._past.length>this._limit&&this._past.shift(),this.present=t,this._future=[])}amend(t){this.present=t}get canUndo(){return this._past.length>0}get canRedo(){return this._future.length>0}get steps(){return this._past.length}undo(){const t=this._past.pop();return void 0===t?this.present:(this._future.push(this.present),this.present=t,t)}redo(){const t=this._future.pop();return void 0===t?this.present:(this._past.push(this.present),this.present=t,t)}reset(t){this._past=[],this._future=[],this.present=t}}const it=new Set(["pagebreak"]),ot=new Set(["horizontal","vertical","stack","accordion","popup","drawer","slider","grid_layout","scroll_row","state_switcher","flip_card"]);function st(t,e="Group"){const i=/^g(\d+)$/.exec(t);return i?`${e} ${i[1]}`:t}function rt(t){var e,i,o;if(!t||!Z(t.type))return null;const s=null===(e=t.layout)||void 0===e?void 0:e.rows;if(!Array.isArray(s)||1!==s.length)return null;const r=null===(i=s[0])||void 0===i?void 0:i.columns;if(!Array.isArray(r)||1!==r.length)return null;const n=null===(o=r[0])||void 0===o?void 0:o.modules;return Array.isArray(n)&&1===n.length&&n[0]?n[0]:null}const nt=["layout","rows",0,"columns",0,"modules",0];function at(t){return t&&"string"==typeof t.type?"tabs"===t.type?(Array.isArray(t.sections)?t.sections:[]).map((t,e)=>({path:["sections",e,"modules"],label:"string"==typeof(null==t?void 0:t.title)&&t.title.trim()?t.title.trim():`Tab ${e+1}`})):ot.has(t.type)?[{path:["modules"]}]:[]:[]}function lt(t){const e=rt(t);return e&&at(e).length?e:null}const dt=t=>"layout"===t[0],ct=t=>dt(t)?t:[...nt,...t],ht=ct;function pt(t){var e;if(!t||!Z(t.type)||rt(t))return[];const i=[];return(Array.isArray(null===(e=t.layout)||void 0===e?void 0:e.rows)?t.layout.rows:[]).forEach((t,e)=>{(Array.isArray(null==t?void 0:t.columns)?t.columns:[]).forEach((t,o)=>{(Array.isArray(null==t?void 0:t.modules)?t.modules:[]).forEach((t,s)=>{t&&i.push({rel:["layout","rows",e,"columns",o,"modules",s],module:t,row:e,column:o})})})}),i}function ut(t,e){var i,o;if(dt(e))return t&&Z(t.type)&&null!==(i=R(t,e))&&void 0!==i?i:null;const s=rt(t);return s?e.length?null!==(o=R(s,e))&&void 0!==o?o:null:s:null}function gt(t){let e=0;for(const i of at(t)){const o=R(t,i.path);if(Array.isArray(o))for(const t of o)e+=1+gt(t)}return e}const mt=t=>`${t}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;function _t(t){var e,i,o,s,r,n;if(!t)return[];if(Z(t.type)){const r=[];for(const n of null!==(i=null===(e=t.layout)||void 0===e?void 0:e.rows)&&void 0!==i?i:[])for(const t of null!==(o=null==n?void 0:n.columns)&&void 0!==o?o:[])for(const e of null!==(s=null==t?void 0:t.modules)&&void 0!==s?s:[])e&&r.push(e);return r}const{view_layout:a,grid_options:l,layout_options:d}=t,c=function(t,e){var i={};for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&e.indexOf(o)<0&&(i[o]=t[o]);if(null!=t&&"function"==typeof Object.getOwnPropertySymbols){var s=0;for(o=Object.getOwnPropertySymbols(t);s<o.length;s++)e.indexOf(o[s])<0&&Object.prototype.propertyIsEnumerable.call(t,o[s])&&(i[o[s]]=t[o[s]])}return i}(t,["view_layout","grid_options","layout_options"]);return[{id:mt("external_card"),type:"external_card",card_type:String(null!==(r=t.type)&&void 0!==r?r:"").startsWith("custom:")?String(t.type).slice(7):`hui-${String(null!==(n=t.type)&&void 0!==n?n:"")}-card`,card_config:c}]}function vt(t,e=new Set){(null==t?void 0:t.id)&&e.add(t.id);for(const i of at(t)){const o=R(t,i.path);if(Array.isArray(o))for(const t of o)vt(t,e)}return e}const ft=(t,e)=>t.length<=e.length&&t.every((t,i)=>t===e[i]);function yt(t,e,i,o,s){const r=[...e,...ct(i)],n=R(t,r),a=Array.isArray(n)?[...n]:[],l=R(t,e),d=vt(rt(l));for(const t of pt(l))vt(t.module,d);const c=function(t,e){return t.map(t=>{var i;if(!t||!e.has(t.id))return(null==t?void 0:t.id)&&e.add(t.id),t;const o=mt(String(null!==(i=t.type)&&void 0!==i?i:"module"));return e.add(o),Object.assign(Object.assign({},t),{id:o})})}(o,d),h=void 0===s||s<0||s>a.length?a.length:s;return a.splice(h,0,...c),j(t,r,a)}function bt(t,e=[]){const i=ut(t,e),o=i?at(i):[];return o.length?[...e,...o[0].path]:null}function wt(t,e,i){if(!i.length)return null;const o=ut(R(t,e),i);return o?{config:W(t,[...e,...ct(i)]),module:o}:null}function xt(t,e,i,o,s,r,n){var a;const l=R(t,e);if(!Array.isArray(l)||!o.length)return null;const d=ut(l[i],o),c=dt(r)?Z(null===(a=l[s])||void 0===a?void 0:a.type):!!lt(l[s]);if(!d||!c)return null;const h=i===s;if(h&&ft(o,r))return null;if(h&&dt(o)!==dt(r))return null;const p=o.slice(0,-1),u=o[o.length-1],g=h&&p.length===r.length&&ft(p,r),m=R(l[s],ht(r)),_=Array.isArray(m)?m.length:0;let v=void 0===n||n<0||n>_?_:n,f=r;if(g){if(v>u&&(v-=1),v===u)return{config:t,child:o}}else if(h&&ft(p,r)&&r.length>p.length){const t=r[p.length];"number"==typeof t&&t>u&&(f=[...r],f[p.length]=t-1)}return{config:yt(W(t,[...e,i,...ht(o)]),[...e,s],f,[d],v),child:[...f,v]}}function $t(t,e,i){const o=R(t,e);if(!Array.isArray(o))return t;const s=new Set(i);return j(t,e,o.filter((t,e)=>!s.has(e)))}const kt=["card_transparent","card_background","card_border_radius","card_border_width","card_border_color","card_padding","card_shadow_enabled"];function Dt(t,e,i){const o=R(t,e);return Array.isArray(o)?i.filter(t=>{var e;return Z(null===(e=o[t])||void 0===e?void 0:e.type)}):[]}function Ct(t,e,i,o){let s=t;for(const r of Dt(t,e,i)){const t=Object.assign({},R(s,[...e,r]));let i=!1;for(const[e,s]of Object.entries(o))t[e]!==s&&(void 0===s?delete t[e]:t[e]=s,i=!0);i&&(s=j(s,[...e,r],t))}return s}const St=t=>JSON.stringify(null!=t?t:null);function At(t,e,i){const o={};for(const[t,s]of Object.entries(null!=e?e:{}))i.includes(t)||(o[t]=s);for(const e of i)t&&e in t&&(o[e]=t[e]);return o}function Et(t,e,i){const o=t=>{const e=Object.assign({},null!=t?t:{});for(const t of i)delete e[t];return e};return St(o(t))===St(o(e))}function zt(t,e,i,o,s,r,n){const a=e.join(".");if(St(i)===St(o))return;if(i.length===o.length)return St(i.map(St).sort())===St(o.map(St).sort())?void t.push({id:`${a}:order`,kind:"moved",view:s,section:r,what:n,revert:t=>j(t,e,i)}):void i.forEach((i,l)=>{St(i)!==St(o[l])&&t.push({id:`${a}.${l}`,kind:"changed",view:s,section:"section"===n?l:r,what:n,subject:o[l],revert:t=>j(t,[...e,l],i)})});const l=o.map(St),d=i.map(St),c=new Set,h=new Set;d.forEach((t,e)=>{const i=l.findIndex((e,i)=>!c.has(i)&&e===t);i<0||(c.add(i),h.add(e))}),o.forEach((i,o)=>{if(c.has(o))return;const d=l[o];t.push({id:`${a}+${o}`,kind:"added",view:s,section:"section"===n?o:r,what:n,subject:i,revert:t=>{const i=R(t,e),o=Array.isArray(i)?i.findIndex(t=>St(t)===d):-1;return o>=0?W(t,[...e,o]):t}})}),i.forEach((i,o)=>{h.has(o)||t.push({id:`${a}-${o}`,kind:"removed",view:s,section:"section"===n?o:r,what:n,subject:i,revert:t=>F(t,e,i,o)})})}function Pt(t,e){const i=[];if(St(t)===St(e))return i;Et(t,e,["views"])||i.push({id:"dashboard",kind:"settings",view:-1,what:"dashboard",revert:e=>At(e,t,["views"])});const o=Array.isArray(null==t?void 0:t.views)?t.views:[],s=Array.isArray(null==e?void 0:e.views)?e.views:[];if(o.length!==s.length){const t=(t,e)=>{var i,o;return String(null!==(o=null!==(i=null==t?void 0:t.path)&&void 0!==i?i:null==t?void 0:t.title)&&void 0!==o?o:`#${e}`)},e=o.map(t),r=s.map(t);return s.forEach((s,n)=>{const a=e.indexOf(r[n]);if(a<0){const e=r[n];i.push({id:`views+${e}`,kind:"added",view:n,what:"page",subject:s,revert:i=>{var o;const s=(null!==(o=null==i?void 0:i.views)&&void 0!==o?o:[]).findIndex((i,o)=>t(i,o)===e);return s>=0?W(i,["views",s]):i}})}else Ot(i,n,o[a],s)}),o.forEach((t,o)=>{r.includes(e[o])||i.push({id:`views-${e[o]}`,kind:"removed",view:o,what:"page",subject:t,revert:e=>F(e,["views"],t,o)})}),i}return s.forEach((t,e)=>Ot(i,e,o[e],t)),i}function Ot(t,e,i,o){if(St(i)===St(o))return;const s=["views",e];Et(i,o,["cards","sections"])||t.push({id:`${s.join(".")}:settings`,kind:"settings",view:e,what:"page",subject:o,revert:t=>j(t,s,At(R(t,s),i,["cards","sections"]))});const r=Array.isArray(null==i?void 0:i.cards)?i.cards:[],n=Array.isArray(null==o?void 0:o.cards)?o.cards:[];zt(t,[...s,"cards"],r,n,e,void 0,"card");const a=Array.isArray(null==i?void 0:i.sections)?i.sections:[],l=Array.isArray(null==o?void 0:o.sections)?o.sections:[];a.length===l.length?l.forEach((i,o)=>{const r=a[o];if(St(r)===St(i))return;const n=[...s,"sections",o];Et(r,i,["cards"])||t.push({id:`${n.join(".")}:settings`,kind:"settings",view:e,section:o,what:"section",subject:i,revert:t=>j(t,n,At(R(t,n),r,["cards"]))}),zt(t,[...n,"cards"],Array.isArray(null==r?void 0:r.cards)?r.cards:[],Array.isArray(null==i?void 0:i.cards)?i.cards:[],e,o,"card")}):zt(t,[...s,"sections"],a,l,e,void 0,"section")}const qt=()=>Math.random().toString(36).slice(2,11),Mt=t=>JSON.parse(JSON.stringify(t));function Tt(){return{id:`row-${Date.now()}`,columns:[],column_layout:"1-col",design:{margin_top:"8px",margin_bottom:"8px"}}}function Lt(){return{id:`col-${Date.now()}-${qt()}`,modules:[],vertical_alignment:"stretch",horizontal_alignment:"stretch"}}function Rt(t,e,i){const o=Object.assign({},t);return delete o.custom_column_sizing,Object.assign(Object.assign({},o),{columns:e,column_layout:e.length>0?i(e.length):"1-col"})}const jt=[{id:"1-col",name:"1",proportions:[1],columnCount:1},{id:"1-2-1-2",name:"1/2 + 1/2",proportions:[1,1],columnCount:2},{id:"1-3-2-3",name:"1/3 + 2/3",proportions:[1,2],columnCount:2},{id:"2-3-1-3",name:"2/3 + 1/3",proportions:[2,1],columnCount:2},{id:"2-5-3-5",name:"2/5 + 3/5",proportions:[2,3],columnCount:2},{id:"3-5-2-5",name:"3/5 + 2/5",proportions:[3,2],columnCount:2},{id:"1-3-1-3-1-3",name:"1/3 + 1/3 + 1/3",proportions:[1,1,1],columnCount:3},{id:"1-4-1-2-1-4",name:"1/4 + 1/2 + 1/4",proportions:[1,2,1],columnCount:3},{id:"1-5-3-5-1-5",name:"1/5 + 3/5 + 1/5",proportions:[1,3,1],columnCount:3},{id:"1-6-2-3-1-6",name:"1/6 + 2/3 + 1/6",proportions:[1,4,1],columnCount:3},{id:"1-4-1-4-1-4-1-4",name:"1/4 + 1/4 + 1/4 + 1/4",proportions:[1,1,1,1],columnCount:4},{id:"1-5-1-5-1-5-1-5",name:"1/5 + 1/5 + 1/5 + 1/5",proportions:[1,1,1,1],columnCount:4},{id:"1-6-1-6-1-6-1-6",name:"1/6 + 1/6 + 1/6 + 1/6",proportions:[1,1,1,1],columnCount:4},{id:"1-8-1-4-1-4-1-8",name:"1/8 + 1/4 + 1/4 + 1/8",proportions:[1,2,2,1],columnCount:4},{id:"1-5-1-5-1-5-1-5-1-5",name:"1/5 + 1/5 + 1/5 + 1/5 + 1/5",proportions:[1,1,1,1,1],columnCount:5},{id:"1-6-1-6-1-3-1-6-1-6",name:"1/6 + 1/6 + 1/3 + 1/6 + 1/6",proportions:[1,1,2,1,1],columnCount:5},{id:"1-8-1-4-1-4-1-4-1-8",name:"1/8 + 1/4 + 1/4 + 1/4 + 1/8",proportions:[1,2,2,2,1],columnCount:5},{id:"1-6-1-6-1-6-1-6-1-6-1-6",name:"1/6 + 1/6 + 1/6 + 1/6 + 1/6 + 1/6",proportions:[1,1,1,1,1,1],columnCount:6}];function Wt(t){const e=Math.min(t,6);return jt.filter(t=>t.columnCount===e)}const Ft=t=>t?null===t.column?`r:${t.row}`:`c:${t.row}:${t.column}`:"",Jt=t=>{var e,i;return null!==(i=null===(e=Wt(t)[0])||void 0===e?void 0:e.id)&&void 0!==i?i:`repeat(${t}, 1fr)`},It={"50-50":[1,1],"30-70":[3,7],"70-30":[7,3],"40-60":[4,6],"60-40":[6,4],"33-33-33":[1,1,1],"25-50-25":[1,2,1],"20-60-20":[1,3,1],"25-25-25-25":[1,1,1,1]},Nt=t=>{var e;return Array.isArray(null===(e=null==t?void 0:t.layout)||void 0===e?void 0:e.rows)?t.layout.rows:null},Ht=(t,e)=>e?Object.assign(Object.assign({},t),{layout:Object.assign(Object.assign({},t.layout),{rows:e.rows})}):null;let Bt=0;const Ut=()=>`${Date.now()}-${(Bt++).toString(36)}`;function Yt(t){var e;const i=t;i.id=`${null!==(e=i.type)&&void 0!==e?e:"module"}-${Ut()}-${Math.random().toString(36).slice(2,8)}`;for(const t of at(i)){const e=R(i,t.path);if(Array.isArray(e))for(const t of e)t&&Yt(t)}}function Gt(t,e,i){const o=Nt(t),s=e+i;if(!o||!o[e]||s<0||s>=o.length||!i)return null;const r=[...o];return r.splice(s,0,r.splice(e,1)[0]),Ht(t,{rows:r})}function Kt(t,e,i,o){var s;const r=Nt(t),n=null===(s=null==r?void 0:r[e])||void 0===s?void 0:s.columns,a=i+o;if(!r||!Array.isArray(n)||!n[i]||a<0||a>=n.length||!o)return null;const l=[...n];return l.splice(a,0,l.splice(i,1)[0]),Ht(t,{rows:r.map((t,i)=>i===e?Object.assign(Object.assign({},t),{columns:l}):t)})}function Vt(){const t=window.customCards,e=Array.isArray(t)?t.find(t=>"ultra-card"===(null==t?void 0:t.type)):void 0;if(!e&&!customElements.get("ultra-card"))return{loaded:!1,protocol:0};const i="number"==typeof(null==e?void 0:e.studioProtocol)?e.studioProtocol:1;return{loaded:!0,version:"string"==typeof(null==e?void 0:e.version)?e.version:void 0,protocol:i}}function Xt(t){const e=null==t?void 0:t.type;return"custom:ultra-freespace-view"===e?"freespace":"sections"===e?"sections":"sidebar"===e||"panel"===e||"masonry"===e?e:!e&&Array.isArray(null==t?void 0:t.sections)?"sections":"masonry"}const Zt=["sections","max_columns","dense_section_placement","top_margin","header","badges"],Qt=["freespace"];const te=["mobile","tablet","desktop","wide"],ee=[0,768,1024,1280,1/0];function ie(t){const e=te.indexOf(t),i=ee[e+1];return`(min-width: ${ee[e]}px)`+(i!==1/0?` and (max-width: ${i-1}px)`:"")}function oe(t){return te.filter(e=>t.includes(e)).map(ie).join(", ")}var se,re;let ne;function ae(){return customElements.get("hui-view")&&"function"==typeof window.loadCardHelpers?Promise.resolve(!0):(ne||(ne=(async()=>{var t,e,i,o,s;try{await Promise.race([customElements.whenDefined("partial-panel-resolver"),new Promise((t,e)=>setTimeout(()=>e(new Error("timeout")),1e4))]);const r=document.createElement("partial-panel-resolver");r.hass={panels:[{url_path:"tmp",component_name:"lovelace"}]},null===(t=r._updateRoutes)||void 0===t||t.call(r),await(null===(s=null===(o=null===(i=null===(e=r.routerOptions)||void 0===e?void 0:e.routes)||void 0===i?void 0:i.tmp)||void 0===o?void 0:o.load)||void 0===s?void 0:s.call(o)),await Promise.race([customElements.whenDefined("hui-view"),new Promise(t=>setTimeout(t,1e4))])}catch(t){}const r=!!customElements.get("hui-view");return r||(ne=void 0),r})()),ne)}async function le(){await ae();const t=window.loadCardHelpers;if("function"!=typeof t)return null;try{return await t()}catch(t){return null}}const de=null!==(se=(re=window).__ucStudioResources)&&void 0!==se?se:re.__ucStudioResources=new Set;async function ce(t){let e;try{e=await t.callWS({type:"lovelace/resources"})}catch(t){return}const i=t.hassUrl?t.hassUrl(""):`${location.origin}/`;await Promise.all((e||[]).map(async t=>{if(!(null==t?void 0:t.url))return;let e;try{e=new URL(t.url,i).toString()}catch(t){return}if(!de.has(e)){de.add(e);try{if("css"===t.type){const t=document.createElement("link");t.rel="stylesheet",t.href=e,document.head.appendChild(t)}else"module"===t.type?await(import(e)):"js"===t.type&&await new Promise(t=>{const i=document.createElement("script");i.src=e,i.onload=()=>t(),i.onerror=()=>t(),document.head.appendChild(i)})}catch(t){console.warn("[UC Studio] could not load resource",e,t)}}}))}async function he(t){var e;const i=[],o=(t.panels||{}).lovelace;i.push({urlPath:null,title:(null==o?void 0:o.title)||"Overview",icon:(null==o?void 0:o.icon)||"mdi:view-dashboard",mode:"yaml"===(null===(e=null==o?void 0:o.config)||void 0===e?void 0:e.mode)?"yaml":"storage",requireAdmin:!1,showInSidebar:!0});try{const e=await t.callWS({type:"lovelace/dashboards/list"});for(const t of e||[])(null==t?void 0:t.url_path)&&i.push({urlPath:t.url_path,title:t.title||t.url_path,icon:t.icon||"mdi:view-dashboard",mode:"yaml"===t.mode?"yaml":"storage",requireAdmin:!!t.require_admin,showInSidebar:!1!==t.show_in_sidebar,id:t.id})}catch(t){}return i}async function pe(t,e,i=!1){try{const o=await t.callWS({type:"lovelace/config",url_path:e,force:i});return o&&"object"==typeof o?o.strategy&&!Array.isArray(o.views)?{kind:"generated"}:{kind:"config",config:o}:{kind:"error",message:"Empty dashboard."}}catch(t){return"config_not_found"===(null==t?void 0:t.code)?{kind:"generated"}:{kind:"error",message:(null==t?void 0:t.message)||"The dashboard could not be loaded."}}}async function ue(t,e,i){await t.callWS({type:"lovelace/config/save",url_path:e,config:i})}function ge(t){return t.startsWith("custom:")?t.slice(7):`hui-${t}-card`}async function me(t,e){var i,o;const s=String((null==e?void 0:e.type)||"");if(!s)return null;const r=ge(s);if(!customElements.get(r)){const t=await le();try{null===(i=null==t?void 0:t.createCardElement)||void 0===i||i.call(t,e)}catch(t){}await Promise.race([customElements.whenDefined(r),new Promise(t=>setTimeout(t,4e3))])}const n=customElements.get(r);if(!n||"function"!=typeof n.getConfigElement)return null;try{const i=await n.getConfigElement();return i?(i.hass=t,null===(o=i.setConfig)||void 0===o||o.call(i,e),i):null}catch(t){return console.warn("[UC Studio] card editor failed for",s,t),null}}async function _e(t,e){var i;const o=ge(e);if(!customElements.get(o)){const t=await le();try{null===(i=null==t?void 0:t.createCardElement)||void 0===i||i.call(t,{type:e})}catch(t){}await Promise.race([customElements.whenDefined(o),new Promise(t=>setTimeout(t,3e3))])}const s=customElements.get(o),r=Object.keys(t.states||{});try{if(null==s?void 0:s.getStubConfig){const i=await s.getStubConfig(t,r,r);return Object.assign(Object.assign({type:e},i||{}),(null==i?void 0:i.type)?{type:i.type}:{})}}catch(t){}return{type:e}}let ve=null;const fe="uc-studio-restore:";function ye(t,e,i=0){var o,s,r;if(!t||i>12)return null;const n=null===(o=t.querySelector)||void 0===o?void 0:o.call(t,e);if(n)return n;const a=Array.from(null!==(r=null===(s=t.querySelectorAll)||void 0===s?void 0:s.call(t,"*"))&&void 0!==r?r:[]);for(const t of a)if(t.shadowRoot){const o=ye(t.shadowRoot,e,i+1);if(o)return o}return null}var be=function(t,e,i,o){var s,r=arguments.length,n=r<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,o);else for(var a=t.length-1;a>=0;a--)(s=t[a])&&(n=(r<3?s(n):r>3?s(e,i,n):s(e,i))||n);return r>3&&n&&Object.defineProperty(e,i,n),n};const we={smartGuides:"ultra-card:freespace:smart-guides",snap:"ultra-card:freespace:snap",canvasLook:"ultra-card:freespace:canvas-look",hoverOutline:"uc-studio:pref:hover-outline",selectOnAdd:"uc-studio:pref:select-on-add"},xe=t=>{var e;try{return"off"!==(null===(e=window.localStorage)||void 0===e?void 0:e.getItem(t))}catch(t){return!0}},$e=()=>{var t,e;try{const i=null===(e=JSON.parse((null===(t=window.localStorage)||void 0===t?void 0:t.getItem(we.canvasLook))||"null"))||void 0===e?void 0:e.style;return"lines"===i||"none"===i?i:"dots"}catch(t){return"dots"}},ke={desktop:"100%",tablet:"834px",phone:"390px"},De="custom:ultra-freespace-view",Ce=[{id:"desktop",icon:"mdi:monitor",label:"Desktop"},{id:"laptop",icon:"mdi:laptop",label:"Laptop"},{id:"tablet",icon:"mdi:tablet",label:"Tablet"},{id:"phone",icon:"mdi:cellphone",label:"Phone"}],Se=[{id:"none",icon:"mdi:cancel",label:"None"},{id:"color",icon:"mdi:palette",label:"Colour"},{id:"gradient",icon:"mdi:gradient-vertical",label:"Gradient"},{id:"image",icon:"mdi:image-outline",label:"Picture"},{id:"css",icon:"mdi:code-braces",label:"Custom"}],Ae=["to bottom","to right","to bottom right","to top right"],Ee={media:{accept:["image/*"],image_upload:!0,clearable:!0}},ze="uc-studio:open",Pe="uc-studio:panel-width",Oe=t=>`uc-studio:draft:${null!=t?t:"_default"}`,qe=t=>`uc-studio:restore:${null!=t?t:"_default"}`,Me=[{type:"tile",icon:"mdi:square-rounded",label:"Tile"},{type:"button",icon:"mdi:gesture-tap-button",label:"Button"},{type:"entities",icon:"mdi:format-list-bulleted",label:"Entities"},{type:"heading",icon:"mdi:format-header-1",label:"Heading"},{type:"markdown",icon:"mdi:language-markdown",label:"Markdown"},{type:"gauge",icon:"mdi:gauge",label:"Gauge"},{type:"sensor",icon:"mdi:chart-bell-curve",label:"Sensor"},{type:"weather-forecast",icon:"mdi:weather-partly-cloudy",label:"Weather"},{type:"thermostat",icon:"mdi:thermostat",label:"Thermostat"},{type:"media-control",icon:"mdi:play-circle",label:"Media"},{type:"picture",icon:"mdi:image",label:"Picture"},{type:"map",icon:"mdi:map",label:"Map"},{type:"history-graph",icon:"mdi:chart-line",label:"History graph"},{type:"area",icon:"mdi:texture-box",label:"Area"},{type:"vertical-stack",icon:"mdi:view-agenda",label:"Vertical stack"},{type:"horizontal-stack",icon:"mdi:view-column",label:"Horizontal stack"},{type:"grid",icon:"mdi:view-grid",label:"Grid"}],Te=(t,e)=>!!t&&!!e&&t.length===e.length&&t.every((t,i)=>t===e[i]),Le=t=>t.join("/");function Re(t){let e=5381;for(let i=0;i<t.length;i++)e=(e<<5)+e+t.charCodeAt(i)|0;return String(e)}function je(t){var e;try{return null!==(e=JSON.stringify(t))&&void 0!==e?e:""}catch(t){return""}}function We(t,e,i={left:4e4}){const o=[];t instanceof Element&&t.shadowRoot&&o.push(...Array.from(t.shadowRoot.children)),"children"in t&&o.push(...Array.from(t.children));for(const t of o){if(i.left--<=0)return;"hui-card"===t.localName&&e.push(t),"svg"!==t.localName&&"style"!==t.localName&&We(t,e,i)}}class Fe extends o.WF{constructor(){var t,e;super(...arguments),this.layout="wide",this.touch="undefined"!=typeof window&&(null!==(e=null===(t=window.matchMedia)||void 0===t?void 0:t.call(window,"(any-pointer: coarse)").matches)&&void 0!==e&&e||navigator.maxTouchPoints>0),this._dashboards=null,this._dash=null,this._load="loading",this._loadError="",this._draft=null,this._published=null,this._review=!1,this._view=0,this._menu=null,this._arrangeOpen=!0,this._fsStale=!1,this._copyFromOpen=!1,this._fsAutoPhone="",this._draftSaveFailed=!1,this._placeAmendUntil=0,this._keysOpen=!1,this._visSection=null,this._dashEdit=null,this._copying=!1,this._users=null,this._mismatch=null,this._fsWatchFor="",this._bgKind=null,this._drop=null,this._ghost=null,this._rowDrop=null,this._cardDrag=null,this._rowDrag=null,this._addDrag=null,this._dropIn=null,this._skipClick=!1,this._bgResolved={},this._bgPending=new Set,this._fs=null,this._layerDrag=null,this._folded=new Set,this._renaming=null,this._inFly=!1,this._childSel=null,this._oldBuilder=!1,this._layersOpen=(()=>{try{return"0"!==localStorage.getItem("uc-studio:layers-open")}catch(t){return!0}})(),this._layersH=(()=>{try{const t=Number(localStorage.getItem("uc-studio:layers-h"));return t>0?t:null}catch(t){return null}})(),this._addToCard=null,this._addToSlot=null,this._partSel=null,this._partHover=null,this._partRect=null,this._partHoverRect=null,this._mapDrag=null,this._mapMoved=!1,this._partDrag=null,this._partHost=null,this._clip=null,this._sel=null,this._hover=null,this._device="desktop",this._preview=!1,this._roomy=!1,this._fly=null,this._sheet=!1,this._sheetH=(()=>{const t=Number(localStorage.getItem("uc-studio:sheet-h"));return t>0?t:null})(),this._sheetDrag=!1,this._code=!1,this._ptab="main",this._modInfo={single:!1,tabs:[]},this._codeText="",this._codeError="",this._haCode=!!customElements.get("ha-code-editor"),this._toast=null,this._publishing=!1,this._conflict=!1,this._selRect=null,this._hoverRect=null,this._addQuery="",this._prefs={smartGuides:xe(we.smartGuides),snap:xe(we.snap),hoverOutline:xe(we.hoverOutline),selectOnAdd:xe(we.selectOnAdd),grid:$e()},this._addFilter="all",this._editor="loading",this._panelWidth=440,this._tight=!1,this._panelUser=!1,this._dragging=!1,this._restorePoints=[],this._history=new et(null),this._publishedJson="",this._cardRefs=[],this._cardRefsFor=void 0,this._cardRefsView=-1,this._aliases=new WeakMap,this._viewEl=null,this._containerEl=null,this._lovelaceFor=void 0,this._handed=null,this._viewFor=-1,this._selEl=null,this._hoverEl=null,this._lastCommitKey="",this._lastCommitAt=0,this._editorEl=null,this._editorKey="",this._editorToken=0,this._editorDraft=void 0,this._editorMountedAt=0,this._lastPanelGesture=0,this._codeFor=void 0,this._codeKey="",this._openToken=0,this._booted=!1,this._onFsState=t=>{var e,i;t.stopPropagation();const o=this._fs,s=t.detail;this._fs=s,this._fsStale=!1;const r=`${null===(e=this._dash)||void 0===e?void 0:e.urlPath}|${this._view}`;if("narrow"===this.layout&&s.editing&&this._fsAutoPhone!==r&&(this._fsAutoPhone=r,"phone"!==s.breakpoint&&this._fsCmd({type:"breakpoint",breakpoint:"phone"})),s.selection.length>1&&(this._arrangeOpen=!0),!this._fsEdit()||!o)return;const n=s.selection[s.selection.length-1],a=4===(null===(i=this._sel)||void 0===i?void 0:i.length)&&"cards"===this._sel[2]?this._sel[3]:void 0;void 0===n?o.selection.length&&void 0!==a&&this._select(null,!1):s.selection.includes(a)||o.selection.join()===s.selection.join()||this._select(["views",this._view,"cards",n],!1)},this._manyLookLabel=t=>{var e;return null!==(e={card_transparent:this._t("ml_clear","No card behind the content"),card_background:this._t("ml_bg","Card colour"),card_border_radius:this._t("ml_radius","Rounded corners"),card_padding:this._t("ml_padding","Space inside"),card_border_width:this._t("ml_border","Outline thickness"),card_border_color:this._t("ml_border_color","Outline colour"),card_shadow_enabled:this._t("ml_shadow","Shadow")}[t.name])&&void 0!==e?e:t.name},this._onFsDropOn=t=>{t.stopPropagation();const e=t.detail,i=R(this._draft,this._cardsPath())||[];e&&i[e.index]&&lt(i[e.target])&&this._showToast({icon:"mdi:subdirectory-arrow-right",text:`${this._t("put_q","Put")} ${this._label(i[e.index])} ${this._t("inside","inside")} ${this._label(i[e.target])}?`,action:this._t("put_inside","Put inside"),run:()=>this._putInside(e.index,e.target)})},this._onCanvasClick=t=>{if(this._preview)return;if(this._menu=null,this._skipClick)return t.preventDefault(),void t.stopPropagation();const e=this._fsEdit();e||(t.preventDefault(),t.stopPropagation());const i=this._pick(t);e&&!i||(i?(this._selEl=i.el,this._select(i.path,!1),"narrow"===this.layout&&requestAnimationFrame(()=>this._reveal(i.el))):this._select(null))},this._swallow=t=>{this._preview||this._fsEdit()||t.stopPropagation()},this._onCanvasMenu=t=>{var e;if(this._preview)return;this._cancelLongPress();const i=t.composedPath().filter(t=>t instanceof HTMLElement);if(this._fsEdit()){if(i.some(t=>/(^|\s)(tb-|toolbar|zoom|canvas-pop|fs-pop)/.test(t.className||"")))return;t.preventDefault(),t.stopPropagation();const o=i.find(t=>"uc-freespace-item"===t.localName),s=null==o?void 0:o.cardIndex;if("number"!=typeof s)return void this._openMenu(t,null);const r=["views",this._view,"cards",s];return(null===(e=this._fs)||void 0===e?void 0:e.selection.includes(s))||this._fsCmd({type:"select",index:s}),this._select(r,!1),void this._openMenu(t,r)}t.preventDefault(),t.stopPropagation();const o=this._pick(t);if(o)return this._selEl=o.el,this._select(o.path,!1),void this._openMenu(t,o.path);this._openMenu(t,null,this._sectionAt(t,i))},this._press=null,this._onPressMove=t=>{const e=this._press;e&&t.pointerId===e.id&&Math.hypot(t.clientX-e.x,t.clientY-e.y)>10&&this._cancelLongPress()},this._cancelLongPress=()=>{this._press&&window.clearTimeout(this._press.timer),this._press=null,window.removeEventListener("pointermove",this._onPressMove,!0),window.removeEventListener("pointerup",this._cancelLongPress,!0),window.removeEventListener("pointercancel",this._cancelLongPress,!0)},this._onCanvasDown=t=>{if(this._startLongPress(t),this._preview||this._fsEdit()||0!==t.button||"touch"===t.pointerType)return;const e=this._dragSlots(),i=t.composedPath(),o=e.find(t=>i.includes(t.el));o&&(this._cardDrag={path:o.path,x:t.clientX,y:t.clientY,active:!1,slots:e},window.addEventListener("pointermove",this._onDragMove,!0),window.addEventListener("pointerup",this._onDragEnd,!0),window.addEventListener("pointercancel",this._onDragEnd,!0))},this._onDragMove=t=>{const e=this._cardDrag;if(!e)return;if(!e.active){if(Math.hypot(t.clientX-e.x,t.clientY-e.y)<8)return;e.active=!0,this._hover=null,this._hoverRect=null}t.preventDefault();const i=this.getBoundingClientRect();this._ghost={x:t.clientX-i.left,y:t.clientY-i.top,label:this._label(R(this._draft,e.path))},this._drop=this._dropAt(t.clientX,t.clientY);const o=this.renderRoot.querySelector(".canvas");if(o){const e=o.getBoundingClientRect();t.clientY<e.top+48?o.scrollBy({top:-14}):t.clientY>e.bottom-48&&o.scrollBy({top:14})}},this._onDragEnd=()=>{window.removeEventListener("pointermove",this._onDragMove,!0),window.removeEventListener("pointerup",this._onDragEnd,!0),window.removeEventListener("pointercancel",this._onDragEnd,!0);const t=this._cardDrag,e=this._drop;this._cardDrag=null,this._drop=null,this._ghost=null,(null==t?void 0:t.active)&&(this._skipClick=!0,window.setTimeout(()=>this._skipClick=!1,0),e&&this._moveCardTo(t.path,e.list,e.index))},this._toggleRoom=()=>{var t,e;if(this._roomy)return void this._restoreSidebar();const i=null!==(e=null===(t=this.hass)||void 0===t?void 0:t.dockedSidebar)&&void 0!==e?e:"docked";if("always_hidden"!==i){try{sessionStorage.setItem(Fe._ROOM_KEY,String(i))}catch(t){}this._dock("always_hidden"),this._roomy=!0}},this._restoreSidebar=()=>{var t;let e=null;try{e=sessionStorage.getItem(Fe._ROOM_KEY),sessionStorage.removeItem(Fe._ROOM_KEY)}catch(t){}e&&!1===this.isConnected?null===(t=document.querySelector("home-assistant"))||void 0===t||t.dispatchEvent(new CustomEvent("hass-dock-sidebar",{detail:{dock:e},bubbles:!0,composed:!0})):e&&this._dock(e),this._roomy=!1},this._onAddMove=t=>{var e;const i=this._addDrag;if(!i)return;if(!i.active){if(Math.hypot(t.clientX-i.x,t.clientY-i.y)<8)return;i.active=!0}t.preventDefault();const o=this.getBoundingClientRect();this._ghost={x:t.clientX-o.left,y:t.clientY-o.top,label:i.label},this._drop=!this._fsEdit()&&this._overCanvas(t.clientX,t.clientY)?this._dropAt(t.clientX,t.clientY,{slots:i.slots,path:null}):null;const s=i.boxes.length&&this._overCanvas(t.clientX,t.clientY)?this._boxUnder(i.boxes,t.clientX,t.clientY):null;(null==s?void 0:s.index)!==(null===(e=this._dropIn)||void 0===e?void 0:e.index)&&(this._dropIn=s)},this._onAddCancel=()=>this._stopAddDrag(),this._onAddEnd=t=>{const e=this._addDrag,i=this._drop,o=this._dropIn;if(this._stopAddDrag(),!(null==e?void 0:e.active))return;if(this._skipClick=!0,window.setTimeout(()=>this._skipClick=!1,0),!this._overCanvas(t.clientX,t.clientY))return;const{clientX:s,clientY:r}=t;e.make().then(t=>{if(this._draft&&(!o||!this._addInside(t,o.index)))if(this._fsEdit()){this._addInto=null;const e=X(this._draft,this._view);this._insertCard(t,e);const i=R(this._draft,e);Array.isArray(i)&&(this._placeAt={index:i.length-1,clientX:s,clientY:r})}else i?this._insertCard(t,i.list,i.index):this._insertCard(t)})},this._placeAt=null,this._onLlEdit=t=>{var e;t.stopPropagation();const i=null===(e=t.detail)||void 0===e?void 0:e.path;!Array.isArray(i)||i.length<2||(this._select(["views",i[0],"cards",i[1]]),"narrow"===this.layout&&(this._sheet=!0))},this._onFsSelect=t=>{var e;const i=null===(e=t.detail)||void 0===e?void 0:e.cardIndex;if("number"!=typeof i||!this._fsEdit())return;const o=["views",this._view,"cards",i];Te(o,this._sel)||this._select(o,!1)},this._onLlDelete=t=>{var e;t.stopPropagation();const i=null===(e=t.detail)||void 0===e?void 0:e.path;!Array.isArray(i)||i.length<2||this._deleteCard(["views",i[0],"cards",i[1]])},this._onCanvasMove=t=>{var e,i,o,s;if(this._preview||"touch"===t.pointerType||this._fsEdit()||(null===(e=this._cardDrag)||void 0===e?void 0:e.active))return;if(!this._prefs.hoverOutline)return;const r=this._pick(t);Te(null!==(i=null==r?void 0:r.path)&&void 0!==i?i:null,this._hover)||(this._hoverEl=null!==(o=null==r?void 0:r.el)&&void 0!==o?o:null,this._hover=null!==(s=null==r?void 0:r.path)&&void 0!==s?s:null,this._placeRings())},this._onCanvasLeave=()=>{this._hover=null,this._hoverEl=null,this._hoverRect=null},this._addInto=null,this._fadePages=()=>{const t=this.renderRoot.querySelector(".pages");t&&(t.classList.toggle("more-left",t.scrollLeft>4),t.classList.toggle("more-right",t.scrollLeft+t.clientWidth<t.scrollWidth-4))},this._onCodeInput=t=>{const e=t.detail;t.stopPropagation();const i=e&&"string"==typeof e.value?e.value:t.target.value;if("string"!=typeof i||i===this._codeText)return;let o;this._codeText=i;try{o=r.Ay.load(i)}catch(t){return void(this._codeError=(null==t?void 0:t.message)||String(t))}o&&"object"==typeof o&&!Array.isArray(o)?this._sel&&"string"!=typeof o.type?this._codeError=this._t("code_need_type",'A card needs a "type" line.'):(this._codeError="",this._sel?this._setCard(this._sel,o,"code"):this._commit(j(this._draft,["views",this._view],o),"soon",`view-code:${this._view}`),this._codeFor=this._draft):this._codeError=this._t("code_need_object",'This needs to be a list of settings, like "type: tile".')},this._bgLabel=t=>{var e;return null!==(e={image:this._t("bg_image","Picture behind the cards"),css:this._t("bg_css","Background (CSS)"),color:this._t("bg_color","Colour"),from:this._t("bg_from","Starts with"),to:this._t("bg_to","Ends with"),direction:this._t("bg_direction","Direction"),opacity:this._t("bg_opacity","How strong the picture shows"),size:this._t("bg_size","Fit"),alignment:this._t("bg_align","Position"),repeat:this._t("bg_repeat","Repeat")}[t.name])&&void 0!==e?e:t.name},this._viewLabel=t=>{var e;return null!==(e={title:this._t("f_title","Page name"),icon:this._t("f_icon","Icon"),path:this._t("f_path","Web address (optional)"),theme:this._t("f_theme","Theme"),max_columns:this._t("f_columns","Most columns side by side"),dense_section_placement:this._t("f_dense","Fill gaps between sections"),subview:this._t("f_subview","Hide from the page tabs (sub page)")}[t.name])&&void 0!==e?e:t.name},this._onPanelGesture=()=>{this._lastPanelGesture=Date.now()},this._onGripDown=t=>{t.preventDefault();const e=t.clientX,i=this._panelWidth;this._dragging=!0;const o=t=>{const o=Math.max(360,.7*this.offsetWidth);this._panelWidth=Math.round(Math.min(o,Math.max(320,i+(e-t.clientX)))),this._panelUser=!0},s=()=>{window.removeEventListener("pointermove",o),window.removeEventListener("pointerup",s),this._dragging=!1;try{localStorage.setItem(Pe,String(this._panelWidth))}catch(t){}this._placeRings()};window.addEventListener("pointermove",o),window.addEventListener("pointerup",s)},this._onKeydown=t=>{var e,i,o;if(!this._dash||"ready"!==this._load||!this.isConnected)return;const s=t.composedPath(),r=s[0]instanceof HTMLButtonElement,n=s.some(t=>{var e;if(!(t instanceof HTMLElement))return!1;const i=t.localName;return"input"===i||"textarea"===i||"select"===i||t.isContentEditable||(null===(e=t.classList)||void 0===e?void 0:e.contains("panel"))||i.endsWith("-dialog")||"ha-dialog"===i}),a=t.metaKey||t.ctrlKey;if(a&&"s"===t.key.toLowerCase())return t.preventDefault(),void(this._dirty&&!this._readOnly&&(this._review=!0));if("Escape"===t.key&&this._review)return void(this._review=!1);const l=t.key.startsWith("Arrow")||"["===t.key||"]"===t.key,d=s.some(t=>t instanceof HTMLElement&&(/^(input|textarea|select)$/.test(t.localName)||t.isContentEditable));if(n&&(!r||!l||d))return;if("Escape"===t.key&&this._menu)return void(this._menu=null);if(this._fsEdit()&&this._containerEl&&s.includes(this._containerEl))return;if(this._fsEdit()&&(null===(e=this._fs)||void 0===e?void 0:e.selection.length)&&!a&&(t.key.startsWith("Arrow")||"["===t.key||"]"===t.key))return t.preventDefault(),void this._fsCmd({type:"key",key:t.key,shiftKey:t.shiftKey,altKey:t.altKey});const c=t.key.toLowerCase();if(a&&"z"===c)t.preventDefault(),t.shiftKey?this._redo():this._undo();else if(a&&"y"===c)t.preventDefault(),this._redo();else if(a&&"d"===c&&this._sel)t.preventDefault(),this._dup(this._sel);else if(a&&"c"===c&&this._sel&&!(null===(i=window.getSelection())||void 0===i?void 0:i.toString()))t.preventDefault(),this._copyCard(this._sel);else if(a&&"v"===c&&(this._clip||(null===(o=this._fs)||void 0===o?void 0:o.canPaste)))t.preventDefault(),this._pasteCard();else if("Tab"!==t.key||a||t.altKey)"?"!==t.key||a?"Delete"!==t.key&&"Backspace"!==t.key||!this._sel?"Escape"===t.key&&this._keysOpen?this._keysOpen=!1:"Escape"===t.key&&(this._fly?this._fly=null:this._sel&&this._select(null)):(t.preventDefault(),this._deleteCard(this._sel)):(t.preventDefault(),this._keysOpen=!this._keysOpen);else{const e=this._refs();if(!e.length)return;t.preventDefault();const i=this._sel?e.findIndex(t=>Te(t.path,this._sel)):-1,o=i<0?t.shiftKey?e.length-1:0:(i+(t.shiftKey?-1:1)+e.length)%e.length;this._select(e[o].path)}},this._onDockSizeDown=t=>{t.preventDefault();const e=t.currentTarget.previousElementSibling,i=t.currentTarget.closest(".panel");if(!e||!i)return;const o=t.clientY,s=e.getBoundingClientRect().height,r=Math.max(160,i.getBoundingClientRect().height-260),n=t=>{this._layersH=Math.round(Math.max(72,Math.min(r,s+t.clientY-o)))},a=()=>{window.removeEventListener("pointermove",n,!0),window.removeEventListener("pointerup",a,!0),window.removeEventListener("pointercancel",a,!0);try{this._layersH&&localStorage.setItem("uc-studio:layers-h",String(this._layersH))}catch(t){}};window.addEventListener("pointermove",n,!0),window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0)}}connectedCallback(){super.connectedCallback(),this._localeUnsub=(0,n.BT)(()=>this.requestUpdate()),this._resizeObs=new ResizeObserver(t=>{var e,i;const o=null!==(i=null===(e=t[0])||void 0===e?void 0:e.contentRect.width)&&void 0!==i?i:this.offsetWidth;if(!o)return;const s=o<720?"narrow":o<1180?"mid":"wide";this.toggleAttribute("tight",o>=1180&&o<1400),this._tight=o>=1180&&o<1400,s!==this.layout&&(this.layout=s,"narrow"!==s&&"layers"===this._fly&&(this._fly=null)),this._placeRings()}),this._resizeObs.observe(this),window.addEventListener("keydown",this._onKeydown,!0);try{const t=Number(localStorage.getItem(Pe));t>=320&&t<=900&&(this._panelWidth=t,this._panelUser=!0)}catch(t){}this._ringTimer=window.setInterval(()=>this._placeRings(),400);try{this._roomy=!!sessionStorage.getItem(Fe._ROOM_KEY)}catch(t){}window.addEventListener("pagehide",this._restoreSidebar)}disconnectedCallback(){var t,e;super.disconnectedCallback(),this._cancelLongPress(),null===(t=this._localeUnsub)||void 0===t||t.call(this),null===(e=this._resizeObs)||void 0===e||e.disconnect(),window.removeEventListener("keydown",this._onKeydown,!0),window.clearInterval(this._ringTimer),window.clearTimeout(this._toastTimer),window.clearTimeout(this._rebuildTimer),window.removeEventListener("pagehide",this._restoreSidebar),this._roomy&&this._restoreSidebar(),this._flushPersist()}willUpdate(t){if("layers"===this._fly&&"narrow"!==this.layout&&(this._fly=null,this._layersOpen=!0),t.has("hass")&&this.hass&&!this._booted&&(this._booted=!0,this._boot()),this._code&&this._draft){const t=this._sel?`c:${Le(this._sel)}`:`v:${this._view}`;this._codeFor===this._draft&&this._codeKey===t||(this._codeFor=this._draft,this._codeKey=t,this._codeText=this._dumpYaml(this._codeTarget()),this._codeError="")}}_keepMenuOnScreen(){var t,e;const i=this._menu,o=this.renderRoot.querySelector(".menu");if(!i||!o)return;const s=o.getBoundingClientRect(),r=o.offsetWidth,n=o.offsetHeight,a=Math.max(8,Math.min(null!==(t=i.cx)&&void 0!==t?t:s.left,window.innerWidth-r-8)),l=Math.max(8,Math.min(null!==(e=i.cy)&&void 0!==e?e:s.top,window.innerHeight-n-8)),d=Math.round(a-s.left),c=Math.round(l-s.top);(d||c)&&(this._menu=Object.assign(Object.assign({},i),{x:i.x+d,y:i.y+c}))}updated(t){var e,i;t.has("_menu")&&this._menu&&this._keepMenuOnScreen(),this._dash&&"ready"===this._load&&(this._syncView(t.has("hass")),this._syncEditor(t.has("hass"))),(t.has("_sel")||t.has("_draft")||t.has("_view")||t.has("_device"))&&requestAnimationFrame(()=>this._placeRings());const o=`${null===(e=this._dash)||void 0===e?void 0:e.urlPath}|${this._view}|${this._fsEdit()}|${this._load}`;o!==this._fsWatchFor&&(this._fsWatchFor=o,this._watchFreeSpace()),(t.has("_view")||t.has("_draft")||t.has("layout"))&&(t.has("_view")&&(null===(i=this.renderRoot.querySelector(".page-tab.active"))||void 0===i||i.scrollIntoView({block:"nearest",inline:"nearest"})),this._fadePages())}_t(t,e){var i,o,s;return(0,n.kg)(`studio.${t}`,null!==(s=null===(o=null===(i=this.hass)||void 0===i?void 0:i.locale)||void 0===o?void 0:o.language)&&void 0!==s?s:"en",e)}_label(t){var e,i,o,s,r;if(!t)return"";if(Z(t.type)){const i=lt(t);return i?this._moduleLabel(i):function(t){var e;for(const e of["card_name","name","title"]){const i=null==t?void 0:t[e];if("string"==typeof i&&i.trim()&&!i.includes("{{"))return i.trim()}const i=[],o=(t,e)=>{if(!(!t||"object"!=typeof t||e>4||i.length>=2)){for(const e of["name","title","module_name"]){const o=t[e];if("string"==typeof o&&o.trim()&&!o.includes("{{")&&o.length<=40){i.includes(o.trim())||i.push(o.trim());break}}Array.isArray(t.modules)&&t.modules.forEach(t=>o(t,e+1))}},s=Array.isArray(null===(e=null==t?void 0:t.layout)||void 0===e?void 0:e.rows)?t.layout.rows:[];for(const t of s)for(const e of Array.isArray(null==t?void 0:t.columns)?t.columns:[])for(const t of Array.isArray(null==e?void 0:e.modules)?e.modules:[])o(t,0);return i.join(", ")}(t)||function(t,e){var i,o;const s=D(t)?t:{},r="string"==typeof s.type?T(s.type):"";for(const t of["name","title","card_name","header"]){const e=s[t];if("string"==typeof e&&e.trim()&&!e.includes("{{")&&!e.includes("[[["))return{name:e.trim(),type:r}}if("custom:ultra-card"===s.type){const t=function(t){const e=[],i=t=>{if(Array.isArray(t))t.forEach(i);else if(D(t)){if("string"==typeof t.type&&"horizontal"!==t.type&&"vertical"!==t.type){const i=T(t.type);e.includes(i)||e.push(i)}for(const e of["rows","columns","modules"])e in t&&i(t[e])}};return i(t),e}(s.layout);return{name:t.length?t.slice(0,3).join(", "):"Ultra Card",type:"Ultra Card"}}const n=function(t){if("string"==typeof t.entity)return t.entity;if(Array.isArray(t.entities))for(const e of t.entities){if("string"==typeof e)return e;if(D(e)&&"string"==typeof e.entity)return e.entity}}(s);if(n){const t=null===(o=null===(i=null==e?void 0:e[n])||void 0===i?void 0:i.attributes)||void 0===o?void 0:o.friendly_name;return{name:"string"==typeof t&&t?t:n,type:r}}return{name:r||"?",type:""}}(t,null===(e=this.hass)||void 0===e?void 0:e.states).name}const n=function(t){if(!t)return"";return((...e)=>{for(const i of e){const e=t[i];if("string"==typeof e&&e.trim())return e.trim()}return""})("card_name","title","name","heading")||("string"==typeof t.entity?t.entity:Q(t.type))}(t);if("string"==typeof t.entity&&n===t.entity){const e=null===(r=null===(s=null===(o=null===(i=this.hass)||void 0===i?void 0:i.states)||void 0===o?void 0:o[t.entity])||void 0===s?void 0:s.attributes)||void 0===r?void 0:r.friendly_name;if("string"==typeof e&&e)return e}return n}_fire(t){this.dispatchEvent(new CustomEvent("studio-open-changed",{detail:{open:t},bubbles:!0,composed:!0}))}async _boot(){const t=await he(this.hass);let e;this._dashboards=t;let i=null;try{const t=new URLSearchParams(location.search),o=t.get("studio");i=t.get("view");const s=sessionStorage.getItem(ze),r=null!=o?o:s;if(null!==r&&(e="_default"===r?null:r),null!==o){t.delete("studio"),t.delete("view");const e=t.toString();history.replaceState(history.state,"",`${location.pathname}${e?`?${e}`:""}`)}}catch(t){}if(void 0!==e){const o=t.find(t=>t.urlPath===e);o&&this._open(o,i)}}_hasLocalDraft(t){try{return!!localStorage.getItem(Oe(t.urlPath))}catch(t){return!1}}async _open(t,e=null){var i,o,s,r;const n=++this._openToken;this._dash=t,this._load="loading",this._loadError="",this._draft=null,this._sel=null,this._hover=null,this._view=0,this._preview=!1,this._code=!1,this._conflict=!1,this._fly=null,this._sheet=!1,this._fire(!0);try{sessionStorage.setItem(ze,null!==(i=t.urlPath)&&void 0!==i?i:"_default")}catch(t){}const[a,,,l]=await Promise.all([ae(),Promise.resolve(null===(s=(o=this.hass).loadFragmentTranslation)||void 0===s?void 0:s.call(o,"lovelace")).catch(()=>{}),ce(this.hass),pe(this.hass,t.urlPath,!1)]);if(n===this._openToken)if("generated"!==l.kind){if("error"===l.kind)return this._load="error",void(this._loadError=l.message);if(!a)return this._load="error",void(this._loadError=this._t("error_no_view","Home Assistant's dashboard code did not load in this tab. Reload the page and try again."));if(this._published=l.config,this._publishedJson=je(l.config),this._history=new et(l.config),this._draft=l.config,this._aliases=new WeakMap,this._restorePoints=this._readRestorePoints(),this._syncRestorePoints(t,n),e){const t=Array.isArray(l.config.views)?l.config.views:[],i=t.findIndex(t=>(null==t?void 0:t.path)===e),o=/^\d+$/.test(e)?Number(e):-1,s=i>=0?i:o;s>=0&&s<t.length&&(this._view=s)}this._load="ready",this._restoreLocalDraft(),this._checkCard(),(null!==(r=window.requestIdleCallback)&&void 0!==r?r:t=>setTimeout(t,1200))(()=>{var t,e,i,o;try{null===(o=null===(i=null===(e=null===(t=customElements.get("ultra-card"))||void 0===t?void 0:t.getConfigElement)||void 0===e?void 0:e.call(t))||void 0===i?void 0:i.catch)||void 0===o||o.call(i,()=>{})}catch(t){}}),window.setTimeout(()=>this._checkCard(),4e3)}else this._load="generated"}_checkCard(){var t;this._mismatch=(t=Vt()).loaded?t.protocol<2?"card-old":t.protocol>2?"studio-old":null:"card-missing"}_close(){this._flushPersist(),this._openToken++,this._teardownView(),this._dash=null,this._draft=null,this._sel=null,this._toast=null;try{sessionStorage.removeItem(ze)}catch(t){}this._fire(!1),he(this.hass).then(t=>{this._dashboards=t})}_renderHome(){var t,e;const i=this._dashboards;return o.qy`
      <div class="home">
        <div class="home-head">
          <div>
            <h2>${this._t("home_title","Your dashboards")}</h2>
            <p>
              ${this._t("home_sub","Pick a dashboard to open it in Studio. You work on a draft, and nothing changes on the real dashboard until you publish.")}
            </p>
          </div>
        </div>
        <div class="gallery">
          ${null===i?[0,1,2].map(()=>o.qy`<div class="skeleton"></div>`):i.map((t,e)=>{var i,s,r;return o.qy`
                    <div class="dash-wrap">
                      ${t.id&&"yaml"!==t.mode&&(null===(s=null===(i=this.hass)||void 0===i?void 0:i.user)||void 0===s?void 0:s.is_admin)?o.qy`<button
                              class="dash-more"
                              title=${this._t("dash_settings","Dashboard settings")}
                              aria-label=${`${this._t("dash_settings","Dashboard settings")}: ${t.title}`}
                              @click=${()=>this._editDash(t)}
                            >
                              <ha-icon icon="mdi:cog-outline"></ha-icon>
                            </button>`:o.s6}
                      <button class="dash" style="--i:${e}" @click=${()=>this._open(t)}>
                        <span class="dash-open">
                          <ha-icon icon="mdi:pencil-ruler" style="--mdc-icon-size:14px"></ha-icon>
                          ${this._t("open","Open")}
                        </span>
                        <div class="dash-art"><ha-icon icon=${t.icon}></ha-icon></div>
                        <div class="dash-body">
                          <div class="dash-title">${t.title}</div>
                          <div class="dash-path">/${null!==(r=t.urlPath)&&void 0!==r?r:"lovelace"}</div>
                          <div class="chips">
                            ${this._hasLocalDraft(t)?o.qy`<span class="chip warn"
                                    ><ha-icon icon="mdi:pencil"></ha-icon
                                    >${this._t("chip_draft","Draft")}</span
                                  >`:o.s6}
                            ${null===t.urlPath?o.qy`<span class="chip accent"
                                    >${this._t("chip_default","Default")}</span
                                  >`:o.s6}
                            ${"yaml"===t.mode?o.qy`<span class="chip"
                                    >${this._t("chip_yaml","YAML file")}</span
                                  >`:o.s6}
                            ${t.requireAdmin?o.qy`<span class="chip"
                                    >${this._t("chip_admin","Admins only")}</span
                                  >`:o.s6}
                            ${t.showInSidebar?o.s6:o.qy`<span class="chip"
                                    >${this._t("chip_hidden","Not in sidebar")}</span
                                  >`}
                          </div>
                        </div>
                      </button>
                    </div>
                  `})}
          ${null!==i&&(null===(e=null===(t=this.hass)||void 0===t?void 0:t.user)||void 0===e?void 0:e.is_admin)?o.qy`<button
                  class="dash dash-new"
                  style="--i:${i.length}"
                  @click=${()=>this._editDash(null)}
                >
                  <ha-icon icon="mdi:plus"></ha-icon>
                  <span>${this._t("dash_new","New dashboard")}</span>
                </button>`:o.s6}
        </div>
      </div>
      <div class="home-dialog">${this._renderDashEdit()}</div>
    `}_editDash(t){var e;this._dashEdit={dash:t,title:null!==(e=null==t?void 0:t.title)&&void 0!==e?e:"",icon:t?t.icon:"mdi:view-dashboard",show_in_sidebar:!t||t.showInSidebar,require_admin:!!t&&t.requireAdmin,sure:!1,busy:!1,error:""}}_renderDashEdit(){const t=this._dashEdit;if(!t)return o.s6;const e=()=>{t.busy||(this._dashEdit=null)},i={title:t.title,icon:t.icon,show_in_sidebar:t.show_in_sidebar,require_admin:t.require_admin},s={title:this._t("dash_name","Name"),icon:this._t("f_icon","Icon"),show_in_sidebar:this._t("dash_sidebar","Show in the sidebar"),require_admin:this._t("dash_admin","Only admins can see it")};return o.qy`
      <div class="review-scrim" @click=${e}></div>
      <div
        class="review"
        role="dialog"
        aria-modal="true"
        aria-label=${t.dash?t.dash.title:this._t("dash_new","New dashboard")}
      >
        <div class="review-head">
          <div class="review-title">
            ${t.dash?this._t("dash_settings","Dashboard settings"):this._t("dash_new","New dashboard")}
          </div>
          ${t.dash?o.qy`<div class="review-sub">/${t.dash.urlPath}</div>`:o.s6}
        </div>
        <div class="review-list dash-form">
          <ha-form
            .hass=${this.hass}
            .data=${i}
            .schema=${[{name:"title",required:!0,selector:{text:{}}},{name:"icon",selector:{icon:{}}},{name:"show_in_sidebar",selector:{boolean:{}}},{name:"require_admin",selector:{boolean:{}}}]}
            .computeLabel=${t=>{var e;return null!==(e=s[t.name])&&void 0!==e?e:t.name}}
            @value-changed=${e=>{var i,o;e.stopPropagation();const s=e.detail.value||{};this._dashEdit=Object.assign(Object.assign({},t),{title:String(null!==(i=s.title)&&void 0!==i?i:""),icon:String(null!==(o=s.icon)&&void 0!==o?o:""),show_in_sidebar:!!s.show_in_sidebar,require_admin:!!s.require_admin})}}
          ></ha-form>
          ${t.error?o.qy`<div class="p-note warn">${t.error}</div>`:o.s6}
          ${t.dash?o.qy`<div class="dash-danger">
                  ${t.sure?o.qy`<p>
                            ${this._t("dash_delete_sure","This removes the dashboard and all its pages for everyone. It cannot be undone.")}
                          </p>
                          <button
                            class="btn danger"
                            ?disabled=${t.busy}
                            @click=${()=>this._removeDash()}
                          >
                            <ha-icon icon="mdi:delete-forever"></ha-icon
                            >${this._t("dash_delete_yes","Yes, remove it")}
                          </button>`:o.qy`<button
                          class="btn"
                          ?disabled=${t.busy}
                          @click=${()=>this._dashEdit=Object.assign(Object.assign({},t),{sure:!0})}
                        >
                          <ha-icon icon="mdi:delete-outline"></ha-icon
                          >${this._t("dash_delete","Remove this dashboard")}
                        </button>`}
                </div>`:o.s6}
        </div>
        <div class="review-foot">
          <button class="btn" ?disabled=${t.busy} @click=${e}>
            ${this._t("cancel","Cancel")}
          </button>
          <button
            class="btn primary"
            ?disabled=${t.busy||!t.title.trim()}
            @click=${()=>this._saveDash()}
          >
            ${t.dash?this._t("save","Save"):this._t("dash_create","Create and open")}
          </button>
        </div>
      </div>
    `}async _saveDash(){var t,e;const i=this._dashEdit;if(!i||i.busy||!i.title.trim())return;this._dashEdit=Object.assign(Object.assign({},i),{busy:!0,error:""});const o={title:i.title.trim(),icon:i.icon||void 0,show_in_sidebar:i.show_in_sidebar,require_admin:i.require_admin};try{if(null===(t=i.dash)||void 0===t?void 0:t.id)return await async function(t,e,i){await t.callWS({type:"lovelace/dashboards/update",dashboard_id:e,title:i.title,icon:i.icon||null,show_in_sidebar:i.show_in_sidebar,require_admin:i.require_admin})}(this.hass,i.dash.id,o),this._dashEdit=null,void(this._dashboards=await he(this.hass));const s=(null!==(e=this._dashboards)&&void 0!==e?e:[]).map(t=>t.urlPath),r=function(t,e){const i=t.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"studio",o=i.includes("-")?i:`dashboard-${i}`;let s=o;for(let t=2;e.includes(s);t++)s=`${o}-${t}`;return s}(o.title,s);await async function(t,e,i){await t.callWS(Object.assign(Object.assign({type:"lovelace/dashboards/create",url_path:e,mode:"storage",title:i.title},i.icon?{icon:i.icon}:{}),{show_in_sidebar:i.show_in_sidebar,require_admin:i.require_admin}))}(this.hass,r,o),await ue(this.hass,r,{title:o.title,views:[{title:this._t("home_page","Home"),type:"sections",sections:[{type:"grid",cards:[]}]}]}),this._dashEdit=null;const n=await he(this.hass);this._dashboards=n;const a=n.find(t=>t.urlPath===r);a&&this._open(a)}catch(t){this._dashEdit=Object.assign(Object.assign({},i),{busy:!1,error:String((null==t?void 0:t.message)||t)})}}async _removeDash(){var t;const e=this._dashEdit;if((null===(t=null==e?void 0:e.dash)||void 0===t?void 0:t.id)&&!e.busy){this._dashEdit=Object.assign(Object.assign({},e),{busy:!0,error:""});try{await async function(t,e){await t.callWS({type:"lovelace/dashboards/delete",dashboard_id:e})}(this.hass,e.dash.id);try{localStorage.removeItem(Oe(e.dash.urlPath))}catch(t){}this._dashEdit=null,this._dashboards=await he(this.hass)}catch(t){this._dashEdit=Object.assign(Object.assign({},e),{busy:!1,error:String((null==t?void 0:t.message)||t)})}}}async _copyGenerated(t){const e=this._dash;if(!e||this._copying)return;this._copying=!0;const i=this._openToken;try{const o=t?{views:[{title:this._t("home_page","Home"),type:"sections",sections:[{type:"grid",cards:[]}]}]}:await async function(t,e=3e4){var i;const o=document.createElement("iframe");o.setAttribute("aria-hidden","true"),o.tabIndex=-1,o.style.cssText="position:fixed;left:-10000px;top:0;width:1280px;height:900px;border:0;visibility:hidden;pointer-events:none",o.src=`/${null!=t?t:"lovelace"}`,document.body.appendChild(o);try{const t=Date.now()+e;for(;Date.now()<t;){await new Promise(t=>setTimeout(t,400));let t=null;try{const e=ye(o.contentDocument,"hui-root");t=null===(i=null==e?void 0:e.lovelace)||void 0===i?void 0:i.config}catch(t){return null}if(t&&Array.isArray(t.views)&&t.views.length){const e=JSON.parse(JSON.stringify(t));return delete e.strategy,e}}return null}finally{o.remove()}}(e.urlPath);if(i!==this._openToken)return;if(!o)return void this._showToast({icon:"mdi:alert-circle",text:this._t("copy_generated_failed","Studio could not copy that layout. Open it in Home Assistant and choose Take control.")});const s={views:[]};this._published=s,this._publishedJson=je(s),this._history=new et(s),this._draft=s,this._aliases=new WeakMap,this._view=0,this._load="ready",this._commit(o,"now"),this._showToast({icon:"mdi:check-circle",text:t?this._t("blank_ready","A blank page is ready. Publish when you want it live."):this._t("copied_ready","Studio copied the layout Home Assistant made. Publish to take control of it.")})}finally{this._copying=!1}}get _dirty(){return!!this._dash&&this._draft!==this._published}get _readOnly(){var t;return"yaml"===(null===(t=this._dash)||void 0===t?void 0:t.mode)}_refs(){return this._cardRefsFor===this._draft&&this._cardRefsView===this._view||(this._cardRefs=this._draft?function(t,e){var i;const o=[],s=null===(i=null==t?void 0:t.views)||void 0===i?void 0:i[e];if(!s||"object"!=typeof s)return o;const r=["views",e];return Array.isArray(s.cards)&&s.cards.forEach((t,e)=>{G(t)&&V(t,[...r,"cards",e],0,void 0,o)}),Array.isArray(s.sections)&&s.sections.forEach((t,e)=>{t&&Array.isArray(t.cards)&&t.cards.forEach((t,i)=>{G(t)&&V(t,[...r,"sections",e,"cards",i],0,e,o)})}),o}(this._draft,this._view):[],this._cardRefsFor=this._draft,this._cardRefsView=this._view),this._cardRefs}_commit(t,e,i="",o=!1){var s;if(!t||t===this._draft)return;const r=Date.now();o&&this._history.canUndo||i&&i===this._lastCommitKey&&r-this._lastCommitAt<900&&this._history.canUndo?this._history.amend(t):this._history.push(t),this._lastCommitKey=i,this._lastCommitAt=r,this._draft=t,this._conflict=!1,"now"===e?(window.clearTimeout(this._rebuildTimer),this._lovelaceFor=void 0):"soon"===e&&(window.clearTimeout(this._rebuildTimer),this._rebuildTimer=window.setTimeout(()=>{this._lovelaceFor=void 0,this.requestUpdate()},280));const n=null===(s=this._viewEl)||void 0===s?void 0:s.lovelace;if("now"!==e&&n&&"object"==typeof n){const e=Object.assign(Object.assign({},t),{views:Array.isArray(t.views)?t.views.map(t=>Object.assign({},t)):t.views});n.config=e,n.rawConfig=e}this._schedulePersist()}_undo(){this._history.canUndo&&this._applyHistory(this._history.undo())}_redo(){this._history.canRedo&&this._applyHistory(this._history.redo())}_applyHistory(t){var e;this._bgKind=null,this._toast=null,this._draft=t,this._lastCommitKey="",this._lovelaceFor=void 0,this._editorDraft=void 0;const i=Array.isArray(null==t?void 0:t.views)?t.views.length:0;this._view>=i&&(this._view=Math.max(0,i-1)),this._sel&&!(null===(e=R(t,this._sel))||void 0===e?void 0:e.type)&&(this._sel=null),this._schedulePersist()}_schedulePersist(){window.clearTimeout(this._persistTimer),this._persistTimer=window.setTimeout(()=>this._flushPersist(),500)}_flushPersist(){window.clearTimeout(this._persistTimer),this._persistTimer=void 0;const t=this._dash;if(t&&"ready"===this._load)try{this._draft===this._published?localStorage.removeItem(Oe(t.urlPath)):localStorage.setItem(Oe(t.urlPath),JSON.stringify({base:Re(this._publishedJson),at:Date.now(),config:this._draft})),this._draftSaveFailed=!1}catch(t){this._draftSaveFailed||(this._draftSaveFailed=!0,this._showToast({icon:"mdi:alert-circle",text:this._t("draft_not_saved","This browser's storage is full, so your draft is only kept while this tab stays open. Publish to keep your changes.")}))}}_restoreLocalDraft(){const t=this._dash;if(!t)return;let e;try{const i=localStorage.getItem(Oe(t.urlPath));e=i?JSON.parse(i):null}catch(t){e=null}if((null==e?void 0:e.config)&&"object"==typeof e.config)if(e.base===Re(this._publishedJson))je(e.config)!==this._publishedJson&&(this._history.push(e.config),this._draft=e.config,this._lovelaceFor=void 0,this._showToast({icon:"mdi:pencil",text:this._t("draft_back","Your unpublished draft is back."),action:this._t("discard","Discard"),run:()=>this._discardDraft()}));else{try{localStorage.removeItem(Oe(t.urlPath))}catch(t){}this._showToast({icon:"mdi:information-outline",text:this._t("draft_stale","This dashboard changed since your last draft, so Studio opened the current version.")})}}_discardDraft(){this._dirty&&(this._history.push(this._published),this._applyHistory(this._published),this._showToast({icon:"mdi:undo",text:this._t("draft_discarded","Draft discarded."),action:this._t("undo","Undo"),run:()=>this._undo()}))}_readRestorePoints(){var t,e;try{const i=localStorage.getItem(qe(null!==(e=null===(t=this._dash)||void 0===t?void 0:t.urlPath)&&void 0!==e?e:null)),o=i?JSON.parse(i):[];return Array.isArray(o)?o.filter(t=>t&&"number"==typeof t.at&&t.config):[]}catch(t){return[]}}async _syncRestorePoints(t,e){const i=await async function(t,e){try{const i=await t.callWS({type:"frontend/get_user_data",key:`${fe}${null!=e?e:"_default"}`}),o=null==i?void 0:i.value;return Array.isArray(o)?o.filter(t=>t&&"number"==typeof t.at&&t.config):[]}catch(t){return null}}(this.hass,t.urlPath);if(!i||e!==this._openToken)return;const o=new Set,s=[...i,...this._restorePoints].filter(t=>!o.has(t.at)&&o.add(t.at)).sort((t,e)=>e.at-t.at).slice(0,5);this._restorePoints=s}_addRestorePoint(t){var e,i,o,s;let r=[{at:Date.now(),config:t},...this._restorePoints].slice(0,5);for(;r.length;)try{localStorage.setItem(qe(null!==(i=null===(e=this._dash)||void 0===e?void 0:e.urlPath)&&void 0!==i?i:null),JSON.stringify(r));break}catch(t){r=r.slice(0,-1)}this._restorePoints=r,async function(t,e,i){let o=i;for(;o.length>1&&JSON.stringify(o).length>15e5;)o=o.slice(0,-1);try{return await t.callWS({type:"frontend/set_user_data",key:`${fe}${null!=e?e:"_default"}`,value:o}),!0}catch(t){return!1}}(this.hass,null!==(s=null===(o=this._dash)||void 0===o?void 0:o.urlPath)&&void 0!==s?s:null,r)}async _publish(t=!1){const e=this._dash;if(e&&this._dirty&&!this._publishing&&!this._readOnly){this._publishing=!0;try{const i=await pe(this.hass,e.urlPath,!0),o="config"===i.kind?je(i.config):"";if(!t&&"config"===i.kind&&o!==this._publishedJson)return void(this._conflict=!0);"config"===i.kind&&this._addRestorePoint(i.config);const s=this._draft;await ue(this.hass,e.urlPath,s),this._published=s,this._publishedJson=je(s),this._conflict=!1,this._flushPersist(),this._showToast({icon:"mdi:check-circle",text:this._t("published","Published. Your dashboard is live.")})}catch(t){this._showToast({icon:"mdi:alert-circle",text:`${this._t("publish_failed","Could not publish")}: ${(null==t?void 0:t.message)||t}`})}finally{this._publishing=!1}}}async _reloadRemote(){const t=this._dash;if(!t)return;const e=await pe(this.hass,t.urlPath,!0);"config"===e.kind&&(this._published=e.config,this._publishedJson=je(e.config),this._history.push(e.config),this._applyHistory(e.config),this._conflict=!1,this._showToast({icon:"mdi:refresh",text:this._t("reloaded","Loaded the current dashboard. Undo brings your draft back.")}))}async _copyYaml(){try{await navigator.clipboard.writeText(this._dumpYaml(this._draft)),this._showToast({icon:"mdi:content-copy",text:this._t("yaml_copied","Dashboard YAML copied.")})}catch(t){this._showToast({icon:"mdi:alert-circle",text:this._t("copy_failed","Could not copy.")})}}_showToast(t){this._toast=t,window.clearTimeout(this._toastTimer),this._toastTimer=window.setTimeout(()=>{this._toast=null},t.action?9e3:4e3)}_isFreeSpace(){var t,e,i;return(null===(i=null===(e=null===(t=this._draft)||void 0===t?void 0:t.views)||void 0===e?void 0:e[this._view])||void 0===i?void 0:i.type)===De}_fsEdit(){return this._isFreeSpace()&&!this._preview}_fsCmd(t){window.dispatchEvent(new CustomEvent("uc-studio-command",{detail:t}))}_watchFreeSpace(){if(window.clearTimeout(this._fsWatch),this._fsStale=!1,!this._fsEdit())return;const t=this._view;this._fsWatch=window.setTimeout(()=>{var e;this._view===t&&this._fsEdit()&&!this._fs&&(null===(e=this._viewEl)||void 0===e?void 0:e.isConnected)&&(this._fsCmd({type:"state"}),window.setTimeout(()=>{this._view===t&&this._fsEdit()&&!this._fs&&(this._fsStale=!0)},1500))},6e3)}_containersFor(t){return(R(this._draft,this._cardsPath())||[]).flatMap((e,i)=>i!==t&&lt(e)?[{index:i,name:this._label(e)}]:[]).slice(0,6)}_oneGroup(t){var e;if(!t||t.selection.length<2)return"";const i=t.layers.filter(e=>t.selection.includes(e.index)),o=(null===(e=i[0])||void 0===e?void 0:e.group)||"";return!o||i.some(t=>t.group!==o)?"":t.layers.filter(t=>t.group===o).length===i.length?o:""}_deleteMany(t){t.length&&(this._commit($t(this._draft,this._cardsPath(),t),"now"),this._sel=null,this._showToast({icon:"mdi:delete",text:`${this._t("deleted","Removed")} ${t.length} ${this._t("cards_word","cards")}`,action:this._t("undo","Undo"),run:()=>this._undo()}))}_renderManyPanel(t,e){const i=[...e.selection],s=e.layers.filter(t=>i.includes(t.index)),r=this._oneGroup(e),n=s.some(t=>t.group),a=s.every(t=>t.hidden),l=s.every(t=>t.locked),d=this._t("group","Group"),c=this._draft.views[this._view],h=(t,i,s,r=!1)=>o.qy`<button
        class="many-act ${r?"danger":""}"
        ?disabled=${!e.editing}
        @click=${s}
      >
        <ha-icon icon=${t}></ha-icon><span>${i}</span>
      </button>`;return o.qy`
      <div class="p-head">
        <div class="p-icon">
          <ha-icon icon=${r?"mdi:group":"mdi:select-multiple"}></ha-icon>
        </div>
        <div class="p-titles">
          <div class="p-name">
            ${r?st(r,d):`${i.length} ${this._t("cards_selected","cards selected")}`}
          </div>
          <div class="crumbs">
            <button @click=${()=>this._select(null)}>
              ${(null==c?void 0:c.title)||`${this._t("page","Page")} ${this._view+1}`}
            </button>
            <ha-icon icon="mdi:chevron-right"></ha-icon>
            <span>
              ${r?`${d} · ${i.length} ${this._t("cards_word","cards")}`:this._t("selection","Selection")}
            </span>
          </div>
        </div>
        <button
          class="ib"
          title=${this._t("close","Close")}
          @click=${()=>{this._fsCmd({type:"deselect"}),this._select(null)}}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      <div class="p-body">
        ${r?o.qy`<label class="many-name">
                <span>${this._t("g_name","Group name")}</span>
                <input
                  .value=${st(r,d)}
                  ?disabled=${!e.editing}
                  @keydown=${t=>{t.stopPropagation(),"Enter"===t.key&&t.target.blur()}}
                  @change=${t=>this._renameGroup(r,t.target.value)}
                />
              </label>`:o.s6}
        <div class="many-acts">
          ${r?h("mdi:ungroup",this._t("m_ungroup","Ungroup"),()=>this._fsCmd({type:"group-set",indices:i,group:null})):h("mdi:group",n?this._t("regroup","Make one group"):this._t("group_btn","Group"),()=>this._fsCmd({type:"group",grouped:!0}))}
          ${h("mdi:content-duplicate",this._t("duplicate","Duplicate"),()=>this._fsCmd({type:"duplicate",indices:i}))}
          ${h(a?"mdi:eye-outline":"mdi:eye-off-outline",a?this._t("l_show","Show"):this._t("hide","Hide"),()=>this._fsCmd({type:"toggle-flag",flag:"hidden",indices:i}))}
          ${h(l?"mdi:lock-open-variant-outline":"mdi:lock-outline",l?this._t("l_unlock","Unlock"):this._t("lock","Lock"),()=>this._fsCmd({type:"toggle-flag",flag:"locked",indices:i}))}
          ${h("mdi:delete-outline",this._t("delete","Remove"),()=>this._deleteMany(i),!0)}
        </div>
        ${this._renderArrange(t)} ${this._renderManyLook(i,!e.editing)}
        <div class="p-note">
          <ha-icon icon="mdi:information-outline"></ha-icon>
          <div>
            ${this._t("many_note","Moving, aligning, hiding and locking here apply to every selected card. Click one card to edit its own settings.")}
          </div>
        </div>
      </div>
    `}_renderManyLook(t,e){var i;const s=this._cardsPath(),r=Dt(this._draft,s,t);if(!r.length)return o.s6;const n=t=>function(t,e,i,o){var s;const r=R(t,e);if(!Array.isArray(r)||!i.length)return;const n=null===(s=r[i[0]])||void 0===s?void 0:s[o];return i.every(t=>{var e;return(null===(e=r[t])||void 0===e?void 0:e[o])===n})?n:void 0}(this._draft,s,r,t),a=t=>{const e=n(t);return"string"==typeof e&&/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(e.trim())?U(e):void 0},l=!0===n("card_transparent"),d=Number(n("card_border_width"))>0,c={card_transparent:l,card_background:a("card_background"),card_border_radius:n("card_border_radius"),card_padding:n("card_padding"),card_border_width:null!==(i=n("card_border_width"))&&void 0!==i?i:0,card_border_color:a("card_border_color"),card_shadow_enabled:!0===n("card_shadow_enabled")},h=t=>({number:{min:0,max:t,step:1,mode:"slider",unit_of_measurement:"px"}}),p=!!customElements.get("ultra-color-picker"),u=t=>p?null:{name:t,selector:{color_rgb:{}}},g=[{name:"card_transparent",selector:{boolean:{}}},...l?[]:[u("card_background"),{name:"card_border_radius",selector:h(48)},{name:"card_border_width",selector:h(8)},...d?[u("card_border_color")]:[],{name:"card_shadow_enabled",selector:{boolean:{}}}],{name:"card_padding",selector:h(48)}].filter(Boolean),m=t=>{const e=n(t);return"string"==typeof e&&e.trim()?e:void 0},_=(t,e)=>{const i="string"==typeof e&&e.trim()?e.trim():void 0;i!==m(t)&&this._commit(Ct(this._draft,s,r,{[t]:i}),"soon",`many-look:${t}`)},v=p&&!l?o.qy`<div class="many-colours">
            <ultra-color-picker
              .hass=${this.hass}
              .label=${this._manyLookLabel({name:"card_background"})}
              .value=${m("card_background")}
              no-state
              ?disabled=${e}
              @value-changed=${t=>{var e;t.stopPropagation(),_("card_background",null===(e=t.detail)||void 0===e?void 0:e.value)}}
            ></ultra-color-picker>
            ${d?o.qy`<ultra-color-picker
                    .hass=${this.hass}
                    .label=${this._manyLookLabel({name:"card_border_color"})}
                    .value=${m("card_border_color")}
                    no-state
                    no-gradients
                    ?disabled=${e}
                    @value-changed=${t=>{var e;t.stopPropagation(),_("card_border_color",null===(e=t.detail)||void 0===e?void 0:e.value)}}
                  ></ultra-color-picker>`:o.s6}
          </div>`:o.s6,f=kt.filter(t=>r.some(e=>{var i;return void 0!==(null===(i=R(this._draft,[...s,e]))||void 0===i?void 0:i[t])}));return o.qy`
      <div class="many-look">
        <div class="many-look-head">
          <span>${this._t("ml_title","Look for all of them")}</span>
          ${f.length?o.qy`<button
                  class="link"
                  ?disabled=${e}
                  @click=${()=>this._commit(Ct(this._draft,s,r,Object.fromEntries(kt.map(t=>[t,void 0]))),"now")}
                >
                  ${this._t("ml_reset","Reset")}
                </button>`:o.s6}
        </div>
        <ha-form
          .hass=${this.hass}
          .data=${c}
          .schema=${g}
          .disabled=${e}
          .computeLabel=${this._manyLookLabel}
          @value-changed=${t=>{var e;t.stopPropagation();const i=null!==(e=t.detail.value)&&void 0!==e?e:{},o={};for(const t of Object.keys(i)){const e=i[t];JSON.stringify(e)!==JSON.stringify(c[t])&&(o[t]="card_background"===t||"card_border_color"===t?Array.isArray(e)?Y(e):void 0:"card_transparent"===t||"card_shadow_enabled"===t?!!e||void 0:"number"==typeof e?e:void 0)}Object.keys(o).length&&this._commit(Ct(this._draft,s,r,o),"soon","many-look")}}
        ></ha-form>
        ${v}
        ${r.length<t.length?o.qy`<div class="hint">
                ${this._t("ml_some","This changes the Ultra Cards in the selection. Other cards keep the look their own settings give them.")}
              </div>`:o.s6}
      </div>
    `}_cardsPath(){return["views",this._view,"cards"]}_groupIndices(t){var e,i;return(null!==(i=null===(e=this._fs)||void 0===e?void 0:e.layers)&&void 0!==i?i:[]).filter(e=>e.group===t).map(t=>t.index)}_toggleFold(t){const e=new Set(this._folded);e.has(t)?e.delete(t):e.add(t),this._folded=e}_dropLayer(){var t,e;const i=this._layerDrag;this._layerDrag=null;const o=this._fs,s=null==i?void 0:i.drop;if(!i||!o||!s)return;const r=this._cardsPath(),n=R(this._draft,r)||[];let a,l=null,d=-1;if("slot"===s.kind?(d=s.card,l=s.slot):"child"===s.kind?(d=s.card,s.inside&&(l=bt(n[d],s.rel)),l||(l=s.rel.slice(0,-1),a=s.rel[s.rel.length-1])):"card"===s.kind&&(s.inside||i.child)&&(d=s.index,l=lt(n[d])?bt(n[d]):null),i.child){if(l&&d>=0){const t=xt(this._draft,r,i.card,i.child,d,l,a);t&&t.config!==this._draft&&(this._commit(t.config,"now"),this._pickChild(d,t.child))}else"card"===s.kind&&s.index===i.card||this._childOut(i.card,i.child);return}const c=i.card;if("group"===s.kind)return void this._fsCmd({type:"group-set",indices:[c],group:s.id});if(l&&d>=0)return void(d!==c&&this._putInside(c,d,l,a));if("card"!==s.kind||s.index===c)return;const h=s.index,p=o.layers.map(t=>t.index),u=p.indexOf(c),g=p.indexOf(h);if(u<0||g<0)return;p.splice(u,1),p.splice(g,0,c),this._fsCmd({type:"reorder",order:p});const m=(null===(t=o.layers.find(t=>t.index===c))||void 0===t?void 0:t.group)||"",_=(null===(e=o.layers.find(t=>t.index===h))||void 0===e?void 0:e.group)||"";m!==_&&this._fsCmd({type:"group-set",indices:[c],group:_||null})}_putInside(t,e,i,o){const s=this._cardsPath(),r=R(this._draft,s)||[],n=this._label(r[t]),a=i?i.slice(0,i.lastIndexOf("modules")):[],l="sections"===a[a.length-2]?a.slice(0,-2):a,d=(l.length?this._moduleLabel(ut(r[e],l)):"")||this._label(r[e]);let c=function(t,e,i,o,s){const r=R(t,e);if(!Array.isArray(r)||i===o||!r[i]||!lt(r[o]))return null;const n=null!=s?s:bt(r[o]);if(!n)return null;const a=_t(r[i]);if(!a.length)return null;const l=R(rt(r[o]),n),d=Array.isArray(l)?l.length:0;let c=yt(t,[...e,o],n,a);return c=W(c,[...e,i]),{config:c,container:i<o?o-1:o,child:[...n,d]}}(this._draft,s,t,e,i);if(c){if(void 0!==o){const t=xt(c.config,s,c.container,c.child,c.container,c.child.slice(0,-1),o);t&&(c=Object.assign(Object.assign({},c),{config:t.config,child:t.child}))}this._commit(c.config,"now"),this._pickChild(c.container,c.child),this._showToast({icon:"mdi:subdirectory-arrow-right",text:`${n} ${this._t("now_inside","is now inside")} ${d}`,action:this._t("undo","Undo"),run:()=>this._undo()})}}_childOut(t,e){const i=this._cardsPath(),o=wt(this._draft,[...i,t],e);if(!o)return;const s=F(o.config,i,"external_card"===(null==(r=o.module)?void 0:r.type)&&r.card_config&&"object"==typeof r.card_config?Object.assign({},r.card_config):{type:"custom:ultra-card",_config_version:2,card_padding:16,layout:{rows:[{id:"row1",columns:[{id:"col1",modules:[r]}]}]}});var r;const n=R(s,i).length-1;this._commit(s,"now"),this._childSel=null,this._select([...i,n]),this._fsEdit()&&this._placeWhenReady(n,void 0,void 0,0)}_deleteChild(t,e){const i=wt(this._draft,[...this._cardsPath(),t],e);i&&(this._commit(i.config,"now"),this._pickChild(t,null),this._showToast({icon:"mdi:delete",text:`${this._t("deleted","Removed")} ${this._moduleLabel(i.module)}`,action:this._t("undo","Undo"),run:()=>this._undo()}))}_pickChild(t,e){const i=[...this._cardsPath(),t];this._fsEdit()&&this._fsCmd({type:"select",index:t}),this._select(i,!1),this._childSel=e,this._partSel=null,this._partHover=null,this._oldBuilder=!1,this._code=!1;const o="card"===this._ptab;null===e||"layout"!==this._ptab&&!o||(this._ptab="main");const s=this._editorEl;s&&null!==e&&(o&&(s.studioTab="general"),s.studioBuilder=!1)}_moduleLabel(t){var e,i,o,s,r;if(!t)return"";const n=t.name||t.title||t.module_name;return"string"==typeof n&&n.trim()?n.trim():"external_card"===t.type?Q(null!==(i=null===(e=t.card_config)||void 0===e?void 0:e.type)&&void 0!==i?i:t.card_type):null!==(s=null===(o=c.find(e=>e.type===t.type))||void 0===o?void 0:o.title)&&void 0!==s?s:String(null!==(r=t.type)&&void 0!==r?r:"")}_moduleIcon(t){var e,i;return"accordion"===(null==t?void 0:t.type)?"mdi:view-agenda-outline":null!==(i=null===(e=c.find(e=>e.type===(null==t?void 0:t.type)))||void 0===e?void 0:e.icon)&&void 0!==i?i:"mdi:puzzle-outline"}_deleteGroup(t){const e=this._groupIndices(t);e.length&&(this._commit($t(this._draft,this._cardsPath(),e),"now"),this._sel=null,this._showToast({icon:"mdi:delete",text:`${this._t("deleted","Removed")} ${st(t,this._t("group","Group"))}`,action:this._t("undo","Undo"),run:()=>this._undo()}))}_renameGroup(t,e){var i,o;this._renaming=null;const s=function(t,e,i){const o=new Set([...e].filter(t=>t&&t!==i)),s=t.trim().slice(0,40)||"Group";if(!o.has(s))return s;let r=2;for(;o.has(`${s} ${r}`);)r++;return`${s} ${r}`}(e,(null!==(o=null===(i=this._fs)||void 0===i?void 0:i.layers)&&void 0!==o?o:[]).map(t=>t.group||""),t);e.trim()&&s!==t&&(this._folded.has(`g:${t}`)&&this._toggleFold(`g:${t}`),this._fsCmd({type:"group-set",indices:this._groupIndices(t),group:s}))}_setBackground(t){var e,i,o;const s=null===(i=null===(e=this._draft)||void 0===e?void 0:e.views)||void 0===i?void 0:i[this._view];if(!s)return;const r={};for(const[e,i]of Object.entries(t||{}))null!=i&&""!==i&&(r[e]=i);const n=null!==(o=this._bgKind)&&void 0!==o?o:B(s.background);let a;if("none"===n?a=void 0:"color"===n?a=Y(r.color):"gradient"===n?a=`linear-gradient(${r.direction||"to bottom"}, ${Y(r.from)}, ${Y(r.to)})`:"css"===n?a="string"==typeof r.css?r.css:void 0:(delete r.css,a=r.image?r:void 0),je(a)===je(s.background))return;const l=Object.assign({},s);void 0===a?delete l.background:l.background=a,this._commit(j(this._draft,["views",this._view],l),"none","bg")}_inSection(t){return 6===t.length&&"sections"===t[2]&&"cards"===t[4]}_haTabs(t){if(null!==this._childSel||!this._inSection(t))return!1;const e=R(this._draft,t);return!!e&&!Z(e.type)}_renderSize(t){var e,i;const s=null!==(i=(null!==(e=R(this._draft,t))&&void 0!==e?e:{}).grid_options)&&void 0!==i?i:{},r=s.columns,n=s.rows,a=[[void 0,this._t("size_auto","Automatic")],[3,"¼"],[4,"⅓"],[6,"½"],[8,"⅔"],[9,"¾"],["full",this._t("size_full","Full")]],l="number"==typeof n?n:2;return o.qy`
      <div class="size-pane">
        <div class="group-title">${this._t("size_width","Width in the section")}</div>
        <div class="chips">
          ${a.map(([e,i])=>o.qy`<button
                class=${r===e||"full"===e&&12===r?"on":""}
                ?disabled=${this._readOnly}
                @click=${()=>this._setGrid(t,{columns:e})}
              >
                ${i}
              </button>`)}
        </div>
        <div class="group-title">${this._t("size_height","Height")}</div>
        <div class="chips">
          <button
            class=${void 0===n||"auto"===n?"on":""}
            ?disabled=${this._readOnly}
            @click=${()=>this._setGrid(t,{rows:void 0})}
          >
            ${this._t("size_auto","Automatic")}
          </button>
          <button
            class=${"number"==typeof n?"on":""}
            ?disabled=${this._readOnly}
            @click=${()=>this._setGrid(t,{rows:l})}
          >
            ${this._t("size_fixed","Fixed")}
          </button>
        </div>
        ${"number"==typeof n?o.qy`<label class="size-rows">
                <input
                  type="range"
                  min="1"
                  max="12"
                  .value=${String(n)}
                  ?disabled=${this._readOnly}
                  @change=${e=>this._setGrid(t,{rows:Number(e.target.value)})}
                />
                <span>${n} ${this._t("size_rows","rows")}</span>
              </label>`:o.s6}
        <div class="hint">
          ${this._t("size_hint","A section is 12 columns wide. Automatic uses the size the card asks for.")}
        </div>
      </div>
    `}_setGrid(t,e){var i;const o=R(this._draft,t);if(!o)return;const s=Object.assign(Object.assign({},null!==(i=o.grid_options)&&void 0!==i?i:{}),e);for(const t of Object.keys(s))void 0===s[t]&&delete s[t];const r=Object.assign({},o);delete r.layout_options,Object.keys(s).length?r.grid_options=s:delete r.grid_options,this._commit(j(this._draft,t,r),"now",`grid:${Le(t)}`)}async _loadUsers(){var t,e;if(!this._users&&(null===(e=null===(t=this.hass)||void 0===t?void 0:t.user)||void 0===e?void 0:e.is_admin))try{const t=await this.hass.callWS({type:"config/auth/list"});this._users=t.filter(t=>!t.system_generated&&!1!==t.is_active).map(t=>({id:String(t.id),name:String(t.name||t.username||t.id)}))}catch(t){this._users=[]}}_renderVisibility(t){var e,i,s,r;this._loadUsers();const n=null!==(e=R(this._draft,t))&&void 0!==e?e:{},a=Array.isArray(n.visibility)?n.visibility:[],l=a.find(t=>"screen"===(null==t?void 0:t.condition)),d=a.find(t=>"user"===(null==t?void 0:t.condition)),c=a.find(t=>"state"===(null==t?void 0:t.condition)&&!t.state_not),h=a.filter(t=>t!==l&&t!==d&&t!==c),p=function(t){if("string"!=typeof t||!t.trim())return null;const e=t.split(",").map(t=>t.trim()),i=[];for(const t of e){const e=te.find(e=>ie(e)===t);if(!e)return null;i.push(e)}return i}(null==l?void 0:l.media_query),u=e=>{const i=[..."screen"in e?[e.screen]:[l],..."user"in e?[e.user]:[d],..."state"in e?[e.state]:[c],...h].filter(Boolean),o=Object.assign({},n);i.length?o.visibility=i:delete o.visibility,this._commit(j(this._draft,t,o),"now",`vis:${Le(t)}`)},g=[["mobile",this._t("vis_phone","Phone")],["tablet",this._t("vis_tablet","Tablet")],["desktop",this._t("vis_desktop","Desktop")],["wide",this._t("vis_wide","Wide screen")]],m=Array.isArray(null==d?void 0:d.users)?d.users:[],_=t=>{var e;const i=null!==(e=this._users)&&void 0!==e?e:[],o=m.length?m:i.map(t=>t.id),s=o.includes(t)?o.filter(e=>e!==t):[...o,t];s.length&&u({user:s.length>=i.length?void 0:{condition:"user",users:s}})},v=this._readOnly;return o.qy`
      <div class="size-pane">
        <div class="group-title">${this._t("vis_screens","Show on these screens")}</div>
        <div class="chips">
          ${g.map(([t,e])=>o.qy`<button
                class=${!p||p.includes(t)?"on":""}
                aria-pressed=${!p||p.includes(t)?"true":"false"}
                ?disabled=${v}
                @click=${()=>(t=>{const e=null!=p?p:te,i=e.includes(t)?e.filter(e=>e!==t):[...e,t];i.length&&u({screen:i.length===te.length?void 0:{condition:"screen",media_query:oe(i)}})})(t)}
              >
                ${e}
              </button>`)}
        </div>
        ${(null===(i=this._users)||void 0===i?void 0:i.length)?o.qy`<div class="group-title">${this._t("vis_people","Show to these people")}</div>
                <div class="chips">
                  ${this._users.map(t=>o.qy`<button
                        class=${!m.length||m.includes(t.id)?"on":""}
                        aria-pressed=${!m.length||m.includes(t.id)?"true":"false"}
                        ?disabled=${v}
                        @click=${()=>_(t.id)}
                      >
                        ${t.name}
                      </button>`)}
                </div>`:o.s6}
        <div class="group-title">${this._t("vis_state","Only when")}</div>
        <ha-form
          .hass=${this.hass}
          .data=${{entity:null!==(s=null==c?void 0:c.entity)&&void 0!==s?s:"",state:null!==(r=null==c?void 0:c.state)&&void 0!==r?r:""}}
          .schema=${[{name:"entity",selector:{entity:{}}},...(null==c?void 0:c.entity)?[{name:"state",selector:{state:{entity_id:c.entity}}}]:[]]}
          .computeLabel=${t=>"entity"===t.name?this._t("vis_entity","This entity"):this._t("vis_is","Is in this state")}
          .disabled=${v}
          @value-changed=${t=>{t.stopPropagation();const e=t.detail.value||{};u({state:e.entity?{condition:"state",entity:e.entity,state:e.entity===(null==c?void 0:c.entity)&&e.state||""}:void 0})}}
        ></ha-form>
        ${h.length?o.qy`<div class="p-note">
                <ha-icon icon="mdi:information-outline"></ha-icon>
                <div>
                  ${h.length}
                  ${this._t("vis_more","more rules are kept. Switch to Code to change them.")}
                </div>
              </div>`:o.s6}
        <div class="hint">
          ${this._t("vis_hint","While you edit, Studio shows every card. The rules work on the dashboard.")}
        </div>
      </div>
    `}_renderSectionVis(){const t=this._visSection;if(null===t)return o.s6;const e=["views",this._view,"sections",t];return R(this._draft,e)?o.qy`
      <div class="review-scrim" @click=${()=>this._visSection=null}></div>
      <div
        class="review"
        role="dialog"
        aria-modal="true"
        aria-label=${this._t("sec_visibility","When this section shows")}
      >
        <div class="review-head">
          <div class="review-title">${this._t("sec_visibility","When this section shows")}</div>
          <div class="review-sub">${this._sectionLabel(t)}</div>
        </div>
        <div class="review-list">${this._renderVisibility(e)}</div>
        <div class="review-foot">
          <button class="btn primary" @click=${()=>this._visSection=null}>
            ${this._t("done","Done")}
          </button>
        </div>
      </div>
    `:o.s6}_renderPageKinds(t){var e,i;const s=Xt(t),r=[["sections","mdi:view-grid-outline",this._t("kind_sections","Sections"),this._t("kind_sections_hint","Cards sit in sections on a grid. Home Assistant's newest layout.")],["masonry","mdi:view-dashboard-variant-outline",this._t("kind_masonry","Masonry"),this._t("kind_masonry_hint","Cards fill columns from top to bottom.")],["sidebar","mdi:page-layout-sidebar-right",this._t("kind_sidebar","Sidebar"),this._t("kind_sidebar_hint","A wide column with a narrow one beside it.")],["panel","mdi:card-outline",this._t("kind_panel","Panel"),this._t("kind_panel_hint","One card fills the whole page. Only the first card shows.")],["freespace","mdi:cursor-move","FreeSpace",this._t("fs_switch_hint","FreeSpace lets you drag and resize cards anywhere. Every card is kept, and Undo brings the old layout back.")]],n=null!==(i=null===(e=r.find(t=>t[0]===s))||void 0===e?void 0:e[3])&&void 0!==i?i:"";return o.qy`
      <div class="page-kinds" role="radiogroup" aria-label=${this._t("layout","Layout")}>
        ${r.map(([t,e,i])=>o.qy`<button
              role="radio"
              aria-checked=${t===s?"true":"false"}
              class=${t===s?"on":""}
              ?disabled=${this._readOnly}
              @click=${()=>this._setPageKind(t)}
            >
              <ha-icon icon=${e}></ha-icon><span>${i}</span>
            </button>`)}
      </div>
      <div class="hint">${n}</div>
    `}_setPageKind(t){var e,i;const o=null===(i=null===(e=this._draft)||void 0===e?void 0:e.views)||void 0===i?void 0:i[this._view];o&&Xt(o)!==t&&("freespace"!==t?(this._sel=null,this._commit(j(this._draft,["views",this._view],function(t,e){if(Xt(t)===e)return t;const i=function(t){const e=Xt(t);if("sections"===e){const e=[];for(const i of Array.isArray(null==t?void 0:t.sections)?t.sections:[])for(const t of Array.isArray(null==i?void 0:i.cards)?i.cards:[])e.push(t);return Array.isArray(null==t?void 0:t.cards)&&e.push(...t.cards),e}const i=Array.isArray(null==t?void 0:t.cards)?t.cards:[];return"freespace"!==e?i.slice():i.map((t,e)=>{var i,o;const s=q(null==t?void 0:t.view_layout).desktop;return{card:t,i:e,y:null!==(i=null==s?void 0:s.y)&&void 0!==i?i:1/0,x:null!==(o=null==s?void 0:s.x)&&void 0!==o?o:0}}).sort((t,e)=>(Math.abs(t.y-e.y)<24?t.x-e.x:t.y-e.y)||t.i-e.i).map(({card:t})=>{if(!t||"object"!=typeof t)return t;const e=Object.assign({},t);return delete e.view_layout,e})}(t),o=Object.assign({},t);for(const t of[...Zt,...Qt])delete o[t];return delete o.cards,"sections"===e?(o.type="sections",o.sections=[{type:"grid",cards:i}]):("masonry"===e?delete o.type:o.type=e,o.cards=i),o}(o,t)),"now"),this._showToast({text:this._t("kind_switched","Layout changed. Every card was kept."),action:this._t("undo","Undo"),run:()=>this._undo()})):this._switchToFreeSpace())}_switchToFreeSpace(){var t,e;const i=null===(e=null===(t=this._draft)||void 0===t?void 0:t.views)||void 0===e?void 0:e[this._view];if(!i||this._isFreeSpace())return;const o=L(i,void 0,this._measureForFreeSpace(i));for(const t of["max_columns","dense_section_placement","top_margin","badges","header"])delete o[t];o.type=De,this._sel=null,this._commit(j(this._draft,["views",this._view],o),"now"),this._showToast({text:this._t("fs_switched","This page is now a FreeSpace page. Drag cards anywhere."),action:this._t("undo","Undo"),run:()=>this._undo()})}_measureForFreeSpace(t){const e=this._viewEl;if(!(null==e?void 0:e.isConnected))return;const i=e.getBoundingClientRect();if(i.width<200)return;const o=[];(Array.isArray(t.cards)?t.cards:[]).forEach((t,e)=>o.push(["views",this._view,"cards",e])),(Array.isArray(t.sections)?t.sections:[]).forEach((t,e)=>{t&&"object"==typeof t&&(Array.isArray(t.cards)?t.cards:[]).forEach((t,i)=>o.push(["views",this._view,"sections",e,"cards",i]))});const s=[];We(this._containerEl,s);const r=new Map;for(const t of s){const e=this._pathOfElement(t);e&&!r.has(Le(e))&&r.set(Le(e),t)}const n=P(z(t),"desktop")/i.width;return o.map(t=>{var e;const o=null===(e=r.get(Le(t)))||void 0===e?void 0:e.getBoundingClientRect();return!o||o.width<4||o.height<4?null:{x:(o.left-i.left)*n,y:Math.max(0,o.top-i.top),w:o.width*n,h:o.height}})}_bgStyle(){var t,e,i,o,s,r,n,a;const l=null!==(o=(null!==(i=null===(e=null===(t=this._draft)||void 0===t?void 0:t.views)||void 0===e?void 0:e[this._view])&&void 0!==i?i:{}).background)&&void 0!==o?o:null===(s=this._draft)||void 0===s?void 0:s.background,d=t=>{if(!t.startsWith("media-source://"))return t;return this._bgResolved[t]||(this._bgPending.has(t)||(this._bgPending.add(t),this.hass.callWS({type:"media_source/resolve_media",media_content_id:t}).then(e=>{(null==e?void 0:e.url)&&(this._bgResolved=Object.assign(Object.assign({},this._bgResolved),{[t]:e.url}))}).catch(()=>{})),null)};if("string"==typeof l&&l){const t=d(l);return t?{background:t.startsWith("media-source")?"":t.replace(/\bfixed\b/g,"")}:{}}if(l&&"object"==typeof l&&l.image){const t="object"==typeof l.image?l.image.media_content_id:l.image,e="string"==typeof t?d(t):null;if(!e)return{};const i={background:`${null!==(r=l.alignment)&&void 0!==r?r:"center"} / ${null!==(n=l.size)&&void 0!==n?n:"cover"} ${null!==(a=l.repeat)&&void 0!==a?a:"no-repeat"} url('${String(e).replace(/'/g,"%27")}')`};return l.opacity&&(i.opacity=""+Number(l.opacity)/100),i}return{}}_makeLovelace(){var t,e,i,o,s;const r=()=>{};return{config:this._draft,rawConfig:this._draft,editMode:this._fsEdit(),ucStudio:!0,urlPath:null!==(e=null===(t=this._dash)||void 0===t?void 0:t.urlPath)&&void 0!==e?e:null,mode:null!==(o=null===(i=this._dash)||void 0===i?void 0:i.mode)&&void 0!==o?o:"storage",locale:null===(s=this.hass)||void 0===s?void 0:s.locale,enableFullEditMode:r,setEditMode:r,saveConfig:async t=>{if(Date.now()<this._placeAmendUntil&&this._history.canUndo)return this._placeAmendUntil=0,void this._commit(t,"now","__place__",!0);this._commit(t,"now")},deleteConfig:async()=>{},showToast:r}}_teardownView(){var t,e;null===(t=this._containerEl)||void 0===t||t.remove(),this._viewEl=null,this._containerEl=null,this._lovelaceFor=void 0,this._handed=null,this._viewFor=-1,this._selEl=null,this._hoverEl=null,null===(e=this._editorEl)||void 0===e||e.remove(),this._editorEl=null,this._editorKey=""}_syncView(t){var e,i;const o=this.renderRoot.querySelector("#frame");if(!(o&&this._draft&&Array.isArray(this._draft.views)&&this._draft.views.length))return;if(!customElements.get("hui-view"))return;if(!this._viewEl){const t=document.createElement("hui-view"),e=customElements.get("hui-view-container")?document.createElement("hui-view-container"):document.createElement("div");e.appendChild(t),this._viewEl=t,this._containerEl=e,this._lovelaceFor=void 0}const s=this._viewEl,r=this._containerEl,n="narrow"===this.layout||"phone"===this._device;(t||s.hass!==this.hass)&&(s.hass=this.hass,r.hass=this.hass),s.narrow!==n&&(s.narrow=n);const a=this._fsEdit();let l=!1;this._fsEditFor!==a&&(this._fsEditFor=a,this._lovelaceFor=void 0,l=!0),this._lovelaceFor!==this._draft&&void 0===this._lovelaceFor&&!l&&this._patchSections()&&(this._lovelaceFor=this._draft,this._handed=this._draft,this._selEl=null,this._hoverEl=null),this._lovelaceFor!==this._draft&&void 0===this._lovelaceFor&&(this._lovelaceFor=this._draft,this._handed=this._draft,this._aliases=new WeakMap,this._selEl=null,this._hoverEl=null,s.lovelace=this._makeLovelace()),this._viewFor!==this._view&&(this._viewFor=this._view,s.index=this._view,this._selEl=null);const d=null!==(e=this._draft.views[this._view])&&void 0!==e?e:{};r.background=null!==(i=d.background)&&void 0!==i?i:this._draft.background,r.theme=d.theme,r.parentNode!==o&&o.appendChild(r)}_patchSections(){const t=this._handed,e=this._draft,i=this._viewEl,o=null==i?void 0:i.lovelace,s=this._view;if(!(t&&e&&t!==e&&i&&o&&this._viewFor===s))return!1;if(this._isFreeSpace())return!1;const r=t.views,n=e.views;if(!Array.isArray(r)||!Array.isArray(n)||r.length!==n.length)return!1;for(const i of new Set([...Object.keys(t),...Object.keys(e)]))if("views"!==i&&t[i]!==e[i])return!1;for(let t=0;t<n.length;t++)if(t!==s&&r[t]!==n[t])return!1;const a=r[s],l=n[s];if(!a||!l||a===l)return!1;for(const t of new Set([...Object.keys(a),...Object.keys(l)]))if("sections"!==t&&a[t]!==l[t])return!1;const d=a.sections,c=l.sections;if(!Array.isArray(d)||!Array.isArray(c)||d.length!==c.length)return!1;const h=[];for(let t=0;t<c.length;t++)d[t]!==c[t]&&h.push(t);if(!h.length||h.length>2)return!1;const p=i._sections;if(!Array.isArray(p)||p.length!==c.length)return!1;if(h.some(t=>{var e;return"hui-section"!==(null===(e=p[t])||void 0===e?void 0:e.localName)||!c[t]||c[t].strategy}))return!1;if("function"!=typeof i._rebuildSection)return!1;const u=Object.assign(Object.assign({},e),{views:n.map(t=>Object.assign({},t))});o.config=u,o.rawConfig=u;for(const t of h)i._rebuildSection(p[t],c[t]);return!0}_pathOfElement(t){var e,i;const o=null==t?void 0:t.config;if(!o||"object"!=typeof o)return null;const s=this._refs(),r=s.find(t=>t.config===o);if(r)return r.path;const n=this._aliases.get(o);if(void 0!==n){const t=s.find(t=>Le(t.path)===n);if(t)return t.path}const a=je(o);return null!==(i=null===(e=s.find(t=>je(t.config)===a))||void 0===e?void 0:e.path)&&void 0!==i?i:null}_elementForPath(t){var e;if(!t||!this._containerEl)return null;const i=[];return We(this._containerEl,i),null!==(e=i.find(e=>Te(this._pathOfElement(e),t)))&&void 0!==e?e:null}_pick(t){const e=[];for(const i of t.composedPath()){if(i===this._containerEl)break;if(i instanceof HTMLElement&&"hui-card"===i.localName){const t=this._pathOfElement(i);t&&e.unshift({path:t,el:i})}}if(!e.length)return null;const i=e.findIndex(t=>Te(t.path,this._sel));return i>=0&&i<e.length-1?e[i+1]:i===e.length-1?e[i]:e[0]}_sectionAt(t,e){var i,o,s,r,n;const a=null===(s=null===(o=null===(i=this._draft)||void 0===i?void 0:i.views)||void 0===o?void 0:o[this._view])||void 0===s?void 0:s.sections;if(!Array.isArray(a)||!a.length)return;const l=[],d=t=>{var e,i;for(const o of null!==(i=null===(e=null==t?void 0:t.querySelectorAll)||void 0===e?void 0:e.call(t,"*"))&&void 0!==i?i:[])"hui-section"===o.localName?l.push(o):o.shadowRoot&&d(o.shadowRoot)};d(null!==(n=null===(r=this._containerEl)||void 0===r?void 0:r.shadowRoot)&&void 0!==n?n:this._containerEl),d(this._containerEl);const c=[...new Set(l)],h=e.find(t=>"hui-section"===t.localName),p=null!=h?h:c.find(e=>{const i=e.getBoundingClientRect();return t.clientX>=i.left&&t.clientX<=i.right&&t.clientY>=i.top});if(!p)return;const u=((t,e)=>{if("number"==typeof(null==t?void 0:t.index))return t.index;const i=a.indexOf(null==t?void 0:t.config);return i>=0?i:e.indexOf(t)})(p,c);return u>=0&&u<a.length?u:void 0}_openMenu(t,e,i){t.preventDefault();const o=this.getBoundingClientRect(),s=e?this._fsEdit()?520:330:void 0!==i?250:230,r={x:Math.max(8,Math.min(t.clientX-o.left,o.width-246)),y:Math.max(8,Math.min(t.clientY-o.top,o.height-s)),path:e,cx:t.clientX,cy:t.clientY};this._menu=void 0===i?r:Object.assign(Object.assign({},r),{section:i})}_openGroupMenu(t,e){t.preventDefault(),t.stopPropagation();const i=this.getBoundingClientRect();this._menu={x:Math.max(8,Math.min(t.clientX-i.left,i.width-246)),y:Math.max(8,Math.min(t.clientY-i.top,i.height-280)),path:null,group:e,cx:t.clientX,cy:t.clientY}}_dragSlots(){const t=[];We(this._containerEl,t);const e=new Set(this._refs().filter(t=>0===t.depth).map(t=>Le(t.path))),i=[],o=new Set;for(const s of t){const t=this._pathOfElement(s);if(!t)continue;const r=Le(t);e.has(r)&&!o.has(r)&&(o.add(r),i.push({path:t,el:s}))}return i}_startLongPress(t){if(this._cancelLongPress(),this._preview||"touch"!==t.pointerType||!t.isPrimary)return;const e=t.composedPath(),i=t.clientX,o=t.clientY,s=window.setTimeout(()=>{var t,s;this._press=null;const r={composedPath:()=>e,clientX:i,clientY:o,target:null!==(t=e[0])&&void 0!==t?t:null,preventDefault:()=>{},stopPropagation:()=>{}};this._onCanvasMenu(r),this._menu&&(null===(s=navigator.vibrate)||void 0===s||s.call(navigator,10),this._skipClick=!0,window.setTimeout(()=>this._skipClick=!1,700))},520);this._press={timer:s,x:i,y:o,id:t.pointerId},window.addEventListener("pointermove",this._onPressMove,!0),window.addEventListener("pointerup",this._cancelLongPress,!0),window.addEventListener("pointercancel",this._cancelLongPress,!0)}_sheetMax(){var t,e;const i=this.getBoundingClientRect(),o=null===(t=this.renderRoot.querySelector(".top"))||void 0===t?void 0:t.getBoundingClientRect(),s=null===(e=this.renderRoot.querySelector(".bottom"))||void 0===e?void 0:e.getBoundingClientRect(),r=s&&s.height?i.bottom-s.top:0;return Math.max(200,i.height-(o?o.bottom-i.top:0)-r-8)}_renderSheetHandle(t){return o.qy`<div
      class="sheet-handle"
      role="separator"
      aria-orientation="horizontal"
      aria-label=${this._t("sheet_resize","Drag to resize")}
      @pointerdown=${e=>this._onSheetDown(e,t)}
    ></div>`}_onSheetDown(t,e){if("narrow"!==this.layout||"mouse"===t.pointerType&&0!==t.button)return;t.preventDefault(),t.stopPropagation();const i=t.currentTarget.parentElement;if(!i)return;const o=i.getBoundingClientRect(),s=t.clientY,r=this._sheetMax();let n=!1,a=o.height;this._sheetDrag=!0;const l=t=>{const e=t.clientY-s;Math.abs(e)>4&&(n=!0),a=Math.max(80,Math.min(r,o.height-e)),this._sheetH=Math.round(a)},d=()=>{window.removeEventListener("pointermove",l,!0),window.removeEventListener("pointerup",d,!0),window.removeEventListener("pointercancel",d,!0),this._sheetDrag=!1,n?a<150?(this._sheetH=Math.round(o.height),"fly"===e?this._fly=null:this._sheet=!1):a>r-48&&(this._sheetH=Math.round(r)):this._sheetH=o.height>=r-4?null:Math.round(r);try{this._sheetH?localStorage.setItem("uc-studio:sheet-h",String(this._sheetH)):localStorage.removeItem("uc-studio:sheet-h")}catch(t){}};window.addEventListener("pointermove",l,!0),window.addEventListener("pointerup",d,!0),window.addEventListener("pointercancel",d,!0)}_dropAt(t,e,i=this._cardDrag){const o=this.renderRoot.querySelector(".canvas-inner");if(!i||!o)return null;const s=o.getBoundingClientRect();let r=null;for(const o of i.slots){if(Te(o.path,i.path)||!o.el.isConnected)continue;const s=o.el.getBoundingClientRect();if(!s.width||!s.height)continue;const n=Math.max(s.left-t,0,t-s.right),a=Math.max(s.top-e,0,e-s.bottom),l=Math.hypot(n,a);(!r||l<r.d)&&(r={path:o.path,r:s,d:l})}if(!r)return null;const{r:n,path:a}=r,l=a.slice(0,-1),d=a[a.length-1],c=i.slots.some(t=>{if(t.path===a||Te(t.path,i.path))return!1;if(Le(t.path.slice(0,-1))!==Le(l))return!1;const e=t.el.getBoundingClientRect();return Math.min(e.bottom,n.bottom)-Math.max(e.top,n.top)>Math.min(e.height,n.height)/2}),h=c?t>n.left+n.width/2:e>n.top+n.height/2,p=c?{top:n.top-s.top,left:(h?n.right+2:n.left-6)-s.left,width:4,height:n.height}:{top:(h?n.bottom+2:n.top-6)-s.top,left:n.left-s.left,width:n.width,height:4};return{list:l,index:d+(h?1:0),rect:p}}_moveCardTo(t,e,i){let o=this._draft;Array.isArray(R(o,e))||(o=j(o,e,[]));const s=function(t,e,i,o){const s={config:t,path:e},r=e.slice(0,-1),n=e[e.length-1],a=R(t,e),l=R(t,i);if("number"!=typeof n||void 0===a||!Array.isArray(l))return s;if(`${i.join("/")}/`.startsWith(`${e.join("/")}/`))return s;let d=Math.max(0,Math.min(l.length,Math.round(o)));if(r.join("/")===i.join("/")){if(d>n&&(d-=1),d===n)return s;const e=l.slice();return e.splice(n,1),e.splice(d,0,a),{config:j(t,i,e),path:[...i,d]}}const c=F(t,i,a,d),h=e.slice(),p=h[i.length];e.length>i.length&&e.slice(0,i.length).join("/")===i.join("/")&&"number"==typeof p&&p>=d&&(h[i.length]=p+1);const u=W(c,h),g=[...i,d],m=g[r.length];return g.length>r.length&&g.slice(0,r.length).join("/")===r.join("/")&&"number"==typeof m&&m>n&&(g[r.length]=m-1),{config:u,path:g}}(o,t,e,i);s.config!==o&&(this._commit(s.config,"now"),this._select(s.path))}_onAddDown(t,e,i){0===t.button&&"touch"!==t.pointerType&&this._draft&&(this._addDrag={make:i,label:e,x:t.clientX,y:t.clientY,active:!1,slots:this._fsEdit()?[]:this._dragSlots(),boxes:this._fsEdit()?this._fsContainerEls():[]},window.addEventListener("pointermove",this._onAddMove,!0),window.addEventListener("pointerup",this._onAddEnd,!0),window.addEventListener("pointercancel",this._onAddCancel,!0))}_fsContainerEls(){var t,e;const i=R(this._draft,this._cardsPath())||[],o=[];let s=4e4;const r=t=>{var e,n;for(const a of null!==(n=null===(e=null==t?void 0:t.querySelectorAll)||void 0===e?void 0:e.call(t,"*"))&&void 0!==n?n:[]){if(s--<=0)return;if("uc-freespace-item"===a.localName){const t=a.cardIndex;"number"==typeof t&&lt(i[t])&&o.push({index:t,el:a})}else a.shadowRoot&&r(a.shadowRoot)}};return r(null!==(e=null===(t=this._containerEl)||void 0===t?void 0:t.shadowRoot)&&void 0!==e?e:this._containerEl),r(this._containerEl),[...new Map(o.map(t=>[t.el,t])).values()]}_boxUnder(t,e,i){var o,s;const r=this.renderRoot.querySelector(".canvas-inner");if(!r)return null;const n=new Set((null!==(s=null===(o=this._fs)||void 0===o?void 0:o.layers)&&void 0!==s?s:[]).filter(t=>t.hidden).map(t=>t.index));for(let o=t.length-1;o>=0;o--){const{index:s,el:a}=t[o];if(n.has(s)||!a.isConnected)continue;const l=a.getBoundingClientRect();if(e<l.left||e>l.right||i<l.top||i>l.bottom)continue;const d=this._rectOf(a,r.getBoundingClientRect()),c=R(this._draft,[...this._cardsPath(),s]);if(d)return{index:s,rect:d,name:this._label(c)}}return null}_fsFull(){return this._isFreeSpace()&&!this._preview}_dock(t){this.dispatchEvent(new CustomEvent("hass-dock-sidebar",{detail:{dock:t},bubbles:!0,composed:!0}))}_overCanvas(t,e){var i;const o=null===(i=this.renderRoot.querySelector(".canvas"))||void 0===i?void 0:i.getBoundingClientRect();return!!o&&t>=o.left&&t<=o.right&&e>=o.top&&e<=o.bottom}_stopAddDrag(){window.removeEventListener("pointermove",this._onAddMove,!0),window.removeEventListener("pointerup",this._onAddEnd,!0),window.removeEventListener("pointercancel",this._onAddCancel,!0),this._addDrag=null,this._drop=null,this._dropIn=null,this._ghost=null}_addInside(t,e){var i,o;const s=[...this._cardsPath(),e],r=R(this._draft,s),n=bt(r),a=_t(t);if(!n||!a.length)return!1;const l=null!==(o=null===(i=R(r,[...nt,...n]))||void 0===i?void 0:i.length)&&void 0!==o?o:0;return this._commit(yt(this._draft,s,n,a),"now"),this._folded=new Set([...this._folded].filter(t=>t!==`c:${e}`)),this._pickChild(e,[...n,l]),this._showToast({icon:"mdi:subdirectory-arrow-right",text:`${this._moduleLabel(a[0])} ${this._t("now_inside","is now inside")} ${this._label(r)}`,action:this._t("undo","Undo"),run:()=>this._undo()}),!0}_placeWhenReady(t,e,i,o){var s,r,n,a;if(null===(s=this._fs)||void 0===s?void 0:s.layers.some(e=>e.index===t)){const o=(null===(r=this._placeAt)||void 0===r?void 0:r.index)===t?this._placeAt:null;return this._placeAt=null,this._prefs.selectOnAdd&&this._fsCmd({type:"select",index:t}),this._placeAmendUntil=Date.now()+1500,void this._fsCmd({type:"place-at",index:t,clientX:null!==(n=null==o?void 0:o.clientX)&&void 0!==n?n:e,clientY:null!==(a=null==o?void 0:o.clientY)&&void 0!==a?a:i})}o>30||window.setTimeout(()=>this._placeWhenReady(t,e,i,o+1),80)}_dropRow(t,e){const i=this._rowDrag;if(this._rowDrag=null,this._rowDrop=null,!i||Te(i,t))return;const o=t[t.length-1];"number"==typeof o&&this._moveCardTo(i,t.slice(0,-1),o+(e?1:0))}_sectionLabel(t){var e,i,o,s;return I(null===(s=null===(o=null===(i=null===(e=this._draft)||void 0===e?void 0:e.views)||void 0===i?void 0:i[this._view])||void 0===o?void 0:o.sections)||void 0===s?void 0:s[t])||`${this._t("section","Section")} ${t+1}`}_moveSection(t,e){const i=J(this._draft,["views",this._view,"sections",t],e);i.config!==this._draft&&this._commit(i.config,"now")}_deleteSection(t){const e=this._sectionLabel(t);this._sel=null,this._commit(W(this._draft,["views",this._view,"sections",t]),"now"),this._showToast({icon:"mdi:delete",text:`${this._t("deleted","Removed")} ${e}`,action:this._t("undo","Undo"),run:()=>this._undo()})}_openBackground(){this._code=!1,this._select(null),this._fly=null,"narrow"===this.layout&&(this._sheet=!0),this.updateComplete.then(()=>{var t;return null===(t=this.renderRoot.querySelector(".bg-group"))||void 0===t?void 0:t.scrollIntoView({block:"start",behavior:"smooth"})})}_dup(t){const e=t[t.length-1];this._fsEdit()&&"number"==typeof e?this._fsCmd({type:"duplicate",index:e}):this._duplicateCard(t)}_select(t,e=!0){Te(t,this._sel)||(this._selEl=e?null:this._selEl,this._childSel=null,this._oldBuilder=!1,this._addToCard=null,this._addToSlot=null,this._partHover=null,"card"===this._ptab&&(this._ptab="main")),this._sel=t,this._hover=null,this._hoverRect=null,t&&"narrow"===this.layout&&(this._sheet=!0,this._fly=null),t||"narrow"!==this.layout||(this._sheet=!1),t&&"mid"===this.layout&&!this._inFly&&(this._fly=null),t&&e&&requestAnimationFrame(()=>{const e=this._elementForPath(t);this._selEl=e,this._reveal(e),this._placeRings()})}_reveal(t){const e=this.renderRoot.querySelector(".canvas");if(!t||!e)return;if("narrow"!==this.layout)return void t.scrollIntoView({block:"nearest",behavior:"smooth"});const i=e.getBoundingClientRect(),o=t.getBoundingClientRect();e.scrollBy({top:o.top-i.top-64,behavior:"smooth"})}_rectOf(t,e){if(!t||!t.isConnected)return null;const i=t.getBoundingClientRect();return i.width||i.height?{top:i.top-e.top,left:i.left-e.left,width:i.width,height:i.height}:null}_placeRings(){var t,e;if(!this._dash||"ready"!==this._load)return;const i=this.renderRoot.querySelector(".canvas-inner");if(!i)return;const o=i.getBoundingClientRect();let s=null;!this._sel||this._preview||this._fsEdit()||((null===(t=this._selEl)||void 0===t?void 0:t.isConnected)&&Te(this._pathOfElement(this._selEl),this._sel)||(this._selEl=this._elementForPath(this._sel)),s=this._rectOf(this._selEl,o));const r=!this._hover||this._preview||Te(this._hover,this._sel)?null:this._rectOf((null===(e=this._hoverEl)||void 0===e?void 0:e.isConnected)?this._hoverEl:this._elementForPath(this._hover),o),n=(t,e)=>t&&e?Math.abs(t.top-e.top)>.5||Math.abs(t.left-e.left)>.5||Math.abs(t.width-e.width)>.5||Math.abs(t.height-e.height)>.5:t!==e;n(s,this._selRect)&&(this._selRect=s),n(r,this._hoverRect)&&(this._hoverRect=r);const a=this._preview?null:this._part(),l=this._preview||!this._sel?null:this._partHover,d=a?this._rectOf(this._partEl(a),o):null,c=l&&Ft(l)!==Ft(a)?this._rectOf(this._partEl(l),o):null;n(d,this._partRect)&&(this._partRect=d),n(c,this._partHoverRect)&&(this._partHoverRect=c)}_setCard(t,e,i){var o;if(!R(this._draft,t)||!e||"object"!=typeof e)return;const s=Le(t);for(const t of this._refs()){const e=Le(t.path);(s===e||s.startsWith(`${e}/`))&&this._aliases.set(t.config,e)}const r=Te(t,this._sel)&&(null===(o=this._selEl)||void 0===o?void 0:o.isConnected)?this._selEl:this._elementForPath(t),n=j(this._draft,t,e);if("editor"===i&&(this._editorDraft=n),r){this._commit(n,"none",`card:${s}`);try{r.config=e}catch(t){this._lovelaceFor=void 0}}else this._commit(n,"now",`card:${s}`)}_parentList(t){const e=t[t.length-1];return"number"!=typeof e?null:{list:t.slice(0,-1),index:e}}_deleteCard(t){if(!this._parentList(t))return;const e=t[t.length-1],i=this._fsEdit()?this._fs:null;if(i&&i.selection.length>1&&i.selection.includes(e))return void this._deleteMany([...i.selection]);if(null!==this._childSel&&Te(t,this._sel))return void this._deleteChild(e,this._childSel);const o=this._label(R(this._draft,t));this._commit(W(this._draft,t),"now"),this._sel=null,this._showToast({icon:"mdi:delete",text:`${this._t("deleted","Removed")} ${o}`,action:this._t("undo","Undo"),run:()=>this._undo()})}_duplicateCard(t){const e=this._parentList(t),i=R(this._draft,t);if(!e||!i)return;const o=JSON.parse(JSON.stringify(i));this._commit(F(this._draft,e.list,o,e.index+1),"now"),this._select([...e.list,e.index+1])}_moveCard(t,e){const i=J(this._draft,t,e);i.config!==this._draft&&(this._commit(i.config,"now"),this._select(i.path))}async _moduleCardConfig(t){await _e(this.hass,"custom:ultra-card");const e=customElements.get("ultra-card");try{if(null==e?void 0:e.getStubConfigForModule)return await e.getStubConfigForModule(t,this.hass)}catch(t){}return{type:"custom:ultra-card",_config_version:2,card_padding:16,layout:{rows:[{id:"row1",columns:[{id:"col1",modules:[{id:`${t}-${Date.now().toString(36)}`,type:t}]}]}]}}}async _addModule(t){if(!this._draft||this._skipClick)return;const e=this._addInto;this._addInto=null;const i=await this._moduleCardConfig(t);this._addIntoCard(i)||(e&&R(this._draft,e.slice(0,-1))?this._insertCard(i,e):this._insertCard(i))}_addIntoCard(t){var e,i;const o=this._addToCard;if(this._addToCard=null,null===o||!this._draft)return!1;const s=[...this._cardsPath(),o],r=R(this._draft,s),n=_t(t),a=null===(e=null==r?void 0:r.layout)||void 0===e?void 0:e.rows;if(!(r&&Z(r.type)&&Array.isArray(a)&&a.length&&n.length))return!1;const l=this._addToSlot;this._addToSlot=null;const d=a.length-1,c=null===(i=a[d])||void 0===i?void 0:i.columns;if(!Array.isArray(c)||!c.length)return!1;const h=c.length-1,p=l&&R(r,l.slice(0,-1))?l:["layout","rows",d,"columns",h,"modules"],u=Array.isArray(R(r,p))?R(r,p).length:0;let g=this._draft;return Array.isArray(R(r,p))||(g=j(g,[...s,...p],[])),n.forEach((t,e)=>g=F(g,[...s,...p],t,u+e)),this._commit(g,"now"),this._fly=null,l?this._select(s,!1):this._pickChild(o,[...p,u]),this._showToast({icon:"mdi:plus",text:`${this._moduleLabel(n[0])} ${this._t("added_to_card","added to the card")}`,action:this._t("undo","Undo"),run:()=>this._undo()}),!0}_hasPro(){var t,e;try{const i=l.xd.checkIntegrationAuth(this.hass);return"pro"===(null===(t=null==i?void 0:i.subscription)||void 0===t?void 0:t.tier)&&"active"===(null===(e=null==i?void 0:i.subscription)||void 0===e?void 0:e.status)}catch(t){return!1}}async _addCard(t){if(!this._draft||this._skipClick)return;const e=this._addInto;this._addInto=null;const i=await _e(this.hass,t);this._addIntoCard(i)||(e&&R(this._draft,e.slice(0,-1))?this._insertCard(i,e):this._insertCard(i))}_insertCard(t,e,i){var o,s;if(!this._draft)return;let r,n=this._draft,a=e?i:void 0;const l=this._sel&&!e?this._parentList(this._sel):null;if(e)r=e,Array.isArray(R(n,r))||(n=j(n,r,[]));else if(l)r=l.list,a=l.index+1;else{const t=null!==(s=null===(o=n.views)||void 0===o?void 0:o[this._view])&&void 0!==s?s:{};!("sections"===t.type||Array.isArray(t.sections))||Array.isArray(t.sections)&&t.sections.length||(n=j(n,["views",this._view,"sections"],[{type:"grid",cards:[]}])),r=X(n,this._view),Array.isArray(R(n,r))||(n=j(n,r,[]))}const d=F(n,r,t,a),c=null!=a?a:R(d,r).length-1;this._commit(d,"now"),this._fly=null,this._prefs.selectOnAdd&&this._select([...r,c]),this._fsEdit()&&3===r.length&&"cards"===r[2]&&this._placeWhenReady(c,void 0,void 0,0)}_addSection(){const t=["views",this._view,"sections"],e=R(this._draft,t),i=Array.isArray(e)?this._draft:j(this._draft,t,[]);this._commit(F(i,t,{type:"grid",cards:[]}),"now")}_setView(t){var e;const i={};for(const[e,o]of Object.entries(t||{}))null!=o&&""!==o&&("subview"===e&&!1===o||"dense_section_placement"===e&&!1===o||(i[e]=o));const o=null!==(e=this._draft.views[this._view])&&void 0!==e?e:{},s=Object.assign({},o);for(const t of this._viewSchema(o))t.name in i?s[t.name]=i[t.name]:delete s[t.name];je(s)!==je(o)&&this._commit(j(this._draft,["views",this._view],s),"soon",`view:${this._view}`)}_addPage(){var t;const e=Array.isArray(null===(t=this._draft)||void 0===t?void 0:t.views)?this._draft.views:[],i={title:`${this._t("page","Page")} ${e.length+1}`,type:"sections",sections:[{type:"grid",cards:[]}]};this._commit(F(this._draft,["views"],i),"now"),this._sel=null,this._view=e.length}_duplicatePage(){const t=this._draft.views[this._view],e=JSON.parse(JSON.stringify(t));delete e.path,e.title&&(e.title=`${e.title} 2`),this._commit(F(this._draft,["views"],e,this._view+1),"now"),this._sel=null,this._view+=1}_movePage(t){const e=J(this._draft,["views",this._view],t);e.config!==this._draft&&(this._commit(e.config,"now"),this._sel=null,this._view=e.path[1])}_deletePage(){var t,e;(null!==(e=null===(t=this._draft.views)||void 0===t?void 0:t.length)&&void 0!==e?e:0)<2||(this._commit(W(this._draft,["views",this._view]),"now"),this._sel=null,this._view=Math.max(0,this._view-1),this._showToast({icon:"mdi:delete",text:this._t("page_deleted","Page removed."),action:this._t("undo","Undo"),run:()=>this._undo()}))}_goView(t){t!==this._view&&(this._view=t,this._bgKind=null,this._menu=null,this._fs=null,this._sel=null,this._hover=null,this._selRect=null,this._hoverRect=null)}async _syncEditor(t){var e,i;const o=this.renderRoot.querySelector("#editor-host"),s=this._sel?R(this._draft,this._sel):null,r=this._childSel,n=s&&r?function(t,e){var i,o,s;const r=ut(t,e),n=null===(o=null===(i=null==t?void 0:t.layout)||void 0===i?void 0:i.rows)||void 0===o?void 0:o[0],a=null===(s=null==n?void 0:n.columns)||void 0===s?void 0:s[0];return r&&n&&a?Object.assign(Object.assign({},t),{layout:Object.assign(Object.assign({},t.layout),{rows:[Object.assign(Object.assign({},n),{columns:[Object.assign(Object.assign({},a),{modules:[r]})]})]})}):null}(s,r):s;if(s&&r&&!n)return void(this._childSel=null);if(!o||!n||this._code)return void(!o&&this._editorEl&&(this._editorEl.remove(),this._editorEl=null,this._editorKey=""));const a=this._sel;if(!a)return;const l=`${Le(a)}|${n.type}|${r?r.join("."):""}`;if(l!==this._editorKey){this._editorKey=l;const t=++this._editorToken;null===(e=this._editorEl)||void 0===e||e.remove(),this._editorEl=null,this._editor="loading",this._editorDraft=this._draft;const i=await me(this.hass,n);if(t!==this._editorToken)return;if(!i)return void(this._editor="none");i.lovelace=this._draft,i.studio=!0,i.studioPart=Ft(this._part()),this._modInfo={single:!1,tabs:[]},["main","layout"].includes(this._ptab)||(i.studioTab=this._ptab),i.addEventListener("uc-studio-module-info",t=>{t.stopPropagation();const e=t.detail||{};if(this._modInfo={single:!!e.single,tabs:Array.isArray(e.tabs)?e.tabs:[]},this._part())return;const i=this._modInfo.single&&this._modInfo.tabs.includes(this._ptab),o="card"===this._ptab&&null===this._childSel&&(this._modInfo.single||this._manyModules(R(this._draft,a)));i||o||["main","layout"].includes(this._ptab)||(this._ptab="main"),null!==this._childSel&&"layout"===this._ptab&&(this._ptab="main")}),i.addEventListener("uc-studio-expand",t=>{t.stopPropagation();const e=Math.round(Math.max(360,Math.min(.62*this.offsetWidth,this.offsetWidth-440))),i=this._panelWidth<e-8;this._panelWidth=i?e:440,i&&"layers"===this._fly&&(this._fly=null),this._placeRings()}),i.addEventListener("config-changed",t=>{var e;t.stopPropagation();const i=null===(e=t.detail)||void 0===e?void 0:e.config;if(i&&this._sel&&l===this._editorKey&&!(this._lastPanelGesture<this._editorMountedAt)){if(r){const t=R(this._draft,this._sel),e=t?function(t,e,i){var o,s,r,n,a,l;const d=null===(l=null===(a=null===(n=null===(r=null===(s=null===(o=null==i?void 0:i.layout)||void 0===o?void 0:o.rows)||void 0===s?void 0:s[0])||void 0===r?void 0:r.columns)||void 0===n?void 0:n[0])||void 0===a?void 0:a.modules)||void 0===l?void 0:l[0];return d&&ut(t,e)?j(t,ct(e),d):null}(t,r,i):null;return void(e&&this._setCard(this._sel,e,"editor"))}this._setCard(this._sel,i,"editor")}}),this._editorEl=i,this._editorMountedAt=Date.now(),this._editor="ready",await this.updateComplete;const o=this.renderRoot.querySelector("#editor-host");return void(t===this._editorToken&&o&&i.parentNode!==o&&o.appendChild(i))}const d=this._editorEl;if(!d)return;d.parentNode!==o&&o.appendChild(d);const c=Ft(this._part());if(d.studioPart!==c&&(d.studioPart=c),t&&(d.hass=this.hass),this._editorDraft!==this._draft){this._editorDraft=this._draft;try{this._editorMountedAt=Date.now(),d.lovelace=this._draft,null===(i=d.setConfig)||void 0===i||i.call(d,n)}catch(t){}}}_dumpYaml(t){try{return r.Ay.dump(null!=t?t:{},{lineWidth:-1,noRefs:!0})}catch(t){return""}}_codeTarget(){var t,e;return this._sel?R(this._draft,this._sel):null===(e=null===(t=this._draft)||void 0===t?void 0:t.views)||void 0===e?void 0:e[this._view]}_viewSchema(t){return[{name:"title",selector:{text:{}}},{name:"icon",selector:{icon:{}}},{name:"path",selector:{text:{}}},{name:"theme",selector:{theme:{}}},..."sections"===(null==t?void 0:t.type)||Array.isArray(null==t?void 0:t.sections)?[{name:"max_columns",selector:{number:{min:1,max:10,mode:"slider"}}},{name:"dense_section_placement",selector:{boolean:{}}}]:[],{name:"subview",selector:{boolean:{}}}]}_bgSchema(t,e){var i;const o=t=>({select:{mode:"dropdown",options:t}});return"css"===t?[{name:"css",selector:{text:{}}}]:"color"===t?[{name:"color",selector:{color_rgb:{}}}]:"gradient"===t?[{name:"from",selector:{color_rgb:{}}},{name:"to",selector:{color_rgb:{}}},{name:"direction",selector:o(Ae)}]:[{name:"image",selector:Ee},...(null===(i=null==e?void 0:e.background)||void 0===i?void 0:i.image)?[{name:"opacity",selector:{number:{min:5,max:100,step:5,mode:"slider"}}},{name:"size",selector:o(["cover","contain","auto"])},{name:"alignment",selector:o(["center","top center","bottom center","top left","top right"])},{name:"repeat",selector:o(["no-repeat","repeat"])}]:[]]}render(){return this._dash?this._renderWorkspace():this._renderHome()}_renderWorkspace(){var t;const e=this._dash;if(!e)return o.qy``;const i="ready"===this._load,s=i&&Array.isArray(null===(t=this._draft)||void 0===t?void 0:t.views)?this._draft.views:[],r="narrow"===this.layout,n=i&&!this._preview&&(!r||this._sheet),a=i&&!this._preview&&!!this._fly,l=i&&(r&&(n||a)||a);return o.qy`
      <div class="ws">
        <div class="head">
          <div class="top">
            <button class="ib" title=${this._t("back","All dashboards")} @click=${this._close}>
              <ha-icon icon="mdi:arrow-left"></ha-icon>
            </button>
            <div class="top-title">
              <ha-icon icon=${e.icon}></ha-icon>
              <span>${e.title}</span>
            </div>
            ${i?o.qy`
                    <span class="brk"></span>
                    <div
                      class="pages"
                      role="tablist"
                      @scroll=${this._fadePages}
                      @wheel=${t=>{const e=t.currentTarget;e.scrollWidth<=e.clientWidth||Math.abs(t.deltaX)>Math.abs(t.deltaY)||(t.preventDefault(),e.scrollLeft+=t.deltaY)}}
                    >
                      ${s.map((t,e)=>o.qy`
                          <button
                            class="page-tab ${e===this._view?"active":""}"
                            role="tab"
                            aria-selected=${e===this._view?"true":"false"}
                            @click=${()=>this._goView(e)}
                          >
                            ${(null==t?void 0:t.icon)?o.qy`<ha-icon icon=${t.icon}></ha-icon>`:o.s6}
                            ${(null==t?void 0:t.title)||((null==t?void 0:t.icon)?"":`${this._t("page","Page")} ${e+1}`)}
                          </button>
                        `)}
                      <button
                        class="ib"
                        title=${this._t("add_page","Add a page")}
                        @click=${this._addPage}
                      >
                        <ha-icon icon="mdi:plus"></ha-icon>
                      </button>
                    </div>
                    <div class="top-tools">
                      <span
                        class="draft ${this._dirty?"dirty":""}"
                        title=${this._dirty?this._t("draft_tip","Only you see these changes until you publish."):this._t("live_tip","Studio matches the live dashboard.")}
                      >
                        <i></i>
                        <span class="wide-only"
                          >${this._dirty?this._t("draft","Draft"):this._t("live","Up to date")}</span
                        >
                      </span>
                      ${r?this._renderUndoRedo():o.s6}
                      <button
                        class="ib ${this._preview?"on":""}"
                        title=${this._preview?this._t("preview_off","Back to editing"):this._t("preview_on","Preview: use the page like it is live")}
                        @click=${()=>{var t;if(!this._preview&&this._isFreeSpace()){const e=null===(t=this._fs)||void 0===t?void 0:t.breakpoint;this._device="phone"===e||"tablet"===e?e:"desktop"}this._preview=!this._preview}}
                      >
                        <ha-icon icon=${this._preview?"mdi:pencil":"mdi:play"}></ha-icon>
                      </button>
                      ${this._readOnly?o.qy`<button class="btn" @click=${this._copyYaml}>
                              <ha-icon icon="mdi:content-copy"></ha-icon>
                              <span class="wide-only">${this._t("copy_yaml","Copy YAML")}</span>
                            </button>`:o.qy`<button
                              class="btn primary"
                              ?disabled=${!this._dirty||this._publishing}
                              @click=${()=>this._review=!0}
                            >
                              <ha-icon
                                class=${this._publishing?"spin":""}
                                icon=${this._publishing?"mdi:loading":"mdi:rocket-launch"}
                              ></ha-icon>
                              ${this._t("publish","Publish")}
                            </button>`}
                    </div>
                  `:o.qy`<div style="flex:1"></div>`}
          </div>
          ${!i||r||this._preview?o.s6:this._renderToolStrip()}
        </div>

        <div class="body">
          ${i?this._renderBody(s,n,a,l):this._renderLoadState()}
          ${this._toast?o.qy`<div class="toast" role="status">
                  ${this._toast.icon?o.qy`<ha-icon icon=${this._toast.icon}></ha-icon>`:o.s6}
                  <span>${this._toast.text}</span>
                  ${this._toast.action?o.qy`<button
                          @click=${()=>{var t;const e=null===(t=this._toast)||void 0===t?void 0:t.run;this._toast=null,null==e||e()}}
                        >
                          ${this._toast.action}
                        </button>`:o.s6}
                </div>`:o.s6}
        </div>

        ${i&&!this._preview?o.qy`<div class="bottom">
                ${this._railButton("layers","mdi:layers-triple",this._t("layers","Layers"))}
                ${this._railButton("add","mdi:plus-box",this._t("add","Add"))}
                <button
                  class="rail-btn ${this._sheet?"on":""}"
                  @click=${()=>{this._fly=null,this._sheet=!this._sheet}}
                >
                  <ha-icon icon="mdi:tune-variant"></ha-icon>${this._sel?this._t("settings","Settings"):this._t("page","Page")}
                </button>
                ${this._railButton("history","mdi:history",this._t("history","History"))}
              </div>`:o.s6}
      </div>
    `}_renderLoadState(){var t;const e=this._dash;if(!e)return o.qy``;const i=`/${null!==(t=e.urlPath)&&void 0!==t?t:"lovelace"}`;return"loading"===this._load?o.qy`<div class="canvas full">
        <div class="canvas-msg">
          <ha-icon class="spin" icon="mdi:loading"></ha-icon>
          <p>${this._t("opening","Opening your dashboard…")}</p>
        </div>
      </div>`:"generated"===this._load?o.qy`<div class="canvas full">
        <div class="canvas-msg">
          <ha-icon icon="mdi:auto-fix"></ha-icon>
          <h3>${this._t("generated_title","Home Assistant builds this dashboard for you")}</h3>
          <p>
            ${this._t("generated_body","It has no saved layout yet. Copy the layout Home Assistant made into Studio, or start from a blank page. Nothing changes until you publish.")}
          </p>
          ${this._readOnly?o.s6:o.qy`<div class="msg-actions">
                  <button
                    class="btn primary"
                    ?disabled=${this._copying}
                    @click=${()=>this._copyGenerated(!1)}
                  >
                    <ha-icon
                      class=${this._copying?"spin":""}
                      icon=${this._copying?"mdi:loading":"mdi:content-copy"}
                    ></ha-icon
                    >${this._copying?this._t("copying","Copying the layout…"):this._t("copy_generated","Copy this layout into Studio")}
                  </button>
                  <button
                    class="btn"
                    ?disabled=${this._copying}
                    @click=${()=>this._copyGenerated(!0)}
                  >
                    <ha-icon icon="mdi:file-outline"></ha-icon
                    >${this._t("start_blank","Start from a blank page")}
                  </button>
                </div>`}
          <a class="link" href=${i}> ${this._t("open_in_ha","Open in Home Assistant")} </a>
        </div>
      </div>`:o.qy`<div class="canvas full">
      <div class="canvas-msg">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <h3>${this._t("error_title","This dashboard could not be opened")}</h3>
        <p>${this._loadError}</p>
        <button class="btn" @click=${()=>this._open(e)}>
          <ha-icon icon="mdi:refresh"></ha-icon>${this._t("retry","Try again")}
        </button>
      </div>
    </div>`}_setPref(t,e){((t,e)=>{var i;try{null===(i=window.localStorage)||void 0===i||i.setItem(t,e?"on":"off")}catch(t){}})(we[t],e),this._prefs=Object.assign(Object.assign({},this._prefs),{[t]:e}),"hoverOutline"!==t||e||(this._hover=null,this._hoverRect=null),this._fsCmd({type:"prefs-changed"})}_renderFsBar(t=!1){var e,i,s,r;const n=null===(e=this._fs)||void 0===e?void 0:e.tools;if(!n||!this._fs||!this._fsEdit()||this._preview)return o.s6;const a=null!==(i=this._fs.breakpoint)&&void 0!==i?i:"desktop",l=(t,e,i,s={})=>o.qy`<button
        class="ft ${s.on?"on":""}"
        title=${e}
        aria-label=${e}
        aria-pressed=${void 0===s.on?o.s6:s.on?"true":"false"}
        ?disabled=${s.disabled}
        @click=${i}
      >
        <ha-icon icon=${t}></ha-icon>${s.text?o.qy`<span>${s.text}</span>`:o.s6}
      </button>`,d="desktop"!==a?o.qy`<span class="ft-sep"></span>
            <div
              class="ft-seg"
              role="radiogroup"
              aria-label=${this._t("fs_bp_mode","Layout for this size")}
            >
              ${l("mdi:monitor",this._t("fs_use_desktop","Use the Desktop layout, shrunk to fit"),()=>this._fsCmd({type:"bp-mode",value:"desktop"}),{on:!this._fs.custom,text:this._t("fs_use_desktop_short","Desktop")})}
              ${l("mdi:pencil",this._t("fs_custom","Arrange this size on its own"),()=>this._fsCmd({type:"bp-mode",value:"custom"}),{on:this._fs.custom,text:this._t("fs_custom_short","Own layout")})}
            </div>`:o.s6,c=o.qy`
      ${l("mdi:grid",this._t("fs_canvas","Canvas: guides, grid and wallpaper"),()=>this._fsCmd({type:"canvas-panel"}),{on:n.canvas})}
      ${l("mdi:keyboard-outline",this._t("fs_shortcuts","Keyboard shortcuts"),()=>this._fsCmd({type:"shortcuts"}),{on:n.shortcuts})}
    `;return(e=>t?o.qy`<span class="tl">${this._t("tools_canvas","Canvas")}</span>
            <div class="tg" role="group" aria-label=${this._t("fs_tools","Canvas tools")}>
              ${e}
            </div>`:o.qy`<div class="fs-bar" role="toolbar" aria-label=${this._t("fs_tools","Canvas tools")}>
            ${e}
          </div>`)(o.qy`
      ${t?o.s6:o.qy`<div
                class="ft-seg"
                role="radiogroup"
                aria-label=${this._t("device","Screen size")}
              >
                ${Ce.map(t=>l(t.icon,this._t(`fs_${t.id}`,t.label),()=>this._fsCmd({type:"breakpoint",breakpoint:t.id}),{on:a===t.id}))}
              </div>
              ${d}
              <span class="ft-sep"></span>`}
      ${n.stacked?o.s6:l("mdi:hand-back-right-outline",this._t("fs_hand","Hand: drag to move around (H or Space)"),()=>this._fsCmd({type:"hand"}),{on:n.hand})}
      ${l("mdi:checkbox-multiple-marked-outline",this._t("fs_multi","Select several: tap cards or drag a box"),()=>this._fsCmd({type:"multi"}),{on:n.multi,disabled:!this._fs.editing})}
      ${n.canZoom?o.qy`<span class="ft-sep"></span>
              ${l("mdi:magnify-minus-outline",this._t("fs_zoom_out","Zoom out"),()=>this._fsCmd({type:"zoom",value:"out"}),{disabled:!n.canZoomOut})}
              <button
                class="ft zoom"
                title=${this._t("fs_zoom_fit","Fit to the window")}
                @click=${()=>this._fsCmd({type:"zoom",value:"fit"})}
              >
                ${n.zoom}%
              </button>
              ${l("mdi:magnify-plus-outline",this._t("fs_zoom_in","Zoom in"),()=>this._fsCmd({type:"zoom",value:"in"}),{disabled:!n.canZoomIn})}`:o.s6}
      ${n.grid?o.qy`<span class="ft-sep"></span> ${l("mdi:magnet",this._t("fs_snap","Snap to grid"),()=>this._fsCmd({type:"snap"}),{on:!!(null===(r=null===(s=this._fs)||void 0===s?void 0:s.prefs)||void 0===r?void 0:r.snap)})}`:o.s6}
      ${"narrow"===this.layout?o.s6:d}
      ${n.copyFrom.length?o.qy`${l("mdi:content-copy",this._t("fs_copy_from","Copy the layout from another size"),()=>this._copyFromOpen=!this._copyFromOpen,{on:this._copyFromOpen,text:this._t("fs_copy_from_short","Copy layout")})}
            ${this._copyFromOpen?n.copyFrom.map(t=>{var e,i,o;const s=Ce.find(e=>e.id===t);return l(null!==(e=null==s?void 0:s.icon)&&void 0!==e?e:"mdi:monitor",this._t("fs_copy_from_one","Copy the {from} layout here").replace("{from}",this._t(`fs_${t}`,null!==(i=null==s?void 0:s.label)&&void 0!==i?i:t)),()=>{this._copyFromOpen=!1,this._fsCmd({type:"copy-from",breakpoint:t})},{text:this._t(`fs_${t}`,null!==(o=null==s?void 0:s.label)&&void 0!==o?o:t)})}):o.s6}`:o.s6}
      ${t||"desktop"===a||this._fs.custom?o.s6:o.qy`<span class="ft-hint"
              >${this._t("fs_phone_hint","Shows the Desktop layout. Pick Own layout to arrange this size.")}</span
            >`}
      ${t?o.qy`<span class="ft-sep"></span>`:o.qy`<span class="ft-grow"></span>`} ${c}
    `)}_renderMismatch(){const t=Vt(),e="card-missing"===this._mismatch?this._t("mismatch_card_missing","Ultra Card is not loaded on this dashboard, so Studio can only show and move cards. Install Ultra Card (HACS or Marketplace), then refresh."):"card-old"===this._mismatch?this._t("mismatch_card_old","Your Ultra Card ({version}) is older than this UC Studio. Update Ultra Card, then refresh, so every Studio tool works.").replace("{version}",t.version||"?"):this._t("mismatch_studio_old","Your Ultra Card ({version}) is newer than this UC Studio. Update Ultra Card Connect, then restart Home Assistant, so every Studio tool works.").replace("{version}",t.version||"?");return o.qy`<div class="banner warn" role="status">
      <ha-icon icon="mdi:update"></ha-icon>
      <span>${e}</span>
      <button class="btn small primary" @click=${()=>window.location.reload()}>
        ${this._t("refresh","Refresh")}
      </button>
    </div>`}_setGridLook(t){var e,i;try{const o=JSON.parse((null===(e=window.localStorage)||void 0===e?void 0:e.getItem(we.canvasLook))||"null")||{};null===(i=window.localStorage)||void 0===i||i.setItem(we.canvasLook,JSON.stringify(Object.assign(Object.assign({},o),{style:t})))}catch(t){}this._prefs=Object.assign(Object.assign({},this._prefs),{grid:t}),this._fsCmd({type:"prefs-changed"})}_renderSettings(t){const e=this._prefs,i=(t,i,s,r)=>o.qy`<label class="pref">
        <ha-icon icon=${i}></ha-icon>
        <span class="pref-text"><b>${s}</b><small>${r}</small></span>
        <ha-switch
          .checked=${e[t]}
          @change=${e=>this._setPref(t,e.target.checked)}
        ></ha-switch>
      </label>`,s=[["dots",this._t("grid_dots","Dots")],["lines",this._t("grid_lines","Lines")],["none",this._t("grid_none","None")]];return o.qy`
      <div class="fly-head"><span>${this._t("settings","Settings")}</span>${t}</div>
      <div class="fly-scroll">
        <div class="add-title">
          <ha-icon icon="mdi:vector-square"></ha-icon
          ><span>${this._t("settings_canvas","Moving and sizing")}</span>
        </div>
        ${i("smartGuides","mdi:arrow-collapse-horizontal",this._t("pref_guides","Alignment guides"),this._t("pref_guides_hint","Lines appear and cards click into place when an edge or centre lines up with another card or the canvas."))}
        ${i("snap","mdi:magnet",this._t("pref_snap","Snap to grid"),this._t("pref_snap_hint","Cards move and resize in grid steps."))}
        <div class="pref">
          <ha-icon icon="mdi:dots-grid"></ha-icon>
          <span class="pref-text"
            ><b>${this._t("pref_grid","Grid on the canvas")}</b
            ><small>${this._t("pref_grid_hint","What the editing grid looks like.")}</small></span
          >
        </div>
        <div class="add-filter">
          ${s.map(([t,i])=>o.qy`<button class=${e.grid===t?"on":""} @click=${()=>this._setGridLook(t)}>
                ${i}
              </button>`)}
        </div>
        <div class="add-title">
          <ha-icon icon="mdi:tune-variant"></ha-icon
          ><span>${this._t("settings_studio","Studio")}</span>
        </div>
        ${i("hoverOutline","mdi:select",this._t("pref_hover","Outline cards under the pointer"),this._t("pref_hover_hint","Shows which card a click will pick."))}
        ${i("selectOnAdd","mdi:cursor-default-click-outline",this._t("pref_select_add","Open settings for new cards"),this._t("pref_select_add_hint","A card you add is selected straight away."))}
        <button class="keys-link" @click=${()=>this._keysOpen=!0}>
          <ha-icon icon="mdi:keyboard-outline"></ha-icon>
          ${this._t("keys_title","Keyboard shortcuts")}
        </button>
        <div class="empty" style="padding:12px 4px;text-align:left">
          ${this._t("settings_note","These are your preferences in this browser. They do not change the dashboard. Guides, snapping and the grid apply to FreeSpace pages.")}
        </div>
      </div>
    `}_setLayersOpen(t){this._layersOpen=t;try{localStorage.setItem("uc-studio:layers-open",t?"1":"0")}catch(t){}}_renderDockLayers(){const t=this._layersOpen,e=this._fsEdit()&&this._fs?this._fs.layers.length:this._refs().length;return o.qy`<div
      class="dock ${t?"":"folded"}"
      style=${this._layersH?`--layers-h:${this._layersH}px`:""}
      @pointerenter=${()=>this._inFly=!0}
      @pointerleave=${()=>this._inFly=!1}
    >
      <button
        class="dock-head"
        aria-expanded=${t?"true":"false"}
        @click=${()=>this._setLayersOpen(!t)}
      >
        <ha-icon class="dock-ic" icon="mdi:layers-triple-outline"></ha-icon>
        <span class="dock-name">${this._t("layers","Layers")}</span>
        <span class="dock-count">${e}</span>
        <ha-icon class="dock-caret" icon="mdi:chevron-down"></ha-icon>
      </button>
      ${t?o.qy`<div class="dock-body">${this._renderFly("layers",!0)}</div>
              <div
                class="dock-size"
                role="separator"
                aria-orientation="horizontal"
                title=${this._t("layers_resize","Drag to make Layers taller or shorter")}
                @pointerdown=${this._onDockSizeDown}
              ></div>`:o.s6}
    </div>`}_toggleFly(t){this._fly=this._fly===t?null:t}_renderUndoRedo(){return o.qy`<button
        class="ib"
        title="${this._t("undo","Undo")} (Ctrl+Z)"
        ?disabled=${!this._history.canUndo}
        @click=${this._undo}
      >
        <ha-icon icon="mdi:undo"></ha-icon>
      </button>
      <button
        class="ib"
        title="${this._t("redo","Redo")} (Ctrl+Shift+Z)"
        ?disabled=${!this._history.canRedo}
        @click=${this._redo}
      >
        <ha-icon icon="mdi:redo"></ha-icon>
      </button>`}_renderScreenSeg(){return o.qy` <div class="seg" role="group" aria-label=${this._t("device","Screen size")}>
      ${this._isFreeSpace()&&!this._preview?Ce.map(t=>{var e,i;return o.qy`
                <button
                  class=${(null!==(i=null===(e=this._fs)||void 0===e?void 0:e.breakpoint)&&void 0!==i?i:"desktop")===t.id?"on":""}
                  title=${this._t(`fs_${t.id}`,t.label)}
                  @click=${()=>this._fsCmd({type:"breakpoint",breakpoint:t.id})}
                >
                  <ha-icon icon=${t.icon}></ha-icon>
                </button>
              `}):["desktop","tablet","phone"].map(t=>o.qy`
                <button
                  class=${this._device===t?"on":""}
                  title=${"desktop"===t?this._t("dev_desktop","Desktop"):"tablet"===t?this._t("dev_tablet","Tablet"):this._t("dev_phone","Phone")}
                  @click=${()=>{this._device=t}}
                >
                  <ha-icon
                    icon=${"desktop"===t?"mdi:monitor":"tablet"===t?"mdi:tablet":"mdi:cellphone"}
                  ></ha-icon>
                </button>
              `)}
    </div>`}_renderToolStrip(){const t=(t,e,i,s,r=!1)=>o.qy`<button
        class="ft ${r?"on":""}"
        data-tool=${t}
        title=${i}
        aria-label=${i}
        @click=${s}
      >
        <ha-icon icon=${e}></ha-icon>
      </button>`;return o.qy`<div class="tools" role="toolbar" aria-label=${this._t("tools","Tools")}>
      <button
        class="btn top-add ${"add"===this._fly?"on":""}"
        title=${this._t("add","Add")}
        aria-expanded=${"add"===this._fly?"true":"false"}
        @click=${()=>this._toggleFly("add")}
      >
        <ha-icon icon="mdi:plus"></ha-icon><span>${this._t("add","Add")}</span>
      </button>
      <span class="tl">${this._t("tools_edit","Edit")}</span>
      <div class="tg" role="group" aria-label=${this._t("tools_edit","Edit")}>
        ${this._renderUndoRedo()}
        ${t("history","mdi:history",this._t("history","History"),()=>this._toggleFly("history"),"history"===this._fly)}
      </div>
      <span class="tl">${this._t("tools_screen","Screen")}</span>
      <div class="tg bare">${this._renderScreenSeg()}</div>
      ${this._renderFsBar(!0)}
      <span class="ft-grow"></span>
      <div class="tg" role="group" aria-label=${this._t("settings","Settings")}>
        ${t("background","mdi:image-outline",this._t("background","Background"),()=>this._openBackground())}
        ${t("room",this._roomy?"mdi:arrow-collapse-horizontal":"mdi:arrow-expand-horizontal",this._roomy?this._t("room_off","Show Home Assistant's sidebar again"):this._t("room_on","More room: hide Home Assistant's sidebar"),this._toggleRoom,this._roomy)}
        ${t("settings","mdi:cog-outline",this._t("settings","Settings"),()=>this._toggleFly("settings"),"settings"===this._fly)}
      </div>
    </div>`}_railButton(t,e,i){return"layers"===t&&"narrow"!==this.layout?o.qy`<button
        class="rail-btn ${this._layersOpen?"on":""}"
        @click=${()=>this._setLayersOpen(!this._layersOpen)}
      >
        <ha-icon icon=${e}></ha-icon>${i}
      </button>`:o.qy`<button
      class="rail-btn ${this._fly===t?"on":""}"
      @click=${()=>{this._fly=this._fly===t?null:t,"narrow"===this.layout&&(this._sheet=!1)}}
    >
      <ha-icon icon=${e}></ha-icon>${i}
    </button>`}_renderBody(t,e,i,s){const r=t.length>0,n=this._sel?R(this._draft,this._sel):null,a=t=>t.top<30,l=t=>t.width<300;return o.qy`
      <div
        class="fly ${i?"":"closed"} ${this._sheetDrag?"sheet-drag":""} ${"add"===this._fly||"layers"===this._fly?"":"at-end"} ${this._ghost?"drag-away":""}"
        style=${this._sheetH?`--sheet-h:${this._sheetH}px`:""}
        aria-hidden=${i?"false":"true"}
        @pointerenter=${()=>this._inFly=!0}
        @pointerleave=${()=>this._inFly=!1}
      >
        ${this._renderSheetHandle("fly")}
        <div class="fly-inner">${this._fly?this._renderFly(this._fly):o.s6}</div>
      </div>

      <div style="flex:1;min-width:0;min-height:0;display:flex;flex-direction:column">
        ${this._conflict?o.qy`<div class="banner">
                <ha-icon icon="mdi:alert"></ha-icon>
                <span
                  >${this._t("conflict","This dashboard was changed somewhere else after you opened it.")}</span
                >
                <button class="btn small" @click=${this._reloadRemote}>
                  ${this._t("conflict_reload","Load that version")}
                </button>
                <button class="btn small primary" @click=${()=>this._publish(!0)}>
                  ${this._t("conflict_overwrite","Publish mine anyway")}
                </button>
              </div>`:o.s6}
        ${this._mismatch?this._renderMismatch():o.s6}
        ${this._fsStale&&!this._mismatch?o.qy`<div class="banner">
                <ha-icon icon="mdi:refresh"></ha-icon>
                <span
                  >${this._t("fs_stale","This page is still running the Ultra Card version from before the update, so some Studio tools are missing here. Refresh the browser to finish updating.")}</span
                >
                <button class="btn small primary" @click=${()=>window.location.reload()}>
                  ${this._t("refresh","Refresh")}
                </button>
              </div>`:o.s6}
        ${this._readOnly?o.qy`<div class="banner">
                <ha-icon icon="mdi:file-code-outline"></ha-icon>
                <span
                  >${this._t("yaml_banner","This dashboard lives in a YAML file, so Studio cannot save it. Edit here, then copy the YAML into your file.")}</span
                >
              </div>`:o.s6}
        ${"narrow"===this.layout?this._renderFsBar():o.s6}
        <div
          class="canvas ${"desktop"===this._device||this._fsFull()?"full":""}"
          @contextmenu=${t=>{t.defaultPrevented||this._preview||!r||this._openMenu(t,null,this._fsEdit()?void 0:this._sectionAt(t,[]))}}
        >
          <div
            class="canvas-inner"
            style="position:relative;min-height:100%;${"narrow"===this.layout&&(e||i)?"padding-bottom:70vh":""}"
          >
            <div
              class="frame-wrap"
              style="--frame-w:${this._fsFull()?"100%":ke[this._device]}"
            >
              <div class="frame-bg" style=${(0,h.W)(this._bgStyle())}></div>
              ${r?o.qy`<div
                      id="frame"
                      class=${this._preview?"":"select"}
                      @click=${{handleEvent:this._onCanvasClick,capture:!0}}
                      @pointerdown=${{handleEvent:t=>{this._onCanvasDown(t),this._swallow(t)},capture:!0}}
                      @pointerup=${{handleEvent:this._swallow,capture:!0}}
                      @mousedown=${{handleEvent:this._swallow,capture:!0}}
                      @mouseup=${{handleEvent:this._swallow,capture:!0}}
                      @touchstart=${{handleEvent:this._swallow,capture:!0,passive:!0}}
                      @touchend=${{handleEvent:this._swallow,capture:!0}}
                      @dblclick=${{handleEvent:this._swallow,capture:!0}}
                      @contextmenu=${{handleEvent:this._onCanvasMenu,capture:!0}}
                      @dragstart=${t=>{this._fsEdit()||this._preview||t.preventDefault()}}
                      @uc-fs-state=${this._onFsState}
                      @uc-fs-drop-on=${this._onFsDropOn}
                      @fs-select-card=${this._onFsSelect}
                      @fs-interaction-start=${this._onFsSelect}
                      @ll-edit-card=${this._onLlEdit}
                      @ll-delete-card=${this._onLlDelete}
                      @keydown=${{handleEvent:this._swallow,capture:!0}}
                      @pointermove=${{handleEvent:this._onCanvasMove,capture:!0}}
                      @pointerleave=${this._onCanvasLeave}
                    ></div>`:o.qy`<div class="canvas-msg">
                      <ha-icon icon="mdi:view-dashboard-outline"></ha-icon>
                      <h3>${this._t("no_pages","This dashboard has no pages yet")}</h3>
                      <button class="btn primary" @click=${this._addPage}>
                        <ha-icon icon="mdi:plus"></ha-icon>${this._t("add_page","Add a page")}
                      </button>
                    </div>`}
            </div>
            ${this._drop?o.qy`<div
                    class="drop-bar"
                    style="top:${this._drop.rect.top}px;left:${this._drop.rect.left}px;width:${this._drop.rect.width}px;height:${this._drop.rect.height}px"
                  ></div>`:o.s6}
            ${this._dropIn?o.qy`<div
                    class="ring drop-in"
                    style="top:${this._dropIn.rect.top}px;left:${this._dropIn.rect.left}px;width:${this._dropIn.rect.width}px;height:${this._dropIn.rect.height}px"
                  >
                    <span class="ring-label"
                      ><ha-icon icon="mdi:subdirectory-arrow-right"></ha-icon>${this._t("drop_inside","Drop inside")}
                      ${this._dropIn.name}</span
                    >
                  </div>`:o.s6}
            ${[[this._partHoverRect,this._partHover,"hover"],[this._partRect,this._part(),"sel"]].map(([t,e,i])=>t&&e?o.qy`<div
                    class="ring part ${null===e.column?"row":"col"} ${i}"
                    style="top:${t.top}px;left:${t.left}px;width:${t.width}px;height:${t.height}px"
                  >
                    <span class="ring-tag">${this._partLabel(e)}</span>
                  </div>`:o.s6)}
            ${this._hoverRect?o.qy`<div
                    class="ring hover"
                    style="top:${this._hoverRect.top}px;left:${this._hoverRect.left}px;width:${this._hoverRect.width}px;height:${this._hoverRect.height}px"
                  ></div>`:o.s6}
            ${this._selRect&&this._sel&&n?o.qy`<div
                    class="ring sel"
                    style="top:${this._selRect.top}px;left:${this._selRect.left}px;width:${this._selRect.width}px;height:${this._selRect.height}px"
                  >
                    ${a(this._selRect)&&l(this._selRect)?o.s6:o.qy`<div
                            class="ring-label ${l(this._selRect)?"below":a(this._selRect)?"inside":""}"
                          >
                            ${this._label(n)}
                          </div>`}
                    <div class="ring-tools ${a(this._selRect)?"below":""}">
                      ${this._cardActions(this._sel)}
                    </div>
                  </div>`:o.s6}
          </div>
        </div>
      </div>

      ${s?o.qy`<div
              class="scrim"
              style="background:transparent"
              @click=${()=>{this._fly=null,"narrow"===this.layout&&(this._sheet=!1)}}
            ></div>`:o.s6}
      ${this._renderMenu()} ${this._renderReview()} ${this._renderKeys()}
      ${this._renderSectionVis()}
      ${this._ghost?o.qy`<div class="ghost" style="left:${this._ghost.x}px;top:${this._ghost.y}px">
              <ha-icon icon="mdi:cursor-move"></ha-icon>${this._ghost.label}
            </div>`:o.s6}

      <div
        class="panel ${e?"":"closed"} ${this._dragging?"dragging":""} ${this._sheetDrag?"sheet-drag":""}"
        style="--panel-w:${this._panelUser?this._panelWidth:Math.min(this._panelWidth,"mid"===this.layout?340:this._tight?372:this._panelWidth)}px;${this._sheetH?`--sheet-h:${this._sheetH}px`:""}"
        @pointerdown=${{handleEvent:this._onPanelGesture,capture:!0}}
        @keydown=${{handleEvent:this._onPanelGesture,capture:!0}}
      >
        <div class="grip" @pointerdown=${this._onGripDown}></div>
        ${this._renderSheetHandle("panel")}
        ${"narrow"!==this.layout&&r?this._renderDockLayers():o.s6}
        ${n?this._renderCardPanel(n):r?this._renderPagePanel(t):o.s6}
      </div>
    `}_renderFsTree(t){const e=new Set,i=[];for(const o of t.layers){const s=o.group||"";if(!s){i.push(...this._fsCardRows(t,o,0));continue}if(e.has(s))continue;e.add(s);const r=t.layers.filter(t=>t.group===s);if(i.push(this._fsGroupRow(t,s,r)),!this._folded.has(`g:${s}`))for(const e of r)i.push(...this._fsCardRows(t,e,1))}return i}_fsGroupRow(t,e,i){var s;const r=i.map(t=>t.index),n=this._folded.has(`g:${e}`),a=null===(s=this._layerDrag)||void 0===s?void 0:s.drop,l=r.length>0&&r.every(e=>t.selection.includes(e)),d=i.every(t=>t.hidden),c=i.every(t=>t.locked),h=()=>{const t=r[r.length-1];this._fsCmd({type:"select-set",indices:r}),void 0!==t&&this._select([...this._cardsPath(),t],!1)};return o.qy`<div
      class="layer fs group ${l?"sel":""} ${"group"===(null==a?void 0:a.kind)&&a.id===e?"drop-in":""}"
      @click=${h}
      @contextmenu=${t=>{h(),this._openGroupMenu(t,e)}}
      data-drop="group"
      data-group=${e}
      @dragover=${t=>{const e=this._layerDrag;e&&!e.child&&(t.preventDefault(),this._layerOver(t.currentTarget,t.clientY))}}
      @drop=${t=>{t.preventDefault(),this._dropLayer()}}
    >
      <button
        class="ib small caret"
        title=${n?this._t("expand","Expand"):this._t("collapse","Collapse")}
        @click=${t=>{t.stopPropagation(),this._toggleFold(`g:${e}`)}}
      >
        <ha-icon icon=${n?"mdi:chevron-right":"mdi:chevron-down"}></ha-icon>
      </button>
      <ha-icon class="kind-ic" icon="mdi:group"></ha-icon>
      <span class="l-text">
        ${this._renaming===e?o.qy`<input
                class="l-rename"
                .value=${st(e,this._t("group","Group"))}
                @click=${t=>t.stopPropagation()}
                @keydown=${t=>{t.stopPropagation(),"Enter"===t.key&&this._renameGroup(e,t.target.value),"Escape"===t.key&&(this._renaming=null)}}
                @blur=${t=>{this._renaming===e&&this._renameGroup(e,t.target.value)}}
              />`:o.qy`<span
                class="l-name"
                @dblclick=${i=>{i.stopPropagation(),t.editing&&(this._renaming=e)}}
                >${st(e,this._t("group","Group"))}</span
              >`}
        <span class="l-type">${i.length} ${this._t("cards_word","cards")}</span>
      </span>
      <button
        class="ib small ${d?"on":""}"
        title=${d?this._t("g_show","Show all on this screen size"):this._t("g_hide","Hide all on this screen size")}
        ?disabled=${!t.editing}
        @click=${t=>{t.stopPropagation(),this._fsCmd({type:"toggle-flag",flag:"hidden",indices:r})}}
      >
        <ha-icon icon=${d?"mdi:eye-off-outline":"mdi:eye-outline"}></ha-icon>
      </button>
      <button
        class="ib small ${c?"on":""}"
        title=${c?this._t("g_unlock","Unlock all"):this._t("g_lock","Lock all in place")}
        ?disabled=${!t.editing}
        @click=${t=>{t.stopPropagation(),this._fsCmd({type:"toggle-flag",flag:"locked",indices:r})}}
      >
        <ha-icon icon=${c?"mdi:lock":"mdi:lock-open-variant-outline"}></ha-icon>
      </button>
      <button
        class="ib small"
        title=${this._t("more","More")}
        @click=${t=>this._openGroupMenu(t,e)}
      >
        <ha-icon icon="mdi:dots-vertical"></ha-icon>
      </button>
    </div>`}_fsCardRows(t,e,i){const s=[...this._cardsPath(),e.index],r=R(this._draft,s),n=lt(r),a=n?[]:pt(r),l=this._folded.has(`c:${e.index}`),d=this._layerDrag,c=null==d?void 0:d.drop,h="card"===(null==c?void 0:c.kind)&&c.index===e.index,p=t.selection.includes(e.index),u=[e.hidden?this._t("l_hidden","Hidden"):"",e.off?this._t("l_off","Off canvas"):"",n?`${gt(n)} ${this._t("inside_word","inside")}`:"",a.length?`${a.length} ${this._t("modules_word","modules")}`:""].filter(Boolean),g=o.qy`<div
      class="layer fs ${!p||null!==this._childSel&&Te(s,this._sel)?"":"sel"} ${e.hidden?"faded":""} ${h&&(c.inside||(null==d?void 0:d.child)&&n)?"drop-in":h&&(null==d?void 0:d.card)!==e.index?"drop":""}"
      style="--depth:${i}"
      data-drop="card"
      data-card=${e.index}
      data-box=${n?"1":""}
      draggable=${t.editing?"true":"false"}
      @pointerdown=${t=>this._layerTouchDown(t,{card:e.index})}
      @dragstart=${t=>{var i;null===(i=t.dataTransfer)||void 0===i||i.setData("text/plain",String(e.index)),t.dataTransfer&&(t.dataTransfer.effectAllowed="move"),this._layerDrag={card:e.index,drop:null}}}
      @dragover=${t=>{this._layerDrag&&(t.preventDefault(),this._layerOver(t.currentTarget,t.clientY))}}
      @drop=${t=>{t.preventDefault(),this._dropLayer()}}
      @dragend=${()=>this._layerDrag=null}
      @click=${t=>{this._fsCmd({type:"select",index:e.index,additive:t.shiftKey||t.metaKey||t.ctrlKey}),this._select(s,!1),this._childSel=null;const i=this._editorEl;i&&(i.studioChild="")}}
      @contextmenu=${t=>{p||this._fsCmd({type:"select",index:e.index}),this._select(s,!1),this._openMenu(t,s)}}
    >
      ${n||a.length?o.qy`<button
              class="ib small caret"
              title=${l?this._t("expand","Expand"):this._t("collapse","Collapse")}
              @click=${t=>{t.stopPropagation(),this._toggleFold(`c:${e.index}`)}}
            >
              <ha-icon icon=${l?"mdi:chevron-right":"mdi:chevron-down"}></ha-icon>
            </button>`:o.qy`<ha-icon class="grip-ic" icon="mdi:drag-vertical"></ha-icon>`}
      ${n?o.qy`<ha-icon class="kind-ic" icon=${this._moduleIcon(n)}></ha-icon>`:o.s6}
      <span class="l-text">
        <span class="l-name">${n?this._label(r):e.name}</span>
        <span class="l-type">${[e.type,...u].filter(Boolean).join(" · ")}</span>
      </span>
      ${e.off?o.qy`<button
              class="ib small"
              title=${this._t("l_bring","Move onto the canvas")}
              @click=${t=>{t.stopPropagation(),this._fsCmd({type:"bring",index:e.index})}}
            >
              <ha-icon icon="mdi:image-filter-center-focus"></ha-icon>
            </button>`:o.s6}
      <button
        class="ib small ${e.hidden?"on":""}"
        title=${e.hidden?this._t("l_show","Show"):this._t("l_hide","Hide on this screen size")}
        ?disabled=${!t.editing}
        @click=${t=>{t.stopPropagation(),this._fsCmd({type:"toggle-hidden",index:e.index})}}
      >
        <ha-icon icon=${e.hidden?"mdi:eye-off-outline":"mdi:eye-outline"}></ha-icon>
      </button>
      <button
        class="ib small ${e.locked?"on":""}"
        title=${e.locked?this._t("l_unlock","Unlock"):this._t("l_lock","Lock in place")}
        ?disabled=${!t.editing}
        @click=${t=>{t.stopPropagation(),this._fsCmd({type:"toggle-locked",index:e.index})}}
      >
        <ha-icon icon=${e.locked?"mdi:lock":"mdi:lock-open-variant-outline"}></ha-icon>
      </button>
    </div>`;return l?[g]:!n&&a.length&&this._manyModules(r)?[g,...this._fsPartRows(t,e.index,r,i+1)]:a.length?[g,...a.flatMap(o=>[this._fsChildRow(t,e.index,o.module,o.rel,i+1),...at(o.module).length&&!this._folded.has(`m:${e.index}:${o.rel.join(".")}`)?this._fsInsideRows(t,e.index,o.module,o.rel,i+2):[]])]:n?[g,...this._fsInsideRows(t,e.index,n,[],i+1)]:[g]}_fsPartRows(t,e,i,s){var r,n,a;const l=null!==(n=null===(r=i.layout)||void 0===r?void 0:r.rows)&&void 0!==n?n:[],d=[],c=null===(a=this._layerDrag)||void 0===a?void 0:a.drop,h=[...this._cardsPath(),e],p=Te(h,this._sel)?this._part():null,u=l.length>1;return l.forEach((r,n)=>{const a=Array.isArray(null==r?void 0:r.columns)?r.columns:[],l=a.length>1;(u||l)&&d.push(o.qy`<div
            class="layer-part ${(null==p?void 0:p.row)===n&&null===p.column?"sel":""}"
            style="--depth:${s}"
            @click=${()=>this._pickPart({row:n,column:null},e)}
          >
            <em class="pt row">${this._partLabel({row:n,column:null},i)}</em>
            <span class="pt-sub"
              >${a.length}
              ${1===a.length?this._t("column_word","column"):this._t("columns_word","columns")}</span
            >
          </div>`);const h=s+(u||l?1:0);a.forEach((s,r)=>{const a=["layout","rows",n,"columns",r,"modules"],u=Array.isArray(null==s?void 0:s.modules)?s.modules:[],g="slot"===(null==c?void 0:c.kind)&&c.card===e&&Te(c.slot,a);!l&&u.length||d.push(o.qy`<div
              class="layer-part ${(null==p?void 0:p.row)===n&&p.column===r?"sel":""} ${g?"drop-in":""}"
              style="--depth:${h}"
              data-drop="slot"
              data-card=${e}
              data-slot=${JSON.stringify(a)}
              @click=${()=>this._pickPart({row:n,column:r},e)}
              @dragover=${t=>{this._layerDrag&&(t.preventDefault(),this._layerOver(t.currentTarget,t.clientY))}}
              @drop=${t=>{t.preventDefault(),this._dropLayer()}}
            >
              <em class="pt col">${this._partLabel({row:n,column:r},i)}</em>
              <span class="pt-sub"
                >${u.length?u.length:this._t("empty_word","empty")}</span
              >
            </div>`);const m=h+(l?1:0);u.forEach((i,o)=>{if(!i)return;const s=[...a,o];d.push(this._fsChildRow(t,e,i,s,m)),at(i).length&&!this._folded.has(`m:${e}:${s.join(".")}`)&&d.push(...this._fsInsideRows(t,e,i,s,m+1))})})}),d}_fsInsideRows(t,e,i,s,r){var n;const a=at(i),l=[],d=null===(n=this._layerDrag)||void 0===n?void 0:n.drop;for(const n of a){const c=[...s,...n.path],h=R(i,n.path)||[],p="slot"===(null==d?void 0:d.kind)&&d.card===e&&Te(d.slot,c);let u=r;(a.length>1||n.label)&&(l.push(o.qy`<div
            class="layer-slot ${p?"drop-in":""}"
            style="--depth:${r}"
            data-drop="slot"
            data-card=${e}
            data-slot=${JSON.stringify(c)}
            @dragover=${t=>{this._layerDrag&&(t.preventDefault(),this._layerOver(t.currentTarget,t.clientY))}}
            @drop=${t=>{t.preventDefault(),this._dropLayer()}}
          >
            <ha-icon icon="mdi:tab"></ha-icon>${n.label}
            <span class="slot-count">${h.length}</span>
          </div>`),u=r+1),h.length?h.forEach((i,o)=>{const s=[...c,o];l.push(this._fsChildRow(t,e,i,s,u)),at(i).length&&!this._folded.has(`m:${e}:${s.join(".")}`)&&l.push(...this._fsInsideRows(t,e,i,s,u+1))}):l.push(o.qy`<div
            class="layer-empty ${p?"drop-in":""}"
            style="--depth:${u}"
            data-drop="slot"
            data-card=${e}
            data-slot=${JSON.stringify(c)}
            @dragover=${t=>{this._layerDrag&&(t.preventDefault(),this._layerOver(t.currentTarget,t.clientY))}}
            @drop=${t=>{t.preventDefault(),this._dropLayer()}}
          >
            ${this._t("container_empty2","Empty. Drag a card here to put it inside.")}
          </div>`)}return l}_fsChildRow(t,e,i,s,r){const n=this._layerDrag,a=null==n?void 0:n.drop,l="child"===(null==a?void 0:a.kind)&&a.card===e&&Te(a.rel,s),d=[...this._cardsPath(),e],c=!!this._childSel&&Te(this._childSel,s)&&Te(d,this._sel),h=at(i).length>0,p=`m:${e}:${s.join(".")}`,u=this._folded.has(p);return o.qy`<div
      class="layer fs child ${c?"sel":""} ${l?a.inside?"drop-in":"drop":""}"
      style="--depth:${r}"
      data-drop="child"
      data-card=${e}
      data-rel=${JSON.stringify(s)}
      data-box=${h?"1":""}
      draggable=${t.editing?"true":"false"}
      @pointerdown=${t=>this._layerTouchDown(t,{card:e,child:s})}
      @dragstart=${t=>{var i;null===(i=t.dataTransfer)||void 0===i||i.setData("text/plain",`${e}:${s.join(".")}`),t.dataTransfer&&(t.dataTransfer.effectAllowed="move"),this._layerDrag={card:e,child:s,drop:null}}}
      @dragover=${t=>{this._layerDrag&&(t.preventDefault(),this._layerOver(t.currentTarget,t.clientY))}}
      @drop=${t=>{t.preventDefault(),this._dropLayer()}}
      @dragend=${()=>this._layerDrag=null}
      @click=${()=>this._pickChild(e,s)}
    >
      ${h?o.qy`<button
              class="ib small caret"
              title=${u?this._t("expand","Expand"):this._t("collapse","Collapse")}
              @click=${t=>{t.stopPropagation(),this._toggleFold(p)}}
            >
              <ha-icon icon=${u?"mdi:chevron-right":"mdi:chevron-down"}></ha-icon>
            </button>`:o.qy`<ha-icon class="grip-ic" icon="mdi:drag-vertical"></ha-icon>`}
      <ha-icon class="kind-ic" icon=${this._moduleIcon(i)}></ha-icon>
      <span class="l-text">
        <span class="l-name">${this._moduleLabel(i)}</span>
      </span>
      <button
        class="ib small"
        title=${this._t("child_out","Take out: make it a card of its own")}
        ?disabled=${!t.editing}
        @click=${t=>{t.stopPropagation(),this._childOut(e,s)}}
      >
        <ha-icon icon="mdi:arrow-top-left"></ha-icon>
      </button>
      <button
        class="ib small"
        title=${this._t("delete","Remove")}
        ?disabled=${!t.editing}
        @click=${t=>{t.stopPropagation(),this._deleteChild(e,s)}}
      >
        <ha-icon icon="mdi:delete-outline"></ha-icon>
      </button>
    </div>`}_layerOver(t,e){const i=this._layerDrag;if(!i)return;const o=t.dataset.drop,s=Number(t.dataset.card),r=t.getBoundingClientRect(),n=e>r.top+.3*r.height&&e<r.bottom-.2*r.height,a="1"===t.dataset.box;let l=null;if("group"!==o||i.child)if("slot"===o)l={kind:"slot",card:s,slot:JSON.parse(t.dataset.slot||"[]")};else if("child"===o){const e=JSON.parse(t.dataset.rel||"[]");if(!i.child&&i.card===s)return;l={kind:"child",card:s,rel:e,inside:a&&n}}else"card"===o&&(l={kind:"card",index:s,inside:a&&i.card!==s?!!i.child||n:a&&!!i.child});else l={kind:"group",id:t.dataset.group||""};l&&JSON.stringify(l)!==JSON.stringify(i.drop)&&(this._layerDrag=Object.assign(Object.assign({},i),{drop:l}))}_layerTouchDown(t,e){var i,o,s;if("mouse"===t.pointerType||!(null===(i=this._fs)||void 0===i?void 0:i.editing))return;if(!(null===(s=(o=t.target).closest)||void 0===s?void 0:s.call(o,".grip-ic, .kind-ic")))return;t.preventDefault();const r=t.clientY;let n=!1;const a=t=>{var i,o,s;if(!n&&Math.abs(t.clientY-r)<8)return;n||(n=!0,this._layerDrag=Object.assign(Object.assign({},e),{drop:null})),t.preventDefault();const a=null===(o=(i=this.renderRoot).elementFromPoint)||void 0===o?void 0:o.call(i,t.clientX,t.clientY),l=null===(s=null==a?void 0:a.closest)||void 0===s?void 0:s.call(a,"[data-drop]");l&&this._layerOver(l,t.clientY)},l=t=>{window.removeEventListener("pointermove",a,!0),window.removeEventListener("pointerup",l,!0),window.removeEventListener("pointercancel",l,!0),n&&("pointerup"===t.type?this._dropLayer():this._layerDrag=null)};window.addEventListener("pointermove",a,{capture:!0,passive:!1}),window.addEventListener("pointerup",l,!0),window.addEventListener("pointercancel",l,!0)}_changeText(t){var e,i,o,s,r,n;const a=null!==(i=null===(e=this._draft)||void 0===e?void 0:e.views)&&void 0!==i?i:[],l=null!==(s=null===(o=this._published)||void 0===o?void 0:o.views)&&void 0!==s?s:[],d=null!==(r=a[t.view])&&void 0!==r?r:l[t.view],c=t.view<0?"":"string"==typeof(null==d?void 0:d.title)&&d.title.trim()||"string"==typeof(null==d?void 0:d.path)&&d.path||this._t("page_n","Page {n}").replace("{n}",String(t.view+1)),h=[c,void 0!==t.section&&"section"!==t.what?this._t("section_n","Section {n}").replace("{n}",String(t.section+1)):""].filter(Boolean).join(" · "),p="card"===t.what?this._label(t.subject):"section"===t.what?I(t.subject)||this._t("section_n","Section {n}").replace("{n}",String((null!==(n=t.section)&&void 0!==n?n:0)+1)):"page"===t.what?c:this._t("dashboard","Dashboard"),u={added:"mdi:plus-circle-outline",removed:"mdi:minus-circle-outline",changed:"mdi:pencil-circle-outline",moved:"mdi:swap-vertical-circle-outline",settings:"mdi:cog-outline"}[t.kind];let g;return g="moved"===t.kind?"section"===t.what?this._t("chg_sections_moved","Sections put in a new order"):this._t("chg_cards_moved","Cards put in a new order"):"settings"===t.kind?"dashboard"===t.what?this._t("chg_dash_settings","Dashboard settings changed"):"page"===t.what?this._t("chg_page_settings","Page settings changed"):this._t("chg_section_settings","{name}: settings changed").replace("{name}",p):this._t(`chg_${t.kind}`,`{name} ${t.kind}`).replace("{name}",p),{icon:u,text:g,where:"page"===t.what?"":h}}_undoChange(t){if(!this._draft)return;const e=t.revert(this._draft);this._select(null),this._commit(Pt(this._published,e).length?e:this._published,"now"),this._dirty||(this._review=!1,this._showToast({icon:"mdi:check",text:this._t("review_none_left","Everything is back to the live version.")}))}_renderKeys(){if(!this._keysOpen)return o.s6;const t=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),e=t?"⌘":"Ctrl",i=[[`${e} Z`,this._t("k_undo","Undo")],[`${e} Shift Z · ${e} Y`,this._t("k_redo","Redo")],[`${e} C`,this._t("k_copy","Copy the picked card")],[`${e} V`,this._t("k_paste","Paste")],[`${e} D`,this._t("k_dup","Duplicate the picked card")],[t?"⌫":"Delete",this._t("k_delete","Delete the picked card")],["Tab · Shift Tab",this._t("k_tab","Pick the next or previous card")],["← ↑ → ↓",this._t("k_nudge","Move the picked card (FreeSpace pages)")],["[  ]",this._t("k_layer","Send back or bring forward (FreeSpace pages)")],[`${e} S`,this._t("k_save","Review and publish")],["Esc",this._t("k_esc","Close or let go of the card")],["?",this._t("k_help","Show or hide this list")]];return o.qy`
      <div class="review-scrim" @click=${()=>this._keysOpen=!1}></div>
      <div
        class="review keys"
        role="dialog"
        aria-modal="true"
        aria-label=${this._t("keys_title","Keyboard shortcuts")}
      >
        <div class="review-head">
          <div class="review-title">${this._t("keys_title","Keyboard shortcuts")}</div>
        </div>
        <div class="review-list">
          ${i.map(([t,e])=>o.qy`<div class="key-row"><span>${e}</span><kbd>${t}</kbd></div>`)}
        </div>
        <div class="review-foot">
          <button class="btn primary" @click=${()=>this._keysOpen=!1}>
            ${this._t("done","Done")}
          </button>
        </div>
      </div>
    `}_renderReview(){if(!this._review||!this._dirty)return o.s6;const t=Pt(this._published,this._draft),e=t.length;return o.qy`
      <div class="review-scrim" @click=${()=>this._review=!1}></div>
      <div
        class="review"
        role="dialog"
        aria-modal="true"
        aria-label=${this._t("review_title","What changed")}
      >
        <div class="review-head">
          <div class="review-title">${this._t("review_title","What changed")}</div>
          <div class="review-sub">
            ${1===e?this._t("review_one","1 change will go live."):this._t("review_many","{n} changes will go live.").replace("{n}",String(e))}
          </div>
        </div>
        <div class="review-list">
          ${e?o.s6:o.qy`<div class="review-row">
                  <ha-icon icon="mdi:check"></ha-icon>
                  <div class="review-text">
                    ${this._t("review_same","Same as the live version.")}
                  </div>
                </div>`}
          ${t.map(t=>{const e=this._changeText(t);return o.qy`<div class="review-row ${t.kind}">
              <ha-icon icon=${e.icon}></ha-icon>
              <div class="review-text">
                <div>${e.text}</div>
                ${e.where?o.qy`<div class="review-where">${e.where}</div>`:o.s6}
              </div>
              <button
                class="btn small"
                title=${this._t("review_undo_hint","Put this back the way it is live")}
                @click=${()=>this._undoChange(t)}
              >
                <ha-icon icon="mdi:undo"></ha-icon>
                ${this._t("undo","Undo")}
              </button>
            </div>`})}
        </div>
        <div class="review-foot">
          <button class="btn" @click=${()=>this._review=!1}>
            ${this._t("keep_editing","Keep editing")}
          </button>
          <button
            class="btn primary"
            ?disabled=${this._publishing}
            @click=${()=>{this._review=!1,this._publish()}}
          >
            <ha-icon icon="mdi:rocket-launch"></ha-icon>
            ${this._t("publish","Publish")}
          </button>
        </div>
      </div>
    `}_renderMenu(){const t=this._menu;if(!t)return o.s6;const e=t.path,i=t=>()=>{this._menu=null,t()},s=(t,e,s,r={})=>o.qy`<button
        class="menu-item ${r.danger?"danger":""}"
        role="menuitem"
        ?disabled=${!!r.disabled}
        @click=${i(s)}
      >
        <ha-icon icon=${t}></ha-icon><span>${e}</span>
        ${r.hint?o.qy`<kbd>${r.hint}</kbd>`:o.s6}
      </button>`,r=o.qy`<div class="menu-sep"></div>`;return o.qy`
      <div
        class="menu-scrim"
        @click=${()=>this._menu=null}
        @contextmenu=${t=>{t.preventDefault(),this._menu=null}}
      ></div>
      <div class="menu" role="menu" style="left:${t.x}px;top:${t.y}px">
        ${t.group?this._menuForGroup(t.group,s,r):e?this._menuForCard(e,s,r):void 0!==t.section?this._menuForSection(t.section,s,r):this._menuForPage(s,r)}
      </div>
    `}_menuForGroup(t,e,i){var s,r;const n=this._groupIndices(t),a=(null!==(r=null===(s=this._fs)||void 0===s?void 0:s.layers)&&void 0!==r?r:[]).filter(e=>e.group===t),l=a.length>0&&a.every(t=>t.hidden),d=a.length>0&&a.every(t=>t.locked),c=n[n.length-1];return o.qy`
      ${e("mdi:rename-outline",this._t("g_rename","Rename group"),()=>this._renaming=t)}
      ${e("mdi:content-duplicate",this._t("g_duplicate","Duplicate group"),()=>this._fsCmd({type:"duplicate",indices:n}))}
      ${i}
      ${e("mdi:arrange-bring-to-front",this._t("z_front","Bring to front"),()=>this._fsCmd({type:"z-order",index:c,action:"front"}))}
      ${e("mdi:arrange-send-to-back",this._t("z_back","Send to back"),()=>this._fsCmd({type:"z-order",index:c,action:"back"}))}
      ${i}
      ${e(d?"mdi:lock-open-variant-outline":"mdi:lock-outline",d?this._t("g_unlock","Unlock all"):this._t("g_lock","Lock all in place"),()=>this._fsCmd({type:"toggle-flag",flag:"locked",indices:n}))}
      ${e(l?"mdi:eye-outline":"mdi:eye-off-outline",l?this._t("g_show","Show all on this screen size"):this._t("g_hide","Hide all on this screen size"),()=>this._fsCmd({type:"toggle-flag",flag:"hidden",indices:n}))}
      ${e("mdi:ungroup",this._t("m_ungroup","Ungroup"),()=>this._fsCmd({type:"group-set",indices:n,group:null}))}
      ${i}
      ${e("mdi:delete-outline",this._t("g_delete","Remove group and its cards"),()=>this._deleteGroup(t),{danger:!0})}
    `}_menuForCard(t,e,i){var s;const r=this._parentList(t),n=r?(R(this._draft,r.list)||[]).length:0,a=this._fsEdit()?this._fs:null,l=t[t.length-1],d=null==a?void 0:a.layers.find(t=>t.index===l),c=(null!==(s=null==a?void 0:a.count)&&void 0!==s?s:0)>1&&!!(null==a?void 0:a.selection.includes(l)),h=t=>()=>this._fsCmd(Object.assign({index:l},t));return o.qy`
      ${e("mdi:pencil-outline",this._t("m_edit","Edit settings"),()=>{this._code=!1,this._select(t),"narrow"===this.layout&&(this._sheet=!0)})}
      ${e("mdi:code-braces",this._t("m_code","Edit as code"),()=>{this._select(t),this._code=!0,"narrow"===this.layout&&(this._sheet=!0)})}
      ${i}
      ${e("mdi:content-duplicate",this._t("duplicate","Duplicate"),()=>this._dup(t),{hint:"Ctrl D",disabled:!r})}
      ${e("mdi:content-copy",this._t("m_copy","Copy"),()=>this._copyCard(t))}
      ${e("mdi:content-paste",this._t("m_paste","Paste"),()=>this._pasteCard(),{disabled:!this._canPaste()})}
      ${i}
      ${a?o.qy`
              ${e("mdi:arrange-bring-to-front",this._t("z_front","Bring to front"),h({type:"z-order",action:"front"}))}
              ${e("mdi:arrange-bring-forward",this._t("z_forward","Bring forward"),h({type:"z-order",action:"forward"}))}
              ${e("mdi:arrange-send-backward",this._t("z_backward","Send backward"),h({type:"z-order",action:"backward"}))}
              ${e("mdi:arrange-send-to-back",this._t("z_back","Send to back"),h({type:"z-order",action:"back"}))}
              ${i}
              ${e((null==d?void 0:d.locked)?"mdi:lock-open-variant-outline":"mdi:lock-outline",(null==d?void 0:d.locked)?this._t("l_unlock","Unlock"):this._t("l_lock","Lock in place"),h({type:"toggle-flag",flag:"locked"}))}
              ${e((null==d?void 0:d.hidden)?"mdi:eye-outline":"mdi:eye-off-outline",(null==d?void 0:d.hidden)?this._t("l_show_size","Show on this screen size"):this._t("l_hide","Hide on this screen size"),h({type:"toggle-flag",flag:"hidden"}))}
              ${c&&!this._oneGroup(a)?e("mdi:group",this._t("m_group","Group these cards"),h({type:"group",grouped:!0})):o.s6}
              ${(null==d?void 0:d.grouped)?e("mdi:ungroup",this._t("m_ungroup","Ungroup"),h({type:"group",grouped:!1})):o.s6}
              ${(null==d?void 0:d.group)?e("mdi:arrow-top-left",this._t("m_leave_group","Take out of the group"),()=>this._fsCmd({type:"group-set",indices:[l],group:null})):o.s6}
              ${this._containersFor(l).map(t=>e("mdi:subdirectory-arrow-right",`${this._t("m_put_in","Put inside")} ${t.name}`,()=>this._putInside(l,t.index)))}
            `:o.qy`
              ${e("mdi:arrow-up",this._t("move_up","Move earlier"),()=>this._moveCard(t,-1),{disabled:!r||0===r.index})}
              ${e("mdi:arrow-down",this._t("move_down","Move later"),()=>this._moveCard(t,1),{disabled:!r||r.index>=n-1})}
            `}
      ${i}
      ${e("mdi:delete-outline",this._t("delete","Remove"),()=>this._deleteCard(t),{hint:"Del",disabled:!r,danger:!0})}
    `}_menuForSection(t,e,i){var s,r,n;const a=null===(n=null===(r=null===(s=this._draft)||void 0===s?void 0:s.views)||void 0===r?void 0:r[this._view])||void 0===n?void 0:n.sections,l=Array.isArray(a)?a.length:0;return o.qy`
      <div class="menu-title">${this._sectionLabel(t)}</div>
      ${e("mdi:plus",this._t("m_add_here","Add a card to this section"),()=>{this._addInto=["views",this._view,"sections",t,"cards"],this._fly="add"})}
      ${e("mdi:content-paste",this._t("m_paste_here","Paste here"),()=>{this._clip&&this._insertCard(JSON.parse(JSON.stringify(this._clip)),["views",this._view,"sections",t,"cards"])},{disabled:!this._clip})}
      ${e("mdi:eye-outline",this._t("sec_visibility","When this section shows"),()=>{this._visSection=t,this._loadUsers()})}
      ${i}
      ${e("mdi:arrow-left",this._t("sec_earlier","Move section earlier"),()=>this._moveSection(t,-1),{disabled:0===t})}
      ${e("mdi:arrow-right",this._t("sec_later","Move section later"),()=>this._moveSection(t,1),{disabled:t>=l-1})}
      ${i}
      ${e("mdi:delete-outline",this._t("sec_delete","Remove section"),()=>this._deleteSection(t),{danger:!0})}
    `}_menuForPage(t,e){return o.qy`
      ${t("mdi:plus",this._t("add_card","Add a card"),()=>this._fly="add")}
      ${t("mdi:content-paste",this._t("m_paste","Paste"),()=>this._pasteCard(),{disabled:!this._canPaste()})}
      ${e}
      ${t("mdi:image-outline",this._t("m_background","Change background"),()=>this._openBackground())}
      ${t("mdi:cog-outline",this._t("page_settings","Page settings"),()=>{this._select(null),"narrow"===this.layout&&(this._sheet=!0)})}
      ${this._isFreeSpace()?o.s6:t("mdi:cursor-move",this._t("fs_switch","Switch this page to FreeSpace"),()=>this._switchToFreeSpace())}
      ${e}
      ${t("mdi:undo",this._t("undo","Undo"),()=>this._undo(),{hint:"Ctrl Z",disabled:!this._history.canUndo})}
    `}_canPaste(){var t;return!!this._clip||this._fsEdit()&&!!(null===(t=this._fs)||void 0===t?void 0:t.canPaste)}_copyCard(t){const e=R(this._draft,t);if(!e)return;this._clip=JSON.parse(JSON.stringify(e));const i=t[t.length-1];this._fsEdit()&&"number"==typeof i&&this._fsCmd({type:"copy",index:i}),this._showToast({text:this._t("copied","Card copied.")})}_pasteCard(){var t;this._fsEdit()&&(null===(t=this._fs)||void 0===t?void 0:t.canPaste)?this._fsCmd({type:"paste"}):this._clip&&this._insertCard(JSON.parse(JSON.stringify(this._clip)))}_cardActions(t){const e=this._parentList(t),i=e?(R(this._draft,e.list)||[]).length:0;return o.qy`
      ${this._fsEdit()?o.s6:o.qy`<button
                class="ib"
                title=${this._t("move_up","Move earlier")}
                ?disabled=${!e||0===e.index}
                @click=${()=>this._moveCard(t,-1)}
              >
                <ha-icon icon="mdi:arrow-up"></ha-icon>
              </button>
              <button
                class="ib"
                title=${this._t("move_down","Move later")}
                ?disabled=${!e||e.index>=i-1}
                @click=${()=>this._moveCard(t,1)}
              >
                <ha-icon icon="mdi:arrow-down"></ha-icon>
              </button>`}
      <button
        class="ib"
        title="${this._t("duplicate","Duplicate")} (Ctrl+D)"
        ?disabled=${!e}
        @click=${()=>this._dup(t)}
      >
        <ha-icon icon="mdi:content-duplicate"></ha-icon>
      </button>
      <button
        class="ib danger"
        title="${this._t("delete","Remove")} (Del)"
        ?disabled=${!e}
        @click=${()=>this._deleteCard(t)}
      >
        <ha-icon icon="mdi:delete-outline"></ha-icon>
      </button>
    `}_hasPosition(t){const e=t[t.length-1];return this._fsEdit()&&!!this._fs&&"number"==typeof e&&this._fs.selection.includes(e)}_renderPanelTabs(t){const e=this._part();if(e)return this._renderPartTabs(t,e);const i=this._modInfo,s=null===this._childSel&&this._manyModules(R(this._draft,t)),r=this._hasPosition(t),n={general:["mdi:tune-variant",this._t("tab_content","Content")],design:["mdi:palette-outline",this._t("tab_design","Design")],actions:["mdi:gesture-tap",this._t("tab_actions","Actions")],logic:["mdi:eye-check-outline",this._t("tab_logic","Logic")],yaml:["mdi:code-braces-box","YAML"],layout:["mdi:vector-arrange-above",this._t("tab_layout","Layout")],card:["mdi:card-outline",this._t("tab_card","Card")]},a=i.single?i.tabs.filter(t=>n[t]&&!("layout"===t&&null!==this._childSel)).map(t=>({id:t,icon:n[t][0],label:n[t][1]})):s?[{id:"main",icon:"mdi:view-list-outline",label:this._t("tab_modules","Modules")}]:[{id:"main",icon:"mdi:tune-variant",label:this._t("tab_settings","Settings")}];r&&!i.single&&a.push({id:"layout",icon:n.layout[0],label:n.layout[1]});const l=(i.single||s)&&null===this._childSel;l&&a.push({id:"card",icon:n.card[0],label:n.card[1]});const d=this._haTabs(t);d&&(a.push({id:"size",icon:"mdi:arrow-expand-horizontal",label:this._t("tab_size","Size")}),a.push({id:"show",icon:"mdi:eye-outline",label:this._t("tab_show","Visibility")}));const c=this._code?"code":!d||"size"!==this._ptab&&"show"!==this._ptab?"card"===this._ptab&&l?"card":"layout"===this._ptab&&(r||i.single)?"layout":i.single?"main"!==this._ptab&&i.tabs.includes(this._ptab)?this._ptab:"general":"main":this._ptab,h=t=>{if(this._code="code"===t,"code"===t)return;if(this._ptab="general"===t?"main":t,"layout"===t&&(this._arrangeOpen=!0),"size"===t||"show"===t)return;const e=this._editorEl;e&&(e.studioTab="main"===t?"general":t)};return o.qy`
      <div class="p-tabs" role="tablist">
        ${a.map(t=>o.qy`<button
              role="tab"
              aria-selected=${c===t.id?"true":"false"}
              class=${c===t.id?"on":""}
              @click=${()=>h(t.id)}
            >
              <ha-icon icon=${t.icon}></ha-icon><span>${t.label}</span>
            </button>`)}
        <button
          role="tab"
          aria-selected=${"code"===c?"true":"false"}
          class="icon-only ${"code"===c?"on":""}"
          title=${this._t("code","Code")}
          @click=${()=>h("code")}
        >
          <ha-icon icon="mdi:code-braces"></ha-icon>
        </button>
      </div>
      ${null!==this._childSel?this._childBar(t):o.s6}
      <div class="p-bar slim" ?hidden=${null!==this._childSel}>
        <span class="p-hint">
          ${i.single?o.qy`<button
                  class="link"
                  @click=${()=>{this._addToCard=t[t.length-1],this._fly="add","narrow"===this.layout&&(this._sheet=!1)}}
                >
                  <ha-icon icon="mdi:view-grid-plus-outline"></ha-icon>${this._t("combine_modules","Add another module to this card")}
                </button>`:o.s6}
        </span>
        <div class="p-actions">${this._cardActions(t)}</div>
      </div>
    `}_manyModules(t){var e;return!!t&&Z(t.type)&&!rt(t)&&Array.isArray(null===(e=t.layout)||void 0===e?void 0:e.rows)&&t.layout.rows.length>0}_part(){var t,e,i,o;const s=this._partSel;if(!s||!this._sel||null!==this._childSel||s.key!==Le(this._sel))return null;const r=null===(i=null===(e=null===(t=R(this._draft,this._sel))||void 0===t?void 0:t.layout)||void 0===e?void 0:e.rows)||void 0===i?void 0:i[s.row];return r&&(null===s.column||(null===(o=r.columns)||void 0===o?void 0:o[s.column]))?s:null}_partLabel(t,e){var i,o,s,r;const n=null===(o=null===(i=null==e?void 0:e.layout)||void 0===i?void 0:i.rows)||void 0===o?void 0:o[t.row],a=null===t.column?null==n?void 0:n.name:null===(r=null===(s=null==n?void 0:n.columns)||void 0===s?void 0:s[t.column])||void 0===r?void 0:r.name;return"string"==typeof a&&a.trim()?a.trim():null===t.column?`${this._t("row","Row")} ${t.row+1}`:`${this._t("column","Column")} ${t.column+1}`}_pickPart(t,e){if(void 0!==e){const t=[...this._cardsPath(),e];this._fsEdit()&&this._fsCmd({type:"select",index:e}),this._select(t,!1)}if(!this._sel)return;this._childSel=null,this._oldBuilder=!1,this._code=!1,this._partSel=t?Object.assign(Object.assign({},t),{key:Le(this._sel)}):null,t&&["main","design","actions","logic"].includes(this._ptab)||(this._ptab="main");const i=this._editorEl;i&&(i.studioPart=Ft(t),i.studioTab="main"===this._ptab?"general":this._ptab),requestAnimationFrame(()=>this._placeRings())}_editCard(t){const e=this._sel,i=e?R(this._draft,e):null,o=i?t(i):null;return!(!e||!o||(this._setCard(e,o,"code"),0))}_partEl(t){var e,i,o,s,r,n,a,l,d,c;const h=this._sel;if(!h)return null;const p=Le(h);if(!(null===(e=this._partHost)||void 0===e?void 0:e.el.isConnected)||this._partHost.key!==p){this._partHost=null;let t=null;if(this._fsEdit()){const e=h[h.length-1];let s=4e4;const r=i=>{var o,n;for(const a of null!==(n=null===(o=null==i?void 0:i.querySelectorAll)||void 0===o?void 0:o.call(i,"*"))&&void 0!==n?n:[]){if(t||s--<=0)return;"uc-freespace-item"===a.localName?a.cardIndex===e&&(t=a):a.shadowRoot&&r(a.shadowRoot)}};r(null!==(o=null===(i=this._containerEl)||void 0===i?void 0:i.shadowRoot)&&void 0!==o?o:this._containerEl),t||r(this._containerEl)}else t=(null===(s=this._selEl)||void 0===s?void 0:s.isConnected)?this._selEl:this._elementForPath(h);let e=null,r=4e3;const n=t=>{var i,o;for(const s of null!==(o=null===(i=null==t?void 0:t.querySelectorAll)||void 0===i?void 0:i.call(t,"*"))&&void 0!==o?o:[]){if(e||r--<=0)return;"ultra-card"===s.localName?e=s:s.shadowRoot&&n(s.shadowRoot)}};t&&(n(t),!e&&t.shadowRoot&&n(t.shadowRoot)),e&&(this._partHost={key:p,el:e})}const u=null===(r=this._partHost)||void 0===r?void 0:r.el.shadowRoot;if(!u)return null;const g=null===(a=null===(n=R(this._draft,h))||void 0===n?void 0:n.layout)||void 0===a?void 0:a.rows,m=null===(l=null==g?void 0:g[t.row])||void 0===l?void 0:l.id,_=Array.from(u.querySelectorAll(".card-row")),v=null!==(d=m?_.find(t=>t.classList.contains(`responsive-row-${m}`)):void 0)&&void 0!==d?d:_.length===(null==g?void 0:g.length)?_[t.row]:void 0;if(!v)return null;if(null===t.column)return v;const f=Array.from(v.querySelectorAll(":scope > .card-column"));return null!==(c=(f.length?f:Array.from(v.querySelectorAll(".card-column")))[t.column])&&void 0!==c?c:null}_partDelete(t){const e=this._sel?R(this._draft,this._sel):null,i=this._partLabel(t,e),o=this._editCard(e=>null===t.column?function(t,e){const i=Nt(t);return i?Ht(t,(s=e,(o={rows:i}).rows.length<=1||!o.rows[s]?null:{rows:o.rows.filter((t,e)=>e!==s)})):null;var o,s}(e,t.row):function(t,e,i){var o,s,r;const n=Nt(t);return!n||(null!==(r=null===(s=null===(o=n[e])||void 0===o?void 0:o.columns)||void 0===s?void 0:s.length)&&void 0!==r?r:0)<=1?null:Ht(t,function(t,e,i,o){const s=t.rows[e];return s&&s.columns[i]?{rows:t.rows.map((t,s)=>s===e?Rt(t,t.columns.filter((t,e)=>e!==i),o):t)}:null}({rows:n},e,i,Jt))}(e,t.row,t.column));o?(this._pickPart(null),this._showToast({icon:"mdi:delete",text:`${this._t("deleted","Removed")} ${i}`,action:this._t("undo","Undo"),run:()=>this._undo()})):this._showToast({icon:"mdi:information-outline",text:null===t.column?this._t("row_last","A card keeps at least one row."):this._t("column_last","A row keeps at least one column.")})}_renderPartTabs(t,e){var i,s,r,n;const a=R(this._draft,t),l=null!==(s=null===(i=null==a?void 0:a.layout)||void 0===i?void 0:i.rows)&&void 0!==s?s:[],d=null!==(n=null===(r=l[e.row])||void 0===r?void 0:r.columns)&&void 0!==n?n:[],c=null===e.column,h=[["general","mdi:tune-variant",this._t("tab_settings","Settings")],["design","mdi:palette-outline",this._t("tab_design","Design")],["actions","mdi:gesture-tap",this._t("tab_actions","Actions")],["logic","mdi:eye-check-outline",this._t("tab_logic","Logic")]],p=this._code?"code":h.some(t=>t[0]===this._ptab)?this._ptab:"general",u=t=>{if(this._code="code"===t,"code"===t)return;this._ptab="general"===t?"main":t;const e=this._editorEl;e&&(e.studioTab=t)},g=t=>{this._editCard(i=>c?Gt(i,e.row,t):Kt(i,e.row,e.column,t))&&this._pickPart(c?{row:e.row+t,column:null}:{row:e.row,column:e.column+t})},m=c?e.row:e.column,_=c?l.length:d.length;return o.qy`
      <div class="p-tabs" role="tablist">
        ${h.map(([t,e,i])=>o.qy`<button
              role="tab"
              aria-selected=${p===t?"true":"false"}
              class=${p===t?"on":""}
              @click=${()=>u(t)}
            >
              <ha-icon icon=${e}></ha-icon><span>${i}</span>
            </button>`)}
        <button
          role="tab"
          aria-selected=${"code"===p?"true":"false"}
          class="icon-only ${"code"===p?"on":""}"
          title=${this._t("code","Code")}
          @click=${()=>u("code")}
        >
          <ha-icon icon="mdi:code-braces"></ha-icon>
        </button>
      </div>
      <div class="p-bar slim">
        <span class="p-hint">
          <button class="link" @click=${()=>this._pickPart(null)}>
            <ha-icon icon="mdi:arrow-left"></ha-icon>${this._t("back_to","Back to")}
            ${this._label(a)}
          </button>
        </span>
        <div class="p-actions">
          <button
            class="ib"
            title=${c?this._t("move_up","Move earlier"):this._t("move_left","Move left")}
            ?disabled=${0===m}
            @click=${()=>g(-1)}
          >
            <ha-icon icon=${c?"mdi:arrow-up":"mdi:arrow-left"}></ha-icon>
          </button>
          <button
            class="ib"
            title=${c?this._t("move_down","Move later"):this._t("move_right","Move right")}
            ?disabled=${m>=_-1}
            @click=${()=>g(1)}
          >
            <ha-icon icon=${c?"mdi:arrow-down":"mdi:arrow-right"}></ha-icon>
          </button>
          <button
            class="ib"
            title=${this._t("duplicate","Duplicate")}
            ?disabled=${!c&&d.length>=6}
            @click=${()=>{this._editCard(t=>c?function(t,e){var i,o;const s=Nt(t),r=s?function(t,e){const i=t.rows[e];if(!i)return null;const o=Date.now(),s=Object.assign(Object.assign({},Mt(i)),{id:`row-${o}`,columns:i.columns.map((t,e)=>Object.assign(Object.assign({},Mt(t)),{id:`col-${o}-${e}-${qt()}`,modules:t.modules.map((t,e)=>Object.assign(Object.assign({},Mt(t)),{id:`${t.type}-${o}-${e}-${qt()}`}))}))}),r=Mt(t);return r.rows.splice(e+1,0,s),r}({rows:s},e):null;if(!r)return null;const n=r.rows[e+1];n.id=`row-${Ut()}`;for(const t of null!==(i=n.columns)&&void 0!==i?i:[])for(const e of null!==(o=t.modules)&&void 0!==o?o:[])Yt(e);return Ht(t,r)}(t,e.row):function(t,e,i){const o=Nt(t);return o?Ht(t,function(t,e,i,o,s){const r=t.rows[e],n=null==r?void 0:r.columns[i];if(!r||!n||r.columns.length>=6)return null;const a=Object.assign(Object.assign({},Mt(n)),{id:`col-${Date.now()}-${qt()}`,modules:n.modules.map(t=>{const e=Mt(t);return s(e),e})}),l=[...r.columns];return l.splice(i+1,0,a),{rows:t.rows.map((t,i)=>i===e?Rt(Mt(t),l,o):t)}}({rows:o},e,i,Jt,Yt)):null}(t,e.row,e.column))&&this._pickPart(c?{row:e.row+1,column:null}:{row:e.row,column:e.column+1})}}
          >
            <ha-icon icon="mdi:content-duplicate"></ha-icon>
          </button>
          <button
            class="ib"
            title=${this._t("delete","Remove")}
            ?disabled=${_<=1}
            @click=${()=>this._partDelete(e)}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
      </div>
    `}_renderCardMap(t,e){var i,s,r;const n=Array.isArray(null===(i=t.layout)||void 0===i?void 0:i.rows)?t.layout.rows:[],a=this._part(),l=this._mapDrag,d=(t,e)=>{t.stopPropagation(),e()},c=this._partDrag,h=a?n[a.row]:null,p=a&&null===a.column&&"main"===this._ptab&&!this._code?Wt(null!==(r=null===(s=null==h?void 0:h.columns)||void 0===s?void 0:s.length)&&void 0!==r?r:0).filter((t,e,i)=>i.findIndex(e=>e.proportions.join()===t.proportions.join())===e):[];return o.qy`<div
      class="cmap ${l||c?"dragging":""}"
      @pointerleave=${()=>this._partHover=null}
    >
      ${a?o.s6:o.qy`<div class="cm-intro">
              ${this._t("map_intro","This is how the card is built. Tap a row, a column or a module to change it, and drag modules to move them.")}
            </div>`}
      ${n.map((i,s)=>{const r=Array.isArray(null==i?void 0:i.columns)?i.columns:[],h=function(t){var e,i,o;const s=Array.isArray(null==t?void 0:t.columns)?t.columns.length:0,r=Array.from({length:s},()=>1);if(!s)return[];const n=String(null!==(e=t.column_layout)&&void 0!==e?e:"");if("custom"===n&&"string"==typeof t.custom_column_sizing){const e=t.custom_column_sizing.trim().split(/\s+/),i=e.map(t=>{const e=/^(\d*\.?\d+)(fr|%)$/.exec(t);return e?Number(e[1]):NaN}),o=new Set(e.map(t=>t.replace(/^[\d.]+/,"")));return i.length===s&&1===o.size&&i.every(t=>t>0)?i:r}const a=null!==(o=null===(i=jt.find(t=>t.id===n))||void 0===i?void 0:i.proportions)&&void 0!==o?o:It[n];return a&&a.length===s?[...a]:r}(i),p=(null==a?void 0:a.row)===s&&null===a.column;return o.qy`<div
          class="cm-row ${p?"sel":""} ${(t=>c&&null===c.part.column&&null!==c.to?c.to===t?"ins-before":c.to===n.length&&t===n.length-1?"ins-after":"":"")(s)}"
          data-row=${s}
          @click=${()=>{this._mapMoved||this._pickPart({row:s,column:null})}}
          @pointerenter=${()=>this._partHover={row:s,column:null}}
        >
          <div
            class="cm-rh"
            @pointerdown=${e=>this._partDown(e,{row:s,column:null},t)}
          >
            <ha-icon class="cm-grip" icon="mdi:drag-vertical"></ha-icon>
            <span class="cm-tag">${this._partLabel({row:s,column:null},t)}</span>
            <span class="cm-sub"
              >${r.length}
              ${1===r.length?this._t("column_word","column"):this._t("columns_word","columns")}</span
            >
            <button
              class="cm-mini"
              title=${this._t("add_column","Add a column")}
              ?disabled=${r.length>=6}
              @click=${t=>d(t,()=>{let t=-1;const e=this._editCard(e=>{var i,o;const r=function(t,e){const i=Nt(t),o=i?function(t,e,i,o=Lt()){const s=t.rows[e];return!s||s.columns.length>=6?null:{rows:t.rows.map((t,s)=>s===e?Rt(t,[...t.columns,o],i):t)}}({rows:i},e,Jt):null;return o?{card:Ht(t,o),column:o.rows[e].columns.length-1}:null}(e,s);return t=null!==(i=null==r?void 0:r.column)&&void 0!==i?i:-1,null!==(o=null==r?void 0:r.card)&&void 0!==o?o:null});e&&this._pickPart({row:s,column:t})})}
            >
              <ha-icon icon="mdi:table-column-plus-after"></ha-icon>
            </button>
          </div>
          <div class="cm-cols">
            ${r.map((i,n)=>{var p;const u=Array.isArray(null==i?void 0:i.modules)?i.modules:[],g=["layout","rows",s,"columns",n,"modules"],m=(null==a?void 0:a.row)===s&&a.column===n,_=(null==l?void 0:l.drop)&&Te(l.drop.slot,g)?l.drop.index:-1;return o.qy`<div
                class="cm-col ${m?"sel":""} ${_>=0?"drop":""} ${((t,e,i)=>c&&null!==c.part.column&&c.part.row===t&&null!==c.to?c.to===e?"ins-before":c.to===i&&e===i-1?"ins-after":"":"")(s,n,r.length)}"
                data-col=${n}
                style="flex:${null!==(p=h[n])&&void 0!==p?p:1} 1 0"
                data-slot=${JSON.stringify(g)}
                @click=${t=>d(t,()=>{this._mapMoved||this._pickPart({row:s,column:n})})}
                @pointerenter=${()=>this._partHover={row:s,column:n}}
                @pointerleave=${()=>this._partHover={row:s,column:null}}
              >
                <div
                  class="cm-ch"
                  title=${this._t("column_hint","Tap to open this column. Drag to move it.")}
                  @pointerdown=${e=>this._partDown(e,{row:s,column:n},t)}
                >
                  <ha-icon class="cm-grip" icon="mdi:drag-vertical"></ha-icon>
                  <span>${this._partLabel({row:s,column:n},t)}</span>
                  <ha-icon class="cm-open" icon="mdi:tune-variant"></ha-icon>
                </div>
                ${u.map((t,i)=>{if(!t)return o.s6;const s=[...g,i],r=this._moduleLabel(t);return o.qy`${_===i?o.qy`<div class="cm-line"></div>`:o.s6}<button
                      class="cm-chip ${l&&Te(l.rel,s)?"lifted":""}"
                      title=${r}
                      @pointerdown=${e=>this._mapDown(e,s,t)}
                      @click=${t=>d(t,()=>{this._mapMoved||this._pickChild(e,s)})}
                    >
                      <ha-icon icon=${this._moduleIcon(t)}></ha-icon><span>${r}</span>
                    </button>`})}
                ${_===u.length?o.qy`<div class="cm-line"></div>`:o.s6}
                <button
                  class="cm-plus"
                  title=${this._t("add_module_col","Add a module to this column")}
                  @click=${t=>d(t,()=>{this._addToCard=e,this._addToSlot=g,this._fly="add","narrow"===this.layout&&(this._sheet=!1)})}
                >
                  <ha-icon icon="mdi:plus"></ha-icon>
                </button>
              </div>`})}
          </div>
        </div>`})}
      <button
        class="cm-addrow"
        @click=${()=>{let t=-1;const e=this._editCard(e=>{var i,o;const s=function(t,e){const i=Nt(t);if(!i)return null;const o=function(t,e=Tt()){return{rows:[...t.rows,e]}}({rows:i},Object.assign(Object.assign({},Tt()),{id:`row-${Ut()}`,columns:[Lt()]})),s=void 0===e||e<0||e>=i.length?i.length:e+1,r=[...o.rows];return r.splice(s,0,r.pop()),{card:Ht(t,{rows:r}),row:s}}(e,a?a.row:void 0);return t=null!==(i=null==s?void 0:s.row)&&void 0!==i?i:-1,null!==(o=null==s?void 0:s.card)&&void 0!==o?o:null});e&&this._pickPart({row:t,column:null})}}
      >
        <ha-icon icon="mdi:plus"></ha-icon>${this._t("add_row","Add a row")}
      </button>
      ${p.length>1&&a?o.qy`<div class="cm-lays">
              <span class="cm-lab">${this._t("column_widths","Column widths")}</span>
              <div class="cm-lay-list">
                ${p.map(t=>o.qy`<button
                      class="cm-lay ${(null==h?void 0:h.column_layout)===t.id?"on":""}"
                      title=${t.name}
                      @click=${()=>this._editCard(e=>function(t,e,i){const o=Nt(t);return(null==o?void 0:o[e])&&o[e].column_layout!==i?Ht(t,{rows:o.map((t,o)=>{if(o!==e)return t;const s=Object.assign(Object.assign({},t),{column_layout:i});return delete s.custom_column_sizing,s})}):null}(e,a.row,t.id))}
                    >
                      ${t.proportions.map(t=>o.qy`<i style="flex:${t}"></i>`)}
                    </button>`)}
              </div>
            </div>`:o.s6}
      ${c?o.qy`<div
              class="cm-ghost part ${null===c.part.column?"row":"col"}"
              style="left:${c.x}px;top:${c.y}px"
            >
              <ha-icon icon="mdi:drag-vertical"></ha-icon><span>${c.label}</span>
            </div>`:o.s6}
      ${l?o.qy`<div class="cm-ghost" style="left:${l.x}px;top:${l.y}px">
              <ha-icon icon=${l.icon}></ha-icon><span>${l.label}</span>
            </div>`:o.s6}
    </div>`}_partDown(t,e,i){var o,s;if("mouse"===t.pointerType&&0!==t.button)return;if(null===(s=null===(o=t.target)||void 0===o?void 0:o.closest)||void 0===s?void 0:s.call(o,".cm-mini"))return;const r=t.clientX,n=t.clientY,a=null===e.column,l=a?e.row:e.column;let d=!1;this._mapMoved=!1;const c=(t,i)=>{const o=this.renderRoot,s=a?".cm-row":`.cm-row[data-row="${e.row}"] .cm-col`,r=Array.from(o.querySelectorAll(s));if(!r.length)return null;let n=r.length;for(let e=0;e<r.length;e++){const o=r[e].getBoundingClientRect();if(a?i<o.top+o.height/2:t<o.left+o.width/2){n=e;break}}return n===l||n===l+1?null:n},h=t=>{if(!d){if(Math.hypot(t.clientX-r,t.clientY-n)<6)return;d=!0,this._mapMoved=!0}t.preventDefault(),this._partDrag={part:e,x:t.clientX,y:t.clientY,label:this._partLabel(e,i),to:c(t.clientX,t.clientY)}},p=t=>{window.removeEventListener("pointermove",h,!0),window.removeEventListener("pointerup",p,!0),window.removeEventListener("pointercancel",p,!0);const i=this._partDrag;if(this._partDrag=null,d&&i&&null!==i.to&&"pointerup"===t.type){const t=i.to>l?i.to-1:i.to,o=t-l;this._editCard(t=>a?Gt(t,e.row,o):Kt(t,e.row,l,o))&&this._pickPart(a?{row:t,column:null}:{row:e.row,column:t})}window.setTimeout(()=>this._mapMoved=!1,0)};window.addEventListener("pointermove",h,{capture:!0,passive:!1}),window.addEventListener("pointerup",p,!0),window.addEventListener("pointercancel",p,!0)}_mapDropAt(t,e){var i,o;const s=this.renderRoot,r=(null!==(o=null===(i=s.elementsFromPoint)||void 0===i?void 0:i.call(s,t,e))&&void 0!==o?o:[]).find(t=>{var e;return null===(e=t.classList)||void 0===e?void 0:e.contains("cm-col")});if(!(null==r?void 0:r.dataset.slot))return null;let n;try{n=JSON.parse(r.dataset.slot)}catch(t){return null}const a=Array.from(r.querySelectorAll(".cm-chip"));let l=a.length;for(let t=0;t<a.length;t++){const i=a[t].getBoundingClientRect();if(e<i.top+i.height/2){l=t;break}}return{slot:n,index:l}}_mapDown(t,e,i){if("mouse"===t.pointerType&&0!==t.button)return;const o=t.clientX,s=t.clientY;let r=!1;this._mapMoved=!1;const n=t=>{if(!r){if(Math.hypot(t.clientX-o,t.clientY-s)<6)return;r=!0,this._mapMoved=!0}t.preventDefault(),this._mapDrag={rel:e,x:t.clientX,y:t.clientY,label:this._moduleLabel(i),icon:this._moduleIcon(i),drop:this._mapDropAt(t.clientX,t.clientY)}},a=t=>{window.removeEventListener("pointermove",n,!0),window.removeEventListener("pointerup",a,!0),window.removeEventListener("pointercancel",a,!0);const i=this._mapDrag;if(this._mapDrag=null,r&&(null==i?void 0:i.drop)&&"pointerup"===t.type&&this._sel){const t=this._sel.slice(0,-1),o=this._sel[this._sel.length-1],s=xt(this._draft,t,o,e,o,i.drop.slot,i.drop.index);s&&s.config!==this._draft&&this._setCard(this._sel,R(s.config,this._sel),"code")}window.setTimeout(()=>this._mapMoved=!1,0)};window.addEventListener("pointermove",n,{capture:!0,passive:!1}),window.addEventListener("pointerup",a,!0),window.addEventListener("pointercancel",a,!0)}_childParents(t){const e=[];for(let i=1;i<t.length-1;i++)"modules"===t[i-1]&&"number"==typeof t[i]&&e.push(t.slice(0,i+1));return e}_childBar(t){var e,i;const s=t[t.length-1],r=null!==(e=this._childSel)&&void 0!==e?e:[],n=null!==(i=this._childParents(r).pop())&&void 0!==i?i:null;return o.qy` <div class="p-bar slim">
      <span class="p-hint">
        <button class="link" @click=${()=>this._pickChild(s,n)}>
          <ha-icon icon="mdi:arrow-left"></ha-icon>${this._t("back_to","Back to")}
          ${n?this._moduleLabel(ut(R(this._draft,t),n)):this._label(R(this._draft,t))}
        </button>
      </span>
      <div class="p-actions">
        <button
          class="ib"
          title=${this._t("child_out","Take out: make it a card of its own")}
          @click=${()=>this._childOut(s,r)}
        >
          <ha-icon icon="mdi:arrow-top-left"></ha-icon>
        </button>
        <button
          class="ib"
          title=${this._t("delete","Remove")}
          @click=${()=>this._deleteChild(s,r)}
        >
          <ha-icon icon="mdi:delete-outline"></ha-icon>
        </button>
      </div>
    </div>`}_modeSwitch(){return o.qy`<div class="seg">
      <button
        class=${this._code?"":"on"}
        @click=${()=>{this._code=!1}}
      >
        <ha-icon icon="mdi:tune-variant"></ha-icon>${this._t("visual","Visual")}
      </button>
      <button
        class=${this._code?"on":""}
        @click=${()=>{this._code=!0}}
      >
        <ha-icon icon="mdi:code-braces"></ha-icon>${this._t("code","Code")}
      </button>
    </div>`}_renderCode(){var t;return!this._haCode&&this.hass&&(t=this.hass,customElements.get("ha-code-editor")?Promise.resolve(!0):(null!=ve||(ve=(async()=>{try{await me(t,{type:"vertical-stack",cards:[]})}catch(t){}return await Promise.race([customElements.whenDefined("ha-code-editor"),new Promise(t=>setTimeout(t,5e3))]),!!customElements.get("ha-code-editor")})()),ve)).then(t=>this._haCode=t),this._haCode?o.qy`
        <div class="code-box ${this._codeError?"bad":""}">
          <ha-code-editor
            mode="yaml"
            .hass=${this.hass}
            .value=${this._codeText}
            autocomplete-entities
            autocomplete-icons
            dir="ltr"
            aria-label=${this._t("code","Code")}
            @value-changed=${this._onCodeInput}
          ></ha-code-editor>
        </div>
        ${this._codeError?o.qy`<div class="code-err">${this._codeError}</div>`:o.s6}
      `:o.qy`
      <textarea
        class="code ${this._codeError?"bad":""}"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
        aria-label=${this._t("code","Code")}
        .value=${this._codeText}
        @input=${this._onCodeInput}
      ></textarea>
      ${this._codeError?o.qy`<div class="code-err">${this._codeError}</div>`:o.s6}
    `}_renderCardPanel(t){var e,i;const s=this._sel;if(!s)return o.qy``;const r=this._refs(),n=Le(s),a=r.filter(t=>n.startsWith(`${Le(t.path)}/`)),l=this._draft.views[this._view],d=null!==this._childSel&&null!==(e=ut(t,this._childSel))&&void 0!==e?e:void 0,c=s[s.length-1],h=this._fsEdit()?this._fs:null,p=this._part(),u=!this._code&&null===this._childSel&&("main"===this._ptab||!!p)&&this._manyModules(t),g=u&&!p;if(h&&h.selection.length>1&&h.selection.includes(c))return this._renderManyPanel(s,h);const m=!this._haTabs(s)||"size"!==this._ptab&&"show"!==this._ptab?null:this._ptab;return o.qy`
      <div class="p-head">
        <div class="p-icon">
          <ha-icon
            icon=${p?null===p.column?"mdi:view-agenda-outline":"mdi:view-column-outline":d?this._moduleIcon(d):tt(t.type)}
          ></ha-icon>
        </div>
        <div class="p-titles">
          <div class="p-name">
            ${p?this._partLabel(p,t):d?this._moduleLabel(d):this._label(t)}
          </div>
          <div class="crumbs">
            <button @click=${()=>this._select(null)}>
              ${(null==l?void 0:l.title)||`${this._t("page","Page")} ${this._view+1}`}
            </button>
            ${a.map(t=>o.qy`<ha-icon icon="mdi:chevron-right"></ha-icon>
                  <button @click=${()=>this._select(t.path)}>${this._label(t.config)}</button>`)}
            <ha-icon icon="mdi:chevron-right"></ha-icon>
            ${p?o.qy`<button @click=${()=>this._pickPart(null)}>${this._label(t)}</button> ${null!==p.column?o.qy`<ha-icon icon="mdi:chevron-right"></ha-icon>
                            <button @click=${()=>this._pickPart({row:p.row,column:null})}>
                              ${this._partLabel({row:p.row,column:null},t)}
                            </button>`:o.s6}`:d?o.qy`<button @click=${()=>this._pickChild(c,null)}>
                        ${this._label(t)}
                      </button>
                      ${this._childParents(null!==(i=this._childSel)&&void 0!==i?i:[]).map(e=>o.qy`<ha-icon icon="mdi:chevron-right"></ha-icon>
                            <button @click=${()=>this._pickChild(c,e)}>
                              ${this._moduleLabel(ut(t,e))}
                            </button>`)}`:o.qy`<span>${Q(t.type)}</span>`}
          </div>
        </div>
        <button class="ib" title=${this._t("close","Close")} @click=${()=>this._select(null)}>
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      ${this._renderPanelTabs(s)}
      <div class="p-body ${!this._code&&Z(t.type)?"flush":""}">
        ${!this._code&&"layout"===this._ptab&&this._hasPosition(s)?this._renderArrange(s):o.s6}
        ${this._code||"size"!==m?o.s6:this._renderSize(s)}
        ${this._code||"show"!==m?o.s6:this._renderVisibility(s)}
        ${!this._code&&"card"===this._ptab&&Z(t.type)&&this._inSection(s)?this._renderSize(s):o.s6}
        ${this._code?this._renderCode():o.qy`
                ${"loading"===this._editor?o.qy`<div class="empty">
                        <ha-icon class="spin" icon="mdi:loading"></ha-icon
                        >${this._t("loading_settings","Loading settings…")}
                      </div>`:o.s6}
                ${"none"===this._editor?o.qy`<div class="p-note">
                        <ha-icon icon="mdi:information-outline"></ha-icon>
                        <div>
                          ${this._t("no_form","This card has no settings form of its own. Switch to Code to edit it.")}
                        </div>
                      </div>`:o.s6}
                ${u?this._renderCardMap(t,c):o.s6}
                <div
                  id="editor-host"
                  ?hidden=${g||!!m||"layout"===this._ptab&&!this._modInfo.single&&this._hasPosition(s)}
                ></div>
              `}
      </div>
    `}_renderBackground(t){var e,i,s,r,n;const a=null!==(e=this._bgKind)&&void 0!==e?e:B(t.background),l=t.background,d=function(t){if("string"!=typeof t)return null;const e=H.exec(t.trim());return e&&e[1]&&e[2]&&e[3]?{direction:e[1],from:e[2],to:e[3]}:null}(l),c="color"===a?{color:U("string"==typeof l&&"color"===B(l)?l:"#1f2a44")}:"gradient"===a?{from:U(null!==(i=null==d?void 0:d.from)&&void 0!==i?i:"#1f2a44"),to:U(null!==(s=null==d?void 0:d.to)&&void 0!==s?s:"#0b1020"),direction:null!==(r=null==d?void 0:d.direction)&&void 0!==r?r:"to bottom"}:"css"===a?{css:"string"==typeof l?l:""}:"image"===a&&l&&"object"==typeof l?l:{};return o.qy`
      <div class="group-title bg-group">${this._t("background","Background")}</div>
      <div class="bg-kinds" role="radiogroup" aria-label=${this._t("background","Background")}>
        ${Se.map(t=>o.qy`<button
              class="bg-kind ${a===t.id?"on":""}"
              role="radio"
              aria-checked=${a===t.id?"true":"false"}
              @click=${()=>this._pickBgKind(t.id)}
            >
              <ha-icon icon=${t.icon}></ha-icon>${this._t(`bg_kind_${t.id}`,t.label)}
            </button>`)}
      </div>
      ${"none"===a?o.s6:o.qy`<ha-form
              .hass=${this.hass}
              .data=${c}
              .schema=${this._bgSchema(a,t)}
              .computeLabel=${this._bgLabel}
              @value-changed=${t=>{t.stopPropagation(),this._setBackground(t.detail.value)}}
            ></ha-form>`}
      ${!t.background&&(null===(n=this._draft)||void 0===n?void 0:n.background)?o.qy`<div class="hint">
              ${this._t("bg_inherit","This page shows the dashboard's own background until you pick one here.")}
            </div>`:o.s6}
      ${this._isFreeSpace()?o.qy`<div class="hint">
              ${this._t("bg_fs_hint","A FreeSpace page can also have its own canvas colour, in the canvas tool above the page. This background sits behind it.")}
            </div>`:o.s6}
    `}_pickBgKind(t){var e,i;this._bgKind=t;const o=null===(i=null===(e=this._draft)||void 0===e?void 0:e.views)||void 0===i?void 0:i[this._view];o&&("none"===t?this._setBackground({}):"color"===t&&"color"!==B(o.background)?this._setBackground({color:U("#1f2a44")}):"gradient"===t&&"gradient"!==B(o.background)&&this._setBackground({from:U("#1f2a44"),to:U("#0b1020"),direction:"to bottom"}))}_renderArrange(t){var e,i,s;const r=this._fsEdit()?this._fs:null,n=t[t.length-1];if(!r||"number"!=typeof n||!r.selection.includes(n))return o.s6;const a=r.count>1,l=a||(null===(e=r.sel)||void 0===e?void 0:e.index)!==n?null:r.sel;if(!a&&!l)return o.s6;const d=!!(null==l?void 0:l.locked),c=!r.editing,h=(t,e,i,s={})=>o.qy`<button
        class="ib ar-btn ${s.on?"on":""}"
        title=${e}
        aria-label=${e}
        aria-pressed=${s.on?"true":"false"}
        ?disabled=${c||!!s.disabled}
        @click=${()=>this._fsCmd(Object.assign({index:n},i))}
      >
        <ha-icon icon=${t}></ha-icon>
      </button>`,p=(t,e,i,s=!1)=>o.qy`<label class="ar-num">
        <span>${e}</span>
        <input
          type="number"
          inputmode="numeric"
          .value=${String(i)}
          ?disabled=${c||s}
          @change=${e=>this._fsCmd({type:"set-field",index:n,key:t,value:e.target.value})}
        />
      </label>`,u=(t,e,i)=>h(e,i,{type:"align",align:t,target:"selection"},{disabled:d}),g=null!==(s=null===(i=Ce.find(t=>t.id===r.breakpoint))||void 0===i?void 0:i.label)&&void 0!==s?s:"";return o.qy`
      <div class="arrange ${this._arrangeOpen?"open":""}">
        <button
          class="ar-head"
          aria-expanded=${this._arrangeOpen?"true":"false"}
          @click=${()=>this._arrangeOpen=!this._arrangeOpen}
        >
          <ha-icon icon="mdi:move-resize"></ha-icon>
          <span class="ar-title"
            >${a?`${r.count} ${this._t("ar_many","cards picked")}`:this._t("ar_title","Position and size")}</span
          >
          <span class="ar-sum">${l?`${l.w} × ${l.h}`:""}${g?` · ${g}`:""}</span>
          <ha-icon class="ar-caret" icon="mdi:chevron-down"></ha-icon>
        </button>
        ${this._arrangeOpen?o.qy`<div class="ar-body">
                ${r.editing?o.s6:o.qy`<div class="hint" style="margin:0 0 8px">
                        ${this._t("ar_follow","This screen size follows the Desktop layout. Pick Custom on the page to arrange it on its own.")}
                      </div>`}
                ${l?o.qy`<div class="ar-grid">
                          ${p("x",this._t("ar_x","Left"),l.x,d)}
                          ${p("y",this._t("ar_y","Top"),l.y,d)}
                          ${p("w",this._t("ar_w","Width"),l.w,d)}
                          ${p("h",this._t("ar_h","Height"),l.h,d||l.auto_h)}
                          ${p("r",this._t("ar_r","Turn °"),l.r,d)}
                        </div>
                        <div class="ar-row">
                          <span class="ar-label">${this._t("ar_size","Size")}</span>
                          ${h("mdi:arrow-collapse-vertical",this._t("ar_auto_h","Height follows what is in the card"),{type:"toggle-flag",flag:"auto_h"},{on:l.auto_h,disabled:d})}
                          ${h("mdi:aspect-ratio",this._t("ar_ratio","Keep the shape when resizing"),{type:"toggle-flag",flag:"keep_ratio"},{on:l.keep_ratio,disabled:d})}
                        </div>`:o.s6}
                <div class="ar-row">
                  <span class="ar-label"
                    >${a?this._t("ar_line_up","Line up"):this._t("ar_on_page","On the page")}</span
                  >
                  ${u("left","mdi:align-horizontal-left",this._t("al_left","Left"))}
                  ${u("center","mdi:align-horizontal-center",this._t("al_center","Center"))}
                  ${u("right","mdi:align-horizontal-right",this._t("al_right","Right"))}
                  ${u("top","mdi:align-vertical-top",this._t("al_top","Top"))}
                  ${a?o.qy`${u("middle","mdi:align-vertical-center",this._t("al_middle","Middle"))}
                        ${u("bottom","mdi:align-vertical-bottom",this._t("al_bottom","Bottom"))}`:o.s6}
                </div>
                ${a&&r.count>2?o.qy`<div class="ar-row">
                        <span class="ar-label">${this._t("ar_space","Space evenly")}</span>
                        ${h("mdi:distribute-horizontal-center",this._t("ar_space_h","Across"),{type:"distribute",axis:"horizontal"})}
                        ${h("mdi:distribute-vertical-center",this._t("ar_space_v","Down"),{type:"distribute",axis:"vertical"})}
                      </div>`:o.s6}
                ${l?o.qy`<div class="ar-row">
                        <span class="ar-label">${this._t("ar_order","In front or behind")}</span>
                        ${h("mdi:arrange-bring-to-front",this._t("z_front","Bring to front"),{type:"z-order",action:"front"})}
                        ${h("mdi:arrange-bring-forward",this._t("z_forward","Bring forward"),{type:"z-order",action:"forward"})}
                        ${h("mdi:arrange-send-backward",this._t("z_backward","Send backward"),{type:"z-order",action:"backward"})}
                        ${h("mdi:arrange-send-to-back",this._t("z_back","Send to back"),{type:"z-order",action:"back"})}
                      </div>`:o.s6}
                <div class="ar-row ${r.pinsActive?"":"muted"}">
                  <span class="ar-label">${this._t("ar_pin","On wider screens")}</span>
                  ${h("mdi:format-horizontal-align-left",this._t("pin_left","Stay on the left"),{type:"pin",pin:"left"},{on:"left"===(null==l?void 0:l.pin)})}
                  ${h("mdi:format-horizontal-align-center",this._t("pin_center","Stay in the middle"),{type:"pin",pin:"center"},{on:"center"===(null==l?void 0:l.pin)})}
                  ${h("mdi:format-horizontal-align-right",this._t("pin_right","Stay on the right"),{type:"pin",pin:"right"},{on:"right"===(null==l?void 0:l.pin)})}
                  ${h("mdi:arrow-expand-horizontal",this._t("pin_stretch","Stretch with the screen"),{type:"pin",pin:"stretch"},{on:"stretch"===(null==l?void 0:l.pin)})}
                </div>
                ${r.pinsActive?o.s6:o.qy`<div class="hint" style="margin:-2px 0 8px">
                        ${this._t("ar_pin_off","Works when Full width is on (Ultra Card Hub, Home).")}
                      </div>`}
                <div class="ar-row">
                  <span class="ar-label">${this._t("ar_more","More")}</span>
                  ${h((null==l?void 0:l.locked)?"mdi:lock":"mdi:lock-open-variant-outline",(null==l?void 0:l.locked)?this._t("l_unlock","Unlock"):this._t("l_lock","Lock in place"),{type:"toggle-flag",flag:"locked"},{on:!!(null==l?void 0:l.locked)})}
                  ${h((null==l?void 0:l.hidden)?"mdi:eye-off-outline":"mdi:eye-outline",(null==l?void 0:l.hidden)?this._t("l_show_size","Show on this screen size"):this._t("l_hide","Hide on this screen size"),{type:"toggle-flag",flag:"hidden"},{on:!!(null==l?void 0:l.hidden)})}
                  ${a?h("mdi:group",this._t("m_group","Group these cards"),{type:"group",grouped:!0}):o.s6}
                  ${r.grouped?h("mdi:ungroup",this._t("m_ungroup","Ungroup"),{type:"group",grouped:!1}):o.s6}
                  ${"desktop"!==r.breakpoint?h("mdi:restore",this._t("ar_reset","Put back where Desktop has it"),{type:"reset-desktop"}):o.s6}
                </div>
              </div>`:o.s6}
      </div>
    `}_renderPagePanel(t){var e;const i=null!==(e=t[this._view])&&void 0!==e?e:{},s=!!customElements.get("ha-form");return o.qy`
      <div class="p-head">
        <div class="p-icon"><ha-icon icon=${i.icon||"mdi:file-outline"}></ha-icon></div>
        <div class="p-titles">
          <div class="p-name">${i.title||`${this._t("page","Page")} ${this._view+1}`}</div>
          <div class="crumbs">
            <span
              >${this._t("page_settings","Page settings")} ·
              ${this._t("page_hint","click a card to edit it")}</span
            >
          </div>
        </div>
        ${"narrow"===this.layout?o.qy`<button
                class="ib"
                title=${this._t("close","Close")}
                @click=${()=>{this._sheet=!1}}
              >
                <ha-icon icon="mdi:close"></ha-icon>
              </button>`:o.s6}
      </div>
      <div class="p-bar">
        ${this._modeSwitch()}
        <div class="p-actions">
          <button
            class="ib"
            title=${this._t("page_left","Move page left")}
            ?disabled=${0===this._view}
            @click=${()=>this._movePage(-1)}
          >
            <ha-icon icon="mdi:arrow-left"></ha-icon>
          </button>
          <button
            class="ib"
            title=${this._t("page_right","Move page right")}
            ?disabled=${this._view>=t.length-1}
            @click=${()=>this._movePage(1)}
          >
            <ha-icon icon="mdi:arrow-right"></ha-icon>
          </button>
          <button
            class="ib"
            title=${this._t("duplicate","Duplicate")}
            @click=${this._duplicatePage}
          >
            <ha-icon icon="mdi:content-duplicate"></ha-icon>
          </button>
          <button
            class="ib danger"
            title=${this._t("delete_page","Remove this page")}
            ?disabled=${t.length<2}
            @click=${this._deletePage}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
      </div>
      <div class="p-body">
        ${this._code?this._renderCode():s?o.qy`
                  <ha-form
                    .hass=${this.hass}
                    .data=${i}
                    .schema=${this._viewSchema(i)}
                    .computeLabel=${this._viewLabel}
                    @value-changed=${t=>{t.stopPropagation(),this._setView(t.detail.value)}}
                  ></ha-form>
                  ${this._renderBackground(i)}
                  <div class="group-title">${this._t("layout","Layout")}</div>
                  ${i.strategy?o.s6:this._renderPageKinds(i)}
                `:o.qy`<div class="p-note">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <div>${this._t("no_page_form","Switch to Code to edit this page.")}</div>
                </div>`}
      </div>
    `}_renderFly(t,e=!1){var i,s,r;const n=o.qy`<button
      class="ib"
      title=${this._t("close","Close")}
      @click=${()=>{this._fly=null}}
    >
      <ha-icon icon="mdi:close"></ha-icon>
    </button>`;if("layers"===t&&this._fsEdit()&&this._fs){const t=this._fs;return o.qy`
        ${e?o.s6:o.qy`<div class="fly-head"><span>${this._t("layers","Layers")}</span>${n}</div>`}
        <div class="fly-scroll">
          <div class="fly-note">
            ${this._t("layers_fs_hint2","Top of the list sits in front. Drag a row to reorder it, onto a group to join it, or onto a container to put it inside.")}
          </div>
          ${t.selection.length>1&&!this._oneGroup(t)?o.qy`<button
                  class="btn small layers-group"
                  ?disabled=${!t.editing}
                  @click=${()=>this._fsCmd({type:"group",grouped:!0})}
                >
                  <ha-icon icon="mdi:group"></ha-icon>
                  ${this._t("group_sel","Group")} ${t.selection.length}
                  ${this._t("cards_word","cards")}
                </button>`:o.s6}
          ${0===t.layers.length?o.qy`<div class="empty">
                  <ha-icon icon="mdi:layers-outline"></ha-icon>
                  ${this._t("layers_empty","This page is empty. Add your first card.")}
                </div>`:this._renderFsTree(t)}
        </div>
      `}if("layers"===t){const t=this._refs();let i=-1;return o.qy`
        ${e?o.s6:o.qy`<div class="fly-head"><span>${this._t("layers","Layers")}</span>${n}</div>`}
        <div class="fly-scroll">
          ${0===t.length?o.qy`<div class="empty">
                  <ha-icon icon="mdi:layers-outline"></ha-icon>
                  ${this._t("layers_empty","This page is empty. Add your first card.")}
                  <div style="margin-top:12px">
                    <button
                      class="btn primary small"
                      @click=${()=>{this._fly="add"}}
                    >
                      <ha-icon icon="mdi:plus"></ha-icon>${this._t("add_card","Add a card")}
                    </button>
                  </div>
                </div>`:t.map(t=>{var e;const s=t.section,r=0===t.depth&&s!==i&&void 0!==s?o.qy`<div
                          class="sec-label"
                          @contextmenu=${t=>this._openMenu(t,null,s)}
                          @dragover=${t=>{this._rowDrag&&t.preventDefault()}}
                          @drop=${t=>{t.preventDefault();const e=this._rowDrag;this._rowDrag=null,this._rowDrop=null,e&&this._moveCardTo(e,["views",this._view,"sections",s,"cards"],0)}}
                        >
                          ${this._sectionLabel(s)}
                        </div>`:o.s6,n=Le(t.path),a="number"==typeof t.path[t.path.length-1];return 0===t.depth&&(i=t.section),o.qy`${r}
                    <button
                      class="layer ${Te(t.path,this._sel)?"sel":""} ${Te(t.path,this._hover)?"hover":""} ${(null===(e=this._rowDrop)||void 0===e?void 0:e.key)===n?this._rowDrop.after?"drop-after":"drop-before":""}"
                      style="--depth:${t.depth}"
                      draggable=${a?"true":"false"}
                      @dragstart=${e=>{var i;null===(i=e.dataTransfer)||void 0===i||i.setData("text/plain",n),e.dataTransfer&&(e.dataTransfer.effectAllowed="move"),this._rowDrag=t.path}}
                      @dragover=${t=>{var e;const i=this._rowDrag;if(!i||!a||`${n}/`.startsWith(`${Le(i)}/`))return;t.preventDefault();const o=t.currentTarget.getBoundingClientRect(),s=t.clientY>o.top+o.height/2;(null===(e=this._rowDrop)||void 0===e?void 0:e.key)===n&&this._rowDrop.after===s||(this._rowDrop={key:n,after:s})}}
                      @drop=${e=>{var i;e.preventDefault(),this._dropRow(t.path,!!(null===(i=this._rowDrop)||void 0===i?void 0:i.after))}}
                      @dragend=${()=>{this._rowDrag=null,this._rowDrop=null}}
                      @click=${()=>this._select(t.path)}
                      @contextmenu=${e=>{this._select(t.path),this._openMenu(e,t.path)}}
                      @pointerenter=${()=>{this._hoverEl=null,this._hover=t.path,this._placeRings()}}
                      @pointerleave=${this._onCanvasLeave}
                    >
                      <ha-icon icon=${tt(t.config.type)}></ha-icon>
                      <span class="l-text">
                        <span class="l-name">${this._label(t.config)}</span>
                        <span class="l-type">${Q(t.config.type)}</span>
                      </span>
                    </button>`})}
        </div>
      `}if("settings"===t)return this._renderSettings(n);if("add"===t){const t=this._addQuery.trim().toLowerCase(),e="pro"===this._addFilter?[]:Me.filter(e=>!t||e.label.toLowerCase().includes(t)||e.type.includes(t)),a=!!customElements.get("ultra-card"),l=null!==(r=null===(s=null===(i=this._draft)||void 0===i?void 0:i.views)||void 0===s?void 0:s[this._view])&&void 0!==r?r:{},h="sections"===l.type||Array.isArray(l.sections),p=this._addFilter,u=(a?function(t,e,i=""){const o=i.trim().toLowerCase(),s=(t,e)=>t.title.localeCompare(e.title);return[...e].sort((t,e)=>t.order-e.order).map(e=>{const i=!!o&&e.label.toLowerCase().includes(o),r=t.filter(t=>t.category===e.id&&!it.has(t.type)).filter(t=>!o||i||t.title.toLowerCase().includes(o)||t.type.toLowerCase().includes(o)||(t.tags||[]).some(t=>t.toLowerCase().includes(o))).map(t=>({type:t.type,title:t.title,icon:t.icon,pro:(t.tags||[]).includes("pro")}));return{id:e.id,label:e.label,icon:e.icon,free:r.filter(t=>!t.pro).sort(s),pro:r.filter(t=>t.pro).sort(s)}}).filter(t=>t.free.length+t.pro.length>0)}(c,d,t):[]).map(t=>Object.assign(Object.assign({},t),{free:"pro"===p?[]:t.free,pro:"free"===p?[]:t.pro})).filter(t=>t.free.length+t.pro.length>0),g=this._hasPro(),m=!t||e.length||u.length?"":t,_=t=>o.qy`<button
          class="add-tile ${t.pro?"pro":"free"}"
          title=${t.pro&&!g?this._t("add_pro_hint","Needs Ultra Card Pro to show on your dashboard"):t.title}
          @pointerdown=${e=>this._onAddDown(e,t.title,()=>this._moduleCardConfig(t.type))}
          @click=${()=>this._addModule(t.type)}
        >
          <span class="add-tag ${t.pro?"pro":"free"}"
            >${t.pro?o.qy`${g?o.s6:o.qy`<ha-icon icon="mdi:lock"></ha-icon>`}${this._t("tag_pro","Pro")}`:this._t("tag_free","Free")}</span
          >
          <ha-icon icon=${t.icon}></ha-icon>${t.title}
        </button>`;return o.qy`
        <div class="fly-head"><span>${this._t("add","Add")}</span>${n}</div>
        ${null!==this._addToCard?o.qy`<div class="add-target">
                <ha-icon icon="mdi:subdirectory-arrow-right"></ha-icon>
                <span>
                  ${this._t("adding_to","Your pick goes into")}
                  <b>${this._label(R(this._draft,[...this._cardsPath(),this._addToCard]))}</b>
                </span>
                <button
                  class="ib small"
                  title=${this._t("add_as_card","Add as its own card instead")}
                  @click=${()=>this._addToCard=null}
                >
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </div>`:o.s6}
        <label class="search">
          <ha-icon icon="mdi:magnify"></ha-icon>
          <input
            type="search"
            .value=${this._addQuery}
            placeholder=${this._t("add_search","Search cards")}
            @input=${t=>{this._addQuery=t.target.value}}
          />
        </label>
        ${a?o.qy`<div class="add-filter" role="tablist">
                ${["all","free","pro"].map(t=>o.qy`<button
                      role="tab"
                      aria-selected=${p===t}
                      class=${p===t?"on":""}
                      @click=${()=>this._addFilter=t}
                    >
                      ${this._t(`add_filter_${t}`,"all"===t?"All":"free"===t?"Free":"Pro")}
                    </button>`)}
              </div>`:o.s6}
        <div class="fly-scroll">
          <div class="add-grid">
            ${!a||"pro"===p||t&&!"ultra card".includes(t)?o.s6:o.qy`<button
                    class="add-tile wide"
                    @pointerdown=${t=>this._onAddDown(t,"Ultra Card",()=>_e(this.hass,"custom:ultra-card"))}
                    @click=${()=>this._addCard("custom:ultra-card")}
                  >
                    <ha-icon icon="mdi:cards"></ha-icon>Ultra Card
                  </button>`}
          </div>
          ${u.map(t=>o.qy`
              <div class="add-title">
                <ha-icon icon=${t.icon}></ha-icon>
                <span>Ultra Card · ${this._t(`cat_${t.id}`,t.label)}</span>
                <span class="add-count">${t.free.length+t.pro.length}</span>
              </div>
              <div class="add-grid">${[...t.free,...t.pro].map(_)}</div>
            `)}
          ${e.length?o.qy`<div class="add-title">
                  <ha-icon icon="mdi:home-assistant"></ha-icon>
                  <span>${this._t("add_ha_cards","Home Assistant cards")}</span>
                  <span class="add-count">${e.length}</span>
                </div>`:o.s6}
          <div class="add-grid">
            ${e.map(t=>o.qy`<button
                  class="add-tile"
                  @pointerdown=${e=>this._onAddDown(e,t.label,()=>_e(this.hass,t.type))}
                  @click=${()=>this._addCard(t.type)}
                >
                  <ha-icon icon=${t.icon}></ha-icon>${t.label}
                </button>`)}
            ${m?o.qy`<button class="add-tile wide" @click=${()=>this._addCard(m)}>
                    <ha-icon icon="mdi:card-plus-outline"></ha-icon
                    >${this._t("add_by_type","Add card type")} "${m}"
                  </button>`:o.s6}
          </div>
          ${h&&!t?o.qy`<button class="btn block" @click=${this._addSection}>
                  <ha-icon icon="mdi:table-column-plus-after"></ha-icon
                  >${this._t("add_section","Add a section")}
                </button>`:o.s6}
          <div class="empty" style="padding:12px 4px;text-align:left">
            ${this._sel?this._t("add_hint_sel","Click to add right after the card you have selected, or drag a tile onto the page."):this._t("add_hint","Click a tile to add it at the end of the page, or drag it to where you want it.")}
          </div>
        </div>
      `}const a=t=>{var e,i;try{return new Date(t).toLocaleString(null===(i=null===(e=this.hass)||void 0===e?void 0:e.locale)||void 0===i?void 0:i.language,{dateStyle:"medium",timeStyle:"short"})}catch(e){return new Date(t).toLocaleString()}};return o.qy`
      <div class="fly-head"><span>${this._t("history","History")}</span>${n}</div>
      <div class="fly-scroll">
        <div class="hist">
          <div>
            ${this._dirty?this._t("draft","Draft"):this._t("live","Up to date")}
            <small>${this._history.steps} ${this._t("undo_steps","steps you can undo")}</small>
          </div>
          <button class="btn small" ?disabled=${!this._dirty} @click=${this._discardDraft}>
            ${this._t("discard","Discard")}
          </button>
        </div>
        <div class="sec-label">${this._t("restore_points","Before each publish")}</div>
        ${0===this._restorePoints.length?o.qy`<div class="empty">
                <ha-icon icon="mdi:history"></ha-icon>
                ${this._t("restore_empty","Each time you publish, Studio keeps the version it replaced here so you can go back.")}
              </div>`:this._restorePoints.map(t=>o.qy`<div class="hist">
                    <div>${a(t.at)}</div>
                    <button
                      class="btn small"
                      @click=${()=>{this._history.push(t.config),this._applyHistory(t.config),this._showToast({icon:"mdi:history",text:this._t("restored","That version is now your draft. Publish to make it live."),action:this._t("undo","Undo"),run:()=>this._undo()})}}
                    >
                      ${this._t("restore","Restore")}
                    </button>
                  </div>`)}
      </div>
    `}}Fe.styles=a,Fe._ROOM_KEY="uc-studio:sidebar-before",be([(0,s.MZ)({attribute:!1})],Fe.prototype,"hass",void 0),be([(0,s.MZ)({reflect:!0})],Fe.prototype,"layout",void 0),be([(0,s.MZ)({type:Boolean,reflect:!0})],Fe.prototype,"touch",void 0),be([(0,s.wk)()],Fe.prototype,"_dashboards",void 0),be([(0,s.wk)()],Fe.prototype,"_dash",void 0),be([(0,s.wk)()],Fe.prototype,"_load",void 0),be([(0,s.wk)()],Fe.prototype,"_loadError",void 0),be([(0,s.wk)()],Fe.prototype,"_draft",void 0),be([(0,s.wk)()],Fe.prototype,"_published",void 0),be([(0,s.wk)()],Fe.prototype,"_review",void 0),be([(0,s.wk)()],Fe.prototype,"_view",void 0),be([(0,s.wk)()],Fe.prototype,"_menu",void 0),be([(0,s.wk)()],Fe.prototype,"_arrangeOpen",void 0),be([(0,s.wk)()],Fe.prototype,"_fsStale",void 0),be([(0,s.wk)()],Fe.prototype,"_copyFromOpen",void 0),be([(0,s.wk)()],Fe.prototype,"_keysOpen",void 0),be([(0,s.wk)()],Fe.prototype,"_visSection",void 0),be([(0,s.wk)()],Fe.prototype,"_dashEdit",void 0),be([(0,s.wk)()],Fe.prototype,"_copying",void 0),be([(0,s.wk)()],Fe.prototype,"_users",void 0),be([(0,s.wk)()],Fe.prototype,"_mismatch",void 0),be([(0,s.wk)()],Fe.prototype,"_bgKind",void 0),be([(0,s.wk)()],Fe.prototype,"_drop",void 0),be([(0,s.wk)()],Fe.prototype,"_ghost",void 0),be([(0,s.wk)()],Fe.prototype,"_rowDrop",void 0),be([(0,s.wk)()],Fe.prototype,"_dropIn",void 0),be([(0,s.wk)()],Fe.prototype,"_bgResolved",void 0),be([(0,s.wk)()],Fe.prototype,"_fs",void 0),be([(0,s.wk)()],Fe.prototype,"_layerDrag",void 0),be([(0,s.wk)()],Fe.prototype,"_folded",void 0),be([(0,s.wk)()],Fe.prototype,"_renaming",void 0),be([(0,s.wk)()],Fe.prototype,"_childSel",void 0),be([(0,s.wk)()],Fe.prototype,"_oldBuilder",void 0),be([(0,s.wk)()],Fe.prototype,"_layersOpen",void 0),be([(0,s.wk)()],Fe.prototype,"_layersH",void 0),be([(0,s.wk)()],Fe.prototype,"_addToCard",void 0),be([(0,s.wk)()],Fe.prototype,"_partSel",void 0),be([(0,s.wk)()],Fe.prototype,"_partHover",void 0),be([(0,s.wk)()],Fe.prototype,"_partRect",void 0),be([(0,s.wk)()],Fe.prototype,"_partHoverRect",void 0),be([(0,s.wk)()],Fe.prototype,"_mapDrag",void 0),be([(0,s.wk)()],Fe.prototype,"_partDrag",void 0),be([(0,s.wk)()],Fe.prototype,"_clip",void 0),be([(0,s.wk)()],Fe.prototype,"_sel",void 0),be([(0,s.wk)()],Fe.prototype,"_hover",void 0),be([(0,s.wk)()],Fe.prototype,"_device",void 0),be([(0,s.wk)()],Fe.prototype,"_preview",void 0),be([(0,s.wk)()],Fe.prototype,"_roomy",void 0),be([(0,s.wk)()],Fe.prototype,"_fly",void 0),be([(0,s.wk)()],Fe.prototype,"_sheet",void 0),be([(0,s.wk)()],Fe.prototype,"_sheetH",void 0),be([(0,s.wk)()],Fe.prototype,"_sheetDrag",void 0),be([(0,s.wk)()],Fe.prototype,"_code",void 0),be([(0,s.wk)()],Fe.prototype,"_ptab",void 0),be([(0,s.wk)()],Fe.prototype,"_modInfo",void 0),be([(0,s.wk)()],Fe.prototype,"_codeText",void 0),be([(0,s.wk)()],Fe.prototype,"_codeError",void 0),be([(0,s.wk)()],Fe.prototype,"_haCode",void 0),be([(0,s.wk)()],Fe.prototype,"_toast",void 0),be([(0,s.wk)()],Fe.prototype,"_publishing",void 0),be([(0,s.wk)()],Fe.prototype,"_conflict",void 0),be([(0,s.wk)()],Fe.prototype,"_selRect",void 0),be([(0,s.wk)()],Fe.prototype,"_hoverRect",void 0),be([(0,s.wk)()],Fe.prototype,"_addQuery",void 0),be([(0,s.wk)()],Fe.prototype,"_prefs",void 0),be([(0,s.wk)()],Fe.prototype,"_addFilter",void 0),be([(0,s.wk)()],Fe.prototype,"_editor",void 0),be([(0,s.wk)()],Fe.prototype,"_panelWidth",void 0),be([(0,s.wk)()],Fe.prototype,"_tight",void 0),be([(0,s.wk)()],Fe.prototype,"_dragging",void 0),be([(0,s.wk)()],Fe.prototype,"_restorePoints",void 0),customElements.get("uc-studio")||customElements.define("uc-studio",Fe)},7804(t,e,i){i.d(e,{WL:()=>o});class o{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}i.d(e,["OA",0,{ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},"u$",0,t=>(...e)=>({_$litDirective$:t,values:e})])},1145(t,e,i){i.d(e,{W:()=>a});var o=i(6752),s=/*#__PURE__*/i(7804);const r="important",n=" !"+r,a=(0,s.u$)(class extends s.WL{constructor(t){if(super(t),t.type!==s.OA.ATTRIBUTE||"style"!==t.name||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const o=t[i];return null==o?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(t,[e]){const{style:i}=t.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(e)),this.render(e);for(const t of this.ft)null==e[t]&&(this.ft.delete(t),t.includes("-")?i.removeProperty(t):i[t]=null);for(const t in e){const o=e[t];if(null!=o){this.ft.add(t);const e="string"==typeof o&&o.endsWith(n);t.includes("-")||e?i.setProperty(t,e?o.slice(0,-11):o,e?r:""):i[t]=o}}return o.c0}})}};