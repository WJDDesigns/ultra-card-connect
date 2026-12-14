export const __webpack_esm_ids__=[3420];export const __webpack_esm_modules__={4745(t,e,i){i.d(e,{UltraSchedulerModule:()=>g});var n=i(2618),r=i(935),o=i(3488),a=i(7977);const s=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];function c(t){const[e,i]=String(t||"0:0").split(":"),n=60*Number(e)+Number(i);return Number.isFinite(n)?Math.max(0,Math.min(1440,n)):0}function l(t,e=!0){const i=Math.max(0,Math.min(1440,Math.round(t))),n=Math.floor(i/60),r=i%60,o=`${String(n).padStart(2,"0")}:${String(r).padStart(2,"0")}`;return e?`${o}:00`:o}function d(t){const e=t.map(t=>{const e=c(t.from);let i=c(t.to);return 0===i&&(i=1440),{from:e,to:i,data:t.data}}).filter(t=>t.to>t.from).sort((t,e)=>t.from-e.from),i=[];for(const t of e){const e=i[i.length-1];e&&t.from<=e.to?e.to=Math.max(e.to,t.to):i.push(Object.assign({},t))}return i.map(t=>{const e={from:l(t.from),to:l(t.to)};return t.data&&Object.keys(t.data).length&&(e.data=t.data),e})}const u=new class{constructor(){this._items=null,this._idByEntity=new Map,this._resolving=new Set,this._loading=null,this._error=null,this._fetchedAt=0}get error(){return this._error}itemFor(t,e,i){var n;(!this._items||Date.now()-this._fetchedAt>6e5)&&this._load(t,i),this._idByEntity.has(e)||this._resolving.has(e)||this._resolveId(t,e,i);const r=this._idByEntity.get(e);if(void 0!==r&&this._items)return null===r?null:null!==(n=this._items.get(r))&&void 0!==n?n:null}_load(t,e){this._loading||(this._loading=(async()=>{try{const e=await t.callWS({type:"schedule/list"});this._items=new Map((e||[]).map(t=>[t.id,t])),this._error=null}catch(t){this._items=this._items||new Map,this._error=t instanceof Error?t.message:String((null==t?void 0:t.message)||t)}finally{this._fetchedAt=Date.now(),this._loading=null,e()}})())}_resolveId(t,e,i){this._resolving.add(e),t.callWS({type:"config/entity_registry/get",entity_id:e}).then(t=>this._idByEntity.set(e,(null==t?void 0:t.unique_id)||null)).catch(()=>this._idByEntity.set(e,null)).finally(()=>{this._resolving.delete(e),i()})}async save(t,e){const i={type:"schedule/update",schedule_id:e.id,name:e.name};e.icon&&(i.icon=e.icon);for(const t of s)i[t]=d(e[t]||[]);const n=await t.callWS(i);return this._items&&(null==n?void 0:n.id)&&this._items.set(n.id,n),n}invalidate(){this._fetchedAt=0}};var h=i(585);const p={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"};class g extends a.L{constructor(){super(),this.metadata={type:"scheduler",title:"Scheduler",description:"See and edit weekly schedules (heating, lights, anything) right on the dashboard",author:"WJD Designs",version:"1.0.0",icon:"mdi:calendar-clock",category:"interactive",tags:["pro","premium","scheduler","schedule","timer","heating","thermostat","weekly","timeline","interactive"]},this._edit=null,this.kitControlSelectors=[".uc-kit-ctl",".uc-sch-ctl"]}createDefault(t,e){const i=e?Object.keys(e.states||{}).filter(t=>t.startsWith("schedule.")).slice(0,3):[];return{id:t||this.generateId("scheduler"),type:"scheduler",title:"",show_title:!1,entities:i,first_day:"monday",show_now_line:!0,show_next_change:!0,allow_edit:!0,block_color:"",tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}renderGeneralTab(t,e,i,a){var s;const c=t,l=(null===(s=null==e?void 0:e.locale)||void 0===s?void 0:s.language)||"en";if(!(0,o.gf)(e))return(0,o.b5)(l,(0,r.kg)("editor.scheduler.pro_description",l,"Scheduler is a Pro feature: see every weekly schedule as a timeline and change the times right from your dashboard."));const d=t=>{a(t),this.triggerPreviewUpdate()};return n.qy`
      ${this.injectUcFormStyles()}
      <div class="module-general-settings">
        ${this.renderSettingsSection((0,r.kg)("editor.scheduler.schedules_section",l,"Schedules"),(0,r.kg)("editor.scheduler.schedules_section_desc",l,"Pick Schedule helpers. Create one in Settings > Devices & services > Helpers > Schedule, then use it in automations (heating on while the schedule is on, and so on)."),[],this.renderChipListField((0,r.kg)("editor.scheduler.entities",l,"Schedule helpers"),"",e,c.entities||[],t=>d({entities:t}),{mode:"entity",entityDomains:["schedule"]}))}
        ${this.renderSettingsSection((0,r.kg)("editor.scheduler.display_section",l,"Display"),"",[{title:(0,r.kg)("editor.scheduler.show_title",l,"Show title"),description:"",hass:e,data:{show_title:!0===c.show_title},schema:[this.booleanField("show_title")],onChange:t=>{var e;return d({show_title:null===(e=t.detail.value)||void 0===e?void 0:e.show_title})}},...c.show_title?[{title:(0,r.kg)("editor.scheduler.title",l,"Title"),description:"",hass:e,data:{title:c.title||""},schema:[this.textField("title")],onChange:t=>{var e,i;return d({title:null!==(i=null===(e=t.detail.value)||void 0===e?void 0:e.title)&&void 0!==i?i:""})}}]:[],{title:(0,r.kg)("editor.scheduler.show_now_line",l,"Show the current time"),description:"",hass:e,data:{show_now_line:!1!==c.show_now_line},schema:[this.booleanField("show_now_line")],onChange:t=>{var e;return d({show_now_line:null===(e=t.detail.value)||void 0===e?void 0:e.show_now_line})}},{title:(0,r.kg)("editor.scheduler.show_next_change",l,"Show next change"),description:"",hass:e,data:{show_next_change:!1!==c.show_next_change},schema:[this.booleanField("show_next_change")],onChange:t=>{var e;return d({show_next_change:null===(e=t.detail.value)||void 0===e?void 0:e.show_next_change})}},{title:(0,r.kg)("editor.scheduler.allow_edit",l,"Allow editing"),description:(0,r.kg)("editor.scheduler.allow_edit_desc",l,"Tap a day to change its times. Saving needs a Home Assistant admin user."),hass:e,data:{allow_edit:!1!==c.allow_edit},schema:[this.booleanField("allow_edit")],onChange:t=>{var e;return d({allow_edit:null===(e=t.detail.value)||void 0===e?void 0:e.allow_edit})}}],this.renderSegmentedField((0,r.kg)("editor.scheduler.first_day",l,"Week starts on"),"",c.first_day||"monday",[{value:"monday",label:(0,r.kg)("editor.scheduler.monday",l,"Monday")},{value:"sunday",label:(0,r.kg)("editor.scheduler.sunday",l,"Sunday")}],t=>d({first_day:t})))}
        ${this.renderLookSection(c,e,a,l,this.kitColor(c,"block_color",(0,r.kg)("editor.scheduler.block_color",l,"Time block color"),(0,r.kg)("editor.scheduler.block_color_desc",l,"Defaults to the accent color."),"var(--primary-color)",e,a))}
      </div>
    `}_dayLabel(t,e){const i=s.indexOf(t);try{return new Date(2024,0,1+i).toLocaleDateString(e,{weekday:"short"})}catch(e){return p[t]}}_startEdit(t,e,i,n){this._edit={moduleId:t,entityId:e,day:i,blocks:(n[i]||[]).map(t=>Object.assign({},t)),saving:!1,error:""},this.triggerPreviewUpdate(!0)}async _save(t,e,i,n){const o=this._edit;if(!o)return;o.saving=!0,o.error="",this.triggerPreviewUpdate(!0);const a=Object.assign({},e),s=d(o.blocks);for(const t of i)a[t]=s.map(t=>Object.assign({},t));try{await u.save(t,a),this._edit=null}catch(t){const e=String((null==t?void 0:t.message)||t||"");o.error=/unauthor|admin/i.test(e)?(0,r.kg)("editor.scheduler.need_admin",n,"Only Home Assistant admins can change schedules."):e||(0,r.kg)("editor.scheduler.save_failed",n,"Could not save the schedule."),o.saving=!1}this.triggerPreviewUpdate(!0)}_renderEditor(t,e,i){const o=this._edit,a=()=>this.triggerPreviewUpdate(!0),d=["monday","tuesday","wednesday","thursday","friday"],u=d.includes(o.day);return n.qy`<div class="uc-sch-editor uc-sch-ctl" @click=${t=>t.stopPropagation()}>
      <div class="uc-kit-section-label">
        ${(0,r.kg)("editor.scheduler.editing",i,"Editing {day}").replace("{day}",this._dayLabel(o.day,i))}
      </div>
      ${o.blocks.length?o.blocks.map((t,e)=>n.qy`<div class="uc-sch-block-row">
              <input
                type="time"
                class="uc-kit-input"
                aria-label=${(0,r.kg)("editor.scheduler.from",i,"From")}
                .value=${l(c(t.from),!1)}
                @change=${e=>{t.from=`${e.target.value}:00`,a()}}
              />
              <span class="uc-kit-muted">–</span>
              <input
                type="time"
                class="uc-kit-input"
                aria-label=${(0,r.kg)("editor.scheduler.to",i,"To")}
                .value=${l(c(t.to)%1440,!1)}
                @change=${e=>{t.to=`${e.target.value}:00`,a()}}
              />
              <button
                class="uc-kit-btn round"
                aria-label=${(0,r.kg)("editor.uc_kit.remove",i,"Remove")}
                @click=${()=>{o.blocks.splice(e,1),a()}}
              >
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>`):n.qy`<div class="uc-kit-muted" style="margin:4px 0 8px;">${(0,r.kg)("editor.scheduler.day_off",i,"Off all day")}</div>`}
      <div class="uc-kit-row" style="margin-top:6px;">
        <button
          class="uc-kit-btn"
          @click=${()=>{const t=o.blocks[o.blocks.length-1],e=t?Math.min(1380,c(t.to)+60):420;o.blocks.push({from:l(e),to:l(Math.min(1440,e+120))}),a()}}
        >
          <ha-icon icon="mdi:plus"></ha-icon>${(0,r.kg)("editor.scheduler.add_time",i,"Add time")}
        </button>
      </div>
      ${o.error?n.qy`<div class="uc-sch-error">${o.error}</div>`:n.s6}
      <div class="uc-kit-row" style="margin-top:12px;">
        <button class="uc-kit-btn primary" ?disabled=${o.saving} @click=${()=>this._save(t,e,[o.day],i)}>
          ${o.saving?n.qy`<ha-icon class="uc-kit-spin" icon="mdi:loading"></ha-icon>`:n.qy`<ha-icon icon="mdi:check"></ha-icon>`}
          ${(0,r.kg)("editor.scheduler.save",i,"Save")}
        </button>
        <button
          class="uc-kit-btn"
          ?disabled=${o.saving}
          @click=${()=>this._save(t,e,u?d:["saturday","sunday"],i)}
        >
          ${u?(0,r.kg)("editor.scheduler.save_weekdays",i,"Save for all weekdays"):(0,r.kg)("editor.scheduler.save_weekend",i,"Save for the weekend")}
        </button>
        <button class="uc-kit-btn" ?disabled=${o.saving} @click=${()=>this._save(t,e,[...s],i)}>
          ${(0,r.kg)("editor.scheduler.save_every_day",i,"Every day")}
        </button>
        <button
          class="uc-kit-btn"
          @click=${()=>{this._edit=null,a()}}
        >
          ${(0,r.kg)("editor.uc_kit.cancel",i,"Cancel")}
        </button>
      </div>
    </div>`}renderPreview(t,e,i,o){var a;const d=t,p=(null===(a=null==e?void 0:e.locale)||void 0===a?void 0:a.language)||"en",g=(d.entities||[]).filter(t=>{var i;return null===(i=null==e?void 0:e.states)||void 0===i?void 0:i[t]});if(g.length&&this.kitTick(d.id,6e4),!g.length)return this.renderGradientErrorState((0,r.kg)("editor.scheduler.config_needed",p,"Pick a schedule"),(0,r.kg)("editor.scheduler.config_needed_desc",p,"Choose Schedule helpers in the General tab"),"mdi:calendar-clock");const v=(0,h.s1)(d),m=d.block_color||v.accent,k="sunday"===d.first_day?["sunday",...s.slice(0,6)]:[...s],y=function(t=new Date){const e=t.getDay();return s[(e+6)%7]}(),_=new Date,b=(60*_.getHours()+_.getMinutes())/1440*100,f=()=>this.triggerPreviewUpdate(),x=!1!==d.allow_edit&&"ha-preview"!==o,w=g.map(t=>{var i,o;const a=e.states[t],s="on"===(null==a?void 0:a.state),g=u.itemFor(e,t,f),_=(null===(i=null==a?void 0:a.attributes)||void 0===i?void 0:i.next_event)?new Date(String(a.attributes.next_event)):null,w=this._edit&&this._edit.moduleId===d.id&&this._edit.entityId===t;return n.qy`<div class="uc-sch-schedule">
        <div class="uc-kit-head" style="margin-bottom:8px;">
          <button
            class="uc-sch-name uc-sch-ctl"
            @click=${e=>{e.stopPropagation(),(0,h.Sw)(e.currentTarget,t)}}
          >
            <ha-icon icon=${String((null===(o=null==a?void 0:a.attributes)||void 0===o?void 0:o.icon)||"mdi:calendar-clock")} style="color:${s?m:v.secondary};"></ha-icon>
            <span class="uc-kit-title">${(0,h.Rs)(e,t)}</span>
          </button>
          <span class="uc-kit-grow"></span>
          <span class="uc-kit-chip ${s?"active":""}" style="--uc-kit-accent:${m};">
            ${s?(0,r.kg)("editor.scheduler.on",p,"On"):(0,r.kg)("editor.scheduler.off",p,"Off")}
          </span>
        </div>
        ${!1!==d.show_next_change&&_&&Number.isFinite(_.getTime())?n.qy`<div class="uc-kit-sub" style="margin:-4px 0 8px;">
              ${(s?(0,r.kg)("editor.scheduler.turns_off",p,"Turns off {time}"):(0,r.kg)("editor.scheduler.turns_on",p,"Turns on {time}")).replace("{time}",this._nextLabel(_,e,p))}
            </div>`:n.s6}
        ${void 0===g?n.qy`<div class="uc-kit-muted"><ha-icon class="uc-kit-spin" icon="mdi:loading" style="--mdc-icon-size:16px;"></ha-icon></div>`:null===g?n.qy`<div class="uc-kit-muted">
                ${u.error?(0,r.kg)("editor.scheduler.read_only_admin",p,"The weekly times are visible to Home Assistant admins only."):(0,r.kg)("editor.scheduler.read_only_yaml",p,"This schedule is set up in YAML, so its times cannot be shown here.")}
              </div>`:n.qy`<div class="uc-sch-week">
                ${k.map(e=>{var i;const r=g[e]||[],o=w&&(null===(i=this._edit)||void 0===i?void 0:i.day)===e;return n.qy`<button
                    class="uc-sch-day uc-sch-ctl ${e===y?"today":""} ${o?"editing":""}"
                    ?disabled=${!x}
                    aria-label=${this._dayLabel(e,p)}
                    @click=${i=>{i.stopPropagation(),x&&((0,h.gK)(i.currentTarget,"selection"),this._startEdit(d.id,t,e,g))}}
                  >
                    <span class="uc-sch-label">${this._dayLabel(e,p)}</span>
                    <span class="uc-sch-track">
                      ${r.map(t=>{const e=c(t.from);let i=c(t.to);return 0===i&&(i=1440),n.qy`<span
                          class="uc-sch-block"
                          style="left:${e/1440*100}%;width:${Math.max(.6,(i-e)/1440*100)}%;background:${m};"
                          title="${l(e,!1)}–${l(i,!1)}"
                        ></span>`})}
                      ${!1!==d.show_now_line&&e===y?n.qy`<span class="uc-sch-now" style="left:${b}%;"></span>`:n.s6}
                    </span>
                  </button>`})}
                <div class="uc-sch-hours"><span></span><span>0</span><span>6</span><span>12</span><span>18</span><span>24</span></div>
              </div>
              ${w?this._renderEditor(e,g,p):n.s6}`}
      </div>`});return this.renderKitPane(t,e,i,n.qy`${d.show_title&&d.title?n.qy`<div class="uc-kit-title" style="margin-bottom:10px;">${d.title}</div>`:n.s6}
        <div style="--uc-kit-accent:${m};">${w}</div>`,{className:"uc-scheduler"})}_nextLabel(t,e,i){const n=new Date,o=t.toDateString()===n.toDateString(),a=(0,h.ei)(t,e);if(o)return(0,r.kg)("editor.scheduler.at_time",i,"at {time}").replace("{time}",a);let s;try{s=t.toLocaleDateString(i,{weekday:"long"})}catch(e){s=t.toDateString()}return`${s} ${a}`}getStyles(){return`${super.getStyles()}\n      .uc-sch-schedule + .uc-sch-schedule { margin-top:18px; padding-top:14px; border-top:1px solid var(--divider-color); }\n      .uc-sch-name { display:flex; align-items:center; gap:8px; border:none; background:none; padding:0; cursor:pointer; color:inherit; font:inherit; min-width:0; min-height:36px; }\n      .uc-sch-week { display:flex; flex-direction:column; gap:4px; }\n      .uc-sch-day { display:grid; grid-template-columns: 38px 1fr; align-items:center; gap:8px; border:none; background:none; padding:3px 0; cursor:pointer; color:inherit; font:inherit; min-height:30px; border-radius:6px; }\n      .uc-sch-day[disabled] { cursor:default; }\n      .uc-sch-day:not([disabled]):hover .uc-sch-track { outline:1px solid var(--uc-kit-accent); }\n      .uc-sch-day.editing .uc-sch-track { outline:2px solid var(--uc-kit-accent); }\n      .uc-sch-label { font-size:12px; font-weight:600; color: var(--uc-kit-secondary); text-align:left; text-transform:capitalize; }\n      .uc-sch-day.today .uc-sch-label { color: color-mix(in srgb, var(--uc-kit-accent) 60%, var(--primary-text-color)); font-weight:800; }\n      .uc-sch-track { position:relative; height:18px; border-radius:5px; background: rgba(127,127,127,.14); overflow:hidden;\n        background-image: linear-gradient(to right, transparent calc(25% - 1px), rgba(127,127,127,.25) 25%, transparent calc(25% + 1px), transparent calc(50% - 1px), rgba(127,127,127,.25) 50%, transparent calc(50% + 1px), transparent calc(75% - 1px), rgba(127,127,127,.25) 75%, transparent calc(75% + 1px)); }\n      .uc-sch-block { position:absolute; top:2px; bottom:2px; border-radius:4px; opacity:.9; }\n      .uc-sch-now { position:absolute; top:0; bottom:0; width:2px; margin-left:-1px; background: var(--error-color, #F44336); box-shadow: 0 0 4px var(--error-color, #F44336); }\n      /* Hour ticks sit straight on the card (wood grain, photos): a step toward the main text colour keeps them readable. */\n      .uc-sch-hours { display:grid; grid-template-columns: 38px 1fr 1fr 1fr 1fr 0; gap:0 8px; font-size:10px; color: color-mix(in srgb, var(--uc-kit-secondary) 45%, var(--uc-kit-text)); margin-top:2px; }\n      .uc-sch-hours span:nth-child(n+3) { margin-left:-8px; }\n      .uc-sch-editor { margin-top:12px; padding:12px; border-radius:10px; background: rgba(127,127,127,.08); cursor:default; }\n      .uc-sch-block-row { display:flex; align-items:center; gap:8px; margin-bottom:8px; }\n      .uc-sch-block-row .uc-kit-input { max-width:140px; }\n      .uc-sch-error { margin-top:8px; font-size:12px; color: var(--error-color, #F44336); }\n    `}}},7977(t,e,i){i.d(e,{L:()=>c});var n=i(2618),r=i(3307),o=i(935),a=i(585);function s(t,e){const i=t[e];return"string"==typeof i?i:""}i(3534);class c extends r.m{constructor(){super(...arguments),this.kitControlSelectors=[".uc-kit-ctl"],this._kitTicks=new Set}kitTick(t,e){this._kitTicks.has(t)||(this._kitTicks.add(t),setTimeout(()=>{this._kitTicks.delete(t),this.triggerPreviewUpdate(!1,!0)},e))}renderLookSection(t,e,i,r,a=""){const c=(n,r,o,a)=>this.renderColorField(r,o,e,s(t,n),a,t=>{i({[n]:t}),this.triggerPreviewUpdate()});return this.renderSettingsSection((0,o.kg)("editor.uc_kit.colors",r,"Colors"),(0,o.kg)("editor.uc_kit.colors_desc",r,"Leave a colour empty to follow your Home Assistant theme."),[],n.qy`
        ${c("active_color",(0,o.kg)("editor.uc_kit.active_color",r,"Accent color"),(0,o.kg)("editor.uc_kit.active_color_desc",r,"Used for active states and buttons."),"var(--primary-color)")}
        ${c("text_color",(0,o.kg)("editor.uc_kit.text_color",r,"Text color"),"","var(--primary-text-color)")}
        ${c("secondary_text_color",(0,o.kg)("editor.uc_kit.secondary_text_color",r,"Secondary text color"),"","var(--secondary-text-color)")}
        ${c("card_background_color",(0,o.kg)("editor.uc_kit.card_bg",r,"Card background"),"","var(--card-background-color)")}
        ${a}
      `)}kitColor(t,e,i,n,r,o,a){return this.renderColorField(i,n,o,s(t,e),r,t=>{a({[e]:t}),this.triggerPreviewUpdate()})}renderKitPane(t,e,i,r,o){var s,l;const d=t,u=(0,a.s1)(t),h=this.buildStyleString(this.buildDesignStyles(t,e)),p=this.getHoverEffectClass(t),g=o.entity,v=(null===(s=d.tap_action)||void 0===s?void 0:s.action)?Object.assign(Object.assign({},d.tap_action),g?{entity:g}:{}):g?{action:"more-info",entity:g}:{action:"nothing"},m=this.createGestureHandlers(t.id,{tap_action:v,hold_action:d.hold_action,double_tap_action:d.double_tap_action,entity:g||"",module:t},e,i,this.kitControlSelectors);return n.qy`
      <style>
        ${c.kitStyles()}
      </style>
      <div
        class="uc-kit-pane ${o.className} ${p}"
        data-uc-role="pane"
        style="padding:${null!==(l=o.padding)&&void 0!==l?l:"16px"};border-radius:var(--uc-r-12, 12px);background:${u.bg};color:${u.text};--uc-kit-accent:${u.accent};--uc-kit-bg:${u.bg};--uc-kit-text:${u.text};--uc-kit-secondary:${u.secondary};${h}"
        @pointerdown=${m.onPointerDown}
        @pointermove=${m.onPointerMove}
        @pointerup=${m.onPointerUp}
        @pointerleave=${m.onPointerLeave}
        @pointercancel=${m.onPointerCancel}
      >
        ${this.wrapWithAnimation(r,t,e)}
      </div>
    `}validate(t){const e=[];return t.id||e.push("Module ID is required"),t.type||e.push("Module type is required"),{valid:0===e.length,errors:e}}static kitStyles(){return"\n      .uc-kit-pane { box-sizing: border-box; position: relative; overflow: hidden; }\n      .uc-kit-pane * { box-sizing: border-box; }\n      .uc-kit-head { display:flex; align-items:center; gap:10px; min-width:0; }\n      .uc-kit-head ha-icon { --mdc-icon-size: 26px; flex-shrink:0; }\n      .uc-kit-title { font-weight:600; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color: var(--uc-kit-text); }\n      .uc-kit-sub { font-size:12px; color: var(--uc-kit-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n      .uc-kit-grow { flex:1; min-width:0; }\n      .uc-kit-btn {\n        display:inline-flex; align-items:center; justify-content:center; gap:6px;\n        min-height:40px; min-width:40px; padding:0 12px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background:transparent; color: var(--uc-kit-text);\n        font: inherit; font-size:13px; font-weight:600; cursor:pointer;\n        transition: background .15s ease, transform .1s ease, border-color .15s ease;\n        -webkit-tap-highlight-color: transparent;\n      }\n      .uc-kit-btn:hover { background: color-mix(in srgb, var(--uc-kit-accent) 10%, transparent); }\n      .uc-kit-btn:active { transform: scale(.96); }\n      .uc-kit-btn:focus-visible { outline:2px solid var(--uc-kit-accent); outline-offset:2px; }\n      .uc-kit-btn[disabled] { opacity:.45; cursor:not-allowed; }\n      .uc-kit-btn.primary { background: var(--uc-kit-accent); border-color: var(--uc-kit-accent); color: var(--text-primary-color, #fff); }\n      .uc-kit-btn.round { border-radius:50%; padding:0; width:44px; height:44px; }\n      .uc-kit-btn ha-icon { --mdc-icon-size:20px; }\n      .uc-kit-chip {\n        display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius: var(--uc-r-16, 16px);\n        font-size:12px; font-weight:600; border:1px solid var(--divider-color); color: var(--uc-kit-secondary);\n        background: transparent; white-space:nowrap;\n      }\n      .uc-kit-chip ha-icon { --mdc-icon-size:14px; }\n      button.uc-kit-chip { cursor:pointer; font-family:inherit; min-height:32px; }\n      .uc-kit-chip.active { color: color-mix(in srgb, var(--uc-kit-accent) calc(100% - var(--uc-ink-shade, 0%)), #000); border-color: var(--uc-kit-accent); background: color-mix(in srgb, var(--uc-kit-accent) 14%, transparent); }\n      .uc-kit-row { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }\n      .uc-kit-muted { color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty { display:flex; flex-direction:column; align-items:center; gap:6px; padding:18px 8px; text-align:center; color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty ha-icon { --mdc-icon-size:34px; color: var(--uc-kit-accent); opacity:.8; }\n      .uc-kit-input {\n        flex:1; min-width:0; min-height:40px; padding:8px 14px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background: var(--secondary-background-color, rgba(127,127,127,.08));\n        color: var(--uc-kit-text); font: inherit; font-size:14px; outline:none;\n      }\n      .uc-kit-input:focus { border-color: var(--uc-kit-accent); }\n      .uc-kit-section-label { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color: var(--uc-kit-secondary); margin: 12px 0 6px; }\n      @keyframes uc-kit-pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }\n      @keyframes uc-kit-spin { to { transform: rotate(360deg); } }\n      .uc-kit-spin { animation: uc-kit-spin 1s linear infinite; }\n      @media (prefers-reduced-motion: reduce) {\n        .uc-kit-pane *, .uc-kit-pane *::before, .uc-kit-pane *::after { animation: none !important; transition: none !important; }\n      }\n    "}getStyles(){return`${c.kitStyles()}\n      ${r.m.getSliderStyles()}`}}},585(t,e,i){i.d(e,{KW:()=>m,MM:()=>r,Pw:()=>p,Rs:()=>u,Sw:()=>_,UF:()=>a,Z_:()=>l,c1:()=>c,c5:()=>s,e3:()=>y,ei:()=>k,gK:()=>f,nj:()=>g,pU:()=>o,s1:()=>b,tf:()=>v,uF:()=>d,uq:()=>h});var n=i(935);function r(t){return(null==t?void 0:t.entities)||{}}function o(t,e){var i;return(null===(i=r(t)[e])||void 0===i?void 0:i.platform)||""}function a(t,e){var i;if(!t||!e)return[];const n=r(t),o=null===(i=n[e])||void 0===i?void 0:i.device_id;return o?Object.keys(n).filter(i=>{var r,a;return i!==e&&(null===(r=n[i])||void 0===r?void 0:r.device_id)===o&&!!(null===(a=t.states)||void 0===a?void 0:a[i])}):[]}function s(t,e,i,n,o=[]){if(!t)return;const s=a(t,e).filter(t=>i.includes(t.split(".")[0]||"")),c=r(t);for(const t of n){const e=s.find(e=>{var i;const n=(null===(i=c[e])||void 0===i?void 0:i.translation_key)||"";return e.toLowerCase().includes(t)||n.toLowerCase().includes(t)});if(e)return e}if(o.length){const e=s.find(e=>{var i,n;return o.includes(String((null===(n=null===(i=t.states[e])||void 0===i?void 0:i.attributes)||void 0===n?void 0:n.device_class)||""))});if(e)return e}}function c(t,e){var i;if(!t||!e)return null;const n=null===(i=t.states)||void 0===i?void 0:i[e];return n&&"unavailable"!==n.state&&"unknown"!==n.state?n.state:null}function l(t,e){const i=c(t,e);if(null===i)return null;const n=Number(String(i).replace(",","."));return Number.isFinite(n)?n:null}function d(t,e){var i,n,r;return t&&e?String((null===(r=null===(n=null===(i=t.states)||void 0===i?void 0:i[e])||void 0===n?void 0:n.attributes)||void 0===r?void 0:r.unit_of_measurement)||""):""}function u(t,e){var i,n,r;const o=null===(r=null===(n=null===(i=null==t?void 0:t.states)||void 0===i?void 0:i[e])||void 0===n?void 0:n.attributes)||void 0===r?void 0:r.friendly_name;return"string"==typeof o&&o.trim()?o.trim():(e.split(".").pop()||e).replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase())}function h(t,e=14){return t?/^#[0-9a-f]{6}$/i.test(t)?`${t}${Math.round(e/100*255).toString(16).padStart(2,"0")}`:`color-mix(in srgb, ${t} ${e}%, transparent)`:"transparent"}function p(t){return t?`color-mix(in srgb, ${t} calc(100% - var(--uc-ink-shade, 0%)), #000)`:t}function g(t,e){var i,n;if(null===t)return"var(--secondary-text-color)";const r=null!==(i=e.battery_threshold_low)&&void 0!==i?i:20,o=null!==(n=e.battery_threshold_medium)&&void 0!==n?n:50;return t<=r?e.battery_color_low||"#F44336":t<=o?e.battery_color_medium||"#FF9800":e.battery_color_high||"#4CAF50"}function v(t,e=!1){if(null===t)return"mdi:battery-unknown";const i=Math.max(10,Math.min(100,10*Math.round(t/10)));return e?i>=100?"mdi:battery-charging-100":`mdi:battery-charging-${i}`:i>=100?"mdi:battery":`mdi:battery-${i}`}function m(t,e,i=Date.now()){const r=Math.max(0,i-t),o=Math.floor(r/6e4);if(o<1)return(0,n.kg)("editor.uc_kit.just_now",e,"just now");if(o<60)return(0,n.kg)("editor.uc_kit.min_ago",e,"{n} min ago").replace("{n}",String(o));const a=Math.floor(o/60);if(a<24)return(0,n.kg)("editor.uc_kit.hours_ago",e,"{n} h ago").replace("{n}",String(a));const s=Math.floor(a/24);return(0,n.kg)("editor.uc_kit.days_ago",e,"{n} days ago").replace("{n}",String(s))}function k(t,e){var i,n;const r=String((null===(i=null==e?void 0:e.locale)||void 0===i?void 0:i.time_format)||"language"),o=(null===(n=null==e?void 0:e.locale)||void 0===n?void 0:n.language)||"en",a={hour:"numeric",minute:"2-digit"};"12"===r&&(a.hour12=!0),"24"===r&&(a.hour12=!1);try{return t.toLocaleTimeString(o,a)}catch(e){return t.toLocaleTimeString(void 0,a)}}function y(t){return`${t}_${Math.random().toString(36).slice(2,9)}`}function _(t,e){if(!e)return;const i=new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0});(t||window).dispatchEvent(i)}function b(t){return{accent:t.active_color||"var(--primary-color)",text:t.text_color||"var(--primary-text-color)",secondary:t.secondary_text_color||"var(--secondary-text-color)",bg:t.card_background_color||"var(--uc-pane-bg, var(--card-background-color))"}}function f(t,e="light"){const i=new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0});(t||window).dispatchEvent(i)}},3488(t,e,i){i.d(e,{SB:()=>c,b5:()=>s,gf:()=>a});var n=i(2618),r=i(378),o=i(935);function a(t){var e,i,n,o;if(!t)return!1;try{const a=r.xd.checkIntegrationAuth(t);if("pro"===(null===(e=null==a?void 0:a.subscription)||void 0===e?void 0:e.tier)&&"active"===(null===(i=null==a?void 0:a.subscription)||void 0===i?void 0:i.status))return!0;if(r.xd.isAuthenticated()){const t=r.xd.getCurrentUser();if("pro"===(null===(n=null==t?void 0:t.subscription)||void 0===n?void 0:n.tier)&&"active"===(null===(o=null==t?void 0:t.subscription)||void 0===o?void 0:o.status))return!0}}catch(t){return!1}return!1}function s(t,e,i){const r=function(t,e){const i=t||function(){var t;try{return null===(t=document.querySelector("home-assistant"))||void 0===t?void 0:t.hass}catch(t){return}}();if(!(null==i?void 0:i.states))return null;const n=i.states["sensor.ultra_card_pro_cloud_authentication_status"];if(!n)return(0,o.kg)("editor.pro.status_not_installed",e,"Already have Pro? Install Ultra Card Connect and sign in to unlock it here.");const r=n.attributes||{};return"unavailable"===n.state||"unknown"===n.state?(0,o.kg)("editor.pro.status_unreachable",e,"Ultra Card Connect can't reach ultracard.io right now. If you have Pro, it unlocks again when the connection is back."):"connected"===n.state&&r.authenticated?"pro"===r.subscription_tier&&r.subscription_status&&"active"!==r.subscription_status?(0,o.kg)("editor.pro.status_inactive",e,"Your Pro subscription is {status}. Renew it on ultracard.io to unlock this.").replace("{status}",String(r.subscription_status)):null:r.needs_reauth?(0,o.kg)("editor.pro.status_reauth",e,"Ultra Card Connect needs you to sign in again (Settings → Devices & services → Ultra Card Connect)."):(0,o.kg)("editor.pro.status_signed_out",e,"Already have Pro? Sign in to Ultra Card Connect from the Ultra Card Hub in the sidebar.")}(i,t);return n.qy`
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
        ${(0,o.kg)("editor.pro.feature_locked",t,"Pro Feature")}
      </div>
      <div
        style="font-size: 14px; color: var(--secondary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5;"
      >
        ${e}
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
        ${(0,o.kg)("editor.pro.upgrade_button",t,"Upgrade to Pro")}
      </a>
    </div>
  `}function c(t,e){return n.qy`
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
          ${(0,o.kg)("editor.pro.feature_locked",t,"Pro Feature")}
        </div>
      </div>
    </div>
  `}}};