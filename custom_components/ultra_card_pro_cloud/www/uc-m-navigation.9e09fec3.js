export const __webpack_esm_ids__=[4515];export const __webpack_esm_modules__={3917(e,i,t){var a=t(2618),o=t(4791),n=function(e,i,t,a){var o,n=arguments.length,l=n<3?i:null===a?a=Object.getOwnPropertyDescriptor(i,t):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)l=Reflect.decorate(e,i,t,a);else for(var r=e.length-1;r>=0;r--)(o=e[r])&&(l=(n<3?o(l):n>3?o(i,t,l):o(i,t))||l);return n>3&&l&&Object.defineProperty(i,t,l),l};let l=class extends a.WF{constructor(){super(...arguments),this.value="",this.label="Navigation Target",this.disabled=!1}_valueChanged(e){const i=e.detail.value;this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:i},bubbles:!0,composed:!0}))}render(){return a.qy`
      <div class="navigation-picker">
        ${this.label?a.qy`<label class="label">${this.label}</label>`:""}
        ${this.helper?a.qy`<div class="helper">${this.helper}</div>`:""}

        <ha-selector
          .hass=${this.hass}
          .selector=${{navigation:{}}}
          .value=${this.value}
          .disabled=${this.disabled}
          @value-changed=${this._valueChanged}
        ></ha-selector>
      </div>
    `}};l.styles=a.AH`
    :host {
      display: block;
    }

    .navigation-picker {
      width: 100%;
    }

    .label {
      display: block;
      font-weight: 500;
      color: var(--primary-text-color);
      margin-bottom: 8px;
    }

    .helper {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-bottom: 8px;
    }

    ha-selector {
      width: 100%;
      display: block;
    }
  `,n([(0,o.MZ)({attribute:!1})],l.prototype,"hass",void 0),n([(0,o.MZ)()],l.prototype,"value",void 0),n([(0,o.MZ)()],l.prototype,"label",void 0),n([(0,o.MZ)()],l.prototype,"helper",void 0),n([(0,o.MZ)({type:Boolean})],l.prototype,"disabled",void 0),l=n([(0,o.EM)("ultra-navigation-picker")],l)},3072(e,i,t){var a=t(2618),o=t(4791),n=function(e,i,t,a){var o,n=arguments.length,l=n<3?i:null===a?a=Object.getOwnPropertyDescriptor(i,t):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)l=Reflect.decorate(e,i,t,a);else for(var r=e.length-1;r>=0;r--)(o=e[r])&&(l=(n<3?o(l):n>3?o(i,t,l):o(i,t))||l);return n>3&&l&&Object.defineProperty(i,t,l),l};class l extends a.WF{constructor(){super(...arguments),this.value="",this.type="text",this.placeholder="",this.label="",this.helper="",this.multiline=!1,this.rows=3,this.disabled=!1}focus(e){var i;null===(i=this._input)||void 0===i||i.focus(e)}_onInput(e){this.value=e.target.value}render(){var e,i,t,o,n,l,r;const s=this.multiline?a.qy`<textarea
          class="uc-tf-input"
          .value=${null!==(e=this.value)&&void 0!==e?e:""}
          rows=${this.rows}
          placeholder=${this.placeholder||a.s6}
          aria-label=${this.label||this.placeholder||a.s6}
          ?disabled=${this.disabled}
          @input=${this._onInput}
        ></textarea>`:a.qy`<input
          class="uc-tf-input"
          .value=${null!==(i=this.value)&&void 0!==i?i:""}
          type=${this.type||"text"}
          placeholder=${this.placeholder||a.s6}
          min=${null!==(t=this.min)&&void 0!==t?t:a.s6}
          max=${null!==(o=this.max)&&void 0!==o?o:a.s6}
          step=${null!==(n=this.step)&&void 0!==n?n:a.s6}
          inputmode=${null!==(l=this.inputmode)&&void 0!==l?l:a.s6}
          maxlength=${null!==(r=this.maxlength)&&void 0!==r?r:a.s6}
          aria-label=${this.label||this.placeholder||a.s6}
          ?disabled=${this.disabled}
          @input=${this._onInput}
        />`;return a.qy`
      ${this.label?a.qy`<label class="uc-tf-label">${this.label}</label>`:a.s6}
      <div class="uc-tf-wrap ${this.multiline?"multiline":""}">
        <slot name="leadingIcon"></slot>
        ${s}
        <slot name="suffix"></slot>
      </div>
      ${this.helper?a.qy`<div class="uc-tf-helper">${this.helper}</div>`:a.s6}
    `}}l.styles=a.AH`
    :host {
      display: inline-block;
      box-sizing: border-box;
      min-width: 0;
    }
    .uc-tf-label {
      display: block;
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-bottom: 4px;
    }
    .uc-tf-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      box-sizing: border-box;
      width: 100%;
      min-height: 48px;
      padding: 0 12px;
      border-radius: var(--ha-border-radius-sm, 4px) var(--ha-border-radius-sm, 4px) 0 0;
      background: var(
        --input-fill-color,
        var(--secondary-background-color, rgba(127, 127, 127, 0.08))
      );
      border-bottom: 1px solid
        var(--input-idle-line-color, var(--divider-color, rgba(127, 127, 127, 0.4)));
      transition: border-color 0.15s ease;
    }
    .uc-tf-wrap.multiline {
      align-items: flex-start;
      padding: 10px 12px;
    }
    .uc-tf-wrap:focus-within {
      border-bottom: 2px solid var(--primary-color);
    }
    :host([disabled]) .uc-tf-wrap {
      opacity: 0.5;
    }
    .uc-tf-input {
      flex: 1 1 auto;
      min-width: 0;
      width: 100%;
      border: none;
      outline: none;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 16px;
      line-height: 1.4;
      padding: 12px 0;
      box-sizing: border-box;
    }
    .uc-tf-input:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    textarea.uc-tf-input {
      padding: 0;
      resize: vertical;
      font-family: var(--code-font-family, monospace);
      font-size: 14px;
    }
    .uc-tf-input::placeholder {
      color: var(--secondary-text-color);
      opacity: 0.7;
    }
    ::slotted([slot='leadingIcon']) {
      color: var(--secondary-text-color);
      --mdc-icon-size: 20px;
      flex: 0 0 auto;
    }
    ::slotted([slot='suffix']) {
      color: var(--secondary-text-color);
      flex: 0 0 auto;
    }
    .uc-tf-helper {
      font-size: 12px;
      color: var(--secondary-text-color);
      margin: 4px 12px 0;
    }
  `,n([(0,o.MZ)()],l.prototype,"value",void 0),n([(0,o.MZ)()],l.prototype,"type",void 0),n([(0,o.MZ)()],l.prototype,"placeholder",void 0),n([(0,o.MZ)()],l.prototype,"label",void 0),n([(0,o.MZ)()],l.prototype,"helper",void 0),n([(0,o.MZ)()],l.prototype,"min",void 0),n([(0,o.MZ)()],l.prototype,"max",void 0),n([(0,o.MZ)()],l.prototype,"step",void 0),n([(0,o.MZ)()],l.prototype,"inputmode",void 0),n([(0,o.MZ)({type:Number})],l.prototype,"maxlength",void 0),n([(0,o.MZ)({type:Boolean})],l.prototype,"multiline",void 0),n([(0,o.MZ)({type:Number})],l.prototype,"rows",void 0),n([(0,o.MZ)({type:Boolean,reflect:!0})],l.prototype,"disabled",void 0),n([(0,o.P)(".uc-tf-input")],l.prototype,"_input",void 0),customElements.get("uc-textfield")||customElements.define("uc-textfield",l)},3909(e,i,t){var a=t(2618),o=t(4791),n=function(e,i,t,a){var o,n=arguments.length,l=n<3?i:null===a?a=Object.getOwnPropertyDescriptor(i,t):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)l=Reflect.decorate(e,i,t,a);else for(var r=e.length-1;r>=0;r--)(o=e[r])&&(l=(n<3?o(l):n>3?o(i,t,l):o(i,t))||l);return n>3&&l&&Object.defineProperty(i,t,l),l};let l=class extends a.WF{constructor(){super(...arguments),this.value="",this.options=[],this.label="",this.description="",this.disabled=!1,this.dropdown=!1,this._autoDropdown=!1,this._overflowWidth=0,this._lastWidth=0}connectedCallback(){var e;super.connectedCallback(),"undefined"==typeof ResizeObserver||this._resizeObserver||(this._resizeObserver=new ResizeObserver(()=>this._onResize())),null===(e=this._resizeObserver)||void 0===e||e.observe(this)}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._resizeObserver)||void 0===e||e.disconnect()}updated(e){var i;super.updated(e);const t=`${null!==(i=this._resolveColumns())&&void 0!==i?i:""}|${(this.options||[]).map(e=>e.label).join("\0")}`;if(t!==this._labelKey){const e=void 0===this._labelKey;if(this._labelKey=t,!e&&this._autoDropdown)return this._autoDropdown=!1,void(this._overflowWidth=0)}this._checkOverflow()}_onResize(){const e=this.clientWidth;e!==this._lastWidth&&(this._lastWidth=e,this._autoDropdown&&e>this._overflowWidth+1?this._autoDropdown=!1:this._checkOverflow())}_checkOverflow(){var e;if(this.dropdown||this._autoDropdown)return;const i=this.clientWidth;if(!i)return;const t=null===(e=this.renderRoot)||void 0===e?void 0:e.querySelectorAll(".uc-seg-btn span");if(null==t?void 0:t.length)for(const e of Array.from(t))if(e.scrollWidth>e.clientWidth+1)return this._overflowWidth=i,void(this._autoDropdown=!0)}get showsDropdown(){return this.dropdown||this._autoDropdown}_select(e){this.disabled||e===this.value||this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e},bubbles:!0,composed:!0}))}_resolveColumns(){var e,i;if(this.columns&&this.columns>0)return this.columns;const t=null!==(i=null===(e=this.options)||void 0===e?void 0:e.length)&&void 0!==i?i:0;return 4===t?2:6===t?3:8===t?4:9===t?3:void 0}_renderDropdown(e){const i=e.some(e=>e.value===this.value);return a.qy`
      <div class="uc-seg-select-wrap">
        <select
          class="uc-seg-select"
          aria-label=${this.label||a.s6}
          ?disabled=${this.disabled}
          @change=${e=>this._select(e.target.value)}
        >
          ${i?a.s6:a.qy`<option value="" .selected=${!0} disabled hidden></option>`}
          ${e.map(e=>a.qy`<option value=${e.value} .selected=${this.value===e.value}>${e.label}</option>`)}
        </select>
        <svg class="uc-seg-chevron" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"></path>
        </svg>
      </div>
    `}render(){const e=Array.isArray(this.options)?this.options:[],i=this._resolveColumns(),t=i?`--uc-seg-cols: ${i};`:"";return a.qy`
      ${this.label?a.qy`<span class="uc-seg-label">${this.label}</span>`:a.s6}
      ${this.description?a.qy`<span class="uc-seg-desc">${this.description}</span>`:a.s6}
      ${this.showsDropdown?this._renderDropdown(e):this._renderButtons(e,i,t)}
    `}_renderButtons(e,i,t){return a.qy`
      <div
        class="uc-seg-row ${i?"uc-seg-grid":""}"
        style=${t}
        role="tablist"
      >
        ${e.map(e=>a.qy`
            <button
              type="button"
              class="uc-seg-btn"
              role="tab"
              aria-selected=${this.value===e.value}
              ?data-active=${this.value===e.value}
              ?disabled=${this.disabled}
              @click=${()=>this._select(e.value)}
            >
              ${e.icon?a.qy`<ha-icon icon=${e.icon}></ha-icon>`:a.s6}
              <span>${e.label}</span>
            </button>
          `)}
      </div>
    `}};l.styles=a.AH`
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
    }
    .uc-seg-label {
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-text-color);
      /* Match the same gap that field-description leaves above its control so
         the title doesn't visually hug the first segmented button. */
      margin: 0 0 12px 0;
      display: block;
    }
    .uc-seg-desc {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin: 0 0 12px 0;
      opacity: 0.85;
      line-height: 1.4;
      display: block;
    }
    /* When a label is present, the description sits right under it; tighten the
       label-to-description gap so the description still reads as a sub-line. */
    .uc-seg-label + .uc-seg-desc {
      margin-top: -8px;
    }
    .uc-seg-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .uc-seg-row.uc-seg-grid {
      display: grid;
      grid-template-columns: repeat(var(--uc-seg-cols, 2), minmax(0, 1fr));
      gap: 8px;
    }
    .uc-seg-btn {
      flex: 1 1 auto;
      min-width: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 10px 12px;
      border: 2px solid var(--divider-color);
      border-radius: 10px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
    }
    .uc-seg-btn:hover:not([data-active]):not(:disabled) {
      border-color: var(--primary-color);
      background: rgba(var(--rgb-primary-color), 0.06);
    }
    .uc-seg-btn[data-active] {
      border-color: var(--primary-color);
      background: rgba(var(--rgb-primary-color), 0.12);
      color: var(--primary-color);
      color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color));
    }
    .uc-seg-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .uc-seg-btn ha-icon {
      flex-shrink: 0;
      --mdc-icon-size: 18px;
    }
    /* Labels stay on one line; if one doesn't fit, the control turns into a
       dropdown (see _checkOverflow) instead of overlapping or wrapping. */
    .uc-seg-btn span {
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .uc-seg-select-wrap {
      position: relative;
      display: block;
    }
    .uc-seg-select {
      width: 100%;
      box-sizing: border-box;
      appearance: none;
      -webkit-appearance: none;
      padding: 10px 40px 10px 12px;
      border: 2px solid var(--divider-color);
      border-radius: 10px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font: inherit;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.3;
      cursor: pointer;
      text-overflow: ellipsis;
    }
    .uc-seg-select:hover:not(:disabled),
    .uc-seg-select:focus-visible {
      border-color: var(--primary-color);
      outline: none;
    }
    .uc-seg-select:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .uc-seg-select option {
      background: var(--card-background-color);
      color: var(--primary-text-color);
    }
    .uc-seg-chevron {
      position: absolute;
      right: 12px;
      top: 50%;
      width: 18px;
      height: 18px;
      transform: translateY(-50%);
      pointer-events: none;
      fill: var(--secondary-text-color);
    }
  `,n([(0,o.MZ)({type:String})],l.prototype,"value",void 0),n([(0,o.MZ)({type:Array})],l.prototype,"options",void 0),n([(0,o.MZ)({type:String})],l.prototype,"label",void 0),n([(0,o.MZ)({type:String})],l.prototype,"description",void 0),n([(0,o.MZ)({type:Boolean})],l.prototype,"disabled",void 0),n([(0,o.MZ)({type:Number})],l.prototype,"columns",void 0),n([(0,o.MZ)({type:Boolean})],l.prototype,"dropdown",void 0),n([(0,o.wk)()],l.prototype,"_autoDropdown",void 0),l=n([(0,o.EM)("ultra-segmented")],l)},9009(e,i,t){var a=t(2618),o=t(4791),n=/*#__PURE__*/t(1212),l=function(e,i,t,a){var o,n=arguments.length,l=n<3?i:null===a?a=Object.getOwnPropertyDescriptor(i,t):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)l=Reflect.decorate(e,i,t,a);else for(var r=e.length-1;r>=0;r--)(o=e[r])&&(l=(n<3?o(l):n>3?o(i,t,l):o(i,t))||l);return n>3&&l&&Object.defineProperty(i,t,l),l};let r=class extends a.WF{static get styles(){return a.AH`
      ha-entity-picker {
        width: 100%;
        display: block;
      }
    `}render(){return a.qy`
      <ha-entity-picker
        .hass=${this.hass}
        .label=${this.label}
        .value=${this.value||""}
        .entityFilter=${this.entityFilter}
        @value-changed=${this._valueChanged}
        allow-custom-entity
      ></ha-entity-picker>
    `}_valueChanged(e){e.stopPropagation();const i=e.detail.value;i!==this.value&&(this.value=i,(0,n.r)(this,"value-changed",{value:i}))}};l([(0,o.MZ)({attribute:!1})],r.prototype,"hass",void 0),l([(0,o.MZ)()],r.prototype,"label",void 0),l([(0,o.MZ)()],r.prototype,"value",void 0),l([(0,o.MZ)()],r.prototype,"entityFilter",void 0),r=l([(0,o.EM)("ultra-card-entity-picker")],r)},6106(e,i,t){t.d(i,{UltraNavigationModule:()=>u});var a=t(2618),o=/*#__PURE__*/t(3462),n=t(3307),l=t(766),r=t(935),s=t(3803),d=(t(3534),t(3917),t(9009),t(4830)),c=t(9179),p=t(6003),v=(t(3072),function(e,i){var t={};for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&i.indexOf(a)<0&&(t[a]=e[a]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(a=Object.getOwnPropertySymbols(e);o<a.length;o++)i.indexOf(a[o])<0&&Object.prototype.propertyIsEnumerable.call(e,a[o])&&(t[a[o]]=e[a[o]])}return t});const g=[{id:"uc_modern",name:"UC Modern",description:"Clean modern style with rounded buttons and subtle shadows"},{id:"uc_minimal",name:"UC Minimal",description:"Minimal flat design with sharp edges"},{id:"uc_ios_glass",name:"iOS Glass",description:"iOS-style glassmorphism with heavy blur and vibrancy"},{id:"uc_material",name:"Material Design",description:"Material Design 3 elevated surface with tonal colors"},{id:"uc_floating",name:"Floating Pill",description:"Floating pill design with maximum border radius"},{id:"uc_docked",name:"Docked Bar",description:"Edge-to-edge bar without border radius"},{id:"uc_neumorphic",name:"Neumorphic",description:"Soft UI with light and dark shadows"},{id:"uc_gradient",name:"Gradient",description:"Colorful gradient background"},{id:"uc_sidebar",name:"Sidebar",description:"Vertical sidebar optimized for left/right positions"},{id:"uc_compact",name:"Compact",description:"Ultra-compact with smaller icons and tight spacing"}];class u extends n.m{constructor(){super(...arguments),this.metadata={type:"navigation",title:"Navigation",description:"Add a global navigation bar with routes, popups, and media player controls",author:"WJD Designs",version:"1.0.0",icon:"mdi:compass-outline",category:"layout",tags:["navigation","navbar","menu","routes","layout"]},this._expandedRoutes=new Set,this._expandedSpecialItems=new Set,this._draggedItem=null}createDefault(e,i){return{id:e||this.generateId("navigation"),type:"navigation",nav_routes:[{id:this.generateId("nav-route"),icon:"mdi:home",label:"Home",url:"/lovelace/home"}],nav_scope:"all_views",nav_style:"theme",nav_desktop:{mode:"floating",show_labels:!0,min_width:768,position:"bottom"},nav_mobile:{mode:"docked",show_labels:!1,position:"bottom"},nav_layout:{},nav_haptic:{url:!1,tap_action:!0,hold_action:!0,double_tap_action:!0},nav_media_player:{enabled:!1,entity:"",display_mode:"icon_click",album_cover_background:!1,icon_position:"end",widget_position:"above",desktop_position:"bottom-center"},nav_collapse:{enabled:!1,mode:"handle",start_collapsed:!0,remember_state:!0},nav_styles:"",nav_template:"",display_mode:"always",display_conditions:[]}}buildUnifiedNavItems(e){var i,t;const a=[];if((e.nav_routes||[]).forEach((e,i)=>{a.push({type:"route",id:e.id,data:e,position:i})}),(e.nav_stacks||[]).forEach((i,t)=>{a.push({type:"stack",id:i.id,data:i,position:(e.nav_routes||[]).length+t})}),null===(i=e.nav_media_player)||void 0===i?void 0:i.enabled){const i=null===(t=e.nav_media_player)||void 0===t?void 0:t.icon_position;let n=a.length;"start"===i?n=0:"end"===i?n=a.length:"number"==typeof i&&(n=i),a.push({type:"media_player",id:o.r,position:n})}a.sort((e,i)=>e.position-i.position);const n=(0,o.B)(a,e=>e.id,e.nav_item_order),l=[];return n.forEach(e=>{l.push(e),"stack"===e.type&&e.data&&(e.data.children||[]).forEach(i=>{l.push({type:"stack_child",id:i.id,data:i,position:-1,parentStackId:e.id})})}),l}renderGeneralTab(e,i,t,o){var s,d,c,p,v,u,h,b,_,m,y,f,x,k,w,$,O,S,j,I,U,P,C,z,A,E,q,D,T,M,R,L,H,F,N,W,Z,B,V,J,G,K,Y,Q,X,ee,ie,te,ae,oe,ne,le,re,se,de,ce,pe,ve;const ge=this.resolveNavigationConfig(e,t),ue=ge.nav_routes||[],he=(null===(s=null==i?void 0:i.locale)||void 0===s?void 0:s.language)||"en",be=e.nav_style,_e=this.withThemeInheritOption(he,t,"navigation","nav_style","uc_modern",g.map(e=>({value:e.id,label:`${e.name} - ${e.description}`}))),me=this.buildUnifiedNavItems(ge);return a.qy`
      ${this.injectUcFormStyles()}
      <style>
        ${n.m.getSliderStyles()}
        ${this.getEditorStyles()}
      </style>

      <div class="module-settings">
        <!-- Edit Mode Info Banner -->
        <div class="info-box" style="margin-bottom: 16px;">
          <ha-icon icon="mdi:information-outline"></ha-icon>
          <span
            >${(0,r.kg)("editor.navigation.edit_mode_banner",he,"Changes preview live in the navbar below. Close this editor to interact with the navbar.")}</span
          >
        </div>

        <!-- Paths Section -->
        <div class="settings-section">
          <div class="section-title">
            ${(0,r.kg)("editor.navigation.section_items",he,"NAVIGATION ITEMS")}
          </div>
          <div class="section-description">
            ${(0,r.kg)("editor.navigation.section_items_desc",he,"Configure and reorder items that appear in your navbar. Drag to reorder. Drag paths onto a stack to add them as children.")}
          </div>

          <div class="routes-list" id="nav-items-list">
            ${me.map((e,a)=>{var n,l,s;if("route"===e.type&&e.data){const n=ue.findIndex(i=>i.id===e.id);return this.renderRouteRow(e.data,n,ue,i,ge,o,a,me.length,void 0,t)}if("stack_child"===e.type&&e.data&&e.parentStackId)return this.renderRouteRow(e.data,-1,[],i,ge,o,a,me.length,e.parentStackId,t);if("stack"===e.type&&e.data){const t=ge.nav_stacks||[],n=t.findIndex(i=>i.id===e.id);return this.renderStackRow(e.data,n,t,i,ge,o,a,me.length)}if("media_player"===e.type){const e=(null===(n=ge.nav_media_player)||void 0===n?void 0:n.entity)&&""!==(null===(l=ge.nav_media_player)||void 0===l?void 0:l.entity);return this.renderSpecialItemRow("media_player","mdi:music",(0,r.kg)("editor.navigation.media_player",he,"Media Player"),e&&(null===(s=ge.nav_media_player)||void 0===s?void 0:s.entity)?ge.nav_media_player.entity:(0,r.kg)("editor.navigation.media_player_entity_required",he,"Click to select entity (required)"),a,me.length,ge,i,o,t)}return""})}
          </div>

          <div style="display: flex; gap: 12px;">
            <button
              class="add-entity-btn"
              style="flex: 1;"
              @click=${()=>{const e=this.createDefaultRoute();this._expandedRoutes.add(e.id),o({nav_routes:[...ue,e]})}}
            >
              <ha-icon icon="mdi:plus"></ha-icon>
              ${(0,r.kg)("editor.navigation.add_path",he,"Add Path")}
            </button>
            <button
              class="add-entity-btn"
              style="flex: 1;"
              @click=${()=>{const e=ge.nav_stacks||[],i=this.createDefaultStack();this._expandedRoutes.add(i.id),o({nav_stacks:[...e,i]})}}
            >
              <ha-icon icon="mdi:view-sequential"></ha-icon>
              ${(0,r.kg)("editor.navigation.add_stack",he,"Add Stack")}
            </button>
          </div>
        </div>

        <!-- Special Items Section -->
        <div class="settings-section">
          <div class="section-title">
            ${(0,r.kg)("editor.navigation.section_special",he,"SPECIAL ITEMS")}
          </div>
          <div class="section-description">
            ${(0,r.kg)("editor.navigation.section_special_desc",he,"Enable special navbar items. When enabled, they appear in the items list above for reordering.")}
          </div>

          ${this.renderFieldSection((0,r.kg)("editor.navigation.media_player_icon",he,"Media Player Icon"),(0,r.kg)("editor.navigation.media_player_icon_desc",he,"Show a media player icon in the navbar"),i,{nav_media_player_enabled:!0===(null===(d=ge.nav_media_player)||void 0===d?void 0:d.enabled)},[this.booleanField("nav_media_player_enabled")],e=>o({nav_media_player:Object.assign(Object.assign({},ge.nav_media_player),{enabled:e.detail.value.nav_media_player_enabled})}))}
        </div>

        <!-- Style Section -->
        <div class="settings-section">
          <div class="section-title">
            ${(0,r.kg)("editor.navigation.section_style",he,"NAVBAR STYLE")}
          </div>

          ${l.U.renderFieldSection((0,r.kg)("editor.navigation.visual_preset",he,"Visual Preset"),(0,r.kg)("editor.navigation.visual_preset_desc",he,"Choose a visual style preset for your navbar."),i,{nav_style:be||"theme"},[l.U.select("nav_style",_e)],e=>{o({nav_style:e.detail.value.nav_style})})}

          <div class="color-field" style="margin-top: 16px;">
            <div class="field-title">
              ${(0,r.kg)("editor.navigation.dock_color",he,"Dock Color")}
            </div>
            <div class="field-description">
              ${(0,r.kg)("editor.navigation.dock_color_desc",he,"Custom accent color for the dock background. For glass styles this tints the glass.")}
            </div>
            <ultra-color-picker
              .hass=${i}
              .value=${ge.nav_dock_color||""}
              @value-changed=${e=>o({nav_dock_color:e.detail.value})}
            ></ultra-color-picker>
          </div>

          <div class="color-field" style="margin-top: 12px;">
            <div class="field-title">
              ${(0,r.kg)("editor.navigation.icon_color",he,"Icon Color")}
            </div>
            <div class="field-description">
              ${(0,r.kg)("editor.navigation.icon_color_desc",he,"Custom color for navbar icons. Overrides the default icon color from the style preset.")}
            </div>
            <ultra-color-picker
              .hass=${i}
              .value=${ge.nav_icon_color||""}
              @value-changed=${e=>o({nav_icon_color:e.detail.value})}
            ></ultra-color-picker>
          </div>
        </div>

        <!-- Visibility Scope Section -->
        <div class="settings-section">
          <div class="section-title">
            ${(0,r.kg)("editor.navigation.section_visibility",he,"VISIBILITY")}
          </div>

          ${l.U.renderFieldSection((0,r.kg)("editor.navigation.nav_scope",he,"Show Navigation On"),(0,r.kg)("editor.navigation.nav_scope_desc",he,"Control where this navbar appears."),i,{nav_scope:ge.nav_scope||"all_views"},[l.U.select("nav_scope",[{value:"all_views",label:(0,r.kg)("editor.navigation.scope_all_views",he,"All views (global)")},{value:"current_dashboard",label:(0,r.kg)("editor.navigation.scope_current_dashboard",he,"Current dashboard only")},{value:"current_view",label:(0,r.kg)("editor.navigation.scope_current_view",he,"Current view only")}])],e=>{o({nav_scope:e.detail.value.nav_scope})})}

          <div class="info-box" style="margin-top: 8px;">
            <ha-icon icon="mdi:information"></ha-icon>
            <span>
              <strong>${(0,r.kg)("editor.navigation.scope_all_label",he,"All views:")}</strong>
              ${(0,r.kg)("editor.navigation.scope_all_info",he,"Navbar appears on every view in your dashboard.")}<br />
              <strong
                >${(0,r.kg)("editor.navigation.scope_dashboard_label",he,"Current dashboard:")}</strong
              >
              ${(0,r.kg)("editor.navigation.scope_dashboard_info",he,"Navbar appears on every view of this dashboard, but not on your other dashboards.")}<br />
              <strong
                >${(0,r.kg)("editor.navigation.scope_current_label",he,"Current view:")}</strong
              >
              ${(0,r.kg)("editor.navigation.scope_current_info",he,"Navbar only appears on the view where this card is placed.")}
            </span>
          </div>

          <div
            class="info-box"
            style="margin-top: 8px; border-left-color: var(--warning-color); background: rgba(var(--rgb-warning-color), 0.1);"
          >
            <ha-icon icon="mdi:alert" style="color: var(--warning-color);"></ha-icon>
            <span>
              <strong>${(0,r.kg)("editor.navigation.note_label",he,"Note:")}</strong>
              ${(0,r.kg)("editor.navigation.global_navbar_warning",he,'Only one global navbar can be active at a time. If you have multiple navbars set to "All views", only the first registered one will be displayed. Use "Current view only" for navbars on specific pages.')}
            </span>
          </div>
        </div>

        <!-- Desktop Configuration Section -->
        ${this.renderSettingsSection((0,r.kg)("editor.navigation.section_desktop",he,"DESKTOP MODE"),(0,r.kg)("editor.navigation.section_desktop_desc",he,"Configure navbar appearance and behavior on desktop devices."),[{title:(0,r.kg)("editor.navigation.mode",he,"Mode"),description:(0,r.kg)("editor.navigation.desktop_mode_desc",he,"Choose floating (centered with margins) or docked (edge-to-edge)."),hass:i,data:{mode:(null===(c=ge.nav_desktop)||void 0===c?void 0:c.mode)||"floating"},schema:[l.U.select("mode",[{value:"floating",label:(0,r.kg)("editor.navigation.mode_floating",he,"Floating")},{value:"docked",label:(0,r.kg)("editor.navigation.mode_docked",he,"Docked")}])],onChange:e=>{o({nav_desktop:Object.assign(Object.assign({},ge.nav_desktop),{mode:e.detail.value.mode})})}},{title:(0,r.kg)("editor.navigation.position",he,"Position"),description:(0,r.kg)("editor.navigation.desktop_position_desc",he,"Where the navbar appears on desktop."),hass:i,data:{position:(null===(p=ge.nav_desktop)||void 0===p?void 0:p.position)||"bottom"},schema:[l.U.select("position",[{value:"bottom",label:(0,r.kg)("editor.navigation.position_bottom",he,"Bottom")},{value:"top",label:(0,r.kg)("editor.navigation.position_top",he,"Top")},{value:"left",label:(0,r.kg)("editor.navigation.position_left",he,"Left")},{value:"right",label:(0,r.kg)("editor.navigation.position_right",he,"Right")}])],onChange:e=>{o({nav_desktop:Object.assign(Object.assign({},ge.nav_desktop),{position:e.detail.value.position})})}},{title:(0,r.kg)("editor.navigation.show_labels",he,"Show Labels"),description:(0,r.kg)("editor.navigation.desktop_show_labels_desc",he,"Control label visibility on desktop."),hass:i,data:{show_labels:"boolean"==typeof(null===(v=ge.nav_desktop)||void 0===v?void 0:v.show_labels)?ge.nav_desktop.show_labels?"true":"false":null!==(h=null===(u=ge.nav_desktop)||void 0===u?void 0:u.show_labels)&&void 0!==h?h:"false"},schema:[l.U.select("show_labels",[{value:"false",label:(0,r.kg)("editor.navigation.labels_hidden",he,"Hidden")},{value:"true",label:(0,r.kg)("editor.navigation.labels_icons",he,"Icons & Labels")},{value:"text_only",label:(0,r.kg)("editor.navigation.labels_text_only",he,"Text only (no icons)")}])],onChange:e=>{const i=e.detail.value.show_labels,t="true"===i||"false"!==i&&i;o({nav_desktop:Object.assign(Object.assign({},ge.nav_desktop),{show_labels:t})})}},{title:(0,r.kg)("editor.navigation.item_alignment",he,"Item Alignment"),description:(0,r.kg)("editor.navigation.item_alignment_desc",he,"How items are distributed within the dock."),hass:i,data:{alignment:(null===(b=ge.nav_desktop)||void 0===b?void 0:b.alignment)||"center"},schema:[l.U.select("alignment",[{value:"center",label:(0,r.kg)("editor.navigation.align_center",he,"Center")},{value:"start",label:(0,r.kg)("editor.navigation.align_start",he,"Start")},{value:"end",label:(0,r.kg)("editor.navigation.align_end",he,"End")},{value:"space-between",label:(0,r.kg)("editor.navigation.align_space_between",he,"Space Between")},{value:"space-around",label:(0,r.kg)("editor.navigation.align_space_around",he,"Space Around")}])],onChange:e=>{o({nav_desktop:Object.assign(Object.assign({},ge.nav_desktop),{alignment:e.detail.value.alignment})})}}],a.qy`

        ${this.renderSliderField((0,r.kg)("editor.navigation.min_width",he,"Min Width"),(0,r.kg)("editor.navigation.min_width_desc",he,"Viewport width (px) that switches to desktop mode."),null!==(m=null===(_=ge.nav_desktop)||void 0===_?void 0:_.min_width)&&void 0!==m?m:768,768,320,2560,1,e=>o({nav_desktop:Object.assign(Object.assign({},ge.nav_desktop),{min_width:e})}),"px")}

        <!-- Desktop Offset Slider -->
        ${this.renderSliderField((0,r.kg)("editor.navigation.desktop_offset",he,"Desktop Offset"),(0,r.kg)("editor.navigation.offset_desc",he,"Distance from screen edge (px). Pushes the dock away from the edge."),null!==(f=null===(y=ge.nav_desktop)||void 0===y?void 0:y.offset)&&void 0!==f?f:"floating"===(null===(x=ge.nav_desktop)||void 0===x?void 0:x.mode)?16:0,"floating"===(null===(k=ge.nav_desktop)||void 0===k?void 0:k.mode)?16:0,0,100,1,e=>o({nav_desktop:Object.assign(Object.assign({},ge.nav_desktop),{offset:e})}),"px")}`)}

        <!-- Mobile Configuration Section -->
        ${this.renderSettingsSection((0,r.kg)("editor.navigation.section_mobile",he,"MOBILE MODE"),(0,r.kg)("editor.navigation.section_mobile_desc",he,"Configure navbar appearance and behavior on mobile devices."),[{title:(0,r.kg)("editor.navigation.mode",he,"Mode"),description:(0,r.kg)("editor.navigation.mobile_mode_desc",he,"Choose docked (default) or floating (desktop-like)."),hass:i,data:{mode:(null===(w=ge.nav_mobile)||void 0===w?void 0:w.mode)||"docked"},schema:[l.U.select("mode",[{value:"docked",label:(0,r.kg)("editor.navigation.mode_docked",he,"Docked")},{value:"floating",label:(0,r.kg)("editor.navigation.mode_floating",he,"Floating")}])],onChange:e=>{o({nav_mobile:Object.assign(Object.assign({},ge.nav_mobile),{mode:e.detail.value.mode})})}},{title:(0,r.kg)("editor.navigation.position",he,"Position"),description:(0,r.kg)("editor.navigation.mobile_position_desc",he,"Where the navbar appears on mobile."),hass:i,data:{position:(null===($=ge.nav_mobile)||void 0===$?void 0:$.position)||"bottom"},schema:[l.U.select("position",[{value:"bottom",label:(0,r.kg)("editor.navigation.position_bottom",he,"Bottom")},{value:"top",label:(0,r.kg)("editor.navigation.position_top",he,"Top")},{value:"left",label:(0,r.kg)("editor.navigation.position_left",he,"Left")},{value:"right",label:(0,r.kg)("editor.navigation.position_right",he,"Right")}])],onChange:e=>{o({nav_mobile:Object.assign(Object.assign({},ge.nav_mobile),{position:e.detail.value.position})})}},{title:(0,r.kg)("editor.navigation.show_labels",he,"Show Labels"),description:(0,r.kg)("editor.navigation.mobile_show_labels_desc",he,"Control label visibility on mobile."),hass:i,data:{show_labels:"boolean"==typeof(null===(O=ge.nav_mobile)||void 0===O?void 0:O.show_labels)?ge.nav_mobile.show_labels?"true":"false":null!==(j=null===(S=ge.nav_mobile)||void 0===S?void 0:S.show_labels)&&void 0!==j?j:"false"},schema:[l.U.select("show_labels",[{value:"false",label:(0,r.kg)("editor.navigation.labels_hidden",he,"Hidden")},{value:"true",label:(0,r.kg)("editor.navigation.labels_icons",he,"Icons & Labels")},{value:"text_only",label:(0,r.kg)("editor.navigation.labels_text_only",he,"Text only (no icons)")}])],onChange:e=>{const i=e.detail.value.show_labels;o({nav_mobile:Object.assign(Object.assign({},ge.nav_mobile),{show_labels:"true"===i||"false"!==i&&i})})}},{title:(0,r.kg)("editor.navigation.item_alignment",he,"Item Alignment"),description:(0,r.kg)("editor.navigation.item_alignment_desc",he,"How items are distributed within the dock."),hass:i,data:{alignment:(null===(I=ge.nav_mobile)||void 0===I?void 0:I.alignment)||"center"},schema:[l.U.select("alignment",[{value:"center",label:(0,r.kg)("editor.navigation.align_center",he,"Center")},{value:"start",label:(0,r.kg)("editor.navigation.align_start",he,"Start")},{value:"end",label:(0,r.kg)("editor.navigation.align_end",he,"End")},{value:"space-between",label:(0,r.kg)("editor.navigation.align_space_between",he,"Space Between")},{value:"space-around",label:(0,r.kg)("editor.navigation.align_space_around",he,"Space Around")}])],onChange:e=>{o({nav_mobile:Object.assign(Object.assign({},ge.nav_mobile),{alignment:e.detail.value.alignment})})}}],a.qy`

        <!-- Mobile Offset Slider -->
        ${this.renderSliderField((0,r.kg)("editor.navigation.mobile_offset",he,"Mobile Offset"),(0,r.kg)("editor.navigation.offset_desc",he,"Distance from screen edge (px). Pushes the dock away from the edge."),null!==(P=null===(U=ge.nav_mobile)||void 0===U?void 0:U.offset)&&void 0!==P?P:"floating"===(null===(C=ge.nav_mobile)||void 0===C?void 0:C.mode)?16:0,"floating"===(null===(z=ge.nav_mobile)||void 0===z?void 0:z.mode)?16:0,0,100,1,e=>o({nav_mobile:Object.assign(Object.assign({},ge.nav_mobile),{offset:e})}),"px")}

        <!-- Icon Spacing Section -->
        ${this.renderSliderField((0,r.kg)("editor.navigation.icon_spacing",he,"Icon Spacing"),(0,r.kg)("editor.navigation.icon_spacing_desc",he,"Gap between icons in the dock (px)."),null!==(E=null===(A=ge.nav_layout)||void 0===A?void 0:A.icon_gap)&&void 0!==E?E:8,8,0,32,1,e=>o({nav_layout:Object.assign(Object.assign({},ge.nav_layout),{icon_gap:e})}),"px")}`)}

        <!-- Collapse & Auto-Hide Section -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 32px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 8px; letter-spacing: 0.5px;"
          >
            ${(0,r.kg)("editor.navigation.section_collapse",he,"COLLAPSE & AUTO-HIDE")}
          </div>
          <div
            class="section-description"
            style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px;"
          >
            ${(0,r.kg)("editor.navigation.section_collapse_desc",he,"Hide the navbar to free up dashboard space. Choose an edge handle, icon rail, or hide-on-scroll. Collapse and auto-hide are mutually exclusive.")}
          </div>

          ${l.U.renderFieldSection((0,r.kg)("editor.navigation.collapse_enable",he,"Enable Collapse"),(0,r.kg)("editor.navigation.collapse_enable_desc",he,"Allow the navbar to collapse and expand on demand."),i,{enabled:null!==(D=null===(q=ge.nav_collapse)||void 0===q?void 0:q.enabled)&&void 0!==D&&D},[l.U.boolean("enabled")],e=>{const i=e.detail.value.enabled;o(Object.assign({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{enabled:i})},i?{nav_autohide:Object.assign(Object.assign({},ge.nav_autohide||{}),{enabled:!1})}:{})),this.triggerPreviewUpdate()})}

          ${(null===(T=ge.nav_collapse)||void 0===T?void 0:T.enabled)?a.qy`
                ${this.renderSegmentedField((0,r.kg)("editor.navigation.collapse_mode",he,"Collapse Mode"),(0,r.kg)("editor.navigation.collapse_mode_desc",he,"How the navbar collapses and reappears."),(null===(M=ge.nav_collapse)||void 0===M?void 0:M.mode)||"handle",[{value:"handle",label:(0,r.kg)("editor.navigation.collapse_mode_handle",he,"Edge Handle"),icon:"mdi:menu"},{value:"rail",label:(0,r.kg)("editor.navigation.collapse_mode_rail",he,"Icon Rail"),icon:"mdi:view-column-outline"},{value:"scroll",label:(0,r.kg)("editor.navigation.collapse_mode_scroll",he,"Hide on Scroll"),icon:"mdi:gesture-swipe-vertical"}],e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{mode:e})}),this.triggerPreviewUpdate()})}

                ${l.U.renderFieldSection((0,r.kg)("editor.navigation.start_collapsed",he,"Start Collapsed"),(0,r.kg)("editor.navigation.start_collapsed_desc",he,"Begin collapsed when no saved preference exists."),i,{start_collapsed:!1!==(null===(R=ge.nav_collapse)||void 0===R?void 0:R.start_collapsed)},[l.U.boolean("start_collapsed")],e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{start_collapsed:e.detail.value.start_collapsed})}),this.triggerPreviewUpdate()})}

                ${"scroll"!==((null===(L=ge.nav_collapse)||void 0===L?void 0:L.mode)||"handle")?l.U.renderFieldSection((0,r.kg)("editor.navigation.remember_state",he,"Remember State"),(0,r.kg)("editor.navigation.remember_state_desc",he,"Persist collapsed/expanded across reloads."),i,{remember_state:!1!==(null===(H=ge.nav_collapse)||void 0===H?void 0:H.remember_state)},[l.U.boolean("remember_state")],e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{remember_state:e.detail.value.remember_state})}),this.triggerPreviewUpdate()}):""}

                ${"handle"===((null===(F=ge.nav_collapse)||void 0===F?void 0:F.mode)||"handle")||"rail"===((null===(N=ge.nav_collapse)||void 0===N?void 0:N.mode)||"handle")?a.qy`
                      ${this.renderIconField((0,r.kg)("editor.navigation.handle_icon",he,"Handle Icon"),(0,r.kg)("editor.navigation.handle_icon_desc",he,"Icon shown on the edge tab when collapsed."),i,(null===(W=ge.nav_collapse)||void 0===W?void 0:W.handle_icon)||"mdi:menu",e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{handle_icon:e})}),this.triggerPreviewUpdate()})}
                      ${this.renderSliderField((0,r.kg)("editor.navigation.handle_size",he,"Handle Size"),(0,r.kg)("editor.navigation.handle_size_desc",he,"Size of the edge tab in pixels."),null!==(B=null===(Z=ge.nav_collapse)||void 0===Z?void 0:Z.handle_size)&&void 0!==B?B:40,40,24,64,1,e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{handle_size:e})}),this.triggerPreviewUpdate()},"px")}
                      ${this.renderSliderField((0,r.kg)("editor.navigation.handle_position",he,"Handle Position"),(0,r.kg)("editor.navigation.handle_position_desc",he,"Position of the handle along the edge (percent)."),null!==(J=null===(V=ge.nav_collapse)||void 0===V?void 0:V.handle_position)&&void 0!==J?J:50,50,10,90,1,e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{handle_position:e})}),this.triggerPreviewUpdate()},"%")}
                      ${l.U.renderFieldSection((0,r.kg)("editor.navigation.backdrop",he,"Backdrop"),(0,r.kg)("editor.navigation.backdrop_desc",he,"Dim the dashboard behind an expanded lateral navbar. Defaults on for left/right."),i,{backdrop:void 0===(null===(G=ge.nav_collapse)||void 0===G?void 0:G.backdrop)||ge.nav_collapse.backdrop},[l.U.boolean("backdrop")],e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{backdrop:e.detail.value.backdrop})}),this.triggerPreviewUpdate()})}
                      ${l.U.renderFieldSection((0,r.kg)("editor.navigation.close_on_navigate",he,"Close on Navigate"),(0,r.kg)("editor.navigation.close_on_navigate_desc",he,"Collapse the navbar after tapping a route."),i,{close_on_navigate:!1!==(null===(K=ge.nav_collapse)||void 0===K?void 0:K.close_on_navigate)},[l.U.boolean("close_on_navigate")],e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{close_on_navigate:e.detail.value.close_on_navigate})}),this.triggerPreviewUpdate()})}
                    `:""}

                ${"rail"===((null===(Y=ge.nav_collapse)||void 0===Y?void 0:Y.mode)||"handle")?this.renderSliderField((0,r.kg)("editor.navigation.rail_size",he,"Rail Size"),(0,r.kg)("editor.navigation.rail_size_desc",he,"Width/height of the collapsed icon rail in pixels."),null!==(X=null===(Q=ge.nav_collapse)||void 0===Q?void 0:Q.rail_size)&&void 0!==X?X:56,56,40,96,1,e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{rail_size:e})}),this.triggerPreviewUpdate()},"px"):""}

                ${"scroll"===((null===(ee=ge.nav_collapse)||void 0===ee?void 0:ee.mode)||"handle")?this.renderSliderField((0,r.kg)("editor.navigation.scroll_threshold",he,"Scroll Threshold"),(0,r.kg)("editor.navigation.scroll_threshold_desc",he,"Pixels scrolled before the navbar hides or reappears."),null!==(te=null===(ie=ge.nav_collapse)||void 0===ie?void 0:ie.scroll_threshold)&&void 0!==te?te:24,24,8,120,1,e=>{o({nav_collapse:Object.assign(Object.assign({},ge.nav_collapse||{}),{scroll_threshold:e})}),this.triggerPreviewUpdate()},"px"):""}
              `:""}

          ${(null===(ae=ge.nav_collapse)||void 0===ae?void 0:ae.enabled)?a.qy`
                <div
                  style="font-size: 13px; color: var(--secondary-text-color); padding: 8px 0 0;"
                >
                  ${(0,r.kg)("editor.navigation.autohide_disabled_by_collapse",he,"Auto-hide is unavailable while collapse is enabled. Disable collapse to use auto-hide.")}
                </div>
              `:a.qy`
                ${l.U.renderFieldSection((0,r.kg)("editor.navigation.autohide_enable",he,"Enable Auto-Hide"),(0,r.kg)("editor.navigation.autohide_enable_desc",he,"macOS-style: hide after idle, reveal on edge hover. Desktop mouse only."),i,{enabled:null!==(ne=null===(oe=ge.nav_autohide)||void 0===oe?void 0:oe.enabled)&&void 0!==ne&&ne},[l.U.boolean("enabled")],e=>{o({nav_autohide:Object.assign(Object.assign({},ge.nav_autohide||{}),{enabled:e.detail.value.enabled})}),this.triggerPreviewUpdate()})}
                ${(null===(le=ge.nav_autohide)||void 0===le?void 0:le.enabled)?this.renderSliderField((0,r.kg)("editor.navigation.autohide_delay",he,"Hide Delay"),(0,r.kg)("editor.navigation.autohide_delay_desc",he,"Seconds of inactivity before the navbar hides."),null!==(se=null===(re=ge.nav_autohide)||void 0===re?void 0:re.delay)&&void 0!==se?se:3,3,1,15,.5,e=>{o({nav_autohide:Object.assign(Object.assign({},ge.nav_autohide||{}),{delay:e})}),this.triggerPreviewUpdate()},"s"):""}
              `}
        </div>

        <!-- Haptics Section -->
        ${this.renderSettingsSection((0,r.kg)("editor.navigation.section_haptics",he,"HAPTIC FEEDBACK"),(0,r.kg)("editor.navigation.section_haptics_desc",he,"Configure haptic feedback for interactions."),[{title:(0,r.kg)("editor.navigation.haptics_enable",he,"Enable Haptics"),description:(0,r.kg)("editor.navigation.haptics_enable_desc",he,"Master toggle for all navbar haptic feedback."),hass:i,data:{enabled:!1!==ge.nav_haptic},schema:[l.U.boolean("enabled")],onChange:e=>{o({nav_haptic:!!e.detail.value.enabled})}},...!1===ge.nav_haptic?[]:[{title:(0,r.kg)("editor.navigation.haptics_url",he,"URL Navigation"),description:(0,r.kg)("editor.navigation.haptics_url_desc",he,"Trigger haptic when navigating to a URL."),hass:i,data:{url:null!==(de=this.getHapticConfig(ge).url)&&void 0!==de&&de},schema:[l.U.boolean("url")],onChange:e=>{o({nav_haptic:Object.assign(Object.assign({},this.getHapticConfig(ge)),{url:e.detail.value.url})})}},{title:(0,r.kg)("editor.navigation.haptics_tap",he,"Tap Action"),description:(0,r.kg)("editor.navigation.haptics_tap_desc",he,"Trigger haptic on tap."),hass:i,data:{tap_action:null===(ce=this.getHapticConfig(ge).tap_action)||void 0===ce||ce},schema:[l.U.boolean("tap_action")],onChange:e=>{o({nav_haptic:Object.assign(Object.assign({},this.getHapticConfig(ge)),{tap_action:e.detail.value.tap_action})})}},{title:(0,r.kg)("editor.navigation.haptics_hold",he,"Hold Action"),description:(0,r.kg)("editor.navigation.haptics_hold_desc",he,"Trigger haptic on hold."),hass:i,data:{hold_action:null===(pe=this.getHapticConfig(ge).hold_action)||void 0===pe||pe},schema:[l.U.boolean("hold_action")],onChange:e=>{o({nav_haptic:Object.assign(Object.assign({},this.getHapticConfig(ge)),{hold_action:e.detail.value.hold_action})})}},{title:(0,r.kg)("editor.navigation.haptics_double_tap",he,"Double Tap"),description:(0,r.kg)("editor.navigation.haptics_double_tap_desc",he,"Trigger haptic on double tap."),hass:i,data:{double_tap_action:null===(ve=this.getHapticConfig(ge).double_tap_action)||void 0===ve||ve},schema:[l.U.boolean("double_tap_action")],onChange:e=>{o({nav_haptic:Object.assign(Object.assign({},this.getHapticConfig(ge)),{double_tap_action:e.detail.value.double_tap_action})})}}]])}
      </div>
    `}getStyles(){return`${n.m.getSliderStyles()}`}renderPreview(e,i,t,o){var n,l,r;const d=this.resolveNavigationConfig(e,t),c=(()=>{if("live"===o||"ha-preview"===o)return!1;try{return"1"===new URLSearchParams(window.location.search).get("edit")}catch(e){return!1}})(),p=(()=>{try{return"1"===new URLSearchParams(window.location.search).get("edit")}catch(e){return!1}})();if("live"===o||"ha-preview"===o||c){const t=(null===(n=d.nav_routes)||void 0===n?void 0:n.length)||0,c=(null===(l=d.nav_media_player)||void 0===l?void 0:l.enabled)&&(null===(r=d.nav_media_player)||void 0===r?void 0:r.entity),v=!1,g=p&&"live"===o,u=g&&s.ucNavigationService.isEditModePreviewExpanded();return this.wrapWithAnimation(a.qy`
        <div
          style="
            padding: 24px;
            text-align: center;
            background: rgba(var(--rgb-primary-color), 0.1);
            border: 2px dashed var(--primary-color);
            border-radius: var(--uc-r-8, 8px);
          "
        >
          <ha-icon
            icon="mdi:compass-outline"
            style="color: var(--uc-primary-ink, var(--primary-color)); --mdc-icon-size: 48px; margin-bottom: 8px; display: block;"
          ></ha-icon>
          <div style="font-weight: 600; color: var(--uc-primary-ink, var(--primary-color)); margin-bottom: 4px;">
            Navigation Module
          </div>
          <div style="font-size: 12px; color: var(--secondary-text-color); opacity: 0.8;">
            ${t} path${1!==t?"s":""}
            ${c?" • Media Player":""} ${v?" • Settings":""}
          </div>
          <div
            style="font-size: 11px; color: var(--secondary-text-color); margin-top: 8px; opacity: 0.7;"
          >
            ${"all_views"===(d.nav_scope||"all_views")?"Global (all views)":"current_dashboard"===d.nav_scope?"Current dashboard only":"Current view only"}
          </div>
          <div
            style="font-size: 10px; color: var(--secondary-text-color); margin-top: 12px; opacity: 0.6; font-style: italic;"
          >
            ${g?u?"Dock preview is visible on the dashboard behind this editor.":"The dock is hidden in edit mode so the Save button stays accessible.":"The navbar overlays the dashboard. Exit edit mode to see it in place."}
          </div>
          ${g?a.qy`
                <style>
                  @keyframes uc-dock-btn-pulse {
                    0% { box-shadow: 0 0 0 0 rgba(var(--rgb-primary-color), 0.5); }
                    70% { box-shadow: 0 0 0 8px rgba(var(--rgb-primary-color), 0); }
                    100% { box-shadow: 0 0 0 0 rgba(var(--rgb-primary-color), 0); }
                  }
                </style>
                <button
                  type="button"
                  @click=${()=>{s.ucNavigationService.toggleEditModePreview(!u)}}
                  style="
                    margin-top: 14px;
                    padding: 6px 16px;
                    font-size: 12px;
                    font-weight: 600;
                    color: var(--uc-primary-ink, var(--primary-color));
                    background: rgba(var(--rgb-primary-color), 0.15);
                    border: 1px solid var(--primary-color);
                    border-radius: var(--uc-r-18, 18px);
                    cursor: pointer;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    transition: background 0.2s ease;
                    animation: uc-dock-btn-pulse 2s ease-in-out 3;
                  "
                >
                  <ha-icon
                    icon="${u?"mdi:eye-off":"mdi:eye"}"
                    style="--mdc-icon-size: 16px;"
                  ></ha-icon>
                  ${u?"Hide dock preview":"Preview dock"}
                </button>
              `:""}
        </div>
      `,e,i)}return a.qy``}validate(e){var i;const t=e,a=[...super.validate(e).errors];return t.nav_routes&&0!==t.nav_routes.length||a.push("At least one navigation route is required."),null===(i=t.nav_routes)||void 0===i||i.forEach(e=>{const i=!!e.tap_action||!!e.hold_action||!!e.double_tap_action;e.url||i||a.push(`Route "${e.label||e.id}" must have a URL or an action.`)}),{valid:0===a.length,errors:a}}resolveNavigationConfig(e,i){var t,a,o;const n=(0,d.NS)(i,"navigation","nav_style",e.nav_style,"uc_modern");if(!i)return n===e.nav_style?e:Object.assign(Object.assign({},e),{nav_style:n});const l=null===(t=e.nav_template)||void 0===t?void 0:t.trim(),r=l&&i.nav_templates?i.nav_templates[l]:void 0,s=e.nav_routes&&e.nav_routes.length>0?e.nav_routes:(null==r?void 0:r.nav_routes)||[];return Object.assign(Object.assign({},e),{nav_style:n,nav_routes:s,nav_desktop:Object.assign(Object.assign({},(null==r?void 0:r.nav_desktop)||{}),e.nav_desktop||{}),nav_mobile:Object.assign(Object.assign({},(null==r?void 0:r.nav_mobile)||{}),e.nav_mobile||{}),nav_layout:Object.assign(Object.assign({},(null==r?void 0:r.nav_layout)||{}),e.nav_layout||{}),nav_haptic:null!==(a=e.nav_haptic)&&void 0!==a?a:null==r?void 0:r.nav_haptic,nav_media_player:Object.assign(Object.assign({},(null==r?void 0:r.nav_media_player)||{}),e.nav_media_player||{}),nav_styles:null!==(o=e.nav_styles)&&void 0!==o?o:null==r?void 0:r.nav_styles,nav_autohide:Object.assign(Object.assign({},(null==r?void 0:r.nav_autohide)||{}),e.nav_autohide||{}),nav_collapse:Object.assign(Object.assign({},(null==r?void 0:r.nav_collapse)||{}),e.nav_collapse||{})})}createDefaultRoute(){return{id:this.generateId("nav-route"),icon:"mdi:home-outline",label:"New Path",url:""}}createDefaultStack(){return{id:this.generateId("nav-stack"),icon:"mdi:dots-horizontal",label:"More",open_mode:"click",orientation:"auto",children:[]}}handleUnifiedReorder(e,i,t,a){var o;const n=this.buildUnifiedNavItems(t);if(e===i||e<0||i<0)return;const l=n[e],r=n[i];if(!l)return;const s=this._draggedItem;if(!s)return;const d=[...t.nav_routes||[]],c=(t.nav_stacks||[]).map(e=>Object.assign(Object.assign({},e),{children:[...e.children||[]]}));let p=(null===(o=t.nav_media_player)||void 0===o?void 0:o.icon_position)||"end";if("stack_child"===s.type&&s.parentStackId&&r&&"stack_child"!==r.type){const e=c.find(e=>e.id===s.parentStackId);if(!e)return;const i=e.children.findIndex(e=>e.id===s.id);if(i<0)return;const[t]=e.children.splice(i,1);let o=d.length;if("route"===r.type){const e=d.findIndex(e=>e.id===r.id);e>=0&&(o=e)}d.splice(o,0,t);const l=n.filter(e=>"stack_child"!==e.type).map(e=>e.id),p=l.indexOf(r.id);return l.splice(p<0?l.length:p,0,t.id),void a({nav_routes:d,nav_stacks:c,nav_item_order:l})}if("stack_child"===s.type&&s.parentStackId&&"stack_child"===(null==r?void 0:r.type)&&r.parentStackId===s.parentStackId){const e=c.find(e=>e.id===s.parentStackId);if(!e)return;const i=e.children.findIndex(e=>e.id===s.id),t=e.children.findIndex(e=>e.id===r.id);if(i<0||t<0)return;const[o]=e.children.splice(i,1);return e.children.splice(t,0,o),void a({nav_stacks:c})}if("stack_child"===s.type&&s.parentStackId&&"stack_child"===(null==r?void 0:r.type)&&r.parentStackId!==s.parentStackId){const e=c.find(e=>e.id===s.parentStackId),i=c.find(e=>e.id===r.parentStackId);if(!e||!i)return;const t=e.children.findIndex(e=>e.id===s.id);if(t<0)return;const[o]=e.children.splice(t,1),n=i.children.findIndex(e=>e.id===r.id);return i.children.splice(n>=0?n:i.children.length,0,o),void a({nav_stacks:c})}const v=n.filter(e=>"stack_child"!==e.type),g=v.findIndex(e=>e.id===l.id),u=v.findIndex(e=>e.id===(null==r?void 0:r.id));if(g<0||u<0||g===u)return;const h=[...v],[b]=h.splice(g,1);h.splice(u,0,b);const _=[],m=[];let y=0;h.forEach(e=>{"route"===e.type&&e.data?(_.push(e.data),y++):"stack"===e.type&&e.data?(m.push(e.data),y++):"media_player"===e.type&&(p=y)});const f=_.length+m.length;"number"==typeof p&&(0===p?p="start":p>=f&&(p="end")),a({nav_routes:_,nav_stacks:m,nav_item_order:h.map(e=>e.id),nav_media_player:Object.assign(Object.assign({},t.nav_media_player),{icon_position:p})})}handleDropOnStack(e,i,t){const a=this._draggedItem;if(!a)return;if("stack"===a.type||"media_player"===a.type)return;if("stack_child"===a.type&&a.parentStackId===e)return;const o=[...i.nav_routes||[]],n=(i.nav_stacks||[]).map(e=>Object.assign(Object.assign({},e),{children:[...e.children||[]]})),l=n.find(i=>i.id===e);if(!l)return;let r=null;if("route"===a.type){const e=o.findIndex(e=>e.id===a.id);if(e<0)return;[r]=o.splice(e,1)}else if("stack_child"===a.type&&a.parentStackId){const e=n.find(e=>e.id===a.parentStackId);if(!e)return;const i=e.children.findIndex(e=>e.id===a.id);if(i<0)return;[r]=e.children.splice(i,1)}r&&(l.children.push(r),t({nav_routes:o,nav_stacks:n})),this._draggedItem=null}renderSpecialItemRow(e,i,t,o,n,l,r,s,d,c){const p="__media_player__",v=this._expandedSpecialItems.has(p),g=()=>{v?this._expandedSpecialItems.delete(p):this._expandedSpecialItems.add(p),d({})};return a.qy`
      <div
        class="entity-row special-item ${v?"expanded":""}" data-uc-role="pane"
        draggable="true"
        @dragstart=${i=>{this._draggedItem={type:e,id:p,visualIndex:n},i.dataTransfer&&(i.dataTransfer.effectAllowed="move",i.dataTransfer.setData("text/plain",JSON.stringify({type:e,visualIndex:n}))),i.currentTarget.classList.add("dragging")}}
        @dragend=${e=>{this._draggedItem=null,e.currentTarget.classList.remove("dragging"),document.querySelectorAll(".entity-row.drag-over").forEach(e=>e.classList.remove("drag-over"))}}
        @dragover=${e=>{e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),e.currentTarget.classList.add("drag-over")}}
        @dragleave=${e=>{e.currentTarget.classList.remove("drag-over")}}
        @drop=${e=>{e.preventDefault(),e.currentTarget.classList.remove("drag-over"),this._draggedItem&&this._draggedItem.visualIndex!==n&&(this.handleUnifiedReorder(this._draggedItem.visualIndex,n,r,d),this._draggedItem=null)}}
      >
        <div class="entity-header" @click=${g}>
          <div class="drag-handle" @click=${e=>e.stopPropagation()}>
            <ha-icon
              icon="mdi:drag"
              style="--mdc-icon-size: 20px; color: var(--secondary-text-color);"
            ></ha-icon>
          </div>
          <div class="entity-info">
            <ha-icon
              icon="${i}"
              class="entity-icon"
              style="color: var(--uc-primary-ink, var(--primary-color));"
            ></ha-icon>
            <div class="entity-name">${t}</div>
            <div class="entity-detail">${o}</div>
          </div>
          <div class="entity-actions" @click=${e=>e.stopPropagation()}>
            <span class="special-badge">Media</span>
            <ha-icon
              icon="mdi:chevron-down"
              class="expand-icon"
              role="button"
              tabindex="0"
              aria-expanded=${v?"true":"false"}
              @click=${e=>{e.stopPropagation(),g()}}
              @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),g())}}
            ></ha-icon>
          </div>
        </div>

        ${v&&"media_player"===e?a.qy`
              <div class="entity-expanded">
                ${this.renderMediaPlayerExpandedSettings(r,s,d,c)}
              </div>
            `:""}
      </div>
    `}getInactiveTapActionCategory(e){const i=null==e?void 0:e.inactive_tap_action;return i?"nothing"===i.action?"nothing":"navigate"!==i.action||i.navigation_path?"navigate"===i.action?"navigate":"url"===i.action?"url":"open-popup"===i.action?"open-popup":"toggle"===i.action?"toggle":"more-info"===i.action?"more-info":"assist"===i.action?"assist":("perform-action"===i.action||i.action,"perform-action"):"navigate":"play"}renderMediaPlayerExpandedSettings(e,i,t,o){var n,r,s,d,c,p,g;const u=e.nav_media_player||{},h=u.display_mode||"icon_click",b=u.entity&&""!==u.entity,_=this.getInactiveTapActionCategory(u),m=e=>{t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:Object.assign(Object.assign({},u.inactive_tap_action||{}),e)})})},y=(()=>{const e=u.inactive_tap_action||{};return Object.assign(Object.assign(Object.assign({action:e.perform_action||e.service||""},e.data?{data:e.data}:{}),e.service_data?{data:e.service_data}:{}),e.target?{target:e.target}:{})})();return a.qy`
      ${b?"":a.qy`
            <div
              class="info-box"
              style="background: var(--warning-color, orange); color: var(--text-primary-color); padding: 12px; border-radius: var(--uc-r-8, 8px); margin-bottom: 16px;"
            >
              ⚠️ <strong>Entity Required:</strong> Select a media player entity below for the icon
              to appear in the navbar.
            </div>
          `}
      ${l.U.renderFieldSection("Entity","Media player entity to display.",i,{entity:u.entity||""},[l.U.entity("entity",["media_player"])],e=>{t({nav_media_player:Object.assign(Object.assign({},u),{entity:e.detail.value.entity})})})}
      ${l.U.renderFieldSection("Interaction Mode","How the media player widget opens.",i,{display_mode:h},[l.U.select("display_mode",[{value:"icon_hover",label:"Expand on hover"},{value:"icon_click",label:"Expand on click"}])],e=>{t({nav_media_player:Object.assign(Object.assign({},u),{display_mode:e.detail.value.display_mode})})})}
      ${l.U.renderFieldSection("Widget Position","Where the expanded widget appears relative to the icon.",i,{widget_position:u.widget_position||"above"},[l.U.select("widget_position",[{value:"above",label:"Above icon"},{value:"below",label:"Below icon"}])],e=>{t({nav_media_player:Object.assign(Object.assign({},u),{widget_position:e.detail.value.widget_position})})})}
      ${l.U.renderFieldSection("Desktop Position","Where the media player widget appears on desktop.",i,{desktop_position:u.desktop_position||"bottom-center"},[l.U.select("desktop_position",[{value:"bottom-center",label:"Bottom Center"},{value:"bottom-left",label:"Bottom Left"},{value:"bottom-right",label:"Bottom Right"},{value:"top-center",label:"Top Center"},{value:"top-left",label:"Top Left"},{value:"top-right",label:"Top Right"}])],e=>{t({nav_media_player:Object.assign(Object.assign({},u),{desktop_position:e.detail.value.desktop_position})})})}
      ${l.U.renderFieldSection("Album Cover Background","Use album art as blurred background for the widget.",i,{album_cover_background:null!==(n=u.album_cover_background)&&void 0!==n&&n},[l.U.boolean("album_cover_background")],e=>{t({nav_media_player:Object.assign(Object.assign({},u),{album_cover_background:e.detail.value.album_cover_background})})})}

      <!-- Inactive Tap Action (idle/off/unavailable only) -->
      <div class="field-group-title" style="margin-top: 16px; margin-bottom: 8px;">Inactive Tap Action</div>
      ${l.U.renderFieldSection("","When the media player is idle, off, or unavailable, tapping the icon can do something other than start playback.",i,{inactive_action_category:_},[l.U.select("inactive_action_category",[{value:"play",label:"Play (default)"},{value:"nothing",label:"Do nothing"},{value:"open-popup",label:"Open popup"},{value:"navigate",label:"Navigate"},{value:"url",label:"Open URL"},{value:"more-info",label:"More info"},{value:"toggle",label:"Toggle"},{value:"perform-action",label:"Perform action"},{value:"assist",label:"Assist"}])],e=>{var i,a;const o=null===(a=null===(i=e.detail)||void 0===i?void 0:i.value)||void 0===a?void 0:a.inactive_action_category;o&&o!==_&&(e=>{var i,a,o,n,l,r,s,d;switch(e){case"play":const{inactive_tap_action:e}=u,c=v(u,["inactive_tap_action"]);t({nav_media_player:Object.assign({},c)});break;case"nothing":t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:{action:"nothing"}})});break;case"navigate":t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:{action:"navigate",navigation_path:(null===(i=u.inactive_tap_action)||void 0===i?void 0:i.navigation_path)||""}})});break;case"url":t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:{action:"url",url_path:(null===(a=u.inactive_tap_action)||void 0===a?void 0:a.url_path)||""}})});break;case"open-popup":t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:{action:"open-popup",popup_id:(null===(o=u.inactive_tap_action)||void 0===o?void 0:o.popup_id)||""}})});break;case"toggle":t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:{action:"toggle",entity:(null===(n=u.inactive_tap_action)||void 0===n?void 0:n.entity)||u.entity||""}})});break;case"more-info":t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:{action:"more-info",entity:(null===(l=u.inactive_tap_action)||void 0===l?void 0:l.entity)||u.entity||""}})});break;case"assist":t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:{action:"assist",pipeline_id:null===(r=u.inactive_tap_action)||void 0===r?void 0:r.pipeline_id,start_listening:null!==(d=null===(s=u.inactive_tap_action)||void 0===s?void 0:s.start_listening)&&void 0!==d&&d}})});break;case"perform-action":t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:Object.assign(Object.assign({},u.inactive_tap_action||{}),{action:"perform-action"})})})}})(o)})}
      ${"navigate"===_?a.qy`
            <div class="field-container" style="margin-top: 8px;">
              <div class="field-title">Path</div>
              <ultra-navigation-picker
                .hass=${i}
                .value=${(null===(r=u.inactive_tap_action)||void 0===r?void 0:r.navigation_path)||""}
                label=""
                @value-changed=${e=>m({navigation_path:e.detail.value})}
              ></ultra-navigation-picker>
            </div>
          `:""}
      ${"url"===_?a.qy`
            <div style="margin-top: 8px;">
              ${l.U.renderFieldSection("URL","External website to open (e.g., https://google.com).",i,{url_path:(null===(s=u.inactive_tap_action)||void 0===s?void 0:s.url_path)||""},[l.U.text("url_path")],e=>{var i,t,a;return m({url_path:null!==(a=null===(t=null===(i=e.detail)||void 0===i?void 0:i.value)||void 0===t?void 0:t.url_path)&&void 0!==a?a:""})})}
            </div>
          `:""}
      ${"open-popup"===_&&o?a.qy`
            <div class="field-container" style="margin-top: 8px;">
              <div class="field-title">Popup</div>
              ${(()=>{var e;const t=this.getPopupModules(o);return 0===t.length?a.qy`
                    <div class="info-box" style="padding: 12px; border-radius: var(--uc-r-8, 8px);">
                      No popup modules found. Add a Popup module to this card first.
                    </div>
                  `:a.qy`
                  <ha-selector
                    style="width: 100%;"
                    .hass=${i}
                    .required=${!0}
                    .value=${(null===(e=u.inactive_tap_action)||void 0===e?void 0:e.popup_id)||""}
                    @value-changed=${e=>{e.stopPropagation(),m({action:"open-popup",popup_id:e.detail.value})}}
                    @closed=${e=>e.stopPropagation()}
                    .selector=${{select:{mode:"dropdown",options:t}}}
                  ></ha-selector>
                `})()}
            </div>
          `:""}
      ${"toggle"===_||"more-info"===_?a.qy`
            <div class="field-container" style="margin-top: 8px;">
              <div class="field-title">Entity</div>
              ${this.renderEntityPickerWithVariables(i,o,"entity",(null===(d=u.inactive_tap_action)||void 0===d?void 0:d.entity)||u.entity||"",e=>m({entity:e}),void 0,"Entity")}
            </div>
          `:""}
      ${"assist"===_?a.qy`
            <div class="field-container" style="margin-top: 8px;">
              <ha-form
                .hass=${i}
                .data=${{pipeline_id:null===(c=u.inactive_tap_action)||void 0===c?void 0:c.pipeline_id,start_listening:null!==(g=null===(p=u.inactive_tap_action)||void 0===p?void 0:p.start_listening)&&void 0!==g&&g}}
                .schema=${[{name:"pipeline_id",selector:{assist_pipeline:{include_last_used:!0}}},{name:"start_listening",selector:{boolean:{}}}]}
                .computeLabel=${()=>""}
                @value-changed=${e=>{e.stopPropagation();const i=e.detail.value||{};m({action:"assist",pipeline_id:i.pipeline_id,start_listening:i.start_listening})}}
              ></ha-form>
            </div>
          `:""}
      ${"perform-action"===_?a.qy`
            <div class="nav-action-perform-action" style="margin-top: 8px;">
              <div class="field-title">Action</div>
              <ha-service-control
                .hass=${i}
                .value=${y}
                @value-changed=${e=>{var i;e.stopPropagation();const a=(null===(i=e.detail)||void 0===i?void 0:i.value)||{},o=Object.assign(Object.assign({},u.inactive_tap_action||{}),{action:"perform-action",perform_action:a.action||"",target:a.target,data:a.data});a.data||delete o.data,t({nav_media_player:Object.assign(Object.assign({},u),{inactive_tap_action:o})})}}
              ></ha-service-control>
            </div>
          `:""}
    `}renderRouteRow(e,i,t,o,n,r,s,d,c,p){var v;const g=this._expandedRoutes.has(e.id),u=!!c,h=e.label||(u?"Stack Item":`Path ${i+1}`),b=e.icon||"mdi:compass-outline",_=null!=s?s:i,m=i=>{if(u){const t=(n.nav_stacks||[]).map(t=>t.id!==c?t:Object.assign(Object.assign({},t),{children:(t.children||[]).map(t=>t.id===e.id?Object.assign(Object.assign({},t),i):t)}));r({nav_stacks:t})}else{const a=t.map(t=>t.id===e.id?Object.assign(Object.assign({},t),i):t);r({nav_routes:a})}},y=()=>{g?this._expandedRoutes.delete(e.id):this._expandedRoutes.add(e.id),r({})},f=u?(null===(v=(n.nav_stacks||[]).find(e=>e.id===c))||void 0===v?void 0:v.label)||"Stack":"";return a.qy`
      <div
        class="entity-row ${g?"expanded":""} ${u?"stack-child-row":""}"
        draggable="true"
        @dragstart=${i=>{this._draggedItem={type:u?"stack_child":"route",id:e.id,visualIndex:_,parentStackId:c},i.dataTransfer&&(i.dataTransfer.effectAllowed="move",i.dataTransfer.setData("text/plain",JSON.stringify({type:u?"stack_child":"route",id:e.id,visualIndex:_,parentStackId:c}))),i.currentTarget.classList.add("dragging")}}
        @dragend=${e=>{this._draggedItem=null,e.currentTarget.classList.remove("dragging"),document.querySelectorAll(".entity-row.drag-over").forEach(e=>e.classList.remove("drag-over"))}}
        @dragover=${e=>{e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),e.currentTarget.classList.add("drag-over")}}
        @dragleave=${e=>{e.currentTarget.classList.remove("drag-over")}}
        @drop=${e=>{e.preventDefault(),e.currentTarget.classList.remove("drag-over"),this._draggedItem&&this._draggedItem.visualIndex!==_&&(this.handleUnifiedReorder(this._draggedItem.visualIndex,_,n,r),this._draggedItem=null)}}
        style="${u?"margin-left: 24px; border-left: 2px solid var(--accent-color); border-radius: 0 var(--uc-r-12, 12px) var(--uc-r-12, 12px) 0;":""}"
      >
        <div class="entity-header" @click=${y}>
          <div class="drag-handle" @click=${e=>e.stopPropagation()}>
            <ha-icon
              icon="mdi:drag"
              style="--mdc-icon-size: 20px; color: var(--secondary-text-color);"
            ></ha-icon>
          </div>
          <div class="entity-info">
            <ha-icon icon="${b}" class="entity-icon"></ha-icon>
            <div class="entity-name">
              ${u?a.qy`<span
                      style="font-size: 10px; color: var(--accent-color); font-weight: 600; text-transform: uppercase;"
                      >${f} ›</span
                    >
                    ${h}`:h}
            </div>
            ${e.url?a.qy` <div class="entity-detail">${e.url}</div> `:""}
          </div>
          <div class="entity-actions" @click=${e=>e.stopPropagation()}>
            <button class="entity-action-btn duplicate" @click=${()=>{const a=Object.assign(Object.assign({},JSON.parse(JSON.stringify(e))),{id:this.generateId("nav-route"),label:`${e.label||(u?"Stack Item":`Path ${i+1}`)} (Copy)`});if(u){const i=(n.nav_stacks||[]).map(i=>{if(i.id!==c)return i;const t=[...i.children||[]],o=t.findIndex(i=>i.id===e.id);return t.splice(o+1,0,a),Object.assign(Object.assign({},i),{children:t})});r({nav_stacks:i})}else{const i=[...t],o=i.findIndex(i=>i.id===e.id);i.splice(o+1,0,a),r({nav_routes:i})}}} title="Duplicate">
              <ha-icon icon="mdi:content-copy"></ha-icon>
            </button>
            <button class="entity-action-btn delete" @click=${()=>{if(this._expandedRoutes.delete(e.id),u){const i=(n.nav_stacks||[]).map(i=>i.id!==c?i:Object.assign(Object.assign({},i),{children:(i.children||[]).filter(i=>i.id!==e.id)}));r({nav_stacks:i})}else{const i=t.filter(i=>i.id!==e.id);r({nav_routes:i})}}} title="Delete">
              <ha-icon icon="mdi:delete"></ha-icon>
            </button>
            <ha-icon
              icon="mdi:chevron-down"
              class="expand-icon"
              role="button"
              tabindex="0"
              aria-expanded=${g?"true":"false"}
              @click=${e=>{e.stopPropagation(),y()}}
              @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),y())}}
            ></ha-icon>
          </div>
        </div>

        ${g?a.qy`
              <div class="entity-expanded">
                ${l.U.renderFieldSection("Label","Text shown below the icon in the navbar.",o,{label:e.label||""},[l.U.text("label")],e=>m({label:e.detail.value.label}))}

                ${this.renderActionEditor(e,o,p||{},m)}
                ${this.renderActionEditor(e,o,p||{},m,"hold_action")}
                ${this.renderActionEditor(e,o,p||{},m,"double_tap_action")}

                ${l.U.renderFieldSection("Icon","Material Design icon for this path.",o,{icon:e.icon||""},[l.U.icon("icon")],e=>m({icon:e.detail.value.icon}))}

                <div class="color-field">
                  <div class="field-title">Icon Color</div>
                  <div class="field-description">Custom color for the icon.</div>
                  <ultra-color-picker
                    .hass=${o}
                    .value=${e.icon_color||""}
                    @value-changed=${e=>m({icon_color:e.detail.value})}
                  ></ultra-color-picker>
                </div>

                ${l.U.renderFieldSection("Selected Icon (Optional)","Different icon shown when this path is active.",o,{icon_selected:e.icon_selected||""},[l.U.icon("icon_selected")],e=>m({icon_selected:e.detail.value.icon_selected}))}

                <div class="color-field">
                  <div class="field-title">Selected Color</div>
                  <div class="field-description">Color when path is active.</div>
                  <ultra-color-picker
                    .hass=${o}
                    .value=${e.selected_color||""}
                    @value-changed=${e=>m({selected_color:e.detail.value})}
                  ></ultra-color-picker>
                </div>

                ${l.U.renderFieldSection("Image URL (Optional)","Use custom image instead of icon (e.g., user avatar).",o,{image:e.image||""},[l.U.text("image")],e=>m({image:e.detail.value.image}))}
                ${l.U.renderFieldSection("Selected Image URL (Optional)","Different image shown when path is active.",o,{image_selected:e.image_selected||""},[l.U.text("image_selected")],e=>m({image_selected:e.detail.value.image_selected}))}

                <!-- Notification Settings -->
                <div
                  style="margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--divider-color);"
                >
                  <div class="field-group-title">Notifications</div>
                  ${this.renderNotificationEditor(e,o,m,p)}
                </div>

                ${this.renderItemVisibilityEditor(e,o,m)}
              </div>
            `:""}
      </div>
    `}renderStackRow(e,i,t,o,n,r,s,d){const c=this._expandedRoutes.has(e.id),p=e.label||`Stack ${i+1}`,v=e.icon||"mdi:dots-horizontal",g=null!=s?s:i,u=e.children||[],h=i=>{const a=t.map(t=>t.id===e.id?Object.assign(Object.assign({},t),i):t);r({nav_stacks:a})},b=()=>{c?this._expandedRoutes.delete(e.id):this._expandedRoutes.add(e.id),r({})};return a.qy`
      <div
        class="entity-row stack-row ${c?"expanded":""}"
        draggable="true"
        @dragstart=${i=>{this._draggedItem={type:"stack",id:e.id,visualIndex:g},i.dataTransfer&&(i.dataTransfer.effectAllowed="move",i.dataTransfer.setData("text/plain",JSON.stringify({type:"stack",id:e.id,visualIndex:g}))),i.currentTarget.classList.add("dragging")}}
        @dragend=${e=>{this._draggedItem=null,e.currentTarget.classList.remove("dragging"),document.querySelectorAll(".entity-row.drag-over, .stack-drop-zone.drag-over").forEach(e=>e.classList.remove("drag-over"))}}
        @dragover=${e=>{e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move"),e.currentTarget.classList.add("drag-over")}}
        @dragleave=${e=>{e.currentTarget.classList.remove("drag-over")}}
        @drop=${e=>{e.preventDefault(),e.currentTarget.classList.remove("drag-over"),this._draggedItem&&this._draggedItem.visualIndex!==g&&(this.handleUnifiedReorder(this._draggedItem.visualIndex,g,n,r),this._draggedItem=null)}}
        style="border: 2px solid var(--accent-color); border-radius: var(--uc-r-12, 12px);"
      >
        <div class="entity-header" @click=${b}>
          <div class="drag-handle" @click=${e=>e.stopPropagation()}>
            <ha-icon
              icon="mdi:drag"
              style="--mdc-icon-size: 20px; color: var(--secondary-text-color);"
            ></ha-icon>
          </div>
          <div class="entity-info">
            <ha-icon
              icon="${v}"
              class="entity-icon"
              style="color: var(--accent-color);"
            ></ha-icon>
            <div class="entity-name">
              <span style="color: var(--accent-color);">Stack:</span> ${p}
            </div>
            <div class="entity-detail">
              ${u.length} item${1!==u.length?"s":""} · Drag paths here to add
            </div>
          </div>
          <div class="entity-actions" @click=${e=>e.stopPropagation()}>
            <button
              class="entity-action-btn duplicate"
              @click=${()=>{const a=(u||[]).map(e=>Object.assign(Object.assign({},JSON.parse(JSON.stringify(e))),{id:this.generateId("nav-route")})),o=Object.assign(Object.assign({},JSON.parse(JSON.stringify(e))),{id:this.generateId("nav-stack"),label:`${e.label||`Stack ${i+1}`} (Copy)`,children:a}),n=[...t],l=n.findIndex(i=>i.id===e.id);n.splice(l+1,0,o),r({nav_stacks:n})}}
              title="Duplicate stack"
            >
              <ha-icon icon="mdi:content-copy"></ha-icon>
            </button>
            <button
              class="entity-action-btn delete"
              @click=${()=>{const i=[...u],a=t.filter(i=>i.id!==e.id);this._expandedRoutes.delete(e.id),r({nav_routes:[...n.nav_routes||[],...i],nav_stacks:a})}}
              title="Delete stack (items are moved to top level)"
            >
              <ha-icon icon="mdi:delete"></ha-icon>
            </button>
            <ha-icon
              icon="mdi:chevron-down"
              class="expand-icon"
              role="button"
              tabindex="0"
              aria-expanded=${c?"true":"false"}
              @click=${e=>{e.stopPropagation(),b()}}
              @keydown=${e=>{"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),e.stopPropagation(),b())}}
            ></ha-icon>
          </div>
        </div>

        <!-- Drop zone for adding items to this stack -->
        <div
          class="stack-drop-zone"
          @dragover=${i=>{i.preventDefault(),i.stopPropagation();const t=this._draggedItem;t&&("route"===t.type||"stack_child"===t.type&&t.parentStackId!==e.id)&&(i.dataTransfer&&(i.dataTransfer.dropEffect="move"),i.currentTarget.classList.add("drag-over"))}}
          @dragleave=${e=>{e.currentTarget.classList.remove("drag-over")}}
          @drop=${i=>{i.preventDefault(),i.stopPropagation(),i.currentTarget.classList.remove("drag-over"),this.handleDropOnStack(e.id,n,r)}}
          style="
            padding: 8px 16px;
            border-top: 1px dashed var(--divider-color);
            text-align: center;
            font-size: 12px;
            color: var(--secondary-text-color);
            transition: all 0.2s ease;
          "
        >
          <ha-icon
            icon="mdi:tray-arrow-down"
            style="--mdc-icon-size: 16px; margin-right: 4px;"
          ></ha-icon>
          Drop paths here to add to stack
        </div>

        ${c?a.qy`
              <div class="entity-expanded">
                ${l.U.renderFieldSection("Label","Text shown below the stack icon in the navbar.",o,{label:e.label||""},[l.U.text("label")],e=>h({label:e.detail.value.label}))}
                ${l.U.renderFieldSection("Icon","Material Design icon for this stack.",o,{icon:e.icon||""},[l.U.icon("icon")],e=>h({icon:e.detail.value.icon}))}

                <div class="field-container">
                  <div class="field-title">Open Mode</div>
                  <div class="field-description">
                    Choose how the stack opens to show child items.
                  </div>
                  <ha-selector
                    style="width: 100%;"
                    .hass=${o}
                    .required=${!0}
                    .value=${e.open_mode||"click"}
                    @value-changed=${e=>{e.stopPropagation(),h({open_mode:e.detail.value})}}
                    @closed=${e=>e.stopPropagation()}
                    .selector=${{select:{mode:"dropdown",options:[{value:"click",label:"Click to open"},{value:"hover",label:"Hover to open"}]}}}
                  ></ha-selector>
                </div>

                <div class="field-container">
                  <div class="field-title">Stack Orientation</div>
                  <div class="field-description">
                    Direction child items are displayed. Auto will show vertically for horizontal
                    navbars and horizontally for vertical navbars.
                  </div>
                  <ha-selector
                    style="width: 100%;"
                    .hass=${o}
                    .required=${!0}
                    .value=${e.orientation||"auto"}
                    @value-changed=${e=>{e.stopPropagation(),h({orientation:e.detail.value})}}
                    @closed=${e=>e.stopPropagation()}
                    .selector=${{select:{mode:"dropdown",options:[{value:"auto",label:"Auto (opposite of navbar)"},{value:"vertical",label:"Vertical"},{value:"horizontal",label:"Horizontal"}]}}}
                  ></ha-selector>
                </div>

                ${this.renderItemVisibilityEditor(e,o,h)}

                <div class="info-box" style="margin-top: 16px;">
                  <ha-icon icon="mdi:information-outline"></ha-icon>
                  <span>
                    Drag paths from the list above into this stack, or drag children out to eject
                    them back to the top level. Children appear indented below this stack in the
                    items list.
                  </span>
                </div>
              </div>
            `:""}
      </div>
    `}renderItemVisibilityEditor(e,i,t){var o;const n=(null===(o=null==i?void 0:i.locale)||void 0===o?void 0:o.language)||"en",s=e.hidden_on_devices||(e.hide_on||[]).flatMap(e=>"desktop"===e?["desktop","laptop"]:["tablet","mobile"]),d=e.show_when;return a.qy`
      <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--divider-color);">
        <div class="field-group-title">
          ${(0,r.kg)("editor.navigation.visibility.title",n,"Visibility")}
        </div>

        ${(0,c.h)(e.user_visibility,i,e=>t({user_visibility:e}))}

        ${(0,p.k)(s,e=>t({hidden_on_devices:e,hide_on:void 0}),n)}

        ${v=(0,r.kg)("editor.navigation.visibility.show_when",n,"Show only when"),g=(0,r.kg)("editor.navigation.visibility.show_when_desc",n,"Show this item only while an entity is (or is not) in a state, for example a guest mode switch. Leave the entity empty to always show it."),u={entity:(null==d?void 0:d.entity)||"",operator:(null==d?void 0:d.operator)||"=",state:(null==d?void 0:d.state)||""},h=[Object.assign(Object.assign({},l.U.entity("entity")),{label:(0,r.kg)("editor.navigation.visibility.entity",n,"Entity")}),Object.assign(Object.assign({},l.U.select("operator",[{value:"=",label:(0,r.kg)("editor.navigation.visibility.is",n,"is")},{value:"!=",label:(0,r.kg)("editor.navigation.visibility.is_not",n,"is not")}])),{label:(0,r.kg)("editor.navigation.visibility.condition",n,"Condition")}),Object.assign(Object.assign({},l.U.conditionValue("state",i,{entity:(null==d?void 0:d.entity)||"",operator:(null==d?void 0:d.operator)||"="})),{label:(0,r.kg)("editor.navigation.visibility.state",n,"State")})],b=e=>{var i;const a=e.detail.value||{};(e=>{const i=Object.assign(Object.assign({entity:"",operator:"=",state:""},d),e);t({show_when:i.entity?i:void 0})})({entity:a.entity||"",operator:"!="===a.operator?"!=":"=",state:null!==(i=a.state)&&void 0!==i?i:""})},a.qy`
      <div class="field-section" style="margin-bottom: 16px;">
        <div class="field-title" style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">${v}</div>
        <div
          class="field-description"
          style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 12px; opacity: 0.8; line-height: 1.4;"
        >
          ${g}
        </div>
        ${l.U.renderForm(i,u,h,b,!0)}
      </div>
    `}
      </div>
    `;var v,g,u,h,b}getPopupModules(e){var i;const t=[];if(!(null===(i=null==e?void 0:e.layout)||void 0===i?void 0:i.rows))return t;const a=e=>{var i,o;if(e&&Array.isArray(e))for(const n of e)if(n.columns&&Array.isArray(n.columns))for(const e of n.columns)e.modules&&a(e.modules);else{if("popup"===n.type){const e=n,a=(null===(i=e.title_text)||void 0===i?void 0:i.trim())||(null===(o=e.name)||void 0===o?void 0:o.trim())||`Popup (${e.id.slice(-6)})`;t.push({value:e.id,label:a})}n.modules&&Array.isArray(n.modules)&&a(n.modules)}};return a(e.layout.rows),t}getActionCategory(e,i="tap_action"){const t=e[i],a="tap_action"===i,o=null==t?void 0:t.action;return o&&"default"!==o?"navigate"===o?"navigate":"url"===o?"url":"open-popup"===o?"open-popup":"toggle"===o?"toggle":"more-info"===o?"more-info":"assist"===o?"assist":"perform-action"===o||"call-service"===o?"perform-action":"nothing"===o?a?"nothing":"none":"perform-action":a?"navigate":"none"}renderActionEditor(e,i,t,o,n="tap_action"){var r;const s="tap_action"===n,d=e[n],c=e=>o({[n]:e}),p=this.getActionCategory(e,n),v=(()=>{var e;const i=d||{},t=i.perform_action||i.service||"",a=null!==(e=i.data)&&void 0!==e?e:i.service_data,o=i.target;return Object.assign(Object.assign({action:t},a?{data:a}:{}),o?{target:o}:{})})(),g=s?"Action Type":"hold_action"===n?"Hold Action":"Double Tap Action",u=s?"What happens when this icon is tapped.":"hold_action"===n?"Optional action when this icon is pressed and held.":"Optional action when this icon is double-tapped.",h=[...s?[]:[{value:"none",label:"None (disabled)"}],{value:"navigate",label:"Navigate to Path"},{value:"url",label:"Open External URL"},{value:"open-popup",label:"Open Popup"},{value:"toggle",label:"Toggle Entity"},{value:"more-info",label:"More Info"},{value:"perform-action",label:"Perform Action"},{value:"assist",label:"Assist"},...s?[{value:"nothing",label:"No Action"}]:[]];return a.qy`
      <!-- Action Type -->
      <!-- HA's own select selector (Web Awesome dropdown on current HA, Material
           on older HA). @closed is stopped on every dropdown here because older
           HA's menu "closed" event bubbled into the editor and made the dropdown
           look stuck (issue #92). -->
      <div class="field-container">
        <div class="field-title">${g}</div>
        <div class="field-description">${u}</div>
        <ha-selector
          style="width: 100%;"
          .hass=${i}
          .required=${!0}
          .value=${p}
          @value-changed=${e=>{var i;e.stopPropagation();const t=null===(i=e.detail)||void 0===i?void 0:i.value;t&&t!==p&&(e=>{switch(e){case"none":c(void 0);break;case"navigate":c(s?void 0:{action:"navigate",navigation_path:(null==d?void 0:d.navigation_path)||""});break;case"url":c({action:"url",url_path:(null==d?void 0:d.url_path)||""});break;case"open-popup":c({action:"open-popup",popup_id:(null==d?void 0:d.popup_id)||""});break;case"toggle":c({action:"toggle",entity:(null==d?void 0:d.entity)||""});break;case"more-info":c({action:"more-info",entity:(null==d?void 0:d.entity)||""});break;case"assist":c({action:"assist",pipeline_id:null==d?void 0:d.pipeline_id,start_listening:null==d?void 0:d.start_listening});break;case"perform-action":c(Object.assign(Object.assign({},d||{}),{action:"perform-action"}));break;case"nothing":c({action:"nothing"})}})(t)}}
          @closed=${e=>e.stopPropagation()}
          .selector=${{select:{mode:"dropdown",options:h}}}
        ></ha-selector>
      </div>

      <!-- Navigate: Path picker -->
      ${"navigate"===p?a.qy`
            <div class="field-container">
              <div class="field-title">Path</div>
              <div class="field-description">
                Select a dashboard view, or type a full URL (http/https) to open externally.
              </div>
              <ultra-navigation-picker
                .hass=${i}
                .value=${(s?e.url:null==d?void 0:d.navigation_path)||""}
                label=""
                @value-changed=${e=>s?o({url:e.detail.value}):c({action:"navigate",navigation_path:e.detail.value})}
              ></ultra-navigation-picker>
            </div>
          `:""}

      <!-- URL: Text field -->
      ${"url"===p?a.qy`
            ${l.U.renderFieldSection("URL","External website to open (e.g., https://google.com).",i,{url_path:(null==d?void 0:d.url_path)||""},[l.U.text("url_path")],e=>{var i,t,a;const o=null!==(a=null===(t=null===(i=e.detail)||void 0===i?void 0:i.value)||void 0===t?void 0:t.url_path)&&void 0!==a?a:"";c(Object.assign(Object.assign({},d),{action:"url",url_path:o}))})}
            ${l.U.renderFieldSection("Open In Same Tab","Replace the current page instead of opening a new browser tab.",i,{url_target:"_self"===(null==d?void 0:d.url_target)},[l.U.boolean("url_target")],e=>{var i,t,a;const o=null!==(a=null===(t=null===(i=e.detail)||void 0===i?void 0:i.value)||void 0===t?void 0:t.url_target)&&void 0!==a&&a,n=Object.assign(Object.assign({},d),{action:"url"});o?n.url_target="_self":delete n.url_target,c(n)})}
          `:""}

      <!-- Open Popup: Popup picker -->
      ${"open-popup"===p?a.qy`
            <div class="field-container">
              <div class="field-title">Popup</div>
              <div class="field-description">
                Select a popup module from this card to open when tapped.
              </div>
              ${(()=>{const e=this.getPopupModules(t);return 0===e.length?a.qy`
                    <div
                      class="info-box"
                      style="background: var(--warning-color, orange); color: var(--text-primary-color); padding: 12px; border-radius: var(--uc-r-8, 8px);"
                    >
                      No popup modules found. Add a Popup module to this card first.
                    </div>
                  `:a.qy`
                  <ha-selector
                    style="width: 100%;"
                    .hass=${i}
                    .required=${!0}
                    .value=${(null==d?void 0:d.popup_id)||""}
                    @value-changed=${e=>{e.stopPropagation(),c(Object.assign(Object.assign({},d),{action:"open-popup",popup_id:e.detail.value}))}}
                    @closed=${e=>e.stopPropagation()}
                    .selector=${{select:{mode:"dropdown",options:e}}}
                  ></ha-selector>
                `})()}
            </div>
          `:""}

      <!-- Toggle / More Info: Entity picker -->
      ${"toggle"===p||"more-info"===p?a.qy`
            <div class="field-container">
              <div class="field-title">Entity</div>
              <div class="field-description">
                ${"toggle"===p?"Select the entity to toggle.":"Select the entity to show more info for."}
              </div>
              ${this.renderEntityPickerWithVariables(i,t,"entity",(null==d?void 0:d.entity)||"",e=>c(Object.assign(Object.assign({},d||{}),{action:p,entity:e})),void 0,"Entity")}
            </div>
          `:""}

      <!-- Assist: Pipeline picker -->
      ${"assist"===p?a.qy`
            <div class="field-container">
              <div class="field-title">Assist</div>
              <div class="field-description">
                Choose the Assist pipeline and whether to start listening.
              </div>
              <ha-form
                .hass=${i}
                .data=${{pipeline_id:null==d?void 0:d.pipeline_id,start_listening:null!==(r=null==d?void 0:d.start_listening)&&void 0!==r&&r}}
                .schema=${[{name:"pipeline_id",selector:{assist_pipeline:{include_last_used:!0}}},{name:"start_listening",selector:{boolean:{}}}]}
                .computeLabel=${e=>e.label||""}
                @value-changed=${e=>{e.stopPropagation();const i=e.detail.value||{};c(Object.assign(Object.assign({},d||{}),{action:"assist",pipeline_id:i.pipeline_id,start_listening:i.start_listening}))}}
              ></ha-form>
            </div>
          `:""}

      <!-- Perform Action: Service picker -->
      ${"perform-action"===p?a.qy`
            <div class="nav-action-perform-action">
              <div class="field-container">
                <div class="field-title">Action</div>
                <div class="field-description">
                  Choose the service to call and optional target/data.
                </div>
                <ha-service-control
                  .hass=${i}
                  .value=${v}
                  @value-changed=${e=>{var i;e.stopPropagation();const t=(null===(i=e.detail)||void 0===i?void 0:i.value)||{},a=Object.assign(Object.assign({},d||{}),{action:"perform-action",perform_action:t.action||"",target:t.target,data:t.data});t.data||delete a.data,a.service_data&&delete a.service_data,a.service&&delete a.service,c(a)}}
                ></ha-service-control>
              </div>
            </div>
          `:""}
    `}renderNotificationEditor(e,i,t,o){var n;const l=e.badge||{},r=l.mode||"static",s=e=>{t({badge:Object.assign(Object.assign({},l),e)})};return a.qy`
      <div class="field-container">
        <div class="field-title">Notification Source</div>
        <div class="field-description">Choose how to determine the notification count.</div>
        <ha-selector
          style="width: 100%;"
          .hass=${i}
          .required=${!0}
          .value=${r}
          @value-changed=${e=>{e.stopPropagation(),s({mode:e.detail.value})}}
          @closed=${e=>e.stopPropagation()}
          .selector=${{select:{mode:"dropdown",options:[{value:"static",label:"Static value"},{value:"entity",label:"Entity state"},{value:"template",label:"Template"}]}}}
        ></ha-selector>
      </div>

      ${"static"===r?a.qy`
            <div class="info-box" style="margin-bottom: 12px;">
              <ha-icon icon="mdi:information-outline"></ha-icon>
              <span>Enter a fixed number or text to show in the notification badge.</span>
            </div>
            <div class="field-container">
              <div class="field-title">Count / Text</div>
              <uc-textfield
                style="width: 100%;"
                .value=${l.count||""}
                placeholder="5"
                @input=${e=>s({count:e.target.value})}
                @click=${e=>e.stopPropagation()}
              ></uc-textfield>
            </div>
          `:""}
      ${"entity"===r?a.qy`
            <div class="info-box" style="margin-bottom: 12px;">
              <ha-icon icon="mdi:information-outline"></ha-icon>
              <span
                >Pull the notification count directly from an entity's state or attribute. Great for
                counters, sensors, or any numeric entity.</span
              >
            </div>
            <div class="field-container">
              <div class="field-title">Entity</div>
              ${this.renderEntityPickerWithVariables(i,o,"entity",l.entity||"",e=>s({entity:e}),void 0,"Entity")}
            </div>
            <div class="field-container">
              <div class="field-title">Attribute (Optional)</div>
              <div class="field-description">
                Use a specific attribute instead of the entity state.
              </div>
              <uc-textfield
                style="width: 100%;"
                .value=${l.entity_attribute||""}
                placeholder="e.g., unread_count"
                @input=${e=>s({entity_attribute:e.target.value})}
                @click=${e=>e.stopPropagation()}
              ></uc-textfield>
            </div>
          `:""}
      ${"template"===r?a.qy`
            <div class="info-box" style="margin-bottom: 12px;">
              <ha-icon icon="mdi:information-outline"></ha-icon>
              <span
                >Use a JavaScript template for advanced logic. Access hass, states, and user
                objects. Return a number or string.</span
              >
            </div>
            <div class="field-container">
              <div class="field-title">Count Template</div>
              <div class="field-description">
                Example: return states['sensor.notifications'].state;
              </div>
              <uc-textfield
                style="width: 100%;"
                multiline
                rows="3"
                .value=${l.count_template||"[[[ return 0; ]]]"}
                placeholder="[[[ return hass.states['sensor.example'].state; ]]]"
                @input=${e=>s({count_template:e.target.value})}
                @click=${e=>e.stopPropagation()}
              ></uc-textfield>
            </div>
          `:""}

      ${this.renderFieldSection("Hide When Zero","Hide the badge when the count is 0 or empty.",i,{hide_when_zero:null===(n=l.hide_when_zero)||void 0===n||n},[this.booleanField("hide_when_zero")],e=>s({hide_when_zero:e.detail.value.hide_when_zero}))}

      <div class="entity-fields-grid" style="margin-top: 16px;">
        <div class="field-container">
          <div class="field-title">Badge Color</div>
          <ultra-color-picker
            .value=${l.color||"red"}
            @value-changed=${e=>s({color:e.detail.value})}
          ></ultra-color-picker>
        </div>
        <div class="field-container">
          <div class="field-title">Text Color</div>
          <ultra-color-picker
            .value=${l.text_color||l.textColor||"#ffffff"}
            @value-changed=${e=>s({text_color:e.detail.value,textColor:void 0})}
          ></ultra-color-picker>
        </div>
      </div>
    `}getBooleanMode(e){return"boolean"==typeof e?e?"true":"false":"string"==typeof e?"template":"auto"}getHapticConfig(e){return!1===e.nav_haptic?{url:!1,tap_action:!1,hold_action:!1,double_tap_action:!1}:!0!==e.nav_haptic&&e.nav_haptic?e.nav_haptic:{url:!1,tap_action:!0,hold_action:!0,double_tap_action:!0}}getEditorStyles(){return"\n      .module-settings {\n        padding-bottom: 24px;\n      }\n      /* Sliders outside a section sit on the editor's clipped edge; inset them so the\n         knob isn't cut in half at 0 (larrysansan, Oct 31). */\n      .module-settings > .field-container .uc-ha-slider {\n        margin-inline: 10px 0;\n      }\n      .settings-section {\n        background: var(--secondary-background-color);\n        border-radius: var(--uc-r-12, 12px);\n        padding: 20px;\n        margin-bottom: 24px;\n      }\n      .section-title {\n        font-size: 16px;\n        font-weight: 700;\n        color: var(--uc-primary-ink, var(--primary-color));\n        color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color));\n        margin-bottom: 8px;\n        text-transform: uppercase;\n        letter-spacing: 0.5px;\n      }\n      .section-description {\n        font-size: 13px;\n        color: var(--secondary-text-color);\n        margin-bottom: 20px;\n        line-height: 1.4;\n      }\n      .info-box {\n        display: flex;\n        align-items: center;\n        gap: 10px;\n        padding: 12px;\n        background: rgba(var(--rgb-info-color), 0.1);\n        border-radius: var(--uc-r-8, 8px);\n        border-left: 4px solid var(--info-color);\n        font-size: 13px;\n        color: var(--primary-text-color);\n      }\n      .info-box ha-icon {\n        color: var(--info-color);\n        --mdc-icon-size: 20px;\n      }\n      .add-entity-btn {\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        gap: 8px;\n        width: 100%;\n        padding: 12px;\n        border: 1px dashed var(--primary-color);\n        border-radius: var(--uc-r-10, 10px);\n        background: none;\n        color: var(--uc-primary-ink, var(--primary-color));\n        cursor: pointer;\n        font-size: 14px;\n        font-weight: 600;\n        transition: all 0.2s;\n      }\n      .add-entity-btn:hover {\n        background: rgba(var(--rgb-primary-color), 0.08);\n      }\n      .routes-list {\n        display: flex;\n        flex-direction: column;\n        gap: 8px;\n        margin-bottom: 16px;\n      }\n      .entity-row {\n        border: 1px solid var(--divider-color);\n        border-radius: var(--uc-r-10, 10px);\n        background: var(--uc-pane-bg, var(--card-background-color));\n        overflow: hidden;\n        transition: all 0.2s;\n      }\n      .entity-row:hover {\n        border-color: var(--primary-color);\n      }\n      .entity-row.expanded {\n        border-color: var(--primary-color);\n        box-shadow: 0 4px 12px rgba(var(--rgb-primary-color), 0.15);\n      }\n      .entity-row.dragging {\n        opacity: 0.5;\n        border: 2px dashed var(--primary-color);\n      }\n      .entity-row.drag-over {\n        border: 2px solid var(--primary-color);\n        background: rgba(var(--rgb-primary-color), 0.05);\n      }\n      .entity-row.stack-child-row {\n        background: rgba(var(--rgb-accent-color, var(--rgb-primary-color)), 0.03);\n      }\n      .entity-row.stack-child-row:hover {\n        border-color: var(--accent-color);\n      }\n      .stack-drop-zone.drag-over {\n        background: rgba(var(--rgb-accent-color, var(--rgb-primary-color)), 0.15) !important;\n        color: var(--accent-color) !important;\n        font-weight: 600;\n        border-top-color: var(--accent-color) !important;\n      }\n      .entity-row.special-item {\n        border-left: 3px solid var(--primary-color);\n      }\n      .special-badge {\n        font-size: 10px;\n        padding: 2px 8px;\n        background: rgba(var(--rgb-primary-color), 0.15);\n        color: var(--uc-primary-ink, var(--primary-color));\n        border-radius: var(--uc-r-10, 10px);\n        font-weight: 600;\n        text-transform: uppercase;\n        letter-spacing: 0.3px;\n      }\n      .entity-header {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        padding: 12px 14px;\n        cursor: pointer;\n        user-select: none;\n        gap: 8px;\n      }\n      .drag-handle {\n        cursor: grab;\n        padding: 4px;\n        display: flex;\n        align-items: center;\n        opacity: 0.5;\n        transition: opacity 0.2s;\n      }\n      .drag-handle:hover {\n        opacity: 1;\n      }\n      .drag-handle:active {\n        cursor: grabbing;\n      }\n      .entity-info {\n        display: flex;\n        align-items: center;\n        gap: 12px;\n        flex: 1;\n        min-width: 0;\n      }\n      .entity-icon {\n        --mdc-icon-size: 22px;\n        color: var(--uc-primary-ink, var(--primary-color));\n        flex-shrink: 0;\n      }\n      .entity-name {\n        font-weight: 600;\n        font-size: 14px;\n        color: var(--primary-text-color);\n      }\n      .entity-detail {\n        font-size: 12px;\n        color: var(--secondary-text-color);\n        margin-left: 8px;\n      }\n      .entity-actions {\n        display: flex;\n        align-items: center;\n        gap: 6px;\n        flex-shrink: 0;\n      }\n      .entity-action-btn {\n        border: none;\n        background: none;\n        padding: 6px;\n        cursor: pointer;\n        border-radius: var(--uc-r-6, 6px);\n        color: var(--secondary-text-color);\n        transition: all 0.2s;\n      }\n      .entity-action-btn:hover {\n        background: var(--secondary-background-color);\n        color: var(--primary-text-color);\n      }\n      .entity-action-btn.delete:hover {\n        color: var(--error-color);\n      }\n      .entity-action-btn.duplicate:hover {\n        color: var(--accent-color);\n      }\n      .expand-icon {\n        --mdc-icon-size: 20px;\n        color: var(--secondary-text-color);\n        transition: transform 0.2s;\n        cursor: pointer;\n        padding: 4px;\n        border-radius: 50%;\n      }\n      .expand-icon:hover {\n        color: var(--uc-primary-ink, var(--primary-color));\n      }\n      .entity-row.expanded .expand-icon {\n        transform: rotate(180deg);\n      }\n      .entity-expanded {\n        padding: 16px;\n        border-top: 1px solid var(--divider-color);\n        background: var(--secondary-background-color);\n      }\n      .entity-field-group {\n        margin-bottom: 20px;\n      }\n      .entity-field-group:last-child {\n        margin-bottom: 0;\n      }\n      .field-group-title {\n        font-size: 14px;\n        font-weight: 600;\n        color: var(--primary-text-color);\n        margin-bottom: 12px;\n        padding-bottom: 8px;\n        border-bottom: 1px solid var(--divider-color);\n      }\n      .entity-fields-grid {\n        display: grid;\n        gap: 12px;\n        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n      }\n      .field-container {\n        margin-bottom: 12px;\n      }\n      /* Perform Action: hide HA action type dropdown and show only action fields */\n      .nav-action-perform-action ha-selector-ui-action ha-select,\n      .nav-action-perform-action ha-form .label,\n      .nav-action-perform-action ha-form label,\n      .nav-action-perform-action ha-form .mdc-floating-label,\n      .nav-action-perform-action ha-selector-ui-action::part(select),\n      .nav-action-perform-action ha-selector-ui-action::part(action) {\n        display: none;\n      }\n      .nav-action-perform-action ha-selector-ui-action {\n        margin-top: 0;\n      }\n      .field-title {\n        font-size: 13px;\n        font-weight: 600;\n        color: var(--primary-text-color);\n        margin-bottom: 6px;\n      }\n      .field-description {\n        font-size: 12px;\n        color: var(--secondary-text-color);\n        line-height: 1.4;\n        margin-bottom: 8px;\n      }\n      .compact-item-row {\n        display: flex;\n        align-items: center;\n        gap: 8px;\n        padding: 8px;\n        border: 1px solid var(--divider-color);\n        border-radius: var(--uc-r-8, 8px);\n        margin-bottom: 8px;\n        background: var(--uc-pane-bg, var(--card-background-color));\n      }\n      .color-field {\n        margin-bottom: 16px;\n      }\n    "}}},6003(e,i,t){t.d(i,{k:()=>n});var a=t(2618),o=t(935);function n(e,i,t,n){var l,r,s;const d=t=>{const a=e.includes(t)?e.filter(e=>e!==t):[...e,t];i(a.length>0?a:void 0)};return a.qy`
    <div
      class="settings-section"
      style="background: var(--secondary-background-color); border-radius: 8px; padding: 16px; margin-bottom: 16px; border-left: 3px solid var(--primary-color);"
    >
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <ha-icon icon="mdi:responsive" style="color: var(--primary-color);"></ha-icon>
        <span style="font-size: 16px; font-weight: 700; color: var(--primary-text-color);">
          ${null!==(l=null==n?void 0:n.title)&&void 0!==l?l:(0,o.kg)("editor.logic.hide_on_devices",t,"Hide on Devices")}
        </span>
      </div>
      <div style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px;">
        ${null!==(r=null==n?void 0:n.desc)&&void 0!==r?r:(0,o.kg)("editor.logic.hide_on_devices_desc",t,"Hide this element on specific screen sizes. Use this to create different layouts for different devices.")}
      </div>
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
        <label
          style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--card-background-color); border-radius: 6px; cursor: pointer; border: 1px solid ${e.includes("desktop")?"var(--primary-color)":"var(--divider-color)"}; transition: all 0.2s ease;"
        >
          <ha-checkbox
            .checked=${e.includes("desktop")}
            @change=${()=>d("desktop")}
          ></ha-checkbox>
          <ha-icon
            icon="mdi:monitor"
            style="color: ${e.includes("desktop")?"var(--primary-color)":"var(--secondary-text-color)"}; --mdc-icon-size: 20px;"
          ></ha-icon>
          <div style="flex: 1;">
            <div style="font-weight: 500; font-size: 13px;">Desktop</div>
            <div style="font-size: 11px; color: var(--secondary-text-color);">≥1381px</div>
          </div>
        </label>
        <label
          style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--card-background-color); border-radius: 6px; cursor: pointer; border: 1px solid ${e.includes("laptop")?"var(--primary-color)":"var(--divider-color)"}; transition: all 0.2s ease;"
        >
          <ha-checkbox
            .checked=${e.includes("laptop")}
            @change=${()=>d("laptop")}
          ></ha-checkbox>
          <ha-icon
            icon="mdi:laptop"
            style="color: ${e.includes("laptop")?"var(--primary-color)":"var(--secondary-text-color)"}; --mdc-icon-size: 20px;"
          ></ha-icon>
          <div style="flex: 1;">
            <div style="font-weight: 500; font-size: 13px;">Laptop</div>
            <div style="font-size: 11px; color: var(--secondary-text-color);">1025-1380px</div>
          </div>
        </label>
        <label
          style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--card-background-color); border-radius: 6px; cursor: pointer; border: 1px solid ${e.includes("tablet")?"var(--primary-color)":"var(--divider-color)"}; transition: all 0.2s ease;"
        >
          <ha-checkbox
            .checked=${e.includes("tablet")}
            @change=${()=>d("tablet")}
          ></ha-checkbox>
          <ha-icon
            icon="mdi:tablet"
            style="color: ${e.includes("tablet")?"var(--primary-color)":"var(--secondary-text-color)"}; --mdc-icon-size: 20px;"
          ></ha-icon>
          <div style="flex: 1;">
            <div style="font-weight: 500; font-size: 13px;">Tablet</div>
            <div style="font-size: 11px; color: var(--secondary-text-color);">601-1024px</div>
          </div>
        </label>
        <label
          style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--card-background-color); border-radius: 6px; cursor: pointer; border: 1px solid ${e.includes("mobile")?"var(--primary-color)":"var(--divider-color)"}; transition: all 0.2s ease;"
        >
          <ha-checkbox
            .checked=${e.includes("mobile")}
            @change=${()=>d("mobile")}
          ></ha-checkbox>
          <ha-icon
            icon="mdi:cellphone"
            style="color: ${e.includes("mobile")?"var(--primary-color)":"var(--secondary-text-color)"}; --mdc-icon-size: 20px;"
          ></ha-icon>
          <div style="flex: 1;">
            <div style="font-weight: 500; font-size: 13px;">Mobile</div>
            <div style="font-size: 11px; color: var(--secondary-text-color);">≤600px</div>
          </div>
        </label>
      </div>
      ${e.length>0?a.qy`
              <div
                style="margin-top: 12px; padding: 8px 12px; background: rgba(var(--rgb-primary-color), 0.1); border-radius: 4px; font-size: 12px; color: var(--primary-color);"
              >
                <ha-icon
                  icon="mdi:information-outline"
                  style="--mdc-icon-size: 14px; vertical-align: middle; margin-right: 4px;"
                ></ha-icon>
                ${null!==(s=null==n?void 0:n.summary)&&void 0!==s?s:"This element will be hidden on:"}
                ${e.map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(", ")}
              </div>
            `:""}
    </div>
  `}},9179(e,i,t){t.d(i,{h:()=>s});var a=t(2618),o=t(935);const n=new class{constructor(){this._users=null,this._loading=!1,this._lastHassRef=null,this._listeners=new Set,this._fallbackOnly=!1}subscribe(e){return this._listeners.add(e),()=>this._listeners.delete(e)}_notify(){this._listeners.forEach(e=>{try{e()}catch(e){}}),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("uc-ha-users-loaded",{bubbles:!0,composed:!0}))}_fromHassUser(e){const i=null==e?void 0:e.user;return(null==i?void 0:i.id)?[{id:String(i.id),name:String(i.name||i.id),is_active:!0,is_owner:!!i.is_owner}]:[]}getUsers(e){var i,t,a;if(!e)return[];if(this._lastHassRef!==e&&this._users&&(null===(t=null===(i=this._lastHassRef)||void 0===i?void 0:i.user)||void 0===t?void 0:t.id)!==(null===(a=null==e?void 0:e.user)||void 0===a?void 0:a.id)&&(this._users=null,this._fallbackOnly=!1),this._lastHassRef=e,this._users)return this._users;const o=this._fromHassUser(e);return this._loading||this._fetch(e,o),o}isFallbackOnly(){return this._fallbackOnly}async _fetch(e,i){this._loading=!0;try{const t=e.callWS;if("function"!=typeof t)return this._users=i,this._fallbackOnly=!0,void this._notify();const a=await t({type:"config/auth/list"}),o=(Array.isArray(a)?a:Array.isArray(null==a?void 0:a.users)?a.users:[]).map(e=>{var i;return{id:String(null!==(i=e.id)&&void 0!==i?i:""),name:String(e.name||e.username||e.id||""),is_active:!1!==e.is_active,is_owner:!!e.is_owner}}).filter(e=>!!e.id&&!1!==e.is_active);o.length>0?(this._users=o,this._fallbackOnly=!1):(this._users=i,this._fallbackOnly=!0),this._notify()}catch(e){this._users=i,this._fallbackOnly=!0,this._notify()}finally{this._loading=!1}}clearCache(){this._users=null,this._loading=!1,this._lastHassRef=null,this._fallbackOnly=!1}};var l=t(230);function r(e,i){if("everyone"!==e&&0!==i.length)return{mode:"hide"===e?"hide":"show",users:[...i]}}function s(e,i,t,s){var d,c,p,v,g,u;const h=(null===(d=null==i?void 0:i.locale)||void 0===d?void 0:d.language)||"en",b=function(e){return(null==e?void 0:e.users)&&0!==e.users.length?"hide"===e.mode?"hide":"show":"everyone"}(e),_=new Set((null==e?void 0:e.users)||[]),m=n.getUsers(i),y=n.isFallbackOnly(),f=null===(c=null==i?void 0:i.user)||void 0===c?void 0:c.id;i&&l.S.setHass(i);const x="everyone"!==b&&!!i&&!l.S.evaluateUserVisibility(e||void 0),k=e=>{const i=e.trim();if(!i)return;const a=new Set(_);a.add(i),t(r("everyone"===b?"show":b,[...a]))};return a.qy`
    <div
      class="settings-section uc-user-visibility-section"
      style="background: var(--secondary-background-color); border-radius: 8px; padding: 16px; margin-bottom: 16px; border-left: 3px solid var(--primary-color);"
    >
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
        <ha-icon icon="mdi:account-eye" style="color: var(--primary-color);"></ha-icon>
        <span style="font-size: 16px; font-weight: 700; color: var(--primary-text-color);">
          ${null!==(p=null==s?void 0:s.title)&&void 0!==p?p:(0,o.kg)("editor.logic.user_visibility.title",h,"Visible to Users")}
        </span>
      </div>
      <div style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px;">
        ${null!==(v=null==s?void 0:s.desc)&&void 0!==v?v:(0,o.kg)("editor.logic.user_visibility.desc",h,"Show or hide this element for specific Home Assistant users. Same idea as Lovelace card Visibility → User.")}
      </div>

      <div class="field-container uc-ultra-field-wrap" style="margin-bottom: 12px;">
        <ultra-segmented
          .label=${null!==(g=null==s?void 0:s.mode)&&void 0!==g?g:(0,o.kg)("editor.logic.user_visibility.mode",h,"Who can see this")}
          .description=${""}
          .value=${b}
          .options=${[{value:"everyone",label:(0,o.kg)("editor.logic.user_visibility.everyone",h,"Everyone"),icon:"mdi:account-group"},{value:"show",label:(0,o.kg)("editor.logic.user_visibility.show_only",h,"Show only for"),icon:"mdi:account-check"},{value:"hide",label:(0,o.kg)("editor.logic.user_visibility.hide_for",h,"Hide for"),icon:"mdi:account-off"}]}
          .columns=${3}
          @value-changed=${i=>{var a;(i=>{var a;if("everyone"===i)return void t(void 0);const o=(null===(a=null==e?void 0:e.users)||void 0===a?void 0:a.length)?[...e.users]:f?[f]:[];t(r(i,o))})((null===(a=i.detail)||void 0===a?void 0:a.value)||"everyone")}}
        ></ultra-segmented>
      </div>

      ${"everyone"!==b?a.qy`
            <div style="display: flex; flex-direction: column; gap: 8px;">
              ${0===m.length?a.qy`
                    <div
                      style="font-size: 13px; color: var(--secondary-text-color); font-style: italic;"
                    >
                      ${(0,o.kg)("editor.logic.user_visibility.no_users",h,"No users available yet. Enter a user ID below.")}
                    </div>
                  `:m.map(e=>a.qy`
                      <label
                        style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; background: var(--card-background-color); border-radius: 6px; cursor: pointer; border: 1px solid ${_.has(e.id)?"var(--primary-color)":"var(--divider-color)"};"
                      >
                        <ha-checkbox
                          .checked=${_.has(e.id)}
                          @change=${()=>(e=>{const i=new Set(_);i.has(e)?i.delete(e):i.add(e),t(r("everyone"===b?"show":b,[...i]))})(e.id)}
                        ></ha-checkbox>
                        <ha-icon
                          icon="mdi:account"
                          style="color: ${_.has(e.id)?"var(--primary-color)":"var(--secondary-text-color)"}; --mdc-icon-size: 20px;"
                        ></ha-icon>
                        <div style="flex: 1; min-width: 0;">
                          <div style="font-weight: 500; font-size: 13px;">
                            ${e.name}
                            ${e.id===f?a.qy`<span
                                  style="margin-left: 6px; font-size: 11px; color: var(--primary-color); font-weight: 600;"
                                  >${(0,o.kg)("editor.logic.user_visibility.you",h,"(you)")}</span
                                >`:a.s6}
                          </div>
                          <div
                            style="font-size: 11px; color: var(--secondary-text-color); overflow: hidden; text-overflow: ellipsis;"
                          >
                            ${e.id}
                          </div>
                        </div>
                      </label>
                    `)}

              ${y?a.qy`
                    <div style="margin-top: 4px;" class="uc-user-vis-manual-wrap">
                      <div
                        style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 6px;"
                      >
                        ${(0,o.kg)("editor.logic.user_visibility.manual_id_desc",h,"Could not load the full user list (admin permission may be required). Add other users by ID:")}
                      </div>
                      <div style="display: flex; gap: 8px;">
                        <uc-textfield
                          class="uc-user-vis-manual-input"
                          style="flex: 1;"
                          .label=${(0,o.kg)("editor.logic.user_visibility.manual_id",h,"User ID")}
                          .placeholder=${"581fca7f…"}
                          @keydown=${e=>{if("Enter"===e.key){const i=e.target;k(i.value||""),i.value=""}}}
                        ></uc-textfield>
                        <button
                          type="button"
                          style="padding: 0 14px; border: 1px solid var(--primary-color); background: none; color: var(--primary-color); border-radius: 6px; cursor: pointer;"
                          @click=${e=>{const i=e.currentTarget.closest(".uc-user-vis-manual-wrap"),t=null==i?void 0:i.querySelector(".uc-user-vis-manual-input");k((null==t?void 0:t.value)||""),t&&(t.value="")}}
                        >
                          ${(0,o.kg)("editor.logic.user_visibility.add",h,"Add")}
                        </button>
                      </div>
                    </div>
                  `:a.s6}

              ${x?a.qy`
                    <div
                      style="margin-top: 8px; padding: 8px 12px; background: rgba(var(--rgb-warning-color, 255, 152, 0), 0.15); border-radius: 4px; font-size: 12px; color: var(--warning-color, #ff9800);"
                    >
                      <ha-icon
                        icon="mdi:alert-outline"
                        style="--mdc-icon-size: 14px; vertical-align: middle; margin-right: 4px;"
                      ></ha-icon>
                      ${null!==(u=null==s?void 0:s.selfWarning)&&void 0!==u?u:(0,o.kg)("editor.logic.user_visibility.self_hidden_warning",h,"You will not see this on the live dashboard while signed in as this user. Card Settings still keep the editor preview visible so you can keep editing.")}
                    </div>
                  `:a.s6}
            </div>
          `:a.s6}
    </div>
  `}t(3909),t(3072)}};