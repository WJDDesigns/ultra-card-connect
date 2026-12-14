export const __webpack_esm_ids__=[7303];export const __webpack_esm_modules__={8716(t,e,i){var o=i(2618),r=i(4791);class n extends o.WF{constructor(){super(...arguments),this.size="medium"}render(){return o.qy`<span role="progressbar" aria-label="Loading"></span>`}}n.styles=o.AH`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --uc-spinner-size: 36px;
    }
    :host([size='tiny']) {
      --uc-spinner-size: 16px;
    }
    :host([size='small']) {
      --uc-spinner-size: 24px;
    }
    :host([size='large']) {
      --uc-spinner-size: 48px;
    }
    span {
      display: block;
      box-sizing: border-box;
      width: var(--uc-spinner-size);
      height: var(--uc-spinner-size);
      border-radius: 50%;
      border: calc(var(--uc-spinner-size) / 8) solid
        var(--uc-spinner-track-color, rgba(127, 127, 127, 0.25));
      border-top-color: var(--uc-spinner-color, var(--primary-color, #03a9f4));
      animation: uc-spin 0.9s linear infinite;
    }
    @keyframes uc-spin {
      to {
        transform: rotate(360deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      span {
        animation-duration: 2.5s;
      }
    }
  `,function(t,e,i,o){var r,n=arguments.length,a=n<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)a=Reflect.decorate(t,e,i,o);else for(var s=t.length-1;s>=0;s--)(r=t[s])&&(a=(n<3?r(a):n>3?r(e,i,a):r(e,i))||a);n>3&&a&&Object.defineProperty(e,i,a)}([(0,r.MZ)({reflect:!0})],n.prototype,"size",void 0),customElements.get("uc-spinner")||customElements.define("uc-spinner",n)},8297(t,e,i){i.d(e,{UltraUpdateMonitorModule:()=>l});var o=i(2618),r=i(585),n=i(3307),a=i(935),s=i(5147),d=/*#__PURE__*/i(6673);i(3534),i(8716);class l extends n.m{constructor(){super(...arguments),this._readingsMemo=new d.p,this.metadata={type:"update_monitor",title:"Update Monitor",description:"Auto-discover update entities and surface pending updates with install actions",author:"WJD Designs",version:"1.0.0",icon:"mdi:update",category:"data",tags:["update","monitor","version","firmware","devices","maintenance","auto"]}}createDefault(t){return{id:t||this.generateId("update_monitor"),type:"update_monitor",title:"Updates",show_title:!0,show_up_to_date:!1,show_version_info:!0,show_install_button:!0,show_entity_picture:!0,max_items:25,sort_direction:"updates_first",exclude_patterns:[],hidden_entities:[],update_color:"",ok_color:"",text_color:"",secondary_text_color:"",card_background_color:"",tap_action:{action:"more-info"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}renderActionsTab(t,e,i,o){return s.A.render(t,e,t=>o(t))}renderGeneralTab(t,e,i,r){var n,s;const d=t,l=(null===(n=null==e?void 0:e.locale)||void 0===n?void 0:n.language)||"en";return o.qy`
      ${this.injectUcFormStyles()}
      <div class="module-general-settings">
        ${this.renderSettingsSection((0,a.kg)("editor.update_monitor.section_display",l,"Display"),(0,a.kg)("editor.update_monitor.section_display_desc",l,"What the module shows."),[{title:(0,a.kg)("editor.update_monitor.title",l,"Title"),description:(0,a.kg)("editor.update_monitor.title_desc",l,"Header above the list."),hass:e,data:{title:d.title||"Updates"},schema:[this.textField("title")],onChange:t=>{r({title:t.detail.value.title}),this.triggerPreviewUpdate()}},{title:(0,a.kg)("editor.update_monitor.show_title",l,"Show title"),description:(0,a.kg)("editor.update_monitor.show_title_desc",l,"Display the header."),hass:e,data:{show_title:!1!==d.show_title},schema:[this.booleanField("show_title")],onChange:t=>{r({show_title:t.detail.value.show_title}),this.triggerPreviewUpdate()}},{title:(0,a.kg)("editor.update_monitor.show_up_to_date",l,"Show up-to-date entities"),description:(0,a.kg)("editor.update_monitor.show_up_to_date_desc",l,"Also list entities without a pending update."),hass:e,data:{show_up_to_date:!!d.show_up_to_date},schema:[this.booleanField("show_up_to_date")],onChange:t=>{r({show_up_to_date:t.detail.value.show_up_to_date}),this.triggerPreviewUpdate()}},{title:(0,a.kg)("editor.update_monitor.hide_when_empty",l,"Hide when up to date"),description:(0,a.kg)("editor.update_monitor.hide_when_empty_desc",l,"On the dashboard, hide this module when no updates are pending. A column, row or card left empty hides too."),hass:e,data:{hide_when_empty:!0===d.hide_when_empty},schema:[this.booleanField("hide_when_empty")],onChange:t=>{r({hide_when_empty:t.detail.value.hide_when_empty}),this.triggerPreviewUpdate()}},{title:(0,a.kg)("editor.update_monitor.show_version",l,"Show version info"),description:(0,a.kg)("editor.update_monitor.show_version_desc",l,"Installed and latest version under each name."),hass:e,data:{show_version_info:!1!==d.show_version_info},schema:[this.booleanField("show_version_info")],onChange:t=>{r({show_version_info:t.detail.value.show_version_info}),this.triggerPreviewUpdate()}},{title:(0,a.kg)("editor.update_monitor.show_install",l,"Show install button"),description:(0,a.kg)("editor.update_monitor.show_install_desc",l,"One-tap install when the integration supports it."),hass:e,data:{show_install_button:!1!==d.show_install_button},schema:[this.booleanField("show_install_button")],onChange:t=>{r({show_install_button:t.detail.value.show_install_button}),this.triggerPreviewUpdate()}},{title:(0,a.kg)("editor.update_monitor.show_picture",l,"Show entity picture"),description:(0,a.kg)("editor.update_monitor.show_picture_desc",l,"Use the integration logo when available."),hass:e,data:{show_entity_picture:!1!==d.show_entity_picture},schema:[this.booleanField("show_entity_picture")],onChange:t=>{r({show_entity_picture:t.detail.value.show_entity_picture}),this.triggerPreviewUpdate()}}])}
        ${this.renderSliderField((0,a.kg)("editor.update_monitor.max_items",l,"Max items"),(0,a.kg)("editor.update_monitor.max_items_desc",l,"Maximum entities to show."),null!==(s=d.max_items)&&void 0!==s?s:25,25,1,100,1,t=>{r({max_items:t}),this.triggerPreviewUpdate()},"")}
        ${this.renderFieldSection((0,a.kg)("editor.update_monitor.sort",l,"Sort"),(0,a.kg)("editor.update_monitor.sort_desc",l,"Order of entities."),e,{sort_direction:d.sort_direction||"updates_first"},[this.selectField("sort_direction",[{value:"updates_first",label:(0,a.kg)("editor.update_monitor.sort_updates",l,"Updates first")},{value:"name",label:(0,a.kg)("editor.update_monitor.sort_name",l,"Name A–Z")},{value:"unchanged",label:(0,a.kg)("editor.update_monitor.sort_raw",l,"Unchanged")}])],t=>{r({sort_direction:t.detail.value.sort_direction}),this.triggerPreviewUpdate()})}
        ${this.renderChipListField((0,a.kg)("editor.update_monitor.exclude_patterns",l,"Exclude patterns"),(0,a.kg)("editor.update_monitor.exclude_patterns_desc",l,"Entity ids containing these substrings are ignored."),e,d.exclude_patterns||[],t=>{r({exclude_patterns:t}),this.triggerPreviewUpdate()},{mode:"free-text",variant:"exclude",placeholder:(0,a.kg)("editor.update_monitor.pattern_ph",l,"e.g. beta, test")})}
        ${this.renderChipListField((0,a.kg)("editor.update_monitor.hidden_entities",l,"Hidden entities"),(0,a.kg)("editor.update_monitor.hidden_entities_desc",l,"Specific update entities to hide from the list."),e,d.hidden_entities||[],t=>{r({hidden_entities:t}),this.triggerPreviewUpdate()},{mode:"entity",entityDomains:["update"],placeholder:(0,a.kg)("editor.update_monitor.hidden_ph",l,"Pick an update entity")})}

        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 32px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 16px; letter-spacing: 0.5px;"
          >
            ${(0,a.kg)("editor.update_monitor.section_colors",l,"Colors")}
          </div>
          ${[["update_color","editor.update_monitor.color_update","Update available","var(--warning-color)"],["ok_color","editor.update_monitor.color_ok","Up to date","var(--success-color)"],["text_color","editor.update_monitor.color_text","Text","var(--primary-text-color)"],["secondary_text_color","editor.update_monitor.color_secondary","Secondary text","var(--secondary-text-color)"],["card_background_color","editor.update_monitor.color_card_bg","Card background","var(--card-background-color)"]].map(([t,i,o,n])=>this.renderColorField((0,a.kg)(i,l,o),"",e,d[t]||"",n,e=>{r({[t]:e}),this.triggerPreviewUpdate()}))}
        </div>
      </div>
    `}renderPreview(t,e,i,n){var s;const d=t,l=(null===(s=null==e?void 0:e.locale)||void 0===s?void 0:s.language)||"en",c=this.buildStyleString(this.buildDesignStyles(t,e)),u=this.getHoverEffectClass(t);if(!(null==e?void 0:e.states))return this.renderGradientErrorState((0,a.kg)("editor.update_monitor.err_ha",l,"Waiting for Home Assistant"),(0,a.kg)("editor.update_monitor.err_ha_desc",l,"Connecting to entity states…"),"mdi:loading");const p=this._collectReadings(d,e),_=p.filter(t=>t.hasUpdate).length;if(0===p.length)return this.renderGradientErrorState((0,a.kg)("editor.update_monitor.err_empty",l,"No update entities found"),(0,a.kg)("editor.update_monitor.err_empty_desc",l,'Enable "Show up-to-date entities" or adjust exclude filters in the General tab.'),"mdi:update");const h=d.update_color||"var(--warning-color)",g=d.ok_color||"var(--success-color)",m=d.text_color||"var(--primary-text-color)",v=d.secondary_text_color||"var(--secondary-text-color)",f=d.card_background_color||"var(--uc-pane-bg, var(--card-background-color))";return o.qy`
      <div class="um-root ${u}" style="${c}">
        ${this.wrapWithAnimation(o.qy`
            ${!1!==d.show_title?o.qy`
                  <div
                    style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;"
                  >
                    <span style="color:${m};font-weight:700;">
                      ${d.title||(0,a.kg)("editor.update_monitor.default_title",l,"Updates")}
                    </span>
                    <span
                      style="font-size:12px;font-weight:700;padding:2px 10px;border-radius:var(--uc-r-10, 10px);background:${(0,r.uq)(_>0?h:g,14)};color:${(0,r.Pw)(_>0?h:g)};"
                    >
                      ${_>0?`${_} ${(0,a.kg)("editor.update_monitor.pending",l,"pending")}`:(0,a.kg)("editor.update_monitor.all_ok",l,"All up to date")}
                    </span>
                  </div>
                `:o.s6}
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${p.map(t=>this._renderRow(d,t,e,i,{cUpd:h,cOk:g,text:m,secondary:v,cardBg:f,lang:l}))}
            </div>
          `,t,e)}
      </div>
    `}_renderRow(t,e,i,r,n){var s;const d=e.hasUpdate?n.cUpd:n.cOk,l=this.createGestureHandlers(`${t.id}-${e.entityId}`,{tap_action:(null===(s=t.tap_action)||void 0===s?void 0:s.action)?Object.assign(Object.assign({},t.tap_action),{entity:e.entityId}):{action:"more-info",entity:e.entityId},hold_action:t.hold_action,double_tap_action:t.double_tap_action,entity:e.entityId,module:t},i,r,[".um-install-btn"]),c=e.hasUpdate?`${e.installedVersion||"?"} → ${e.latestVersion||"?"}`:e.installedVersion||e.latestVersion||"";return o.qy`
      <div
        data-uc-role="pane"
        style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:var(--uc-r-10, 10px);background:${n.cardBg};border: var(--uc-pane-border, 1px solid var(--divider-color)); box-shadow: var(--uc-pane-shadow, none);"
        @pointerdown=${l.onPointerDown}
        @pointermove=${l.onPointerMove}
        @pointerup=${l.onPointerUp}
        @pointerleave=${l.onPointerLeave}
        @pointercancel=${l.onPointerCancel}
      >
        ${!1!==t.show_entity_picture&&e.picture?o.qy`<img
              src="${e.picture}"
              style="width:28px;height:28px;border-radius:var(--uc-r-6, 6px);object-fit:contain;flex-shrink:0;"
            />`:o.qy`<ha-icon
              icon=${e.hasUpdate?"mdi:package-up":"mdi:check-circle-outline"}
              style="color:${d};--mdc-icon-size:26px;flex-shrink:0;"
            ></ha-icon>`}
        <div style="flex:1;min-width:0;">
          <div
            style="color:${n.text};font-weight:600;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"
          >
            ${e.name}
          </div>
          ${!1!==t.show_version_info&&c?o.qy`<div style="color:${n.secondary};font-size:12px;margin-top:2px;">
                ${c}
              </div>`:o.s6}
        </div>
        ${e.inProgress?o.qy`<uc-spinner size="small"></uc-spinner>`:e.hasUpdate&&!1!==t.show_install_button&&e.canInstall?o.qy`
                <button
                  class="um-install-btn"
                  style="flex-shrink:0;padding:6px 12px;border:none;border-radius:var(--uc-r-8, 8px);background:color-mix(in srgb, ${d} 72%, #000);color:#fff;text-shadow:0 1px 1px rgba(0,0,0,0.3);font-weight:600;font-size:12px;cursor:pointer;"
                  @click=${t=>{t.stopPropagation(),i.callService("update","install",{entity_id:e.entityId})}}
                >
                  ${(0,a.kg)("editor.update_monitor.install",n.lang,"Install")}
                </button>
              `:o.s6}
      </div>
    `}isEmpty(t,e){return!!(null==e?void 0:e.states)&&!this._collectReadings(t,e).some(t=>t.hasUpdate)}_collectReadings(t,e){return this._readingsMemo.read(t.id,[e.states],(0,d.W)(t),()=>this._computeReadings(t,e))}_computeReadings(t,e){var i;const o=new Set((t.hidden_entities||[]).map(t=>t.trim()).filter(Boolean)),r=(t.exclude_patterns||[]).map(t=>t.toLowerCase()),n=[];for(const[i,a]of Object.entries(e.states)){if(!i.startsWith("update."))continue;if(o.has(i))continue;if(r.some(t=>i.toLowerCase().includes(t)))continue;if("unavailable"===a.state||"unknown"===a.state)continue;const e="on"===a.state;if(!e&&!t.show_up_to_date)continue;const s=a.attributes||{};n.push({entityId:i,name:s.friendly_name||i,picture:s.entity_picture,hasUpdate:e,inProgress:!0===s.in_progress||"number"==typeof s.in_progress,installedVersion:s.installed_version,latestVersion:s.latest_version,canInstall:!(1&~s.supported_features)})}const a=t.sort_direction||"updates_first";return"updates_first"===a?n.sort((t,e)=>Number(e.hasUpdate)-Number(t.hasUpdate)||t.name.localeCompare(e.name)):"name"===a&&n.sort((t,e)=>t.name.localeCompare(e.name,void 0,{sensitivity:"base"})),n.slice(0,null!==(i=t.max_items)&&void 0!==i?i:25)}validate(t){const e=[];return t.id||e.push("Module ID is required"),t.type||e.push("Module type is required"),{valid:0===e.length,errors:e}}getStyles(){return`\n      .um-root { box-sizing: border-box; }\n      ${n.m.getSliderStyles()}\n    `}}},585(t,e,i){i.d(e,{KW:()=>m,MM:()=>r,Pw:()=>_,Rs:()=>u,Sw:()=>y,UF:()=>a,Z_:()=>l,c1:()=>d,c5:()=>s,e3:()=>f,ei:()=>v,gK:()=>b,nj:()=>h,pU:()=>n,s1:()=>w,tf:()=>g,uF:()=>c,uq:()=>p});var o=i(935);function r(t){return(null==t?void 0:t.entities)||{}}function n(t,e){var i;return(null===(i=r(t)[e])||void 0===i?void 0:i.platform)||""}function a(t,e){var i;if(!t||!e)return[];const o=r(t),n=null===(i=o[e])||void 0===i?void 0:i.device_id;return n?Object.keys(o).filter(i=>{var r,a;return i!==e&&(null===(r=o[i])||void 0===r?void 0:r.device_id)===n&&!!(null===(a=t.states)||void 0===a?void 0:a[i])}):[]}function s(t,e,i,o,n=[]){if(!t)return;const s=a(t,e).filter(t=>i.includes(t.split(".")[0]||"")),d=r(t);for(const t of o){const e=s.find(e=>{var i;const o=(null===(i=d[e])||void 0===i?void 0:i.translation_key)||"";return e.toLowerCase().includes(t)||o.toLowerCase().includes(t)});if(e)return e}if(n.length){const e=s.find(e=>{var i,o;return n.includes(String((null===(o=null===(i=t.states[e])||void 0===i?void 0:i.attributes)||void 0===o?void 0:o.device_class)||""))});if(e)return e}}function d(t,e){var i;if(!t||!e)return null;const o=null===(i=t.states)||void 0===i?void 0:i[e];return o&&"unavailable"!==o.state&&"unknown"!==o.state?o.state:null}function l(t,e){const i=d(t,e);if(null===i)return null;const o=Number(String(i).replace(",","."));return Number.isFinite(o)?o:null}function c(t,e){var i,o,r;return t&&e?String((null===(r=null===(o=null===(i=t.states)||void 0===i?void 0:i[e])||void 0===o?void 0:o.attributes)||void 0===r?void 0:r.unit_of_measurement)||""):""}function u(t,e){var i,o,r;const n=null===(r=null===(o=null===(i=null==t?void 0:t.states)||void 0===i?void 0:i[e])||void 0===o?void 0:o.attributes)||void 0===r?void 0:r.friendly_name;return"string"==typeof n&&n.trim()?n.trim():(e.split(".").pop()||e).replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase())}function p(t,e=14){return t?/^#[0-9a-f]{6}$/i.test(t)?`${t}${Math.round(e/100*255).toString(16).padStart(2,"0")}`:`color-mix(in srgb, ${t} ${e}%, transparent)`:"transparent"}function _(t){return t?`color-mix(in srgb, ${t} calc(100% - var(--uc-ink-shade, 0%)), #000)`:t}function h(t,e){var i,o;if(null===t)return"var(--secondary-text-color)";const r=null!==(i=e.battery_threshold_low)&&void 0!==i?i:20,n=null!==(o=e.battery_threshold_medium)&&void 0!==o?o:50;return t<=r?e.battery_color_low||"#F44336":t<=n?e.battery_color_medium||"#FF9800":e.battery_color_high||"#4CAF50"}function g(t,e=!1){if(null===t)return"mdi:battery-unknown";const i=Math.max(10,Math.min(100,10*Math.round(t/10)));return e?i>=100?"mdi:battery-charging-100":`mdi:battery-charging-${i}`:i>=100?"mdi:battery":`mdi:battery-${i}`}function m(t,e,i=Date.now()){const r=Math.max(0,i-t),n=Math.floor(r/6e4);if(n<1)return(0,o.kg)("editor.uc_kit.just_now",e,"just now");if(n<60)return(0,o.kg)("editor.uc_kit.min_ago",e,"{n} min ago").replace("{n}",String(n));const a=Math.floor(n/60);if(a<24)return(0,o.kg)("editor.uc_kit.hours_ago",e,"{n} h ago").replace("{n}",String(a));const s=Math.floor(a/24);return(0,o.kg)("editor.uc_kit.days_ago",e,"{n} days ago").replace("{n}",String(s))}function v(t,e){var i,o;const r=String((null===(i=null==e?void 0:e.locale)||void 0===i?void 0:i.time_format)||"language"),n=(null===(o=null==e?void 0:e.locale)||void 0===o?void 0:o.language)||"en",a={hour:"numeric",minute:"2-digit"};"12"===r&&(a.hour12=!0),"24"===r&&(a.hour12=!1);try{return t.toLocaleTimeString(n,a)}catch(e){return t.toLocaleTimeString(void 0,a)}}function f(t){return`${t}_${Math.random().toString(36).slice(2,9)}`}function y(t,e){if(!e)return;const i=new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0});(t||window).dispatchEvent(i)}function w(t){return{accent:t.active_color||"var(--primary-color)",text:t.text_color||"var(--primary-text-color)",secondary:t.secondary_text_color||"var(--secondary-text-color)",bg:t.card_background_color||"var(--uc-pane-bg, var(--card-background-color))"}}function b(t,e="light"){const i=new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0});(t||window).dispatchEvent(i)}},6673(t,e,i){i.d(e,{W:()=>r,p:()=>o});class o{constructor(t=32){this._cache=new Map,this._limit=t}read(t,e,i,o){const r=this._cache.get(t);if(r&&r.key===i&&function(t,e){if(t.length!==e.length)return!1;for(let i=0;i<t.length;i++)if(t[i]!==e[i])return!1;return!0}(r.deps,e))return r.value;const n=o();if(this._cache.set(t,{deps:e,key:i,value:n}),this._cache.size>this._limit){const t=this._cache.keys().next().value;void 0!==t&&this._cache.delete(t)}return n}forget(t){this._cache.delete(t)}clear(){this._cache.clear()}}function r(...t){try{return JSON.stringify(t)}catch(t){return`__unserializable__${Math.random()}`}}}};