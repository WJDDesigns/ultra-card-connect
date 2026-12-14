export const __webpack_esm_ids__=[7503];export const __webpack_esm_modules__={7977(t,e,i){i.d(e,{L:()=>l});var n=i(2618),o=i(3307),r=i(935),a=i(585);function c(t,e){const i=t[e];return"string"==typeof i?i:""}i(3534);class l extends o.m{constructor(){super(...arguments),this.kitControlSelectors=[".uc-kit-ctl"],this._kitTicks=new Set}kitTick(t,e){this._kitTicks.has(t)||(this._kitTicks.add(t),setTimeout(()=>{this._kitTicks.delete(t),this.triggerPreviewUpdate(!1,!0)},e))}renderLookSection(t,e,i,o,a=""){const l=(n,o,r,a)=>this.renderColorField(o,r,e,c(t,n),a,t=>{i({[n]:t}),this.triggerPreviewUpdate()});return this.renderSettingsSection((0,r.kg)("editor.uc_kit.colors",o,"Colors"),(0,r.kg)("editor.uc_kit.colors_desc",o,"Leave a colour empty to follow your Home Assistant theme."),[],n.qy`
        ${l("active_color",(0,r.kg)("editor.uc_kit.active_color",o,"Accent color"),(0,r.kg)("editor.uc_kit.active_color_desc",o,"Used for active states and buttons."),"var(--primary-color)")}
        ${l("text_color",(0,r.kg)("editor.uc_kit.text_color",o,"Text color"),"","var(--primary-text-color)")}
        ${l("secondary_text_color",(0,r.kg)("editor.uc_kit.secondary_text_color",o,"Secondary text color"),"","var(--secondary-text-color)")}
        ${l("card_background_color",(0,r.kg)("editor.uc_kit.card_bg",o,"Card background"),"","var(--card-background-color)")}
        ${a}
      `)}kitColor(t,e,i,n,o,r,a){return this.renderColorField(i,n,r,c(t,e),o,t=>{a({[e]:t}),this.triggerPreviewUpdate()})}renderKitPane(t,e,i,o,r){var c,s;const d=t,u=(0,a.s1)(t),h=this.buildStyleString(this.buildDesignStyles(t,e)),g=this.getHoverEffectClass(t),v=r.entity,_=(null===(c=d.tap_action)||void 0===c?void 0:c.action)?Object.assign(Object.assign({},d.tap_action),v?{entity:v}:{}):v?{action:"more-info",entity:v}:{action:"nothing"},p=this.createGestureHandlers(t.id,{tap_action:_,hold_action:d.hold_action,double_tap_action:d.double_tap_action,entity:v||"",module:t},e,i,this.kitControlSelectors);return n.qy`
      <style>
        ${l.kitStyles()}
      </style>
      <div
        class="uc-kit-pane ${r.className} ${g}"
        data-uc-role="pane"
        style="padding:${null!==(s=r.padding)&&void 0!==s?s:"16px"};border-radius:var(--uc-r-12, 12px);background:${u.bg};color:${u.text};--uc-kit-accent:${u.accent};--uc-kit-bg:${u.bg};--uc-kit-text:${u.text};--uc-kit-secondary:${u.secondary};${h}"
        @pointerdown=${p.onPointerDown}
        @pointermove=${p.onPointerMove}
        @pointerup=${p.onPointerUp}
        @pointerleave=${p.onPointerLeave}
        @pointercancel=${p.onPointerCancel}
      >
        ${this.wrapWithAnimation(o,t,e)}
      </div>
    `}validate(t){const e=[];return t.id||e.push("Module ID is required"),t.type||e.push("Module type is required"),{valid:0===e.length,errors:e}}static kitStyles(){return"\n      .uc-kit-pane { box-sizing: border-box; position: relative; overflow: hidden; }\n      .uc-kit-pane * { box-sizing: border-box; }\n      .uc-kit-head { display:flex; align-items:center; gap:10px; min-width:0; }\n      .uc-kit-head ha-icon { --mdc-icon-size: 26px; flex-shrink:0; }\n      .uc-kit-title { font-weight:600; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color: var(--uc-kit-text); }\n      .uc-kit-sub { font-size:12px; color: var(--uc-kit-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n      .uc-kit-grow { flex:1; min-width:0; }\n      .uc-kit-btn {\n        display:inline-flex; align-items:center; justify-content:center; gap:6px;\n        min-height:40px; min-width:40px; padding:0 12px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background:transparent; color: var(--uc-kit-text);\n        font: inherit; font-size:13px; font-weight:600; cursor:pointer;\n        transition: background .15s ease, transform .1s ease, border-color .15s ease;\n        -webkit-tap-highlight-color: transparent;\n      }\n      .uc-kit-btn:hover { background: color-mix(in srgb, var(--uc-kit-accent) 10%, transparent); }\n      .uc-kit-btn:active { transform: scale(.96); }\n      .uc-kit-btn:focus-visible { outline:2px solid var(--uc-kit-accent); outline-offset:2px; }\n      .uc-kit-btn[disabled] { opacity:.45; cursor:not-allowed; }\n      .uc-kit-btn.primary { background: var(--uc-kit-accent); border-color: var(--uc-kit-accent); color: var(--text-primary-color, #fff); }\n      .uc-kit-btn.round { border-radius:50%; padding:0; width:44px; height:44px; }\n      .uc-kit-btn ha-icon { --mdc-icon-size:20px; }\n      .uc-kit-chip {\n        display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius: var(--uc-r-16, 16px);\n        font-size:12px; font-weight:600; border:1px solid var(--divider-color); color: var(--uc-kit-secondary);\n        background: transparent; white-space:nowrap;\n      }\n      .uc-kit-chip ha-icon { --mdc-icon-size:14px; }\n      button.uc-kit-chip { cursor:pointer; font-family:inherit; min-height:32px; }\n      .uc-kit-chip.active { color: color-mix(in srgb, var(--uc-kit-accent) calc(100% - var(--uc-ink-shade, 0%)), #000); border-color: var(--uc-kit-accent); background: color-mix(in srgb, var(--uc-kit-accent) 14%, transparent); }\n      .uc-kit-row { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }\n      .uc-kit-muted { color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty { display:flex; flex-direction:column; align-items:center; gap:6px; padding:18px 8px; text-align:center; color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty ha-icon { --mdc-icon-size:34px; color: var(--uc-kit-accent); opacity:.8; }\n      .uc-kit-input {\n        flex:1; min-width:0; min-height:40px; padding:8px 14px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background: var(--secondary-background-color, rgba(127,127,127,.08));\n        color: var(--uc-kit-text); font: inherit; font-size:14px; outline:none;\n      }\n      .uc-kit-input:focus { border-color: var(--uc-kit-accent); }\n      .uc-kit-section-label { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color: var(--uc-kit-secondary); margin: 12px 0 6px; }\n      @keyframes uc-kit-pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }\n      @keyframes uc-kit-spin { to { transform: rotate(360deg); } }\n      .uc-kit-spin { animation: uc-kit-spin 1s linear infinite; }\n      @media (prefers-reduced-motion: reduce) {\n        .uc-kit-pane *, .uc-kit-pane *::before, .uc-kit-pane *::after { animation: none !important; transition: none !important; }\n      }\n    "}getStyles(){return`${l.kitStyles()}\n      ${o.m.getSliderStyles()}`}}},2775(t,e,i){i.d(e,{UltraVehicleModule:()=>$});var n=i(2618),o=i(9957),r=i(382);const a=t=>"string"==typeof t?t.trim():"number"==typeof t?String(t):"",c=t=>Array.isArray(t)?t.filter(t=>t&&"object"==typeof t):[],l=t=>"boolean"==typeof t?t:void 0;let s=0;const d=t=>`${t}_${Date.now().toString(36)}${(s++).toString(36)}`;function u(t){var e;const i=a(t.on_click_action)||a(t.single_click_action),n=a(t.entity);switch(i){case"toggle":return{action:"toggle",entity:n};case"more-info":return{action:"more-info",entity:n};case"navigate":{const e=a(t.navigation_path)||a(t.single_navigation_path);return e?{action:"navigate",navigation_path:e}:void 0}case"url":{const e=a(t.url)||a(t.single_url);return e?{action:"url",url_path:e}:void 0}case"call-service":case"perform-action":{const i=a(t.service)||a(t.single_service);if(!i)return;let n=null!==(e=t.service_data)&&void 0!==e?e:t.single_service_data;if("string"==typeof n)try{n=r.Ay.load(n)}catch(t){n=void 0}return{action:"perform-action",perform_action:i,service:i,service_data:n&&"object"==typeof n?n:void 0}}case"none":return{action:"nothing"};default:return}}function h(t,e,i){return"upload"!==t&&"url"!==t&&""!==t||!e?"entity"===t&&i?{image_entity:i}:{}:{image:e}}function g(t){for(const e of Object.keys(t))void 0===t[e]&&delete t[e];return t}var v=i(935),_=i(7907),p=i(7977),m=i(585);const y=[{key:"range_entity",domains:["sensor"],keywords:["range","autonomy","remaining_distance"]},{key:"charging_entity",domains:["binary_sensor","sensor"],keywords:["charging_state","charging","charge_state","charger","plugged"],deviceClasses:["battery_charging"]},{key:"charger_power_entity",domains:["sensor"],keywords:["charger_power","charging_power","charge_power","charge_rate"]},{key:"charge_limit_entity",domains:["number"],keywords:["charge_limit","charge_target","target_soc","soc_limit","max_charge","charging_limit"]},{key:"charge_switch_entity",domains:["switch","button"],keywords:["charge","charger","charging"]},{key:"lock_entity",domains:["lock"],keywords:["door","lock",""]},{key:"climate_entity",domains:["climate"],keywords:["climate","hvac",""]},{key:"location_entity",domains:["device_tracker"],keywords:["location","position",""]},{key:"odometer_entity",domains:["sensor"],keywords:["odometer","mileage","total_distance"]},{key:"doors_entity",domains:["binary_sensor"],keywords:["doors","door"],deviceClasses:["door"]},{key:"time_to_full_entity",domains:["sensor"],keywords:["time_to_full","time_to_charge","charge_time","charging_time","remaining_charge"]}];function k(t,e,i=!1){const n=e.battery_entity||"";if(!t||!n)return{};const o={};for(const r of y){if(!i&&e[r.key])continue;const a=(0,m.c5)(t,n,r.domains,r.keywords,r.deviceClasses||[]);a&&(o[r.key]=a)}return o}const f=new Set(["on","open","opening","closing","unlocked","unlocking","home","true","charging","active","heat","cool","heat_cool","auto","dry","fan_only","detected","playing"]);function b(t,e){if(null===t)return!1;const i=t.toLowerCase();return e.split(",").map(t=>t.trim().toLowerCase()).filter(Boolean).includes(i)}function w(t,e){var i;if(!e)return"";const n=null===(i=t.states)||void 0===i?void 0:i[e];if(!n)return"";const o=t.formatEntityState;if("function"==typeof o)try{const t=o(n);if(t)return t}catch(t){}const r=(0,m.Z_)(t,e),a=(0,m.uF)(t,e);return null!==r?`${Math.round(10*r)/10}${a?` ${a}`:""}`:String(n.state).replace(/_/g," ")}function x(t,e){var i,n;if(!e)return"";const o=null===(i=t.states)||void 0===i?void 0:i[e];if(!o)return"";const r=null===(n=o.attributes)||void 0===n?void 0:n.entity_picture;if(r)return r;if(e.startsWith("camera."))return`/api/camera_proxy/${e}`;const a=String(o.state||"");return/^(https?:|\/|media-source:)/.test(a)?a:""}class $ extends p.L{constructor(){super(),this.metadata={type:"vehicle",title:"Vehicle",description:"Car or EV status: battery or fuel, range, charging with a charge limit, lock, climate and location",author:"WJD Designs",version:"1.0.0",icon:"mdi:car-electric",category:"interactive",tags:["vehicle","car","ev","tesla","charging","battery","range","fuel","interactive"]},this._pendingLimit=new Map,this._importText=new Map,this._importResult=new Map,this.kitControlSelectors=[".uc-kit-ctl",".uc-veh-ctl"]}createDefault(t,e){return{id:t||this.generateId("vehicle"),type:"vehicle",name:"",icon:"",image:"",battery_entity:"",layout:"standard",show_image:!0,show_range:!0,show_charge_limit:!0,show_controls:!0,show_details:!0,tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}renderGeneralTab(t,e,i,o){var r,a,c;const l=t,s=(null===(r=null==e?void 0:e.locale)||void 0===r?void 0:r.language)||"en",d=t=>{o(t),this.triggerPreviewUpdate()},u=(t,i,n,o)=>({title:i,description:n,hass:e,data:{[t]:l[t]||""},schema:[{name:t,selector:{entity:{domain:o}}}],onChange:e=>{var i,n;return d({[t]:null!==(n=null===(i=e.detail.value)||void 0===i?void 0:i[t])&&void 0!==n?n:""})}}),h=k(e,l,!1),g=Object.keys(h).length>0,_=(t,i,n,o)=>this.renderFieldSection(t,"",e,{entity:i||""},[{name:"entity",selector:{entity:n?{domain:n}:{}}}],t=>{var e,i;return o(null!==(i=null===(e=t.detail.value)||void 0===e?void 0:e.entity)&&void 0!==i?i:"")}),p=(t,i,n)=>this.renderFieldSection(t,"",e,{v:i||""},[this.textField("v")],t=>{var e,i;return n(null!==(i=null===(e=t.detail.value)||void 0===e?void 0:e.v)&&void 0!==i?i:"")});return n.qy`
      ${this.injectUcFormStyles()}
      <div class="module-general-settings">
        <div data-uc-start-collapsed>${this._renderImportSection(l,s,d)}</div>
        ${this.renderSettingsSection((0,v.kg)("editor.vehicle.car_section",s,"Car"),(0,v.kg)("editor.vehicle.car_section_desc",s,"Pick the battery (or fuel) level sensor. Range, charging, lock and the rest fill in from the same car."),[{title:(0,v.kg)("editor.vehicle.battery_entity",s,"Battery or fuel level"),description:(0,v.kg)("editor.vehicle.battery_entity_desc",s,"A sensor in percent, e.g. sensor.model_y_battery."),hass:e,data:{battery_entity:l.battery_entity||""},schema:[{name:"battery_entity",selector:{entity:{domain:["sensor","number"]}}}],onChange:t=>{var i,n;const o=null!==(n=null===(i=t.detail.value)||void 0===i?void 0:i.battery_entity)&&void 0!==n?n:"";d(Object.assign({battery_entity:o},k(e,Object.assign(Object.assign({},l),{battery_entity:o}),!1)))}},{title:(0,v.kg)("editor.vehicle.name",s,"Name"),description:(0,v.kg)("editor.vehicle.name_desc",s,"Leave blank to use the car name."),hass:e,data:{name:l.name||""},schema:[this.textField("name")],onChange:t=>{var e,i;return d({name:null!==(i=null===(e=t.detail.value)||void 0===e?void 0:e.name)&&void 0!==i?i:""})}}],g?n.qy`<button
                class="uc-kit-btn"
                style="margin-top:4px;"
                @click=${()=>d(h)}
              >
                <ha-icon icon="mdi:auto-fix"></ha-icon>
                ${(0,v.kg)("editor.vehicle.autofill",s,"Fill in from the same car")}
              </button>`:"")}
        ${this.renderIconField((0,v.kg)("editor.vehicle.icon",s,"Icon"),(0,v.kg)("editor.vehicle.icon_desc",s,"Shown when there is no picture."),e,l.icon||"",t=>d({icon:t}))}
        ${this.renderFileField((0,v.kg)("editor.vehicle.image",s,"Car picture"),(0,v.kg)("editor.vehicle.image_desc",s,"Optional photo or render of your car (transparent PNG looks best)."),e,l.image||"",t=>d({image:t}))}
        ${this.renderSettingsSection((0,v.kg)("editor.vehicle.picture_more",s,"More picture options"),"",[{title:(0,v.kg)("editor.vehicle.image_entity",s,"Picture from an entity"),description:(0,v.kg)("editor.vehicle.image_entity_desc",s,"Used when no picture is uploaded, e.g. an image or camera entity from your car integration."),hass:e,data:{image_entity:l.image_entity||""},schema:[{name:"image_entity",selector:{entity:{}}}],onChange:t=>{var e,i;return d({image_entity:null!==(i=null===(e=t.detail.value)||void 0===e?void 0:e.image_entity)&&void 0!==i?i:""})}}],n.qy`
            ${this.renderSliderField((0,v.kg)("editor.vehicle.image_width",s,"Picture width"),"",null!==(a=l.image_width)&&void 0!==a?a:100,100,20,100,5,t=>d({image_width:t}),"%")}
            <div class="field-title" style="margin-top:8px;">
              ${(0,v.kg)("editor.vehicle.state_images",s,"Pictures by state")}
            </div>
            <div class="field-description">
              ${(0,v.kg)("editor.vehicle.state_images_desc",s,"Swap the picture while an entity is in a state, e.g. charging or a door open. Several states can be separated with commas. The first match wins.")}
            </div>
            ${this._listEditor(l.state_images||[],t=>d({state_images:t}),(t,i)=>n.qy`
                ${_((0,v.kg)("editor.vehicle.when_entity",s,"When this entity"),t.entity,void 0,t=>i({entity:t}))}
                ${p((0,v.kg)("editor.vehicle.is_state",s,"Is in state"),t.state,t=>i({state:t}))}
                ${this.renderFileField((0,v.kg)("editor.vehicle.show_picture",s,"Show this picture"),"",e,t.image||"",t=>i({image:t}))}
                ${_((0,v.kg)("editor.vehicle.or_picture_entity",s,"Or a picture from an entity"),t.image_entity,void 0,t=>i({image_entity:t}))}
              `,t=>t.entity?`${(0,m.Rs)(e,t.entity)} = ${t.state||"…"}`:"",()=>({id:(0,m.e3)("img"),entity:l.charging_entity||"",state:"on"}),(0,v.kg)("editor.vehicle.add_state_image",s,"Add state picture"),s)}
          `)}
        ${this.renderSettingsSection((0,v.kg)("editor.vehicle.links_section",s,"Linked entities"),(0,v.kg)("editor.vehicle.links_section_desc",s,"All optional. Anything left empty is simply not shown."),[u("range_entity",(0,v.kg)("editor.vehicle.range",s,"Range"),"",["sensor"]),u("charging_entity",(0,v.kg)("editor.vehicle.charging",s,"Charging state"),(0,v.kg)("editor.vehicle.charging_desc",s,'On, or a state like "charging".'),["binary_sensor","sensor","switch"]),u("charger_power_entity",(0,v.kg)("editor.vehicle.charger_power",s,"Charging power"),"",["sensor"]),u("charge_limit_entity",(0,v.kg)("editor.vehicle.charge_limit",s,"Charge limit"),(0,v.kg)("editor.vehicle.charge_limit_desc",s,"A number entity; drag the marker on the bar to change it."),["number","input_number"]),u("charge_switch_entity",(0,v.kg)("editor.vehicle.charge_switch",s,"Start / stop charging"),"",["switch","button","input_boolean"]),u("time_to_full_entity",(0,v.kg)("editor.vehicle.time_to_full",s,"Time to full"),"",["sensor"]),u("car_state_entity",(0,v.kg)("editor.vehicle.car_state",s,"Car state"),(0,v.kg)("editor.vehicle.car_state_desc",s,"Shown under the name, e.g. Parked or Driving."),["sensor","binary_sensor","device_tracker","input_select","select"]),u("lock_entity",(0,v.kg)("editor.vehicle.lock",s,"Lock"),"",["lock"]),u("climate_entity",(0,v.kg)("editor.vehicle.climate",s,"Climate"),"",["climate","switch"]),u("location_entity",(0,v.kg)("editor.vehicle.location",s,"Location"),"",["device_tracker","sensor"]),u("odometer_entity",(0,v.kg)("editor.vehicle.odometer",s,"Odometer"),"",["sensor"]),u("doors_entity",(0,v.kg)("editor.vehicle.doors",s,"Doors"),"",["binary_sensor","sensor"])])}
        ${this.renderSegmentedField((0,v.kg)("editor.vehicle.layout",s,"Layout"),"",l.layout||"standard",[{value:"standard",label:(0,v.kg)("editor.vehicle.layout_standard",s,"Standard")},{value:"side",label:(0,v.kg)("editor.vehicle.layout_side",s,"Side by side")},{value:"compact",label:(0,v.kg)("editor.vehicle.layout_compact",s,"Compact")}],t=>d({layout:t}))}
        ${this.renderSettingsSection((0,v.kg)("editor.vehicle.display_section",s,"Display"),"",[["show_image",(0,v.kg)("editor.vehicle.show_image",s,"Show picture")],["show_range",(0,v.kg)("editor.vehicle.show_range",s,"Show range")],["show_charge_limit",(0,v.kg)("editor.vehicle.show_charge_limit",s,"Show charge limit")],["show_controls",(0,v.kg)("editor.vehicle.show_controls",s,"Show lock, climate and charge buttons")],["show_details",(0,v.kg)("editor.vehicle.show_details",s,"Show odometer, power and doors")]].map(([t,i])=>({title:i,description:"",hass:e,data:{[t]:!1!==l[t]},schema:[this.booleanField(t)],onChange:e=>{var i;return d({[t]:null===(i=e.detail.value)||void 0===i?void 0:i[t]})}})))}
        ${this.renderSettingsSection((0,v.kg)("editor.vehicle.bars_section",s,"Extra bars"),(0,v.kg)("editor.vehicle.bars_section_desc",s,"More progress bars under the battery, e.g. fuel, a second battery or tyre pressure."),[],this._listEditor(l.bars||[],t=>d({bars:t}),(t,i)=>n.qy`
              ${_((0,v.kg)("editor.vehicle.bar_entity",s,"Value (percent)"),t.entity,void 0,t=>i({entity:t}))}
              ${p((0,v.kg)("editor.vehicle.bar_label",s,"Label"),t.label,t=>i({label:t}))}
              ${this.renderIconField((0,v.kg)("editor.vehicle.icon",s,"Icon"),"",e,t.icon||"",t=>i({icon:t}))}
              ${this.renderSegmentedField((0,v.kg)("editor.vehicle.bar_percent",s,"Percent from"),"",t.percentage_type||"entity",[{value:"entity",label:(0,v.kg)("editor.vehicle.bar_percent_entity",s,"The value")},{value:"difference",label:(0,v.kg)("editor.vehicle.bar_percent_diff",s,"Amount ÷ total")}],t=>i({percentage_type:t}))}
              ${"difference"===t.percentage_type?n.qy`${_((0,v.kg)("editor.vehicle.bar_amount",s,"Amount"),t.amount_entity,void 0,t=>i({amount_entity:t}))}
                  ${_((0,v.kg)("editor.vehicle.bar_total",s,"Total"),t.total_entity,void 0,t=>i({total_entity:t}))}`:""}
              ${_((0,v.kg)("editor.vehicle.bar_limit",s,"Limit marker"),t.limit_entity,["number","input_number","sensor"],t=>i({limit_entity:t}))}
              ${_((0,v.kg)("editor.vehicle.bar_left",s,"Left value"),t.left_entity,void 0,t=>i({left_entity:t}))}
              ${p((0,v.kg)("editor.vehicle.bar_left_title",s,"Left title"),t.left_title,t=>i({left_title:t}))}
              ${_((0,v.kg)("editor.vehicle.bar_right",s,"Right value"),t.right_entity,void 0,t=>i({right_entity:t}))}
              ${p((0,v.kg)("editor.vehicle.bar_right_title",s,"Right title"),t.right_title,t=>i({right_title:t}))}
              ${this.renderSegmentedField((0,v.kg)("editor.vehicle.bar_size",s,"Thickness"),"",t.size||"regular",[{value:"thin",label:(0,v.kg)("editor.vehicle.bar_thin",s,"Thin")},{value:"regular",label:(0,v.kg)("editor.vehicle.bar_regular",s,"Regular")},{value:"thick",label:(0,v.kg)("editor.vehicle.bar_thick",s,"Thick")}],t=>i({size:t}))}
              ${this.renderFieldSection((0,v.kg)("editor.vehicle.bar_gradient",s,"Color by level"),(0,v.kg)("editor.vehicle.bar_gradient_desc",s,"Uses the battery colors (red, orange, green)."),e,{gradient:!!t.gradient},[this.booleanField("gradient")],t=>{var e;return i({gradient:!!(null===(e=t.detail.value)||void 0===e?void 0:e.gradient)})})}
              ${t.gradient?"":this.renderColorField((0,v.kg)("editor.vehicle.bar_color",s,"Bar color"),"",e,t.color||"","",t=>i({color:t}))}
              ${this.renderFieldSection((0,v.kg)("editor.vehicle.bar_show_pct",s,"Show percent"),"",e,{show_percentage:!1!==t.show_percentage},[this.booleanField("show_percentage")],t=>{var e;return i({show_percentage:!!(null===(e=t.detail.value)||void 0===e?void 0:e.show_percentage)})})}
            `,t=>t.label||(t.entity?(0,m.Rs)(e,t.entity):""),()=>({id:(0,m.e3)("bar"),entity:""}),(0,v.kg)("editor.vehicle.add_bar",s,"Add bar"),s))}
        ${this.renderSettingsSection((0,v.kg)("editor.vehicle.icons_section",s,"Status icons"),(0,v.kg)("editor.vehicle.icons_section_desc",s,"A row of icons that light up when active, e.g. doors, windows, trunk, sentry mode or tyre warnings. Tap one to run its action."),[],n.qy`
            ${this._listEditor(l.icons||[],t=>d({icons:t}),(t,i)=>n.qy`
                ${_((0,v.kg)("editor.vehicle.icon_entity",s,"Entity"),t.entity,void 0,t=>i({entity:t}))}
                ${p((0,v.kg)("editor.vehicle.name",s,"Name"),t.name,t=>i({name:t}))}
                ${this.renderIconField((0,v.kg)("editor.vehicle.icon_inactive",s,"Icon"),"",e,t.icon||"",t=>i({icon:t}))}
                ${this.renderIconField((0,v.kg)("editor.vehicle.icon_active",s,"Icon when active"),"",e,t.icon_active||"",t=>i({icon_active:t}))}
                ${p((0,v.kg)("editor.vehicle.active_state",s,"Active when state is (optional)"),t.active_state,t=>i({active_state:t}))}
                ${this.renderColorField((0,v.kg)("editor.vehicle.color",s,"Color"),"",e,t.color||"","",t=>i({color:t}))}
                ${this.renderColorField((0,v.kg)("editor.vehicle.color_active",s,"Color when active"),"",e,t.color_active||"","",t=>i({color_active:t}))}
                ${this.renderFieldSection((0,v.kg)("editor.vehicle.show_name",s,"Show name"),"",e,{show_name:!1!==t.show_name},[this.booleanField("show_name")],t=>{var e;return i({show_name:!!(null===(e=t.detail.value)||void 0===e?void 0:e.show_name)})})}
                ${this.renderFieldSection((0,v.kg)("editor.vehicle.show_state",s,"Show state"),"",e,{show_state:!!t.show_state},[this.booleanField("show_state")],t=>{var e;return i({show_state:!!(null===(e=t.detail.value)||void 0===e?void 0:e.show_state)})})}
                ${this.renderFieldSection((0,v.kg)("editor.vehicle.icon_tap",s,"Tap action"),(0,v.kg)("editor.vehicle.icon_tap_desc",s,"Default opens the entity details."),e,{tap_action:t.tap_action||{action:"default"}},[{name:"tap_action",selector:{ui_action:{}}}],t=>{var e;return i({tap_action:null===(e=t.detail.value)||void 0===e?void 0:e.tap_action})})}
              `,t=>t.name||(t.entity?(0,m.Rs)(e,t.entity):""),()=>({id:(0,m.e3)("icon"),entity:""}),(0,v.kg)("editor.vehicle.add_icon",s,"Add icon"),s)}
            ${this.renderSliderField((0,v.kg)("editor.vehicle.icon_columns",s,"Icons per row (0 = auto)"),"",null!==(c=l.icon_columns)&&void 0!==c?c:0,0,0,8,1,t=>d({icon_columns:t}),"")}
          `)}
        ${this.renderSettingsSection((0,v.kg)("editor.vehicle.info_section",s,"Extra info"),(0,v.kg)("editor.vehicle.info_section_desc",s,"More values shown as chips with the details, e.g. tyre pressure or inside temperature."),[],this._listEditor(l.info_entities||[],t=>d({info_entities:t}),(t,i)=>n.qy`
              ${_((0,v.kg)("editor.vehicle.icon_entity",s,"Entity"),t.entity,void 0,t=>i({entity:t}))}
              ${p((0,v.kg)("editor.vehicle.name",s,"Name"),t.name,t=>i({name:t}))}
              ${this.renderIconField((0,v.kg)("editor.vehicle.icon",s,"Icon"),"",e,t.icon||"",t=>i({icon:t}))}
            `,t=>t.name||(t.entity?(0,m.Rs)(e,t.entity):""),()=>({id:(0,m.e3)("info"),entity:""}),(0,v.kg)("editor.vehicle.add_info",s,"Add info"),s))}
        ${this.renderLookSection(l,e,o,s,n.qy`
            ${this.kitColor(l,"charging_color",(0,v.kg)("editor.vehicle.charging_color",s,"Charging color"),"","#2196F3",e,o)}
            ${this.kitColor(l,"battery_color_high",(0,v.kg)("editor.vehicle.battery_high",s,"Battery high"),"","#4CAF50",e,o)}
            ${this.kitColor(l,"battery_color_medium",(0,v.kg)("editor.vehicle.battery_medium",s,"Battery medium"),"","#FF9800",e,o)}
            ${this.kitColor(l,"battery_color_low",(0,v.kg)("editor.vehicle.battery_low",s,"Battery low"),"","#F44336",e,o)}
          `)}
      </div>
    `}_listEditor(t,e,i,o,r,a,c){const l=(i,n)=>{const o=i+n;if(o<0||o>=t.length)return;const r=t.slice();[r[i],r[o]]=[r[o],r[i]],e(r)};return n.qy`
      ${t.map((r,s)=>n.qy`${this.renderConditionalFieldsGroup(`${s+1}. ${o(r)||a}`,n.qy`
            ${i(r,(i=>n=>e(t.map((t,e)=>e===i?Object.assign(Object.assign({},t),n):t)))(s))}
            <div class="uc-kit-row">
              <button class="uc-kit-btn" ?disabled=${0===s} @click=${()=>l(s,-1)}>
                <ha-icon icon="mdi:arrow-up"></ha-icon>${(0,v.kg)("editor.uc_kit.move_up",c,"Up")}
              </button>
              <button class="uc-kit-btn" ?disabled=${s===t.length-1} @click=${()=>l(s,1)}>
                <ha-icon icon="mdi:arrow-down"></ha-icon>${(0,v.kg)("editor.uc_kit.move_down",c,"Down")}
              </button>
              <button class="uc-kit-btn" @click=${()=>e(t.filter((t,e)=>e!==s))}>
                <ha-icon icon="mdi:delete-outline"></ha-icon>${(0,v.kg)("editor.uc_kit.remove",c,"Remove")}
              </button>
            </div>
          `)}`)}
      <div class="uc-kit-row" style="margin:8px 0 4px;">
        <button class="uc-kit-btn" @click=${()=>e([...t,r()])}>
          <ha-icon icon="mdi:plus"></ha-icon>${a}
        </button>
      </div>
    `}_renderImportSection(t,e,i){const o=this._importResult.get(t.id);return this.renderSettingsSection((0,v.kg)("editor.vehicle.import_section",e,"Import from Ultra Vehicle Card"),(0,v.kg)("editor.vehicle.import_section_desc",e,"Paste the YAML of an Ultra Vehicle Card (from its code editor) to bring over its entities, picture, bars, icons and info."),[],n.qy`
        <textarea
          class="uc-veh-import"
          rows="5"
          spellcheck="false"
          placeholder="type: custom:ultra-vehicle-card"
          .value=${this._importText.get(t.id)||""}
          @input=${e=>this._importText.set(t.id,e.target.value)}
        ></textarea>
        <div class="uc-kit-row" style="margin-top:8px;align-items:center;">
          <button
            class="uc-kit-btn primary"
            @click=${()=>{var n,o,s;const _=function(t){if(!t||!t.trim())return null;let e;try{e=r.Ay.load(t)}catch(t){return null}if(Array.isArray(e)&&(e=e.find(t=>t&&"object"==typeof t)),!e||"object"!=typeof e)return null;const i=e;return a(i.type).includes("ultra-vehicle-card")||"battery_level_entity"in i||"bars"in i||"icon_rows"in i||"vehicle_image_type"in i?i:null}(this._importText.get(t.id)||"");if(!_)return this._importResult.set(t.id,{ok:!1,text:(0,v.kg)("editor.vehicle.import_failed",e,"That does not look like an Ultra Vehicle Card config. Copy it from the card code editor and try again.")}),this.triggerPreviewUpdate(!0),void i({});const p=function(t){const e={},i=(t,i)=>{void 0!==i&&""!==i&&(e[t]=i)};i("name",a(t.title));const n=a(t.vehicle_image_type);"none"===n&&(e.show_image=!1);const o=h(n,a(t.vehicle_image),a(t.vehicle_image_entity));i("image",o.image),i("image_entity",o.image_entity);const r=Number(t.vehicle_image_width);Number.isFinite(r)&&r>0&&(e.image_width=Math.min(100,Math.round(r))),i("battery_entity",a(t.battery_level_entity)),i("range_entity",a(t.battery_range_entity)),i("charging_entity",a(t.charging_status_entity)),i("charge_limit_entity",a(t.charge_limit_entity)),i("location_entity",a(t.location_entity)),i("odometer_entity",a(t.mileage_entity)),i("car_state_entity",a(t.car_state_entity)),!1===l(t.show_battery_range)&&(e.show_range=!1),!1===l(t.show_charge_limit)&&(e.show_charge_limit=!1);const s=a(t.layout_type);"double"!==s&&"half_full"!==s&&"full_half"!==s||(e.layout="side");const v=[];for(const i of c(t.bars)){const t=a(i.entity);if(!t)continue;if(!e.battery_entity){e.battery_entity=t,!e.range_entity&&a(i.left_entity)&&(e.range_entity=a(i.left_entity)),!e.charge_limit_entity&&a(i.limit_entity)&&(e.charge_limit_entity=a(i.limit_entity));continue}if(t===e.battery_entity)continue;const n=a(i.bar_size),o={id:d("bar"),entity:t,left_entity:a(i.left_entity)||void 0,left_title:a(i.left_title)||void 0,right_entity:a(i.right_entity)||void 0,right_title:a(i.right_title)||void 0,limit_entity:a(i.limit_entity)||void 0,color:a(i.bar_color)||void 0,gradient:l(i.use_gradient)||void 0,size:"thin"===n?"thin":"thick"===n||"thiccc"===n?"thick":void 0,show_percentage:l(i.show_percentage)};"difference"===a(i.percentage_type)&&(o.percentage_type="difference",o.amount_entity=a(i.percentage_amount_entity)||void 0,o.total_entity=a(i.percentage_total_entity)||void 0),v.push(g(o))}v.length&&(e.bars=v);const _=[];for(const i of c(t.icon_rows)){for(const t of c(i.icons)){const e=a(t.entity);e&&_.push(g({id:d("icon"),entity:e,name:a(t.name)||void 0,icon:a(t.icon_inactive)||void 0,icon_active:a(t.icon_active)||void 0,color:a(t.color_inactive)||void 0,color_active:a(t.color_active)||void 0,active_state:a(t.active_state)||void 0,show_name:l(t.show_name),show_state:l(t.show_state),tap_action:u(t)}))}const t=Number(i.columns);!e.icon_columns&&Number.isFinite(t)&&t>0&&(e.icon_columns=t)}_.length&&(e.icons=_);const p=[];for(const e of c(t.info_rows))for(const t of c(e.info_entities)){const e=a(t.entity);e&&p.push(g({id:d("info"),entity:e,name:a(t.name)||void 0,icon:a(t.icon)||void 0}))}p.length&&(e.info_entities=p);const m=[],y=(t,e,i,n,o)=>{const r=h(i,n,o);t&&e&&(r.image||r.image_entity)&&m.push(g(Object.assign({id:d("img"),entity:t,state:e},r)))};y(a(t.action_entity),a(t.action_state),a(t.action_image_type),a(t.action_image),a(t.action_image_entity));const k=c(t.action_images).slice().sort((t,e)=>(Number(t.priority)||0)-(Number(e.priority)||0));for(const t of k)y(a(t.entity),a(t.state),a(t.image_type),a(t.image),a(t.image_entity));for(const e of c(t.images))"hide"!==a(e.conditional_type)&&y(a(e.conditional_entity),a(e.conditional_state),a(e.image_type),a(e.image),a(e.image_entity));return m.length&&(e.state_images=m),e}(_),m=((null===(n=p.bars)||void 0===n?void 0:n.length)||0)+((null===(o=p.icons)||void 0===o?void 0:o.length)||0)+((null===(s=p.info_entities)||void 0===s?void 0:s.length)||0);this._importText.delete(t.id),this._importResult.set(t.id,{ok:!0,text:(0,v.kg)("editor.vehicle.import_done",e,"Imported. {n} bars, icons and info items were added.").replace("{n}",String(m))}),i(p)}}
          >
            <ha-icon icon="mdi:import"></ha-icon>${(0,v.kg)("editor.vehicle.import_button",e,"Import")}
          </button>
          ${o?n.qy`<span style="font-size:13px;color:${o.ok?"var(--success-color, #4CAF50)":"var(--error-color, #F44336)"};"
                >${o.text}</span
              >`:""}
        </div>
        <style>
          .uc-veh-import {
            width: 100%;
            box-sizing: border-box;
            font-family: var(--code-font-family, monospace);
            font-size: 12px;
            padding: 8px;
            border-radius: 8px;
            border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.4));
            background: var(--code-editor-background-color, var(--secondary-background-color));
            color: var(--primary-text-color);
            resize: vertical;
          }
        </style>
      `)}renderPreview(t,e,i,o){var r,a,c,l,s,d,u,h,g,p,y;const k=t,f=(null===(r=null==e?void 0:e.locale)||void 0===r?void 0:r.language)||"en",$=this.resolveEntity(k.battery_entity,i)||k.battery_entity||"";if(!$||!(null===(a=null==e?void 0:e.states)||void 0===a?void 0:a[$]))return this.renderGradientErrorState((0,v.kg)("editor.vehicle.config_needed",f,"Pick your car"),(0,v.kg)("editor.vehicle.config_needed_desc",f,"Choose its battery or fuel level sensor in the General tab"),"mdi:car-electric");const S=(0,m.s1)(k),C=(0,m.Z_)(e,$),F=function(t){if(!t)return!1;const e=t.toLowerCase();return"on"===e||"charging"===e||"true"===e||"starting"===e}((0,m.c1)(e,k.charging_entity)),q=k.charging_color||"#2196F3",M=F?q:(0,m.nj)(C,k),z=(null===(c=k.name)||void 0===c?void 0:c.trim())||this._carName(e,$),P="compact"===k.layout,T="side"===k.layout,L=!1!==k.show_image?function(t,e){for(const i of e.state_images||[]){if(!i.entity||!i.state)continue;if(!b((0,m.c1)(t,i.entity),i.state))continue;const e=i.image?(0,_.VG)(t,i.image):x(t,i.image_entity);if(e)return e}if(e.image)return(0,_.VG)(t,e.image);const i=x(t,e.image_entity);return i?(0,_.VG)(t,i):""}(e,k):"",j=Math.max(20,Math.min(100,null!==(l=k.image_width)&&void 0!==l?l:100)),A=!1!==k.show_range?(0,m.Z_)(e,k.range_entity):null,I=(0,m.uF)(e,k.range_entity)||"km",N=!1!==k.show_charge_limit?k.charge_limit_entity:void 0,U=N&&(null===(s=e.states[N])||void 0===s?void 0:s.attributes)||{};let D=N?(0,m.Z_)(e,N):null;const E=N?this._pendingLimit.get(N):void 0;E&&Date.now()-E.ts<6e3&&E.value!==D?D=E.value:N&&this._pendingLimit.delete(N);const R=this._locationLabel(e,k.location_entity,f),O=[w(e,k.car_state_entity),F?(0,v.kg)("editor.vehicle.status_charging",f,"Charging"):"off"===(0,m.c1)(e,k.charging_entity)&&k.charging_entity?(0,v.kg)("editor.vehicle.status_not_charging",f,"Not charging"):"",R].filter(Boolean).join(" · "),Z=L?n.qy`<img
            class="uc-veh-img"
            src=${L}
            alt=""
            loading="lazy"
            style=${P?"":`width:${j}%;`}
          />`:n.qy`<ha-icon
            icon=${k.icon||(F?"mdi:car-electric":"mdi:car")}
            style="color:${F?q:S.accent};--mdc-icon-size:${P?26:30}px;"
          ></ha-icon>`,V=n.qy`
      <div class="uc-veh-bar ${F?"charging":""}" style="--uc-veh-fill:${M};">
        <div class="uc-veh-fill" style="width:${Math.max(0,Math.min(100,null!=C?C:0))}%;"></div>
        ${null!==D?n.qy`<div class="uc-veh-limit" style="left:${Math.max(0,Math.min(100,D))}%;" title="${(0,v.kg)("editor.vehicle.charge_limit",f,"Charge limit")} ${Math.round(D)}%"></div>`:n.s6}
      </div>
    `,B=n.qy`<span class="uc-veh-pct">${null===C?"—":Math.round(C)}<small>%</small></span>`,G=n.qy`
      <div class="uc-kit-head">
        <div class="uc-kit-grow">
          <div class="uc-kit-title" style="font-size:17px;">${z}</div>
          ${O?n.qy`<div class="uc-kit-sub" style="color:${F?(0,m.Pw)(q):S.secondary};">
                ${F?n.qy`<ha-icon icon="mdi:lightning-bolt" class="uc-veh-bolt" style="--mdc-icon-size:14px;vertical-align:-2px;"></ha-icon>`:n.s6}
                ${O}
              </div>`:n.s6}
        </div>
        ${L||T?n.s6:Z}
      </div>
    `,K=n.qy`
      <div class="uc-veh-main">
        <div>
          ${B} ${null!==A?n.qy`<span class="uc-veh-range">${Math.round(A)} ${I}</span>`:n.s6}
        </div>
        <ha-icon icon=${(0,m.tf)(C,F)} style="color:${M};--mdc-icon-size:22px;"></ha-icon>
      </div>
      ${V}
    `,W=N&&null!==D?n.qy`<div class="uc-veh-ctl uc-veh-limit-row">
            <span class="uc-kit-muted">${(0,v.kg)("editor.vehicle.charge_limit",f,"Charge limit")}</span>
            <input
              type="range"
              class="uc-veh-slider"
              style="--p:${Math.max(0,Math.min(100,(D-Number(null!==(d=U.min)&&void 0!==d?d:50))/Math.max(1,Number(null!==(u=U.max)&&void 0!==u?u:100)-Number(null!==(h=U.min)&&void 0!==h?h:50))*100))}%"
              aria-label=${(0,v.kg)("editor.vehicle.charge_limit",f,"Charge limit")}
              min=${String(null!==(g=U.min)&&void 0!==g?g:50)}
              max=${String(null!==(p=U.max)&&void 0!==p?p:100)}
              step=${String(null!==(y=U.step)&&void 0!==y?y:1)}
              .value=${String(Math.round(D))}
              @click=${t=>t.stopPropagation()}
              @change=${t=>{t.stopPropagation();const i=Number(t.target.value);this._pendingLimit.set(N,{value:i,ts:Date.now()});const n=N.split(".")[0]||"number";e.callService(n,"set_value",{entity_id:N,value:i}),this.triggerPreviewUpdate()}}
            />
            <strong>${Math.round(D)}%</strong>
          </div>`:n.s6,H=P?n.qy`
          <div class="uc-kit-head">
            ${Z}
            <div class="uc-kit-grow">
              <div class="uc-kit-title">${z}</div>
              <div style="margin-top:6px;">${V}</div>
            </div>
            <div style="text-align:right;flex-shrink:0;">
              ${B}
              ${null!==A?n.qy`<div class="uc-kit-sub">${Math.round(A)} ${I}</div>`:n.s6}
            </div>
          </div>
        `:n.qy`
          ${T?n.s6:G}
          ${T?n.qy`<div class="uc-veh-side">
                <div class="uc-veh-side-pic">
                  ${L?Z:n.qy`<ha-icon
                        icon=${k.icon||(F?"mdi:car-electric":"mdi:car")}
                        style="color:${F?q:S.accent};--mdc-icon-size:64px;"
                      ></ha-icon>`}
                </div>
                <div class="uc-veh-side-info">${G} ${K}</div>
              </div>`:n.qy`${L?n.qy`<div class="uc-veh-hero">${Z}</div>`:n.s6} ${K}`}
          ${W}
          ${!1!==k.show_controls?this._renderControls(k,e,f,F,S.accent):n.s6}
          ${this._renderBars(k,e,S.accent)}
          ${this._renderIcons(k,e,i,S)}
          ${!1!==k.show_details?this._renderDetails(k,e,f):n.s6}
        `;return this.renderKitPane(t,e,i,H,{className:"uc-vehicle",entity:$,padding:P?"12px 14px":"16px"})}_carName(t,e){const i=(0,m.Rs)(t,e);return i.replace(/\s*(battery( level)?|state of charge|soc|fuel( level)?)$/i,"").trim()||i}_locationLabel(t,e,i){const n=(0,m.c1)(t,e);return n?"home"===n?(0,v.kg)("editor.vehicle.at_home",i,"Home"):"not_home"===n?(0,v.kg)("editor.vehicle.away",i,"Away"):n.replace(/_/g," "):""}_renderControls(t,e,i,o,r){const a=[],c=(0,m.c1)(e,t.lock_entity);if(t.lock_entity&&c){const o="locked"===c;a.push(n.qy`<button
        class="uc-kit-btn uc-veh-ctl ${o?"":"primary"}"
        @click=${i=>{i.stopPropagation(),(0,m.gK)(i.currentTarget),e.callService("lock",o?"unlock":"lock",{entity_id:t.lock_entity})}}
      >
        <ha-icon icon=${o?"mdi:lock":"mdi:lock-open-variant"}></ha-icon>
        ${o?(0,v.kg)("editor.vehicle.locked",i,"Locked"):(0,v.kg)("editor.vehicle.unlocked",i,"Unlocked")}
      </button>`)}const l=(0,m.c1)(e,t.climate_entity);if(t.climate_entity&&l){const o="off"!==l,r=t.climate_entity.split(".")[0]||"climate";a.push(n.qy`<button
        class="uc-kit-btn uc-veh-ctl ${o?"primary":""}"
        @click=${i=>{i.stopPropagation(),(0,m.gK)(i.currentTarget),e.callService(r,o?"turn_off":"turn_on",{entity_id:t.climate_entity})}}
      >
        <ha-icon icon="mdi:fan"></ha-icon>
        ${(0,v.kg)("editor.vehicle.climate",i,"Climate")}
      </button>`)}if(t.charge_switch_entity&&e.states[t.charge_switch_entity]){const r=t.charge_switch_entity,c=r.split(".")[0]||"switch",l="button"===c?o:"on"===(0,m.c1)(e,r);a.push(n.qy`<button
        class="uc-kit-btn uc-veh-ctl ${l?"primary":""}"
        style=${l?`background:${t.charging_color||"#2196F3"};border-color:${t.charging_color||"#2196F3"};`:""}
        @click=${t=>{t.stopPropagation(),(0,m.gK)(t.currentTarget),"button"===c?e.callService("button","press",{entity_id:r}):e.callService(c,l?"turn_off":"turn_on",{entity_id:r})}}
      >
        <ha-icon icon=${l?"mdi:ev-plug-type2":"mdi:ev-station"}></ha-icon>
        ${l?(0,v.kg)("editor.vehicle.stop_charging",i,"Stop charging"):(0,v.kg)("editor.vehicle.start_charging",i,"Start charging")}
      </button>`)}return a.length?n.qy`<div class="uc-kit-row" style="margin-top:14px;--uc-kit-accent:${r};">${a}</div>`:n.s6}_renderBars(t,e,i){const o=(t.bars||[]).filter(t=>{var i;return t.entity&&(null===(i=e.states)||void 0===i?void 0:i[t.entity])});return o.length?n.qy`<div class="uc-veh-bars">
      ${o.map(o=>{const r=function(t,e){if("difference"===e.percentage_type){const i=(0,m.Z_)(t,e.amount_entity||e.entity),n=(0,m.Z_)(t,e.total_entity);return null!==i&&n?Math.max(0,Math.min(100,i/n*100)):null}const i=(0,m.Z_)(t,e.entity);return null===i?null:Math.max(0,Math.min(100,i))}(e,o),a=o.gradient?(0,m.nj)(r,t):o.color||i,c=o.limit_entity?(0,m.Z_)(e,o.limit_entity):null,l=o.label||(0,m.Rs)(e,o.entity),s="thin"===o.size?6:"thick"===o.size?18:10,d=(t,i)=>t||i?n.qy`<span class="uc-veh-bar-side">
                ${i?n.qy`<span class="uc-kit-muted">${i}</span>`:n.s6}
                ${t?n.qy`<strong>${w(e,t)}</strong>`:n.s6}
              </span>`:n.qy`<span></span>`;return n.qy`<div
          class="uc-veh-xbar uc-veh-ctl"
          @click=${t=>{t.stopPropagation(),(0,m.Sw)(t.currentTarget,o.entity)}}
        >
          <div class="uc-veh-xbar-top">
            <span>${o.icon?n.qy`<ha-icon icon=${o.icon} style="--mdc-icon-size:16px;color:${a};"></ha-icon>`:n.s6}${l}</span>
            ${!1!==o.show_percentage&&null!==r?n.qy`<strong>${Math.round(r)}%</strong>`:n.s6}
          </div>
          <div class="uc-veh-bar" style="--uc-veh-fill:${a};height:${s}px;border-radius:${s/2}px;">
            <div class="uc-veh-fill" style="width:${null!=r?r:0}%;border-radius:${s/2}px;"></div>
            ${null!==c?n.qy`<div class="uc-veh-limit" style="left:${Math.max(0,Math.min(100,c))}%;"></div>`:n.s6}
          </div>
          ${o.left_entity||o.left_title||o.right_entity||o.right_title?n.qy`<div class="uc-veh-xbar-bottom">${d(o.left_entity,o.left_title)}${d(o.right_entity,o.right_title)}</div>`:n.s6}
        </div>`})}
    </div>`:n.s6}_renderIcons(t,e,i,r){const a=(t.icons||[]).filter(t=>t.entity);if(!a.length)return n.s6;const c=t.icon_columns&&t.icon_columns>0?t.icon_columns:0,l=c?`grid-template-columns:repeat(${c}, minmax(0, 1fr));`:"grid-template-columns:repeat(auto-fit, minmax(64px, 1fr));";return n.qy`<div class="uc-veh-icons" style=${l}>
      ${a.map(t=>{var a,c;const l=(v=(0,m.c1)(e,t.entity),_=t.active_state,null!==v&&(_&&_.trim()?b(v,_):f.has(v.toLowerCase()))),s=null===(a=e.states)||void 0===a?void 0:a[t.entity],d=(null===(c=null==s?void 0:s.attributes)||void 0===c?void 0:c.icon)||"mdi:circle-outline",u=l?t.icon_active||t.icon||d:t.icon||d,h=l?t.color_active||r.accent:t.color||r.secondary,g=t.name||(0,m.Rs)(e,t.entity);var v,_;return n.qy`<button
          class="uc-veh-icon uc-veh-ctl ${l?"active":""}"
          style="--uc-veh-icon-color:${h};"
          title=${g}
          aria-label=${g}
          @click=${n=>{n.stopPropagation(),(0,m.gK)(n.currentTarget);const r=t.tap_action;r&&"default"!==r.action&&"more-info"!==r.action?"nothing"!==r.action&&o.K.handleAction(Object.assign(Object.assign({},r),{entity:r.entity||t.entity}),e,n.currentTarget,i,t.entity):(0,m.Sw)(n.currentTarget,t.entity)}}
        >
          <span class="uc-veh-icon-dot"><ha-icon icon=${u}></ha-icon></span>
          ${!1!==t.show_name?n.qy`<span class="uc-veh-icon-name">${g}</span>`:n.s6}
          ${t.show_state?n.qy`<span class="uc-veh-icon-state">${w(e,t.entity)}</span>`:n.s6}
        </button>`})}
    </div>`}_renderDetails(t,e,i){var o,r,a;const c=[],l=(t,e,i)=>n.qy`<button
        class="uc-kit-chip uc-veh-ctl"
        @click=${t=>{t.stopPropagation(),(0,m.Sw)(t.currentTarget,i)}}
      >
        <ha-icon icon=${t}></ha-icon>${e}
      </button>`,s=t=>{const i=(0,m.Z_)(e,t),n=(0,m.uF)(e,t);return null===i?(0,m.c1)(e,t):`${Math.round(10*i)/10}${n?` ${n}`:""}`};if(t.charger_power_entity&&s(t.charger_power_entity)&&c.push(l("mdi:flash",s(t.charger_power_entity),t.charger_power_entity)),t.time_to_full_entity&&s(t.time_to_full_entity)&&c.push(l("mdi:timer-sand",s(t.time_to_full_entity),t.time_to_full_entity)),t.odometer_entity&&null!==(0,m.Z_)(e,t.odometer_entity)){const n=(0,m.Z_)(e,t.odometer_entity);c.push(l("mdi:counter",`${Math.round(n).toLocaleString(i)} ${(0,m.uF)(e,t.odometer_entity)}`.trim(),t.odometer_entity))}const d=(0,m.c1)(e,t.doors_entity);if(t.doors_entity&&d){const e="on"===d||"open"===d;c.push(l(e?"mdi:car-door":"mdi:car-door-lock",e?(0,v.kg)("editor.vehicle.doors_open",i,"Door open"):(0,v.kg)("editor.vehicle.doors_closed",i,"Doors closed"),t.doors_entity))}for(const i of t.info_entities||[]){if(!i.entity||!(null===(o=e.states)||void 0===o?void 0:o[i.entity]))continue;const t=w(e,i.entity),n=i.icon||(null===(a=null===(r=e.states[i.entity])||void 0===r?void 0:r.attributes)||void 0===a?void 0:a.icon)||"mdi:information-outline";c.push(l(n,i.name?`${i.name}: ${t}`:t,i.entity))}return c.length?n.qy`<div class="uc-kit-row" style="margin-top:10px;">${c}</div>`:n.s6}getRuntimeEntityIds(t){const e=t;return[e.battery_entity,e.range_entity,e.charging_entity,e.charger_power_entity,e.charge_limit_entity,e.charge_switch_entity,e.lock_entity,e.climate_entity,e.location_entity,e.odometer_entity,e.doors_entity,e.time_to_full_entity,e.car_state_entity,e.image_entity,...(e.state_images||[]).flatMap(t=>[t.entity,t.image_entity]),...(e.bars||[]).flatMap(t=>[t.entity,t.limit_entity,t.left_entity,t.right_entity,t.amount_entity,t.total_entity]),...(e.icons||[]).map(t=>t.entity),...(e.info_entities||[]).map(t=>t.entity)].filter(t=>!!t)}getStyles(){return`${super.getStyles()}\n      .uc-veh-img { width:100%; max-height:150px; object-fit:contain; display:block; margin:0 auto; }\n      .uc-veh-side { display:grid; grid-template-columns: minmax(0, 45%) minmax(0, 1fr); gap:14px; align-items:center; }\n      .uc-veh-side-pic { display:flex; align-items:center; justify-content:center; min-width:0; }\n      .uc-veh-side-pic .uc-veh-img { max-height:170px; }\n      .uc-veh-side-info { min-width:0; }\n      .uc-veh-bars { display:flex; flex-direction:column; gap:12px; margin-top:14px; }\n      .uc-veh-xbar { cursor:pointer; }\n      .uc-veh-xbar-top, .uc-veh-xbar-bottom { display:flex; justify-content:space-between; align-items:center; gap:8px; font-size:13px; }\n      .uc-veh-xbar-top { margin-bottom:6px; color: var(--uc-kit-text); }\n      .uc-veh-xbar-top span { display:inline-flex; align-items:center; gap:6px; min-width:0; }\n      .uc-veh-xbar-bottom { margin-top:6px; }\n      .uc-veh-bar-side { display:inline-flex; gap:6px; align-items:baseline; }\n      .uc-veh-bar-side:last-child { text-align:right; }\n      .uc-veh-icons { display:grid; gap:8px; margin-top:14px; }\n      .uc-veh-icon { display:flex; flex-direction:column; align-items:center; gap:4px; padding:6px 2px; border:none; background:none;\n        cursor:pointer; color: var(--uc-kit-text); font: inherit; border-radius:12px; min-width:0; }\n      .uc-veh-icon:focus-visible { outline:2px solid var(--uc-kit-accent); outline-offset:2px; }\n      .uc-veh-icon-dot { width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center;\n        color: var(--uc-veh-icon-color); background: color-mix(in srgb, var(--uc-veh-icon-color) 14%, transparent); transition: background .2s, color .2s; }\n      .uc-veh-icon.active .uc-veh-icon-dot { background: color-mix(in srgb, var(--uc-veh-icon-color) 26%, transparent); }\n      .uc-veh-icon-dot ha-icon { --mdc-icon-size:22px; }\n      .uc-veh-icon-name { font-size:11px; line-height:1.2; text-align:center; max-width:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n      .uc-veh-icon-state { font-size:11px; color: var(--uc-kit-secondary); text-align:center; }\n      .uc-kit-head .uc-veh-img { width:56px; height:40px; max-height:40px; }\n      .uc-veh-hero { margin:8px 0 4px; }\n      .uc-veh-main { display:flex; align-items:flex-end; justify-content:space-between; margin:10px 0 8px; }\n      .uc-veh-pct { font-size:34px; font-weight:700; line-height:1; color: var(--uc-kit-text); }\n      .uc-veh-pct small { font-size:15px; font-weight:600; color: var(--uc-kit-secondary); margin-left:2px; }\n      .uc-kit-head .uc-veh-pct { font-size:22px; }\n      .uc-veh-range { margin-left:10px; font-size:15px; font-weight:600; color: var(--uc-kit-secondary); }\n      .uc-veh-bar { position:relative; height:12px; border-radius:6px; background: rgba(127,127,127,.2); overflow:visible; }\n      .uc-veh-fill { position:absolute; inset:0 auto 0 0; border-radius:6px; background: var(--uc-veh-fill); transition: width .6s ease; }\n      .uc-veh-bar.charging .uc-veh-fill {\n        background-image: linear-gradient(110deg, transparent 0 30%, rgba(255,255,255,.35) 45%, transparent 60%);\n        background-color: var(--uc-veh-fill); background-size: 200% 100%;\n        animation: uc-veh-flow 1.8s linear infinite;\n      }\n      @keyframes uc-veh-flow { from { background-position: 200% 0; } to { background-position: -200% 0; } }\n      .uc-veh-limit { position:absolute; top:-4px; bottom:-4px; width:3px; margin-left:-1.5px; border-radius:2px; background: var(--uc-kit-text); opacity:.75; }\n      .uc-veh-bolt { animation: uc-kit-pulse 1.6s ease-in-out infinite; }\n      .uc-veh-limit-row { display:flex; align-items:center; gap:10px; margin-top:12px; font-size:13px; }\n      .uc-veh-slider { flex:1; height:6px; -webkit-appearance:none; appearance:none; border-radius:4px; background: linear-gradient(to right, var(--uc-kit-accent) var(--p, 0%), rgba(127,127,127,.25) var(--p, 0%)); outline:none; cursor:pointer; }\n      .uc-veh-slider::-webkit-slider-thumb { -webkit-appearance:none; appearance:none; width:20px; height:20px; border-radius:50%; background: var(--uc-kit-accent); border:2px solid var(--uc-kit-bg); box-shadow:0 1px 4px rgba(0,0,0,.3); }\n      .uc-veh-slider::-moz-range-thumb { width:20px; height:20px; border-radius:50%; background: var(--uc-kit-accent); border:2px solid var(--uc-kit-bg); }\n      .uc-veh-slider:focus-visible { outline:2px solid var(--uc-kit-accent); outline-offset:2px; }\n    `}}},585(t,e,i){i.d(e,{KW:()=>p,MM:()=>o,Pw:()=>g,Rs:()=>u,Sw:()=>k,UF:()=>a,Z_:()=>s,c1:()=>l,c5:()=>c,e3:()=>y,ei:()=>m,gK:()=>b,nj:()=>v,pU:()=>r,s1:()=>f,tf:()=>_,uF:()=>d,uq:()=>h});var n=i(935);function o(t){return(null==t?void 0:t.entities)||{}}function r(t,e){var i;return(null===(i=o(t)[e])||void 0===i?void 0:i.platform)||""}function a(t,e){var i;if(!t||!e)return[];const n=o(t),r=null===(i=n[e])||void 0===i?void 0:i.device_id;return r?Object.keys(n).filter(i=>{var o,a;return i!==e&&(null===(o=n[i])||void 0===o?void 0:o.device_id)===r&&!!(null===(a=t.states)||void 0===a?void 0:a[i])}):[]}function c(t,e,i,n,r=[]){if(!t)return;const c=a(t,e).filter(t=>i.includes(t.split(".")[0]||"")),l=o(t);for(const t of n){const e=c.find(e=>{var i;const n=(null===(i=l[e])||void 0===i?void 0:i.translation_key)||"";return e.toLowerCase().includes(t)||n.toLowerCase().includes(t)});if(e)return e}if(r.length){const e=c.find(e=>{var i,n;return r.includes(String((null===(n=null===(i=t.states[e])||void 0===i?void 0:i.attributes)||void 0===n?void 0:n.device_class)||""))});if(e)return e}}function l(t,e){var i;if(!t||!e)return null;const n=null===(i=t.states)||void 0===i?void 0:i[e];return n&&"unavailable"!==n.state&&"unknown"!==n.state?n.state:null}function s(t,e){const i=l(t,e);if(null===i)return null;const n=Number(String(i).replace(",","."));return Number.isFinite(n)?n:null}function d(t,e){var i,n,o;return t&&e?String((null===(o=null===(n=null===(i=t.states)||void 0===i?void 0:i[e])||void 0===n?void 0:n.attributes)||void 0===o?void 0:o.unit_of_measurement)||""):""}function u(t,e){var i,n,o;const r=null===(o=null===(n=null===(i=null==t?void 0:t.states)||void 0===i?void 0:i[e])||void 0===n?void 0:n.attributes)||void 0===o?void 0:o.friendly_name;return"string"==typeof r&&r.trim()?r.trim():(e.split(".").pop()||e).replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase())}function h(t,e=14){return t?/^#[0-9a-f]{6}$/i.test(t)?`${t}${Math.round(e/100*255).toString(16).padStart(2,"0")}`:`color-mix(in srgb, ${t} ${e}%, transparent)`:"transparent"}function g(t){return t?`color-mix(in srgb, ${t} calc(100% - var(--uc-ink-shade, 0%)), #000)`:t}function v(t,e){var i,n;if(null===t)return"var(--secondary-text-color)";const o=null!==(i=e.battery_threshold_low)&&void 0!==i?i:20,r=null!==(n=e.battery_threshold_medium)&&void 0!==n?n:50;return t<=o?e.battery_color_low||"#F44336":t<=r?e.battery_color_medium||"#FF9800":e.battery_color_high||"#4CAF50"}function _(t,e=!1){if(null===t)return"mdi:battery-unknown";const i=Math.max(10,Math.min(100,10*Math.round(t/10)));return e?i>=100?"mdi:battery-charging-100":`mdi:battery-charging-${i}`:i>=100?"mdi:battery":`mdi:battery-${i}`}function p(t,e,i=Date.now()){const o=Math.max(0,i-t),r=Math.floor(o/6e4);if(r<1)return(0,n.kg)("editor.uc_kit.just_now",e,"just now");if(r<60)return(0,n.kg)("editor.uc_kit.min_ago",e,"{n} min ago").replace("{n}",String(r));const a=Math.floor(r/60);if(a<24)return(0,n.kg)("editor.uc_kit.hours_ago",e,"{n} h ago").replace("{n}",String(a));const c=Math.floor(a/24);return(0,n.kg)("editor.uc_kit.days_ago",e,"{n} days ago").replace("{n}",String(c))}function m(t,e){var i,n;const o=String((null===(i=null==e?void 0:e.locale)||void 0===i?void 0:i.time_format)||"language"),r=(null===(n=null==e?void 0:e.locale)||void 0===n?void 0:n.language)||"en",a={hour:"numeric",minute:"2-digit"};"12"===o&&(a.hour12=!0),"24"===o&&(a.hour12=!1);try{return t.toLocaleTimeString(r,a)}catch(e){return t.toLocaleTimeString(void 0,a)}}function y(t){return`${t}_${Math.random().toString(36).slice(2,9)}`}function k(t,e){if(!e)return;const i=new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0});(t||window).dispatchEvent(i)}function f(t){return{accent:t.active_color||"var(--primary-color)",text:t.text_color||"var(--primary-text-color)",secondary:t.secondary_text_color||"var(--secondary-text-color)",bg:t.card_background_color||"var(--uc-pane-bg, var(--card-background-color))"}}function b(t,e="light"){const i=new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0});(t||window).dispatchEvent(i)}}};