export const __webpack_esm_ids__=[6116];export const __webpack_esm_modules__={1644(e,t,i){i.d(t,{UltraFloorplanModule:()=>G});var o=i(2618),n=i(3307),a=i(935),r=i(3488);class s{constructor(){this.state={z:1,tx:0,ty:0},this._pointers=new Map,this._pinch=null,this._pan=null,this._lastTap=null,this.doubleTapZoomIn=!0,this.suppressTap=!1,this.onPointerDown=e=>{const t=e.currentTarget;if(this._pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.suppressTap=!1,2===this._pointers.size){const[e,i]=[...this._pointers.values()],o=this._local(t,{clientX:(e.x+i.x)/2,clientY:(e.y+i.y)/2});return this._pinch={d:Math.hypot(e.x-i.x,e.y-i.y),z:this.state.z,cx:o.x,cy:o.y},this._pan=null,void(this.suppressTap=!0)}this.state.z>1&&(this._pan={x:e.clientX,y:e.clientY,tx:this.state.tx,ty:this.state.ty,moved:!1})},this.onPointerMove=e=>{var t;if(!this._pointers.has(e.pointerId))return;const i=e.currentTarget;if(this._pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this._pinch&&this._pointers.size>=2){const[t,o]=[...this._pointers.values()],n=Math.hypot(t.x-o.x,t.y-o.y),a=this._local(i,{clientX:(t.x+o.x)/2,clientY:(t.y+o.y)/2}),r=this._pinch,s=Math.max(1,Math.min(5,r.z*n/Math.max(1,r.d))),l=this.state,d=(r.cx-l.tx)/l.z,c=(r.cy-l.ty)/l.z;return l.z=s,l.tx=a.x-d*s,l.ty=a.y-c*s,r.cx=a.x,r.cy=a.y,this._apply(i),void e.preventDefault()}const o=this._pan;if(o){const n=e.clientX-o.x,a=e.clientY-o.y;if(!o.moved&&Math.hypot(n,a)<6)return;o.moved||null===(t=i.setPointerCapture)||void 0===t||t.call(i,e.pointerId),o.moved=!0,this.suppressTap=!0,this.state.tx=o.tx+n,this.state.ty=o.ty+a,this._apply(i),e.preventDefault()}},this.onPointerUp=e=>{var t,i;const o=e.currentTarget,n=!!this._pinch;this._pointers.delete(e.pointerId),this._pointers.size<2&&(this._pinch=null);const a=this._pan;if(0===this._pointers.size&&(this._pan=null),n||(null==a?void 0:a.moved))return void(this._lastTap=null);if(null===(i=null===(t=e.target)||void 0===t?void 0:t.closest)||void 0===i?void 0:i.call(t,".uc-fp-marker"))return;const r=performance.now(),s=this._lastTap;if(s&&r-s.t<320&&Math.hypot(e.clientX-s.x,e.clientY-s.y)<30){this._lastTap=null;const t=this._local(o,e);this.state.z>1?this.reset(o):this.doubleTapZoomIn&&this._zoomAt(o,2.5,t.x,t.y,!0)}else this._lastTap={t:r,x:e.clientX,y:e.clientY}},this.onPointerCancel=e=>{this._pointers.delete(e.pointerId),this._pinch=null,this._pan=null},this.onWheel=e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const t=e.currentTarget,i=this._local(t,e);this._zoomAt(t,this.state.z*Math.exp(.0015*-e.deltaY),i.x,i.y)}}_layer(e){return e.querySelector(":scope > .uc-fp-zoom")}_apply(e,t=!1){const i=this._layer(e),o=e.clientWidth||1,n=e.clientHeight||1,a=this.state;a.z=Math.max(1,Math.min(5,a.z)),a.tx=Math.min(0,Math.max(o-o*a.z,a.tx)),a.ty=Math.min(0,Math.max(n-n*a.z,a.ty)),a.z<=1.001&&Object.assign(a,{z:1,tx:0,ty:0}),e.classList.toggle("zoomed",a.z>1),i&&(i.classList.toggle("animate",t),i.style.transform=a.z>1?`translate(${a.tx}px,${a.ty}px) scale(${a.z})`:"",i.style.setProperty("--uc-fp-zoom",String(a.z)))}_zoomAt(e,t,i,o,n=!1){const a=this.state,r=Math.max(1,Math.min(5,t)),s=(i-a.tx)/a.z,l=(o-a.ty)/a.z;a.z=r,a.tx=i-s*r,a.ty=o-l*r,this._apply(e,n)}_local(e,t){const i=e.getBoundingClientRect();return{x:t.clientX-i.left,y:t.clientY-i.top}}reset(e){Object.assign(this.state,{z:1,tx:0,ty:0}),this._apply(e,!0)}}const l=[{kind:"floor_lamp",icon:"mdi:floor-lamp",label:"Floor lamp",group:"smart",size:[.45,.45,1.6],domains:["light"]},{kind:"table_lamp",icon:"mdi:lamp",label:"Table lamp",group:"smart",size:[.32,.32,.5],domains:["light"]},{kind:"ceiling_light",icon:"mdi:ceiling-light",label:"Ceiling light",group:"smart",size:[.5,.5,.35],ceiling:!0,domains:["light"]},{kind:"tv",icon:"mdi:television",label:"TV",group:"smart",size:[1.45,.4,1.05],domains:["media_player","remote"]},{kind:"speaker",icon:"mdi:speaker",label:"Speaker",group:"smart",size:[.22,.22,.95],domains:["media_player"]},{kind:"ceiling_fan",icon:"mdi:ceiling-fan",label:"Ceiling fan",group:"smart",size:[1.3,1.3,.35],ceiling:!0,domains:["fan"]},{kind:"standing_fan",icon:"mdi:fan",label:"Standing fan",group:"smart",size:[.45,.4,1.2],domains:["fan"]},{kind:"bin",icon:"mdi:delete-variant",label:"Wheelie bin",group:"smart",size:[.58,.72,1.07]},{kind:"door",icon:"mdi:door",label:"Door",group:"smart",size:[.9,.12,2.05],domains:["lock","binary_sensor"]},{kind:"window_blind",icon:"mdi:roller-shade",label:"Window blind",group:"smart",size:[1.2,.12,1.4],lift:80,domains:["cover"]},{kind:"washer",icon:"mdi:washing-machine",label:"Washer / dryer",group:"smart",size:[.6,.6,.85]},{kind:"fridge",icon:"mdi:fridge",label:"Fridge",group:"smart",size:[.7,.7,1.8]},{kind:"robot_vacuum",icon:"mdi:robot-vacuum",label:"Robot vacuum",group:"smart",size:[.35,.35,.1],domains:["vacuum"]},{kind:"sofa",icon:"mdi:sofa",label:"Sofa",group:"furniture",size:[2.1,.92,.82]},{kind:"armchair",icon:"mdi:sofa-single",label:"Armchair",group:"furniture",size:[.85,.85,.82]},{kind:"bed",icon:"mdi:bed",label:"Bed",group:"furniture",size:[1.6,2.1,.95]},{kind:"table",icon:"mdi:table-furniture",label:"Table",group:"furniture",size:[1.6,.9,.75]},{kind:"chair",icon:"mdi:chair-rolling",label:"Chair",group:"furniture",size:[.45,.5,.9]},{kind:"desk",icon:"mdi:desk",label:"Desk",group:"furniture",size:[1.4,.7,.75]},{kind:"cabinet",icon:"mdi:dresser",label:"Cabinet",group:"furniture",size:[1.2,.45,.8]},{kind:"plant",icon:"mdi:flower",label:"Plant",group:"furniture",size:[.5,.5,1.1]},{kind:"rug",icon:"mdi:rug",label:"Rug",group:"furniture",size:[2,1.4,.02]},{kind:"box",icon:"mdi:cube-outline",label:"Block",group:"furniture",size:[1,1,1]}];function d(e){return l.find(t=>t.kind===e)||l[l.length-1]}function c(e,t){const i=e.split(".")[0]||"",o=(t||"").toLowerCase(),n=e.toLowerCase();return"light"===i?/ceiling|pendant|spot|downlight/.test(n)?"ceiling_light":"floor_lamp":"fan"===i?/ceiling/.test(n)?"ceiling_fan":"standing_fan":"media_player"===i?"speaker"===o||/speaker|sonos|echo|homepod|nest_audio/.test(n)?"speaker":"tv":"remote"===i?"tv":"vacuum"===i?"robot_vacuum":"lock"===i?"door":"cover"===i?"door"===o||"garage"===o||"gate"===o?"door":"window_blind":"binary_sensor"!==i||"door"!==o&&"garage_door"!==o&&"opening"!==o?"binary_sensor"===i&&"window"===o?"window_blind":/washer|washing|dryer|laundry/.test(n)?"washer":/fridge|refrigerator|freezer/.test(n)?"fridge":/bin|waste|trash|garbage|recycl|rubbish|refuse/.test(n)?"bin":null:"door"}const p=["plan","plain","wood","light_wood","dark_wood","herringbone","tile","marble","carpet","concrete"],u=["paint","plaster","brick","stone","wood_panel","concrete","glass"],h={plan:"Plan picture",plain:"Plain color",wood:"Wood",light_wood:"Light wood",dark_wood:"Dark wood",herringbone:"Herringbone",tile:"Tile",marble:"Marble",carpet:"Carpet",concrete:"Concrete",paint:"Paint",plaster:"Plaster",brick:"Brick",stone:"Stone",wood_panel:"Wood panels",glass:"Glass"};i(3534);var v=i(7907),m=/*#__PURE__*/i(9760),f=/*#__PURE__*/i(9665);const _=new Set(["light","switch","fan","input_boolean","binary_sensor","automation","siren","humidifier","remote","script"]),g=new Set(["on","open","opening","closing","unlocked","unlocking","jammed","home","playing","cleaning","returning","active","heat","cool","heat_cool","auto","dry","fan_only","triggered","arming","pending","detected"]),b=new Set(["unavailable","unknown",""]);function y(e){if(!e)return"";const t=e.indexOf(".");return t>0?e.slice(0,t):""}function w(e,t=50){const i="number"==typeof e?e:Number(e);return Number.isFinite(i)?Math.round(10*Math.min(100,Math.max(0,i)))/10:t}function x(e,t){var i;if(!e)return!1;const o=String(null!==(i=e.state)&&void 0!==i?i:"");if(void 0!==t&&""!==t.trim())return t.split(",").map(e=>e.trim()).filter(Boolean).includes(o);if(b.has(o))return!1;const n=y(e.entity_id);if(_.has(n))return"on"===o;switch(n){case"alarm_control_panel":return"disarmed"!==o;case"climate":case"water_heater":case"media_player":return"off"!==o&&"idle"!==o&&"standby"!==o;case"lock":return"locked"!==o&&"locking"!==o;case"cover":case"valve":return"closed"!==o;case"person":case"device_tracker":return"home"===o;case"timer":return"active"===o;default:return g.has(o)}}function $(e){const t=Math.min(4e4,Math.max(1e3,e))/100,i=e=>Math.round(Math.min(255,Math.max(0,e))),o=t<=66?255:329.698727446*Math.pow(t-60,-.1332047592),n=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*Math.pow(t-60,-.0755148492),a=t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;return{r:i(o),g:i(n),b:i(a)}}new Set(["light","switch","fan","input_boolean","automation","lock","cover"]);const k={r:255,g:196,b:120};function z(e){const t=(null==e?void 0:e.attributes)||{},i=function(e){if(!Array.isArray(e)||e.length<3)return null;const[t,i,o]=e.map(Number);if(![t,i,o].every(e=>"number"==typeof e&&Number.isFinite(e)))return null;const n=e=>Math.round(Math.min(255,Math.max(0,null!=e?e:0)));return{r:n(t),g:n(i),b:n(o)}}(t.rgb_color);if(i)return i;const o=Number(t.color_temp_kelvin);if(Number.isFinite(o)&&o>0)return $(o);const n=Number(t.color_temp);return Number.isFinite(n)&&n>0?$(1e6/n):k}function F(e){var t;if(!e||"on"!==e.state)return 0;const i=Number(null===(t=e.attributes)||void 0===t?void 0:t.brightness);return Number.isFinite(i)?Math.min(1,Math.max(0,i/255)):1}function M(e,t){if(e<=0)return 0;const i=Math.min(100,Math.max(0,t))/100;return Math.round(i*(.35+.65*Math.min(1,e))*1e3)/1e3}function S(e,t=1){return t>=1?`rgb(${e.r}, ${e.g}, ${e.b})`:`rgba(${e.r}, ${e.g}, ${e.b}, ${t})`}function j(e){if(!e)return[];const t=[];for(const i of e.trim().split(/\s+|;/)){if(!i)continue;const[e,o]=i.split(","),n=Number(e),a=Number(o);Number.isFinite(n)&&Number.isFinite(a)&&t.push({x:w(n),y:w(a)})}return t}function P(e){return e.map(e=>`${w(e.x)},${w(e.y)}`).join(" ")}function I(e){if(!e||"auto"===e)return null;const[t,i]=e.split(":");return t&&i?`${t} / ${i}`:null}function q(e){const t=new Set;for(const i of e.markers||[])(null==i?void 0:i.entity)&&t.add(i.entity);for(const i of e.zones||[])(null==i?void 0:i.entity)&&t.add(i.entity);for(const i of e.objects_3d||[])(null==i?void 0:i.entity)&&t.add(i.entity);return[...t]}function O(e,t,i){const o=i.width||1,n=i.height||1;return{x:w((e-i.left)/o*100),y:w((t-i.top)/n*100)}}const D=["tl","tr","bl","br"],C="uc-module-patch-by-id",U=24,A={tv:[120,150,255],speaker:[120,205,255],bin:[255,170,40],robot_vacuum:[80,220,140],washer:[80,200,255]};let R=null,W=null;function T(e){return[e.r,e.g,e.b]}const Z=[[59,130,246],[34,195,195],[123,211,137],[245,185,66],[240,100,60]];function E(e){const t=(e,t,i,o)=>"number"==typeof e&&Number.isFinite(e)?Math.min(o,Math.max(i,e)):t;return{azimuth:t(null==e?void 0:e.azimuth,0,-360,360),elevation:t(null==e?void 0:e.elevation,55,15,90),zoom:t(null==e?void 0:e.zoom,1,.5,2.5)}}const N={ui_action:{actions:["default","more-info","toggle","navigate","url","perform-action","assist","nothing"]}};function H(e,t,i){return(0,a.kg)(`editor.floorplan.${t}`,e,i)}function L(e){return!e||"nothing"===e.action}class G extends n.m{constructor(){super(...arguments),this._lastView=new Map,this._no3d=new Set,this._scenes=new Map,this._history=new Map,this._floorSel=new Map,this._zoom2d=new Map,this.metadata={type:"floorplan",title:"Floorplan",description:"A picture of your home with live entity markers, glowing lights and room zones — a friendly Picture Elements",author:"WJD Designs",version:"1.0.0",icon:"mdi:floor-plan",category:"interactive",tags:["floorplan","floor plan","picture elements","map","rooms","lights","markers","interactive"]},this._editor=new Map}createDefault(e,t){return{id:e||this.generateId("floorplan"),type:"floorplan",image:"",dark_image:"",markers:[],zones:[],aspect_ratio:"auto",image_fit:"contain",marker_style:"badge",marker_size:U,show_names:!1,show_states:!1,label_position:"below",active_color:"",inactive_color:"",glow_lights:!0,glow_intensity:70,glow_size:28,dim_when_all_off:!1,dim_amount:45,tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}validate(e){const t=[];return e.id||t.push("Module ID is required"),e.type||t.push("Module type is required"),{valid:0===t.length,errors:t}}getRuntimeEntityIds(e){const t=e,i=[...(t.zones||[]).flatMap(e=>[e.temperature_entity,e.motion_entity]),...(t.people||[]).flatMap(e=>[e.entity,e.room_entity]),t.sun_light?"sun.sun":void 0].filter(e=>!!e);return[...q({markers:t.markers||[],zones:t.zones||[],objects_3d:t.objects_3d||[]}),...i].filter(e=>e.includes("."))}_ed(e){let t=this._editor.get(e);return t||(t={mode:"markers",activeMarkerId:"",activeZoneId:"",activeObjectId:"",picker:!1,wallMode:"walls",wallDraft:null,measure:null,aspect:.75,expanded:new Set,advanced:new Set,drag:null,draft:null,message:"",lastVertexTap:null},this._editor.set(e,t)),t}_imageUrl(e,t){if(!e||!t)return"";try{return(0,v.VG)(e,t.trim())}catch(e){return""}}_isDarkMode(e){const t=null==e?void 0:e.themes;return!!t&&"object"==typeof t&&!0===t.darkMode}_currentFloor(e){const t=this._floorSel.get(e.id)||"";return t&&(e.floors||[]).some(e=>e.id===t)?t:""}_onFloor(e,t){const i=e.floors||[];return(t&&i.some(e=>e.id===t)?t:"")===this._currentFloor(e)}_floorItems(e){return{markers:(e.markers||[]).filter(t=>this._onFloor(e,t.floor)),zones:(e.zones||[]).filter(t=>this._onFloor(e,t.floor)),objects:(e.objects_3d||[]).filter(t=>this._onFloor(e,t.floor)),walls:(e.walls||[]).filter(t=>this._onFloor(e,t.floor))}}_resolveImage(e,t){const i=this._currentFloor(e),o=i?(e.floors||[]).find(e=>e.id===i):void 0;if(o){if(o.dark_image&&this._isDarkMode(t)){const e=this._imageUrl(t,o.dark_image);if(e)return e}const e=this._imageUrl(t,o.image);if(e)return e}if(e.dark_image&&this._isDarkMode(t)){const i=this._imageUrl(t,e.dark_image);if(i)return i}return this._imageUrl(t,e.image)}_frame(e){const t=I(e.aspect_ratio);return t?{style:`aspect-ratio:${t};`,imgClass:`uc-fp-img fixed fit-${e.image_fit||"contain"}`}:{style:"",imgClass:"uc-fp-img"}}_markerIcon(e,t,i,o){var n,a,r;if(o&&e.active_icon)return e.active_icon;if(e.icon)return e.icon;const s=t?null===(n=null==i?void 0:i.states)||void 0===n?void 0:n[t]:void 0,l=null===(a=null==s?void 0:s.attributes)||void 0===a?void 0:a.icon;if("string"==typeof l&&l)return l;if(!t)return"mdi:map-marker-plus-outline";const d=null===(r=null==s?void 0:s.attributes)||void 0===r?void 0:r.device_class,c=(0,f.IV)(y(t),"string"==typeof d?d:void 0,void 0);return o?c.active:c.inactive}_markerName(e,t,i){var o,n,a,r;const s=t?null===(a=null===(n=null===(o=null==i?void 0:i.states)||void 0===o?void 0:o[t])||void 0===n?void 0:n.attributes)||void 0===a?void 0:a.friendly_name:void 0;return(null===(r=e.name)||void 0===r?void 0:r.trim())||("string"==typeof s?s:"")||t||""}renderGeneralTab(e,t,i,n){var a;const r=e,s=(null===(a=null==t?void 0:t.locale)||void 0===a?void 0:a.language)||"en",l=n;n=e=>{G.HISTORY_KEYS.some(t=>t in e)&&this._pushHistory(r),l(e)};const d=(this._history.get(r.id)||[]).some(e=>e!==this._snapshot(r));return o.qy`
      ${this.injectUcFormStyles()}
      <style>
        ${this.getStyles()}
      </style>
      <div class="module-general-settings">
        ${d?o.qy`<div class="uc-fp-undo-bar">
              <button class="uc-fp-3d-btn" type="button" @click=${()=>this._undo(r,l)}>
                <ha-icon icon="mdi:undo"></ha-icon>${H(s,"undo","Undo last change")}
              </button>
            </div>`:o.s6}
        ${this._renderImageSection(r,t,n,s)}
        ${this._renderMarkersSection(r,t,i,n,s)}
        ${this._renderDisplaySection(r,t,n,s)}
        ${this._renderZonesSection(r,t,i,n,s)}
        ${this._renderPeopleSection(r,t,i,n,s)}
        ${this._renderLayoutSection(r,t,n,s)}
        ${this._renderFloorsSection(r,t,n,s)}
        ${this._render3dSection(r,t,n,s)}
        ${"3d"===r.view?this._renderWallsSection(r,t,n,s):o.s6}
        ${"3d"===r.view?this._renderObjectsSection(r,t,i,n,s):o.s6}
      </div>
    `}_renderImageSection(e,t,i,n){return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(n,"image_section","Floor plan image")}</div>
        <div class="uc-fp-section-desc">
          ${H(n,"image_section_desc","Upload a picture of your floor plan, or paste a link to one. A screenshot of a vacuum map or a photo of a sketch works too.")}
        </div>
        ${this.renderFileField(H(n,"image","Image"),H(n,"image_desc","PNG, JPG, SVG or WebP. Markers are placed in percent, so any size works."),t,e.image||"",e=>{i({image:e}),this.triggerPreviewUpdate()})}
        ${this.renderFieldSection(H(n,"image_url","Or use an image URL"),H(n,"image_url_desc","A full URL or a /local/ path. Same setting as the upload above."),t,{image:e.image||""},[this.textField("image")],e=>{var t,o;i({image:String(null!==(o=null===(t=e.detail.value)||void 0===t?void 0:t.image)&&void 0!==o?o:"")}),this.triggerPreviewUpdate()})}
      </div>
    `}_renderMarkersSection(e,t,i,n,a){const r=e.markers||[];return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(a,"markers_section","Markers")}</div>
        <div class="uc-fp-section-desc">
          ${H(a,"markers_section_desc","Add an entity, then click on the plan to place it. Tapping a marker toggles lights and switches, and opens details for everything else.")}
        </div>
        ${this._renderPlacementSurface(e,t,i,n,a)}
        ${0===r.length?o.qy`<div class="uc-fp-empty-rows">
              ${H(a,"no_markers","No markers yet. Add your first one below.")}
            </div>`:o.s6}
        ${r.map((o,r)=>this._renderMarkerRow(o,r,e,t,i,n,a))}
        <button class="uc-fp-add-btn" type="button" @click=${()=>this._addMarker(e,n)}>
          <ha-icon icon="mdi:plus"></ha-icon>
          ${H(a,"add_marker","Add marker")}
        </button>
      </div>
    `}_renderMarkerRow(e,t,i,n,a,r,s){var l;const d=this._ed(i.id),c=d.expanded.has(e.id),p="markers"===d.mode&&d.activeMarkerId===e.id,u=this.resolveEntity(e.entity,a)||e.entity||"",h=x(u?null===(l=null==n?void 0:n.states)||void 0===l?void 0:l[u]:void 0,e.active_state),v=this._markerName(e,u,n)||H(s,"unbound_marker","Choose an entity"),m=t=>this._patchMarker(i,e.id,t,r);return o.qy`
      <div class="uc-fp-row ${p?"selected":""}">
        <div class="uc-fp-row-head">
          <button
            type="button"
            class="uc-fp-row-main"
            aria-expanded=${c?"true":"false"}
            @click=${()=>{c?d.expanded.delete(e.id):d.expanded.add(e.id),d.mode="markers",d.activeMarkerId=e.id,this.triggerPreviewUpdate(!0)}}
          >
            <ha-icon icon=${this._markerIcon(e,u,n,h)}></ha-icon>
            <span class="uc-fp-row-title">${v}</span>
            <span class="uc-fp-row-sub">${w(e.x)}% · ${w(e.y)}%</span>
            <ha-icon class="uc-fp-chevron" icon=${c?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
          </button>
          <button
            type="button"
            class="uc-fp-icon-btn ${p?"on":""}"
            title=${H(s,"place_marker","Place on the plan")}
            aria-label=${H(s,"place_marker","Place on the plan")}
            @click=${()=>{d.mode="markers",d.activeMarkerId=p?"":e.id,this.triggerPreviewUpdate(!0)}}
          >
            <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
          </button>
          <button
            type="button"
            class="uc-fp-icon-btn"
            title=${H(s,"remove","Remove")}
            aria-label=${H(s,"remove","Remove")}
            @click=${()=>this._removeMarker(i,t,r)}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        ${c?o.qy`<div class="uc-fp-row-body">
              ${this.renderEntityPickerWithVariables(n,a,"entity",e.entity||"",e=>m({entity:e||""}),void 0,H(s,"entity","Entity"))}
              ${this.renderSliderField(H(s,"pos_x","Horizontal position"),H(s,"pos_x_desc","Percent from the left edge. Clicking on the plan sets this too."),w(e.x),50,0,100,.5,e=>m({x:w(e)}),"%")}
              ${this.renderSliderField(H(s,"pos_y","Vertical position"),H(s,"pos_y_desc","Percent from the top edge."),w(e.y),50,0,100,.5,e=>m({y:w(e)}),"%")}
              <button
                type="button"
                class="uc-fp-link-btn"
                @click=${()=>{d.advanced.has(e.id)?d.advanced.delete(e.id):d.advanced.add(e.id),this.triggerPreviewUpdate(!0)}}
              >
                <ha-icon icon=${d.advanced.has(e.id)?"mdi:chevron-up":"mdi:tune-variant"}></ha-icon>
                ${d.advanced.has(e.id)?H(s,"hide_advanced","Hide advanced options"):H(s,"show_advanced","Advanced options")}
              </button>
              ${d.advanced.has(e.id)?this.renderConditionalFieldsGroup(H(s,"marker_advanced","Advanced"),this._renderMarkerAdvanced(e,i,n,u,m,s)):o.s6}
            </div>`:o.s6}
      </div>
    `}_renderMarkerAdvanced(e,t,i,n,a,r){var s,l,d,c,p,u,h,v;const m="light"===y(n);return o.qy`
      ${this.renderFieldSection(H(r,"name","Name"),H(r,"name_desc","Leave blank to use the entity name."),i,{name:e.name||""},[this.textField("name")],e=>{var t,i;return a({name:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.name)&&void 0!==i?i:"")})})}
      ${this.renderIconField(H(r,"icon","Icon"),H(r,"icon_desc","Leave blank to use the entity icon."),i,e.icon||"",e=>a({icon:e||void 0}))}
      ${this.renderIconField(H(r,"active_icon","Icon while active"),H(r,"active_icon_desc","Optional. Swaps in while the entity is on, open or home."),i,e.active_icon||"",e=>a({active_icon:e||void 0}))}
      ${this.renderSliderField(H(r,"marker_size","Icon size"),H(r,"marker_size_override_desc","Overrides the size set under Display for this marker."),null!==(l=null!==(s=e.size)&&void 0!==s?s:t.marker_size)&&void 0!==l?l:U,null!==(d=t.marker_size)&&void 0!==d?d:U,12,72,1,e=>a({size:e}),"px")}
      ${this.renderFieldSection(H(r,"show_name","Show name"),"",i,{show_name:null!==(p=null!==(c=e.show_name)&&void 0!==c?c:t.show_names)&&void 0!==p&&p},[this.booleanField("show_name")],e=>{var t;return a({show_name:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_name)})})}
      ${this.renderFieldSection(H(r,"show_state","Show state"),"",i,{show_state:null!==(h=null!==(u=e.show_state)&&void 0!==u?u:t.show_states)&&void 0!==h&&h},[this.booleanField("show_state")],e=>{var t;return a({show_state:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_state)})})}
      ${this._renderLabelPositionField(e.label_position||t.label_position||"below",e=>a({label_position:e}),r)}
      ${this.renderColorField(H(r,"active_color","Active color"),H(r,"active_color_marker_desc","Icon color while active. Lights use their own color when this is empty."),i,e.active_color||"","",e=>a({active_color:e||void 0}))}
      ${this.renderColorField(H(r,"inactive_color","Inactive color"),"",i,e.inactive_color||"","",e=>a({inactive_color:e||void 0}))}
      ${this.renderFieldSection(H(r,"active_state","Active when state is"),H(r,"active_state_desc_multi","Optional. By default on, open, unlocked, home and playing count as active. Separate several states with commas."),i,{active_state:e.active_state||""},[this.textField("active_state")],e=>{var t,i;return a({active_state:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.active_state)&&void 0!==i?i:"")||void 0})})}
      ${this._renderFloorField(t,i,e.floor,e=>a({floor:e}),r)}
      ${this.renderFieldSection(H(r,"only_when_active","Only show when active"),H(r,"only_when_active_desc","Hides the marker the rest of the time, e.g. a bin that only shows on collection day."),i,{only_when_active:!0===e.only_when_active},[this.booleanField("only_when_active")],e=>{var t;return a({only_when_active:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.only_when_active)||void 0})})}
      ${m?this.renderFieldSection(H(r,"glow","Glow"),H(r,"glow_desc","A soft halo in the light color, brighter as the light gets brighter."),i,{glow:null!==(v=e.glow)&&void 0!==v?v:!1!==t.glow_lights},[this.booleanField("glow")],e=>{var t;return a({glow:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.glow)})}):o.s6}
      ${this._renderActionFields(e.tap_action,e.hold_action,e.double_tap_action,{action:"default"},{action:"more-info"},i,e=>a(e),r)}
    `}_renderLabelPositionField(e,t,i){return this.renderSegmentedField(H(i,"label_position","Label position"),"",e,[{value:"below",label:H(i,"label_below","Below"),icon:"mdi:arrow-down"},{value:"above",label:H(i,"label_above","Above"),icon:"mdi:arrow-up"},{value:"left",label:H(i,"label_left","Left"),icon:"mdi:arrow-left"},{value:"right",label:H(i,"label_right","Right"),icon:"mdi:arrow-right"}],e=>t(e||"below"),4)}_renderActionFields(e,t,i,n,a,r,s,l){const d=(e,t,i)=>this.renderFieldSection(t,"",r,{[e]:i},[{name:e,selector:N}],t=>{var i;const o=null===(i=t.detail.value)||void 0===i?void 0:i[e];if(!o||"object"!=typeof o||!o.action)return;const n={};n[e]=o,s(n)});return o.qy`
      ${d("tap_action",H(l,"tap_action","Tap action"),e||n)}
      ${d("hold_action",H(l,"hold_action","Hold action"),t||a)}
      ${d("double_tap_action",H(l,"double_tap_action","Double-tap action"),i||{action:"nothing"})}
    `}_renderPlacementSurface(e,t,i,n,a){const r=this._resolveImage(e,t);if(!r)return o.qy`
        <div class="uc-fp-note">
          <ha-icon icon="mdi:image-outline"></ha-icon>
          <span>
            ${H(a,"placement_needs_image","Add a floor plan image above to place markers by clicking on it. You can still add markers and set their position with the sliders.")}
          </span>
        </div>
      `;const s=this._ed(e.id),l=this._frame(e),d=this._floorItems(e).zones,c=d.find(e=>e.id===s.activeZoneId),p=d.length>0||"zones"===s.mode;let u;return u="zones"===s.mode?"polygon"===(null==c?void 0:c.shape)?H(a,"hint_polygon","Click to add corners. Drag a corner or + to reshape, the room to move it. Double-click a corner to remove it."):H(a,"hint_zones","Drag on the plan to draw a room. Drag a room to move it, or any corner to resize it."):s.activeMarkerId?H(a,"hint_place","Click on the plan to move the selected marker there, or drag any marker."):H(a,"hint_select","Select a marker (or add one) and then click on the plan to place it."),o.qy`
      <div class="uc-fp-placement">
        ${p?this.renderSegmentedField(H(a,"edit_mode","Editing"),"",s.mode,[{value:"markers",label:H(a,"mode_markers","Markers"),icon:"mdi:map-marker"},{value:"zones",label:H(a,"mode_zones","Room zones"),icon:"mdi:vector-square"}],e=>{s.mode="zones"===e?"zones":"markers",this.triggerPreviewUpdate(!0)},2):o.s6}
        <div class="uc-fp-placement-hint">${u}</div>
        <div
          class="uc-fp-stage uc-fp-place mode-${s.mode}"
          style=${l.style}
          @pointerdown=${t=>this._onPlaceDown(t,e,n,a)}
          @pointermove=${t=>this._onPlaceMove(t,e,n)}
          @pointerup=${t=>this._onPlaceUp(t,e,n,a)}
          @pointercancel=${t=>this._onPlaceUp(t,e,n,a)}
        >
          <img class=${l.imgClass} src=${r} alt="" draggable="false" />
          <svg class="uc-fp-zones edit" viewBox="0 0 100 100" preserveAspectRatio="none">
            ${d.map(e=>this._placementZoneShape(e,e.id===s.activeZoneId))}
            ${s.draft?o.JW`<rect class="uc-fp-draft" x=${s.draft.x} y=${s.draft.y} width=${s.draft.width} height=${s.draft.height}></rect>`:o.s6}
          </svg>
          ${c&&"zones"===s.mode?this._placementZoneHandles(c):o.s6}
          ${this._floorItems(e).markers.map(e=>{var n;const a=this.resolveEntity(e.entity,i)||e.entity||"",r=x(a?null===(n=null==t?void 0:t.states)||void 0===n?void 0:n[a]:void 0,e.active_state);return o.qy`
              <div
                class="uc-fp-place-marker ${s.activeMarkerId===e.id?"selected":""}"
                data-marker=${e.id}
                title=${this._markerName(e,a,t)}
                style="left:${w(e.x)}%;top:${w(e.y)}%;"
              >
                <ha-icon icon=${this._markerIcon(e,a,t,r)}></ha-icon>
              </div>
            `})}
        </div>
        ${s.message?o.qy`<div class="uc-fp-placement-msg">${s.message}</div>`:o.s6}
      </div>
    `}_placementZoneShape(e,t){const i="uc-fp-place-zone "+(t?"selected":"");if("polygon"===e.shape){const t=j(e.points);return 0===t.length?o.s6:t.length<3?o.JW`${t.map(t=>o.JW`<circle class=${i} data-zone=${e.id} cx=${t.x} cy=${t.y} r="1.2"></circle>`)}`:o.JW`<polygon class=${i} data-zone=${e.id} points=${P(t)}></polygon>`}const n=this._zoneRect(e);return o.JW`<rect class=${i} data-zone=${e.id} x=${n.x} y=${n.y} width=${n.width} height=${n.height}></rect>`}_placementZoneHandles(e){if("polygon"===e.shape){const t=j(e.points);if(0===t.length)return o.s6;const i=t.length>=3?t.map((i,n)=>{const a=t[(n+1)%t.length];return o.qy`<div
                class="uc-fp-place-handle mid"
                data-zone-mid=${e.id}
                data-index=${n}
                style="left:${(i.x+a.x)/2}%;top:${(i.y+a.y)/2}%;"
              ></div>`}):[];return o.qy`${i}${t.map((t,i)=>o.qy`<div
          class="uc-fp-place-handle vertex"
          data-zone-vertex=${e.id}
          data-index=${i}
          style="left:${t.x}%;top:${t.y}%;"
        ></div>`)}`}const t=this._zoneRect(e);return o.qy`${D.map(i=>{const n="tl"===i||"bl"===i?t.x:t.x+t.width,a="tl"===i||"tr"===i?t.y:t.y+t.height;return o.qy`<div
        class="uc-fp-place-handle corner-${i}"
        data-zone-handle=${e.id}
        data-corner=${i}
        style="left:${w(n)}%;top:${w(a)}%;"
      ></div>`})}`}_zoneRect(e){const t=w(e.x,10),i=w(e.y,10);return{x:t,y:i,width:Math.min(100-t,w(e.width,20)),height:Math.min(100-i,w(e.height,20))}}_onPlaceDown(e,t,i,o){var n,a,r,s,l,d,c,p;const u=e.currentTarget,h=e.target,v=O(e.clientX,e.clientY,u.getBoundingClientRect()),m=this._ed(t.id);e.preventDefault(),null===(n=u.setPointerCapture)||void 0===n||n.call(u,e.pointerId),m.message="";const f=(e,t,i=0,o=0,n={})=>{m.drag=Object.assign({kind:e,id:t,startX:v.x,startY:v.y,grabDx:i,grabDy:o},n)};if("markers"===m.mode){const e=null===(r=null===(a=h.closest)||void 0===a?void 0:a.call(h,"[data-marker]"))||void 0===r?void 0:r.getAttribute("data-marker");if(e)return m.activeMarkerId=e,f("marker",e),void this.triggerPreviewUpdate(!0);const n=t.markers||[];return m.activeMarkerId&&n.some(e=>e.id===m.activeMarkerId)?(this._patchMarker(t,m.activeMarkerId,{x:v.x,y:v.y},i),void f("marker",m.activeMarkerId)):(m.message=n.length?H(o,"msg_select_marker","Select a marker in the list first (the crosshair button)."):H(o,"msg_add_marker","Add a marker below first, then click here to place it."),void this.triggerPreviewUpdate(!0))}const _=t.zones||[],g=null===(s=h.closest)||void 0===s?void 0:s.call(h,"[data-zone-handle]"),b=null==g?void 0:g.getAttribute("data-zone-handle");if(b){const e=_.find(e=>e.id===b);return m.activeZoneId=b,f("zone-resize",b,0,0,Object.assign({corner:(null==g?void 0:g.getAttribute("data-corner"))||"br"},e?{origRect:this._zoneRect(e)}:{})),void this.triggerPreviewUpdate(!0)}const y=null===(l=h.closest)||void 0===l?void 0:l.call(h,"[data-zone-vertex]"),w=null==y?void 0:y.getAttribute("data-zone-vertex");if(w){const e=_.find(e=>e.id===w),o=Number(null==y?void 0:y.getAttribute("data-index")),n=j(null==e?void 0:e.points),a=Date.now(),r=m.lastVertexTap;return r&&r.zoneId===w&&r.index===o&&a-r.time<350?(m.lastVertexTap=null,n.splice(o,1),void this._patchZone(t,w,{points:P(n)},i)):(m.lastVertexTap={zoneId:w,index:o,time:a},m.activeZoneId=w,f("vertex",w,0,0,{index:o,origPoints:n}),void this.triggerPreviewUpdate(!0))}const x=null===(d=h.closest)||void 0===d?void 0:d.call(h,"[data-zone-mid]"),$=null==x?void 0:x.getAttribute("data-zone-mid");if($){const e=_.find(e=>e.id===$),o=Number(null==x?void 0:x.getAttribute("data-index"))+1,n=j(null==e?void 0:e.points);return n.splice(o,0,v),m.activeZoneId=$,f("vertex",$,0,0,{index:o,origPoints:n}),void this._patchZone(t,$,{points:P(n)},i)}const k=null===(p=null===(c=h.closest)||void 0===c?void 0:c.call(h,"[data-zone]"))||void 0===p?void 0:p.getAttribute("data-zone"),z=_.find(e=>e.id===m.activeZoneId);if(k){const e=_.find(e=>e.id===k);if(m.activeZoneId=k,m.expanded.add(k),e&&"polygon"===e.shape){const t=j(e.points);t.length>=3&&f("poly-move",k,0,0,{origPoints:t})}else if(e){const t=this._zoneRect(e);f("zone-move",k,v.x-t.x,v.y-t.y)}return void this.triggerPreviewUpdate(!0)}if("polygon"===(null==z?void 0:z.shape)){const e=[...j(z.points),v];return void this._patchZone(t,z.id,{points:P(e)},i)}m.activeZoneId="",m.draft={x:v.x,y:v.y,width:0,height:0},f("draw",""),this.triggerPreviewUpdate(!0)}_onPlaceMove(e,t,i){const o=this._ed(t.id),n=o.drag;if(!n)return;const a=e.currentTarget,r=O(e.clientX,e.clientY,a.getBoundingClientRect());if(e.preventDefault(),"marker"===n.kind)return void this._patchMarker(t,n.id,{x:r.x,y:r.y},i);if("draw"===n.kind)return o.draft={x:Math.min(n.startX,r.x),y:Math.min(n.startY,r.y),width:Math.abs(r.x-n.startX),height:Math.abs(r.y-n.startY)},void this.triggerPreviewUpdate(!0);if("vertex"===n.kind&&n.origPoints&&void 0!==n.index){const e=n.origPoints.map(e=>Object.assign({},e));if(!e[n.index])return;return e[n.index]={x:w(r.x),y:w(r.y)},void this._patchZone(t,n.id,{points:P(e)},i)}if("poly-move"===n.kind&&n.origPoints){const e=n.origPoints.map(e=>e.x),o=n.origPoints.map(e=>e.y),a=Math.min(Math.max(r.x-n.startX,-Math.min(...e)),100-Math.max(...e)),s=Math.min(Math.max(r.y-n.startY,-Math.min(...o)),100-Math.max(...o)),l=n.origPoints.map(e=>({x:e.x+a,y:e.y+s}));return void this._patchZone(t,n.id,{points:P(l)},i)}const s=(t.zones||[]).find(e=>e.id===n.id);if(!s)return;const l=this._zoneRect(s);if("zone-move"===n.kind)return void this._patchZone(t,s.id,{x:w(Math.min(Math.max(0,r.x-n.grabDx),100-l.width)),y:w(Math.min(Math.max(0,r.y-n.grabDy),100-l.height))},i);const d=n.origRect||l,c=n.corner||"br",p="tl"===c||"bl"===c?d.x+d.width:d.x,u="tl"===c||"tr"===c?d.y+d.height:d.y,h=w(r.x),v=w(r.y),m=Math.max(2,Math.abs(h-p)),f=Math.max(2,Math.abs(v-u)),_=w(Math.min(h<p?p-m:p,100-m)),g=w(Math.min(v<u?u-f:u,100-f));this._patchZone(t,s.id,{x:_,y:g,width:w(m),height:w(f)},i)}_onPlaceUp(e,t,i,o){var n;const a=this._ed(t.id),r=e.currentTarget;null===(n=r.releasePointerCapture)||void 0===n||n.call(r,e.pointerId);const s=a.drag;if(a.drag=null,"draw"===(null==s?void 0:s.kind)){const e=a.draft;if(a.draft=null,e&&e.width>=2&&e.height>=2)return void this._addZone(t,i,o,"rect",e)}this.triggerPreviewUpdate(!0)}_patchMarker(e,t,i,o){o({markers:(e.markers||[]).map(e=>{if(e.id!==t)return e;const o=Object.assign({},e);for(const[e,t]of Object.entries(i))void 0===t?delete o[e]:o[e]=t;return o})}),this.triggerPreviewUpdate()}_addMarker(e,t){const i=[...e.markers||[]],o=i.length%5,n=Object.assign({id:this.generateId("marker"),entity:"",x:w(42+4*o),y:w(42+4*o),tap_action:{action:"default"},hold_action:{action:"more-info"},double_tap_action:{action:"nothing"}},this._currentFloor(e)?{floor:this._currentFloor(e)}:{});i.push(n);const a=this._ed(e.id);a.mode="markers",a.activeMarkerId=n.id,a.expanded.add(n.id),t({markers:i}),this.triggerPreviewUpdate()}_removeMarker(e,t,i){const o=[...e.markers||[]],[n]=o.splice(t,1);if(n){const t=this._ed(e.id);t.expanded.delete(n.id),t.advanced.delete(n.id),t.activeMarkerId===n.id&&(t.activeMarkerId="")}i({markers:o}),this.triggerPreviewUpdate()}_patchZone(e,t,i,o){o({zones:(e.zones||[]).map(e=>{if(e.id!==t)return e;const o=Object.assign({},e);for(const[e,t]of Object.entries(i))void 0===t?delete o[e]:o[e]=t;return o})}),this.triggerPreviewUpdate()}_addZone(e,t,i,o,n){var a,r,s,l;const d=[...e.zones||[]],c=d.length%5*5,p={id:this.generateId("zone"),entity:"",name:H(i,"new_zone","Room"),shape:o,opacity:35,inactive_opacity:0,show_outline:!1,tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"}};"rect"===o?(p.x=w(null!==(a=null==n?void 0:n.x)&&void 0!==a?a:10+c),p.y=w(null!==(r=null==n?void 0:n.y)&&void 0!==r?r:10+c),p.width=w(null!==(s=null==n?void 0:n.width)&&void 0!==s?s:30),p.height=w(null!==(l=null==n?void 0:n.height)&&void 0!==l?l:25)):p.points="",this._currentFloor(e)&&(p.floor=this._currentFloor(e)),d.push(p);const u=this._ed(e.id);u.mode="zones",u.activeZoneId=p.id,u.expanded.add(p.id),t({zones:d}),this.triggerPreviewUpdate()}_removeZone(e,t,i){const o=[...e.zones||[]],[n]=o.splice(t,1);if(n){const t=this._ed(e.id);t.expanded.delete(n.id),t.advanced.delete(n.id),t.activeZoneId===n.id&&(t.activeZoneId="")}i({zones:o}),this.triggerPreviewUpdate()}_renderDisplaySection(e,t,i,n){var a,r,s;const l=e=>{i(e),this.triggerPreviewUpdate()};return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(n,"display_section","Display")}</div>
        <div class="uc-fp-section-desc">
          ${H(n,"display_section_desc","How every marker looks. Each marker can override these.")}
        </div>
        ${this.renderSegmentedField(H(n,"marker_style","Marker style"),H(n,"marker_style_desc","Badges stay readable on busy pictures; plain icons are more minimal."),e.marker_style||"badge",[{value:"badge",label:H(n,"style_badge","Badge"),icon:"mdi:circle-slice-8"},{value:"icon",label:H(n,"style_icon","Icon only"),icon:"mdi:lightbulb-outline"}],e=>l({marker_style:"icon"===e?"icon":"badge"}),2)}
        ${this.renderSliderField(H(n,"marker_size","Icon size"),H(n,"marker_size_desc","Icons keep this size on any screen; their positions scale."),null!==(a=e.marker_size)&&void 0!==a?a:U,U,12,72,1,e=>l({marker_size:e}),"px")}
        ${this.renderFieldSection(H(n,"show_names","Show names"),H(n,"show_names_desc","Label each marker with its name."),t,{show_names:!0===e.show_names},[this.booleanField("show_names")],e=>{var t;return l({show_names:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_names)})})}
        ${this.renderFieldSection(H(n,"show_states","Show states"),H(n,"show_states_desc","Show the current state, like 21.5 °C or Open."),t,{show_states:!0===e.show_states},[this.booleanField("show_states")],e=>{var t;return l({show_states:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_states)})})}
        ${!0===e.show_names||!0===e.show_states?this._renderLabelPositionField(e.label_position||"below",e=>l({label_position:e}),n):o.s6}
        ${this.renderColorField(H(n,"active_color","Active color"),H(n,"active_color_desc","Icon color while on. Empty uses the theme state colors; lights use their own color."),t,e.active_color||"","",e=>l({active_color:e}))}
        ${this.renderColorField(H(n,"inactive_color","Inactive color"),"",t,e.inactive_color||"","",e=>l({inactive_color:e}))}
        ${this.renderFieldSection(H(n,"glow_lights","Glow for lights"),H(n,"glow_lights_desc","Lights that are on cast a soft halo tinted by their color and brightness."),t,{glow_lights:!1!==e.glow_lights},[this.booleanField("glow_lights")],e=>{var t;return l({glow_lights:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.glow_lights)})})}
        ${!1!==e.glow_lights?this.renderConditionalFieldsGroup(H(n,"glow_settings","Glow"),o.qy`
                ${this.renderSliderField(H(n,"glow_intensity","Glow intensity"),"",null!==(r=e.glow_intensity)&&void 0!==r?r:70,70,5,100,5,e=>l({glow_intensity:e}),"%")}
                ${this.renderSliderField(H(n,"glow_size","Glow size"),H(n,"glow_size_desc","Width of the halo as a share of the plan width."),null!==(s=e.glow_size)&&void 0!==s?s:28,28,5,80,1,e=>l({glow_size:e}),"%")}
              `):o.s6}
      </div>
    `}_renderZonesSection(e,t,i,n,a){var r,s;const l=e.zones||[];return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(a,"zones_section","Room zones")}</div>
        <div class="uc-fp-section-desc">
          ${H(a,"zones_section_desc","Optional. Draw rooms on the plan and bind each to a light or sensor; the room fills with color while it is on.")}
        </div>
        <div class="uc-fp-section-desc">
          ${H(a,"zones_preview_tip","Tip: press Room zones at the top left of the preview to draw, move and reshape rooms right on it.")}
        </div>
        ${this.renderFieldSection(H(a,"heatmap","Temperature heatmap"),H(a,"heatmap_desc","Tints each room from cold blue to warm orange. Pick a temperature sensor per room below."),t,{heatmap:!0===e.heatmap},[this.booleanField("heatmap")],e=>{var t;n({heatmap:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.heatmap)}),this.triggerPreviewUpdate()})}
        ${e.heatmap?o.qy`${this.renderSliderField(H(a,"heatmap_min","Coldest (blue)"),H(a,"heatmap_range_desc","Leave as is for 16–26 °C (61–79 °F)."),null!==(r=e.heatmap_min)&&void 0!==r?r:16,16,-10,90,.5,e=>{n({heatmap_min:e}),this.triggerPreviewUpdate()},"°")}
            ${this.renderSliderField(H(a,"heatmap_max","Warmest (orange)"),"",null!==(s=e.heatmap_max)&&void 0!==s?s:26,26,-10,100,.5,e=>{n({heatmap_max:e}),this.triggerPreviewUpdate()},"°")}`:o.s6}
        ${l.map((o,r)=>this._renderZoneRow(o,r,e,t,i,n,a))}
        <div class="uc-fp-add-row">
          <button
            class="uc-fp-add-btn"
            type="button"
            @click=${()=>this._addZone(e,n,a,"rect")}
          >
            <ha-icon icon="mdi:vector-square-plus"></ha-icon>
            ${H(a,"add_rect_zone","Add rectangle")}
          </button>
          <button
            class="uc-fp-add-btn"
            type="button"
            @click=${()=>this._addZone(e,n,a,"polygon")}
          >
            <ha-icon icon="mdi:vector-polygon"></ha-icon>
            ${H(a,"add_polygon_zone","Add polygon")}
          </button>
        </div>
      </div>
    `}_finishOptions(e,t,i=!1){const o=e.map(e=>({value:e,label:H(t,`mat_${e}`,h[e]||e)}));return i?[{value:"",label:H(t,"mat_house","Same as the house")},...o]:o}_renderFinishFields(e,t,i,n){var a;const r=e.floor_material||"plan";return this.renderConditionalFieldsGroup(H(i,"finishes","Floor and walls"),o.qy`
        ${this.renderFieldSection(H(i,"floor_material","Floor"),H(i,"floor_material_desc","Plan picture shows your image as the floor. Pick a finish to lay wood, tile or carpet instead."),t,{floor_material:r},[this.selectField("floor_material",this._finishOptions(p,i))],e=>{var t;return n({floor_material:(null===(t=e.detail.value)||void 0===t?void 0:t.floor_material)||"plan"})})}
        ${"plan"!==r?o.qy`
              ${this.renderColorField(H(i,"floor_color","Floor color"),H(i,"finish_color_desc","Empty keeps the finish's own color."),t,e.floor_color||"","",e=>n({floor_color:e||void 0}))}
              ${this.renderSliderField(H(i,"floor_plan_opacity","Plan picture on top"),H(i,"floor_plan_opacity_desc","How much of your plan picture shows over the floor."),null!==(a=e.floor_plan_opacity)&&void 0!==a?a:35,35,0,100,5,e=>n({floor_plan_opacity:e}),"%")}
            `:o.s6}
        ${this.renderFieldSection(H(i,"wall_material","Walls"),"",t,{wall_material:e.wall_material||"paint"},[this.selectField("wall_material",this._finishOptions(u,i))],e=>{var t;return n({wall_material:(null===(t=e.detail.value)||void 0===t?void 0:t.wall_material)||"paint"})})}
        ${this.renderColorField(H(i,"wall_color","Wall color"),H(i,"finish_color_desc","Empty keeps the finish's own color."),t,e.wall_color||"","",e=>n({wall_color:e||void 0}))}
      `)}_renderZoneFinishFields(e,t,i,n){const a=e.floor_material||"";return o.qy`
      ${this.renderFieldSection(H(i,"room_floor_material","Room floor"),"",t,{floor_material:a},[this.selectField("floor_material",this._finishOptions(p.filter(e=>"plan"!==e),i,!0))],e=>{var t;return n({floor_material:(null===(t=e.detail.value)||void 0===t?void 0:t.floor_material)||void 0})})}
      ${a?this.renderColorField(H(i,"floor_color","Floor color"),H(i,"finish_color_desc","Empty keeps the finish's own color."),t,e.floor_color||"","",e=>n({floor_color:e||void 0})):o.s6}
      ${this.renderFieldSection(H(i,"room_wall_material","Room walls"),"",t,{wall_material:e.wall_material||""},[this.selectField("wall_material",this._finishOptions(u,i,!0))],e=>{var t;return n({wall_material:(null===(t=e.detail.value)||void 0===t?void 0:t.wall_material)||void 0})})}
      ${this.renderColorField(H(i,"wall_color","Wall color"),H(i,"room_wall_color_desc","Empty uses the house wall color."),t,e.wall_color||"","",e=>n({wall_color:e||void 0}))}
    `}_renderZoneRow(e,t,i,n,a,r,s){var l,d,c,p,u,h;const v=this._ed(i.id),m=v.expanded.has(e.id),f="zones"===v.mode&&v.activeZoneId===e.id,_=t=>this._patchZone(i,e.id,t,r),g=this.resolveEntity(e.entity,a)||e.entity||"",b=g?null===(c=null===(d=null===(l=null==n?void 0:n.states)||void 0===l?void 0:l[g])||void 0===d?void 0:d.attributes)||void 0===c?void 0:c.friendly_name:void 0,y=(null===(p=e.name)||void 0===p?void 0:p.trim())||("string"==typeof b?b:"")||H(s,"new_zone","Room"),x=this._zoneRect(e),$=j(e.points).length;return o.qy`
      <div class="uc-fp-row ${f?"selected":""}">
        <div class="uc-fp-row-head">
          <button
            type="button"
            class="uc-fp-row-main"
            aria-expanded=${m?"true":"false"}
            @click=${()=>{m?v.expanded.delete(e.id):v.expanded.add(e.id),v.mode="zones",v.activeZoneId=e.id,this.triggerPreviewUpdate(!0)}}
          >
            <ha-icon icon=${"polygon"===e.shape?"mdi:vector-polygon":"mdi:vector-square"}></ha-icon>
            <span class="uc-fp-row-title">${y}</span>
            <span class="uc-fp-row-sub">${g||H(s,"no_entity","No entity")}</span>
            <ha-icon class="uc-fp-chevron" icon=${m?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
          </button>
          <button
            type="button"
            class="uc-fp-icon-btn"
            title=${H(s,"remove","Remove")}
            aria-label=${H(s,"remove","Remove")}
            @click=${()=>this._removeZone(i,t,r)}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        ${m?o.qy`<div class="uc-fp-row-body">
              ${this.renderEntityPickerWithVariables(n,a,"entity",e.entity||"",e=>_({entity:e||""}),void 0,H(s,"zone_entity","Entity (light, motion sensor, door …)"))}
              ${this.renderFieldSection(H(s,"name","Name"),"",n,{name:e.name||""},[this.textField("name")],e=>{var t,i;return _({name:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.name)&&void 0!==i?i:"")})})}
              ${"polygon"===e.shape?o.qy`
                    ${this.renderFieldSection(H(s,"points","Corners"),H(s,"points_desc","Percent x,y pairs separated by spaces. Select this zone and click on the plan to add corners."),n,{points:e.points||""},[this.textField("points")],e=>{var t,i;return _({points:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.points)&&void 0!==i?i:"")})})}
                    <div class="uc-fp-inline-actions">
                      <span class="uc-fp-row-sub">
                        ${H(s,"point_count","Corners")}: ${$}
                      </span>
                      <button type="button" class="uc-fp-link-btn" @click=${()=>_({points:""})}>
                        <ha-icon icon="mdi:eraser"></ha-icon>
                        ${H(s,"clear_points","Clear corners")}
                      </button>
                    </div>
                  `:o.qy`
                    ${this.renderSliderField(H(s,"pos_x","Horizontal position"),"",x.x,10,0,100,.5,e=>_({x:w(e)}),"%")}
                    ${this.renderSliderField(H(s,"pos_y","Vertical position"),"",x.y,10,0,100,.5,e=>_({y:w(e)}),"%")}
                    ${this.renderSliderField(H(s,"zone_width","Width"),"",x.width,20,2,100,.5,e=>_({width:w(e)}),"%")}
                    ${this.renderSliderField(H(s,"zone_height","Height"),"",x.height,20,2,100,.5,e=>_({height:w(e)}),"%")}
                  `}
              ${this.renderColorField(H(s,"zone_color","Fill color"),H(s,"zone_color_desc","Empty uses the light color for lights, otherwise the theme accent."),n,e.color||"","",e=>_({color:e||void 0}))}
              ${this.renderSliderField(H(s,"zone_opacity","Opacity while active"),"",null!==(u=e.opacity)&&void 0!==u?u:35,35,0,100,5,e=>_({opacity:e}),"%")}
              ${"3d"===i.view?this._renderZoneFinishFields(e,n,s,_):o.s6}
              <button
                type="button"
                class="uc-fp-link-btn"
                @click=${()=>{v.advanced.has(e.id)?v.advanced.delete(e.id):v.advanced.add(e.id),this.triggerPreviewUpdate(!0)}}
              >
                <ha-icon icon=${v.advanced.has(e.id)?"mdi:chevron-up":"mdi:tune-variant"}></ha-icon>
                ${v.advanced.has(e.id)?H(s,"hide_advanced","Hide advanced options"):H(s,"show_advanced","Advanced options")}
              </button>
              ${v.advanced.has(e.id)?this.renderConditionalFieldsGroup(H(s,"zone_advanced","Advanced"),o.qy`
                      ${this.renderSegmentedField(H(s,"zone_shape","Shape"),"",e.shape,[{value:"rect",label:H(s,"shape_rect","Rectangle"),icon:"mdi:vector-square"},{value:"polygon",label:H(s,"shape_polygon","Polygon"),icon:"mdi:vector-polygon"}],t=>{if("polygon"===t&&"polygon"!==e.shape){const e=[{x:x.x,y:x.y},{x:x.x+x.width,y:x.y},{x:x.x+x.width,y:x.y+x.height},{x:x.x,y:x.y+x.height}];_({shape:"polygon",points:P(e)})}else"rect"===t&&"rect"!==e.shape&&_({shape:"rect"})},2)}
                      ${this.renderSliderField(H(s,"zone_inactive_opacity","Opacity while off"),"",null!==(h=e.inactive_opacity)&&void 0!==h?h:0,0,0,100,5,e=>_({inactive_opacity:e}),"%")}
                      ${this.renderFieldSection(H(s,"show_outline","Outline"),H(s,"show_outline_desc","Draw the room edge, even while off."),n,{show_outline:!0===e.show_outline},[this.booleanField("show_outline")],e=>{var t;return _({show_outline:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.show_outline)})})}
                      ${this.renderEntityPickerWithVariables(n,a,"motion_entity",e.motion_entity||"",e=>_({motion_entity:e||void 0}),void 0,H(s,"zone_motion_entity","Motion sensor (room pulses while on)"))}
                      ${i.heatmap?this.renderEntityPickerWithVariables(n,a,"temperature_entity",e.temperature_entity||"",e=>_({temperature_entity:e||void 0}),void 0,H(s,"zone_temperature_entity","Temperature sensor (heatmap)")):o.s6}
                      ${this._renderFloorField(i,n,e.floor,e=>_({floor:e}),s)}
                      ${this.renderFieldSection(H(s,"active_state","Active when state is"),H(s,"active_state_desc_multi","Optional. By default on, open, unlocked, home and playing count as active. Separate several states with commas."),n,{active_state:e.active_state||""},[this.textField("active_state")],e=>{var t,i;return _({active_state:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.active_state)&&void 0!==i?i:"")||void 0})})}
                      ${this._renderActionFields(e.tap_action,e.hold_action,e.double_tap_action,{action:"nothing"},{action:"nothing"},n,e=>_(e),s)}
                    `):o.s6}
            </div>`:o.s6}
      </div>
    `}_renderLayoutSection(e,t,i,n){var a;const r=e=>{i(e),this.triggerPreviewUpdate()},s=e.aspect_ratio||"auto";return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(n,"layout_section","Image & layout")}</div>
        ${this.renderSegmentedField(H(n,"aspect_ratio","Shape"),H(n,"aspect_ratio_desc","Auto follows the picture. A fixed shape keeps cards in a row the same height."),s,[{value:"auto",label:H(n,"ratio_auto","Auto")},{value:"16:9",label:"16:9"},{value:"4:3",label:"4:3"},{value:"3:2",label:"3:2"},{value:"1:1",label:"1:1"},{value:"3:4",label:"3:4"}],e=>r({aspect_ratio:e||"auto"}),3)}
        ${"auto"!==s?this.renderSegmentedField(H(n,"image_fit","Image fit"),H(n,"image_fit_desc","Markers are placed relative to this frame, so re-check them after changing it."),e.image_fit||"contain",[{value:"contain",label:H(n,"fit_contain","Fit")},{value:"cover",label:H(n,"fit_cover","Fill & crop")},{value:"fill",label:H(n,"fit_fill","Stretch")}],e=>r({image_fit:e||"contain"}),3):o.s6}
        ${this.renderFieldSection(H(n,"dim_when_all_off","Dim when everything is off"),H(n,"dim_when_all_off_desc","Darken the picture while none of the markers or zones are active."),t,{dim_when_all_off:!0===e.dim_when_all_off},[this.booleanField("dim_when_all_off")],e=>{var t;return r({dim_when_all_off:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.dim_when_all_off)})})}
        ${!0===e.dim_when_all_off?this.renderSliderField(H(n,"dim_amount","Dim amount"),"",null!==(a=e.dim_amount)&&void 0!==a?a:45,45,5,90,5,e=>r({dim_amount:e}),"%"):o.s6}
        ${this.renderFileField(H(n,"dark_image","Dark mode image"),H(n,"dark_image_desc","Optional. Shown instead while Home Assistant uses a dark theme. Use the same framing as the main image."),t,e.dark_image||"",e=>r({dark_image:e}))}
      </div>
    `}_render3dSection(e,t,i,n){var a,s,l;const d=e=>{i(e),this.triggerPreviewUpdate()},c="3d"===e.view,p=(0,r.gf)(t),u=E(e.camera),h=e.camera_presets||[],v=()=>this._lastView.get(e.id)||u,m=e=>({azimuth:Math.round((e.azimuth%360+540)%360-180),elevation:Math.round(e.elevation),zoom:Math.round(100*e.zoom)/100}),f=(e,t)=>d({camera_presets:h.map((i,o)=>o===e?Object.assign(Object.assign({},i),t):i)});return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(n,"view_3d_section","3D view")}</div>
        ${this.renderSegmentedField(H(n,"view_mode","View"),H(n,"view_mode_desc","Show the plan flat, or raise your room zones into a 3D house you can turn."),c?"3d":"2d",[{value:"2d",label:"2D"},{value:"3d",label:H(n,"view_3d","3D (Pro)")}],e=>d({view:"3d"===e?"3d":"2d"}),2)}
        ${c?o.s6:this.renderFieldSection(H(n,"allow_zoom","Pinch to zoom"),H(n,"allow_zoom_desc","Pinch or Ctrl+scroll to zoom into the plan, drag to look around, double-tap to zoom back out."),t,{allow_zoom:!1!==e.allow_zoom},[this.booleanField("allow_zoom")],e=>{var t;return d({allow_zoom:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.allow_zoom)})})}
        ${c&&!p?o.qy`<div class="uc-fp-pro-note">
              <ha-icon icon="mdi:crown-outline"></ha-icon>
              <span>${H(n,"view_3d_pro","3D view is part of Ultra Card Pro. Without Pro the plan is shown in 2D.")}</span>
            </div>`:o.s6}
        ${c?o.qy`
              ${0===(e.zones||[]).length?o.qy`<div class="uc-fp-pro-note">
                    <ha-icon icon="mdi:information-outline"></ha-icon>
                    <span>${H(n,"view_3d_needs_zones","Walls are raised around your room zones. Draw zones in the Zones section to see them.")}</span>
                  </div>`:o.s6}
              ${this.renderSliderField(H(n,"wall_height","Wall height"),"",null!==(a=e.wall_height)&&void 0!==a?a:10,10,2,40,1,e=>d({wall_height:e}),"%")}
              ${this.renderSliderField(H(n,"wall_opacity","Wall opacity"),"",null!==(s=e.wall_opacity)&&void 0!==s?s:85,85,0,100,5,e=>d({wall_opacity:e}),"%")}
              ${this._renderFinishFields(e,t,n,d)}
              ${this.renderSliderField(H(n,"camera_tilt","Tilt"),H(n,"camera_tilt_desc","90 looks straight down."),u.elevation,55,15,90,1,e=>d({camera:Object.assign(Object.assign({},u),{elevation:e})}),"°")}
              ${this.renderSliderField(H(n,"camera_turn","Turn"),"",Math.round(u.azimuth),0,-180,180,5,e=>d({camera:Object.assign(Object.assign({},u),{azimuth:e})}),"°")}
              ${this.renderSliderField(H(n,"camera_zoom","Zoom"),"",Math.round(100*u.zoom),100,50,250,5,e=>d({camera:Object.assign(Object.assign({},u),{zoom:e/100})}),"%")}
              ${this.renderFieldSection(H(n,"auto_zoom","Zoom out to fit while turning"),H(n,"auto_zoom_desc","Keeps the whole plan in view from every angle. Zoom sets how close it may get."),t,{auto_zoom:!0===e.auto_zoom},[this.booleanField("auto_zoom")],e=>{var t;return d({auto_zoom:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.auto_zoom)})})}
              ${this.renderFieldSection(H(n,"hide_markers_with_objects","Hide markers that have a 3D object"),H(n,"hide_markers_with_objects_desc","When a 3D object uses the same entity as a marker, only the object shows in 3D. The marker still shows in 2D."),t,{hide_markers_with_objects:!1!==e.hide_markers_with_objects},[this.booleanField("hide_markers_with_objects")],e=>{var t;return d({hide_markers_with_objects:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.hide_markers_with_objects)&&void 0})})}
              ${this.renderFieldSection(H(n,"hide_markers_behind_walls","Hide markers behind walls"),H(n,"hide_markers_behind_walls_desc","Markers disappear while a wall covers them, and come back as you turn."),t,{hide_markers_behind_walls:!0===e.hide_markers_behind_walls},[this.booleanField("hide_markers_behind_walls")],e=>{var t;return d({hide_markers_behind_walls:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.hide_markers_behind_walls)})})}
              <div class="uc-fp-3d-actions">
                <button
                  class="uc-fp-3d-btn"
                  @click=${()=>d({camera:m(v())})}
                  title=${H(n,"use_current_view_desc","Turn the preview with your mouse, then save that angle.")}
                >
                  <ha-icon icon="mdi:camera-outline"></ha-icon>${H(n,"use_current_view","Use the preview angle")}
                </button>
                <button
                  class="uc-fp-3d-btn"
                  @click=${()=>d({camera_presets:[...h,Object.assign({id:`view-${Date.now().toString(36)}`,name:`${H(n,"view_name","View")} ${h.length+1}`},m(v()))]})}
                >
                  <ha-icon icon="mdi:plus"></ha-icon>${H(n,"add_view","Add the preview angle as a view")}
                </button>
              </div>
              ${h.length?o.qy`<div class="uc-fp-3d-presets">
                    <div class="field-description">
                      ${H(n,"views_desc","Views show as buttons on the plan; tap one to fly the camera there.")}
                    </div>
                    ${h.map((e,t)=>o.qy`<div class="uc-fp-3d-preset">
                        <input
                          .value=${e.name||""}
                          aria-label=${H(n,"view_name","View")}
                          @change=${e=>f(t,{name:e.target.value})}
                        />
                        <button
                          class="uc-fp-3d-btn"
                          title=${H(n,"update_view","Use the preview angle")}
                          @click=${()=>f(t,m(v()))}
                        >
                          <ha-icon icon="mdi:camera-retake-outline"></ha-icon>
                        </button>
                        <button
                          class="uc-fp-3d-btn"
                          title=${H(n,"delete_view","Delete")}
                          @click=${()=>d({camera_presets:h.filter((e,i)=>i!==t)})}
                        >
                          <ha-icon icon="mdi:delete-outline"></ha-icon>
                        </button>
                      </div>`)}
                  </div>`:o.s6}
              ${this.renderFieldSection(H(n,"sun_light","Light from the real sun"),H(n,"sun_light_desc","Uses sun.sun: low warm light at sunrise and sunset, bright at noon, moonlight at night."),t,{sun_light:!0===e.sun_light},[this.booleanField("sun_light")],e=>{var t;return d({sun_light:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.sun_light)})})}
              ${e.sun_light?this.renderSliderField(H(n,"north_offset","North"),H(n,"north_offset_desc","Which way north points, in degrees clockwise from the top of your plan."),null!==(l=e.north_offset)&&void 0!==l?l:0,0,0,355,5,e=>d({north_offset:e}),"°"):o.s6}
              ${this.renderFieldSection(H(n,"fly_to_rooms","Tap a room to fly into it"),H(n,"fly_to_rooms_desc","Rooms without their own tap action zoom the camera in. Double-tap to come back out."),t,{fly_to_rooms:!1!==e.fly_to_rooms},[this.booleanField("fly_to_rooms")],e=>{var t;return d({fly_to_rooms:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.fly_to_rooms)})})}
              ${this.renderFieldSection(H(n,"zone_walls","Raise walls around rooms"),H(n,"zone_walls_desc","Turn off if you draw your walls by hand in the Walls section."),t,{zone_walls:!1!==e.zone_walls},[this.booleanField("zone_walls")],e=>{var t;return d({zone_walls:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.zone_walls)})})}
              ${this.renderFieldSection(H(n,"shadows_3d","Soft shadows"),H(n,"shadows_3d_desc","Walls and objects cast shadows on the floor. Off in Battery saver."),t,{shadows_3d:!1!==e.shadows_3d},[this.booleanField("shadows_3d")],e=>{var t;return d({shadows_3d:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.shadows_3d)})})}
              ${this.renderFieldSection(H(n,"allow_orbit","Let people turn and zoom"),H(n,"allow_orbit_desc","Drag to turn the house, pinch or Ctrl+scroll to zoom, double-tap to go back to the start view."),t,{allow_orbit:!1!==e.allow_orbit},[this.booleanField("allow_orbit")],e=>{var t;return d({allow_orbit:!1!==(null===(t=e.detail.value)||void 0===t?void 0:t.allow_orbit)})})}
              ${this.renderSegmentedField(H(n,"quality_3d","Quality"),H(n,"quality_3d_desc","Auto draws at lower resolution on phones and older tablets."),e.quality_3d||"auto",[{value:"auto",label:H(n,"quality_auto","Auto")},{value:"low",label:H(n,"quality_low","Battery saver")},{value:"high",label:H(n,"quality_high","Sharp")}],e=>d({quality_3d:e||"auto"}),3)}
            `:o.s6}
      </div>
    `}_metres(e,t,i,o){var n;const a=null!==(n=e.house_width)&&void 0!==n?n:12;return Math.hypot(i,o*t)/100*a}_snapWall(e,t,i,o,n,a){const r=this._floorItems(e).walls.flatMap(e=>[{x:e.x1,y:e.y1},{x:e.x2,y:e.y2}]),s=(e,i)=>{let o=null,n=1.6;for(const a of r){const r=Math.hypot(a.x-e,(a.y-i)*t);r<n&&(n=r,o=a)}return o},l=s(i,o)||{x:i,y:o};let d=n,c=a;const p=Math.abs(180*Math.atan2((c-l.y)*t,d-l.x)/Math.PI);p<8||p>172?c=l.y:Math.abs(p-90)<8&&(d=l.x);const u=s(d,c)||{x:d,y:c};return{x1:l.x,y1:l.y,x2:u.x,y2:u.y}}_renderWallsSection(e,t,i,n){var a;const r=this._ed(e.id),s=this._resolveImage(e,t),l=this._frame(e),d=e.walls||[],c=this._floorItems(e).walls,p=e=>{i(e),this.triggerPreviewUpdate()},u=(e,t)=>p({walls:d.map(i=>i.id===e?Object.assign(Object.assign({},i),t):i)}),h=e=>{const t=e.currentTarget.getBoundingClientRect();return t.width&&(r.aspect=t.height/t.width),O(e.clientX,e.clientY,t)},v="measure"===r.wallMode,m=v?r.measure:r.wallDraft,f=r.measure?this._metres(e,r.aspect,r.measure.x2-r.measure.x1,r.measure.y2-r.measure.y1):0;return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(n,"walls_section","Walls and size")}</div>
        <div class="uc-fp-section-desc">
          ${H(n,"walls_section_desc","Draw walls over your plan for the 3D view: drag from one end to the other. Walls snap straight and join at their ends. Give a wall a door to leave a gap. Measure sets the real size, so 3D objects come out right.")}
        </div>
        ${s?o.qy`
              ${this.renderSegmentedField(H(n,"edit_mode","Editing"),"",r.wallMode,[{value:"walls",label:H(n,"mode_walls","Draw walls"),icon:"mdi:wall"},{value:"measure",label:H(n,"mode_measure","Measure"),icon:"mdi:tape-measure"}],e=>{r.wallMode="measure"===e?"measure":"walls",r.wallDraft=null,this.triggerPreviewUpdate(!0)},2)}
              <div class="uc-fp-placement-hint">
                ${v?H(n,"hint_measure","Drag along a wall whose real length you know, then type that length below."):H(n,"hint_walls","Drag on the plan to draw a wall.")}
              </div>
              <div
                class="uc-fp-stage uc-fp-place uc-fp-wall-surface"
                style=${l.style}
                @pointerdown=${e=>{var t,i;const o=h(e);null===(i=(t=e.currentTarget).setPointerCapture)||void 0===i||i.call(t,e.pointerId);const n={x1:o.x,y1:o.y,x2:o.x,y2:o.y};v?r.measure=n:r.wallDraft=n,this.triggerPreviewUpdate(!0)}}
                @pointermove=${e=>{const t=v?r.measure:r.wallDraft;if(!(t&&1&e.buttons))return;const i=h(e);t.x2=i.x,t.y2=i.y,this.triggerPreviewUpdate(!0)}}
                @pointerup=${()=>{if(v||!r.wallDraft)return;const t=r.wallDraft;r.wallDraft=null;const i=this._snapWall(e,r.aspect,t.x1,t.y1,t.x2,t.y2);if(Math.hypot(i.x2-i.x1,(i.y2-i.y1)*r.aspect)<1.5)return void this.triggerPreviewUpdate(!0);const o=e=>Math.round(10*e)/10;p({walls:[...d,Object.assign({id:this.generateId("wall"),x1:o(i.x1),y1:o(i.y1),x2:o(i.x2),y2:o(i.y2)},this._currentFloor(e)?{floor:this._currentFloor(e)}:{})]})}}
              >
                <img
                  class=${l.imgClass}
                  src=${s}
                  alt=""
                  draggable="false"
                  @load=${t=>{const i=t.target;i.naturalWidth&&!I(e.aspect_ratio)&&(r.aspect=i.naturalHeight/i.naturalWidth)}}
                />
                <svg class="uc-fp-zones edit" viewBox="0 0 100 100" preserveAspectRatio="none">
                  ${c.map(e=>{var t,i,n,a;if(!e.door)return o.JW`<line class="uc-fp-wall-line" x1=${e.x1} y1=${e.y1} x2=${e.x2} y2=${e.y2}></line>`;const r=Math.max(0,((null!==(t=e.door_at)&&void 0!==t?t:50)-(null!==(i=e.door_width)&&void 0!==i?i:25)/2)/100),s=Math.min(1,((null!==(n=e.door_at)&&void 0!==n?n:50)+(null!==(a=e.door_width)&&void 0!==a?a:25)/2)/100),l=t=>[e.x1+(e.x2-e.x1)*t,e.y1+(e.y2-e.y1)*t],[d,c]=l(r),[p,u]=l(s);return o.JW`<line class="uc-fp-wall-line" x1=${e.x1} y1=${e.y1} x2=${d} y2=${c}></line>
                      <line class="uc-fp-wall-line door" x1=${d} y1=${c} x2=${p} y2=${u}></line>
                      <line class="uc-fp-wall-line" x1=${p} y1=${u} x2=${e.x2} y2=${e.y2}></line>`})}
                  ${m?o.JW`<line class="uc-fp-wall-line ${v?"measure":"draft"}" x1=${m.x1} y1=${m.y1} x2=${m.x2} y2=${m.y2}></line>`:o.s6}
                </svg>
              </div>
              ${v&&r.measure&&f>0?o.qy`<div class="uc-fp-measure">
                    <span>${H(n,"measure_now","This line is now")} ${f.toFixed(2)} m.</span>
                    <label>
                      ${H(n,"measure_real","Real length (m)")}
                      <input
                        type="number"
                        step="0.05"
                        min="0.1"
                        @change=${e=>{const t=Number(e.target.value),i=r.measure;if(!(i&&t>0))return;const o=Math.hypot(i.x2-i.x1,(i.y2-i.y1)*r.aspect)/100;o<=0||(p({house_width:Math.round(t/o*10)/10}),r.measure=null)}}
                      />
                    </label>
                  </div>`:o.s6}
            `:o.qy`<div class="uc-fp-note">
              <ha-icon icon="mdi:image-outline"></ha-icon>
              <span>${H(n,"walls_need_image","Add a floor plan image first.")}</span>
            </div>`}
        ${this.renderSliderField(H(n,"house_width","House width"),H(n,"house_width_desc","The real width of your plan, so 3D objects come out the right size."),null!==(a=e.house_width)&&void 0!==a?a:12,12,4,60,.5,e=>p({house_width:e}),"m")}
        ${c.map((t,i)=>{var a,s;return o.qy`<div class="uc-fp-row">
            <div class="uc-fp-row-head">
              <div class="uc-fp-row-main">
                <ha-icon icon="mdi:wall"></ha-icon>
                <span class="uc-fp-row-title">${H(n,"wall","Wall")} ${i+1}</span>
                <span class="uc-fp-row-sub">${this._metres(e,r.aspect,t.x2-t.x1,t.y2-t.y1).toFixed(2)} m</span>
              </div>
              <button
                type="button"
                class="uc-fp-icon-btn ${t.door?"on":""}"
                title=${H(n,"wall_door","Door gap")}
                aria-label=${H(n,"wall_door","Door gap")}
                @click=${()=>u(t.id,{door:!t.door})}
              >
                <ha-icon icon="mdi:door-open"></ha-icon>
              </button>
              <button
                type="button"
                class="uc-fp-icon-btn"
                title=${H(n,"remove","Remove")}
                aria-label=${H(n,"remove","Remove")}
                @click=${()=>p({walls:d.filter(e=>e.id!==t.id)})}
              >
                <ha-icon icon="mdi:delete-outline"></ha-icon>
              </button>
            </div>
            ${t.door?o.qy`<div class="uc-fp-row-body">
                  ${this.renderSliderField(H(n,"door_at","Door position"),"",null!==(a=t.door_at)&&void 0!==a?a:50,50,0,100,1,e=>u(t.id,{door_at:e}),"%")}
                  ${this.renderSliderField(H(n,"door_width","Door width"),"",null!==(s=t.door_width)&&void 0!==s?s:25,25,5,90,1,e=>u(t.id,{door_width:e}),"%")}
                </div>`:o.s6}
          </div>`})}
        ${c.length?o.qy`<button class="uc-fp-link-btn" type="button" @click=${()=>p({walls:d.filter(e=>!c.includes(e))})}>
              <ha-icon icon="mdi:delete-sweep-outline"></ha-icon>${H(n,"clear_walls","Remove all walls on this floor")}
            </button>`:o.s6}
      </div>
    `}_snapshot(e){var t;const i={};for(const o of G.HISTORY_KEYS)i[o]=null!==(t=e[o])&&void 0!==t?t:null;return JSON.stringify(i)}_pushHistory(e){const t=this._history.get(e.id)||[],i=this._snapshot(e);t[t.length-1]!==i&&(t.push(i),t.length>40&&t.shift(),this._history.set(e.id,t))}_undo(e,t){var i;const o=this._history.get(e.id)||[],n=this._snapshot(e);let a=o.pop();for(;a===n&&o.length;)a=o.pop();if(!a||a===n)return;const r=JSON.parse(a),s={};for(const e of G.HISTORY_KEYS)s[e]=null!==(i=r[e])&&void 0!==i?i:void 0;t(s),this.triggerPreviewUpdate(!0)}_zoneCenter(e){if("polygon"===e.shape){const t=j(e.points);return t.length<3?null:{x:t.reduce((e,t)=>e+t.x,0)/t.length,y:t.reduce((e,t)=>e+t.y,0)/t.length}}const t=this._zoneRect(e);return{x:t.x+t.width/2,y:t.y+t.height/2}}_peoplePlaces(e,t,i){var o,n,a;const r=[],s=e=>String(null!=e?e:"").trim().toLowerCase().replace(/[_\s]+/g," "),l=new Map;for(const d of e.people||[]){if(!d.entity||!d.room_entity)continue;const e=null===(o=null==t?void 0:t.states)||void 0===o?void 0:o[d.entity];if(e&&/^(not_home|away)$/i.test(String(e.state)))continue;const c=s(null===(a=null===(n=null==t?void 0:t.states)||void 0===n?void 0:n[d.room_entity])||void 0===a?void 0:a.state);if(!c||"unknown"===c||"unavailable"===c||"not home"===c||"away"===c)continue;const p=i.find(e=>s(e.name)===c||s(e.id)===c),u=p&&this._zoneCenter(p);if(!u||!p)continue;const h=l.get(p.id)||0;l.set(p.id,h+1),r.push({person:d,x:u.x+(h%2?1:-1)*Math.ceil(h/2)*5,y:u.y+8,room:p.name||""})}return r}_renderPeople(e,t,i,n,a){return this._peoplePlaces(e,t,i).map(({person:e,x:i,y:r,room:s})=>{var l,d,c;const p=null===(l=null==t?void 0:t.states)||void 0===l?void 0:l[e.entity],u=null===(d=null==p?void 0:p.attributes)||void 0===d?void 0:d.friendly_name,h=e.name||("string"==typeof u?u:"")||e.entity,v="string"==typeof(null===(c=null==p?void 0:p.attributes)||void 0===c?void 0:c.entity_picture)?p.attributes.entity_picture:"",m=h.split(/\s+/).map(e=>e[0]||"").join("").slice(0,2).toUpperCase(),f=e.color||"var(--primary-color, #03a9f4)",_=`${h}${s?` · ${s}`:""}`;return o.qy`<div
        class="uc-fp-person"
        style=${n?`--uc-fp-person:${f};`:`left:${w(i)}%;top:${w(r)}%;--uc-fp-person:${f};`}
        data-fp-x=${n?w(i):o.s6}
        data-fp-y=${n?w(r):o.s6}
        data-fp-h=${n?60:o.s6}
        title=${_}
        aria-label=${_||H(a,"person","Person")}
      >
        ${v?o.qy`<img src=${v} alt="" draggable="false" />`:o.qy`<span>${m}</span>`}
      </div>`})}_renderPeopleSection(e,t,i,n,a){const r=e.people||[],s=e=>{n({people:e}),this.triggerPreviewUpdate()},l=(e,t)=>s(r.map((i,o)=>o===e?Object.assign(Object.assign({},i),t):i));return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(a,"people_section","People in rooms")}</div>
        <div class="uc-fp-section-desc">
          ${H(a,"people_section_desc","Shows each person as a dot in the room they are in. Needs a sensor that reports the room name, like Bermuda or ESPresense, and room zones named the same.")}
        </div>
        ${r.map((e,n)=>o.qy`<div class="uc-fp-row">
            <div class="uc-fp-row-body">
              ${this.renderEntityPickerWithVariables(t,i,"entity",e.entity||"",e=>l(n,{entity:e||""}),void 0,H(a,"person","Person"))}
              ${this.renderEntityPickerWithVariables(t,i,"room_entity",e.room_entity||"",e=>l(n,{room_entity:e||void 0}),void 0,H(a,"person_room_entity","Room sensor"))}
              ${this.renderColorField(H(a,"person_color","Ring color"),"",t,e.color||"","",e=>l(n,{color:e||void 0}))}
              <button class="uc-fp-link-btn" type="button" @click=${()=>s(r.filter((e,t)=>t!==n))}>
                <ha-icon icon="mdi:delete-outline"></ha-icon>${H(a,"remove","Remove")}
              </button>
            </div>
          </div>`)}
        <button
          class="uc-fp-add-btn"
          type="button"
          @click=${()=>s([...r,{id:this.generateId("person"),entity:""}])}
        >
          <ha-icon icon="mdi:account-plus-outline"></ha-icon>${H(a,"add_person","Add person")}
        </button>
      </div>
    `}_renderFloorSwitcher(e,t){const i=e.floors||[];if(!i.length)return o.s6;const n=this._currentFloor(e),a=[{id:"",name:e.first_floor_name||H(t,"first_floor","Ground floor")},...i];return o.qy`<div class="uc-fp-floors" role="tablist" aria-label=${H(t,"floors_section","Floors")}>
      ${a.map(i=>o.qy`<button
          class="uc-fp-view-chip ${i.id===n?"on":""}"
          role="tab"
          aria-selected=${i.id===n?"true":"false"}
          @pointerdown=${e=>e.stopPropagation()}
          @pointerup=${e=>e.stopPropagation()}
          @click=${t=>{t.stopPropagation(),this._floorSel.set(e.id,i.id),this._zoom2d.delete(e.id),this.triggerPreviewUpdate(!0)}}
        >
          ${i.name||H(t,"floor","Floor")}
        </button>`)}
    </div>`}_renderFloorField(e,t,i,n,a){const r=e.floors||[];if(!r.length)return o.s6;const s=[{value:"_first",label:e.first_floor_name||H(a,"first_floor","Ground floor")},...r.map(e=>({value:e.id,label:e.name||e.id}))],l=i&&r.some(e=>e.id===i)?i:"_first";return this.renderFieldSection(H(a,"floor","Floor"),"",t,{floor:l},[this.selectField("floor",s)],e=>{var t;const i=String((null===(t=e.detail.value)||void 0===t?void 0:t.floor)||"_first");n("_first"===i?void 0:i)})}_renderFloorsSection(e,t,i,n){const a=e.floors||[],r=e=>{i(e),this.triggerPreviewUpdate()},s=(e,t)=>r({floors:a.map((i,o)=>o===e?Object.assign(Object.assign({},i),t):i)});return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(n,"floors_section","Floors")}</div>
        <div class="uc-fp-section-desc">
          ${H(n,"floors_section_desc","Optional. Add upstairs or a basement: each floor has its own picture, and buttons on the plan switch between them. Pick the floor of each marker, room and object in its settings; new ones go on the floor shown in the preview.")}
        </div>
        ${a.length?this.renderFieldSection(H(n,"first_floor_name","Name of the first floor"),H(n,"first_floor_name_desc","Uses the floor plan image above."),t,{first_floor_name:e.first_floor_name||""},[this.textField("first_floor_name")],e=>{var t,i;return r({first_floor_name:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.first_floor_name)&&void 0!==i?i:"")||void 0})}):o.s6}
        ${a.map((e,i)=>o.qy`<div class="uc-fp-row">
            <div class="uc-fp-row-body">
              <div class="uc-fp-3d-preset">
                <input
                  .value=${e.name||""}
                  aria-label=${H(n,"floor_name","Floor name")}
                  @change=${e=>s(i,{name:e.target.value})}
                />
                <button
                  class="uc-fp-3d-btn"
                  title=${H(n,"remove","Remove")}
                  @click=${()=>r({floors:a.filter((e,t)=>t!==i)})}
                >
                  <ha-icon icon="mdi:delete-outline"></ha-icon>
                </button>
              </div>
              ${this.renderFileField(H(n,"floor_image","Floor plan image"),"",t,e.image||"",e=>s(i,{image:e||void 0}))}
              ${this.renderFileField(H(n,"dark_image","Dark mode image"),"",t,e.dark_image||"",e=>s(i,{dark_image:e||void 0}))}
            </div>
          </div>`)}
        <button
          class="uc-fp-add-btn"
          type="button"
          @click=${()=>{const t=`floor-${Date.now().toString(36)}`;r({floors:[...a,{id:t,name:`${H(n,"floor","Floor")} ${a.length+2}`}]}),this._floorSel.set(e.id,t)}}
        >
          <ha-icon icon="mdi:home-floor-1"></ha-icon>${H(n,"add_floor","Add floor")}
        </button>
      </div>
    `}_patchObjects(e,t,i){i({objects_3d:t}),this.triggerPreviewUpdate()}_patchObject(e,t,i,o){const n=(e.objects_3d||[]).map(e=>{if(e.id!==t)return e;const o=Object.assign({},e);for(const[e,t]of Object.entries(i))void 0===t?delete o[e]:o[e]=t;return o});this._patchObjects(e,n,o)}_addObject(e,t,i,o={}){const n=[...e.objects_3d||[]],a=n.length%5,r=d(t),s=Object.assign(Object.assign(Object.assign({id:this.generateId("obj"),kind:t,x:w(40+5*a),y:w(40+5*a)},r.lift?{lift:r.lift}:{}),this._currentFloor(e)?{floor:this._currentFloor(e)}:{}),o);n.push(s);const l=this._ed(e.id);l.activeObjectId=s.id,l.expanded.add(s.id),l.picker=!1,this._patchObjects(e,n,i)}_objectsFromMarkers(e,t,i,o){var n,a,r;const s=[...e.objects_3d||[]],l=new Set(s.map(e=>e.entity).filter(Boolean));let p=0;for(const o of e.markers||[]){if(!o.entity||l.has(o.entity))continue;const e=this.resolveEntity(o.entity,i)||o.entity,u=null===(r=null===(a=null===(n=null==t?void 0:t.states)||void 0===n?void 0:n[e])||void 0===a?void 0:a.attributes)||void 0===r?void 0:r.device_class,h=c(e,"string"==typeof u?u:void 0);if(!h)continue;const v=d(h);s.push(Object.assign(Object.assign({id:this.generateId("obj"),kind:h,entity:o.entity,x:w(o.x),y:w(o.y)},v.lift?{lift:v.lift}:{}),o.active_state?{active_state:o.active_state}:{})),l.add(o.entity),p++}return p&&this._patchObjects(e,s,o),p}_renderObjectsSection(e,t,i,n,a){const r=e.objects_3d||[],s=this._ed(e.id),d=[{id:"smart",label:H(a,"objects_smart","Follows an entity")},{id:"furniture",label:H(a,"objects_furniture","Furniture")}];return o.qy`
      <div class="settings-section">
        <div class="section-title">${H(a,"objects_section","3D objects")}</div>
        <div class="uc-fp-section-desc">
          ${H(a,"objects_section_desc","Furnish the house and show devices as real objects: a lamp glows when its light is on, a TV lights up, a fan spins. Drag an object in the preview to move it, tap it to edit it.")}
        </div>
        ${0===r.length?o.qy`<div class="uc-fp-empty-rows">${H(a,"no_objects","No objects yet. Add one below.")}</div>`:o.s6}
        ${r.map((o,r)=>this._renderObjectRow(o,r,e,t,i,n,a))}
        <div class="uc-fp-3d-actions">
          <button
            class="uc-fp-add-btn"
            type="button"
            @click=${()=>{s.picker=!s.picker,this.triggerPreviewUpdate(!0)}}
          >
            <ha-icon icon=${s.picker?"mdi:close":"mdi:plus"}></ha-icon>
            ${H(a,"add_object","Add object")}
          </button>
          ${(e.markers||[]).length?o.qy`<button
                class="uc-fp-3d-btn"
                type="button"
                title=${H(a,"objects_from_markers_desc","Adds a lamp for each light, a TV for each media player and so on, where your markers are.")}
                @click=${()=>{const o=this._objectsFromMarkers(e,t,i,n);s.message=o?H(a,"objects_from_markers_done","Added {n} objects.").replace("{n}",String(o)):H(a,"objects_from_markers_none","No markers with a matching object."),this.triggerPreviewUpdate(!0)}}
              >
                <ha-icon icon="mdi:auto-fix"></ha-icon>${H(a,"objects_from_markers","Make objects from markers")}
              </button>`:o.s6}
        </div>
        ${s.message?o.qy`<div class="field-description">${s.message}</div>`:o.s6}
        ${s.picker?o.qy`<div class="uc-fp-obj-picker">
              ${d.map(t=>o.qy`<div class="uc-fp-obj-group">${t.label}</div>
                  <div class="uc-fp-obj-grid">
                    ${l.filter(e=>e.group===t.id).map(t=>o.qy`<button
                        type="button"
                        class="uc-fp-obj-tile"
                        @click=${()=>this._addObject(e,t.kind,n)}
                      >
                        <ha-icon icon=${t.icon}></ha-icon>
                        <span>${H(a,`obj_${t.kind}`,t.label)}</span>
                      </button>`)}
                  </div>`)}
            </div>`:o.s6}
      </div>
    `}_renderObjectRow(e,t,i,n,a,r,s){var c,p,u,h,v,m,f,_;const g=this._ed(i.id),b=g.expanded.has(e.id),y=g.activeObjectId===e.id,x=d(e.kind),$=e.entity?this.resolveEntity(e.entity,a)||e.entity:"",k=$?null===(u=null===(p=null===(c=null==n?void 0:n.states)||void 0===c?void 0:c[$])||void 0===p?void 0:p.attributes)||void 0===u?void 0:u.friendly_name:void 0,z=(null===(h=e.name)||void 0===h?void 0:h.trim())||("string"==typeof k?k:"")||H(s,`obj_${x.kind}`,x.label),F=t=>this._patchObject(i,e.id,t,r),M=e=>Math.round(100*(null!=e?e:1)),S=l.map(e=>({value:e.kind,label:H(s,`obj_${e.kind}`,e.label)}));return o.qy`
      <div class="uc-fp-row ${y?"selected":""}">
        <div class="uc-fp-row-head">
          <button
            type="button"
            class="uc-fp-row-main"
            aria-expanded=${b?"true":"false"}
            @click=${()=>{b?g.expanded.delete(e.id):g.expanded.add(e.id),g.activeObjectId=b?"":e.id,this.triggerPreviewUpdate(!0)}}
          >
            <ha-icon icon=${x.icon}></ha-icon>
            <span class="uc-fp-row-title">${z}</span>
            <span class="uc-fp-row-sub">${Math.round(e.x)}% · ${Math.round(e.y)}%</span>
            <ha-icon class="uc-fp-chevron" icon=${b?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
          </button>
          <button
            type="button"
            class="uc-fp-icon-btn"
            title=${H(s,"duplicate","Duplicate")}
            aria-label=${H(s,"duplicate","Duplicate")}
            @click=${()=>{const{id:t}=e,o=function(e,t){var i={};for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&t.indexOf(o)<0&&(i[o]=e[o]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var n=0;for(o=Object.getOwnPropertySymbols(e);n<o.length;n++)t.indexOf(o[n])<0&&Object.prototype.propertyIsEnumerable.call(e,o[n])&&(i[o[n]]=e[o[n]])}return i}(e,["id"]);this._addObject(i,e.kind,r,Object.assign(Object.assign({},o),{x:w(e.x+4),y:w(e.y+4)}))}}
          >
            <ha-icon icon="mdi:content-copy"></ha-icon>
          </button>
          <button
            type="button"
            class="uc-fp-icon-btn"
            title=${H(s,"remove","Remove")}
            aria-label=${H(s,"remove","Remove")}
            @click=${()=>{const o=[...i.objects_3d||[]];o.splice(t,1),g.expanded.delete(e.id),g.activeObjectId===e.id&&(g.activeObjectId=""),this._patchObjects(i,o,r)}}
          >
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        ${b?o.qy`<div class="uc-fp-row-body">
              ${this.renderFieldSection(H(s,"object_kind","Object"),"",n,{kind:e.kind},[this.selectField("kind",S)],t=>{var i;const o=(null===(i=t.detail.value)||void 0===i?void 0:i.kind)||e.kind;o!==e.kind&&F({kind:o,lift:d(o).lift})})}
              ${this.renderEntityPickerWithVariables(n,a,"entity",e.entity||"",e=>F({entity:e||void 0}),void 0,H(s,"object_entity","Entity (optional)"))}
              ${this.renderSliderField(H(s,"pos_x","Horizontal position"),"",Math.round(2*e.x)/2,50,0,100,.5,e=>F({x:w(e)}),"%")}
              ${this.renderSliderField(H(s,"pos_y","Vertical position"),"",Math.round(2*e.y)/2,50,0,100,.5,e=>F({y:w(e)}),"%")}
              ${this.renderSliderField(H(s,"object_rotation","Turn"),"",null!==(v=e.rotation)&&void 0!==v?v:0,0,0,355,5,e=>F({rotation:e}),"°")}
              ${this.renderSliderField(H(s,"object_size","Size"),H(s,"object_size_desc","100% is real-life size, using the house width."),M(e.scale),100,20,400,5,e=>F({scale:e/100}),"%")}
              <button
                type="button"
                class="uc-fp-link-btn"
                @click=${()=>{g.advanced.has(e.id)?g.advanced.delete(e.id):g.advanced.add(e.id),this.triggerPreviewUpdate(!0)}}
              >
                <ha-icon icon=${g.advanced.has(e.id)?"mdi:chevron-up":"mdi:tune-variant"}></ha-icon>
                ${g.advanced.has(e.id)?H(s,"hide_advanced","Hide advanced options"):H(s,"show_advanced","Advanced options")}
              </button>
              ${g.advanced.has(e.id)?this.renderConditionalFieldsGroup(H(s,"marker_advanced","Advanced"),o.qy`
                      ${this.renderFieldSection(H(s,"name","Name"),H(s,"object_name_desc","Shown in this list only."),n,{name:e.name||""},[this.textField("name")],e=>{var t,i;return F({name:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.name)&&void 0!==i?i:"")||void 0})})}
                      ${this._renderFloorField(i,n,e.floor,e=>F({floor:e}),s)}
                      ${this.renderSliderField(H(s,"object_width","Width"),"",M(e.width),100,20,400,5,e=>F({width:e/100}),"%")}
                      ${this.renderSliderField(H(s,"object_depth","Depth"),"",M(e.depth),100,20,400,5,e=>F({depth:e/100}),"%")}
                      ${this.renderSliderField(H(s,"object_height","Height"),"",M(e.height),100,20,400,5,e=>F({height:e/100}),"%")}
                      ${this.renderSliderField(x.ceiling?H(s,"object_drop","Hang lower"):H(s,"object_lift","Lift off the floor"),x.ceiling?"":H(s,"object_lift_desc","For a wall-mounted TV, or a lamp standing on a table."),null!==(f=null!==(m=e.lift)&&void 0!==m?m:x.lift)&&void 0!==f?f:0,null!==(_=x.lift)&&void 0!==_?_:0,0,250,5,e=>F({lift:e}),"cm")}
                      ${this.renderColorField(H(s,"object_color","Color"),H(s,"object_color_desc","Fabric, wood or body color. Empty keeps the object's own."),n,e.color||"","",e=>F({color:e||void 0}))}
                      ${this.renderColorField(H(s,"object_accent","Light color"),H(s,"object_accent_desc","Glow, screen or ring color while active. Lights use their own color when empty."),n,e.accent_color||"","",e=>F({accent_color:e||void 0}))}
                      ${e.entity?o.qy`
                            ${this.renderFieldSection(H(s,"active_state","Active when state is"),H(s,"object_active_state_desc",'Optional. Separate several with commas, e.g. "running, rinsing" or "0, today" for a bin.'),n,{active_state:e.active_state||""},[this.textField("active_state")],e=>{var t,i;return F({active_state:String(null!==(i=null===(t=e.detail.value)||void 0===t?void 0:t.active_state)&&void 0!==i?i:"")||void 0})})}
                            ${this._renderActionFields(e.tap_action,e.hold_action,e.double_tap_action,{action:"more-info"},{action:"nothing"},n,e=>F(e),s)}
                          `:o.s6}
                    `):o.s6}
            </div>`:o.s6}
      </div>
    `}_sunFor(e,t){var i,o,n;if(!e.sun_light)return;const a=null===(o=null===(i=null==t?void 0:t.states)||void 0===i?void 0:i["sun.sun"])||void 0===o?void 0:o.attributes,r=Number(null==a?void 0:a.azimuth),s=Number(null==a?void 0:a.elevation);return Number.isFinite(r)&&Number.isFinite(s)?{azimuth:2*Math.round(r/2),elevation:Math.round(s),north:null!==(n=e.north_offset)&&void 0!==n?n:0}:void 0}_objectScene(e,t,i,o){var n,a;const r=d(e.kind),s=e.entity?this.resolveEntity(e.entity,i)||e.entity:"",l=s?null===(n=null==t?void 0:t.states)||void 0===n?void 0:n[s]:void 0,c=(e.active_state||"").split(",").map(e=>e.trim()).filter(Boolean);let p=!1;l&&(p=c.length?c.includes(String(l.state)):x(l,void 0));const u=y(s),h=(null==l?void 0:l.attributes)||{};let v=p?1:0;if("light"===u)v=F(l);else if("fan"===u&&p){const e=Number(h.percentage);v=Number.isFinite(e)&&e>0?e/100:1}else if("cover"===u){const e=Number(h.current_position);v=Number.isFinite(e)?e/100:p?1:0}let m=A[e.kind]||[255,196,120];if("light"===u&&(m=T(z(l))),e.accent_color){const t=function(e){var t,i;const o=e.trim(),n=null===(t=/^#([0-9a-f]{3})$/i.exec(o))||void 0===t?void 0:t[1];if(n)return[0,1,2].map(e=>parseInt(n[e]+n[e],16));const a=null===(i=/^#([0-9a-f]{6})/i.exec(o))||void 0===i?void 0:i[1];if(a)return[0,2,4].map(e=>parseInt(a.slice(e,e+2),16));const r=/^rgba?\(([^)]+)\)/i.exec(o);if(r){const[e,t,i]=r[1].split(/[ ,/]+/).map(Number);if([e,t,i].every(Number.isFinite))return[e,t,i]}return null}(e.accent_color);t&&(m=t)}const f="string"==typeof h.entity_picture&&"media_player"===u?h.entity_picture:void 0,_=(e,t,i,o)=>"number"==typeof e&&Number.isFinite(e)?Math.min(o,Math.max(i,e)):t;return{id:e.id,kind:e.kind,x:w(e.x),y:w(e.y),rotation:_(e.rotation,0,-360,360),scale:_(e.scale,1,.1,5),sx:_(e.width,1,.1,5),sy:_(e.height,1,.1,5),sz:_(e.depth,1,.1,5),lift:_(null!==(a=e.lift)&&void 0!==a?a:r.lift,0,0,500)/100,ceiling:!0===r.ceiling,color:e.color||"",active:p,level:v,rgb:m,picture:f,unavailable:!(!s||l&&"unavailable"!==l.state),selected:o}}renderPreview(e,t,i,n){var a,r;const l=e,d=(null===(a=null==t?void 0:t.locale)||void 0===a?void 0:a.language)||"en",c=this.buildStyleString(this.buildDesignStyles(e,t)),p=this.getHoverEffectClass(e),u=this._resolveImage(l,t),h="live"===n||"ha-preview"===n;if(!u)return o.qy`
        <div class="uc-fp-wrapper ${p}" data-uc-role="pane" style=${c}>
          <div class="uc-fp-empty">
            <ha-icon icon="mdi:floor-plan"></ha-icon>
            <div class="uc-fp-empty-title">${H(d,"empty_title","Add your floor plan")}</div>
            <div class="uc-fp-empty-sub">
              ${H(d,"empty_subtitle","Pick a picture of your floor plan in the General tab, then add lights, sensors and doors as markers.")}
            </div>
          </div>
        </div>
      `;const v=this._frame(l),m=this._floorItems(l),f=m.markers,_=m.zones,g=null==t?void 0:t.states,b={markers:f.map(e=>Object.assign(Object.assign({},e),{entity:this.resolveEntity(e.entity,i)||e.entity})),zones:_.map(e=>Object.assign(Object.assign({},e),{entity:this.resolveEntity(e.entity,i)||e.entity}))},y=!0===l.dim_when_all_off&&function(e,t){const i=[...(t.markers||[]).map(e=>({entity:e.entity,active_state:e.active_state})),...(t.zones||[]).map(e=>({entity:e.entity,active_state:e.active_state}))].filter(e=>!!e.entity);return!(!i.length||!e)&&i.every(t=>!x(e[t.entity],t.active_state))}(g,b),w=Math.min(90,Math.max(0,null!==(r=l.dim_amount)&&void 0!==r?r:45)),$=y?`filter:brightness(${Math.round(100-w)/100});`:"",k=this.createGestureHandlers(l.id,{tap_action:l.tap_action,hold_action:l.hold_action,double_tap_action:l.double_tap_action,module:l},t,i),z=k.isActionable&&!(L(l.tap_action)&&L(l.hold_action)&&L(l.double_tap_action));if(this._wants3d(l,t)){const n=this._render3d(l,t,i,d,u,b,y?w/100:0,h);if(n)return o.qy`
          <div class="uc-fp-wrapper ${p}" data-uc-role="pane" style=${c}>
            ${this.wrapWithAnimation(n,e,t)}
          </div>
        `}const F=!1!==l.allow_zoom&&!h;let M;F&&(M=this._zoom2d.get(l.id),M||(M=new s,this._zoom2d.set(l.id,M)),M.doubleTapZoomIn=L(l.double_tap_action));const S=M,j=S?{handleEvent:e=>S.onWheel(e),passive:!1}:o.s6,P=o.qy`
      <div
        class="uc-fp-stage ${y?"dimmed":""} ${F?"can-zoom":""} ${S&&S.state.z>1?"zoomed":""}"
        style=${v.style}
        @pointerdown=${z||S?e=>{null==S||S.onPointerDown(e),z&&k.onPointerDown(e)}:o.s6}
        @pointermove=${z||S?e=>{null==S||S.onPointerMove(e),z&&k.onPointerMove(e)}:o.s6}
        @pointerup=${z||S?e=>{null==S||S.onPointerUp(e),z&&((null==S?void 0:S.suppressTap)?k.onPointerCancel():k.onPointerUp(e))}:o.s6}
        @pointerleave=${z?k.onPointerLeave:o.s6}
        @pointercancel=${z||S?e=>{null==S||S.onPointerCancel(e),z&&k.onPointerCancel()}:o.s6}
        @wheel=${j}
      >
        <div class="uc-fp-zoom" style=${I=null==S?void 0:S.state,!I||I.z<=1.001?"":`transform:translate(${I.tx}px,${I.ty}px) scale(${I.z});--uc-fp-zoom:${I.z};`}>
        <img class=${v.imgClass} style=${$} src=${u} alt="" draggable="false" />
        ${_.length?o.qy`<svg class="uc-fp-zones" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              ${b.zones.map(e=>this._renderZone(e,l,t,i))}
            </svg>`:o.s6}
        ${b.markers.map(e=>this._renderGlow(e,l,t))}
        ${b.markers.map(e=>this._renderMarker(e,l,t,i,d))}
        ${this._renderPeople(l,t,b.zones,!1,d)}
        </div>
        ${h?this._renderPreviewEditLayer(l,t,i,d):o.s6}
        ${this._renderFloorSwitcher(l,d)}
        ${h&&0===f.length&&0===_.length&&"zones"!==this._ed(l.id).mode?o.qy`<div class="uc-fp-hint-chip">
              <ha-icon icon="mdi:map-marker-plus-outline"></ha-icon>
              ${H(d,"preview_hint","Add markers in the General tab")}
            </div>`:o.s6}
      </div>
    `;var I;return o.qy`
      <div class="uc-fp-wrapper ${p}" data-uc-role="pane" style=${c}>
        ${this.wrapWithAnimation(P,e,t)}
      </div>
    `}_wants3d(e,t){return"3d"===e.view&&!this._no3d.has(e.id)&&!("undefined"==typeof document||!function(){if(null!==W)return W;try{const e=document.createElement("canvas");W=!(!e.getContext("webgl2")&&!e.getContext("webgl"))}catch(e){W=!1}return W}())&&(0,r.gf)(t)}_ensure3dLoaded(){return!!customElements.get("uc-floorplan-3d")||(R||(R=Promise.all([i.e(1086),i.e(374)]).then(()=>i(8376)).then(()=>this.triggerPreviewUpdate(!0)).catch(()=>{W=!1,this.triggerPreviewUpdate(!0)})),!1)}_render3d(e,t,i,n,a,r,s,l){var d,c,p,u,h,v,m;if(!this._ensure3dLoaded())return null;const f=[],_=new Map;for(const o of r.zones){let n;if("polygon"===o.shape){if(n=j(o.points),n.length<3)continue}else{const e=this._zoneRect(o);if(e.width<=0||e.height<=0)continue;n=[{x:e.x,y:e.y},{x:e.x+e.width,y:e.y},{x:e.x+e.width,y:e.y+e.height},{x:e.x,y:e.y+e.height}]}const a=this._zoneFill(o,e,t),r=a.isLight&&a.active;f.push({id:o.id,points:n,color:a.color,opacity:a.opacity,wallColor:o.wall_color||void 0,wallMaterial:o.wall_material||void 0,floorMaterial:o.floor_material||void 0,floorColor:o.floor_color||void 0,lightRgb:r?T(z(a.stateObj)):void 0,motion:a.motion||void 0,lightLevel:r?F(a.stateObj):void 0}),o.entity&&!(L(o.tap_action)&&L(o.hold_action)&&L(o.double_tap_action))&&_.set(o.id,this.createGestureHandlers(`${e.id}-${o.id}`,{tap_action:o.tap_action||{action:"nothing"},hold_action:o.hold_action||{action:"nothing"},double_tap_action:o.double_tap_action||{action:"nothing"},entity:o.entity,module:e},t,i))}const g=[];for(const i of r.markers){if("light"!==y(i.entity))continue;if(!(null!==(d=i.glow)&&void 0!==d?d:!1!==e.glow_lights))continue;const o=null===(c=null==t?void 0:t.states)||void 0===c?void 0:c[i.entity],n=M(F(o),null!==(p=e.glow_intensity)&&void 0!==p?p:70);n<=0||g.push({x:w(i.x),y:w(i.y),rgb:T(z(o)),level:n})}const b=this._ed(e.id),x=this._floorItems(e).objects,$=x.map(e=>this._objectScene(e,t,i,l&&b.activeObjectId===e.id)),k=new Map;if(!l)for(const o of x){if(!o.entity)continue;const n=this.resolveEntity(o.entity,i)||o.entity,a=o.tap_action||{action:"more-info"},r=o.hold_action||{action:"nothing"},s=o.double_tap_action||{action:"nothing"};L(a)&&L(r)&&L(s)||k.set(o.id,this.createGestureHandlers(`${e.id}-${o.id}`,{tap_action:a,hold_action:r,double_tap_action:s,entity:n,module:e},t,i))}const S={image:a,zones:f,lights:g,objects:$,houseWidth:Math.min(60,Math.max(4,null!==(u=e.house_width)&&void 0!==u?u:12)),shadows:!1!==e.shadows_3d,editObjects:l,doubleTapReset:!0,sun:this._sunFor(e,t),flyToRooms:!1!==e.fly_to_rooms,zoneWalls:!1!==e.zone_walls,snap:!1!==e.snap_objects,walls:this._floorItems(e).walls.map(e=>{var t,i;return{x1:w(e.x1),y1:w(e.y1),x2:w(e.x2),y2:w(e.y2),door:!0===e.door,doorAt:Math.min(100,Math.max(0,null!==(t=e.door_at)&&void 0!==t?t:50)),doorWidth:Math.min(90,Math.max(5,null!==(i=e.door_width)&&void 0!==i?i:25))}}),wallHeight:Math.min(40,Math.max(2,null!==(h=e.wall_height)&&void 0!==h?h:10)),wallOpacity:Math.min(100,Math.max(0,null!==(v=e.wall_opacity)&&void 0!==v?v:85))/100,wallMaterial:e.wall_material||void 0,wallColor:e.wall_color||void 0,floorMaterial:e.floor_material||void 0,floorColor:e.floor_color||void 0,floorPlanOpacity:Math.min(100,Math.max(0,null!==(m=e.floor_plan_opacity)&&void 0!==m?m:35))/100,view:E(e.camera),interactive:!1!==e.allow_orbit,quality:e.quality_3d||"auto",hideBehindWalls:!0===e.hide_markers_behind_walls,autoZoom:!0===e.auto_zoom,dim:s,dark:this._isDarkMode(t)},P=JSON.stringify(S),q=this._scenes.get(e.id),O=q&&q.key===P?q.scene:S;O!==(null==q?void 0:q.scene)&&this._scenes.set(e.id,{key:P,scene:O});for(const e of O.zones)e.gestures=_.get(e.id);for(const e of O.objects||[])e.gestures=k.get(e.id);const D=I(e.aspect_ratio)||"4 / 3",U=(e.camera_presets||[]).filter(e=>e&&e.name),A=new Set(!1===e.hide_markers_with_objects?[]:this._floorItems(e).objects.map(e=>e.entity?this.resolveEntity(e.entity,i)||e.entity:"").filter(Boolean)),R=(t,i)=>{var o,n;t.stopPropagation();const a=null===(o=t.currentTarget.closest(".uc-fp-stage"))||void 0===o?void 0:o.querySelector("uc-floorplan-3d");null===(n=null==a?void 0:a.flyTo)||void 0===n||n.call(a,E(i||e.camera))};return o.qy`
      <div class="uc-fp-stage is-3d" style="aspect-ratio:${D};">
        <uc-floorplan-3d
          .scene=${O}
          @fp3d-view-changed=${t=>this._lastView.set(e.id,t.detail)}
          @fp3d-object-picked=${t=>{if(!l)return;const i=t.detail;if(b.activeObjectId=i.id,b.expanded.add(i.id),i.moved){this._pushHistory(e);const t=(e.objects_3d||[]).map(e=>e.id===i.id?Object.assign(Object.assign({},e),{x:w(i.x),y:w(i.y),rotation:i.rotation}):e);window.dispatchEvent(new CustomEvent(C,{detail:{moduleId:e.id,updates:{objects_3d:t}}}))}this.triggerPreviewUpdate(!0)}}
          @fp3d-unsupported=${()=>{this._no3d.add(e.id),this.triggerPreviewUpdate(!0)}}
        >
          ${r.markers.filter(e=>!A.has(this.resolveEntity(e.entity,i)||e.entity||"")).map(o=>this._renderMarker(o,e,t,i,n,!0))}
          ${this._renderPeople(e,t,r.zones,!0,n)}
        </uc-floorplan-3d>
        ${this._renderFloorSwitcher(e,n)}
        ${U.length?o.qy`<div class="uc-fp-views" role="toolbar" aria-label=${H(n,"camera_presets","Views")}>
              <button class="uc-fp-view-chip" @click=${e=>R(e,null)} title=${H(n,"view_home","Start view")}>
                <ha-icon icon="mdi:home-outline"></ha-icon>
              </button>
              ${U.map(e=>o.qy`<button class="uc-fp-view-chip" @click=${t=>R(t,e)}>${e.name}</button>`)}
            </div>`:o.s6}
        ${l&&0===r.markers.length&&0===f.length?o.qy`<div class="uc-fp-hint-chip">
              <ha-icon icon="mdi:cube-outline"></ha-icon>
              ${H(n,"preview_hint_3d","Draw room zones to raise walls")}
            </div>`:o.s6}
      </div>
    `}_renderGlow(e,t,i){var n,a,r,s;const l=e.entity;if("light"!==y(l))return o.s6;if(!(null!==(n=e.glow)&&void 0!==n?n:!1!==t.glow_lights))return o.s6;const d=null===(a=null==i?void 0:i.states)||void 0===a?void 0:a[l],c=M(F(d),null!==(r=t.glow_intensity)&&void 0!==r?r:70);if(c<=0)return o.s6;const p=z(d),u=Math.min(100,Math.max(1,null!==(s=t.glow_size)&&void 0!==s?s:28)),h=Math.round(.45*c*1e3)/1e3;return o.qy`<div
      class="uc-fp-glow"
      style="left:${w(e.x)}%;top:${w(e.y)}%;width:${u}%;background:radial-gradient(circle, ${S(p,c)} 0%, ${S(p,h)} 35%, ${S(p,0)} 70%);"
    ></div>`}_zoneFill(e,t,i){var o,n,a,r,s,l,d,c;const p=e.entity,u=p?null===(o=null==i?void 0:i.states)||void 0===o?void 0:o[p]:void 0,h=x(u,e.active_state),v="light"===y(p),m=e.color||(v&&h?S(z(u)):"")||t.active_color||"var(--primary-color)",f=h?null!==(n=e.opacity)&&void 0!==n?n:35:null!==(a=e.inactive_opacity)&&void 0!==a?a:0,_=v&&h?.4+.6*F(u):1;let g=Math.round(Math.min(100,Math.max(0,f))*_)/100,b=m,w=!1;if(t.heatmap&&e.temperature_entity){const o=null===(r=null==i?void 0:i.states)||void 0===r?void 0:r[e.temperature_entity],n=Number(null==o?void 0:o.state);if(Number.isFinite(n)){const e=String((null===(s=null==o?void 0:o.attributes)||void 0===s?void 0:s.unit_of_measurement)||""),i=/F/i.test(e),a=null!==(l=t.heatmap_min)&&void 0!==l?l:i?61:16,r=null!==(d=t.heatmap_max)&&void 0!==d?d:i?79:26;b=function(e){const t=Math.max(0,Math.min(1,Number.isFinite(e)?e:.5))*(Z.length-1),i=Math.min(Z.length-2,Math.floor(t)),o=t-i,[n,a]=[Z[i],Z[i+1]],r=[0,1,2].map(e=>Math.round(n[e]+(a[e]-n[e])*o));return`rgb(${r[0]}, ${r[1]}, ${r[2]})`}((n-a)/Math.max(.1,r-a)),g=Math.max(g,.42),w=!0}}const $=e.motion_entity?null===(c=null==i?void 0:i.states)||void 0===c?void 0:c[e.motion_entity]:void 0;return{active:h,isLight:v,stateObj:u,color:b,opacity:g,heat:w,motion:!!$&&x($,void 0)}}_renderPreviewEditLayer(e,t,i,n){const a=this._floorItems(e).zones,r=this._ed(e.id),s="zones"===r.mode,l=s?a.find(e=>e.id===r.activeZoneId):void 0,d=t=>{this._pushHistory(e),window.dispatchEvent(new CustomEvent(C,{detail:{moduleId:e.id,updates:t}}))},c=e=>e.stopPropagation(),p=e=>{r.mode=e,"markers"===e&&(r.activeZoneId=""),r.drag=null,r.draft=null,this.triggerPreviewUpdate(!0)};let u="";return s&&(u="polygon"===(null==l?void 0:l.shape)?H(n,"hint_polygon","Click to add corners. Drag a corner or + to reshape, the room to move it. Double-click a corner to remove it."):H(n,"hint_zones","Drag on the plan to draw a room. Drag a room to move it, or any corner to resize it.")),o.qy`
      <div
        class="uc-fp-edit ${s?"editing":""} ${r.drag?"dragging":""}"
        @pointerdown=${t=>{c(t),s&&this._onPlaceDown(t,e,d,n)}}
        @pointermove=${t=>{s&&r.drag&&(c(t),this._onPlaceMove(t,e,d))}}
        @pointerup=${t=>{c(t),s&&this._onPlaceUp(t,e,d,n)}}
        @pointercancel=${t=>{c(t),s&&this._onPlaceUp(t,e,d,n)}}
        @click=${c}
      >
        <svg class="uc-fp-zones edit" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          ${a.map(e=>this._placementZoneShape(e,s&&e.id===r.activeZoneId))}
          ${s&&r.draft?o.JW`<rect class="uc-fp-draft" x=${r.draft.x} y=${r.draft.y} width=${r.draft.width} height=${r.draft.height}></rect>`:o.s6}
        </svg>
        ${a.map(e=>this._zoneLabel(e,t,i,n))}
        ${l?this._placementZoneHandles(l):o.s6}
      </div>
      <div
        class="uc-fp-edit-bar"
        @pointerdown=${c}
        @pointerup=${c}
        @click=${c}
      >
        <button
          type="button"
          class=${s?"":"on"}
          @click=${()=>p("markers")}
          title=${H(n,"mode_markers","Markers")}
        >
          <ha-icon icon="mdi:map-marker"></ha-icon>
        </button>
        <button
          type="button"
          class=${s?"on":""}
          @click=${()=>p("zones")}
          title=${H(n,"edit_rooms_here","Edit rooms on the preview")}
        >
          <ha-icon icon="mdi:vector-square-edit"></ha-icon>
          <span>${H(n,"mode_zones","Room zones")}</span>
        </button>
        ${l?o.qy`<button
              type="button"
              @click=${()=>{r.activeZoneId="",this.triggerPreviewUpdate(!0)}}
            >
              <ha-icon icon="mdi:check"></ha-icon>
              <span>${H(n,"done","Done")}</span>
            </button>`:o.s6}
      </div>
      ${u?o.qy`<div class="uc-fp-hint-chip edit">${u}</div>`:o.s6}
    `}_zoneLabel(e,t,i,n){var a,r,s,l;let d,c;if("polygon"===e.shape){const t=j(e.points);if(!t.length)return o.s6;d=Math.min(...t.map(e=>e.x)),c=Math.min(...t.map(e=>e.y))}else{const t=this._zoneRect(e);d=t.x,c=t.y}const p=this.resolveEntity(e.entity,i)||e.entity||"",u=p?null===(s=null===(r=null===(a=null==t?void 0:t.states)||void 0===a?void 0:a[p])||void 0===r?void 0:r.attributes)||void 0===s?void 0:s.friendly_name:void 0,h=(null===(l=e.name)||void 0===l?void 0:l.trim())||("string"==typeof u?u:"")||H(n,"new_zone","Room");return o.qy`<div class="uc-fp-zone-label" style="left:${d}%;top:${c}%;">${h}</div>`}_renderZone(e,t,i,n){const a=e.entity,{active:r,color:s,opacity:l,motion:d}=this._zoneFill(e,t,i),c=`fill:${s};fill-opacity:${l};${!0===e.show_outline?`stroke:${s};stroke-opacity:0.8;stroke-width:2px;`:"stroke:none;"}`,p=!a||L(e.tap_action)&&L(e.hold_action)&&L(e.double_tap_action)?null:this.createGestureHandlers(`${t.id}-${e.id}`,{tap_action:e.tap_action||{action:"nothing"},hold_action:e.hold_action||{action:"nothing"},double_tap_action:e.double_tap_action||{action:"nothing"},entity:a,module:t},i,n),u=`uc-fp-zone ${r?"on":""} ${p?"actionable":""} ${d?"motion":""}`;if("polygon"===e.shape){const t=j(e.points);return t.length<3?o.s6:p?o.JW`<polygon class=${u} style=${c} points=${P(t)}
            @pointerdown=${p.onPointerDown} @pointermove=${p.onPointerMove} @pointerup=${p.onPointerUp}
            @pointerleave=${p.onPointerLeave} @pointercancel=${p.onPointerCancel}></polygon>`:o.JW`<polygon class=${u} style=${c} points=${P(t)}></polygon>`}const h=this._zoneRect(e);return p?o.JW`<rect class=${u} style=${c} x=${h.x} y=${h.y} width=${h.width} height=${h.height}
          @pointerdown=${p.onPointerDown} @pointermove=${p.onPointerMove} @pointerup=${p.onPointerUp}
          @pointerleave=${p.onPointerLeave} @pointercancel=${p.onPointerCancel}></rect>`:o.JW`<rect class=${u} style=${c} x=${h.x} y=${h.y} width=${h.width} height=${h.height}></rect>`}_renderMarker(e,t,i,n,a,r=!1){var s,l,d,c,p,u,h;const v=e.entity||"",f=v?null===(s=null==i?void 0:i.states)||void 0===s?void 0:s[v]:void 0,_=y(v),g=x(f,e.active_state);if(e.only_when_active&&!g)return o.qy``;const b=!f||"unavailable"===f.state,$=Math.min(96,Math.max(8,null!==(d=null!==(l=e.size)&&void 0!==l?l:t.marker_size)&&void 0!==d?d:U)),k=f?this._markerIcon(e,v,i,g):"mdi:help-circle-outline";let F;F=b?"var(--state-unavailable-color, var(--disabled-text-color, #9e9e9e))":g?e.active_color||t.active_color||("light"===_?S(z(f)):"")||`var(--state-${_}-active-color, var(--state-active-color, var(--amber-color, #ffc107)))`:e.inactive_color||t.inactive_color||"var(--state-inactive-color, var(--secondary-text-color, #8a8a8a))";const M=null!==(p=null!==(c=e.show_name)&&void 0!==c?c:t.show_names)&&void 0!==p&&p,j=null!==(h=null!==(u=e.show_state)&&void 0!==u?u:t.show_states)&&void 0!==h&&h,P=this._markerName(e,v,i),I=f?(0,m.formatEntityState)(i,v):v?H(a,"entity_missing","Not found"):H(a,"unbound_marker","Choose an entity"),q=e.label_position||t.label_position||"below",O="icon"===(t.marker_style||"badge")?"style-icon":"style-badge",D=this.createGestureHandlers(`${t.id}-${e.id}`,{tap_action:e.tap_action||{action:"default"},hold_action:e.hold_action||{action:"more-info"},double_tap_action:e.double_tap_action||{action:"nothing"},entity:v||void 0,module:t},i,n),C=!!v&&D.isActionable,A=[P,f?(0,m.formatEntityState)(i,v):""].filter(Boolean).join(": ");return o.qy`
      <div
        class="uc-fp-marker ${O} label-${q} ${g?"on":""} ${b?"unavailable":""}"
        style=${r?`--uc-fp-size:${$}px;--uc-fp-color:${F};`:`left:${w(e.x)}%;top:${w(e.y)}%;--uc-fp-size:${$}px;--uc-fp-color:${F};`}
        data-fp-x=${r?w(e.x):o.s6}
        data-fp-y=${r?w(e.y):o.s6}
        title=${A}
        role=${C?"button":o.s6}
        tabindex=${C?"0":o.s6}
        aria-label=${A||o.s6}
        @pointerdown=${C?D.onPointerDown:o.s6}
        @pointermove=${C?D.onPointerMove:o.s6}
        @pointerup=${C?D.onPointerUp:o.s6}
        @pointerleave=${C?D.onPointerLeave:o.s6}
        @pointercancel=${C?D.onPointerCancel:o.s6}
        @keydown=${C?D.onKeyDown:o.s6}
      >
        <div class="uc-fp-badge">
          <ha-icon icon=${k}></ha-icon>
        </div>
        ${M||j?o.qy`<div class="uc-fp-label">
              ${M&&P?o.qy`<span class="uc-fp-label-name">${P}</span>`:o.s6}
              ${j?o.qy`<span class="uc-fp-label-state">${I}</span>`:o.s6}
            </div>`:o.s6}
      </div>
    `}getStyles(){return`\n      .uc-fp-wrapper { box-sizing: border-box; width: 100%; }\n      .uc-fp-zone.motion { animation: uc-fp-motion 1.6s ease-in-out infinite; }\n      @keyframes uc-fp-motion {\n        0%, 100% { fill-opacity: 0.18; }\n        50% { fill-opacity: 0.55; }\n      }\n      @media (prefers-reduced-motion: reduce) { .uc-fp-zone.motion { animation: none; fill-opacity: 0.4; } }\n      .uc-fp-floors {\n        position: absolute; top: 8px; right: 8px; z-index: 4;\n        display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; max-width: 70%;\n      }\n      .uc-fp-floors .uc-fp-view-chip.on {\n        background: var(--primary-color); color: var(--text-primary-color, #fff);\n      }\n      .uc-fp-person {\n        position: absolute; width: 34px; height: 34px; border-radius: 50%;\n        transform: translate(-50%, -50%);\n        display: flex; align-items: center; justify-content: center; overflow: hidden;\n        background: var(--uc-fp-person); color: #fff; font-size: 12px; font-weight: 700;\n        box-shadow: 0 0 0 3px var(--uc-fp-person), 0 4px 12px rgba(0,0,0,0.35);\n        border: 2px solid #fff; box-sizing: border-box; pointer-events: auto;\n        transition: left 0.8s ease, top 0.8s ease;\n      }\n      .uc-fp-person img { width: 100%; height: 100%; object-fit: cover; }\n      .uc-fp-stage.zoomed .uc-fp-person {\n        transform-origin: 0 0;\n        transform: scale(calc(1 / var(--uc-fp-zoom, 1))) translate(-50%, -50%);\n      }\n      .uc-fp-wall-surface { touch-action: none; cursor: crosshair; }\n      .uc-fp-wall-line { stroke: var(--primary-color); stroke-width: 1.1; vector-effect: non-scaling-stroke; stroke-width: 5px; stroke-linecap: round; }\n      .uc-fp-wall-line.door { stroke: var(--warning-color, #ffa600); stroke-dasharray: 4 4; stroke-width: 3px; }\n      .uc-fp-wall-line.draft { stroke-opacity: 0.6; }\n      .uc-fp-wall-line.measure { stroke: var(--success-color, #43a047); stroke-dasharray: 6 4; stroke-width: 3px; }\n      .uc-fp-measure { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 8px 0; font-size: 13px; }\n      .uc-fp-measure input { width: 90px; margin-left: 6px; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--divider-color); background: var(--uc-pane-bg, var(--card-background-color)); color: var(--primary-text-color); font: inherit; }\n      .uc-fp-undo-bar { display: flex; justify-content: flex-end; margin-bottom: 8px; }\n      .uc-fp-zoom { position: relative; width: 100%; height: 100%; transform-origin: 0 0; }\n      .uc-fp-stage:has(> .uc-fp-zoom > .uc-fp-img.fixed) > .uc-fp-zoom { position: absolute; inset: 0; }\n      .uc-fp-zoom.animate { transition: transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); }\n      .uc-fp-stage.can-zoom { touch-action: pan-y; }\n      .uc-fp-stage.can-zoom.zoomed { touch-action: none; cursor: grab; }\n      .uc-fp-stage.zoomed .uc-fp-marker {\n        transform-origin: 0 0;\n        transform: scale(calc(1 / var(--uc-fp-zoom, 1))) translate(-50%, -50%);\n      }\n      @media (prefers-reduced-motion: reduce) { .uc-fp-zoom.animate { transition: none; } }\n      .uc-fp-obj-picker { margin-top: 8px; }\n      .uc-fp-obj-group { font-size: 12px; font-weight: 600; opacity: 0.7; margin: 10px 0 6px; text-transform: uppercase; letter-spacing: 0.04em; }\n      .uc-fp-obj-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); gap: 6px; }\n      .uc-fp-obj-tile {\n        display: flex; flex-direction: column; align-items: center; gap: 4px;\n        padding: 10px 4px; border-radius: 10px; cursor: pointer; font: inherit; font-size: 12px;\n        color: var(--primary-text-color);\n        background: var(--secondary-background-color, rgba(127,127,127,0.08));\n        border: 1px solid var(--divider-color, rgba(127,127,127,0.2));\n        text-align: center; line-height: 1.2;\n      }\n      .uc-fp-obj-tile:hover { border-color: var(--primary-color); }\n      .uc-fp-obj-tile ha-icon { --mdc-icon-size: 24px; color: var(--primary-color); }\n\n      .uc-fp-stage {\n        position: relative;\n        width: 100%;\n        overflow: hidden;\n        border-radius: var(--uc-r-12, 12px);\n        background: var(--secondary-background-color, rgba(127, 127, 127, 0.08));\n        user-select: none;\n        -webkit-user-select: none;\n      }\n      .uc-fp-img {\n        display: block;\n        width: 100%;\n        height: auto;\n        pointer-events: none;\n        -webkit-user-drag: none;\n        transition: filter 0.45s ease;\n      }\n      .uc-fp-img.fixed { position: absolute; inset: 0; height: 100%; object-fit: contain; }\n      .uc-fp-img.fixed.fit-cover { object-fit: cover; }\n      .uc-fp-img.fixed.fit-fill { object-fit: fill; }\n\n      /* Doubled class beats the card's ".card-column svg { height: auto }", which\n         otherwise squares the SVG to its 100x100 viewBox on non-square plans. */\n      svg.uc-fp-zones.uc-fp-zones {\n        position: absolute;\n        inset: 0;\n        width: 100%;\n        height: 100%;\n        max-width: none;\n        max-height: none;\n        pointer-events: none;\n        overflow: visible;\n      }\n      .uc-fp-zone {\n        transition: fill-opacity 0.45s ease, fill 0.45s ease;\n        vector-effect: non-scaling-stroke;\n      }\n      .uc-fp-zone.actionable { pointer-events: visiblePainted; cursor: pointer; }\n\n      .uc-fp-glow {\n        position: absolute;\n        aspect-ratio: 1 / 1;\n        transform: translate(-50%, -50%);\n        border-radius: 50%;\n        pointer-events: none;\n        transition: background 0.45s ease, opacity 0.45s ease;\n      }\n\n      .uc-fp-marker {\n        position: absolute;\n        width: max(44px, calc(var(--uc-fp-size, 24px) + 16px));\n        height: max(44px, calc(var(--uc-fp-size, 24px) + 16px));\n        transform: translate(-50%, -50%);\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        box-sizing: border-box;\n        -webkit-tap-highlight-color: transparent;\n        outline: none;\n      }\n      .uc-fp-marker[role='button'] { cursor: pointer; }\n      .uc-fp-marker:focus-visible .uc-fp-badge {\n        outline: 2px solid var(--primary-color);\n        outline-offset: 2px;\n      }\n      .uc-fp-badge {\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        color: var(--uc-fp-color);\n        transition: color 0.3s ease, border-color 0.3s ease, transform 0.15s ease, box-shadow 0.3s ease;\n      }\n      .uc-fp-badge ha-icon { --mdc-icon-size: var(--uc-fp-size, 24px); display: flex; }\n      .uc-fp-marker.style-badge .uc-fp-badge {\n        width: calc(var(--uc-fp-size, 24px) + 12px);\n        height: calc(var(--uc-fp-size, 24px) + 12px);\n        border-radius: 50%;\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 86%, transparent);\n        border: 1.5px solid color-mix(in srgb, var(--divider-color, rgba(0, 0, 0, 0.12)) 100%, transparent);\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n      }\n      .uc-fp-marker.style-badge.on .uc-fp-badge {\n        border-color: var(--uc-fp-color);\n        box-shadow: 0 0 0 2px color-mix(in srgb, var(--uc-fp-color) 25%, transparent), 0 1px 4px rgba(0, 0, 0, 0.25);\n      }\n      .uc-fp-marker.style-icon .uc-fp-badge {\n        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.55));\n      }\n      .uc-fp-marker.unavailable .uc-fp-badge { opacity: 0.7; }\n      .uc-fp-marker[role='button']:active .uc-fp-badge { transform: scale(0.92); }\n\n      .uc-fp-label {\n        position: absolute;\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        gap: 1px;\n        padding: 2px 7px;\n        border-radius: 8px;\n        /* The theme's pane (::before) over a solid backing: glass panes are see-through, and the plan\n           under a label can be dark in a light theme, so the label keeps a backing its text can be read on. */\n        background: var(--uc-ink-backing, var(--primary-background-color, #fff));\n        color: var(--primary-text-color);\n        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n        font-size: 11px;\n        line-height: 1.25;\n        white-space: nowrap;\n        max-width: 160px;\n        pointer-events: none;\n        z-index: 1;\n      }\n      .uc-fp-label::before {\n        content: '';\n        position: absolute;\n        inset: 0;\n        z-index: -1;\n        border-radius: inherit;\n        background: var(--uc-pane-bg, var(--card-background-color, #fff));\n      }\n      .uc-fp-label span { overflow: hidden; text-overflow: ellipsis; max-width: 100%; }\n      .uc-fp-label-name { font-weight: 600; }\n      .uc-fp-label-state { color: var(--secondary-text-color); }\n      .uc-fp-marker.label-below .uc-fp-label { top: calc(100% - 6px); left: 50%; transform: translateX(-50%); }\n      .uc-fp-marker.label-above .uc-fp-label { bottom: calc(100% - 6px); left: 50%; transform: translateX(-50%); }\n      .uc-fp-marker.label-left .uc-fp-label { right: calc(100% - 6px); top: 50%; transform: translateY(-50%); align-items: flex-end; }\n      .uc-fp-marker.label-right .uc-fp-label { left: calc(100% - 6px); top: 50%; transform: translateY(-50%); align-items: flex-start; }\n\n      .uc-fp-hint-chip {\n        position: absolute;\n        left: 50%;\n        bottom: 10px;\n        transform: translateX(-50%);\n        display: flex;\n        align-items: center;\n        gap: 6px;\n        padding: 6px 12px;\n        border-radius: 999px;\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 90%, transparent);\n        color: var(--primary-text-color);\n        font-size: 12px;\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n        pointer-events: none;\n        white-space: nowrap;\n      }\n      .uc-fp-hint-chip ha-icon { --mdc-icon-size: 16px; color: var(--uc-primary-ink, var(--primary-color)); }\n\n      /* 3D view */\n      /* The house floats on the card itself: no inner panel. */\n      .uc-fp-stage.is-3d { background: transparent; }\n      .uc-fp-stage.is-3d .uc-fp-marker { transition: opacity 0.18s ease, visibility 0.18s; }\n      .uc-fp-stage.is-3d .uc-fp-marker[data-fp-behind] { opacity: 0; visibility: hidden; pointer-events: none; }\n      .uc-fp-stage.is-3d uc-floorplan-3d { position: absolute; inset: 0; display: block; }\n      .uc-fp-views {\n        position: absolute;\n        left: 8px;\n        right: 8px;\n        bottom: 8px;\n        display: flex;\n        gap: 6px;\n        overflow-x: auto;\n        scrollbar-width: none;\n        z-index: 2;\n      }\n      .uc-fp-view-chip {\n        flex: 0 0 auto;\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        min-height: 32px;\n        min-width: 32px;\n        padding: 0 12px;\n        border: none;\n        border-radius: 999px;\n        font: inherit;\n        font-size: 12px;\n        font-weight: 600;\n        color: var(--primary-text-color);\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 88%, transparent);\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n        cursor: pointer;\n        backdrop-filter: blur(8px);\n        -webkit-backdrop-filter: blur(8px);\n      }\n      .uc-fp-view-chip:has(ha-icon) { padding: 0; }\n      .uc-fp-view-chip ha-icon { --mdc-icon-size: 18px; }\n      .uc-fp-view-chip:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }\n      .uc-fp-3d-presets { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }\n      .uc-fp-3d-preset { display: flex; gap: 8px; align-items: center; }\n      .uc-fp-3d-preset input {\n        flex: 1;\n        min-width: 0;\n        padding: 8px 10px;\n        border-radius: 8px;\n        border: 1px solid var(--divider-color);\n        background: var(--uc-pane-bg, var(--card-background-color));\n        color: var(--primary-text-color);\n        font: inherit;\n      }\n      .uc-fp-3d-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }\n      .uc-fp-3d-btn {\n        display: inline-flex;\n        align-items: center;\n        gap: 6px;\n        padding: 8px 12px;\n        border-radius: 8px;\n        border: 1px solid var(--divider-color);\n        background: transparent;\n        color: var(--primary-text-color);\n        font: inherit;\n        font-size: 13px;\n        cursor: pointer;\n      }\n      .uc-fp-3d-btn ha-icon { --mdc-icon-size: 18px; }\n      .uc-fp-pro-note {\n        display: flex;\n        gap: 8px;\n        align-items: flex-start;\n        padding: 10px 12px;\n        margin-bottom: 16px;\n        border-radius: 8px;\n        background: color-mix(in srgb, var(--primary-color) 10%, transparent);\n        font-size: 13px;\n        line-height: 1.4;\n      }\n      .uc-fp-pro-note ha-icon { --mdc-icon-size: 18px; color: var(--uc-primary-ink, var(--primary-color)); flex: 0 0 auto; }\n\n      .uc-fp-empty {\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        justify-content: center;\n        text-align: center;\n        gap: 8px;\n        min-height: 180px;\n        padding: 24px 16px;\n        box-sizing: border-box;\n        border: 2px dashed var(--divider-color, rgba(127, 127, 127, 0.35));\n        border-radius: var(--uc-r-12, 12px);\n        color: var(--secondary-text-color);\n      }\n      .uc-fp-empty ha-icon { --mdc-icon-size: 44px; color: var(--uc-primary-ink, var(--primary-color)); }\n      .uc-fp-empty-title { font-size: 16px; font-weight: 600; color: var(--primary-text-color); }\n      .uc-fp-empty-sub { font-size: 13px; line-height: 1.45; max-width: 360px; }\n\n      /* ── Editor ── */\n      .uc-fp-section-desc,\n      .uc-fp-placement-hint {\n        font-size: 12px;\n        line-height: 1.5;\n        color: var(--secondary-text-color);\n        margin-bottom: 12px;\n      }\n      .uc-fp-placement { margin-bottom: 14px; }\n      .uc-fp-placement-hint { margin-bottom: 6px; }\n      .uc-fp-placement-msg { font-size: 12px; margin-top: 6px; color: var(--warning-color, #ff9800); }\n      .uc-fp-place { touch-action: none; cursor: crosshair; border: 1px solid var(--divider-color); }\n      .uc-fp-place .uc-fp-zones { pointer-events: none; }\n      .uc-fp-place.mode-zones .uc-fp-place-zone { pointer-events: visiblePainted; cursor: move; }\n      .uc-fp-place-zone {\n        fill: var(--primary-color, #03a9f4);\n        fill-opacity: 0.18;\n        stroke: var(--primary-color, #03a9f4);\n        stroke-width: 2px;\n        vector-effect: non-scaling-stroke;\n      }\n      .uc-fp-place.mode-markers .uc-fp-place-zone { fill-opacity: 0.08; stroke-opacity: 0.4; }\n      .uc-fp-place-zone.selected { fill-opacity: 0.32; stroke-dasharray: 4 3; }\n      .uc-fp-draft {\n        fill: var(--primary-color, #03a9f4);\n        fill-opacity: 0.2;\n        stroke: var(--primary-color, #03a9f4);\n        stroke-width: 2px;\n        stroke-dasharray: 4 3;\n        vector-effect: non-scaling-stroke;\n      }\n      .uc-fp-place-marker {\n        position: absolute;\n        width: 30px;\n        height: 30px;\n        transform: translate(-50%, -50%);\n        border-radius: 50%;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        background: var(--uc-pane-bg, var(--card-background-color, #fff));\n        color: var(--primary-text-color);\n        border: 2px solid var(--divider-color, rgba(0, 0, 0, 0.2));\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);\n        cursor: grab;\n        box-sizing: border-box;\n      }\n      .uc-fp-place-marker ha-icon { --mdc-icon-size: 16px; pointer-events: none; }\n      .uc-fp-place-marker.selected {\n        border-color: var(--primary-color, #03a9f4);\n        background: var(--primary-color, #03a9f4);\n        color: var(--text-primary-color, #fff);\n        z-index: 2;\n      }\n      .uc-fp-place.mode-zones .uc-fp-place-marker { opacity: 0.45; pointer-events: none; }\n      .uc-fp-place-handle {\n        position: absolute;\n        width: 16px;\n        height: 16px;\n        transform: translate(-50%, -50%);\n        border-radius: 50%;\n        background: var(--primary-color, #03a9f4);\n        border: 2px solid var(--card-background-color, #fff);\n        cursor: nwse-resize;\n        box-sizing: border-box;\n        z-index: 3;\n      }\n      .uc-fp-place-handle.corner-tr,\n      .uc-fp-place-handle.corner-bl { cursor: nesw-resize; }\n      .uc-fp-place-handle.vertex {\n        width: 14px;\n        height: 14px;\n        background: var(--uc-pane-bg, var(--card-background-color, #fff));\n        border: 2px solid var(--primary-color, #03a9f4);\n        cursor: move;\n        touch-action: none;\n      }\n      .uc-fp-place-handle.mid {\n        width: 11px;\n        height: 11px;\n        border-radius: 3px;\n        opacity: 0.6;\n        cursor: copy;\n        z-index: 2;\n      }\n      .uc-fp-place-handle.mid::after {\n        content: '+';\n        position: absolute;\n        inset: 0;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        font: 700 10px/1 system-ui, sans-serif;\n        color: var(--text-primary-color, #fff);\n      }\n      .uc-fp-place-handle.mid:hover { opacity: 1; }\n\n      .uc-fp-edit { position: absolute; inset: 0; pointer-events: none; z-index: 4; }\n      .uc-fp-edit.editing { pointer-events: auto; touch-action: none; cursor: crosshair; }\n      .uc-fp-edit.editing .uc-fp-place-zone { pointer-events: visiblePainted; cursor: move; }\n      .uc-fp-edit:not(.editing) .uc-fp-place-zone {\n        fill-opacity: 0;\n        stroke-opacity: 0.6;\n        stroke-dasharray: 4 3;\n      }\n      .uc-fp-zone-label {\n        position: absolute;\n        transform: translate(4px, 4px);\n        max-width: 40%;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        padding: 1px 6px;\n        border-radius: 6px;\n        font-size: 11px;\n        line-height: 16px;\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 85%, transparent);\n        color: var(--primary-text-color);\n        pointer-events: none;\n      }\n      .uc-fp-edit-bar {\n        position: absolute;\n        top: 8px;\n        left: 8px;\n        z-index: 5;\n        display: flex;\n        gap: 2px;\n        padding: 3px;\n        border-radius: 999px;\n        background: color-mix(in srgb, var(--uc-pane-bg, var(--card-background-color, #fff)) 92%, transparent);\n        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);\n      }\n      .uc-fp-edit-bar button {\n        display: flex;\n        align-items: center;\n        gap: 4px;\n        padding: 4px 8px;\n        border: 0;\n        border-radius: 999px;\n        background: transparent;\n        color: var(--primary-text-color);\n        font: inherit;\n        font-size: 12px;\n        cursor: pointer;\n      }\n      .uc-fp-edit-bar button.on { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }\n      .uc-fp-edit-bar ha-icon { --mdc-icon-size: 16px; }\n      .uc-fp-hint-chip.edit {\n        z-index: 5;\n        bottom: 6px;\n        padding: 3px 10px;\n        font-size: 11px;\n        white-space: normal;\n        max-width: calc(100% - 24px);\n        text-align: center;\n        opacity: 0.9;\n      }\n      .uc-fp-edit.dragging ~ .uc-fp-hint-chip.edit { display: none; }\n\n      .uc-fp-note {\n        display: flex;\n        gap: 8px;\n        align-items: flex-start;\n        padding: 10px 12px;\n        margin-bottom: 12px;\n        border-radius: 8px;\n        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);\n        font-size: 12px;\n        line-height: 1.5;\n        color: var(--secondary-text-color);\n      }\n      .uc-fp-note ha-icon { --mdc-icon-size: 18px; color: var(--uc-primary-ink, var(--primary-color)); flex-shrink: 0; }\n      .uc-fp-empty-rows {\n        font-size: 13px;\n        color: var(--secondary-text-color);\n        padding: 8px 0 12px;\n      }\n\n      .uc-fp-row {\n        border: 1px solid var(--divider-color);\n        border-radius: 10px;\n        margin-bottom: 8px;\n        background: var(--uc-pane-bg, var(--card-background-color));\n        overflow: hidden;\n      }\n      .uc-fp-row.selected { border-color: var(--primary-color); }\n      .uc-fp-row-head { display: flex; align-items: center; gap: 4px; padding-right: 4px; }\n      .uc-fp-row-main {\n        flex: 1;\n        min-width: 0;\n        min-height: 48px;\n        display: flex;\n        align-items: center;\n        gap: 10px;\n        padding: 8px 10px;\n        background: none;\n        border: none;\n        color: var(--primary-text-color);\n        font: inherit;\n        text-align: left;\n        cursor: pointer;\n      }\n      .uc-fp-row-main ha-icon { --mdc-icon-size: 20px; color: var(--uc-primary-ink, var(--primary-color)); flex-shrink: 0; }\n      .uc-fp-row-title { font-weight: 600; font-size: 14px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n      .uc-fp-row-sub { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; margin-left: auto; }\n      .uc-fp-chevron { color: var(--secondary-text-color) !important; }\n      .uc-fp-icon-btn {\n        width: 44px;\n        height: 44px;\n        flex-shrink: 0;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        border: none;\n        border-radius: 8px;\n        background: none;\n        color: var(--secondary-text-color);\n        cursor: pointer;\n      }\n      .uc-fp-icon-btn:hover { background: rgba(127, 127, 127, 0.12); }\n      .uc-fp-icon-btn.on { color: var(--uc-primary-ink, var(--primary-color)); background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12); }\n      .uc-fp-row-body { padding: 4px 12px 12px; border-top: 1px solid var(--divider-color); }\n      .uc-fp-add-row { display: flex; gap: 8px; flex-wrap: wrap; }\n      .uc-fp-add-btn {\n        display: inline-flex;\n        align-items: center;\n        justify-content: center;\n        gap: 6px;\n        min-height: 44px;\n        padding: 8px 16px;\n        border-radius: 10px;\n        border: 1px dashed var(--primary-color);\n        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.06);\n        color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color));\n        font: inherit;\n        font-weight: 600;\n        cursor: pointer;\n        flex: 1;\n      }\n      .uc-fp-add-btn ha-icon { --mdc-icon-size: 18px; }\n      .uc-fp-link-btn {\n        display: inline-flex;\n        align-items: center;\n        gap: 6px;\n        min-height: 44px;\n        padding: 6px 4px;\n        margin-bottom: 8px;\n        border: none;\n        background: none;\n        color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color));\n        font: inherit;\n        font-size: 13px;\n        font-weight: 600;\n        cursor: pointer;\n      }\n      .uc-fp-link-btn ha-icon { --mdc-icon-size: 18px; }\n      .uc-fp-inline-actions { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n      ${n.m.getSliderStyles()}\n    `}}G.HISTORY_KEYS=["markers","zones","objects_3d","walls","people","floors","house_width"]},3488(e,t,i){i.d(t,{SB:()=>l,b5:()=>s,gf:()=>r});var o=i(2618),n=i(378),a=i(935);function r(e){var t,i,o,a;if(!e)return!1;try{const r=n.xd.checkIntegrationAuth(e);if("pro"===(null===(t=null==r?void 0:r.subscription)||void 0===t?void 0:t.tier)&&"active"===(null===(i=null==r?void 0:r.subscription)||void 0===i?void 0:i.status))return!0;if(n.xd.isAuthenticated()){const e=n.xd.getCurrentUser();if("pro"===(null===(o=null==e?void 0:e.subscription)||void 0===o?void 0:o.tier)&&"active"===(null===(a=null==e?void 0:e.subscription)||void 0===a?void 0:a.status))return!0}}catch(e){return!1}return!1}function s(e,t,i){const n=function(e,t){const i=e||function(){var e;try{return null===(e=document.querySelector("home-assistant"))||void 0===e?void 0:e.hass}catch(e){return}}();if(!(null==i?void 0:i.states))return null;const o=i.states["sensor.ultra_card_pro_cloud_authentication_status"];if(!o)return(0,a.kg)("editor.pro.status_not_installed",t,"Already have Pro? Install Ultra Card Connect and sign in to unlock it here.");const n=o.attributes||{};return"unavailable"===o.state||"unknown"===o.state?(0,a.kg)("editor.pro.status_unreachable",t,"Ultra Card Connect can't reach ultracard.io right now. If you have Pro, it unlocks again when the connection is back."):"connected"===o.state&&n.authenticated?"pro"===n.subscription_tier&&n.subscription_status&&"active"!==n.subscription_status?(0,a.kg)("editor.pro.status_inactive",t,"Your Pro subscription is {status}. Renew it on ultracard.io to unlock this.").replace("{status}",String(n.subscription_status)):null:n.needs_reauth?(0,a.kg)("editor.pro.status_reauth",t,"Ultra Card Connect needs you to sign in again (Settings → Devices & services → Ultra Card Connect)."):(0,a.kg)("editor.pro.status_signed_out",t,"Already have Pro? Sign in to Ultra Card Connect from the Ultra Card Hub in the sidebar.")}(i,e);return o.qy`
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
      ${n?o.qy`<div
            role="status"
            style="font-size: 13px; color: var(--primary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5; padding: 8px 12px; border-radius: 8px; background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);"
          >
            ${n}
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
  `}function l(e,t){return o.qy`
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