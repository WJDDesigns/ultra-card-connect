export const __webpack_esm_ids__=[8278];export const __webpack_esm_modules__={8348(t,e,o){o.d(e,{UltraLawnMowerModule:()=>w});var r=o(2618),i=o(935),n=o(3488),a=o(7977);const s=240,c=112,l="#1e262a",d=(t,e,o)=>Math.min(o,Math.max(e,t));function u(t,e,o,i,n,a){const s=.52*o;return r.JW`
    <g transform="translate(${t} ${e})">
      <circle r="${o}" fill="${"#141a1d"}" />
      <circle r="${o-1.1}" fill="none" stroke="#2c373c" stroke-width="2.2" stroke-dasharray="1.9 1.7" />
      <g class="uc-mow-wheel">
        <circle r="${s}" fill="url(#${n})" />
        ${Array.from({length:i},(t,e)=>{const n=2*e*Math.PI/i;return r.JW`<line x1="${Math.cos(n)*s*.32}" y1="${Math.sin(n)*s*.32}" x2="${Math.cos(n)*s*.92}" y2="${Math.sin(n)*s*.92}" stroke="#37474F" stroke-width="${o>8?1.3:.9}" stroke-linecap="round" />`})}
        <circle r="${.3*s}" fill="${a}" />
      </g>
    </g>
  `}var m=o(585);function p(t,e){if(!t||!e)return{};const o={},r=(0,m.c5)(t,e,["sensor"],["battery"],["battery"]);r&&(o.battery_entity=r);const i=(0,m.c5)(t,e,["sensor"],["error","fault","problem"]);i&&(o.error_entity=i);const n=(0,m.c5)(t,e,["sensor"],["next_start","next_schedule","next_mow","next_run"]);n&&(o.next_start_entity=n);const a=(0,m.c5)(t,e,["sensor"],["blade","cutting_blade"]),s=(0,m.c5)(t,e,["sensor","select"],["work_area","zone","area"]),c=[];return a&&c.push({id:(0,m.e3)("stat"),entity:a,icon:"mdi:saw-blade"}),s&&c.push({id:(0,m.e3)("stat"),entity:s,icon:"mdi:texture-box"}),c.length&&(o.stats=c),o}class w extends a.L{constructor(){super(),this.metadata={type:"lawn_mower",title:"Lawn Mower",description:"Robot lawn mower control with live status, battery, start / pause / dock and blade stats",author:"WJD Designs",version:"1.0.0",icon:"mdi:robot-mower",category:"interactive",tags:["pro","premium","lawn mower","mower","robot","garden","husqvarna","automower","worx","interactive"]},this.kitControlSelectors=[".uc-kit-ctl",".uc-mow-ctl"]}createDefault(t,e){const o=e&&Object.keys(e.states||{}).find(t=>t.startsWith("lawn_mower."))||"";return Object.assign(Object.assign({id:t||this.generateId("lawn_mower"),type:"lawn_mower",entity:o},o?p(e,o):{}),{name:"",layout:"standard",show_name:!0,show_status:!0,show_battery:!0,show_controls:!0,show_stats:!0,enable_animations:!0,tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]})}renderGeneralTab(t,e,o,a){var s;const c=t,l=(null===(s=null==e?void 0:e.locale)||void 0===s?void 0:s.language)||"en";if(!(0,n.gf)(e))return(0,n.b5)(l,(0,i.kg)("editor.lawn_mower.pro_description",l,"Lawn Mower is a Pro feature: an animated robot mower card with live status, battery, start / pause / dock and blade stats."));const d=t=>{a(t),this.triggerPreviewUpdate()},u=c.stats||[],w=[["show_name",(0,i.kg)("editor.lawn_mower.show_name",l,"Show name")],["show_status",(0,i.kg)("editor.lawn_mower.show_status",l,"Show status")],["show_battery",(0,i.kg)("editor.lawn_mower.show_battery",l,"Show battery")],["show_controls",(0,i.kg)("editor.lawn_mower.show_controls",l,"Show start, pause and dock")],["show_stats",(0,i.kg)("editor.lawn_mower.show_stats",l,"Show stats")],["enable_animations",(0,i.kg)("editor.lawn_mower.animations",l,"Animate while mowing")]];return r.qy`
      ${this.injectUcFormStyles()}
      <div class="module-general-settings">
        ${this.renderSettingsSection((0,i.kg)("editor.lawn_mower.mower_section",l,"Mower"),(0,i.kg)("editor.lawn_mower.mower_section_desc",l,"Pick your mower. Battery and other sensors on the same device are found for you."),[{title:(0,i.kg)("editor.lawn_mower.entity",l,"Lawn mower"),description:"",hass:e,data:{entity:c.entity||""},schema:[{name:"entity",selector:{entity:{domain:"lawn_mower"}}}],onChange:t=>{var o,r;const i=null!==(r=null===(o=t.detail.value)||void 0===o?void 0:o.entity)&&void 0!==r?r:"";d(Object.assign({entity:i},p(e,i)))}},{title:(0,i.kg)("editor.lawn_mower.name",l,"Name"),description:(0,i.kg)("editor.lawn_mower.name_desc",l,"Leave blank to use the mower name."),hass:e,data:{name:c.name||""},schema:[this.textField("name")],onChange:t=>{var e,o;return d({name:null!==(o=null===(e=t.detail.value)||void 0===e?void 0:e.name)&&void 0!==o?o:""})}},{title:(0,i.kg)("editor.lawn_mower.battery",l,"Battery"),description:"",hass:e,data:{battery_entity:c.battery_entity||""},schema:[{name:"battery_entity",selector:{entity:{domain:"sensor"}}}],onChange:t=>{var e,o;return d({battery_entity:null!==(o=null===(e=t.detail.value)||void 0===e?void 0:e.battery_entity)&&void 0!==o?o:""})}},{title:(0,i.kg)("editor.lawn_mower.error",l,"Error sensor"),description:"",hass:e,data:{error_entity:c.error_entity||""},schema:[{name:"error_entity",selector:{entity:{domain:"sensor"}}}],onChange:t=>{var e,o;return d({error_entity:null!==(o=null===(e=t.detail.value)||void 0===e?void 0:e.error_entity)&&void 0!==o?o:""})}},{title:(0,i.kg)("editor.lawn_mower.next_start",l,"Next start"),description:"",hass:e,data:{next_start_entity:c.next_start_entity||""},schema:[{name:"next_start_entity",selector:{entity:{domain:"sensor"}}}],onChange:t=>{var e,o;return d({next_start_entity:null!==(o=null===(e=t.detail.value)||void 0===e?void 0:e.next_start_entity)&&void 0!==o?o:""})}}])}
        ${this.renderSegmentedField((0,i.kg)("editor.lawn_mower.layout",l,"Layout"),"",c.layout||"standard",[{value:"standard",label:(0,i.kg)("editor.lawn_mower.layout_standard",l,"Standard")},{value:"compact",label:(0,i.kg)("editor.lawn_mower.layout_compact",l,"Compact")}],t=>d({layout:t}))}
        ${this.renderSettingsSection((0,i.kg)("editor.lawn_mower.display_section",l,"Display"),"",w.map(([t,o])=>({title:o,description:"",hass:e,data:{[t]:!1!==c[t]},schema:[this.booleanField(t)],onChange:e=>{var o;return d({[t]:null===(o=e.detail.value)||void 0===o?void 0:o[t]})}})))}
        ${this.renderChipListField((0,i.kg)("editor.lawn_mower.stats",l,"Stats"),(0,i.kg)("editor.lawn_mower.stats_desc",l,"Extra sensors shown as chips, like blade time or work area."),e,u.map(t=>t.entity),t=>d({stats:t.map(t=>u.find(e=>e.entity===t)||{id:(0,m.e3)("stat"),entity:t})}),{mode:"entity",entityDomains:["sensor","select","binary_sensor","number"]})}
        ${this.renderLookSection(c,e,a,l,r.qy`
            ${this.kitColor(c,"status_color_mowing",(0,i.kg)("editor.lawn_mower.color_mowing",l,"Mowing"),"","#4CAF50",e,a)}
            ${this.kitColor(c,"status_color_returning",(0,i.kg)("editor.lawn_mower.color_returning",l,"Returning"),"","#2196F3",e,a)}
            ${this.kitColor(c,"status_color_docked",(0,i.kg)("editor.lawn_mower.color_docked",l,"Docked"),"","#9E9E9E",e,a)}
            ${this.kitColor(c,"status_color_paused",(0,i.kg)("editor.lawn_mower.color_paused",l,"Paused"),"","#FF9800",e,a)}
            ${this.kitColor(c,"status_color_error",(0,i.kg)("editor.lawn_mower.color_error",l,"Error"),"","#F44336",e,a)}
          `)}
      </div>
    `}_statusColor(t,e){switch(t){case"mowing":return e.status_color_mowing||"#4CAF50";case"returning":return e.status_color_returning||"#2196F3";case"docked":return e.status_color_docked||"#9E9E9E";case"paused":return e.status_color_paused||"#FF9800";case"error":return e.status_color_error||"#F44336";default:return"var(--secondary-text-color)"}}_statusLabel(t,e,o){switch(t){case"mowing":return(0,i.kg)("editor.lawn_mower.state_mowing",e,"Mowing");case"docked":return(0,i.kg)("editor.lawn_mower.state_docked",e,"Docked");case"paused":return(0,i.kg)("editor.lawn_mower.state_paused",e,"Paused");case"returning":return(0,i.kg)("editor.lawn_mower.state_returning",e,"Returning");case"error":return(0,i.kg)("editor.lawn_mower.state_error",e,"Error");default:return o?o.replace(/_/g," "):(0,i.kg)("editor.lawn_mower.state_unavailable",e,"Unavailable")}}renderPreview(t,e,o,n){var a,p,w,g,h,f;const y=t,k=(null===(a=null==e?void 0:e.locale)||void 0===a?void 0:a.language)||"en",v=this.resolveEntity(y.entity,o)||y.entity;if(!v||!(null===(p=null==e?void 0:e.states)||void 0===p?void 0:p[v]))return this.renderGradientErrorState((0,i.kg)("editor.lawn_mower.config_needed",k,"Pick your mower"),(0,i.kg)("editor.lawn_mower.config_needed_desc",k,"Choose a lawn mower in the General tab"),"mdi:robot-mower");const x=(0,m.s1)(y),b=(0,m.c1)(e,v),_=function(t){switch((t||"").toLowerCase()){case"mowing":return"mowing";case"docked":case"charging":return"docked";case"paused":return"paused";case"returning":return"returning";case"error":return"error";default:return"unknown"}}(b),$=this._statusColor(_,y),C=(null===(w=y.name)||void 0===w?void 0:w.trim())||(0,m.Rs)(e,v),S=Number(null!==(f=null===(h=null===(g=e.states[v])||void 0===g?void 0:g.attributes)||void 0===h?void 0:h.supported_features)&&void 0!==f?f:7),F=(0,m.Z_)(e,y.battery_entity),M="docked"===_&&null!==F&&F<100,L="error"===_?(0,m.c1)(e,y.error_entity):null,P=(0,m.c1)(e,y.next_start_entity),E="compact"===y.layout,q=!1!==y.show_status?r.qy`<span class="uc-mow-status" style="color:${(0,m.Pw)($)};background:color-mix(in srgb, ${$} 16%, transparent);">
            <span class="uc-mow-dot" style="background:${$};"></span>${this._statusLabel(_,k,b)}
          </span>`:r.s6,A=!1!==y.show_battery&&null!==F?r.qy`<span class="uc-kit-chip" style="color:${(0,m.Pw)((0,m.nj)(F,y))};border-color:transparent;">
            <ha-icon icon=${(0,m.tf)(F,M)}></ha-icon>${Math.round(F)}%
          </span>`:r.s6,z=t=>o=>{o.stopPropagation(),(0,m.gK)(o.currentTarget),e.callService("lawn_mower",t,{entity_id:v})},U=!1===y.show_controls?r.s6:r.qy`<div class="uc-kit-row" style="margin-top:12px;${E?"":"justify-content:center;"}">
            ${1&S?r.qy`<button class="uc-kit-btn uc-mow-ctl ${"mowing"===_?"primary":""}" @click=${z("start_mowing")} ?disabled=${"mowing"===_}>
                  <ha-icon icon="mdi:play"></ha-icon>${E?r.s6:(0,i.kg)("editor.lawn_mower.start",k,"Mow")}
                </button>`:r.s6}
            ${2&S?r.qy`<button class="uc-kit-btn uc-mow-ctl" @click=${z("pause")} ?disabled=${"mowing"!==_&&"returning"!==_}>
                  <ha-icon icon="mdi:pause"></ha-icon>${E?r.s6:(0,i.kg)("editor.lawn_mower.pause",k,"Pause")}
                </button>`:r.s6}
            ${4&S?r.qy`<button class="uc-kit-btn uc-mow-ctl" @click=${z("dock")} ?disabled=${"docked"===_||"returning"===_}>
                  <ha-icon icon="mdi:home-import-outline"></ha-icon>${E?r.s6:(0,i.kg)("editor.lawn_mower.dock",k,"Dock")}
                </button>`:r.s6}
          </div>`,j=!1===y.show_stats?r.s6:r.qy`<div class="uc-kit-row" style="margin-top:10px;${E?"":"justify-content:center;"}">
            ${P?r.qy`<span class="uc-kit-chip"><ha-icon icon="mdi:calendar-clock"></ha-icon>${this._formatNext(P,k)}</span>`:r.s6}
            ${(y.stats||[]).filter(t=>t.entity&&e.states[t.entity]).map(t=>{const o=(0,m.Z_)(e,t.entity),i=null===o?(0,m.c1)(e,t.entity)||"—":`${Math.round(10*o)/10} ${(0,m.uF)(e,t.entity)}`.trim(),n=t.label||(0,m.Rs)(e,t.entity).replace(C,"").trim();return r.qy`<button
                  class="uc-kit-chip uc-mow-ctl"
                  title=${n}
                  @click=${e=>{e.stopPropagation(),(0,m.Sw)(e.currentTarget,t.entity)}}
                >
                  <ha-icon icon=${t.icon||"mdi:information-outline"}></ha-icon>${n?`${n}: `:""}${i}
                </button>`})}
          </div>`,W=E?r.qy`
          <div class="uc-kit-head">
            <ha-icon icon="mdi:robot-mower" style="color:${$};${"mowing"===_&&!1!==y.enable_animations?"animation:uc-kit-pulse 2s ease-in-out infinite;":""}"></ha-icon>
            <div class="uc-kit-grow">
              ${!1!==y.show_name?r.qy`<div class="uc-kit-title">${C}</div>`:r.s6}
              <div class="uc-kit-row" style="gap:6px;margin-top:2px;">${q}${A}</div>
            </div>
            ${U}
          </div>
          ${L?r.qy`<div class="uc-mow-error">${L}</div>`:r.s6}
        `:r.qy`
          <div class="uc-kit-head">
            <div class="uc-kit-grow">
              ${!1!==y.show_name?r.qy`<div class="uc-kit-title" style="font-size:17px;">${C}</div>`:r.s6}
            </div>
            ${A}
          </div>
          ${function(t){const e=`uc-mow-${t.uid.replace(/[^a-zA-Z0-9_-]/g,"")}`,o="docked"===t.state||"returning"===t.state,i="docked"===t.state?{x:86,flip:!0}:"returning"===t.state?{x:166,flip:!0}:{x:120,flip:!1},n=["uc-mow-art",`uc-mow-art--${t.state}`,t.animate?"uc-mow-anim":"",t.charging?"uc-mow-art--charging":""].filter(Boolean).join(" ");return r.qy`<svg class="${n}" viewBox="0 ${20} ${s} ${92}" aria-hidden="true">
    <defs>
      <linearGradient id="${e}-shell" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="color-mix(in srgb, ${t.bodyColor} 62%, #fff)" />
        <stop offset="45%" stop-color="${t.bodyColor}" />
        <stop offset="100%" stop-color="color-mix(in srgb, ${t.bodyColor} 62%, #000)" />
      </linearGradient>
      <radialGradient id="${e}-hub" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#ECEFF1" />
        <stop offset="100%" stop-color="#78909C" />
      </radialGradient>
      <linearGradient id="${e}-tower" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--primary-text-color, #fff) 22%, var(--card-background-color, #2b2b2b))" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--primary-text-color, #fff) 8%, var(--card-background-color, #2b2b2b))" />
      </linearGradient>
      <linearGradient id="${e}-plate" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="color-mix(in srgb, var(--primary-text-color, #fff) 16%, var(--card-background-color, #2b2b2b))" />
        <stop offset="100%" stop-color="color-mix(in srgb, var(--primary-text-color, #fff) 5%, var(--card-background-color, #2b2b2b))" />
      </linearGradient>
      <linearGradient id="${e}-soil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#000" stop-opacity="0" />
        <stop offset="100%" stop-color="#000" stop-opacity="0.22" />
      </linearGradient>
      <pattern id="${e}-stripes" width="32" height="${c}" patternUnits="userSpaceOnUse">
        <rect width="16" height="${c}" fill="#66BB6A" fill-opacity="0.42" />
        <rect x="16" width="16" height="${c}" fill="#43A047" fill-opacity="0.30" />
      </pattern>
      <pattern id="${e}-tufts" width="16" height="10" patternUnits="userSpaceOnUse">
        <path d="M 2 10 Q 2.6 5 1.4 2 Q 3.6 5.4 3.8 10 Z" fill="#7CB342" />
        <path d="M 5 10 Q 6.4 4 8.4 1 Q 7.4 5.6 7 10 Z" fill="#558B2F" />
        <path d="M 10 10 Q 10.4 6 9.6 3.4 Q 12 6.4 12 10 Z" fill="#8BC34A" />
        <path d="M 13 10 Q 14.2 6.6 15.6 5 Q 15 7.6 15 10 Z" fill="#689F38" />
      </pattern>
      <linearGradient id="${e}-fade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#fff" stop-opacity="0" />
        <stop offset="12%" stop-color="#fff" stop-opacity="1" />
        <stop offset="88%" stop-color="#fff" stop-opacity="1" />
        <stop offset="100%" stop-color="#fff" stop-opacity="0" />
      </linearGradient>
      <mask id="${e}-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="${s}" height="${c}">
        <rect width="${s}" height="${c}" fill="url(#${e}-fade)" />
      </mask>
    </defs>

    <!-- Lawn -->
    <g mask="url(#${e}-mask)">
      <rect x="0" y="${88}" width="${s}" height="${24}" fill="#2E7D32" fill-opacity="0.16" />
      <g class="uc-mow-ground">
        <rect x="-64" y="${88}" width="${368}" height="${24}" fill="url(#${e}-stripes)" />
        <rect x="-64" y="${82}" width="${368}" height="10" fill="url(#${e}-tufts)" opacity="0.9" />
      </g>
      <rect x="0" y="${88}" width="${s}" height="${24}" fill="url(#${e}-soil)" />
    </g>

    ${o?function(t,e){const o=null===e.battery?null:d(e.battery,0,100),i="docked"===e.state||"returning"===e.state,n=null===o?0:Math.max(1,o/100*14),a=null===o?"var(--divider-color, #666)":o<20?"#F44336":o<50?"#FFC107":"#4CAF50";return r.JW`
    <g class="uc-mow-dock">
      <!-- Base plate / ramp -->
      <path d="M 5 96.5 L 5 92 C 5 90.6 6.2 89.6 7.6 89.6 L 108 89.6 L 116 96.5 Z" fill="url(#${t}-plate)" stroke="color-mix(in srgb, var(--divider-color, #555) 80%, transparent)" stroke-width="0.7" />
      <path d="M 34 91.6 L 106 91.6" stroke="#000" stroke-opacity="0.18" stroke-width="0.8" stroke-dasharray="3 2.2" />
      <!-- Charging tower -->
      <rect x="7" y="42" width="27" height="50" rx="7.5" fill="url(#${t}-tower)" stroke="color-mix(in srgb, var(--divider-color, #555) 85%, transparent)" stroke-width="0.8" />
      <path d="M 11 46 C 13 44.2 18 43.6 22 43.8" fill="none" stroke="#fff" stroke-opacity="0.35" stroke-width="1.4" stroke-linecap="round" />
      <!-- Lamp -->
      <rect x="15" y="38.6" width="11" height="4" rx="2" fill="${i?e.statusColor:"var(--divider-color, #555)"}" class="${i&&e.animate?"uc-mow-lamp":""}" />
      ${i?r.JW`<ellipse cx="20.5" cy="40.4" rx="10" ry="5" fill="${e.statusColor}" opacity="0.18" />`:r.s6}
      <!-- Display: bolt + battery -->
      <rect x="11.5" y="50" width="18" height="30" rx="3.2" fill="#0d1215" />
      <path d="M 21.6 52.4 L 17.6 58.6 L 20.4 58.6 L 19.2 63.2 L 23.6 56.6 L 20.8 56.6 Z"
        fill="${e.charging?"#FFC107":"var(--divider-color, #555)"}" class="${e.charging&&e.animate?"uc-mow-bolt":""}" />
      <rect x="16.5" y="64.6" width="8" height="${14}" rx="1.4" fill="none" stroke="#546E7A" stroke-width="0.9" />
      <rect x="19" y="63.4" width="3" height="1.4" rx="0.4" fill="#546E7A" />
      ${null!==o?r.JW`<rect x="17.6" y="${78.6-n+.6}" width="5.8" height="${Math.max(.6,n-1.2)}" rx="0.8" fill="${a}" class="${e.charging&&e.animate?"uc-mow-fill":""}" />`:r.s6}
      <!-- Charging contacts -->
      <rect x="33.4" y="81" width="3.4" height="2" rx="0.7" fill="#C9A227" />
      <rect x="33.4" y="85" width="3.4" height="2" rx="0.7" fill="#C9A227" />
      ${e.charging&&e.animate?r.JW`<g class="uc-mow-spark"><circle cx="38.5" cy="84" r="1.3" fill="#FFE082" /><circle cx="38.5" cy="84" r="3.2" fill="#FFE082" opacity="0.25" /></g>`:r.s6}
    </g>
  `}(e,t):r.s6}

    ${"returning"===t.state?r.JW`<g class="uc-mow-homing" fill="none" stroke="${t.statusColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          ${[0,1,2].map(t=>r.JW`<path class="uc-mow-chev uc-mow-chev--${t}" d="M ${104-13*t} 70 L ${99-13*t} 74 L ${104-13*t} 78" />`)}
        </g>`:r.s6}

    <!-- Mower -->
    <g transform="translate(${i.x} ${94})${i.flip?" scale(-1 1)":""}">
      <g class="uc-mow-body">
        ${function(t,e){var o;const i="mowing"===e.state||"returning"===e.state,n="unknown"===e.state?"var(--divider-color, #666)":e.statusColor;return r.JW`
    <ellipse cx="2" cy="1" rx="47" ry="3.6" fill="#000" opacity="0.28" />
    ${"mowing"===e.state?r.JW`<ellipse class="uc-mow-blade" cx="6" cy="-2.5" rx="24" ry="2.6" fill="${e.statusColor}" opacity="0.38" />`:r.s6}
    <g class="uc-mow-chassis">
      <!-- Chassis + skirt -->
      <rect x="-44" y="-20" width="90" height="15" rx="7" fill="${l}" />
      <!-- Shell -->
      <path d="M -47 -16 C -47 -32 -34 -45 -8 -47 L 16 -47 C 36 -46 48 -34 50 -18 C 50.5 -13 48 -11 44 -11 L -42 -11 C -45.5 -11 -47 -13 -47 -16 Z"
        fill="url(#${t}-shell)" stroke="color-mix(in srgb, ${e.bodyColor} 55%, #000)" stroke-width="0.8" />
      <!-- Body crease and lower panel -->
      <path d="M -45 -21 C -20 -24 22 -24 48 -21" fill="none" stroke="#000" stroke-opacity="0.18" stroke-width="0.9" />
      <path d="M -45 -15 L 48 -15 C 48 -12.5 46.5 -11 44 -11 L -42 -11 C -44.5 -11 -45.5 -12.8 -45 -15 Z" fill="#000" opacity="0.16" />
      <!-- Shine -->
      <path d="M -37 -29 C -29 -40 -12 -44 8 -44.4" fill="none" stroke="#fff" stroke-opacity="0.5" stroke-width="2.2" stroke-linecap="round" />
      <path d="M 20 -44 C 30 -42.5 38 -38 42 -32" fill="none" stroke="#fff" stroke-opacity="0.22" stroke-width="1.4" stroke-linecap="round" />
      <!-- Front bumper + headlight -->
      <path d="M 44.5 -11.4 C 48.6 -12 50.2 -14.6 50 -18.6 L 48 -18.6 C 48 -15.6 46.8 -13.6 44 -13.2 Z" fill="${l}" />
      <ellipse cx="47.2" cy="-25" rx="1.6" ry="2.4" fill="${i?"#FFF8D6":"#cfd8dc"}" opacity="${i?1:.55}" />
      <!-- LED status strip -->
      <rect x="-14" y="-19" width="42" height="3.4" rx="1.7" fill="${n}" opacity="0.28" class="uc-mow-led-glow" />
      <rect x="-13" y="-18.3" width="40" height="2" rx="1" fill="${n}" class="uc-mow-led" />
      <!-- Top console: display + STOP button -->
      <path d="M -17 -46.4 C -15 -52.5 19 -52.5 21 -46.4 Z" fill="color-mix(in srgb, ${e.bodyColor} 45%, #111)" />
      <rect x="-8" y="-51" width="15" height="3.4" rx="1.2" fill="#0c1114" />
      <rect x="-6.6" y="-50.2" width="${d((null!==(o=e.battery)&&void 0!==o?o:60)/100*9,1.2,9)}" height="1.8" rx="0.6" fill="${n}" opacity="0.9" />
      <circle cx="13" cy="-49.2" r="2.5" fill="#E53935" stroke="#8a1c1c" stroke-width="0.6" />
      <circle cx="12.4" cy="-49.8" r="0.8" fill="#fff" opacity="0.55" />
      <!-- RTK / GPS antenna -->
      <line x1="-27" y1="-43" x2="-27" y2="-54" stroke="#37474F" stroke-width="1.6" stroke-linecap="round" />
      <ellipse cx="-27" cy="-55.6" rx="5.4" ry="2.2" fill="#37474F" />
      <ellipse cx="-27" cy="-56.3" rx="4.2" ry="1.2" fill="#546E7A" />
      <circle cx="-27" cy="-55.8" r="0.9" fill="${n}" class="uc-mow-gps" />
      <!-- Wheel arches -->
      <circle cx="-27" cy="-12" r="14.2" fill="${l}" />
      <path d="M 26 -9 A 8 8 0 0 1 41 -9 Z" fill="${l}" />
      ${u(-27,-12,12,5,`${t}-hub`,e.bodyColor)}
      ${u(33.5,-6.8,6.8,3,`${t}-hub`,"#90A4AE")}
    </g>
  `}(e,t)}
        ${"mowing"===t.state?r.JW`<g class="uc-mow-clippings">
    ${[{x:-40,y:-6,r:20,c:"#7CB342"},{x:-36,y:-4,r:-35,c:"#558B2F"},{x:-43,y:-3,r:60,c:"#9CCC65"},{x:-38,y:-7,r:-10,c:"#689F38"},{x:-34,y:-5,r:45,c:"#8BC34A"}].map((t,e)=>r.JW`<g class="uc-mow-clip uc-mow-clip--${e}"><rect x="${t.x}" y="${t.y}" width="3.2" height="1.3" rx="0.6" fill="${t.c}" transform="rotate(${t.r} ${t.x+1.6} ${t.y+.6})" /></g>`)}
  </g>`:r.s6}
      </g>
    </g>

    <!-- Foreground grass in front of the wheels -->
    <g mask="url(#${e}-mask)">
      <g class="uc-mow-ground">
        <rect x="-64" y="${91}" width="${368}" height="6" fill="url(#${e}-tufts)" opacity="0.75" />
      </g>
    </g>

    ${function(t,e){return"paused"===t.state?r.JW`<g class="uc-mow-badge" transform="translate(${e} ${30})">
      <circle r="7.5" fill="${t.statusColor}" />
      <rect x="-3" y="-3.6" width="2.2" height="7.2" rx="0.8" fill="#fff" />
      <rect x="0.8" y="-3.6" width="2.2" height="7.2" rx="0.8" fill="#fff" />
    </g>`:"error"===t.state?r.JW`<g class="uc-mow-badge" transform="translate(${e} ${30})">
      <path d="M 0 -8 L 8.4 6.4 C 8.8 7.1 8.3 7.8 7.5 7.8 L -7.5 7.8 C -8.3 7.8 -8.8 7.1 -8.4 6.4 Z" fill="${t.statusColor}" stroke="#fff" stroke-opacity="0.6" stroke-width="0.6" />
      <rect x="-1.1" y="-3.6" width="2.2" height="6.4" rx="1" fill="#fff" />
      <circle cx="0" cy="5" r="1.2" fill="#fff" />
    </g>`:"docked"===t.state&&!t.charging&&null!==t.battery&&t.battery>=100?r.JW`<g transform="translate(${e} ${30})">
      <circle r="7" fill="#4CAF50" />
      <path d="M -3.2 0 L -0.8 2.4 L 3.4 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
    </g>`:r.s6}(t,i.x+(i.flip?-30:30))}
  </svg>`}({uid:y.id||v,state:_,bodyColor:y.status_color_mowing||"#4CAF50",statusColor:"unknown"===_?"#9E9E9E":$,battery:F,charging:M,animate:!1!==y.enable_animations})}
          <div style="display:flex;justify-content:center;">${q}</div>
          ${L?r.qy`<div class="uc-mow-error">${L}</div>`:r.s6}
          ${U}${j}
        `;return this.renderKitPane(t,e,o,r.qy`<div style="--uc-kit-accent:${x.accent};">${W}</div>`,{className:"uc-lawn-mower",entity:v,padding:E?"12px 14px":"16px"})}_formatNext(t,e){const o=Date.parse(t);if(!Number.isFinite(o))return t;const r=new Date(o);try{return r.toLocaleString(e,{weekday:"short",hour:"numeric",minute:"2-digit"})}catch(t){return r.toLocaleString()}}getRuntimeEntityIds(t){const e=t;return[e.entity,e.battery_entity,e.error_entity,e.next_start_entity,...(e.stats||[]).map(t=>t.entity)].filter(t=>!!t)}getStyles(){return`${super.getStyles()}\n      \n  .uc-mow-art { display:block; width:100%; max-width:340px; height:auto; margin: 2px auto 8px; overflow:visible; }\n  .uc-mow-art .uc-mow-wheel { transform-box: fill-box; transform-origin: center; }\n  .uc-mow-art .uc-mow-body { transform-box: fill-box; transform-origin: 50% 100%; }\n  .uc-mow-art--unknown .uc-mow-body { opacity: .45; filter: grayscale(1); }\n\n  .uc-mow-anim.uc-mow-art--mowing .uc-mow-ground { animation: uc-mow-scroll 1.3s linear infinite; }\n  .uc-mow-anim.uc-mow-art--mowing .uc-mow-wheel { animation: uc-mow-spin .9s linear infinite; }\n  .uc-mow-anim.uc-mow-art--mowing .uc-mow-body { animation: uc-mow-bob .45s ease-in-out infinite alternate; }\n  .uc-mow-anim.uc-mow-art--mowing .uc-mow-blade { animation: uc-mow-blade .25s linear infinite alternate; }\n  .uc-mow-anim.uc-mow-art--mowing .uc-mow-led,\n  .uc-mow-anim.uc-mow-art--mowing .uc-mow-gps { animation: uc-mow-pulse 1.6s ease-in-out infinite; }\n  .uc-mow-anim .uc-mow-clip { opacity: 0; animation: uc-mow-clip 1.1s ease-out infinite; }\n  .uc-mow-anim .uc-mow-clip--1 { animation-delay: .22s; }\n  .uc-mow-anim .uc-mow-clip--2 { animation-delay: .44s; }\n  .uc-mow-anim .uc-mow-clip--3 { animation-delay: .66s; }\n  .uc-mow-anim .uc-mow-clip--4 { animation-delay: .88s; }\n\n  .uc-mow-anim.uc-mow-art--returning .uc-mow-wheel { animation: uc-mow-spin 1.1s linear infinite; }\n  .uc-mow-anim.uc-mow-art--returning .uc-mow-body { animation: uc-mow-bob .55s ease-in-out infinite alternate; }\n  .uc-mow-anim.uc-mow-art--returning .uc-mow-led { animation: uc-mow-pulse 1.2s ease-in-out infinite; }\n  .uc-mow-anim .uc-mow-chev { animation: uc-mow-chev 1.2s ease-in-out infinite; opacity: .2; }\n  .uc-mow-anim .uc-mow-chev--1 { animation-delay: .2s; }\n  .uc-mow-anim .uc-mow-chev--2 { animation-delay: .4s; }\n\n  .uc-mow-anim.uc-mow-art--charging .uc-mow-led,\n  .uc-mow-anim.uc-mow-art--charging .uc-mow-led-glow { animation: uc-mow-pulse 2.6s ease-in-out infinite; }\n  .uc-mow-anim .uc-mow-bolt { animation: uc-mow-pulse 1.4s ease-in-out infinite; }\n  .uc-mow-anim .uc-mow-fill { animation: uc-mow-pulse 2s ease-in-out infinite; }\n  .uc-mow-anim .uc-mow-spark { animation: uc-mow-pulse .9s ease-in-out infinite; }\n  .uc-mow-anim .uc-mow-lamp { animation: uc-mow-pulse 3s ease-in-out infinite; }\n\n  .uc-mow-anim.uc-mow-art--paused .uc-mow-badge { animation: uc-mow-pulse 1.6s ease-in-out infinite; }\n  .uc-mow-anim.uc-mow-art--error .uc-mow-body { animation: uc-mow-shake 2.4s ease-in-out infinite; }\n  .uc-mow-anim.uc-mow-art--error .uc-mow-badge,\n  .uc-mow-anim.uc-mow-art--error .uc-mow-led { animation: uc-mow-pulse .9s ease-in-out infinite; }\n\n  @keyframes uc-mow-scroll { from { transform: translateX(0); } to { transform: translateX(-32px); } }\n  @keyframes uc-mow-spin { to { transform: rotate(360deg); } }\n  @keyframes uc-mow-bob { from { transform: translateY(0); } to { transform: translateY(-1.2px); } }\n  @keyframes uc-mow-blade { from { opacity: .18; } to { opacity: .5; } }\n  @keyframes uc-mow-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }\n  @keyframes uc-mow-clip {\n    0% { opacity: 0; transform: translate(0, 0); }\n    15% { opacity: 1; }\n    100% { opacity: 0; transform: translate(-16px, -14px); }\n  }\n  @keyframes uc-mow-chev { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }\n  @keyframes uc-mow-shake {\n    0%, 70%, 100% { transform: rotate(0); }\n    74% { transform: rotate(-2deg); }\n    80% { transform: rotate(2deg); }\n    86% { transform: rotate(-1.5deg); }\n    92% { transform: rotate(1deg); }\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    .uc-mow-art * { animation: none !important; }\n  }\n\n      .uc-mow-status { display:inline-flex; align-items:center; gap:6px; padding:4px 10px; border-radius:14px; font-size:12px; font-weight:700; }\n      .uc-mow-dot { width:7px; height:7px; border-radius:50%; }\n      .uc-mow-error { margin-top:8px; padding:8px 10px; border-radius:8px; font-size:12px; color:#F44336; background: rgba(244,67,54,.1); text-align:center; }\n    `}}},7977(t,e,o){o.d(e,{L:()=>c});var r=o(2618),i=o(3307),n=o(935),a=o(585);function s(t,e){const o=t[e];return"string"==typeof o?o:""}o(3534);class c extends i.m{constructor(){super(...arguments),this.kitControlSelectors=[".uc-kit-ctl"],this._kitTicks=new Set}kitTick(t,e){this._kitTicks.has(t)||(this._kitTicks.add(t),setTimeout(()=>{this._kitTicks.delete(t),this.triggerPreviewUpdate(!1,!0)},e))}renderLookSection(t,e,o,i,a=""){const c=(r,i,n,a)=>this.renderColorField(i,n,e,s(t,r),a,t=>{o({[r]:t}),this.triggerPreviewUpdate()});return this.renderSettingsSection((0,n.kg)("editor.uc_kit.colors",i,"Colors"),(0,n.kg)("editor.uc_kit.colors_desc",i,"Leave a colour empty to follow your Home Assistant theme."),[],r.qy`
        ${c("active_color",(0,n.kg)("editor.uc_kit.active_color",i,"Accent color"),(0,n.kg)("editor.uc_kit.active_color_desc",i,"Used for active states and buttons."),"var(--primary-color)")}
        ${c("text_color",(0,n.kg)("editor.uc_kit.text_color",i,"Text color"),"","var(--primary-text-color)")}
        ${c("secondary_text_color",(0,n.kg)("editor.uc_kit.secondary_text_color",i,"Secondary text color"),"","var(--secondary-text-color)")}
        ${c("card_background_color",(0,n.kg)("editor.uc_kit.card_bg",i,"Card background"),"","var(--card-background-color)")}
        ${a}
      `)}kitColor(t,e,o,r,i,n,a){return this.renderColorField(o,r,n,s(t,e),i,t=>{a({[e]:t}),this.triggerPreviewUpdate()})}renderKitPane(t,e,o,i,n){var s,l;const d=t,u=(0,a.s1)(t),m=this.buildStyleString(this.buildDesignStyles(t,e)),p=this.getHoverEffectClass(t),w=n.entity,g=(null===(s=d.tap_action)||void 0===s?void 0:s.action)?Object.assign(Object.assign({},d.tap_action),w?{entity:w}:{}):w?{action:"more-info",entity:w}:{action:"nothing"},h=this.createGestureHandlers(t.id,{tap_action:g,hold_action:d.hold_action,double_tap_action:d.double_tap_action,entity:w||"",module:t},e,o,this.kitControlSelectors);return r.qy`
      <style>
        ${c.kitStyles()}
      </style>
      <div
        class="uc-kit-pane ${n.className} ${p}"
        data-uc-role="pane"
        style="padding:${null!==(l=n.padding)&&void 0!==l?l:"16px"};border-radius:var(--uc-r-12, 12px);background:${u.bg};color:${u.text};--uc-kit-accent:${u.accent};--uc-kit-bg:${u.bg};--uc-kit-text:${u.text};--uc-kit-secondary:${u.secondary};${m}"
        @pointerdown=${h.onPointerDown}
        @pointermove=${h.onPointerMove}
        @pointerup=${h.onPointerUp}
        @pointerleave=${h.onPointerLeave}
        @pointercancel=${h.onPointerCancel}
      >
        ${this.wrapWithAnimation(i,t,e)}
      </div>
    `}validate(t){const e=[];return t.id||e.push("Module ID is required"),t.type||e.push("Module type is required"),{valid:0===e.length,errors:e}}static kitStyles(){return"\n      .uc-kit-pane { box-sizing: border-box; position: relative; overflow: hidden; }\n      .uc-kit-pane * { box-sizing: border-box; }\n      .uc-kit-head { display:flex; align-items:center; gap:10px; min-width:0; }\n      .uc-kit-head ha-icon { --mdc-icon-size: 26px; flex-shrink:0; }\n      .uc-kit-title { font-weight:600; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color: var(--uc-kit-text); }\n      .uc-kit-sub { font-size:12px; color: var(--uc-kit-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n      .uc-kit-grow { flex:1; min-width:0; }\n      .uc-kit-btn {\n        display:inline-flex; align-items:center; justify-content:center; gap:6px;\n        min-height:40px; min-width:40px; padding:0 12px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background:transparent; color: var(--uc-kit-text);\n        font: inherit; font-size:13px; font-weight:600; cursor:pointer;\n        transition: background .15s ease, transform .1s ease, border-color .15s ease;\n        -webkit-tap-highlight-color: transparent;\n      }\n      .uc-kit-btn:hover { background: color-mix(in srgb, var(--uc-kit-accent) 10%, transparent); }\n      .uc-kit-btn:active { transform: scale(.96); }\n      .uc-kit-btn:focus-visible { outline:2px solid var(--uc-kit-accent); outline-offset:2px; }\n      .uc-kit-btn[disabled] { opacity:.45; cursor:not-allowed; }\n      .uc-kit-btn.primary { background: var(--uc-kit-accent); border-color: var(--uc-kit-accent); color: var(--text-primary-color, #fff); }\n      .uc-kit-btn.round { border-radius:50%; padding:0; width:44px; height:44px; }\n      .uc-kit-btn ha-icon { --mdc-icon-size:20px; }\n      .uc-kit-chip {\n        display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius: var(--uc-r-16, 16px);\n        font-size:12px; font-weight:600; border:1px solid var(--divider-color); color: var(--uc-kit-secondary);\n        background: transparent; white-space:nowrap;\n      }\n      .uc-kit-chip ha-icon { --mdc-icon-size:14px; }\n      button.uc-kit-chip { cursor:pointer; font-family:inherit; min-height:32px; }\n      .uc-kit-chip.active { color: color-mix(in srgb, var(--uc-kit-accent) calc(100% - var(--uc-ink-shade, 0%)), #000); border-color: var(--uc-kit-accent); background: color-mix(in srgb, var(--uc-kit-accent) 14%, transparent); }\n      .uc-kit-row { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }\n      .uc-kit-muted { color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty { display:flex; flex-direction:column; align-items:center; gap:6px; padding:18px 8px; text-align:center; color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty ha-icon { --mdc-icon-size:34px; color: var(--uc-kit-accent); opacity:.8; }\n      .uc-kit-input {\n        flex:1; min-width:0; min-height:40px; padding:8px 14px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background: var(--secondary-background-color, rgba(127,127,127,.08));\n        color: var(--uc-kit-text); font: inherit; font-size:14px; outline:none;\n      }\n      .uc-kit-input:focus { border-color: var(--uc-kit-accent); }\n      .uc-kit-section-label { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color: var(--uc-kit-secondary); margin: 12px 0 6px; }\n      @keyframes uc-kit-pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }\n      @keyframes uc-kit-spin { to { transform: rotate(360deg); } }\n      .uc-kit-spin { animation: uc-kit-spin 1s linear infinite; }\n      @media (prefers-reduced-motion: reduce) {\n        .uc-kit-pane *, .uc-kit-pane *::before, .uc-kit-pane *::after { animation: none !important; transition: none !important; }\n      }\n    "}getStyles(){return`${c.kitStyles()}\n      ${i.m.getSliderStyles()}`}}},585(t,e,o){o.d(e,{KW:()=>h,MM:()=>i,Pw:()=>p,Rs:()=>u,Sw:()=>k,UF:()=>a,Z_:()=>l,c1:()=>c,c5:()=>s,e3:()=>y,ei:()=>f,gK:()=>x,nj:()=>w,pU:()=>n,s1:()=>v,tf:()=>g,uF:()=>d,uq:()=>m});var r=o(935);function i(t){return(null==t?void 0:t.entities)||{}}function n(t,e){var o;return(null===(o=i(t)[e])||void 0===o?void 0:o.platform)||""}function a(t,e){var o;if(!t||!e)return[];const r=i(t),n=null===(o=r[e])||void 0===o?void 0:o.device_id;return n?Object.keys(r).filter(o=>{var i,a;return o!==e&&(null===(i=r[o])||void 0===i?void 0:i.device_id)===n&&!!(null===(a=t.states)||void 0===a?void 0:a[o])}):[]}function s(t,e,o,r,n=[]){if(!t)return;const s=a(t,e).filter(t=>o.includes(t.split(".")[0]||"")),c=i(t);for(const t of r){const e=s.find(e=>{var o;const r=(null===(o=c[e])||void 0===o?void 0:o.translation_key)||"";return e.toLowerCase().includes(t)||r.toLowerCase().includes(t)});if(e)return e}if(n.length){const e=s.find(e=>{var o,r;return n.includes(String((null===(r=null===(o=t.states[e])||void 0===o?void 0:o.attributes)||void 0===r?void 0:r.device_class)||""))});if(e)return e}}function c(t,e){var o;if(!t||!e)return null;const r=null===(o=t.states)||void 0===o?void 0:o[e];return r&&"unavailable"!==r.state&&"unknown"!==r.state?r.state:null}function l(t,e){const o=c(t,e);if(null===o)return null;const r=Number(String(o).replace(",","."));return Number.isFinite(r)?r:null}function d(t,e){var o,r,i;return t&&e?String((null===(i=null===(r=null===(o=t.states)||void 0===o?void 0:o[e])||void 0===r?void 0:r.attributes)||void 0===i?void 0:i.unit_of_measurement)||""):""}function u(t,e){var o,r,i;const n=null===(i=null===(r=null===(o=null==t?void 0:t.states)||void 0===o?void 0:o[e])||void 0===r?void 0:r.attributes)||void 0===i?void 0:i.friendly_name;return"string"==typeof n&&n.trim()?n.trim():(e.split(".").pop()||e).replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase())}function m(t,e=14){return t?/^#[0-9a-f]{6}$/i.test(t)?`${t}${Math.round(e/100*255).toString(16).padStart(2,"0")}`:`color-mix(in srgb, ${t} ${e}%, transparent)`:"transparent"}function p(t){return t?`color-mix(in srgb, ${t} calc(100% - var(--uc-ink-shade, 0%)), #000)`:t}function w(t,e){var o,r;if(null===t)return"var(--secondary-text-color)";const i=null!==(o=e.battery_threshold_low)&&void 0!==o?o:20,n=null!==(r=e.battery_threshold_medium)&&void 0!==r?r:50;return t<=i?e.battery_color_low||"#F44336":t<=n?e.battery_color_medium||"#FF9800":e.battery_color_high||"#4CAF50"}function g(t,e=!1){if(null===t)return"mdi:battery-unknown";const o=Math.max(10,Math.min(100,10*Math.round(t/10)));return e?o>=100?"mdi:battery-charging-100":`mdi:battery-charging-${o}`:o>=100?"mdi:battery":`mdi:battery-${o}`}function h(t,e,o=Date.now()){const i=Math.max(0,o-t),n=Math.floor(i/6e4);if(n<1)return(0,r.kg)("editor.uc_kit.just_now",e,"just now");if(n<60)return(0,r.kg)("editor.uc_kit.min_ago",e,"{n} min ago").replace("{n}",String(n));const a=Math.floor(n/60);if(a<24)return(0,r.kg)("editor.uc_kit.hours_ago",e,"{n} h ago").replace("{n}",String(a));const s=Math.floor(a/24);return(0,r.kg)("editor.uc_kit.days_ago",e,"{n} days ago").replace("{n}",String(s))}function f(t,e){var o,r;const i=String((null===(o=null==e?void 0:e.locale)||void 0===o?void 0:o.time_format)||"language"),n=(null===(r=null==e?void 0:e.locale)||void 0===r?void 0:r.language)||"en",a={hour:"numeric",minute:"2-digit"};"12"===i&&(a.hour12=!0),"24"===i&&(a.hour12=!1);try{return t.toLocaleTimeString(n,a)}catch(e){return t.toLocaleTimeString(void 0,a)}}function y(t){return`${t}_${Math.random().toString(36).slice(2,9)}`}function k(t,e){if(!e)return;const o=new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0});(t||window).dispatchEvent(o)}function v(t){return{accent:t.active_color||"var(--primary-color)",text:t.text_color||"var(--primary-text-color)",secondary:t.secondary_text_color||"var(--secondary-text-color)",bg:t.card_background_color||"var(--uc-pane-bg, var(--card-background-color))"}}function x(t,e="light"){const o=new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0});(t||window).dispatchEvent(o)}},3488(t,e,o){o.d(e,{SB:()=>c,b5:()=>s,gf:()=>a});var r=o(2618),i=o(378),n=o(935);function a(t){var e,o,r,n;if(!t)return!1;try{const a=i.xd.checkIntegrationAuth(t);if("pro"===(null===(e=null==a?void 0:a.subscription)||void 0===e?void 0:e.tier)&&"active"===(null===(o=null==a?void 0:a.subscription)||void 0===o?void 0:o.status))return!0;if(i.xd.isAuthenticated()){const t=i.xd.getCurrentUser();if("pro"===(null===(r=null==t?void 0:t.subscription)||void 0===r?void 0:r.tier)&&"active"===(null===(n=null==t?void 0:t.subscription)||void 0===n?void 0:n.status))return!0}}catch(t){return!1}return!1}function s(t,e,o){const i=function(t,e){const o=t||function(){var t;try{return null===(t=document.querySelector("home-assistant"))||void 0===t?void 0:t.hass}catch(t){return}}();if(!(null==o?void 0:o.states))return null;const r=o.states["sensor.ultra_card_pro_cloud_authentication_status"];if(!r)return(0,n.kg)("editor.pro.status_not_installed",e,"Already have Pro? Install Ultra Card Connect and sign in to unlock it here.");const i=r.attributes||{};return"unavailable"===r.state||"unknown"===r.state?(0,n.kg)("editor.pro.status_unreachable",e,"Ultra Card Connect can't reach ultracard.io right now. If you have Pro, it unlocks again when the connection is back."):"connected"===r.state&&i.authenticated?"pro"===i.subscription_tier&&i.subscription_status&&"active"!==i.subscription_status?(0,n.kg)("editor.pro.status_inactive",e,"Your Pro subscription is {status}. Renew it on ultracard.io to unlock this.").replace("{status}",String(i.subscription_status)):null:i.needs_reauth?(0,n.kg)("editor.pro.status_reauth",e,"Ultra Card Connect needs you to sign in again (Settings → Devices & services → Ultra Card Connect)."):(0,n.kg)("editor.pro.status_signed_out",e,"Already have Pro? Sign in to Ultra Card Connect from the Ultra Card Hub in the sidebar.")}(o,t);return r.qy`
    <div
      class="pro-lock-container"
      style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 32px;
        text-align: center;
        background: var(--secondary-background-color);
        border-radius: 12px;
        margin: 16px;
      "
    >
      <ha-icon
        icon="mdi:lock"
        style="color: var(--primary-color); --mdc-icon-size: 48px; margin-bottom: 16px;"
      ></ha-icon>
      <div style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">
        ${(0,n.kg)("editor.pro.feature_locked",t,"Pro Feature")}
      </div>
      <div
        style="font-size: 14px; color: var(--secondary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5;"
      >
        ${e}
      </div>
      ${i?r.qy`<div
            role="status"
            style="font-size: 13px; color: var(--primary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5; padding: 8px 12px; border-radius: 8px; background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);"
          >
            ${i}
          </div>`:""}
      <a
        href="https://ultracard.io/pro"
        target="_blank"
        rel="noopener noreferrer"
        style="
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: var(--primary-color);
          color: var(--text-primary-color, white);
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
        "
      >
        <ha-icon icon="mdi:crown" style="--mdc-icon-size: 20px;"></ha-icon>
        ${(0,n.kg)("editor.pro.upgrade_button",t,"Upgrade to Pro")}
      </a>
    </div>
  `}function c(t,e){return r.qy`
    <div
      style="
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 20px;
        border-radius: 12px;
        background: var(--secondary-background-color);
        border: 1px dashed var(--divider-color);
      "
    >
      <ha-icon
        icon="mdi:lock"
        style="color: var(--primary-color); --mdc-icon-size: 28px;"
      ></ha-icon>
      <div style="min-width: 0;">
        <div style="font-weight: 700; color: var(--primary-text-color);">${e}</div>
        <div style="font-size: 12px; color: var(--secondary-text-color);">
          ${(0,n.kg)("editor.pro.feature_locked",t,"Pro Feature")}
        </div>
      </div>
    </div>
  `}}};