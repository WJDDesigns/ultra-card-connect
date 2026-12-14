export const __webpack_esm_ids__=[6116];export const __webpack_esm_modules__={8828(e,t,n){n.d(t,{UltraFloorplanModule:()=>Z});var i=n(2618),o=n(3307),a=n(935),r=n(3488),s=(n(3534),n(7907)),l=/*#__PURE__*/n(9760),c=/*#__PURE__*/n(9665);const d=new Set(["light","switch","fan","input_boolean","binary_sensor","automation","siren","humidifier","remote","script"]),p=new Set(["on","open","opening","closing","unlocked","unlocking","jammed","home","playing","cleaning","returning","active","heat","cool","heat_cool","auto","dry","fan_only","triggered","arming","pending","detected"]),u=new Set(["unavailable","unknown",""]);function h(e){if(!e)return"";const t=e.indexOf(".");return t>0?e.slice(0,t):""}function v(e,t=50){const n="number"==typeof e?e:Number(e);return Number.isFinite(n)?Math.round(10*Math.min(100,Math.max(0,n)))/10:t}function m(e,t){var n;if(!e)return!1;const i=String(null!==(n=e.state)&&void 0!==n?n:"");if(void 0!==t&&""!==t.trim())return i===t.trim();if(u.has(i))return!1;const o=h(e.entity_id);if(d.has(o))return"on"===i;switch(o){case"alarm_control_panel":return"disarmed"!==i;case"climate":case"water_heater":case"media_player":return"off"!==i&&"idle"!==i&&"standby"!==i;case"lock":return"locked"!==i&&"locking"!==i;case"cover":case"valve":return"closed"!==i;case"person":case"device_tracker":return"home"===i;case"timer":return"active"===i;default:return p.has(i)}}function g(e){const t=Math.min(4e4,Math.max(1e3,e))/100,n=e=>Math.round(Math.min(255,Math.max(0,e))),i=t<=66?255:329.698727446*Math.pow(t-60,-.1332047592),o=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*Math.pow(t-60,-.0755148492),a=t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;return{r:n(i),g:n(o),b:n(a)}}new Set(["light","switch","fan","input_boolean","automation","lock","cover"]);const f={r:255,g:196,b:120};function _(e){const t=(null==e?void 0:e.attributes)||{},n=function(e){if(!Array.isArray(e)||e.length<3)return null;const[t,n,i]=e.map(Number);if(![t,n,i].every(e=>"number"==typeof e&&Number.isFinite(e)))return null;const o=e=>Math.round(Math.min(255,Math.max(0,null!=e?e:0)));return{r:o(t),g:o(n),b:o(i)}}(t.rgb_color);if(n)return n;const i=Number(t.color_temp_kelvin);if(Number.isFinite(i)&&i>0)return g(i);const o=Number(t.color_temp);return Number.isFinite(o)&&o>0?g(1e6/o):f}function b(e){var t;if(!e||"on"!==e.state)return 0;const n=Number(null===(t=e.attributes)||void 0===t?void 0:t.brightness);return Number.isFinite(n)?Math.min(1,Math.max(0,n/255)):1}function y(e,t){if(e<=0)return 0;const n=Math.min(100,Math.max(0,t))/100;return Math.round(n*(.35+.65*Math.min(1,e))*1e3)/1e3}function x(e,t=1){return t>=1?`rgb(${e.r}, ${e.g}, ${e.b})`:`rgba(${e.r}, ${e.g}, ${e.b}, ${t})`}function w(e){if(!e)return[];const t=[];for(const n of e.trim().split(/\s+|;/)){if(!n)continue;const[e,i]=n.split(","),o=Number(e),a=Number(i);Number.isFinite(o)&&Number.isFinite(a)&&t.push({x:v(o),y:v(a)})}return t}function $(e){return e.map(e=>`${v(e.x)},${v(e.y)}`).join(" ")}function k(e){if(!e||"auto"===e)return null;const[t,n]=e.split(":");return t&&n?`${t} / ${n}`:null}function z(e,t,n){const i=n.width||1,o=n.height||1;return{x:v((e-n.left)/i*100),y:v((t-n.top)/o*100)}}const M=["tl","tr","bl","br"],S=24;let P=null,F=null;function q(e){return[e.r,e.g,e.b]}function I(e){const t=(e,t,n,i)=>"number"==typeof e&&Number.isFinite(e)?Math.min(i,Math.max(n,e)):t;return{azimuth:t(null==e?void 0:e.azimuth,0,-360,360),elevation:t(null==e?void 0:e.elevation,55,15,90),zoom:t(null==e?void 0:e.zoom,1,.5,2.5)}}const U={ui_action:{actions:["default","more-info","toggle","navigate","url","perform-action","assist","nothing"]}};function D(e,t,n){return(0,a.kg)(`editor.floorplan.${t}`,e,n)}function A(e){return!e||"nothing"===e.action}class Z extends o.m{constructor(){super(...arguments),this._lastView=new Map,this._no3d=new Set,this._scenes=new Map,this.metadata={type:"floorplan",title:"Floorplan",description:"A picture of your home with live entity markers, glowing lights and room zones — a friendly Picture Elements",author:"WJD Designs",version:"1.0.0",icon:"mdi:floor-plan",category:"interactive",tags:["floorplan","floor plan","picture elements","map","rooms","lights","markers","interactive"]},this._editor=new Map}createDefault(e,t){return{id:e||this.generateId("floorplan"),type:"floorplan",image:"",dark_image:"",markers:[],zones:[],aspect_ratio:"auto",image_fit:"contain",marker_style:"badge",marker_size:S,show_names:!1,show_states:!1,label_position:"below",active_color:"",inactive_color:"",glow_lights:!0,glow_intensity:70,glow_size:28,dim_when_all_off:!1,dim_amount:45,tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}validate(e){const t=[];return e.id||t.push("Module ID is required"),e.type||t.push("Module type is required"),{valid:0===t.length,errors:t}}getRuntimeEntityIds(e){const t=e;return function(e){const t=new Set;for(const n of e.markers||[])(null==n?void 0:n.entity)&&t.add(n.entity);for(const n of e.zones||[])(null==n?void 0:n.entity)&&t.add(n.entity);return[...t]}({markers:t.markers||[],zones:t.zones||[]}).filter(e=>e.includes("."))}_ed(e){let t=this._editor.get(e);return t||(t={mode:"markers",activeMarkerId:"",activeZoneId:"",expanded:new Set,advanced:new Set,drag:null,draft:null,message:"",lastVertexTap:null},this._editor.set(e,t)),t}_imageUrl(e,t){if(!e||!t)return"";try{return(0,s.VG)(e,t.trim())}catch(e){return""}}_isDarkMode(e){const t=null==e?void 0:e.themes;return!!t&&"object"==typeof t&&!0===t.darkMode}_resolveImage(e,t){if(e.dark_image&&this._isDarkMode(t)){const n=this._imageUrl(t,e.dark_image);if(n)return n}return this._imageUrl(t,e.image)}_frame(e){const t=k(e.aspect_ratio);return t?{style:`aspect-ratio:${t};`,imgClass:`uc-fp-img fixed fit-${e.image_fit||"contain"}`}:{style:"",imgClass:"uc-fp-img"}}_markerIcon(e,t,n,i){var o,a,r;if(i&&e.active_icon)return e.active_icon;if(e.icon)return e.icon;const s=t?null===(o=null==n?void 0:n.states)||void 0===o?void 0:o[t]:void 0,l=null===(a=null==s?void 0:s.attributes)||void 0===a?void 0:a.icon;if("string"==typeof l&&l)return l;if(!t)return"mdi:map-marker-plus-outline";const d=null===(r=null==s?void 0:s.attributes)||void 0===r?void 0:r.device_class,p=(0,c.IV)(h(t),"string"==typeof d?d:void 0,void 0);return i?p.active:p.inactive}_markerName(e,t,n){var i,o,a,r;const s=t?null===(a=null===(o=null===(i=null==n?void 0:n.states)||void 0===i?void 0:i[t])||void 0===o?void 0:o.attributes)||void 0===a?void 0:a.friendly_name:void 0;return(null===(r=e.name)||void 0===r?void 0:r.trim())||("string"==typeof s?s:"")||t||""}renderGeneralTab(e,t,n,o){var a;const r=e,s=(null===(a=null==t?void 0:t.locale)||void 0===a?void 0:a.language)||"en";return i.qy`
      ${this.injectUcFormStyles()}
      <style>
        ${this.getStyles()}
      </style>
      <div class="module-general-settings">
        ${this._renderImageSection(r,t,o,s)}
        ${this._renderMarkersSection(r,t,n,o,s)}
        ${this._renderDisplaySection(r,t,o,s)}
        ${this._renderZonesSection(r,t,n,o,s)}
        ${this._renderLayoutSection(r,t,o,s)}
        ${this._render3dSection(r,t,o,s)}
      </div>
    `}_renderImageSection(e,t,n,o){return i.qy`
      <div class="settings-section">
        <div class="section-title">${D(o,"image_section","Floor plan image")}</div>
        <div class="uc-fp-section-desc">
          ${D(o,"image_section_desc","Upload a picture of your floor plan, or paste a link to one. A screenshot of a vacuum map or a photo of a sketch works too.")}
        </div>
        ${this.renderFileField(D(o,"image","Image"),D(o,"image_desc","PNG, JPG, SVG or WebP. Markers are placed in percent, so any size works."),t,e.image||"",e=>{n({image:e}),this.triggerPreviewUpdate()})}
        ${this.renderFieldSection(D(o,"image_url","Or use an image URL"),D(o,"image_url_desc","A full URL or a /local/ path. Same setting as the upload above."),t,{image:e.image||""},[this.textField("image")],e=>{var t,i;n({image:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.image)&&void 0!==i?i:"")}),this.triggerPreviewUpdate()})}
      </div>
    `}_renderMarkersSection(e,t,n,o,a){const r=e.markers||[];return i.qy`
      <div class="settings-section">
        <div class="section-title">${D(a,"markers_section","Markers")}</div>
        <div class="uc-fp-section-desc">
          ${D(a,"markers_section_desc","Add an entity, then click on the plan to place it. Tapping a marker toggles lights and switches, and opens details for everything else.")}
        </div>
        ${this._renderPlacementSurface(e,t,n,o,a)}
        ${0===r.length?i.qy`<div class="uc-fp-empty-rows">
              ${D(a,"no_markers","No markers yet. Add your first one below.")}
            </div>`:i.s6}
        ${r.map((i,r)=>this._renderMarkerRow(i,r,e,t,n,o,a))}
        <button class="uc-fp-add-btn" type="button" @click=${()=>this._addMarker(e,o)}>
          <ha-icon icon="mdi:plus"></ha-icon>
          ${D(a,"add_marker","Add marker")}
        </button>
      </div>
    `}_renderMarkerRow(e,t,n,o,a,r,s){var l;const c=this._ed(n.id),d=c.expanded.has(e.id),p="markers"===c.mode&&c.activeMarkerId===e.id,u=this.resolveEntity(e.entity,a)||e.entity||"",h=m(u?null===(l=null==o?void 0:o.states)||void 0===l?void 0:l[u]:void 0,e.active_state),g=this._markerName(e,u,o)||D(s,"unbound_marker","Choose an entity"),f=t=>this._patchMarker(n,e.id,t,r);return i.qy`
      <div class="uc-fp-row ${p?"selected":""}">
        <div class="uc-fp-row-head">
          <button
            type="button"
            class="uc-fp-row-main"
            aria-expanded=${d?"true":"false"}
            @click=${()=>{d?c.expanded.delete(e.id):c.expanded.add(e.id),c.mode="markers",c.activeMarkerId=e.id,this.triggerPreviewUpdate(!0)}}
          >
            <ha-icon icon=${this._markerIcon(e,u,o,h)}></ha-icon>
            <span class="uc-fp-row-title">${g}</span>
            <span class="uc-fp-row-sub">${v(e.x)}% · ${v(e.y)}%</span>
            <ha-icon class="uc-fp-chevron" icon=${d?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
          </button>
          <button
            type="button"
            class="uc-fp-icon-btn ${p?"on":""}"
            title=${D(s,"place_marker","Place on the plan")}
            aria-label=${D(s,"place_marker","Place on the plan")}
            @click=${()=>{c.mode="markers",c.activeMarkerId=p?"":e.id,this.triggerPreviewUpdate(!0)}}
          >
            <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
          </button>
          <button
            type="button"
            class="uc-fp-icon-btn"
            title=${D(s,"remove","Remove")}
            aria-label=${D(s,"remove","Remove")}
            @click=${()=>this._removeMarker(n,t,r)}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        ${d?i.qy`<div class="uc-fp-row-body">
              ${this.renderEntityPickerWithVariables(o,a,"entity",e.entity||"",e=>f({entity:e||""}),void 0,D(s,"entity","Entity"))}
              ${this.renderSliderField(D(s,"pos_x","Horizontal position"),D(s,"pos_x_desc","Percent from the left edge. Clicking on the plan sets this too."),v(e.x),50,0,100,.5,e=>f({x:v(e)}),"%")}
              ${this.renderSliderField(D(s,"pos_y","Vertical position"),D(s,"pos_y_desc","Percent from the top edge."),v(e.y),50,0,100,.5,e=>f({y:v(e)}),"%")}
              <button
                type="button"
                class="uc-fp-link-btn"
                @click=${()=>{c.advanced.has(e.id)?c.advanced.delete(e.id):c.advanced.add(e.id),this.triggerPreviewUpdate(!0)}}
              >
                <ha-icon icon=${c.advanced.has(e.id)?"mdi:chevron-up":"mdi:tune-variant"}></ha-icon>
                ${c.advanced.has(e.id)?D(s,"hide_advanced","Hide advanced options"):D(s,"show_advanced","Advanced options")}
              </button>
              ${c.advanced.has(e.id)?this.renderConditionalFieldsGroup(D(s,"marker_advanced","Advanced"),this._renderMarkerAdvanced(e,n,o,u,f,s)):i.s6}
            </div>`:i.s6}
      </div>
    `}_renderMarkerAdvanced(e,t,n,o,a,r){var s,l,c,d,p,u,v,m;const g="light"===h(o);return i.qy`
      ${this.renderFieldSection(D(r,"name","Name"),D(r,"name_desc","Leave blank to use the entity name."),n,{name:e.name||""},[this.textField("name")],e=>{var t,n;return a({name:String(null!==(n=null===(t=e.detail.value)||void 0===t?void 0:t.name)&&void 0!==n?n:"")})})}
      ${this.renderIconField(D(r,"icon","Icon"),D(r,"icon_desc","Leave blank to use the entity icon."),n,e.icon||"",e=>a({icon:e||void 0}))}
      ${this.renderIconField(D(r,"active_icon","Icon while active"),D(r,"active_icon_desc","Optional. Swaps in while the entity is on, open or home."),n,e.active_icon||"",e=>a({active_icon:e||void 0}))}
      ${this.renderSliderField(D(r,"marker_size","Icon size"),D(r,"marker_size_override_desc","Overrides the size set under Display for this marker."),null!==(l=null!==(s=e.size)&&void 0!==s?s:t.marker_size)&&void 0!==l?l:S,null!==(c=t.marker_size)&&void 0!==c?c:S,12,72,1,e=>a({size:e}),"px")}
      ${this.renderFieldSection(D(r,"show_name","Show name"),"",n,{show_name:null!==(p=null!==(d=e.show_name)&&void 0!==d?d:t.show_names)&&void 0!==p&&p},[this.booleanField("show_name")],e=>{var t;return a({show_name:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_name)})})}
      ${this.renderFieldSection(D(r,"show_state","Show state"),"",n,{show_state:null!==(v=null!==(u=e.show_state)&&void 0!==u?u:t.show_states)&&void 0!==v&&v},[this.booleanField("show_state")],e=>{var t;return a({show_state:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_state)})})}
      ${this._renderLabelPositionField(e.label_position||t.label_position||"below",e=>a({label_position:e}),r)}
      ${this.renderColorField(D(r,"active_color","Active color"),D(r,"active_color_marker_desc","Icon color while active. Lights use their own color when this is empty."),n,e.active_color||"","",e=>a({active_color:e||void 0}))}
      ${this.renderColorField(D(r,"inactive_color","Inactive color"),"",n,e.inactive_color||"","",e=>a({inactive_color:e||void 0}))}
      ${this.renderFieldSection(D(r,"active_state","Active when state is"),D(r,"active_state_desc","Optional. By default on, open, unlocked, home and playing count as active."),n,{active_state:e.active_state||""},[this.textField("active_state")],e=>{var t,n;return a({active_state:String(null!==(n=null===(t=e.detail.value)||void 0===t?void 0:t.active_state)&&void 0!==n?n:"")||void 0})})}
      ${g?this.renderFieldSection(D(r,"glow","Glow"),D(r,"glow_desc","A soft halo in the light color, brighter as the light gets brighter."),n,{glow:null!==(m=e.glow)&&void 0!==m?m:!1!==t.glow_lights},[this.booleanField("glow")],e=>{var t;return a({glow:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.glow)})}):i.s6}
      ${this._renderActionFields(e.tap_action,e.hold_action,e.double_tap_action,{action:"default"},{action:"more-info"},n,e=>a(e),r)}
    `}_renderLabelPositionField(e,t,n){return this.renderSegmentedField(D(n,"label_position","Label position"),"",e,[{value:"below",label:D(n,"label_below","Below"),icon:"mdi:arrow-down"},{value:"above",label:D(n,"label_above","Above"),icon:"mdi:arrow-up"},{value:"left",label:D(n,"label_left","Left"),icon:"mdi:arrow-left"},{value:"right",label:D(n,"label_right","Right"),icon:"mdi:arrow-right"}],e=>t(e||"below"),4)}_renderActionFields(e,t,n,o,a,r,s,l){const c=(e,t,n)=>this.renderFieldSection(t,"",r,{[e]:n},[{name:e,selector:U}],t=>{var n;const i=null===(n=t.detail.value)||void 0===n?void 0:n[e];if(!i||"object"!=typeof i||!i.action)return;const o={};o[e]=i,s(o)});return i.qy`
      ${c("tap_action",D(l,"tap_action","Tap action"),e||o)}
      ${c("hold_action",D(l,"hold_action","Hold action"),t||a)}
      ${c("double_tap_action",D(l,"double_tap_action","Double-tap action"),n||{action:"nothing"})}
    `}_renderPlacementSurface(e,t,n,o,a){const r=this._resolveImage(e,t);if(!r)return i.qy`
        <div class="uc-fp-note">
          <ha-icon icon="mdi:image-outline"></ha-icon>
          <span>
            ${D(a,"placement_needs_image","Add a floor plan image above to place markers by clicking on it. You can still add markers and set their position with the sliders.")}
          </span>
        </div>
      `;const s=this._ed(e.id),l=this._frame(e),c=e.zones||[],d=c.find(e=>e.id===s.activeZoneId),p=c.length>0||"zones"===s.mode;let u;return u="zones"===s.mode?"polygon"===(null==d?void 0:d.shape)?D(a,"hint_polygon","Click to add corners. Drag a corner or + to reshape, the room to move it. Double-click a corner to remove it."):D(a,"hint_zones","Drag on the plan to draw a room. Drag a room to move it, or any corner to resize it."):s.activeMarkerId?D(a,"hint_place","Click on the plan to move the selected marker there, or drag any marker."):D(a,"hint_select","Select a marker (or add one) and then click on the plan to place it."),i.qy`
      <div class="uc-fp-placement">
        ${p?this.renderSegmentedField(D(a,"edit_mode","Editing"),"",s.mode,[{value:"markers",label:D(a,"mode_markers","Markers"),icon:"mdi:map-marker"},{value:"zones",label:D(a,"mode_zones","Room zones"),icon:"mdi:vector-square"}],e=>{s.mode="zones"===e?"zones":"markers",this.triggerPreviewUpdate(!0)},2):i.s6}
        <div class="uc-fp-placement-hint">${u}</div>
        <div
          class="uc-fp-stage uc-fp-place mode-${s.mode}"
          style=${l.style}
          @pointerdown=${t=>this._onPlaceDown(t,e,o,a)}
          @pointermove=${t=>this._onPlaceMove(t,e,o)}
          @pointerup=${t=>this._onPlaceUp(t,e,o,a)}
          @pointercancel=${t=>this._onPlaceUp(t,e,o,a)}
        >
          <img class=${l.imgClass} src=${r} alt="" draggable="false" />
          <svg class="uc-fp-zones edit" viewBox="0 0 100 100" preserveAspectRatio="none">
            ${c.map(e=>this._placementZoneShape(e,e.id===s.activeZoneId))}
            ${s.draft?i.JW`<rect class="uc-fp-draft" x=${s.draft.x} y=${s.draft.y} width=${s.draft.width} height=${s.draft.height}></rect>`:i.s6}
          </svg>
          ${d&&"zones"===s.mode?this._placementZoneHandles(d):i.s6}
          ${(e.markers||[]).map(e=>{var o;const a=this.resolveEntity(e.entity,n)||e.entity||"",r=m(a?null===(o=null==t?void 0:t.states)||void 0===o?void 0:o[a]:void 0,e.active_state);return i.qy`
              <div
                class="uc-fp-place-marker ${s.activeMarkerId===e.id?"selected":""}"
                data-marker=${e.id}
                title=${this._markerName(e,a,t)}
                style="left:${v(e.x)}%;top:${v(e.y)}%;"
              >
                <ha-icon icon=${this._markerIcon(e,a,t,r)}></ha-icon>
              </div>
            `})}
        </div>
        ${s.message?i.qy`<div class="uc-fp-placement-msg">${s.message}</div>`:i.s6}
      </div>
    `}_placementZoneShape(e,t){const n="uc-fp-place-zone "+(t?"selected":"");if("polygon"===e.shape){const t=w(e.points);return 0===t.length?i.s6:t.length<3?i.JW`${t.map(t=>i.JW`<circle class=${n} data-zone=${e.id} cx=${t.x} cy=${t.y} r="1.2"></circle>`)}`:i.JW`<polygon class=${n} data-zone=${e.id} points=${$(t)}></polygon>`}const o=this._zoneRect(e);return i.JW`<rect class=${n} data-zone=${e.id} x=${o.x} y=${o.y} width=${o.width} height=${o.height}></rect>`}_placementZoneHandles(e){if("polygon"===e.shape){const t=w(e.points);if(0===t.length)return i.s6;const n=t.length>=3?t.map((n,o)=>{const a=t[(o+1)%t.length];return i.qy`<div
                class="uc-fp-place-handle mid"
                data-zone-mid=${e.id}
                data-index=${o}
                style="left:${(n.x+a.x)/2}%;top:${(n.y+a.y)/2}%;"
              ></div>`}):[];return i.qy`${n}${t.map((t,n)=>i.qy`<div
          class="uc-fp-place-handle vertex"
          data-zone-vertex=${e.id}
          data-index=${n}
          style="left:${t.x}%;top:${t.y}%;"
        ></div>`)}`}const t=this._zoneRect(e);return i.qy`${M.map(n=>{const o="tl"===n||"bl"===n?t.x:t.x+t.width,a="tl"===n||"tr"===n?t.y:t.y+t.height;return i.qy`<div
        class="uc-fp-place-handle corner-${n}"
        data-zone-handle=${e.id}
        data-corner=${n}
        style="left:${v(o)}%;top:${v(a)}%;"
      ></div>`})}`}_zoneRect(e){const t=v(e.x,10),n=v(e.y,10);return{x:t,y:n,width:Math.min(100-t,v(e.width,20)),height:Math.min(100-n,v(e.height,20))}}_onPlaceDown(e,t,n,i){var o,a,r,s,l,c,d,p;const u=e.currentTarget,h=e.target,v=z(e.clientX,e.clientY,u.getBoundingClientRect()),m=this._ed(t.id);e.preventDefault(),null===(o=u.setPointerCapture)||void 0===o||o.call(u,e.pointerId),m.message="";const g=(e,t,n=0,i=0,o={})=>{m.drag=Object.assign({kind:e,id:t,startX:v.x,startY:v.y,grabDx:n,grabDy:i},o)};if("markers"===m.mode){const e=null===(r=null===(a=h.closest)||void 0===a?void 0:a.call(h,"[data-marker]"))||void 0===r?void 0:r.getAttribute("data-marker");if(e)return m.activeMarkerId=e,g("marker",e),void this.triggerPreviewUpdate(!0);const o=t.markers||[];return m.activeMarkerId&&o.some(e=>e.id===m.activeMarkerId)?(this._patchMarker(t,m.activeMarkerId,{x:v.x,y:v.y},n),void g("marker",m.activeMarkerId)):(m.message=o.length?D(i,"msg_select_marker","Select a marker in the list first (the crosshair button)."):D(i,"msg_add_marker","Add a marker below first, then click here to place it."),void this.triggerPreviewUpdate(!0))}const f=t.zones||[],_=null===(s=h.closest)||void 0===s?void 0:s.call(h,"[data-zone-handle]"),b=null==_?void 0:_.getAttribute("data-zone-handle");if(b){const e=f.find(e=>e.id===b);return m.activeZoneId=b,g("zone-resize",b,0,0,Object.assign({corner:(null==_?void 0:_.getAttribute("data-corner"))||"br"},e?{origRect:this._zoneRect(e)}:{})),void this.triggerPreviewUpdate(!0)}const y=null===(l=h.closest)||void 0===l?void 0:l.call(h,"[data-zone-vertex]"),x=null==y?void 0:y.getAttribute("data-zone-vertex");if(x){const e=f.find(e=>e.id===x),i=Number(null==y?void 0:y.getAttribute("data-index")),o=w(null==e?void 0:e.points),a=Date.now(),r=m.lastVertexTap;return r&&r.zoneId===x&&r.index===i&&a-r.time<350?(m.lastVertexTap=null,o.splice(i,1),void this._patchZone(t,x,{points:$(o)},n)):(m.lastVertexTap={zoneId:x,index:i,time:a},m.activeZoneId=x,g("vertex",x,0,0,{index:i,origPoints:o}),void this.triggerPreviewUpdate(!0))}const k=null===(c=h.closest)||void 0===c?void 0:c.call(h,"[data-zone-mid]"),M=null==k?void 0:k.getAttribute("data-zone-mid");if(M){const e=f.find(e=>e.id===M),i=Number(null==k?void 0:k.getAttribute("data-index"))+1,o=w(null==e?void 0:e.points);return o.splice(i,0,v),m.activeZoneId=M,g("vertex",M,0,0,{index:i,origPoints:o}),void this._patchZone(t,M,{points:$(o)},n)}const S=null===(p=null===(d=h.closest)||void 0===d?void 0:d.call(h,"[data-zone]"))||void 0===p?void 0:p.getAttribute("data-zone"),P=f.find(e=>e.id===m.activeZoneId);if(S){const e=f.find(e=>e.id===S);if(m.activeZoneId=S,m.expanded.add(S),e&&"polygon"===e.shape){const t=w(e.points);t.length>=3&&g("poly-move",S,0,0,{origPoints:t})}else if(e){const t=this._zoneRect(e);g("zone-move",S,v.x-t.x,v.y-t.y)}return void this.triggerPreviewUpdate(!0)}if("polygon"===(null==P?void 0:P.shape)){const e=[...w(P.points),v];return void this._patchZone(t,P.id,{points:$(e)},n)}m.activeZoneId="",m.draft={x:v.x,y:v.y,width:0,height:0},g("draw",""),this.triggerPreviewUpdate(!0)}_onPlaceMove(e,t,n){const i=this._ed(t.id),o=i.drag;if(!o)return;const a=e.currentTarget,r=z(e.clientX,e.clientY,a.getBoundingClientRect());if(e.preventDefault(),"marker"===o.kind)return void this._patchMarker(t,o.id,{x:r.x,y:r.y},n);if("draw"===o.kind)return i.draft={x:Math.min(o.startX,r.x),y:Math.min(o.startY,r.y),width:Math.abs(r.x-o.startX),height:Math.abs(r.y-o.startY)},void this.triggerPreviewUpdate(!0);if("vertex"===o.kind&&o.origPoints&&void 0!==o.index){const e=o.origPoints.map(e=>Object.assign({},e));if(!e[o.index])return;return e[o.index]={x:v(r.x),y:v(r.y)},void this._patchZone(t,o.id,{points:$(e)},n)}if("poly-move"===o.kind&&o.origPoints){const e=o.origPoints.map(e=>e.x),i=o.origPoints.map(e=>e.y),a=Math.min(Math.max(r.x-o.startX,-Math.min(...e)),100-Math.max(...e)),s=Math.min(Math.max(r.y-o.startY,-Math.min(...i)),100-Math.max(...i)),l=o.origPoints.map(e=>({x:e.x+a,y:e.y+s}));return void this._patchZone(t,o.id,{points:$(l)},n)}const s=(t.zones||[]).find(e=>e.id===o.id);if(!s)return;const l=this._zoneRect(s);if("zone-move"===o.kind)return void this._patchZone(t,s.id,{x:v(Math.min(Math.max(0,r.x-o.grabDx),100-l.width)),y:v(Math.min(Math.max(0,r.y-o.grabDy),100-l.height))},n);const c=o.origRect||l,d=o.corner||"br",p="tl"===d||"bl"===d?c.x+c.width:c.x,u="tl"===d||"tr"===d?c.y+c.height:c.y,h=v(r.x),m=v(r.y),g=Math.max(2,Math.abs(h-p)),f=Math.max(2,Math.abs(m-u)),_=v(Math.min(h<p?p-g:p,100-g)),b=v(Math.min(m<u?u-f:u,100-f));this._patchZone(t,s.id,{x:_,y:b,width:v(g),height:v(f)},n)}_onPlaceUp(e,t,n,i){var o;const a=this._ed(t.id),r=e.currentTarget;null===(o=r.releasePointerCapture)||void 0===o||o.call(r,e.pointerId);const s=a.drag;if(a.drag=null,"draw"===(null==s?void 0:s.kind)){const e=a.draft;if(a.draft=null,e&&e.width>=2&&e.height>=2)return void this._addZone(t,n,i,"rect",e)}this.triggerPreviewUpdate(!0)}_patchMarker(e,t,n,i){i({markers:(e.markers||[]).map(e=>{if(e.id!==t)return e;const i=Object.assign({},e);for(const[e,t]of Object.entries(n))void 0===t?delete i[e]:i[e]=t;return i})}),this.triggerPreviewUpdate()}_addMarker(e,t){const n=[...e.markers||[]],i=n.length%5,o={id:this.generateId("marker"),entity:"",x:v(42+4*i),y:v(42+4*i),tap_action:{action:"default"},hold_action:{action:"more-info"},double_tap_action:{action:"nothing"}};n.push(o);const a=this._ed(e.id);a.mode="markers",a.activeMarkerId=o.id,a.expanded.add(o.id),t({markers:n}),this.triggerPreviewUpdate()}_removeMarker(e,t,n){const i=[...e.markers||[]],[o]=i.splice(t,1);if(o){const t=this._ed(e.id);t.expanded.delete(o.id),t.advanced.delete(o.id),t.activeMarkerId===o.id&&(t.activeMarkerId="")}n({markers:i}),this.triggerPreviewUpdate()}_patchZone(e,t,n,i){i({zones:(e.zones||[]).map(e=>{if(e.id!==t)return e;const i=Object.assign({},e);for(const[e,t]of Object.entries(n))void 0===t?delete i[e]:i[e]=t;return i})}),this.triggerPreviewUpdate()}_addZone(e,t,n,i,o){var a,r,s,l;const c=[...e.zones||[]],d=c.length%5*5,p={id:this.generateId("zone"),entity:"",name:D(n,"new_zone","Room"),shape:i,opacity:35,inactive_opacity:0,show_outline:!1,tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"}};"rect"===i?(p.x=v(null!==(a=null==o?void 0:o.x)&&void 0!==a?a:10+d),p.y=v(null!==(r=null==o?void 0:o.y)&&void 0!==r?r:10+d),p.width=v(null!==(s=null==o?void 0:o.width)&&void 0!==s?s:30),p.height=v(null!==(l=null==o?void 0:o.height)&&void 0!==l?l:25)):p.points="",c.push(p);const u=this._ed(e.id);u.mode="zones",u.activeZoneId=p.id,u.expanded.add(p.id),t({zones:c}),this.triggerPreviewUpdate()}_removeZone(e,t,n){const i=[...e.zones||[]],[o]=i.splice(t,1);if(o){const t=this._ed(e.id);t.expanded.delete(o.id),t.advanced.delete(o.id),t.activeZoneId===o.id&&(t.activeZoneId="")}n({zones:i}),this.triggerPreviewUpdate()}_renderDisplaySection(e,t,n,o){var a,r,s;const l=e=>{n(e),this.triggerPreviewUpdate()};return i.qy`
      <div class="settings-section">
        <div class="section-title">${D(o,"display_section","Display")}</div>
        <div class="uc-fp-section-desc">
          ${D(o,"display_section_desc","How every marker looks. Each marker can override these.")}
        </div>
        ${this.renderSegmentedField(D(o,"marker_style","Marker style"),D(o,"marker_style_desc","Badges stay readable on busy pictures; plain icons are more minimal."),e.marker_style||"badge",[{value:"badge",label:D(o,"style_badge","Badge"),icon:"mdi:circle-slice-8"},{value:"icon",label:D(o,"style_icon","Icon only"),icon:"mdi:lightbulb-outline"}],e=>l({marker_style:"icon"===e?"icon":"badge"}),2)}
        ${this.renderSliderField(D(o,"marker_size","Icon size"),D(o,"marker_size_desc","Icons keep this size on any screen; their positions scale."),null!==(a=e.marker_size)&&void 0!==a?a:S,S,12,72,1,e=>l({marker_size:e}),"px")}
        ${this.renderFieldSection(D(o,"show_names","Show names"),D(o,"show_names_desc","Label each marker with its name."),t,{show_names:!0===e.show_names},[this.booleanField("show_names")],e=>{var t;return l({show_names:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_names)})})}
        ${this.renderFieldSection(D(o,"show_states","Show states"),D(o,"show_states_desc","Show the current state, like 21.5 °C or Open."),t,{show_states:!0===e.show_states},[this.booleanField("show_states")],e=>{var t;return l({show_states:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_states)})})}
        ${!0===e.show_names||!0===e.show_states?this._renderLabelPositionField(e.label_position||"below",e=>l({label_position:e}),o):i.s6}
        ${this.renderColorField(D(o,"active_color","Active color"),D(o,"active_color_desc","Icon color while on. Empty uses the theme state colors; lights use their own color."),t,e.active_color||"","",e=>l({active_color:e}))}
        ${this.renderColorField(D(o,"inactive_color","Inactive color"),"",t,e.inactive_color||"","",e=>l({inactive_color:e}))}
        ${this.renderFieldSection(D(o,"glow_lights","Glow for lights"),D(o,"glow_lights_desc","Lights that are on cast a soft halo tinted by their color and brightness."),t,{glow_lights:!1!==e.glow_lights},[this.booleanField("glow_lights")],e=>{var t;return l({glow_lights:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.glow_lights)})})}
        ${!1!==e.glow_lights?this.renderConditionalFieldsGroup(D(o,"glow_settings","Glow"),i.qy`
                ${this.renderSliderField(D(o,"glow_intensity","Glow intensity"),"",null!==(r=e.glow_intensity)&&void 0!==r?r:70,70,5,100,5,e=>l({glow_intensity:e}),"%")}
                ${this.renderSliderField(D(o,"glow_size","Glow size"),D(o,"glow_size_desc","Width of the halo as a share of the plan width."),null!==(s=e.glow_size)&&void 0!==s?s:28,28,5,80,1,e=>l({glow_size:e}),"%")}
              `):i.s6}
      </div>
    `}_renderZonesSection(e,t,n,o,a){const r=e.zones||[];return i.qy`
      <div class="settings-section">
        <div class="section-title">${D(a,"zones_section","Room zones")}</div>
        <div class="uc-fp-section-desc">
          ${D(a,"zones_section_desc","Optional. Draw rooms on the plan and bind each to a light or sensor; the room fills with color while it is on.")}
        </div>
        <div class="uc-fp-section-desc">
          ${D(a,"zones_preview_tip","Tip: press Room zones at the top left of the preview to draw, move and reshape rooms right on it.")}
        </div>
        ${r.map((i,r)=>this._renderZoneRow(i,r,e,t,n,o,a))}
        <div class="uc-fp-add-row">
          <button
            class="uc-fp-add-btn"
            type="button"
            @click=${()=>this._addZone(e,o,a,"rect")}
          >
            <ha-icon icon="mdi:vector-square-plus"></ha-icon>
            ${D(a,"add_rect_zone","Add rectangle")}
          </button>
          <button
            class="uc-fp-add-btn"
            type="button"
            @click=${()=>this._addZone(e,o,a,"polygon")}
          >
            <ha-icon icon="mdi:vector-polygon"></ha-icon>
            ${D(a,"add_polygon_zone","Add polygon")}
          </button>
        </div>
      </div>
    `}_renderZoneRow(e,t,n,o,a,r,s){var l,c,d,p,u,h;const m=this._ed(n.id),g=m.expanded.has(e.id),f="zones"===m.mode&&m.activeZoneId===e.id,_=t=>this._patchZone(n,e.id,t,r),b=this.resolveEntity(e.entity,a)||e.entity||"",y=b?null===(d=null===(c=null===(l=null==o?void 0:o.states)||void 0===l?void 0:l[b])||void 0===c?void 0:c.attributes)||void 0===d?void 0:d.friendly_name:void 0,x=(null===(p=e.name)||void 0===p?void 0:p.trim())||("string"==typeof y?y:"")||D(s,"new_zone","Room"),k=this._zoneRect(e),z=w(e.points).length;return i.qy`
      <div class="uc-fp-row ${f?"selected":""}">
        <div class="uc-fp-row-head">
          <button
            type="button"
            class="uc-fp-row-main"
            aria-expanded=${g?"true":"false"}
            @click=${()=>{g?m.expanded.delete(e.id):m.expanded.add(e.id),m.mode="zones",m.activeZoneId=e.id,this.triggerPreviewUpdate(!0)}}
          >
            <ha-icon icon=${"polygon"===e.shape?"mdi:vector-polygon":"mdi:vector-square"}></ha-icon>
            <span class="uc-fp-row-title">${x}</span>
            <span class="uc-fp-row-sub">${b||D(s,"no_entity","No entity")}</span>
            <ha-icon class="uc-fp-chevron" icon=${g?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
          </button>
          <button
            type="button"
            class="uc-fp-icon-btn"
            title=${D(s,"remove","Remove")}
            aria-label=${D(s,"remove","Remove")}
            @click=${()=>this._removeZone(n,t,r)}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        ${g?i.qy`<div class="uc-fp-row-body">
              ${this.renderEntityPickerWithVariables(o,a,"entity",e.entity||"",e=>_({entity:e||""}),void 0,D(s,"zone_entity","Entity (light, motion sensor, door …)"))}
              ${this.renderFieldSection(D(s,"name","Name"),"",o,{name:e.name||""},[this.textField("name")],e=>{var t,n;return _({name:String(null!==(n=null===(t=e.detail.value)||void 0===t?void 0:t.name)&&void 0!==n?n:"")})})}
              ${"polygon"===e.shape?i.qy`
                    ${this.renderFieldSection(D(s,"points","Corners"),D(s,"points_desc","Percent x,y pairs separated by spaces. Select this zone and click on the plan to add corners."),o,{points:e.points||""},[this.textField("points")],e=>{var t,n;return _({points:String(null!==(n=null===(t=e.detail.value)||void 0===t?void 0:t.points)&&void 0!==n?n:"")})})}
                    <div class="uc-fp-inline-actions">
                      <span class="uc-fp-row-sub">
                        ${D(s,"point_count","Corners")}: ${z}
                      </span>
                      <button type="button" class="uc-fp-link-btn" @click=${()=>_({points:""})}>
                        <ha-icon icon="mdi:eraser"></ha-icon>
                        ${D(s,"clear_points","Clear corners")}
                      </button>
                    </div>
                  `:i.qy`
                    ${this.renderSliderField(D(s,"pos_x","Horizontal position"),"",k.x,10,0,100,.5,e=>_({x:v(e)}),"%")}
                    ${this.renderSliderField(D(s,"pos_y","Vertical position"),"",k.y,10,0,100,.5,e=>_({y:v(e)}),"%")}
                    ${this.renderSliderField(D(s,"zone_width","Width"),"",k.width,20,2,100,.5,e=>_({width:v(e)}),"%")}
                    ${this.renderSliderField(D(s,"zone_height","Height"),"",k.height,20,2,100,.5,e=>_({height:v(e)}),"%")}
                  `}
              ${this.renderColorField(D(s,"zone_color","Fill color"),D(s,"zone_color_desc","Empty uses the light color for lights, otherwise the theme accent."),o,e.color||"","",e=>_({color:e||void 0}))}
              ${this.renderSliderField(D(s,"zone_opacity","Opacity while active"),"",null!==(u=e.opacity)&&void 0!==u?u:35,35,0,100,5,e=>_({opacity:e}),"%")}
              <button
                type="button"
                class="uc-fp-link-btn"
                @click=${()=>{m.advanced.has(e.id)?m.advanced.delete(e.id):m.advanced.add(e.id),this.triggerPreviewUpdate(!0)}}
              >
                <ha-icon icon=${m.advanced.has(e.id)?"mdi:chevron-up":"mdi:tune-variant"}></ha-icon>
                ${m.advanced.has(e.id)?D(s,"hide_advanced","Hide advanced options"):D(s,"show_advanced","Advanced options")}
              </button>
              ${m.advanced.has(e.id)?this.renderConditionalFieldsGroup(D(s,"zone_advanced","Advanced"),i.qy`
                      ${this.renderSegmentedField(D(s,"zone_shape","Shape"),"",e.shape,[{value:"rect",label:D(s,"shape_rect","Rectangle"),icon:"mdi:vector-square"},{value:"polygon",label:D(s,"shape_polygon","Polygon"),icon:"mdi:vector-polygon"}],t=>{if("polygon"===t&&"polygon"!==e.shape){const e=[{x:k.x,y:k.y},{x:k.x+k.width,y:k.y},{x:k.x+k.width,y:k.y+k.height},{x:k.x,y:k.y+k.height}];_({shape:"polygon",points:$(e)})}else"rect"===t&&"rect"!==e.shape&&_({shape:"rect"})},2)}
                      ${this.renderSliderField(D(s,"zone_inactive_opacity","Opacity while off"),"",null!==(h=e.inactive_opacity)&&void 0!==h?h:0,0,0,100,5,e=>_({inactive_opacity:e}),"%")}
                      ${this.renderFieldSection(D(s,"show_outline","Outline"),D(s,"show_outline_desc","Draw the room edge, even while off."),o,{show_outline:!0===e.show_outline},[this.booleanField("show_outline")],e=>{var t;return _({show_outline:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_outline)})})}
                      ${this.renderFieldSection(D(s,"active_state","Active when state is"),D(s,"active_state_desc","Optional. By default on, open, unlocked, home and playing count as active."),o,{active_state:e.active_state||""},[this.textField("active_state")],e=>{var t,n;return _({active_state:String(null!==(n=null===(t=e.detail.value)||void 0===t?void 0:t.active_state)&&void 0!==n?n:"")||void 0})})}
                      ${this._renderActionFields(e.tap_action,e.hold_action,e.double_tap_action,{action:"nothing"},{action:"nothing"},o,e=>_(e),s)}
                    `):i.s6}
            </div>`:i.s6}
      </div>
    `}_renderLayoutSection(e,t,n,o){var a;const r=e=>{n(e),this.triggerPreviewUpdate()},s=e.aspect_ratio||"auto";return i.qy`
      <div class="settings-section">
        <div class="section-title">${D(o,"layout_section","Image & layout")}</div>
        ${this.renderSegmentedField(D(o,"aspect_ratio","Shape"),D(o,"aspect_ratio_desc","Auto follows the picture. A fixed shape keeps cards in a row the same height."),s,[{value:"auto",label:D(o,"ratio_auto","Auto")},{value:"16:9",label:"16:9"},{value:"4:3",label:"4:3"},{value:"3:2",label:"3:2"},{value:"1:1",label:"1:1"},{value:"3:4",label:"3:4"}],e=>r({aspect_ratio:e||"auto"}),3)}
        ${"auto"!==s?this.renderSegmentedField(D(o,"image_fit","Image fit"),D(o,"image_fit_desc","Markers are placed relative to this frame, so re-check them after changing it."),e.image_fit||"contain",[{value:"contain",label:D(o,"fit_contain","Fit")},{value:"cover",label:D(o,"fit_cover","Fill & crop")},{value:"fill",label:D(o,"fit_fill","Stretch")}],e=>r({image_fit:e||"contain"}),3):i.s6}
        ${this.renderFieldSection(D(o,"dim_when_all_off","Dim when everything is off"),D(o,"dim_when_all_off_desc","Darken the picture while none of the markers or zones are active."),t,{dim_when_all_off:!0===e.dim_when_all_off},[this.booleanField("dim_when_all_off")],e=>{var t;return r({dim_when_all_off:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.dim_when_all_off)})})}
        ${!0===e.dim_when_all_off?this.renderSliderField(D(o,"dim_amount","Dim amount"),"",null!==(a=e.dim_amount)&&void 0!==a?a:45,45,5,90,5,e=>r({dim_amount:e}),"%"):i.s6}
        ${this.renderFileField(D(o,"dark_image","Dark mode image"),D(o,"dark_image_desc","Optional. Shown instead while Home Assistant uses a dark theme. Use the same framing as the main image."),t,e.dark_image||"",e=>r({dark_image:e}))}
      </div>
    `}_render3dSection(e,t,n,o){var a,s;const l=e=>{n(e),this.triggerPreviewUpdate()},c="3d"===e.view,d=(0,r.gf)(t),p=I(e.camera),u=e.camera_presets||[],h=()=>this._lastView.get(e.id)||p,v=e=>({azimuth:Math.round((e.azimuth%360+540)%360-180),elevation:Math.round(e.elevation),zoom:Math.round(100*e.zoom)/100}),m=(e,t)=>l({camera_presets:u.map((n,i)=>i===e?Object.assign(Object.assign({},n),t):n)});return i.qy`
      <div class="settings-section">
        <div class="section-title">${D(o,"view_3d_section","3D view")}</div>
        ${this.renderSegmentedField(D(o,"view_mode","View"),D(o,"view_mode_desc","Show the plan flat, or raise your room zones into a 3D house you can turn."),c?"3d":"2d",[{value:"2d",label:"2D"},{value:"3d",label:D(o,"view_3d","3D (Pro)")}],e=>l({view:"3d"===e?"3d":"2d"}),2)}
        ${c&&!d?i.qy`<div class="uc-fp-pro-note">
              <ha-icon icon="mdi:crown-outline"></ha-icon>
              <span>${D(o,"view_3d_pro","3D view is part of Ultra Card Pro. Without Pro the plan is shown in 2D.")}</span>
            </div>`:i.s6}
        ${c?i.qy`
              ${0===(e.zones||[]).length?i.qy`<div class="uc-fp-pro-note">
                    <ha-icon icon="mdi:information-outline"></ha-icon>
                    <span>${D(o,"view_3d_needs_zones","Walls are raised around your room zones. Draw zones in the Zones section to see them.")}</span>
                  </div>`:i.s6}
              ${this.renderSliderField(D(o,"wall_height","Wall height"),"",null!==(a=e.wall_height)&&void 0!==a?a:10,10,2,40,1,e=>l({wall_height:e}),"%")}
              ${this.renderSliderField(D(o,"wall_opacity","Wall opacity"),"",null!==(s=e.wall_opacity)&&void 0!==s?s:85,85,0,100,5,e=>l({wall_opacity:e}),"%")}
              ${this.renderSliderField(D(o,"camera_tilt","Tilt"),D(o,"camera_tilt_desc","90 looks straight down."),p.elevation,55,15,90,1,e=>l({camera:Object.assign(Object.assign({},p),{elevation:e})}),"°")}
              ${this.renderSliderField(D(o,"camera_turn","Turn"),"",Math.round(p.azimuth),0,-180,180,5,e=>l({camera:Object.assign(Object.assign({},p),{azimuth:e})}),"°")}
              ${this.renderSliderField(D(o,"camera_zoom","Zoom"),"",Math.round(100*p.zoom),100,50,250,5,e=>l({camera:Object.assign(Object.assign({},p),{zoom:e/100})}),"%")}
              ${this.renderFieldSection(D(o,"auto_zoom","Zoom out to fit while turning"),D(o,"auto_zoom_desc","Keeps the whole plan in view from every angle. Zoom sets how close it may get."),t,{auto_zoom:!0===e.auto_zoom},[this.booleanField("auto_zoom")],e=>{var t;return l({auto_zoom:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.auto_zoom)})})}
              ${this.renderFieldSection(D(o,"hide_markers_behind_walls","Hide markers behind walls"),D(o,"hide_markers_behind_walls_desc","Markers disappear while a wall covers them, and come back as you turn."),t,{hide_markers_behind_walls:!0===e.hide_markers_behind_walls},[this.booleanField("hide_markers_behind_walls")],e=>{var t;return l({hide_markers_behind_walls:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.hide_markers_behind_walls)})})}
              <div class="uc-fp-3d-actions">
                <button
                  class="uc-fp-3d-btn"
                  @click=${()=>l({camera:v(h())})}
                  title=${D(o,"use_current_view_desc","Turn the preview with your mouse, then save that angle.")}
                >
                  <ha-icon icon="mdi:camera-outline"></ha-icon>${D(o,"use_current_view","Use the preview angle")}
                </button>
                <button
                  class="uc-fp-3d-btn"
                  @click=${()=>l({camera_presets:[...u,Object.assign({id:`view-${Date.now().toString(36)}`,name:`${D(o,"view_name","View")} ${u.length+1}`},v(h()))]})}
                >
                  <ha-icon icon="mdi:plus"></ha-icon>${D(o,"add_view","Add the preview angle as a view")}
                </button>
              </div>
              ${u.length?i.qy`<div class="uc-fp-3d-presets">
                    <div class="field-description">
                      ${D(o,"views_desc","Views show as buttons on the plan; tap one to fly the camera there.")}
                    </div>
                    ${u.map((e,t)=>i.qy`<div class="uc-fp-3d-preset">
                        <input
                          .value=${e.name||""}
                          aria-label=${D(o,"view_name","View")}
                          @change=${e=>m(t,{name:e.target.value})}
                        />
                        <button
                          class="uc-fp-3d-btn"
                          title=${D(o,"update_view","Use the preview angle")}
                          @click=${()=>m(t,v(h()))}
                        >
                          <ha-icon icon="mdi:camera-retake-outline"></ha-icon>
                        </button>
                        <button
                          class="uc-fp-3d-btn"
                          title=${D(o,"delete_view","Delete")}
                          @click=${()=>l({camera_presets:u.filter((e,n)=>n!==t)})}
                        >
                          <ha-icon icon="mdi:delete-outline"></ha-icon>
                        </button>
                      </div>`)}
                  </div>`:i.s6}
              ${this.renderFieldSection(D(o,"allow_orbit","Let people turn and zoom"),D(o,"allow_orbit_desc","Drag to turn the house, pinch or Ctrl+scroll to zoom."),t,{allow_orbit:!1!==e.allow_orbit},[this.booleanField("allow_orbit")],e=>{var t;return l({allow_orbit:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.allow_orbit)})})}
              ${this.renderSegmentedField(D(o,"quality_3d","Quality"),D(o,"quality_3d_desc","Auto draws at lower resolution on phones and older tablets."),e.quality_3d||"auto",[{value:"auto",label:D(o,"quality_auto","Auto")},{value:"low",label:D(o,"quality_low","Battery saver")},{value:"high",label:D(o,"quality_high","Sharp")}],e=>l({quality_3d:e||"auto"}),3)}
            `:i.s6}
      </div>
    `}renderPreview(e,t,n,o){var a,r;const s=e,l=(null===(a=null==t?void 0:t.locale)||void 0===a?void 0:a.language)||"en",c=this.buildStyleString(this.buildDesignStyles(e,t)),d=this.getHoverEffectClass(e),p=this._resolveImage(s,t),u="live"===o||"ha-preview"===o;if(!p)return i.qy`
        <div class="uc-fp-wrapper ${d}" data-uc-role="pane" style=${c}>
          <div class="uc-fp-empty">
            <ha-icon icon="mdi:floor-plan"></ha-icon>
            <div class="uc-fp-empty-title">${D(l,"empty_title","Add your floor plan")}</div>
            <div class="uc-fp-empty-sub">
              ${D(l,"empty_subtitle","Pick a picture of your floor plan in the General tab, then add lights, sensors and doors as markers.")}
            </div>
          </div>
        </div>
      `;const h=this._frame(s),v=s.markers||[],g=s.zones||[],f=null==t?void 0:t.states,_={markers:v.map(e=>Object.assign(Object.assign({},e),{entity:this.resolveEntity(e.entity,n)||e.entity})),zones:g.map(e=>Object.assign(Object.assign({},e),{entity:this.resolveEntity(e.entity,n)||e.entity}))},b=!0===s.dim_when_all_off&&function(e,t){const n=[...(t.markers||[]).map(e=>({entity:e.entity,active_state:e.active_state})),...(t.zones||[]).map(e=>({entity:e.entity,active_state:e.active_state}))].filter(e=>!!e.entity);return!(!n.length||!e)&&n.every(t=>!m(e[t.entity],t.active_state))}(f,_),y=Math.min(90,Math.max(0,null!==(r=s.dim_amount)&&void 0!==r?r:45)),x=b?`filter:brightness(${Math.round(100-y)/100});`:"",w=this.createGestureHandlers(s.id,{tap_action:s.tap_action,hold_action:s.hold_action,double_tap_action:s.double_tap_action,module:s},t,n),$=w.isActionable&&!(A(s.tap_action)&&A(s.hold_action)&&A(s.double_tap_action));if(this._wants3d(s,t)){const o=this._render3d(s,t,n,l,p,_,b?y/100:0,u);if(o)return i.qy`
          <div class="uc-fp-wrapper ${d}" data-uc-role="pane" style=${c}>
            ${this.wrapWithAnimation(o,e,t)}
          </div>
        `}const k=i.qy`
      <div
        class="uc-fp-stage ${b?"dimmed":""}"
        style=${h.style}
        @pointerdown=${$?w.onPointerDown:i.s6}
        @pointermove=${$?w.onPointerMove:i.s6}
        @pointerup=${$?w.onPointerUp:i.s6}
        @pointerleave=${$?w.onPointerLeave:i.s6}
        @pointercancel=${$?w.onPointerCancel:i.s6}
      >
        <img class=${h.imgClass} style=${x} src=${p} alt="" draggable="false" />
        ${g.length?i.qy`<svg class="uc-fp-zones" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              ${_.zones.map(e=>this._renderZone(e,s,t,n))}
            </svg>`:i.s6}
        ${_.markers.map(e=>this._renderGlow(e,s,t))}
        ${_.markers.map(e=>this._renderMarker(e,s,t,n,l))}
        ${u?this._renderPreviewEditLayer(s,t,n,l):i.s6}
        ${u&&0===v.length&&0===g.length&&"zones"!==this._ed(s.id).mode?i.qy`<div class="uc-fp-hint-chip">
              <ha-icon icon="mdi:map-marker-plus-outline"></ha-icon>
              ${D(l,"preview_hint","Add markers in the General tab")}
            </div>`:i.s6}
      </div>
    `;return i.qy`
      <div class="uc-fp-wrapper ${d}" data-uc-role="pane" style=${c}>
        ${this.wrapWithAnimation(k,e,t)}
      </div>
    `}_wants3d(e,t){return"3d"===e.view&&!this._no3d.has(e.id)&&!("undefined"==typeof document||!function(){if(null!==F)return F;try{const e=document.createElement("canvas");F=!(!e.getContext("webgl2")&&!e.getContext("webgl"))}catch(e){F=!1}return F}())&&(0,r.gf)(t)}_ensure3dLoaded(){return!!customElements.get("uc-floorplan-3d")||(P||(P=Promise.all([n.e(1086),n.e(374)]).then(()=>n(7465)).then(()=>this.triggerPreviewUpdate(!0)).catch(()=>{F=!1,this.triggerPreviewUpdate(!0)})),!1)}_render3d(e,t,n,o,a,r,s,l){var c,d,p,u,m;if(!this._ensure3dLoaded())return null;const g=[],f=new Map;for(const i of r.zones){let o;if("polygon"===i.shape){if(o=w(i.points),o.length<3)continue}else{const e=this._zoneRect(i);if(e.width<=0||e.height<=0)continue;o=[{x:e.x,y:e.y},{x:e.x+e.width,y:e.y},{x:e.x+e.width,y:e.y+e.height},{x:e.x,y:e.y+e.height}]}const a=this._zoneFill(i,e,t),r=a.isLight&&a.active;g.push({id:i.id,points:o,color:a.color,opacity:a.opacity,wallColor:e.wall_color||void 0,lightRgb:r?q(_(a.stateObj)):void 0,lightLevel:r?b(a.stateObj):void 0}),i.entity&&!(A(i.tap_action)&&A(i.hold_action)&&A(i.double_tap_action))&&f.set(i.id,this.createGestureHandlers(`${e.id}-${i.id}`,{tap_action:i.tap_action||{action:"nothing"},hold_action:i.hold_action||{action:"nothing"},double_tap_action:i.double_tap_action||{action:"nothing"},entity:i.entity,module:e},t,n))}const x=[];for(const n of r.markers){if("light"!==h(n.entity))continue;if(!(null!==(c=n.glow)&&void 0!==c?c:!1!==e.glow_lights))continue;const i=null===(d=null==t?void 0:t.states)||void 0===d?void 0:d[n.entity],o=y(b(i),null!==(p=e.glow_intensity)&&void 0!==p?p:70);o<=0||x.push({x:v(n.x),y:v(n.y),rgb:q(_(i)),level:o})}const $={image:a,zones:g,lights:x,wallHeight:Math.min(40,Math.max(2,null!==(u=e.wall_height)&&void 0!==u?u:10)),wallOpacity:Math.min(100,Math.max(0,null!==(m=e.wall_opacity)&&void 0!==m?m:85))/100,view:I(e.camera),interactive:!1!==e.allow_orbit,quality:e.quality_3d||"auto",hideBehindWalls:!0===e.hide_markers_behind_walls,autoZoom:!0===e.auto_zoom,dim:s,dark:this._isDarkMode(t)},z=JSON.stringify($),M=this._scenes.get(e.id),S=M&&M.key===z?M.scene:$;S!==(null==M?void 0:M.scene)&&this._scenes.set(e.id,{key:z,scene:S});for(const e of S.zones)e.gestures=f.get(e.id);const P=k(e.aspect_ratio)||"4 / 3",F=(e.camera_presets||[]).filter(e=>e&&e.name),U=(t,n)=>{var i,o;t.stopPropagation();const a=null===(i=t.currentTarget.closest(".uc-fp-stage"))||void 0===i?void 0:i.querySelector("uc-floorplan-3d");null===(o=null==a?void 0:a.flyTo)||void 0===o||o.call(a,I(n||e.camera))};return i.qy`
      <div class="uc-fp-stage is-3d" style="aspect-ratio:${P};">
        <uc-floorplan-3d
          .scene=${S}
          @fp3d-view-changed=${t=>this._lastView.set(e.id,t.detail)}
          @fp3d-unsupported=${()=>{this._no3d.add(e.id),this.triggerPreviewUpdate(!0)}}
        >
          ${r.markers.map(i=>this._renderMarker(i,e,t,n,o,!0))}
        </uc-floorplan-3d>
        ${F.length?i.qy`<div class="uc-fp-views" role="toolbar" aria-label=${D(o,"camera_presets","Views")}>
              <button class="uc-fp-view-chip" @click=${e=>U(e,null)} title=${D(o,"view_home","Start view")}>
                <ha-icon icon="mdi:home-outline"></ha-icon>
              </button>
              ${F.map(e=>i.qy`<button class="uc-fp-view-chip" @click=${t=>U(t,e)}>${e.name}</button>`)}
            </div>`:i.s6}
        ${l&&0===r.markers.length&&0===g.length?i.qy`<div class="uc-fp-hint-chip">
              <ha-icon icon="mdi:cube-outline"></ha-icon>
              ${D(o,"preview_hint_3d","Draw room zones to raise walls")}
            </div>`:i.s6}
      </div>
    `}_renderGlow(e,t,n){var o,a,r,s;const l=e.entity;if("light"!==h(l))return i.s6;if(!(null!==(o=e.glow)&&void 0!==o?o:!1!==t.glow_lights))return i.s6;const c=null===(a=null==n?void 0:n.states)||void 0===a?void 0:a[l],d=y(b(c),null!==(r=t.glow_intensity)&&void 0!==r?r:70);if(d<=0)return i.s6;const p=_(c),u=Math.min(100,Math.max(1,null!==(s=t.glow_size)&&void 0!==s?s:28)),m=Math.round(.45*d*1e3)/1e3;return i.qy`<div
      class="uc-fp-glow"
      style="left:${v(e.x)}%;top:${v(e.y)}%;width:${u}%;background:radial-gradient(circle, ${x(p,d)} 0%, ${x(p,m)} 35%, ${x(p,0)} 70%);"
    ></div>`}_zoneFill(e,t,n){var i,o,a;const r=e.entity,s=r?null===(i=null==n?void 0:n.states)||void 0===i?void 0:i[r]:void 0,l=m(s,e.active_state),c="light"===h(r),d=e.color||(c&&l?x(_(s)):"")||t.active_color||"var(--primary-color)",p=l?null!==(o=e.opacity)&&void 0!==o?o:35:null!==(a=e.inactive_opacity)&&void 0!==a?a:0,u=c&&l?.4+.6*b(s):1;return{active:l,isLight:c,stateObj:s,color:d,opacity:Math.round(Math.min(100,Math.max(0,p))*u)/100}}_renderPreviewEditLayer(e,t,n,o){const a=e.zones||[],r=this._ed(e.id),s="zones"===r.mode,l=s?a.find(e=>e.id===r.activeZoneId):void 0,c=t=>window.dispatchEvent(new CustomEvent("uc-module-patch-by-id",{detail:{moduleId:e.id,updates:t}})),d=e=>e.stopPropagation(),p=e=>{r.mode=e,"markers"===e&&(r.activeZoneId=""),r.drag=null,r.draft=null,this.triggerPreviewUpdate(!0)};let u="";return s&&(u="polygon"===(null==l?void 0:l.shape)?D(o,"hint_polygon","Click to add corners. Drag a corner or + to reshape, the room to move it. Double-click a corner to remove it."):D(o,"hint_zones","Drag on the plan to draw a room. Drag a room to move it, or any corner to resize it.")),i.qy`
      <div
        class="uc-fp-edit ${s?"editing":""} ${r.drag?"dragging":""}"
        @pointerdown=${t=>{d(t),s&&this._onPlaceDown(t,e,c,o)}}
        @pointermove=${t=>{s&&r.drag&&(d(t),this._onPlaceMove(t,e,c))}}
        @pointerup=${t=>{d(t),s&&this._onPlaceUp(t,e,c,o)}}
        @pointercancel=${t=>{d(t),s&&this._onPlaceUp(t,e,c,o)}}
        @click=${d}
      >
        <svg class="uc-fp-zones edit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${a.map(e=>this._placementZoneShape(e,s&&e.id===r.activeZoneId))}
          ${s&&r.draft?i.JW`<rect class="uc-fp-draft" x=${r.draft.x} y=${r.draft.y} width=${r.draft.width} height=${r.draft.height}></rect>`:i.s6}
        </svg>
        ${a.map(e=>this._zoneLabel(e,t,n,o))}
        ${l?this._placementZoneHandles(l):i.s6}
      </div>
      <div
        class="uc-fp-edit-bar"
        @pointerdown=${d}
        @pointerup=${d}
        @click=${d}
      >
        <button
          type="button"
          class=${s?"":"on"}
          @click=${()=>p("markers")}
          title=${D(o,"mode_markers","Markers")}
        >
          <ha-icon icon="mdi:map-marker"></ha-icon>
        </button>
        <button
          type="button"
          class=${s?"on":""}
          @click=${()=>p("zones")}
          title=${D(o,"edit_rooms_here","Edit rooms on the preview")}
        >
          <ha-icon icon="mdi:vector-square-edit"></ha-icon>
          <span>${D(o,"mode_zones","Room zones")}</span>
        </button>
        ${l?i.qy`<button
              type="button"
              @click=${()=>{r.activeZoneId="",this.triggerPreviewUpdate(!0)}}
            >
              <ha-icon icon="mdi:check"></ha-icon>
              <span>${D(o,"done","Done")}</span>
            </button>`:i.s6}
      </div>
      ${u?i.qy`<div class="uc-fp-hint-chip edit">${u}</div>`:i.s6}
    `}_zoneLabel(e,t,n,o){var a,r,s,l;let c,d;if("polygon"===e.shape){const t=w(e.points);if(!t.length)return i.s6;c=Math.min(...t.map(e=>e.x)),d=Math.min(...t.map(e=>e.y))}else{const t=this._zoneRect(e);c=t.x,d=t.y}const p=this.resolveEntity(e.entity,n)||e.entity||"",u=p?null===(s=null===(r=null===(a=null==t?void 0:t.states)||void 0===a?void 0:a[p])||void 0===r?void 0:r.attributes)||void 0===s?void 0:s.friendly_name:void 0,h=(null===(l=e.name)||void 0===l?void 0:l.trim())||("string"==typeof u?u:"")||D(o,"new_zone","Room");return i.qy`<div class="uc-fp-zone-label" style="left:${c}%;top:${d}%;">${h}</div>`}_renderZone(e,t,n,o){const a=e.entity,{active:r,color:s,opacity:l}=this._zoneFill(e,t,n),c=`fill:${s};fill-opacity:${l};${!0===e.show_outline?`stroke:${s};stroke-opacity:0.8;stroke-width:2px;`:"stroke:none;"}`,d=!a||A(e.tap_action)&&A(e.hold_action)&&A(e.double_tap_action)?null:this.createGestureHandlers(`${t.id}-${e.id}`,{tap_action:e.tap_action||{action:"nothing"},hold_action:e.hold_action||{action:"nothing"},double_tap_action:e.double_tap_action||{action:"nothing"},entity:a,module:t},n,o),p=`uc-fp-zone ${r?"on":""} ${d?"actionable":""}`;if("polygon"===e.shape){const t=w(e.points);return t.length<3?i.s6:d?i.JW`<polygon class=${p} style=${c} points=${$(t)}
            @pointerdown=${d.onPointerDown} @pointermove=${d.onPointerMove} @pointerup=${d.onPointerUp}
            @pointerleave=${d.onPointerLeave} @pointercancel=${d.onPointerCancel}></polygon>`:i.JW`<polygon class=${p} style=${c} points=${$(t)}></polygon>`}const u=this._zoneRect(e);return d?i.JW`<rect class=${p} style=${c} x=${u.x} y=${u.y} width=${u.width} height=${u.height}
          @pointerdown=${d.onPointerDown} @pointermove=${d.onPointerMove} @pointerup=${d.onPointerUp}
          @pointerleave=${d.onPointerLeave} @pointercancel=${d.onPointerCancel}></rect>`:i.JW`<rect class=${p} style=${c} x=${u.x} y=${u.y} width=${u.width} height=${u.height}></rect>`}_renderMarker(e,t,n,o,a,r=!1){var s,c,d,p,u,g,f;const b=e.entity||"",y=b?null===(s=null==n?void 0:n.states)||void 0===s?void 0:s[b]:void 0,w=h(b),$=m(y,e.active_state),k=!y||"unavailable"===y.state,z=Math.min(96,Math.max(8,null!==(d=null!==(c=e.size)&&void 0!==c?c:t.marker_size)&&void 0!==d?d:S)),M=y?this._markerIcon(e,b,n,$):"mdi:help-circle-outline";let P;P=k?"var(--state-unavailable-color, var(--disabled-text-color, #9e9e9e))":$?e.active_color||t.active_color||("light"===w?x(_(y)):"")||`var(--state-${w}-active-color, var(--state-active-color, var(--amber-color, #ffc107)))`:e.inactive_color||t.inactive_color||"var(--state-inactive-color, var(--secondary-text-color, #8a8a8a))";const F=null!==(u=null!==(p=e.show_name)&&void 0!==p?p:t.show_names)&&void 0!==u&&u,q=null!==(f=null!==(g=e.show_state)&&void 0!==g?g:t.show_states)&&void 0!==f&&f,I=this._markerName(e,b,n),U=y?(0,l.formatEntityState)(n,b):b?D(a,"entity_missing","Not found"):D(a,"unbound_marker","Choose an entity"),A=e.label_position||t.label_position||"below",Z="icon"===(t.marker_style||"badge")?"style-icon":"style-badge",C=this.createGestureHandlers(`${t.id}-${e.id}`,{tap_action:e.tap_action||{action:"default"},hold_action:e.hold_action||{action:"more-info"},double_tap_action:e.double_tap_action||{action:"nothing"},entity:b||void 0,module:t},n,o),j=!!b&&C.isActionable,R=[I,y?(0,l.formatEntityState)(n,b):""].filter(Boolean).join(": ");return i.qy`
      <div
        class="uc-fp-marker ${Z} label-${A} ${$?"on":""} ${k?"unavailable":""}"
        style=${r?`--uc-fp-size:${z}px;--uc-fp-color:${P};`:`left:${v(e.x)}%;top:${v(e.y)}%;--uc-fp-size:${z}px;--uc-fp-color:${P};`}
        data-fp-x=${r?v(e.x):i.s6}
        data-fp-y=${r?v(e.y):i.s6}
        title=${R}
        role=${j?"button":i.s6}
        tabindex=${j?"0":i.s6}
        aria-label=${R||i.s6}
        @pointerdown=${j?C.onPointerDown:i.s6}
        @pointermove=${j?C.onPointerMove:i.s6}
        @pointerup=${j?C.onPointerUp:i.s6}
        @pointerleave=${j?C.onPointerLeave:i.s6}
        @pointercancel=${j?C.onPointerCancel:i.s6}
        @keydown=${j?C.onKeyDown:i.s6}
      >
        <div class="uc-fp-badge">
          <ha-icon icon=${M}></ha-icon>
        </div>
        ${F||q?i.qy`<div class="uc-fp-label">
              ${F&&I?i.qy`<span class="uc-fp-label-name">${I}</span>`:i.s6}
              ${q?i.qy`<span class="uc-fp-label-state">${U}</span>`:i.s6}
            </div>`:i.s6}
      </div>
    `}getStyles(){return`\n      .uc-fp-wrapper { box-sizing: border-box; width: 100%; }\n\n      .uc-fp-stage {\n        position: relative;\n        width: 100%;\n        overflow: hidden;\n        border-radius: var(--uc-r-12, 12px);\n        background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));\n        user-select: none;\n        -webkit-user-select: none;\n      }\n      .uc-fp-img {\n        display: block;\n        width: 100%;\n        height: auto;\n        pointer-events: none;\n        -webkit-user-drag: none;\n        transition: filter 0.45s ease;\n      }\n      .uc-fp-img.fixed { position: absolute; inset: 0; height: 100%; object-fit: contain; }\n      .uc-fp-img.fixed.fit-cover { object-fit: cover; }\n      .uc-fp-img.fixed.fit-fill { object-fit: fill; }\n\n      /* Doubled class beats the card's ".card-column svg { height: auto }", which\n         otherwise squares the SVG to its 100x100 viewBox on non-square plans. */\n      svg.uc-fp-zones.uc-fp-zones {\n        position: absolute;\n        inset: 0;\n        width: 100%;\n        height: 100%;\n        max-width: none;\n        max-height: none;\n        pointer-events: none;\n        overflow: visible;\n      }\n      .uc-fp-zone {\n        transition: fill-opacity 0.45s ease, fill 0.45s ease;\n        vector-effect: non-scaling-stroke;\n      }\n      .uc-fp-zone.actionable { pointer-events: visiblePainted; cursor: pointer; }\n\n      .uc-fp-glow {\n        position: absolute;\n        aspect-ratio: 1 / 1;\n        transform: translate(-50%, -50%);\n        border-radius: 50%;\n        pointer-events: none;\n        transition: background 0.45s ease, opacity 0.45s ease;\n      }\n\n      .uc-fp-marker {\n        position: absolute;\n        width: max(44px, calc(var(--uc-fp-size, 24px) + 16px));\n        height: max(44px, calc(var(--uc-fp-size, 24px) + 16px));\n        transform: translate(-50%, -50%);\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        box-sizing: border-box;\n        -webkit-tap-highlight-color: transparent;\n        outline: none;\n      }\n      .uc-fp-marker[role='button'] { cursor: pointer; }\n      .uc-fp-marker:focus-visible .uc-fp-badge {\n        outline: 2px solid var(--primary-color);\n        outline-offset: 2px;\n      }\n      .uc-fp-badge {\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        color: var(--uc-fp-color);\n        transition: color 0.3s ease, border-color 0.3s ease, transform 0.15s ease, box-shadow 0.3s ease;\n      }\n      .uc-fp-badge ha-icon { --mdc-icon-size: var(--uc-fp-size, 24px); display: flex; }\n      .uc-fp-marker.style-badge .uc-fp-badge {\n        width: calc(var(--uc-fp-size, 24px) + 12px);\n        height: calc(var(--uc-fp-size, 24px) + 12px);\n        border-radius: 50%;\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 86%, transparent);\n        border: 1.5px solid color-mix(in srgb, var(--divider-color, rgba(0, 0, 0, 0.12)) 100%, transparent);\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n      }\n      .uc-fp-marker.style-badge.on .uc-fp-badge {\n        border-color: var(--uc-fp-color);\n        box-shadow: 0 0 0 2px color-mix(in srgb, var(--uc-fp-color) 25%, transparent), 0 1px 4px rgba(0, 0, 0, 0.25);\n      }\n      .uc-fp-marker.style-icon .uc-fp-badge {\n        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.55));\n      }\n      .uc-fp-marker.unavailable .uc-fp-badge { opacity: 0.7; }\n      .uc-fp-marker[role='button']:active .uc-fp-badge { transform: scale(0.92); }\n\n      .uc-fp-label {\n        position: absolute;\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        gap: 1px;\n        padding: 2px 7px;\n        border-radius: 8px;\n        /* The theme's pane (::before) over a solid backing: glass panes are see-through, and the plan\n           under a label can be dark in a light theme, so the label keeps a backing its text can be read on. */\n        background: var(--uc-ink-backing, var(--primary-background-color, #fff));\n        color: var(--primary-text-color);\n        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n        font-size: 11px;\n        line-height: 1.25;\n        white-space: nowrap;\n        max-width: 160px;\n        pointer-events: none;\n        z-index: 1;\n      }\n      .uc-fp-label::before {\n        content: '';\n        position: absolute;\n        inset: 0;\n        z-index: -1;\n        border-radius: inherit;\n        background: var(--uc-pane-bg, var(--card-background-color, #fff));\n      }\n      .uc-fp-label span { overflow: hidden; text-overflow: ellipsis; max-width: 100%; }\n      .uc-fp-label-name { font-weight: 600; }\n      .uc-fp-label-state { color: var(--secondary-text-color); }\n      .uc-fp-marker.label-below .uc-fp-label { top: calc(100% - 6px); left: 50%; transform: translateX(-50%); }\n      .uc-fp-marker.label-above .uc-fp-label { bottom: calc(100% - 6px); left: 50%; transform: translateX(-50%); }\n      .uc-fp-marker.label-left .uc-fp-label { right: calc(100% - 6px); top: 50%; transform: translateY(-50%); align-items: flex-end; }\n      .uc-fp-marker.label-right .uc-fp-label { left: calc(100% - 6px); top: 50%; transform: translateY(-50%); align-items: flex-start; }\n\n      .uc-fp-hint-chip {\n        position: absolute;\n        left: 50%;\n        bottom: 10px;\n        transform: translateX(-50%);\n        display: flex;\n        align-items: center;\n        gap: 6px;\n        padding: 6px 12px;\n        border-radius: 999px;\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 90%, transparent);\n        color: var(--primary-text-color);\n        font-size: 12px;\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n        pointer-events: none;\n        white-space: nowrap;\n      }\n      .uc-fp-hint-chip ha-icon { --mdc-icon-size: 16px; color: var(--uc-primary-ink, var(--primary-color)); }\n\n      /* 3D view */\n      /* The house floats on the card itself: no inner panel. */\n      .uc-fp-stage.is-3d { background: transparent; }\n      .uc-fp-stage.is-3d .uc-fp-marker { transition: opacity 0.18s ease, visibility 0.18s; }\n      .uc-fp-stage.is-3d .uc-fp-marker[data-fp-behind] { opacity: 0; visibility: hidden; pointer-events: none; }\n      .uc-fp-stage.is-3d uc-floorplan-3d { position: absolute; inset: 0; display: block; }\n      .uc-fp-views {\n        position: absolute;\n        left: 8px;\n        right: 8px;\n        bottom: 8px;\n        display: flex;\n        gap: 6px;\n        overflow-x: auto;\n        scrollbar-width: none;\n        z-index: 2;\n      }\n      .uc-fp-view-chip {\n        flex: 0 0 auto;\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        min-height: 32px;\n        min-width: 32px;\n        padding: 0 12px;\n        border: none;\n        border-radius: 999px;\n        font: inherit;\n        font-size: 12px;\n        font-weight: 600;\n        color: var(--primary-text-color);\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 88%, transparent);\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n        cursor: pointer;\n        backdrop-filter: blur(8px);\n        -webkit-backdrop-filter: blur(8px);\n      }\n      .uc-fp-view-chip:has(ha-icon) { padding: 0; }\n      .uc-fp-view-chip ha-icon { --mdc-icon-size: 18px; }\n      .uc-fp-view-chip:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }\n      .uc-fp-3d-presets { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }\n      .uc-fp-3d-preset { display: flex; gap: 8px; align-items: center; }\n      .uc-fp-3d-preset input {\n        flex: 1;\n        min-width: 0;\n        padding: 8px 10px;\n        border-radius: 8px;\n        border: 1px solid var(--divider-color);\n        background: var(--uc-pane-bg, var(--card-background-color));\n        color: var(--primary-text-color);\n        font: inherit;\n      }\n      .uc-fp-3d-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }\n      .uc-fp-3d-btn {\n        display: inline-flex;\n        align-items: center;\n        gap: 6px;\n        padding: 8px 12px;\n        border-radius: 8px;\n        border: 1px solid var(--divider-color);\n        background: transparent;\n        color: var(--primary-text-color);\n        font: inherit;\n        font-size: 13px;\n        cursor: pointer;\n      }\n      .uc-fp-3d-btn ha-icon { --mdc-icon-size: 18px; }\n      .uc-fp-pro-note {\n        display: flex;\n        gap: 8px;\n        align-items: flex-start;\n        padding: 10px 12px;\n        margin-bottom: 16px;\n        border-radius: 8px;\n        background: color-mix(in srgb, var(--primary-color) 10%, transparent);\n        font-size: 13px;\n        line-height: 1.4;\n      }\n      .uc-fp-pro-note ha-icon { --mdc-icon-size: 18px; color: var(--uc-primary-ink, var(--primary-color)); flex: 0 0 auto; }\n\n      .uc-fp-empty {\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        justify-content: center;\n        text-align: center;\n        gap: 8px;\n        min-height: 180px;\n        padding: 24px 16px;\n        box-sizing: border-box;\n        border: 2px dashed var(--divider-color, rgba(127, 127, 127, 0.35));\n        border-radius: var(--uc-r-12, 12px);\n        color: var(--secondary-text-color);\n      }\n      .uc-fp-empty ha-icon { --mdc-icon-size: 44px; color: var(--uc-primary-ink, var(--primary-color)); }\n      .uc-fp-empty-title { font-size: 16px; font-weight: 600; color: var(--primary-text-color); }\n      .uc-fp-empty-sub { font-size: 13px; line-height: 1.45; max-width: 360px; }\n\n      /* ── Editor ── */\n      .uc-fp-section-desc,\n      .uc-fp-placement-hint {\n        font-size: 12px;\n        line-height: 1.5;\n        color: var(--secondary-text-color);\n        margin-bottom: 12px;\n      }\n      .uc-fp-placement { margin-bottom: 14px; }\n      .uc-fp-placement-hint { margin-bottom: 6px; }\n      .uc-fp-placement-msg { font-size: 12px; margin-top: 6px; color: var(--warning-color, #ff9800); }\n      .uc-fp-place { touch-action: none; cursor: crosshair; border: 1px solid var(--divider-color); }\n      .uc-fp-place .uc-fp-zones { pointer-events: none; }\n      .uc-fp-place.mode-zones .uc-fp-place-zone { pointer-events: visiblePainted; cursor: move; }\n      .uc-fp-place-zone {\n        fill: var(--primary-color, #03a9f4);\n        fill-opacity: 0.18;\n        stroke: var(--primary-color, #03a9f4);\n        stroke-width: 2px;\n        vector-effect: non-scaling-stroke;\n      }\n      .uc-fp-place.mode-markers .uc-fp-place-zone { fill-opacity: 0.08; stroke-opacity: 0.4; }\n      .uc-fp-place-zone.selected { fill-opacity: 0.32; stroke-dasharray: 4 3; }\n      .uc-fp-draft {\n        fill: var(--primary-color, #03a9f4);\n        fill-opacity: 0.2;\n        stroke: var(--primary-color, #03a9f4);\n        stroke-width: 2px;\n        stroke-dasharray: 4 3;\n        vector-effect: non-scaling-stroke;\n      }\n      .uc-fp-place-marker {\n        position: absolute;\n        width: 30px;\n        height: 30px;\n        transform: translate(-50%, -50%);\n        border-radius: 50%;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        background: var(--uc-pane-bg, var(--card-background-color, #fff));\n        color: var(--primary-text-color);\n        border: 2px solid var(--divider-color, rgba(0, 0, 0, 0.2));\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);\n        cursor: grab;\n        box-sizing: border-box;\n      }\n      .uc-fp-place-marker ha-icon { --mdc-icon-size: 16px; pointer-events: none; }\n      .uc-fp-place-marker.selected {\n        border-color: var(--primary-color, #03a9f4);\n        background: var(--primary-color, #03a9f4);\n        color: var(--text-primary-color, #fff);\n        z-index: 2;\n      }\n      .uc-fp-place.mode-zones .uc-fp-place-marker { opacity: 0.45; pointer-events: none; }\n      .uc-fp-place-handle {\n        position: absolute;\n        width: 16px;\n        height: 16px;\n        transform: translate(-50%, -50%);\n        border-radius: 50%;\n        background: var(--primary-color, #03a9f4);\n        border: 2px solid var(--card-background-color, #fff);\n        cursor: nwse-resize;\n        box-sizing: border-box;\n        z-index: 3;\n      }\n      .uc-fp-place-handle.corner-tr,\n      .uc-fp-place-handle.corner-bl { cursor: nesw-resize; }\n      .uc-fp-place-handle.vertex {\n        width: 14px;\n        height: 14px;\n        background: var(--uc-pane-bg, var(--card-background-color, #fff));\n        border: 2px solid var(--primary-color, #03a9f4);\n        cursor: move;\n        touch-action: none;\n      }\n      .uc-fp-place-handle.mid {\n        width: 11px;\n        height: 11px;\n        border-radius: 3px;\n        opacity: 0.6;\n        cursor: copy;\n        z-index: 2;\n      }\n      .uc-fp-place-handle.mid::after {\n        content: '+';\n        position: absolute;\n        inset: 0;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        font: 700 10px/1 system-ui, sans-serif;\n        color: var(--text-primary-color, #fff);\n      }\n      .uc-fp-place-handle.mid:hover { opacity: 1; }\n\n      .uc-fp-edit { position: absolute; inset: 0; pointer-events: none; z-index: 4; }\n      .uc-fp-edit.editing { pointer-events: auto; touch-action: none; cursor: crosshair; }\n      .uc-fp-edit.editing .uc-fp-place-zone { pointer-events: visiblePainted; cursor: move; }\n      .uc-fp-edit:not(.editing) .uc-fp-place-zone {\n        fill-opacity: 0;\n        stroke-opacity: 0.6;\n        stroke-dasharray: 4 3;\n      }\n      .uc-fp-zone-label {\n        position: absolute;\n        transform: translate(4px, 4px);\n        max-width: 40%;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        padding: 1px 6px;\n        border-radius: 6px;\n        font-size: 11px;\n        line-height: 16px;\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 85%, transparent);\n        color: var(--primary-text-color);\n        pointer-events: none;\n      }\n      .uc-fp-edit-bar {\n        position: absolute;\n        top: 8px;\n        left: 8px;\n        z-index: 5;\n        display: flex;\n        gap: 2px;\n        padding: 3px;\n        border-radius: 999px;\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 92%, transparent);\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n      }\n      .uc-fp-edit-bar button {\n        display: flex;\n        align-items: center;\n        gap: 4px;\n        padding: 4px 8px;\n        border: 0;\n        border-radius: 999px;\n        background: transparent;\n        color: var(--primary-text-color);\n        font: inherit;\n        font-size: 12px;\n        cursor: pointer;\n      }\n      .uc-fp-edit-bar button.on { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }\n      .uc-fp-edit-bar ha-icon { --mdc-icon-size: 16px; }\n      .uc-fp-hint-chip.edit {\n        z-index: 5;\n        bottom: 6px;\n        padding: 3px 10px;\n        font-size: 11px;\n        white-space: normal;\n        max-width: calc(100% - 24px);\n        text-align: center;\n        opacity: 0.9;\n      }\n      .uc-fp-edit.dragging ~ .uc-fp-hint-chip.edit { display: none; }\n\n      .uc-fp-note {\n        display: flex;\n        gap: 8px;\n        align-items: flex-start;\n        padding: 10px 12px;\n        margin-bottom: 12px;\n        border-radius: 8px;\n        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);\n        font-size: 12px;\n        line-height: 1.5;\n        color: var(--secondary-text-color);\n      }\n      .uc-fp-note ha-icon { --mdc-icon-size: 18px; color: var(--uc-primary-ink, var(--primary-color)); flex-shrink: 0; }\n      .uc-fp-empty-rows {\n        font-size: 13px;\n        color: var(--secondary-text-color);\n        padding: 8px 0 12px;\n      }\n\n      .uc-fp-row {\n        border: 1px solid var(--divider-color);\n        border-radius: 10px;\n        margin-bottom: 8px;\n        background: var(--uc-pane-bg, var(--card-background-color));\n        overflow: hidden;\n      }\n      .uc-fp-row.selected { border-color: var(--primary-color); }\n      .uc-fp-row-head { display: flex; align-items: center; gap: 4px; padding-right: 4px; }\n      .uc-fp-row-main {\n        flex: 1;\n        min-width: 0;\n        min-height: 48px;\n        display: flex;\n        align-items: center;\n        gap: 10px;\n        padding: 8px 10px;\n        background: none;\n        border: none;\n        color: var(--primary-text-color);\n        font: inherit;\n        text-align: left;\n        cursor: pointer;\n      }\n      .uc-fp-row-main ha-icon { --mdc-icon-size: 20px; color: var(--uc-primary-ink, var(--primary-color)); flex-shrink: 0; }\n      .uc-fp-row-title { font-weight: 600; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n      .uc-fp-row-sub { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; margin-left: auto; }\n      .uc-fp-chevron { color: var(--secondary-text-color) !important; }\n      .uc-fp-icon-btn {\n        width: 44px;\n        height: 44px;\n        flex-shrink: 0;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        border: none;\n        border-radius: 8px;\n        background: none;\n        color: var(--secondary-text-color);\n        cursor: pointer;\n      }\n      .uc-fp-icon-btn:hover { background: rgba(127, 127, 127, 0.12); }\n      .uc-fp-icon-btn.on { color: var(--uc-primary-ink, var(--primary-color)); background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12); }\n      .uc-fp-row-body { padding: 4px 12px 12px; border-top: 1px solid var(--divider-color); }\n      .uc-fp-add-row { display: flex; gap: 8px; flex-wrap: wrap; }\n      .uc-fp-add-btn {\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        gap: 6px;\n        min-height: 44px;\n        padding: 8px 16px;\n        border-radius: 10px;\n        border: 1px dashed var(--primary-color);\n        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.06);\n        color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color));\n        font: inherit;\n        font-weight: 600;\n        cursor: pointer;\n        flex: 1;\n      }\n      .uc-fp-add-btn ha-icon { --mdc-icon-size: 18px; }\n      .uc-fp-link-btn {\n        display: inline-flex;\n        align-items: center;\n        gap: 6px;\n        min-height: 44px;\n        padding: 6px 4px;\n        margin-bottom: 8px;\n        border: none;\n        background: none;\n        color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color));\n        font: inherit;\n        font-size: 13px;\n        font-weight: 600;\n        cursor: pointer;\n      }\n      .uc-fp-link-btn ha-icon { --mdc-icon-size: 18px; }\n      .uc-fp-inline-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n      ${o.m.getSliderStyles()}\n    `}}},3488(e,t,n){n.d(t,{SB:()=>l,b5:()=>s,gf:()=>r});var i=n(2618),o=n(378),a=n(935);function r(e){var t,n,i,a;if(!e)return!1;try{const r=o.xd.checkIntegrationAuth(e);if("pro"===(null===(t=null==r?void 0:r.subscription)||void 0===t?void 0:t.tier)&&"active"===(null===(n=null==r?void 0:r.subscription)||void 0===n?void 0:n.status))return!0;if(o.xd.isAuthenticated()){const e=o.xd.getCurrentUser();if("pro"===(null===(i=null==e?void 0:e.subscription)||void 0===i?void 0:i.tier)&&"active"===(null===(a=null==e?void 0:e.subscription)||void 0===a?void 0:a.status))return!0}}catch(e){return!1}return!1}function s(e,t,n){const o=function(e,t){const n=e||function(){var e;try{return null===(e=document.querySelector("home-assistant"))||void 0===e?void 0:e.hass}catch(e){return}}();if(!(null==n?void 0:n.states))return null;const i=n.states["sensor.ultra_card_pro_cloud_authentication_status"];if(!i)return(0,a.kg)("editor.pro.status_not_installed",t,"Already have Pro? Install Ultra Card Connect and sign in to unlock it here.");const o=i.attributes||{};return"unavailable"===i.state||"unknown"===i.state?(0,a.kg)("editor.pro.status_unreachable",t,"Ultra Card Connect can't reach ultracard.io right now. If you have Pro, it unlocks again when the connection is back."):"connected"===i.state&&o.authenticated?"pro"===o.subscription_tier&&o.subscription_status&&"active"!==o.subscription_status?(0,a.kg)("editor.pro.status_inactive",t,"Your Pro subscription is {status}. Renew it on ultracard.io to unlock this.").replace("{status}",String(o.subscription_status)):null:o.needs_reauth?(0,a.kg)("editor.pro.status_reauth",t,"Ultra Card Connect needs you to sign in again (Settings → Devices & services → Ultra Card Connect)."):(0,a.kg)("editor.pro.status_signed_out",t,"Already have Pro? Sign in to Ultra Card Connect from the Ultra Card Hub in the sidebar.")}(n,e);return i.qy`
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
        ${(0,a.kg)("editor.pro.feature_locked",e,"Pro Feature")}
      </div>
      <div
        style="font-size: 14px; color: var(--secondary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5;"
      >
        ${t}
      </div>
      ${o?i.qy`<div
            role="status"
            style="font-size: 13px; color: var(--primary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5; padding: 8px 12px; border-radius: 8px; background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);"
          >
            ${o}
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
        ${(0,a.kg)("editor.pro.upgrade_button",e,"Upgrade to Pro")}
      </a>
    </div>
  `}function l(e,t){return i.qy`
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
          ${(0,a.kg)("editor.pro.feature_locked",e,"Pro Feature")}
        </div>
      </div>
    </div>
  `}}};