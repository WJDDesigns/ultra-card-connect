export const __webpack_esm_ids__=[5517];export const __webpack_esm_modules__={421(e,t,o){var i=o(2618),r=o(4791),a=function(e,t,o,i){var r,a=arguments.length,n=a<3?t:null===i?i=Object.getOwnPropertyDescriptor(t,o):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,o,i);else for(var l=e.length-1;l>=0;l--)(r=e[l])&&(n=(a<3?r(n):a>3?r(t,o,n):r(t,o))||n);return a>3&&n&&Object.defineProperty(t,o,n),n};let n=class extends i.WF{constructor(){super(...arguments),this.label="",this.description="",this.value="",this.disabled=!1}_onChange(e){var t,o;const i=null!==(o=null===(t=e.detail)||void 0===t?void 0:t.value)&&void 0!==o?o:"";this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:i},bubbles:!0,composed:!0}))}render(){return i.qy`
      ${this.label?i.qy`<span class="uc-if-label">${this.label}</span>`:i.s6}
      ${this.description?i.qy`<span class="uc-if-desc">${this.description}</span>`:i.s6}
      <ha-icon-picker
        .hass=${this.hass}
        .value=${this.value||""}
        ?disabled=${this.disabled}
        @value-changed=${this._onChange}
      ></ha-icon-picker>
    `}};n.styles=i.AH`
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
    }
    .uc-if-label {
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-text-color);
      margin-bottom: 4px;
      display: block;
    }
    .uc-if-desc {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin-bottom: 12px;
      opacity: 0.85;
      line-height: 1.4;
      display: block;
    }
    ha-icon-picker {
      display: block;
      width: 100%;
      --mdc-theme-primary: var(--primary-color);
    }
  `,a([(0,r.MZ)({attribute:!1})],n.prototype,"hass",void 0),a([(0,r.MZ)({type:String})],n.prototype,"label",void 0),a([(0,r.MZ)({type:String})],n.prototype,"description",void 0),a([(0,r.MZ)({type:String})],n.prototype,"value",void 0),a([(0,r.MZ)({type:Boolean})],n.prototype,"disabled",void 0),n=a([(0,r.EM)("ultra-icon-field")],n)},9645(e,t,o){o.d(t,{UltraTabsModule:()=>x});var i=o(2618),r=/*#__PURE__*/o(7804);function a(e,t,o){if(e>=1)return 1;const i=t*Math.sqrt(1-o*o),r=1-Math.exp(-o*t*e)*(Math.cos(i*e)+o*t/i*Math.sin(i*e));return r+(1-r)*e**6}const n=["background-color","background-image","border-top","border-right","border-bottom","border-left","border-radius","box-shadow","backdrop-filter","-webkit-backdrop-filter"],l=e=>({left:e.offsetLeft,top:e.offsetTop,width:e.offsetWidth,height:e.offsetHeight});class d extends r.WL{constructor(e){if(super(e),this._run=null,e.type!==r.OA.ELEMENT)throw new Error("tabGlide goes on the tab strip element")}render(e){return i.c0}update(e,[t]){const o=void 0!==this._active&&this._active!==t.activeKey&&this._owner===t.ownerKey;if(this._active=t.activeKey,this._owner=t.ownerKey,o){const o=e.element,i=this._currentBox(o);i&&queueMicrotask(()=>this._glide(o,i,t))}return i.c0}_currentBox(e){var t,o;const i=null!==(o=null===(t=this._run)||void 0===t?void 0:t.glider)&&void 0!==o?o:e.querySelector(".ultra-tab-btn.active");return i&&i.offsetWidth?l(i):null}_glide(e,t,o){this._stop(e);const i=e.querySelector(".ultra-tab-btn.active"),r=function(e){const t=/^\s*([\d.]+)\s*(ms|s)?\s*$/.exec(e||"0.2s");if(!t)return 480;const o=Number(t[1])*("ms"===t[2]?1:1e3);return o>0?Math.min(1200,Math.max(160,2.4*o)):0}(o.duration),d="undefined"!=typeof matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(!i||!i.offsetWidth||!r||d||"function"!=typeof e.animate)return;e.setAttribute("data-uc-glide","measure");const s=getComputedStyle(i),c=document.createElement("div");c.className="uc-tab-glider",c.setAttribute("aria-hidden","true");for(const e of n)c.style.setProperty(e,s.getPropertyValue(e));const u=!/^(transparent|rgba\(0, 0, 0, 0\))$/.test(s.backgroundColor)||"none"!==s.backgroundImage,b=!!o.lens&&u,p=s.boxShadow&&"none"!==s.boxShadow?`, ${s.boxShadow}`:"",g=l(i);e.toggleAttribute("data-uc-glide-free",e.scrollWidth<=e.clientWidth&&e.scrollHeight<=e.clientHeight),e.setAttribute("data-uc-glide","run"),e.append(c);const v=function(e,t,o=0){const i=(e,t,o,i,r)=>{const n=a(r,11,.78),l=a(r,7.5,.86),d=t+i>=e+o;return[e+(t-e)*(d?l:n),o+(i-o)*(d?n:l)]};return Array.from({length:31},(r,a)=>{const n=a/30,l=o*Math.sin(Math.PI*Math.min(1,1.15*n))**2,[d,s]=i(e.left,t.left,e.left+e.width,t.left+t.width,n),[c,u]=i(e.top,t.top,e.top+e.height,t.top+t.height,n);return{left:d-l,top:c-l,width:Math.max(0,s-d)+2*l,height:Math.max(0,u-c)+2*l}})}(t,g,b?3:0).map((e,t,o)=>{const i={left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`};if(b){const e=Math.sin(Math.PI*t/(o.length-1));i.opacity=1-.3*e,i.filter=`brightness(${1+.14*e}) saturate(${1+.25*e})`,i.boxShadow=`0 4px 14px rgba(0, 0, 0, ${(.2*e).toFixed(3)}), inset 0 1px 1px rgba(255, 255, 255, ${(.75*e).toFixed(3)}), inset 0 -1px 1px rgba(255, 255, 255, ${(.35*e).toFixed(3)})${p}`}return i}),h=c.animate(v,{duration:r,fill:"both"});this._run={glider:c,animation:h},h.onfinish=()=>this._stop(e)}_stop(e){if(!this._run)return;this._run.animation.onfinish=null,this._run.animation.cancel(),this._run.glider.remove(),this._run=null,e.setAttribute("data-uc-glide","land"),e.removeAttribute("data-uc-glide-free");const t=e.querySelector(".ultra-tab-btn.active");t&&getComputedStyle(t).backgroundColor,e.removeAttribute("data-uc-glide")}}const s=(0,r.u$)(d);var c=o(3307),u=o(8414),b=o(230),p=o(378),g=o(2034),v=o(935),h=o(5064),m=o(4830),_=o(6831);o(421);class x extends c.m{constructor(){super(...arguments),this.metadata={type:"tabs",title:"Tabs",description:"Tabbed container for organizing modules into switchable sections",author:"WJD Designs",version:"1.0.0",icon:"mdi:tab",category:"layout",tags:["layout","tabs","organization","container","sections"]},this.activeTabStates=new Map,this._draggedSection=null}createDefault(e,t){const o=e||this.generateId("tabs"),i=this.generateId("section");return{id:o,type:"tabs",sections:[{id:i,title:"Section 1",modules:[]},{id:this.generateId("section"),title:"Section 2",modules:[]}],orientation:"horizontal",style:"theme",alignment:"left",switch_on_hover:!1,default_tab:i,wrap_tabs:!1,mobile_icons_only:!1,mobile_breakpoint:600,font_size:"14px",font_weight:"500",text_transform:"none",tab_gap:4,tab_padding:"10px 16px",active_tab_color:"var(--primary-text-color)",active_tab_background:"var(--primary-color)",inactive_tab_color:"var(--secondary-text-color)",inactive_tab_background:"var(--secondary-background-color)",hover_tab_color:"var(--primary-text-color)",hover_tab_background:"rgba(var(--rgb-primary-color), 0.1)",tab_border_radius:"8px",tab_border_width:0,content_background:"transparent",content_padding:"16px",content_border_radius:"0",transition_duration:"0.2s",tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}renderGeneralTab(e,t,o,r){var a,n;const l=e,d=(null===(a=null==t?void 0:t.locale)||void 0===a?void 0:a.language)||"en";return i.qy`
      ${this.injectUcFormStyles()}
      <style>
        .section-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          border: 1px solid var(--divider-color);
          border-radius: var(--uc-r-8, 8px);
          background: var(--uc-pane-bg, var(--card-background-color));
          margin-bottom: 8px;
          transition: all 0.2s ease;
          overflow: visible;
          position: relative;
        }
        .section-item:hover {
          border-color: var(--primary-color);
        }
        .section-item.dragging {
          opacity: 0.5;
          border-style: dashed;
        }
        .section-item.drop-target {
          border-color: var(--primary-color);
          background: rgba(var(--rgb-primary-color), 0.1);
        }
        .drag-handle {
          flex-shrink: 0;
          cursor: grab;
          color: var(--secondary-text-color);
          padding: 4px;
        }
        .drag-handle:active {
          cursor: grabbing;
        }
        .section-title-input {
          /* Keep the title editable even when a long custom icon id is selected */
          flex: 1 1 0%;
          min-width: 4.5rem;
          width: 0;
          border: none;
          background: transparent;
          font-size: 14px;
          color: var(--primary-text-color);
          padding: 4px 8px;
        }
        .section-title-input:focus {
          outline: none;
          background: var(--secondary-background-color);
          border-radius: var(--uc-r-4, 4px);
        }
        .section-actions {
          display: flex;
          flex-shrink: 0;
          gap: 4px;
        }
        .section-action-btn {
          flex-shrink: 0;
          background: none;
          border: none;
          padding: 4px;
          cursor: pointer;
          color: var(--secondary-text-color);
          border-radius: var(--uc-r-4, 4px);
          transition: all 0.2s;
        }
        .section-action-btn:hover {
          background: var(--secondary-background-color);
          color: var(--primary-text-color);
        }
        .section-action-btn.delete:hover {
          color: var(--error-color);
        }
        /* Cap the icon picker so long custom icon ids cannot push the title out */
        .section-icon-picker {
          flex: 0 0 48px;
          width: 48px;
          max-width: 48px;
          min-width: 48px;
          overflow: hidden;
        }
        .section-icon-picker ha-icon-picker {
          --mdc-icon-size: 20px;
          --text-field-padding: 0 8px;
          --ha-icon-picker-width: 48px;
          width: 48px;
          max-width: 48px;
          display: block;
        }
        /* Target the vaadin combo box overlay for wider dropdown */
        .section-icon-picker vaadin-combo-box-overlay {
          width: 320px !important;
          min-width: 320px !important;
        }
        .sections-list {
          overflow: visible;
        }
        .section-item {
          overflow: visible !important;
        }
        /* Ensure parent containers don't clip the dropdown */
        .sections-manager-container {
          overflow: visible !important;
        }
        .module-general-settings {
          overflow: visible !important;
        }
        .add-section-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 12px;
          border: 1px dashed var(--primary-color);
          border-radius: var(--uc-r-8, 8px);
          background: none;
          color: var(--uc-primary-ink, var(--primary-color));
          cursor: pointer;
          font-size: 14px;
          transition: all 0.2s;
        }
        .add-section-btn:hover {
          background: rgba(var(--rgb-primary-color), 0.1);
        }
        .orientation-btn,
        .style-btn {
          flex: 1;
          padding: 12px;
          border: 1px solid var(--divider-color);
          border-radius: var(--uc-r-4, 4px);
          background: var(--uc-pane-bg, var(--card-background-color));
          color: var(--primary-text-color);
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        .orientation-btn.active,
        .style-btn.active {
          background: var(--primary-color);
          color: var(--text-primary-color, #fff);
          border-color: var(--primary-color);
        }
      </style>

      <div class="module-general-settings" style="overflow: visible;">
        <!-- Inject global style for icon picker dropdown width -->
        ${this._injectIconPickerStyles()}

        <!-- Orientation Section -->
        ${this.renderSettingsSection((0,v.kg)("editor.tabs_module.orientation.title",d,"Tab Orientation"),(0,v.kg)("editor.tabs_module.orientation.desc",d,"Choose how the tabs are arranged."),[])}
        <div style="margin-bottom: 32px;">
          ${this.renderSegmentedField("","",l.orientation||"horizontal",[{value:"horizontal",label:(0,v.kg)("editor.tabs_module.orientation.horizontal",d,"Horizontal"),icon:"mdi:view-column"},{value:"vertical",label:(0,v.kg)("editor.tabs_module.orientation.vertical",d,"Vertical"),icon:"mdi:view-sequential"}],e=>r({orientation:e}))}
        </div>

        <!-- Style Section -->
        ${this.renderSettingsSection((0,v.kg)("editor.tabs_module.style.title",d,"Tab Style"),(0,v.kg)("editor.tabs_module.style.desc",d,"Choose the visual style for the tabs."),[{title:(0,v.kg)("editor.tabs_module.style.type",d,"Style"),description:"",hass:t,data:{style:l.style||"theme"},schema:[this.selectField("style",this.withThemeInheritOption(d,o,"tabs","style","switch_1",[{value:"default",label:"Default"},{value:"simple",label:"Simple"},{value:"simple_2",label:"Simple 2"},{value:"simple_3",label:"Simple 3"},{value:"switch_1",label:"Switch 1"},{value:"switch_2",label:"Switch 2"},{value:"switch_3",label:"Switch 3"},{value:"modern",label:"Modern"},{value:"trendy",label:"Trendy"}]))],onChange:e=>{e.detail.value.style!==(l.style||"theme")&&(r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50))}}])}

        <!-- Alignment Section -->
        ${this.renderSettingsSection((0,v.kg)("editor.tabs_module.alignment.title",d,"Tab Alignment"),(0,v.kg)("editor.tabs_module.alignment.desc",d,"Choose how tabs are aligned within their container."),[{title:(0,v.kg)("editor.tabs_module.alignment.alignment",d,"Alignment"),description:"",hass:t,data:{alignment:l.alignment||"left"},schema:[this.selectField("alignment",[{value:"left",label:(0,v.kg)("editor.common.left",d,"Left")},{value:"center",label:(0,v.kg)("editor.common.center",d,"Center")},{value:"right",label:(0,v.kg)("editor.common.right",d,"Right")},{value:"stretch",label:(0,v.kg)("editor.common.stretch",d,"Stretch")}])],onChange:e=>{e.detail.value.alignment!==l.alignment&&(r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50))}}])}

        <!-- Position Section -->
        ${this.renderSettingsSection((0,v.kg)("editor.tabs_module.position.title",d,"Tab Position"),(0,v.kg)("editor.tabs_module.position.desc",d,"Choose where the tabs appear relative to the content."),[{title:(0,v.kg)("editor.tabs_module.position.position",d,"Position"),description:"",hass:t,data:{tab_position:l.tab_position||("vertical"===l.orientation?"left":"top")},schema:[this.selectField("tab_position","vertical"===l.orientation?[{value:"left",label:(0,v.kg)("editor.common.left",d,"Left")},{value:"right",label:(0,v.kg)("editor.common.right",d,"Right")}]:[{value:"top",label:(0,v.kg)("editor.common.top",d,"Top")},{value:"bottom",label:(0,v.kg)("editor.common.bottom",d,"Bottom")}])],onChange:e=>{e.detail.value.tab_position!==l.tab_position&&(r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50))}}])}

        <!-- Colors Section -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 16px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 8px; letter-spacing: 0.5px;"
          >
            ${(0,v.kg)("editor.tabs_module.colors.title",d,"Colors")}
          </div>
          <div
            style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px; opacity: 0.8; line-height: 1.4;"
          >
            ${(0,v.kg)("editor.tabs_module.colors.desc",d,"Customize the colors for your tabs.")}
          </div>

          <style>
            .color-section-title {
              font-size: 15px;
              font-weight: 700;
              color: var(--primary-text-color);
              margin-bottom: 10px;
              text-transform: uppercase;
              letter-spacing: 0.3px;
            }
            .color-grid {
              display: flex;
              gap: 16px;
            }
            .color-picker-wrapper {
              flex: 1;
              min-width: 0;
              overflow: hidden;
            }
            .color-picker-wrapper ultra-color-picker {
              --ha-select-min-width: 100%;
              width: 100%;
              display: block;
            }
            .color-picker-wrapper ultra-color-picker ha-select {
              width: 100% !important;
              max-width: 100% !important;
            }
            .color-picker-wrapper .mdc-select__selected-text {
              max-width: calc(100% - 40px) !important;
              overflow: hidden !important;
              text-overflow: ellipsis !important;
              white-space: nowrap !important;
            }
            .color-picker-wrapper .mdc-text-field--with-leading-icon {
              padding-inline-start: var(--text-field-suffix-padding-left, 0px);
              padding-inline-end: var(--text-field-suffix-padding-right, 0px);
            }
          </style>

          <!-- Active Tab Colors -->
          <div style="margin-bottom: 20px;">
            <div class="color-section-title">
              ${(0,v.kg)("editor.tabs_module.colors.active",d,"Active Tab")}
            </div>
            <div class="color-grid">
              <div class="color-picker-wrapper">
                <ultra-color-picker
                  .label=${(0,v.kg)("editor.tabs_module.colors.text",d,"Text")}
                  .value=${l.active_tab_color||""}
                  .defaultValue=${"var(--primary-text-color)"}
                  .hass=${t}
                  @value-changed=${e=>{r({active_tab_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
                ></ultra-color-picker>
              </div>
              <div class="color-picker-wrapper">
                <ultra-color-picker
                  .label=${(0,v.kg)("editor.tabs_module.colors.background",d,"Background")}
                  .value=${l.active_tab_background||""}
                  .defaultValue=${"var(--primary-color)"}
                  .hass=${t}
                  @value-changed=${e=>{r({active_tab_background:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
                ></ultra-color-picker>
              </div>
            </div>
          </div>

          <!-- Inactive Tab Colors -->
          <div style="margin-bottom: 20px;">
            <div class="color-section-title">
              ${(0,v.kg)("editor.tabs_module.colors.inactive",d,"Inactive Tab")}
            </div>
            <div class="color-grid">
              <div class="color-picker-wrapper">
                <ultra-color-picker
                  .label=${(0,v.kg)("editor.tabs_module.colors.text",d,"Text")}
                  .value=${l.inactive_tab_color||""}
                  .defaultValue=${"var(--secondary-text-color)"}
                  .hass=${t}
                  @value-changed=${e=>{r({inactive_tab_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
                ></ultra-color-picker>
              </div>
              <div class="color-picker-wrapper">
                <ultra-color-picker
                  .label=${(0,v.kg)("editor.tabs_module.colors.background",d,"Background")}
                  .value=${l.inactive_tab_background||""}
                  .defaultValue=${"var(--secondary-background-color)"}
                  .hass=${t}
                  @value-changed=${e=>{r({inactive_tab_background:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
                ></ultra-color-picker>
              </div>
            </div>
          </div>

          <!-- Track & Icon Colors -->
          <div>
            <div class="color-section-title">
              ${(0,v.kg)("editor.tabs_module.colors.other",d,"Track & Icons")}
            </div>
            <div class="color-grid">
              <div class="color-picker-wrapper">
                <ultra-color-picker
                  .label=${(0,v.kg)("editor.tabs_module.colors.track",d,"Track")}
                  .value=${l.track_background||""}
                  .defaultValue=${"var(--secondary-background-color)"}
                  .hass=${t}
                  @value-changed=${e=>{r({track_background:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
                ></ultra-color-picker>
              </div>
              <div class="color-picker-wrapper">
                <ultra-color-picker
                  .label=${(0,v.kg)("editor.tabs_module.colors.icon",d,"Icon")}
                  .value=${l.icon_color||""}
                  .defaultValue=${"inherit"}
                  .hass=${t}
                  @value-changed=${e=>{r({icon_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
                ></ultra-color-picker>
              </div>
            </div>
          </div>
        </div>

        <!-- Switch Behavior Section -->
        ${this.renderFieldSection((0,v.kg)("editor.tabs_module.behavior.switch_on_hover",d,"Switch on Hover"),(0,v.kg)("editor.tabs.behavior.switch_on_hover_desc",d,"Switch tabs when hovering over them instead of clicking."),t,{switch_on_hover:l.switch_on_hover||!1},[this.booleanField("switch_on_hover")],e=>{r({switch_on_hover:e.detail.value.switch_on_hover}),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

        <!-- Responsive Options Section -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 16px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 8px; letter-spacing: 0.5px;"
          >
            ${(0,v.kg)("editor.tabs_module.responsive.title",d,"Responsive")}
          </div>
          <div
            style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px; opacity: 0.8; line-height: 1.4;"
          >
            ${(0,v.kg)("editor.tabs_module.responsive.desc",d,"Control how tabs behave on smaller screens or when space is limited.")}
          </div>

          <!-- Wrap Tabs Toggle -->
          ${this.renderFieldSection((0,v.kg)("editor.tabs_module.responsive.wrap_tabs",d,"Wrap Tabs"),(0,v.kg)("editor.tabs_module.responsive.wrap_tabs_desc",d,"Allow tabs to wrap to multiple lines instead of overflowing."),t,{wrap_tabs:l.wrap_tabs||!1},[this.booleanField("wrap_tabs")],e=>{r({wrap_tabs:e.detail.value.wrap_tabs}),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

          <!-- Mobile Icons Only Toggle -->
          ${this.renderFieldSection((0,v.kg)("editor.tabs_module.responsive.mobile_icons_only",d,"Icons Only on Mobile"),(0,v.kg)("editor.tabs_module.responsive.mobile_icons_only_desc",d,"Only show icons (hide text) on screens narrower than the breakpoint. Requires icons on tabs."),t,{mobile_icons_only:l.mobile_icons_only||!1},[this.booleanField("mobile_icons_only")],e=>{r({mobile_icons_only:e.detail.value.mobile_icons_only}),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

          <!-- Mobile Breakpoint (conditional on mobile_icons_only) -->
          ${l.mobile_icons_only?i.qy`
                <div
                  style="border-left: 3px solid var(--primary-color); padding-left: 16px; margin-top: 8px;"
                >
                  ${this.renderSliderField((0,v.kg)("editor.tabs_module.responsive.mobile_breakpoint",d,"Mobile Breakpoint"),(0,v.kg)("editor.tabs_module.responsive.mobile_breakpoint_desc",d,"Screen width in pixels below which tabs collapse to icons only."),null!==(n=l.mobile_breakpoint)&&void 0!==n?n:600,600,320,1200,10,e=>r({mobile_breakpoint:e}),"px")}
                </div>
              `:""}
        </div>

        <!-- Sections Manager -->
        <div
          class="settings-section sections-manager-container"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 32px; overflow: visible;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 8px; letter-spacing: 0.5px;"
          >
            ${(0,v.kg)("editor.tabs_module.sections.title",d,"Sections")}
          </div>
          <div
            style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px; opacity: 0.8; line-height: 1.4;"
          >
            ${(0,v.kg)("editor.tabs.sections.desc",d,"Manage your tab sections. Drag to reorder, click to edit titles.")}
          </div>

          <!-- Section List -->
          <div class="sections-list">
            ${(l.sections||[]).map((e,o)=>this._renderSectionItem(e,o,l,t,r))}
          </div>

          <!-- Add Section Button -->
          <button
            class="add-section-btn"
            @click=${()=>{var e;const t={id:this.generateId("section"),title:`Section ${((null===(e=l.sections)||void 0===e?void 0:e.length)||0)+1}`,modules:[]},o=[...l.sections||[],t];r({sections:o}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
          >
            <ha-icon icon="mdi:plus" style="--mdc-icon-size: 20px;"></ha-icon>
            ${(0,v.kg)("editor.tabs_module.sections.add",d,"Add Section")}
          </button>
        </div>

        <!-- Typography Section -->
        ${this.renderSettingsSection((0,v.kg)("editor.tabs_module.typography.title",d,"Typography"),(0,v.kg)("editor.tabs_module.typography.desc",d,"Configure the font settings for tab labels."),[{title:(0,v.kg)("editor.tabs_module.typography.font_size",d,"Font Size"),description:"",hass:t,data:{font_size:l.font_size||"14px"},schema:[this.textField("font_size")],onChange:e=>{r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50)}},{title:(0,v.kg)("editor.tabs_module.typography.font_weight",d,"Font Weight"),description:"",hass:t,data:{font_weight:l.font_weight||"500"},schema:[this.selectField("font_weight",[{value:"300",label:"Light"},{value:"400",label:"Normal"},{value:"500",label:"Medium"},{value:"600",label:"Semi-Bold"},{value:"700",label:"Bold"}])],onChange:e=>{e.detail.value.font_weight!==l.font_weight&&(r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50))}},{title:(0,v.kg)("editor.tabs_module.typography.text_transform",d,"Text Transform"),description:"",hass:t,data:{text_transform:l.text_transform||"none"},schema:[this.selectField("text_transform",[{value:"none",label:"None"},{value:"uppercase",label:"Uppercase"},{value:"lowercase",label:"Lowercase"},{value:"capitalize",label:"Capitalize"}])],onChange:e=>{e.detail.value.text_transform!==l.text_transform&&(r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50))}}])}
      </div>
    `}_injectIconPickerStyles(){if(!document.getElementById("ultra-icon-picker-styles")){const e=document.createElement("style");e.id="ultra-icon-picker-styles",e.textContent='\n        vaadin-combo-box-overlay {\n          --vaadin-combo-box-overlay-width: 320px !important;\n          min-width: 320px !important;\n        }\n        vaadin-combo-box-overlay [part="content"] {\n          width: 320px !important;\n        }\n        vaadin-combo-box-overlay vaadin-combo-box-item {\n          padding: 8px !important;\n        }\n      ',document.head.appendChild(e)}return i.qy``}_renderSectionItem(e,t,o,r,a){var n,l;const d=(null===(n=null==r?void 0:r.locale)||void 0===n?void 0:n.language)||"en",s=o.sections||[],c=s.length>1,u=o.default_tab===e.id;return i.qy`
      <div
        class="section-item ${(null===(l=this._draggedSection)||void 0===l?void 0:l.id)===e.id?"dragging":""}"
        draggable="true"
        @dragstart=${t=>this._handleDragStart(t,e)}
        @dragover=${t=>this._handleDragOver(t,e)}
        @dragend=${()=>this._handleDragEnd()}
        @drop=${t=>this._handleDrop(t,e,o,a)}
      >
        <!-- Drag Handle -->
        <div class="drag-handle">
          <ha-icon icon="mdi:drag" style="--mdc-icon-size: 20px;"></ha-icon>
        </div>

        <!-- Title Input -->
        <input
          type="text"
          class="section-title-input"
          .value=${e.title}
          placeholder=${(0,v.kg)("editor.tabs_module.sections.title_placeholder",d,"Section Title")}
          @input=${o=>{const i=o.target,r=[...s];r[t]=Object.assign(Object.assign({},e),{title:i.value}),a({sections:r})}}
          @blur=${()=>this.triggerPreviewUpdate()}
        />

        <!-- Icon Picker (optional) -->
        <div class="section-icon-picker">
          <ultra-icon-field
            .hass=${r}
            .value=${e.icon||""}
            @value-changed=${o=>{const i=[...s];i[t]=Object.assign(Object.assign({},e),{icon:o.detail.value}),a({sections:i}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
          ></ultra-icon-field>
        </div>

        <!-- Default Tab Indicator -->
        <button
          class="section-action-btn"
          title=${u?(0,v.kg)("editor.tabs_module.sections.is_default",d,"Default Tab"):(0,v.kg)("editor.tabs_module.sections.set_default",d,"Set as Default")}
          @click=${()=>{a({default_tab:e.id}),this.activeTabStates.set(o.id,e.id),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
          style="color: ${u?"var(--primary-color)":"var(--secondary-text-color)"}"
        >
          <ha-icon
            icon=${u?"mdi:star":"mdi:star-outline"}
            style="--mdc-icon-size: 18px;"
          ></ha-icon>
        </button>

        <!-- Section Actions -->
        <div class="section-actions">
          <!-- Duplicate -->
          <button
            class="section-action-btn"
            title=${(0,v.kg)("editor.tabs_module.sections.duplicate",d,"Duplicate")}
            @click=${()=>{const o=Object.assign(Object.assign({},e),{id:this.generateId("section"),title:`${e.title} (Copy)`,modules:JSON.parse(JSON.stringify(e.modules))}),i=[...s];i.splice(t+1,0,o),a({sections:i}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
          >
            <ha-icon icon="mdi:content-copy" style="--mdc-icon-size: 18px;"></ha-icon>
          </button>

          <!-- Delete -->
          <button
            class="section-action-btn delete"
            title=${(0,v.kg)("editor.tabs_module.sections.delete",d,"Delete")}
            ?disabled=${!c}
            @click=${()=>{if(!c)return;const i=s.filter((e,o)=>o!==t),r={sections:i};o.default_tab===e.id&&i.length>0&&(r.default_tab=i[0].id),a(r),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            style="opacity: ${c?1:.3}; cursor: ${c?"pointer":"not-allowed"};"
          >
            <ha-icon icon="mdi:trash-can-outline" style="--mdc-icon-size: 18px;"></ha-icon>
          </button>
        </div>
      </div>
    `}_handleDragStart(e,t){this._draggedSection=t,e.dataTransfer&&(e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",t.id));const o=e.target;setTimeout(()=>o.classList.add("dragging"),0)}_handleDragOver(e,t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect="move");const o=e.currentTarget;this._draggedSection&&this._draggedSection.id!==t.id&&o.classList.add("drop-target")}_handleDragEnd(){this._draggedSection=null,document.querySelectorAll(".section-item").forEach(e=>{e.classList.remove("dragging","drop-target")})}_handleDrop(e,t,o,i){if(e.preventDefault(),!this._draggedSection||this._draggedSection.id===t.id)return;const r=[...o.sections||[]],a=r.findIndex(e=>e.id===this._draggedSection.id),n=r.findIndex(e=>e.id===t.id);if(-1===a||-1===n)return;const[l]=r.splice(a,1);r.splice(n,0,l),i({sections:r}),this._handleDragEnd(),setTimeout(()=>this.triggerPreviewUpdate(),50)}renderDesignTab(e,t,o,r){var a,n,l,d;const s=e,c=(null===(a=null==t?void 0:t.locale)||void 0===a?void 0:a.language)||"en";return i.qy`
      ${this.injectUcFormStyles()}
      <style>
        .design-subsection {
          background: rgba(var(--rgb-primary-color), 0.05);
          border-left: 3px solid var(--primary-color);
          padding: 16px;
          margin-bottom: 24px;
          border-radius: 0 var(--uc-r-8, 8px) var(--uc-r-8, 8px) 0;
        }
        .subsection-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--uc-primary-ink, var(--primary-color));
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
      </style>

      <div class="module-design-settings">
        <!-- Active Tab Design -->
        <div class="design-subsection">
          <div class="subsection-title">
            ${(0,v.kg)("editor.tabs_module.design.active_title",c,"Active Tab Design")}
          </div>
          <div
            style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px; opacity: 0.8; line-height: 1.4;"
          >
            ${(0,v.kg)("editor.tabs.design.active_desc",c,"Customize the appearance of the currently selected tab.")}
          </div>

          <!-- Active Tab Text Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.active_text_color",c,"Text Color")}
              .value=${s.active_tab_color||""}
              .defaultValue=${"var(--primary-text-color)"}
              .hass=${t}
              @value-changed=${e=>{r({active_tab_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>

          <!-- Active Tab Background Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.active_bg_color",c,"Background Color")}
              .value=${s.active_tab_background||""}
              .defaultValue=${"var(--primary-color)"}
              .hass=${t}
              @value-changed=${e=>{r({active_tab_background:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>

          <!-- Active Tab Border Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.active_border_color",c,"Border Color")}
              .value=${s.active_tab_border_color||""}
              .defaultValue=${"transparent"}
              .hass=${t}
              @value-changed=${e=>{var t;const o={active_tab_border_color:e.detail.value};e.detail.value&&"transparent"!==e.detail.value&&0===(null!==(t=s.tab_border_width)&&void 0!==t?t:0)&&(o.tab_border_width=1),r(o),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>
        </div>

        <!-- Inactive Tab Design -->
        <div class="design-subsection">
          <div class="subsection-title">
            ${(0,v.kg)("editor.tabs_module.design.inactive_title",c,"Inactive Tab Design")}
          </div>
          <div
            style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px; opacity: 0.8; line-height: 1.4;"
          >
            ${(0,v.kg)("editor.tabs.design.inactive_desc",c,"Customize the appearance of tabs that are not selected.")}
          </div>

          <!-- Inactive Tab Text Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.inactive_text_color",c,"Text Color")}
              .value=${s.inactive_tab_color||""}
              .defaultValue=${"var(--secondary-text-color)"}
              .hass=${t}
              @value-changed=${e=>{r({inactive_tab_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>

          <!-- Inactive Tab Background Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.inactive_bg_color",c,"Background Color")}
              .value=${s.inactive_tab_background||""}
              .defaultValue=${"var(--secondary-background-color)"}
              .hass=${t}
              @value-changed=${e=>{r({inactive_tab_background:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>

          <!-- Inactive Tab Border Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.inactive_border_color",c,"Border Color")}
              .value=${s.inactive_tab_border_color||""}
              .defaultValue=${"transparent"}
              .hass=${t}
              @value-changed=${e=>{var t;const o={inactive_tab_border_color:e.detail.value};e.detail.value&&"transparent"!==e.detail.value&&0===(null!==(t=s.tab_border_width)&&void 0!==t?t:0)&&(o.tab_border_width=1),r(o),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>
        </div>

        <!-- Hover State Design -->
        <div class="design-subsection">
          <div class="subsection-title">
            ${(0,v.kg)("editor.tabs_module.design.hover_title",c,"Hover State")}
          </div>
          <div
            style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px; opacity: 0.8; line-height: 1.4;"
          >
            ${(0,v.kg)("editor.tabs.design.hover_desc",c,"Customize the appearance when hovering over inactive tabs.")}
          </div>

          <!-- Hover Tab Text Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.hover_text_color",c,"Text Color")}
              .value=${s.hover_tab_color||""}
              .defaultValue=${"var(--primary-text-color)"}
              .hass=${t}
              @value-changed=${e=>{r({hover_tab_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>

          <!-- Hover Tab Background Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.hover_bg_color",c,"Background Color")}
              .value=${s.hover_tab_background||""}
              .defaultValue=${"rgba(var(--rgb-primary-color), 0.1)"}
              .hass=${t}
              @value-changed=${e=>{r({hover_tab_background:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>
        </div>

        <!-- Tab Styling -->
        <div class="design-subsection">
          <div class="subsection-title">
            ${(0,v.kg)("editor.tabs_module.design.tab_styling_title",c,"Tab Styling")}
          </div>

          <!-- Tab Gap -->
          ${this.renderSliderField((0,v.kg)("editor.tabs_module.design.tab_gap",c,"Gap Between Tabs"),(0,v.kg)("editor.tabs_module.design.tab_gap_desc",c,"Space between individual tabs (in pixels)."),null!==(n=s.tab_gap)&&void 0!==n?n:4,4,0,32,1,e=>r({tab_gap:e}),"px")}

          <!-- Tab Padding -->
          ${this.renderFieldSection((0,v.kg)("editor.tabs_module.design.tab_padding",c,"Tab Padding"),(0,v.kg)("editor.tabs_module.design.tab_padding_desc",c,'Padding inside each tab (CSS value, e.g. "10px 16px").'),t,{tab_padding:s.tab_padding||"10px 16px"},[this.textField("tab_padding")],e=>{r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

          <!-- Tab Border Radius -->
          ${this.renderFieldSection((0,v.kg)("editor.tabs_module.design.tab_border_radius",c,"Tab Border Radius"),(0,v.kg)("editor.tabs_module.design.tab_border_radius_desc",c,'Border radius for tabs (CSS value, e.g. "8px" or "50%").'),t,{tab_border_radius:s.tab_border_radius||"8px"},[this.textField("tab_border_radius")],e=>{r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

          <!-- Tab Border Width -->
          ${this.renderSliderField((0,v.kg)("editor.tabs_module.design.tab_border_width",c,"Tab Border Width"),(0,v.kg)("editor.tabs_module.design.tab_border_width_desc",c,"Border width for tabs (in pixels)."),null!==(l=s.tab_border_width)&&void 0!==l?l:0,0,0,10,1,e=>r({tab_border_width:e}),"px")}
        </div>

        <!-- Content Area Design -->
        <div class="design-subsection">
          <div class="subsection-title">
            ${(0,v.kg)("editor.tabs_module.design.content_title",c,"Content Area Design")}
          </div>
          <div
            style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px; opacity: 0.8; line-height: 1.4;"
          >
            ${(0,v.kg)("editor.tabs.design.content_desc",c,"Customize the appearance of the content area below/beside the tabs.")}
          </div>

          <!-- Content Background Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.content_bg_color",c,"Background Color")}
              .value=${s.content_background||""}
              .defaultValue=${"transparent"}
              .hass=${t}
              @value-changed=${e=>{r({content_background:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>

          <!-- Content Padding -->
          ${this.renderFieldSection((0,v.kg)("editor.tabs_module.design.content_padding",c,"Content Padding"),(0,v.kg)("editor.tabs_module.design.content_padding_desc",c,"Padding around the content area (CSS value)."),t,{content_padding:s.content_padding||"16px"},[this.textField("content_padding")],e=>{r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

          <!-- Content Border Radius -->
          ${this.renderFieldSection((0,v.kg)("editor.tabs_module.design.content_border_radius",c,"Content Border Radius"),(0,v.kg)("editor.tabs_module.design.content_border_radius_desc",c,"Border radius for content area (CSS value)."),t,{content_border_radius:s.content_border_radius||"0"},[this.textField("content_border_radius")],e=>{r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

          <!-- Content Border Color -->
          <div style="margin-bottom: 16px;">
            <ultra-color-picker
              .label=${(0,v.kg)("editor.tabs_module.design.content_border_color",c,"Border Color")}
              .value=${s.content_border_color||""}
              .defaultValue=${"transparent"}
              .hass=${t}
              @value-changed=${e=>{var t;const o={content_border_color:e.detail.value};e.detail.value&&"transparent"!==e.detail.value&&0===(null!==(t=s.content_border_width)&&void 0!==t?t:0)&&(o.content_border_width=1),r(o),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
            ></ultra-color-picker>
          </div>

          <!-- Content Border Width -->
          ${this.renderSliderField((0,v.kg)("editor.tabs_module.design.content_border_width",c,"Content Border Width"),(0,v.kg)("editor.tabs_module.design.content_border_width_desc",c,"Border width for content area (in pixels)."),null!==(d=s.content_border_width)&&void 0!==d?d:0,0,0,10,1,e=>r({content_border_width:e}),"px")}
        </div>

        <!-- Animation -->
        <div class="design-subsection">
          <div class="subsection-title">
            ${(0,v.kg)("editor.tabs_module.design.animation_title",c,"Animation")}
          </div>

          ${this.renderFieldSection((0,v.kg)("editor.tabs_module.design.transition_duration",c,"Transition Duration"),(0,v.kg)("editor.tabs_module.design.transition_duration_desc",c,'How long tab transitions take (CSS value, e.g. "0.2s").'),t,{transition_duration:s.transition_duration||"0.2s"},[this.textField("transition_duration")],e=>{r(e.detail.value),setTimeout(()=>this.triggerPreviewUpdate(),50)})}
        </div>

        <!-- Standard Design Tab Content (from GlobalDesignTab) -->
        <div style="margin-top: 24px;">
          <div
            style="font-size: 14px; font-weight: 600; color: var(--secondary-text-color); margin-bottom: 16px; text-transform: uppercase; letter-spacing: 0.5px;"
          >
            ${(0,v.kg)("editor.tabs_module.design.general_title",c,"General Container Design")}
          </div>
          ${super.renderDesignTab(e,t,o,r)}
        </div>
      </div>
    `}renderPreview(e,t,o,r){var a,n,l;const d=(0,m.Gy)(e,o,"tabs",{style:"switch_1"}),c=(null===(a=null==t?void 0:t.locale)||void 0===a?void 0:a.language)||"en",u=d.sections||[];if(0===u.length)return this.renderGradientErrorState((0,v.kg)("editor.tabs_module.preview.no_sections",c,"No Sections"),(0,v.kg)("editor.tabs_module.preview.no_sections_desc",c,"Add sections in the General tab to get started."));let b=this.activeTabStates.get(d.id);b&&u.find(e=>e.id===b)||(b=d.default_tab||(null===(n=u[0])||void 0===n?void 0:n.id),b&&this.activeTabStates.set(d.id,b));const p=u.find(e=>e.id===b)||u[0],g=d.orientation||"horizontal",h=(d.style,d.alignment||"left"),_=this._buildContainerStyles(d),x=this._buildTabsContainerStyles(d,g,h),y=m.jP.getRecipes(o).control,f=this._buildContentStyles(d),k=d.tab_position||("vertical"===g?"left":"top");let $="column";$="horizontal"===g?"bottom"===k?"column-reverse":"column":"right"===k?"row-reverse":"row";const w=null!==(l=d.mobile_breakpoint)&&void 0!==l?l:600,S=`ultra-tabs-${d.id}`,T=d.mobile_icons_only?`\n        @media (max-width: ${w}px) {\n          .${S} .ultra-tab-btn .tab-text {\n            display: none !important;\n          }\n          .${S} .ultra-tab-btn {\n            padding: 10px !important;\n            min-width: unset !important;\n          }\n          .${S} .ultra-tab-btn.has-icon {\n            aspect-ratio: 1;\n          }\n        }\n      `:"",C=this.getHoverEffectClass(e),P=this.buildStyleString(this.buildDesignStyles(e,t)),z=this.createGestureHandlers(d.id,{tap_action:d.tap_action,hold_action:d.hold_action,double_tap_action:d.double_tap_action,entity:d.entity,module:d},t,o,[".ultra-tabs-header"]),D=e=>!!e&&"nothing"!==e.action&&"default"!==e.action,U=D(d.tap_action)||D(d.hold_action)||D(d.double_tap_action);return this.wrapWithAnimation(i.qy`
      <style>
        .ultra-tabs-container {
          display: flex;
          flex-direction: ${$};
        }
        .ultra-tabs-header {
          display: flex;
          flex-direction: ${"horizontal"===g?"row":"column"};
          flex-wrap: ${d.wrap_tabs?"wrap":"nowrap"};
          /* When not wrapping, keep overflowing tabs reachable by scroll/swipe */
          ${d.wrap_tabs?"overflow: visible;":"horizontal"===g?"overflow-x: auto; overflow-y: hidden;":"overflow-y: auto; overflow-x: hidden;"}
          /* Hide scrollbar by default (still scrollable) */
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .ultra-tabs-header::-webkit-scrollbar {
          display: none;
        }
        .ultra-tab-btn {
          border: none;
          cursor: pointer;
          white-space: nowrap;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: all ${d.transition_duration||"0.2s"} ease;
          flex-shrink: 0;
        }
        .ultra-tab-btn.icon-only {
          width: fit-content;
          min-width: unset;
          aspect-ratio: 1;
        }
        .ultra-tab-btn:hover:not(.active) {
          color: ${d.hover_tab_color||"var(--primary-text-color)"};
          background: ${d.hover_tab_background||"rgba(var(--rgb-primary-color), 0.1)"};
        }
        ${"\n  .ultra-tabs-header { position: relative; }\n  .ultra-tabs-header[data-uc-glide] .ultra-tab-btn { transition: color 0.16s ease 0.08s !important; }\n  .ultra-tabs-header[data-uc-glide='run'] .ultra-tab-btn {\n    position: relative;\n    z-index: 1;\n  }\n  .ultra-tabs-header[data-uc-glide='run'] .ultra-tab-btn.active {\n    background: transparent !important;\n    border-color: transparent !important;\n    box-shadow: none !important;\n    backdrop-filter: none !important;\n    -webkit-backdrop-filter: none !important;\n  }\n  .ultra-tabs-header[data-uc-glide-free] { overflow: visible !important; }\n  .uc-tab-glider {\n    position: absolute;\n    z-index: 0;\n    box-sizing: border-box;\n    margin: 0;\n    pointer-events: none;\n  }\n"}
        ${T}
      </style>

      <div
        class="ultra-tabs-container ${S} ${C}"
        style="${P}; ${_}${U?"; cursor: pointer":""}"
        @pointerdown=${U?z.onPointerDown:null}
        @pointermove=${U?z.onPointerMove:null}
        @pointerup=${U?z.onPointerUp:null}
        @pointercancel=${U?z.onPointerCancel:null}
        @pointerleave=${U?z.onPointerLeave:null}
      >
        <!-- Tabs Header -->
        <div
          class="ultra-tabs-header"
          data-uc-role="pane"
          style="${x}"
          role="tablist"
          aria-label="Tabs"
          aria-orientation="${g}"
          ${s({activeKey:b||"",ownerKey:d.id,duration:d.transition_duration,lens:"glass"===y})}
          @keydown=${e=>this._handleTablistKeydown(e,d,u)}
        >
          ${u.map(e=>this._renderTabButton(e,b,d,t,y))}
        </div>

        <!-- Tab Content -->
        <div class="ultra-tabs-content" style="${f}">
          ${"live"===r||"ha-preview"===r?p?i.qy`
                  <div
                    class="ultra-tab-panel"
                    role="tabpanel"
                    id="${d.id}-panel-${p.id}"
                    aria-labelledby="${d.id}-tab-${p.id}"
                  >
                    ${this._renderSectionContent(p,t,o,r,c)}
                  </div>
                `:"":u.map(e=>i.qy`
                  <div
                    class="ultra-tab-panel"
                    role="tabpanel"
                    id="${d.id}-panel-${e.id}"
                    aria-labelledby="${d.id}-tab-${e.id}"
                    aria-hidden="${e.id!==b}"
                    style="${e.id===b?"":"display: none;"}"
                  >
                    ${this._renderSectionContent(e,t,o,r,c)}
                  </div>
                `)}
        </div>
      </div>
    `,e,t)}_renderTabButton(e,t,o,r,a="flat"){var n;const l=e.id===t,d=o.style||"switch",s=!!e.icon,c=!!(null===(n=e.title)||void 0===n?void 0:n.trim()),u=s&&!c;let b=this._buildTabButtonStyles(o,l,d,u);l&&("switch_1"===d||"switch_2"===d||"switch_3"===d||"switch"===d)&&"flat"!==a&&(b+=(0,_.bL)(a,{background:o.active_tab_background||"var(--primary-color)",hasCustomTextColor:!!o.active_tab_color}));const p=t=>{t.stopPropagation(),this.activeTabStates.set(o.id,e.id),this.triggerPreviewUpdate(!0)},g=o.switch_on_hover?p:void 0,v=o.icon_color||"inherit",h="--mdc-icon-size: 18px; "+("inherit"!==v?`color: ${v};`:"");return i.qy`
      <button
        class="ultra-tab-btn ${l?"active":""} ${u?"icon-only":""} ${s?"has-icon":""}"
        style="${b}"
        ?data-uc-square=${"simple_2"===d}
        data-uc-role="control"
        data-uc-surface="${l&&"flat"!==a?a:"flat"}"
        role="tab"
        id="${o.id}-tab-${e.id}"
        aria-controls="${o.id}-panel-${e.id}"
        aria-selected="${l}"
        aria-label="${(e.title||"Tab").trim()||"Tab"}"
        tabindex="${l?0:-1}"
        @click=${p}
        @mouseenter=${g}
      >
        ${s?i.qy`<ha-icon icon="${e.icon}" style="${h}"></ha-icon>`:""}
        ${c?i.qy`<span class="tab-text">${e.title}</span>`:""}
      </button>
    `}_handleTablistKeydown(e,t,o){var i,r;if(0===o.length)return;const a=t.orientation||"horizontal",n="vertical"===a?"ArrowDown":"ArrowRight",l="vertical"===a?"ArrowUp":"ArrowLeft",d=this.activeTabStates.get(t.id)||t.default_tab||(null===(i=o[0])||void 0===i?void 0:i.id),s=Math.max(0,o.findIndex(e=>e.id===d));let c=-1;if(e.key===n?c=(s+1)%o.length:e.key===l?c=(s-1+o.length)%o.length:"Home"===e.key?c=0:"End"===e.key&&(c=o.length-1),c<0||!o[c])return;e.preventDefault(),e.stopPropagation(),this.activeTabStates.set(t.id,o[c].id);const u=e.currentTarget,b=null==u?void 0:u.querySelectorAll(".ultra-tab-btn");null===(r=null==b?void 0:b[c])||void 0===r||r.focus(),this.triggerPreviewUpdate(!0)}_renderSectionContent(e,t,o,r,a="en"){const n=e.modules&&e.modules.length>0,l=(0,u.oD)();return n?i.qy`
      ${e.modules.map(e=>{var a,n,d,s,c,u,v,m,_,x;const y=l.getModule(e.type);if(!y)return g.E.renderModuleLoadingState(e);b.S.setHass(t);const f=e,k=b.S.evaluateModuleVisibility(e),$=b.S.evaluateLogicProperties({logic_entity:null===(a=null==f?void 0:f.design)||void 0===a?void 0:a.logic_entity,logic_attribute:null===(n=null==f?void 0:f.design)||void 0===n?void 0:n.logic_attribute,logic_operator:null===(d=null==f?void 0:f.design)||void 0===d?void 0:d.logic_operator,logic_value:null===(s=null==f?void 0:f.design)||void 0===s?void 0:s.logic_value});if(!k||!$)return"";const w=(null===(u=null===(c=y.metadata)||void 0===c?void 0:c.tags)||void 0===u?void 0:u.includes("pro"))||(null===(m=null===(v=y.metadata)||void 0===v?void 0:v.tags)||void 0===m?void 0:m.includes("premium"))||!1;let S=!1;const T=p.xd.checkIntegrationAuth(t);if("pro"===(null===(_=null==T?void 0:T.subscription)||void 0===_?void 0:_.tier)&&"active"===(null===(x=null==T?void 0:T.subscription)||void 0===x?void 0:x.status)&&(S=!0),w&&!S)return i.qy`
            <div
              style="padding: 16px; text-align: center; color: var(--secondary-text-color); font-style: italic; background: rgba(var(--rgb-warning-color), 0.1); border: 1px dashed var(--warning-color); border-radius: var(--uc-r-8, 8px); margin: 8px 0;"
            >
              🔒 ${y.metadata.title} - Pro Feature
            </div>
          `;const C=e,P=C.design||{},z=C.background_color||P.background_color||"",D=C.border_radius||P.border_radius||"",U=C.border||P.border||null,B=C.backdrop_filter||P.backdrop_filter||"";let A="margin-bottom: 8px;";return z&&(A+=` background: ${z};`),D&&(A+=` border-radius: ${D};`),U&&U.style&&"none"!==U.style&&(A+=` border: ${U.width||"1px"} ${U.style} ${U.color||"var(--divider-color)"};`,U.radius&&(A+=` border-radius: ${"number"==typeof U.radius?U.radius+"px":U.radius};`)),B&&(A+=` backdrop-filter: ${B};`),i.qy`
          <div class="tab-child-module" style="${A}">
            ${y.renderPreview((0,h.l8)(e),t,o,r)}
          </div>
        `})}
    `:i.qy`
        <div
          style="padding: 24px; text-align: center; color: var(--secondary-text-color); font-style: italic;"
        >
          ${(0,v.kg)("editor.tabs.preview.no_modules",a,"No modules added. Add modules to this section in the Layout tab.")}
        </div>
      `}_buildContainerStyles(e){const t=e.orientation||"horizontal",o=e.tab_position||("vertical"===t?"left":"top");let i="column";i="horizontal"===t?"bottom"===o?"column-reverse":"column":"right"===o?"row-reverse":"row";const r=e,a=r.design||{},n=r.background_color||a.background_color||"",l=r.border_radius||a.border_radius||"",d=r.border||a.border||null,s=r.backdrop_filter||a.backdrop_filter||"";let c=`\n      display: flex;\n      flex-direction: ${i};\n      width: 100%;\n    `;return n&&(c+=` background: ${n};`),l&&(c+=` border-radius: ${l};`),d&&d.style&&"none"!==d.style&&(c+=` border: ${d.width||"1px"} ${d.style} ${d.color||"var(--divider-color)"};`,d.radius&&(c+=` border-radius: ${"number"==typeof d.radius?d.radius+"px":d.radius};`)),s&&(c+=` backdrop-filter: ${s};`),c}_buildTabsContainerStyles(e,t,o){var i;const r=null!==(i=e.tab_gap)&&void 0!==i?i:4,a=e.style||"switch_1",n=e.wrap_tabs||!1;let l="flex-start";"center"===o?l="center":"right"===o&&(l="flex-end");const d=e.track_background||"";let s=d||"var(--uc-pane-bg, var(--secondary-background-color))",c="4px",u=e.tab_border_radius||"8px",b=d?"":"border: var(--uc-pane-border, none); box-shadow: var(--uc-pane-shadow, none);";const p="box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none;";"default"===a||"simple"===a||"simple_2"===a||"simple_3"===a?(s=d||"transparent",c="0",u="0",b=p):"switch_2"===a?u="50px":"switch_3"===a?s=d||"var(--uc-pane-bg, rgba(0, 0, 0, 0.1))":("modern"===a||"trendy"===a)&&(s=d||"transparent",c="0",b=p);const g=e.sections||[],v=g.length>0&&g.every(e=>{var t;return!!e.icon&&!(null===(t=e.title)||void 0===t?void 0:t.trim())});let h="";"vertical"===t&&(h=v?"width: fit-content;":"min-width: 120px; max-width: 200px;");let m="";return"vertical"===t&&("center"===o?m="align-items: center;":"right"===o?m="align-items: flex-end;":"stretch"===o&&(m="align-items: stretch;")),`\n      display: flex;\n      flex-direction: ${"horizontal"===t?"row":"column"};\n      gap: ${r}px;\n      ${n?"flex-wrap: wrap;":"flex-wrap: nowrap;"}\n      ${"horizontal"===t&&"stretch"!==o?`justify-content: ${l};`:""}\n      ${m}\n      ${h}\n      padding: ${c};\n      background: ${s};\n      border-radius: ${u};\n      ${b}\n      ${"simple"===a||"default"===a?"border-bottom: 1px solid var(--divider-color);":""}\n      ${"simple_2"===a?"border-top: 1px solid var(--divider-color); border-bottom: 1px solid var(--divider-color);":""}\n    `}_buildContentStyles(e){var t;const o=e.content_padding||"16px",i=e.content_background||"transparent",r=e.content_border_radius||"0",a=e.content_border_color||"transparent",n=null!==(t=e.content_border_width)&&void 0!==t?t:0;return`\n      flex: 1;\n      padding: ${o};\n      background: ${i};\n      border-radius: ${r};\n      ${n>0?`border: ${n}px solid ${a};`:""}\n    `}_buildTabButtonStyles(e,t,o,i=!1){var r;const a=i?"10px":e.tab_padding||"10px 16px",n=e.font_size||"14px",l=e.font_weight||"500",d=e.text_transform||"none",s=e.tab_border_radius||"8px",c=null!==(r=e.tab_border_width)&&void 0!==r?r:0,u=e.transition_duration||"0.2s",b=e.alignment||"left",p=e.active_tab_color||"var(--primary-text-color)",g=e.active_tab_color&&"var(--primary-text-color)"!==e.active_tab_color?e.active_tab_color:"var(--text-primary-color, #fff)",v=e.active_tab_background||"var(--primary-color)",h=`color-mix(in srgb, ${v} 65%, var(--primary-text-color))`,m=e.active_tab_border_color||"transparent",_=e.inactive_tab_color||"var(--secondary-text-color)",x=e.inactive_tab_background||"var(--secondary-background-color)",y=e.inactive_tab_border_color||"transparent",f=e.inactive_tab_background&&"var(--secondary-background-color)"!==e.inactive_tab_background?e.inactive_tab_background:void 0;let k=t?v:x,$=t?p:_,w=c>0?`${c}px solid ${t?m:y}`:"none",S=s,T="";switch(o){case"default":k=t?"transparent":f||"transparent",$=t?h:_,w="none",S="0",T=t?`border-bottom: 2px solid ${v}; margin-bottom: -1px;`:"border-bottom: 2px solid transparent;";break;case"simple":k=t?"transparent":f||"transparent",$=t?p:_,w="none",S="0",T=t?`border-bottom: 2px solid ${v}; margin-bottom: -1px; font-weight: 600;`:"border-bottom: 2px solid transparent;";break;case"simple_2":k=t?"rgba(var(--rgb-primary-color), 0.1)":f||"transparent",$=t?h:_,w="none",S="0",T=t?`border-top: 2px solid ${v}; border-bottom: 2px solid ${v};`:"border-top: 2px solid transparent; border-bottom: 2px solid transparent;";break;case"simple_3":k=t?"var(--card-background-color)":f||"transparent",$=t?p:_,S="4px",T=t?"border: 1px solid var(--divider-color); border-bottom-color: var(--card-background-color); margin-bottom: -1px; position: relative; z-index: 1;":"border: 1px solid transparent;";break;case"switch_1":case"switch_3":default:k=t?v:f||"transparent",$=t?g:_;break;case"switch_2":S="50px",k=t?v:f||"transparent",$=t?g:_;break;case"modern":k=t?"transparent":f||"transparent",$=t?h:_,S="0",T=t?`position: relative; &::after { content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 20px; height: 3px; background: ${v}; border-radius: var(--uc-r-3, 3px); }`:"",t&&(T=`border-bottom: 3px solid ${v}; padding-bottom: 7px;`);break;case"trendy":k=t?`linear-gradient(135deg, ${v}, color-mix(in srgb, ${v} 70%, white))`:f||"transparent",$=t?g:_,S="8px",T=t?"box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);":""}return`\n      padding: ${a};\n      font-size: ${n};\n      font-weight: ${l};\n      text-transform: ${d};\n      color: ${$};\n      background: ${k};\n      border-radius: ${S};\n      border: ${w};\n      transition: all ${u} ease;\n      ${T}\n      ${"stretch"===b?"flex: 1; justify-content: center;":""}\n    `}getStyles(){return`\n      ${c.m.getSliderStyles()}\n    `}validate(e){const t=super.validate(e),o=e,i=[...t.errors];if(o.sections&&0!==o.sections.length||i.push("At least one section is required"),o.sections&&o.sections.forEach((e,t)=>{var o;e.id||i.push(`Section ${t+1} is missing an ID`);const r=!!(null===(o=e.title)||void 0===o?void 0:o.trim()),a=!!e.icon;r||a||i.push(`Section ${t+1} needs a title or an icon`)}),o.default_tab&&o.sections&&(o.sections.some(e=>e.id===o.default_tab)||i.push("Default tab references a non-existent section")),o.sections)for(const e of o.sections)if(e.modules)for(const t of e.modules)"tabs"===t.type&&i.push("Tabs modules cannot be nested inside other tabs");return{valid:0===i.length,errors:i}}}}};