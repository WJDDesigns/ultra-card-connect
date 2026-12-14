export const __webpack_esm_ids__=[9984];export const __webpack_esm_modules__={7458(e,t,i){i.d(t,{UltraDetectionEventsModule:()=>m});var n=i(2618),r=i(935),o=i(3488),a=i(7977),s=i(585);const c={person:"mdi:account",car:"mdi:car",truck:"mdi:truck",bus:"mdi:bus",motorcycle:"mdi:motorbike",bicycle:"mdi:bicycle",dog:"mdi:dog",cat:"mdi:cat",bird:"mdi:bird",horse:"mdi:horse",package:"mdi:package-variant-closed",face:"mdi:face-recognition",license_plate:"mdi:card-text-outline",motion:"mdi:motion-sensor",animal:"mdi:paw",vehicle:"mdi:car"};function l(e){return c[e.toLowerCase()]||"mdi:eye-outline"}function d(e){const t=(0,s.MM)(e);return Object.keys(t).some(e=>{var i;return"frigate"===(null===(i=t[e])||void 0===i?void 0:i.platform)})}const u=/(person|people|human|car|vehicle|dog|cat|animal|package|parcel|bird|bicycle)/i;function p(e,t){return(null==e?void 0:e.states)?Object.keys(e.states).filter(e=>e.startsWith("binary_sensor.")).filter(t=>{var i,n;const r=String((null===(n=null===(i=e.states[t])||void 0===i?void 0:i.attributes)||void 0===n?void 0:n.device_class)||"");return("occupancy"===r||"motion"===r||"presence"===r)&&u.test(t)}).slice(0,8).map(i=>{const n=(0,s.UF)(e,i),r=n.find(e=>e.startsWith("image.")&&u.test(e))||n.find(e=>e.startsWith("camera."))||"";return{id:t(),entity:i,image_entity:r}}):[]}function v(e,t,i=Date.now()){var n;const r=(t.labels||[]).map(e=>e.toLowerCase()).filter(Boolean),o=(t.cameras||[]).map(e=>e.toLowerCase()).filter(Boolean),a=t.hours&&t.hours>0?i-3600*t.hours*1e3:0;return e.filter(e=>!r.length||r.includes((e.label.split(":")[0]||"").trim().toLowerCase())).filter(e=>!o.length||o.includes(e.camera.toLowerCase())).filter(e=>e.start>=a).sort((e,t)=>t.start-e.start).slice(0,Math.max(1,null!==(n=t.max)&&void 0!==n?n:12))}const g=new class{constructor(){this._cache=new Map}frigate(e,t,i,n,r=3e4){var o,a;const s=JSON.stringify([t,i.cameras||[],i.labels||[],i.hours||0,i.limit]);let c=this._cache.get(s);if(c||(c={events:[],fetchedAt:0,loading:!1,error:null},this._cache.set(s,c)),!c.loading&&Date.now()-c.fetchedAt>r){const r=c;r.loading=!0;const s={type:"frigate/events/get",instance_id:t||"frigate",limit:i.limit,decode_json:!0};(null===(o=i.cameras)||void 0===o?void 0:o.length)&&(s.cameras=i.cameras),(null===(a=i.labels)||void 0===a?void 0:a.length)&&(s.labels=i.labels),i.hours&&i.hours>0&&(s.after=Math.floor(Date.now()/1e3-3600*i.hours)),e.callWS(s).then(e=>{const i="string"==typeof e?JSON.parse(e):e;r.events=function(e,t){const i=`/api/frigate/${encodeURIComponent(t||"frigate")}/notifications`;return e.filter(e=>e&&e.id&&e.camera&&e.label).map(e=>{var t,n,r,o,a;const s=Array.isArray(e.sub_label)?e.sub_label[0]:e.sub_label,c=null!==(a=null!==(r=null!==(t=e.top_score)&&void 0!==t?t:null===(n=e.data)||void 0===n?void 0:n.top_score)&&void 0!==r?r:null===(o=e.data)||void 0===o?void 0:o.score)&&void 0!==a?a:null;return{id:e.id,label:s?`${e.label}: ${s}`:e.label,camera:e.camera,start:Math.round(1e3*e.start_time),end:e.end_time?Math.round(1e3*e.end_time):null,score:"number"==typeof c?c:null,thumbnail:`${i}/${e.id}/thumbnail.jpg`,snapshot:!1===e.has_snapshot?`${i}/${e.id}/thumbnail.jpg`:`${i}/${e.id}/snapshot.jpg`,clip:e.has_clip?`${i}/${e.id}/clip.mp4`:null}})}(Array.isArray(i)?i:[],t),r.error=null}).catch(e=>{r.error=String((null==e?void 0:e.message)||e||"error")}).finally(()=>{r.loading=!1,r.fetchedAt=Date.now(),n()})}return c}};var h=i(2502);class m extends a.L{constructor(){super(...arguments),this.metadata={type:"detection_events",title:"Detection Events",description:'Latest person, car, animal and package detections with snapshots, "last seen" times and clips',author:"WJD Designs",version:"1.0.0",icon:"mdi:cctv",category:"content",tags:["pro","premium","frigate","detection","events","person","camera","security","snapshots","clips"]},this._viewer=null,this._refreshTimers=new Map,this._signing=new Set}createDefault(e,t){const i=d(t);return{id:e||this.generateId("detection_events"),type:"detection_events",title:"",show_title:!1,source:"auto",frigate_instance:"frigate",cameras:[],labels:[],sensors:i?[]:p(t,()=>(0,s.e3)("det")),max_events:6,hours:24,layout:"grid",show_label:!0,show_time:!0,show_camera:!0,tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}_mode(e,t){return"frigate"===e.source||"sensors"===e.source?e.source:d(t)?"frigate":"sensors"}renderGeneralTab(e,t,i,a){var c,l,d;const u=e,p=(null===(c=null==t?void 0:t.locale)||void 0===c?void 0:c.language)||"en";if(!(0,o.gf)(t))return(0,o.b5)(p,(0,r.kg)("editor.detection_events.pro_description",p,'Detection Events is a Pro feature: the latest people, cars, animals and packages your cameras saw, with snapshots, clips and "last seen" times.'));const v=e=>{a(e),this.triggerPreviewUpdate()},g=this._mode(u,t),h=u.sensors||[],m=(e,t)=>v({sensors:h.map((i,n)=>n===e?Object.assign(Object.assign({},i),t):i)});return n.qy`
      ${this.injectUcFormStyles()}
      <div class="module-general-settings">
        ${this.renderSegmentedField((0,r.kg)("editor.detection_events.source",p,"Source"),(0,r.kg)("editor.detection_events.source_desc",p,"Automatic uses Frigate when it is installed, otherwise your detection sensors."),u.source||"auto",[{value:"auto",label:(0,r.kg)("editor.detection_events.source_auto",p,"Automatic")},{value:"frigate",label:"Frigate"},{value:"sensors",label:(0,r.kg)("editor.detection_events.source_sensors",p,"Sensors")}],e=>v({source:e}))}
        ${"frigate"===g?this.renderSettingsSection((0,r.kg)("editor.detection_events.frigate_section",p,"Frigate"),"",[{title:(0,r.kg)("editor.detection_events.instance",p,"Frigate instance id"),description:(0,r.kg)("editor.detection_events.instance_desc",p,'Usually "frigate".'),hass:t,data:{frigate_instance:u.frigate_instance||"frigate"},schema:[this.textField("frigate_instance")],onChange:e=>{var t;return v({frigate_instance:(null===(t=e.detail.value)||void 0===t?void 0:t.frigate_instance)||"frigate"})}}],n.qy`
                ${this.renderChipListField((0,r.kg)("editor.detection_events.cameras",p,"Cameras"),(0,r.kg)("editor.detection_events.cameras_desc",p,"Frigate camera names. Empty shows every camera."),t,u.cameras||[],e=>v({cameras:e}),{mode:"free-text",placeholder:"front_door"})}
                ${this.renderChipListField((0,r.kg)("editor.detection_events.labels",p,"Objects"),(0,r.kg)("editor.detection_events.labels_desc",p,"e.g. person, car, package. Empty shows everything."),t,u.labels||[],e=>v({labels:e}),{mode:"free-text",placeholder:"person"})}
              `):this.renderSettingsSection((0,r.kg)("editor.detection_events.sensors_section",p,"Detection sensors"),(0,r.kg)("editor.detection_events.sensors_section_desc",p,"A sensor that turns on when something is seen, and a camera or image entity for the picture."),[],n.qy`
                ${h.map((e,i)=>n.qy`${this.renderConditionalFieldsGroup(e.name||e.entity||(0,r.kg)("editor.detection_events.sensor",p,"Sensor"),n.qy`
                      ${this.renderFieldSection((0,r.kg)("editor.detection_events.sensor_entity",p,"Detection sensor"),"",t,{entity:e.entity||""},[{name:"entity",selector:{entity:{domain:"binary_sensor"}}}],e=>{var t,n;return m(i,{entity:null!==(n=null===(t=e.detail.value)||void 0===t?void 0:t.entity)&&void 0!==n?n:""})})}
                      ${this.renderFieldSection((0,r.kg)("editor.detection_events.image_entity",p,"Camera or image"),"",t,{image_entity:e.image_entity||""},[{name:"image_entity",selector:{entity:{domain:["camera","image"]}}}],e=>{var t,n;return m(i,{image_entity:null!==(n=null===(t=e.detail.value)||void 0===t?void 0:t.image_entity)&&void 0!==n?n:""})})}
                      ${this.renderFieldSection((0,r.kg)("editor.detection_events.sensor_name",p,"Label"),"",t,{name:e.name||""},[this.textField("name")],e=>{var t,n;return m(i,{name:null!==(n=null===(t=e.detail.value)||void 0===t?void 0:t.name)&&void 0!==n?n:""})})}
                      <button class="uc-kit-btn" @click=${()=>v({sensors:h.filter((e,t)=>t!==i)})}>
                        <ha-icon icon="mdi:delete-outline"></ha-icon>${(0,r.kg)("editor.uc_kit.remove",p,"Remove")}
                      </button>
                    `)}`)}
                <button
                  class="uc-kit-btn"
                  style="margin-top:8px;"
                  @click=${()=>v({sensors:[...h,{id:(0,s.e3)("det"),entity:""}]})}
                >
                  <ha-icon icon="mdi:plus"></ha-icon>${(0,r.kg)("editor.detection_events.add_sensor",p,"Add sensor")}
                </button>
              `)}
        ${this.renderSegmentedField((0,r.kg)("editor.detection_events.layout",p,"Layout"),"",u.layout||"grid",[{value:"grid",label:(0,r.kg)("editor.detection_events.layout_grid",p,"Grid")},{value:"strip",label:(0,r.kg)("editor.detection_events.layout_strip",p,"Strip")},{value:"list",label:(0,r.kg)("editor.detection_events.layout_list",p,"List")}],e=>v({layout:e}))}
        ${this.renderSettingsSection((0,r.kg)("editor.detection_events.display_section",p,"Display"),"",[["show_label",(0,r.kg)("editor.detection_events.show_label",p,"Show object")],["show_time",(0,r.kg)("editor.detection_events.show_time",p,"Show time")],["show_camera",(0,r.kg)("editor.detection_events.show_camera",p,"Show camera")],["show_title",(0,r.kg)("editor.detection_events.show_title",p,"Show title")]].map(([e,i])=>({title:i,description:"",hass:t,data:{[e]:"show_title"===e?!0===u.show_title:!1!==u[e]},schema:[this.booleanField(e)],onChange:t=>{var i;return v({[e]:null===(i=t.detail.value)||void 0===i?void 0:i[e]})}})),n.qy`
            ${u.show_title?this.renderFieldSection((0,r.kg)("editor.detection_events.title",p,"Title"),"",t,{title:u.title||""},[this.textField("title")],e=>{var t,i;return v({title:null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.title)&&void 0!==i?i:""})}):""}
            ${this.renderSliderField((0,r.kg)("editor.detection_events.max_events",p,"Events to show"),"",null!==(l=u.max_events)&&void 0!==l?l:6,6,1,24,1,e=>v({max_events:e}),"")}
            ${this.renderSliderField((0,r.kg)("editor.detection_events.hours",p,"Look back"),(0,r.kg)("editor.detection_events.hours_desc",p,"Hours. 0 = no limit."),null!==(d=u.hours)&&void 0!==d?d:24,24,0,168,1,e=>v({hours:e}),"h")}
          `)}
        ${this.renderLookSection(u,t,a,p)}
      </div>
    `}_img(e,t){if(!t||!t.startsWith("/api/"))return t;return(0,h.jv)(t)||(this._signing.has(t)||(this._signing.add(t),(0,h.yD)(e,t).then(e=>{this._signing.delete(t),e&&this.triggerPreviewUpdate()})),t)}_scheduleRefresh(e){this._refreshTimers.has(e)||this._refreshTimers.set(e,setTimeout(()=>{this._refreshTimers.delete(e),this.triggerPreviewUpdate(!1,!0)},31e3))}renderPreview(e,t,i,o){var a,c;const d=e,u=(null===(a=null==t?void 0:t.locale)||void 0===a?void 0:a.language)||"en",p=this._mode(d,t),h=null!==(c=d.max_events)&&void 0!==c?c:6;let m=[],_=!1,f=null;if("frigate"===p&&"function"==typeof(null==t?void 0:t.callWS)){const e=g.frigate(t,d.frigate_instance||"frigate",{cameras:d.cameras,labels:d.labels,hours:d.hours,limit:Math.max(h,6)},()=>this.triggerPreviewUpdate());m=v(e.events,{hours:d.hours,max:h}),_=e.loading&&!e.fetchedAt,f=e.error,"ha-preview"!==o&&this._scheduleRefresh(d.id)}else if(null==t?void 0:t.states){const e=(d.sensors||[]).filter(e=>e.entity);if(!e.length)return this.renderGradientErrorState((0,r.kg)("editor.detection_events.config_needed",u,"Add a detection source"),(0,r.kg)("editor.detection_events.config_needed_desc",u,"Install Frigate, or pick detection sensors in the General tab"),"mdi:cctv");m=v(function(e,t){var i,n,r,o,a;const s=[];for(const c of t){const t=null===(i=e.states)||void 0===i?void 0:i[c.entity];if(!t)continue;const l="on"===t.state,d=Date.parse(String(t.last_changed||""));if(!l&&!Number.isFinite(d))continue;const u=c.image_entity?null===(n=e.states)||void 0===n?void 0:n[c.image_entity]:void 0,p=String((null===(r=null==u?void 0:u.attributes)||void 0===r?void 0:r.entity_picture)||""),v=c.name||String((null===(o=t.attributes)||void 0===o?void 0:o.friendly_name)||c.entity);s.push({id:c.id,label:v,camera:String((null===(a=null==u?void 0:u.attributes)||void 0===a?void 0:a.friendly_name)||""),start:l?Date.now():d,end:l?null:d,score:null,thumbnail:p,snapshot:p,clip:null,entity:c.image_entity||c.entity})}return s.sort((e,t)=>t.start-e.start)}(t,e),{hours:d.hours,max:h})}const b=(0,s.s1)(d),y=d.layout||"grid",k=d.show_title&&d.title?n.qy`<div class="uc-kit-title" style="margin-bottom:10px;">${d.title}</div>`:n.s6,x=_?n.qy`<div class="uc-kit-empty"><ha-icon class="uc-kit-spin" icon="mdi:loading"></ha-icon></div>`:f&&!m.length?n.qy`<div class="uc-kit-empty">
            <ha-icon icon="mdi:cctv-off"></ha-icon>
            ${(0,r.kg)("editor.detection_events.frigate_error",u,"Could not read Frigate events. Check the Frigate integration and instance id.")}
          </div>`:m.length?n.qy`<div class="uc-det-${y}">${m.map(e=>{const i=null===e.end&&Date.now()-e.start<6e5,o=e.label.replace(/_/g," ");return n.qy`<button
        class="uc-det-tile uc-kit-ctl"
        @click=${t=>{t.stopPropagation(),e.clip||e.snapshot.startsWith("/api/frigate")?(this._viewer={moduleId:d.id,event:e},this.triggerPreviewUpdate(!0)):e.entity&&(0,s.Sw)(t.currentTarget,e.entity)}}
      >
        <div class="uc-det-thumb">
          ${e.thumbnail?n.qy`<img src=${this._img(t,e.thumbnail)} alt=${o} loading="lazy" />`:n.qy`<ha-icon icon=${l(e.label)}></ha-icon>`}
          ${i?n.qy`<span class="uc-det-live">${(0,r.kg)("editor.detection_events.now",u,"Now")}</span>`:n.s6}
          ${e.clip?n.qy`<ha-icon class="uc-det-play" icon="mdi:play-circle"></ha-icon>`:n.s6}
        </div>
        <div class="uc-det-meta">
          ${!1!==d.show_label?n.qy`<span class="uc-det-label" style="color:color-mix(in srgb, ${b.accent} 60%, var(--primary-text-color));"><ha-icon icon=${l(e.label.split(":")[0]||"")}></ha-icon>${o}</span>`:n.s6}
          ${!1!==d.show_camera&&e.camera?n.qy`<span class="uc-kit-sub">${e.camera.replace(/_/g," ")}</span>`:n.s6}
          ${!1!==d.show_time?n.qy`<span class="uc-kit-sub" title=${(0,s.ei)(new Date(e.start),t)}>${i?(0,r.kg)("editor.detection_events.seen_now",u,"Seen now"):(0,s.KW)(e.start,u)}</span>`:n.s6}
        </div>
      </button>`})}</div>`:n.qy`<div class="uc-kit-empty">
              <ha-icon icon="mdi:shield-check-outline"></ha-icon>
              ${(0,r.kg)("editor.detection_events.none",u,"Nothing detected")}
            </div>`,w=this._viewer&&this._viewer.moduleId===d.id?n.qy`<div
            class="uc-det-viewer uc-kit-ctl"
            @click=${e=>{e.stopPropagation(),this._viewer=null,this.triggerPreviewUpdate(!0)}}
          >
            <div class="uc-det-viewer-box" @click=${e=>e.stopPropagation()}>
              ${this._viewer.event.clip?n.qy`<video src=${this._img(t,this._viewer.event.clip)} controls autoplay playsinline muted></video>`:n.qy`<img src=${this._img(t,this._viewer.event.snapshot)} alt="" />`}
              <div class="uc-kit-head" style="padding:10px 12px;">
                <ha-icon icon=${l(this._viewer.event.label.split(":")[0]||"")} style="color:${b.accent};"></ha-icon>
                <div class="uc-kit-grow">
                  <div class="uc-kit-title">${this._viewer.event.label.replace(/_/g," ")}</div>
                  <div class="uc-kit-sub">${this._viewer.event.camera.replace(/_/g," ")} · ${(0,s.ei)(new Date(this._viewer.event.start),t)}</div>
                </div>
                <button
                  class="uc-kit-btn round"
                  aria-label=${(0,r.kg)("editor.uc_kit.close",u,"Close")}
                  @click=${()=>{this._viewer=null,this.triggerPreviewUpdate(!0)}}
                >
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </div>
            </div>
          </div>`:n.s6;return this.renderKitPane(e,t,i,n.qy`${k}${x}${w}`,{className:"uc-detection-events",padding:"12px"})}getStyles(){return`${super.getStyles()}\n      .uc-det-grid { display:grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap:10px; }\n      .uc-det-strip { display:flex; gap:10px; overflow-x:auto; scroll-snap-type:x mandatory; padding-bottom:4px; }\n      .uc-det-strip .uc-det-tile { flex: 0 0 150px; scroll-snap-align:start; }\n      .uc-det-list { display:flex; flex-direction:column; gap:8px; }\n      .uc-det-list .uc-det-tile { flex-direction:row; align-items:center; }\n      .uc-det-list .uc-det-thumb { width:96px; flex-shrink:0; }\n      .uc-det-tile { display:flex; flex-direction:column; gap:6px; padding:0; border:none; background:none; color:inherit; font:inherit; text-align:left; cursor:pointer; min-width:0; }\n      .uc-det-thumb { position:relative; width:100%; aspect-ratio:16/10; border-radius:10px; overflow:hidden; background: rgba(127,127,127,.15); display:flex; align-items:center; justify-content:center; }\n      .uc-det-thumb img { width:100%; height:100%; object-fit:cover; display:block; transition: transform .25s ease; }\n      .uc-det-tile:hover .uc-det-thumb img { transform: scale(1.04); }\n      .uc-det-thumb > ha-icon { --mdc-icon-size:34px; color: var(--uc-kit-secondary); }\n      .uc-det-play { position:absolute; right:6px; bottom:6px; --mdc-icon-size:22px; color:#fff; filter: drop-shadow(0 1px 3px rgba(0,0,0,.6)); }\n      .uc-det-live { position:absolute; left:6px; top:6px; padding:2px 7px; border-radius:10px; background:color-mix(in srgb, var(--error-color, #f44336) 70%, #000); color:#fff; font-size:10px; font-weight:800; letter-spacing:.04em; text-transform:uppercase; animation: uc-kit-pulse 1.6s ease-in-out infinite; }\n      .uc-det-meta { display:flex; flex-direction:column; gap:1px; min-width:0; padding: 0 2px; }\n      .uc-det-label { display:inline-flex; align-items:center; gap:4px; font-size:13px; font-weight:700; text-transform:capitalize; }\n      .uc-det-label ha-icon { --mdc-icon-size:15px; }\n      .uc-det-viewer { position:fixed; inset:0; z-index:9999; background: rgba(0,0,0,.72); display:flex; align-items:center; justify-content:center; padding:16px; cursor:pointer; }\n      .uc-det-viewer-box { width:min(900px, 100%); border-radius:14px; overflow:hidden; background: var(--uc-kit-bg, #1c1c1c); cursor:default; color: var(--primary-text-color); }\n      .uc-det-viewer-box video, .uc-det-viewer-box img { width:100%; max-height:70vh; display:block; background:#000; object-fit:contain; }\n    `}}},7977(e,t,i){i.d(t,{L:()=>c});var n=i(2618),r=i(3307),o=i(935),a=i(585);function s(e,t){const i=e[t];return"string"==typeof i?i:""}i(3534);class c extends r.m{constructor(){super(...arguments),this.kitControlSelectors=[".uc-kit-ctl"],this._kitTicks=new Set}kitTick(e,t){this._kitTicks.has(e)||(this._kitTicks.add(e),setTimeout(()=>{this._kitTicks.delete(e),this.triggerPreviewUpdate(!1,!0)},t))}renderLookSection(e,t,i,r,a=""){const c=(n,r,o,a)=>this.renderColorField(r,o,t,s(e,n),a,e=>{i({[n]:e}),this.triggerPreviewUpdate()});return this.renderSettingsSection((0,o.kg)("editor.uc_kit.colors",r,"Colors"),(0,o.kg)("editor.uc_kit.colors_desc",r,"Leave a colour empty to follow your Home Assistant theme."),[],n.qy`
        ${c("active_color",(0,o.kg)("editor.uc_kit.active_color",r,"Accent color"),(0,o.kg)("editor.uc_kit.active_color_desc",r,"Used for active states and buttons."),"var(--primary-color)")}
        ${c("text_color",(0,o.kg)("editor.uc_kit.text_color",r,"Text color"),"","var(--primary-text-color)")}
        ${c("secondary_text_color",(0,o.kg)("editor.uc_kit.secondary_text_color",r,"Secondary text color"),"","var(--secondary-text-color)")}
        ${c("card_background_color",(0,o.kg)("editor.uc_kit.card_bg",r,"Card background"),"","var(--card-background-color)")}
        ${a}
      `)}kitColor(e,t,i,n,r,o,a){return this.renderColorField(i,n,o,s(e,t),r,e=>{a({[t]:e}),this.triggerPreviewUpdate()})}renderKitPane(e,t,i,r,o){var s,l;const d=e,u=(0,a.s1)(e),p=this.buildStyleString(this.buildDesignStyles(e,t)),v=this.getHoverEffectClass(e),g=o.entity,h=(null===(s=d.tap_action)||void 0===s?void 0:s.action)?Object.assign(Object.assign({},d.tap_action),g?{entity:g}:{}):g?{action:"more-info",entity:g}:{action:"nothing"},m=this.createGestureHandlers(e.id,{tap_action:h,hold_action:d.hold_action,double_tap_action:d.double_tap_action,entity:g||"",module:e},t,i,this.kitControlSelectors);return n.qy`
      <style>
        ${c.kitStyles()}
      </style>
      <div
        class="uc-kit-pane ${o.className} ${v}"
        data-uc-role="pane"
        style="padding:${null!==(l=o.padding)&&void 0!==l?l:"16px"};border-radius:var(--uc-r-12, 12px);background:${u.bg};color:${u.text};--uc-kit-accent:${u.accent};--uc-kit-bg:${u.bg};--uc-kit-text:${u.text};--uc-kit-secondary:${u.secondary};${p}"
        @pointerdown=${m.onPointerDown}
        @pointermove=${m.onPointerMove}
        @pointerup=${m.onPointerUp}
        @pointerleave=${m.onPointerLeave}
        @pointercancel=${m.onPointerCancel}
      >
        ${this.wrapWithAnimation(r,e,t)}
      </div>
    `}validate(e){const t=[];return e.id||t.push("Module ID is required"),e.type||t.push("Module type is required"),{valid:0===t.length,errors:t}}static kitStyles(){return"\n      .uc-kit-pane { box-sizing: border-box; position: relative; overflow: hidden; }\n      .uc-kit-pane * { box-sizing: border-box; }\n      .uc-kit-head { display:flex; align-items:center; gap:10px; min-width:0; }\n      .uc-kit-head ha-icon { --mdc-icon-size: 26px; flex-shrink:0; }\n      .uc-kit-title { font-weight:600; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color: var(--uc-kit-text); }\n      .uc-kit-sub { font-size:12px; color: var(--uc-kit-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n      .uc-kit-grow { flex:1; min-width:0; }\n      .uc-kit-btn {\n        display:inline-flex; align-items:center; justify-content:center; gap:6px;\n        min-height:40px; min-width:40px; padding:0 12px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background:transparent; color: var(--uc-kit-text);\n        font: inherit; font-size:13px; font-weight:600; cursor:pointer;\n        transition: background .15s ease, transform .1s ease, border-color .15s ease;\n        -webkit-tap-highlight-color: transparent;\n      }\n      .uc-kit-btn:hover { background: color-mix(in srgb, var(--uc-kit-accent) 10%, transparent); }\n      .uc-kit-btn:active { transform: scale(.96); }\n      .uc-kit-btn:focus-visible { outline:2px solid var(--uc-kit-accent); outline-offset:2px; }\n      .uc-kit-btn[disabled] { opacity:.45; cursor:not-allowed; }\n      .uc-kit-btn.primary { background: var(--uc-kit-accent); border-color: var(--uc-kit-accent); color: var(--text-primary-color, #fff); }\n      .uc-kit-btn.round { border-radius:50%; padding:0; width:44px; height:44px; }\n      .uc-kit-btn ha-icon { --mdc-icon-size:20px; }\n      .uc-kit-chip {\n        display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius: var(--uc-r-16, 16px);\n        font-size:12px; font-weight:600; border:1px solid var(--divider-color); color: var(--uc-kit-secondary);\n        background: transparent; white-space:nowrap;\n      }\n      .uc-kit-chip ha-icon { --mdc-icon-size:14px; }\n      button.uc-kit-chip { cursor:pointer; font-family:inherit; min-height:32px; }\n      .uc-kit-chip.active { color: color-mix(in srgb, var(--uc-kit-accent) calc(100% - var(--uc-ink-shade, 0%)), #000); border-color: var(--uc-kit-accent); background: color-mix(in srgb, var(--uc-kit-accent) 14%, transparent); }\n      .uc-kit-row { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }\n      .uc-kit-muted { color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty { display:flex; flex-direction:column; align-items:center; gap:6px; padding:18px 8px; text-align:center; color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty ha-icon { --mdc-icon-size:34px; color: var(--uc-kit-accent); opacity:.8; }\n      .uc-kit-input {\n        flex:1; min-width:0; min-height:40px; padding:8px 14px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background: var(--secondary-background-color, rgba(127,127,127,.08));\n        color: var(--uc-kit-text); font: inherit; font-size:14px; outline:none;\n      }\n      .uc-kit-input:focus { border-color: var(--uc-kit-accent); }\n      .uc-kit-section-label { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color: var(--uc-kit-secondary); margin: 12px 0 6px; }\n      @keyframes uc-kit-pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }\n      @keyframes uc-kit-spin { to { transform: rotate(360deg); } }\n      .uc-kit-spin { animation: uc-kit-spin 1s linear infinite; }\n      @media (prefers-reduced-motion: reduce) {\n        .uc-kit-pane *, .uc-kit-pane *::before, .uc-kit-pane *::after { animation: none !important; transition: none !important; }\n      }\n    "}getStyles(){return`${c.kitStyles()}\n      ${r.m.getSliderStyles()}`}}},585(e,t,i){i.d(t,{KW:()=>m,MM:()=>r,Pw:()=>v,Rs:()=>u,Sw:()=>b,UF:()=>a,Z_:()=>l,c1:()=>c,c5:()=>s,e3:()=>f,ei:()=>_,gK:()=>k,nj:()=>g,pU:()=>o,s1:()=>y,tf:()=>h,uF:()=>d,uq:()=>p});var n=i(935);function r(e){return(null==e?void 0:e.entities)||{}}function o(e,t){var i;return(null===(i=r(e)[t])||void 0===i?void 0:i.platform)||""}function a(e,t){var i;if(!e||!t)return[];const n=r(e),o=null===(i=n[t])||void 0===i?void 0:i.device_id;return o?Object.keys(n).filter(i=>{var r,a;return i!==t&&(null===(r=n[i])||void 0===r?void 0:r.device_id)===o&&!!(null===(a=e.states)||void 0===a?void 0:a[i])}):[]}function s(e,t,i,n,o=[]){if(!e)return;const s=a(e,t).filter(e=>i.includes(e.split(".")[0]||"")),c=r(e);for(const e of n){const t=s.find(t=>{var i;const n=(null===(i=c[t])||void 0===i?void 0:i.translation_key)||"";return t.toLowerCase().includes(e)||n.toLowerCase().includes(e)});if(t)return t}if(o.length){const t=s.find(t=>{var i,n;return o.includes(String((null===(n=null===(i=e.states[t])||void 0===i?void 0:i.attributes)||void 0===n?void 0:n.device_class)||""))});if(t)return t}}function c(e,t){var i;if(!e||!t)return null;const n=null===(i=e.states)||void 0===i?void 0:i[t];return n&&"unavailable"!==n.state&&"unknown"!==n.state?n.state:null}function l(e,t){const i=c(e,t);if(null===i)return null;const n=Number(String(i).replace(",","."));return Number.isFinite(n)?n:null}function d(e,t){var i,n,r;return e&&t?String((null===(r=null===(n=null===(i=e.states)||void 0===i?void 0:i[t])||void 0===n?void 0:n.attributes)||void 0===r?void 0:r.unit_of_measurement)||""):""}function u(e,t){var i,n,r;const o=null===(r=null===(n=null===(i=null==e?void 0:e.states)||void 0===i?void 0:i[t])||void 0===n?void 0:n.attributes)||void 0===r?void 0:r.friendly_name;return"string"==typeof o&&o.trim()?o.trim():(t.split(".").pop()||t).replace(/_/g," ").replace(/\b\w/g,e=>e.toUpperCase())}function p(e,t=14){return e?/^#[0-9a-f]{6}$/i.test(e)?`${e}${Math.round(t/100*255).toString(16).padStart(2,"0")}`:`color-mix(in srgb, ${e} ${t}%, transparent)`:"transparent"}function v(e){return e?`color-mix(in srgb, ${e} calc(100% - var(--uc-ink-shade, 0%)), #000)`:e}function g(e,t){var i,n;if(null===e)return"var(--secondary-text-color)";const r=null!==(i=t.battery_threshold_low)&&void 0!==i?i:20,o=null!==(n=t.battery_threshold_medium)&&void 0!==n?n:50;return e<=r?t.battery_color_low||"#F44336":e<=o?t.battery_color_medium||"#FF9800":t.battery_color_high||"#4CAF50"}function h(e,t=!1){if(null===e)return"mdi:battery-unknown";const i=Math.max(10,Math.min(100,10*Math.round(e/10)));return t?i>=100?"mdi:battery-charging-100":`mdi:battery-charging-${i}`:i>=100?"mdi:battery":`mdi:battery-${i}`}function m(e,t,i=Date.now()){const r=Math.max(0,i-e),o=Math.floor(r/6e4);if(o<1)return(0,n.kg)("editor.uc_kit.just_now",t,"just now");if(o<60)return(0,n.kg)("editor.uc_kit.min_ago",t,"{n} min ago").replace("{n}",String(o));const a=Math.floor(o/60);if(a<24)return(0,n.kg)("editor.uc_kit.hours_ago",t,"{n} h ago").replace("{n}",String(a));const s=Math.floor(a/24);return(0,n.kg)("editor.uc_kit.days_ago",t,"{n} days ago").replace("{n}",String(s))}function _(e,t){var i,n;const r=String((null===(i=null==t?void 0:t.locale)||void 0===i?void 0:i.time_format)||"language"),o=(null===(n=null==t?void 0:t.locale)||void 0===n?void 0:n.language)||"en",a={hour:"numeric",minute:"2-digit"};"12"===r&&(a.hour12=!0),"24"===r&&(a.hour12=!1);try{return e.toLocaleTimeString(o,a)}catch(t){return e.toLocaleTimeString(void 0,a)}}function f(e){return`${e}_${Math.random().toString(36).slice(2,9)}`}function b(e,t){if(!t)return;const i=new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0});(e||window).dispatchEvent(i)}function y(e){return{accent:e.active_color||"var(--primary-color)",text:e.text_color||"var(--primary-text-color)",secondary:e.secondary_text_color||"var(--secondary-text-color)",bg:e.card_background_color||"var(--uc-pane-bg, var(--card-background-color))"}}function k(e,t="light"){const i=new CustomEvent("haptic",{detail:t,bubbles:!0,composed:!0});(e||window).dispatchEvent(i)}},3488(e,t,i){i.d(t,{SB:()=>c,b5:()=>s,gf:()=>a});var n=i(2618),r=i(378),o=i(935);function a(e){var t,i,n,o;if(!e)return!1;try{const a=r.xd.checkIntegrationAuth(e);if("pro"===(null===(t=null==a?void 0:a.subscription)||void 0===t?void 0:t.tier)&&"active"===(null===(i=null==a?void 0:a.subscription)||void 0===i?void 0:i.status))return!0;if(r.xd.isAuthenticated()){const e=r.xd.getCurrentUser();if("pro"===(null===(n=null==e?void 0:e.subscription)||void 0===n?void 0:n.tier)&&"active"===(null===(o=null==e?void 0:e.subscription)||void 0===o?void 0:o.status))return!0}}catch(e){return!1}return!1}function s(e,t,i){const r=function(e,t){const i=e||function(){var e;try{return null===(e=document.querySelector("home-assistant"))||void 0===e?void 0:e.hass}catch(e){return}}();if(!(null==i?void 0:i.states))return null;const n=i.states["sensor.ultra_card_pro_cloud_authentication_status"];if(!n)return(0,o.kg)("editor.pro.status_not_installed",t,"Already have Pro? Install Ultra Card Connect and sign in to unlock it here.");const r=n.attributes||{};return"unavailable"===n.state||"unknown"===n.state?(0,o.kg)("editor.pro.status_unreachable",t,"Ultra Card Connect can't reach ultracard.io right now. If you have Pro, it unlocks again when the connection is back."):"connected"===n.state&&r.authenticated?"pro"===r.subscription_tier&&r.subscription_status&&"active"!==r.subscription_status?(0,o.kg)("editor.pro.status_inactive",t,"Your Pro subscription is {status}. Renew it on ultracard.io to unlock this.").replace("{status}",String(r.subscription_status)):null:r.needs_reauth?(0,o.kg)("editor.pro.status_reauth",t,"Ultra Card Connect needs you to sign in again (Settings → Devices & services → Ultra Card Connect)."):(0,o.kg)("editor.pro.status_signed_out",t,"Already have Pro? Sign in to Ultra Card Connect from the Ultra Card Hub in the sidebar.")}(i,e);return n.qy`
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
        ${(0,o.kg)("editor.pro.feature_locked",e,"Pro Feature")}
      </div>
      <div
        style="font-size: 14px; color: var(--secondary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5;"
      >
        ${t}
      </div>
      ${r?n.qy`<div
            role="status"
            style="font-size: 13px; color: var(--primary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5; padding: 8px 12px; border-radius: 8px; background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);"
          >
            ${r}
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
        ${(0,o.kg)("editor.pro.upgrade_button",e,"Upgrade to Pro")}
      </a>
    </div>
  `}function c(e,t){return n.qy`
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
        <div style="font-weight: 700; color: var(--primary-text-color);">${t}</div>
        <div style="font-size: 12px; color: var(--secondary-text-color);">
          ${(0,o.kg)("editor.pro.feature_locked",e,"Pro Feature")}
        </div>
      </div>
    </div>
  `}}};