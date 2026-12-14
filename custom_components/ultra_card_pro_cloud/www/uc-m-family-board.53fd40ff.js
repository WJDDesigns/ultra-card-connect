export const __webpack_esm_ids__=[6258];export const __webpack_esm_modules__={8701(t,e,i){i.d(e,{UltraFamilyBoardModule:()=>k});var o=i(2618),n=i(935),r=i(3488),a=i(7977),s=i(3820);const c="family_board",d=["#FFF59D","#FFCC80","#A5D6A7","#90CAF9","#F48FB1","#CE93D8"];function l(t){return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function u(t){return new Date(t.getFullYear(),t.getMonth(),t.getDate())}function p(t,e="monday"){const i=t.getDay(),o="sunday"===e?i:(i+6)%7,n=u(t);return n.setDate(n.getDate()-o),n}function h(t){const e={notes:[],chores:[],meals:[]};for(const i of t){const t=i.payload;t&&"object"==typeof t&&("note"===t.kind&&"string"==typeof t.text?e.notes.push(Object.assign(Object.assign({},t),{uid:i.uid})):"chore"===t.kind?e.chores.push(Object.assign(Object.assign({},t),{title:t.title||i.summary,points:Number.isFinite(Number(t.points))?Number(t.points):0,repeat:"daily"===t.repeat||"weekly"===t.repeat?t.repeat:"none",done:Array.isArray(t.done)?t.done:[],uid:i.uid,completed:"completed"===i.status})):"meal"===t.kind&&"string"==typeof t.date&&e.meals.push(Object.assign(Object.assign({},t),{uid:i.uid})))}return e.notes.sort((t,e)=>Number(!!e.pinned)-Number(!!t.pinned)||Date.parse(e.at)-Date.parse(t.at)),e}function g(t){const e=t.done||[];let i=null;for(const t of e)(!i||Date.parse(t.at)>Date.parse(i.at))&&(i=t);return i}function b(t,e,i="monday"){if("none"===t.repeat)return!!t.completed||(t.done||[]).length>0;const o=g(t);return!!o&&Date.parse(o.at)>=("daily"===t.repeat?u(e).getTime():p(e,i).getTime())}const v=new class{load(t,e,i){return s.N2.getRecords(t,e,c,i).then(h)}addNote(t,e,i,o,n){const r={kind:"note",text:i,color:o,at:(new Date).toISOString()};return n&&(r.by=n),s.N2.addRecord(t,e,c,`📌 ${i.slice(0,60)}`,r)}addChore(t,e,i){const o=Object.assign(Object.assign({kind:"chore"},i),{done:[]});return s.N2.addRecord(t,e,c,`🧹 ${i.title}`,o)}async completeChore(t,e,i,o,n=new Date){const r=function(t,e){const i=e.getTime()-1296e6;return t.filter(t=>Date.parse(t.at)>=i).slice(-60)}([...i.done||[],{by:o,at:n.toISOString()}],n);await s.N2.patchRecord(t,e,c,i.uid,{payload:{done:r},status:"none"===i.repeat?"completed":"needs_action"})}async undoChore(t,e,i){const o=[...i.done||[]],n=g(i),r=n?o.filter(t=>t!==n):o;await s.N2.patchRecord(t,e,c,i.uid,{payload:{done:r},status:"needs_action"})}async setMeal(t,e,i,o,n){if(n&&!o.trim())return s.N2.removeRecord(t,e,n.uid);if(n)return s.N2.patchRecord(t,e,c,n.uid,{summary:`🍽️ ${i}: ${o}`,payload:{text:o}});if(!o.trim())return;const r={kind:"meal",date:i,text:o};return s.N2.addRecord(t,e,c,`🍽️ ${i}: ${o}`,r)}togglePin(t,e,i){return s.N2.patchRecord(t,e,c,i.uid,{payload:{pinned:!i.pinned}})}remove(t,e,i){return s.N2.removeRecord(t,e,i)}};var f=i(585);const m=["notes","chores","meals"],y={notes:"mdi:note-multiple-outline",chores:"mdi:broom",meals:"mdi:silverware-fork-knife"};class k extends a.L{constructor(){super(...arguments),this.metadata={type:"family_board",title:"Family Board",description:"The fridge door for your dashboard: notes, chores with points and a weekly leaderboard, and the meal plan",author:"WJD Designs",version:"1.0.0",icon:"mdi:account-group",category:"interactive",tags:["pro","premium","family","chores","notes","meals","meal plan","kids","points","leaderboard","wall tablet"]},this._ui=new Map,this._data=new Map}createDefault(t,e){const i=Object.keys((null==e?void 0:e.states)||{}).find(t=>t.startsWith("todo.")&&/family|board|house/.test(t))||"";return{id:t||this.generateId("family_board"),type:"family_board",title:"",show_title:!0,todo_entity:i,people:[],sections:[...m],default_section:"notes",default_points:5,week_starts:"monday",tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}renderGeneralTab(t,e,i,a){var s,c;const d=t,l=(null===(s=null==e?void 0:e.locale)||void 0===s?void 0:s.language)||"en";if(!(0,r.gf)(e))return(0,r.b5)(l,(0,n.kg)("editor.family_board.pro_description",l,"Family Board is a Pro feature: shared notes, chores with points and a weekly meal plan, synced through a Home Assistant to-do list."));const u=t=>{a(t),this.triggerPreviewUpdate()},p=d.sections&&d.sections.length?d.sections:m,h=t=>(0,n.kg)(`editor.family_board.tab_${t}`,l,t.charAt(0).toUpperCase()+t.slice(1));return o.qy`
      ${this.injectUcFormStyles()}
      <div class="module-general-settings">
        ${this.renderFieldSection((0,n.kg)("editor.family_board.todo_entity",l,"To-do list"),(0,n.kg)("editor.family_board.todo_entity_desc",l,'The board is saved in this list. Create one in Settings > Devices & services > Add integration > Local To-do, for example "Family board".'),e,{todo_entity:d.todo_entity||""},[{name:"todo_entity",selector:{entity:{domain:"todo"}}}],t=>{var e,i;return u({todo_entity:null!==(i=null===(e=t.detail.value)||void 0===e?void 0:e.todo_entity)&&void 0!==i?i:""})})}
        ${this.renderChipListField((0,n.kg)("editor.family_board.people",l,"People"),(0,n.kg)("editor.family_board.people_desc",l,"Leave empty to include everyone in Home Assistant."),e,d.people||[],t=>u({people:t}),{mode:"entity",entityDomains:["person"]})}
        ${this.renderChipListField((0,n.kg)("editor.family_board.sections",l,"Tabs"),"",e,p,t=>u({sections:t}),{mode:"select",selectOptions:m.filter(t=>!p.includes(t)).map(t=>({value:t,label:h(t)})),selectAddLabel:(0,n.kg)("editor.right_now.add_watch",l,"Add")})}
        ${this.renderSegmentedField((0,n.kg)("editor.family_board.default_section",l,"Opens on"),"",d.default_section&&p.includes(d.default_section)?d.default_section:p[0]||"notes",p.map(t=>({value:t,label:h(t)})),t=>u({default_section:t}))}
        ${this.renderSettingsSection((0,n.kg)("editor.family_board.chores_section",l,"Chores"),"",[],o.qy`
            ${this.renderSliderField((0,n.kg)("editor.family_board.default_points",l,"Points for a new chore"),"",null!==(c=d.default_points)&&void 0!==c?c:5,5,0,50,1,t=>u({default_points:t}),"")}
            ${this.renderSegmentedField((0,n.kg)("editor.family_board.week_starts",l,"Week starts on"),(0,n.kg)("editor.family_board.week_starts_desc",l,"The leaderboard and meal plan reset at the start of each week."),d.week_starts||"monday",[{value:"monday",label:(0,n.kg)("editor.family_board.monday",l,"Monday")},{value:"sunday",label:(0,n.kg)("editor.family_board.sunday",l,"Sunday")}],t=>u({week_starts:t}))}
          `)}
        ${this.renderSettingsSection((0,n.kg)("editor.family_board.display_section",l,"Display"),"",[{title:(0,n.kg)("editor.family_board.show_title",l,"Show title"),description:"",hass:e,data:{show_title:!1!==d.show_title},schema:[this.booleanField("show_title")],onChange:t=>{var e;return u({show_title:null===(e=t.detail.value)||void 0===e?void 0:e.show_title})}},{title:(0,n.kg)("editor.family_board.title",l,"Title"),description:"",hass:e,data:{title:d.title||""},schema:[this.textField("title")],onChange:t=>{var e,i;return u({title:null!==(i=null===(e=t.detail.value)||void 0===e?void 0:e.title)&&void 0!==i?i:""})}}])}
        ${this.renderLookSection(d,e,a,l)}
      </div>
    `}_state(t){var e;let i=this._ui.get(t.id);return i||(i={noteDraft:"",noteColor:d[0]||"#FFF59D",noteBy:"",choreDraft:"",chorePoints:null!==(e=t.default_points)&&void 0!==e?e:5,choreRepeat:"weekly",choreAssignee:"",adding:!1,pickFor:null,mealEdit:null,mealDraft:"",busy:!1},this._ui.set(t.id,i)),i}_load(t,e,i=!1){let o=this._data.get(e);if(o||(o={board:null,loading:!1,error:!1},this._data.set(e,o)),(i||!o.board)&&!o.loading){o.loading=!0;const i=o;v.load(t,e,()=>{this._load(t,e,!0)}).then(t=>{i.board=t,i.error=!1}).catch(()=>{i.error=!0}).finally(()=>{i.loading=!1,this.triggerPreviewUpdate(!0,!0)})}return o}async _do(t,e,i,o){i.busy=!0,this.triggerPreviewUpdate(!0,!0);try{await o()}catch(t){console.warn("[Ultra Card] Family Board update failed",t)}finally{i.busy=!1,this._load(t,e,!0)}}_avatar(t,e,i=32,n="var(--uc-kit-accent)"){var r,a,s;const c=null===(s=null===(a=null===(r=null==t?void 0:t.states)||void 0===r?void 0:r[e])||void 0===a?void 0:a.attributes)||void 0===s?void 0:s.entity_picture,d=(0,f.Rs)(t,e);return c?o.qy`<img class="uc-fb-avatar" style="width:${i}px;height:${i}px;" src=${c} alt=${d} title=${d} />`:o.qy`<span
          class="uc-fb-avatar"
          style="width:${i}px;height:${i}px;background:${n};font-size:${Math.round(.4*i)}px;"
          title=${d}
          >${function(t){var e,i;const o=t.trim().split(/\s+/).filter(Boolean);return(((null===(e=o[0])||void 0===e?void 0:e[0])||"")+(o.length>1&&(null===(i=o[o.length-1])||void 0===i?void 0:i[0])||"")).toUpperCase()||"?"}(d)}</span
        >`}_input(t,e,i,n){return o.qy`<input
      class="uc-kit-input uc-kit-ctl"
      .value=${t}
      placeholder=${e}
      @click=${t=>t.stopPropagation()}
      @keydown=${t=>{t.stopPropagation(),"Enter"===t.key&&n()}}
      @input=${t=>i(t.target.value)}
    />`}_renderNotes(t,e,i,r,a,s){const c=t.todo_entity,l=t.note_colors&&t.note_colors.length?t.note_colors:d,u=()=>{const t=r.noteDraft.trim();t&&(r.noteDraft="",this._do(e,c,r,()=>v.addNote(e,c,t,r.noteColor,r.noteBy||void 0)))};return o.qy`
      <div class="uc-fb-compose">
        ${this._input(r.noteDraft,(0,n.kg)("editor.family_board.note_placeholder",s,"Write a note..."),t=>r.noteDraft=t,u)}
        <button class="uc-kit-btn primary round uc-kit-ctl" ?disabled=${r.busy} @click=${t=>(t.stopPropagation(),u())}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </button>
      </div>
      <div class="uc-kit-row uc-fb-pickers">
        ${l.map(t=>o.qy`<button
            class="uc-fb-swatch uc-kit-ctl ${r.noteColor===t?"active":""}"
            style="background:${t};"
            aria-label=${t}
            @click=${e=>{e.stopPropagation(),r.noteColor=t,this.triggerPreviewUpdate(!0,!0)}}
          ></button>`)}
        <span class="uc-kit-grow"></span>
        ${a.map(t=>o.qy`<button
            class="uc-fb-person uc-kit-ctl ${r.noteBy===t?"active":""}"
            @click=${e=>{e.stopPropagation(),r.noteBy=r.noteBy===t?"":t,this.triggerPreviewUpdate(!0,!0)}}
          >
            ${this._avatar(e,t,24)}
          </button>`)}
      </div>
      ${i.notes.length?o.qy`<div class="uc-fb-notes">
            ${i.notes.map(t=>o.qy`<div class="uc-fb-note" style="background:${t.color||l[0]};">
                <div class="uc-fb-note-text">${t.text}</div>
                <div class="uc-fb-note-foot">
                  ${t.by?this._avatar(e,t.by,20):o.s6}
                  <span>${(0,f.KW)(Date.parse(t.at),s)}</span>
                  <span class="uc-kit-grow"></span>
                  <button
                    class="uc-fb-icon-btn uc-kit-ctl ${t.pinned?"on":""}"
                    title=${(0,n.kg)("editor.family_board.pin",s,"Pin")}
                    @click=${i=>{i.stopPropagation(),this._do(e,c,r,()=>v.togglePin(e,c,t))}}
                  >
                    <ha-icon icon=${t.pinned?"mdi:pin":"mdi:pin-outline"}></ha-icon>
                  </button>
                  <button
                    class="uc-fb-icon-btn uc-kit-ctl"
                    title=${(0,n.kg)("editor.uc_kit.remove",s,"Remove")}
                    @click=${i=>{i.stopPropagation(),this._do(e,c,r,()=>v.remove(e,c,t.uid))}}
                  >
                    <ha-icon icon="mdi:close"></ha-icon>
                  </button>
                </div>
              </div>`)}
          </div>`:o.qy`<div class="uc-kit-empty">
            <ha-icon icon="mdi:note-outline"></ha-icon>${(0,n.kg)("editor.family_board.no_notes",s,"No notes yet")}
          </div>`}
    `}_renderChores(t,e,i,r,a,s){const c=t.todo_entity,d=new Date,l=t.week_starts||"monday",u=(0,f.s1)(t),h=function(t,e,i,o="monday"){const n=p(i,o).getTime(),r=new Map(e.map(t=>[t,{person:t,points:0,count:0}]));for(const e of t)for(const t of e.done||[]){if(!t.by||Date.parse(t.at)<n)continue;const i=r.get(t.by)||{person:t.by,points:0,count:0};i.points+=Number(e.points)||0,i.count+=1,r.set(t.by,i)}return[...r.values()].sort((t,e)=>e.points-t.points||e.count-t.count)}(i.chores,a,d,l),m=h[0]&&h[0].points>0?h[0].person:null,y=(t,i)=>{r.pickFor=null,this._do(e,c,r,()=>v.completeChore(e,c,t,i))},k=()=>{const t=r.choreDraft.trim();t&&(r.choreDraft="",r.adding=!1,this._do(e,c,r,()=>v.addChore(e,c,{title:t,points:r.chorePoints,repeat:r.choreRepeat,assignee:r.choreAssignee||void 0})))},_=[...i.chores].filter(t=>{var e;return!("none"===t.repeat&&b(t,d,l)&&Date.now()-Date.parse((null===(e=g(t))||void 0===e?void 0:e.at)||"0")>864e5)}).sort((t,e)=>Number(b(t,d,l))-Number(b(e,d,l))||e.points-t.points),x=t=>"daily"===t?(0,n.kg)("editor.family_board.daily",s,"Daily"):"weekly"===t?(0,n.kg)("editor.family_board.weekly",s,"Weekly"):(0,n.kg)("editor.family_board.once",s,"Once");return o.qy`
      ${a.length?o.qy`<div class="uc-fb-leaders">
            ${h.map(t=>o.qy`<div class="uc-fb-leader ${t.person===m?"top":""}">
                <div class="uc-fb-leader-pic">
                  ${this._avatar(e,t.person,40)}
                  ${t.person===m?o.qy`<ha-icon class="uc-fb-crown" icon="mdi:crown"></ha-icon>`:o.s6}
                </div>
                <div class="uc-fb-leader-pts">${t.points}</div>
                <div class="uc-kit-sub">${(0,f.Rs)(e,t.person).split(" ")[0]}</div>
              </div>`)}
          </div>`:o.s6}
      <div class="uc-fb-chores">
        ${_.map(t=>{const i=b(t,d,l),p=g(t);return o.qy`<div class="uc-fb-chore ${i?"done":""}">
            <button
              class="uc-fb-check uc-kit-ctl"
              ?disabled=${r.busy}
              aria-label=${t.title}
              @click=${o=>{o.stopPropagation(),(0,f.gK)(o.currentTarget,"light"),i?this._do(e,c,r,()=>v.undoChore(e,c,t)):t.assignee||a.length<=1?y(t,t.assignee||a[0]||""):(r.pickFor=r.pickFor===t.uid?null:t.uid,this.triggerPreviewUpdate(!0,!0))}}
            >
              <ha-icon icon=${i?"mdi:check-circle":"mdi:checkbox-blank-circle-outline"}></ha-icon>
            </button>
            <div class="uc-kit-grow">
              <div class="uc-fb-chore-title">${t.title}</div>
              <div class="uc-kit-sub">
                ${x(t.repeat)}${i&&(null==p?void 0:p.by)?o.qy` · ${(0,n.kg)("editor.family_board.done_by",s,"Done by {name}").replace("{name}",(0,f.Rs)(e,p.by).split(" ")[0]||"")}`:o.s6}
              </div>
            </div>
            ${t.assignee?this._avatar(e,t.assignee,26):o.s6}
            <span class="uc-fb-points" style="background:${(0,f.uq)(u.accent,16)};color:${u.accent};">+${t.points}</span>
            <button
              class="uc-fb-icon-btn uc-kit-ctl"
              title=${(0,n.kg)("editor.uc_kit.remove",s,"Remove")}
              @click=${i=>{i.stopPropagation(),this._do(e,c,r,()=>v.remove(e,c,t.uid))}}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          ${r.pickFor===t.uid?o.qy`<div class="uc-fb-who">
                <span class="uc-kit-sub">${(0,n.kg)("editor.family_board.who_did_it",s,"Who did it?")}</span>
                ${a.map(i=>o.qy`<button class="uc-fb-person uc-kit-ctl" @click=${e=>(e.stopPropagation(),y(t,i))}>
                    ${this._avatar(e,i,30)}
                  </button>`)}
              </div>`:o.s6}`})}
        ${_.length?o.s6:o.qy`<div class="uc-kit-empty">
              <ha-icon icon="mdi:broom"></ha-icon>${(0,n.kg)("editor.family_board.no_chores",s,"No chores yet")}
            </div>`}
      </div>
      ${r.adding?o.qy`<div class="uc-fb-add">
            <div class="uc-fb-compose">
              ${this._input(r.choreDraft,(0,n.kg)("editor.family_board.chore_placeholder",s,"Chore, e.g. Empty the dishwasher"),t=>r.choreDraft=t,k)}
            </div>
            <div class="uc-kit-row">
              ${["once","daily","weekly"].map(t=>{const e="once"===t?"none":t;return o.qy`<button
                  class="uc-kit-chip uc-kit-ctl ${r.choreRepeat===e?"active":""}"
                  @click=${t=>{t.stopPropagation(),r.choreRepeat=e,this.triggerPreviewUpdate(!0,!0)}}
                >
                  ${x(e)}
                </button>`})}
              <span class="uc-kit-grow"></span>
              <button
                class="uc-fb-icon-btn uc-kit-ctl"
                @click=${t=>{t.stopPropagation(),r.chorePoints=Math.max(0,r.chorePoints-1),this.triggerPreviewUpdate(!0,!0)}}
              >
                <ha-icon icon="mdi:minus"></ha-icon>
              </button>
              <span class="uc-fb-points" style="background:${(0,f.uq)(u.accent,16)};color:${u.accent};">+${r.chorePoints}</span>
              <button
                class="uc-fb-icon-btn uc-kit-ctl"
                @click=${t=>{t.stopPropagation(),r.chorePoints=Math.min(99,r.chorePoints+1),this.triggerPreviewUpdate(!0,!0)}}
              >
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
            </div>
            ${a.length>1?o.qy`<div class="uc-kit-row">
                  <span class="uc-kit-sub">${(0,n.kg)("editor.family_board.for",s,"For")}</span>
                  ${a.map(t=>o.qy`<button
                      class="uc-fb-person uc-kit-ctl ${r.choreAssignee===t?"active":""}"
                      @click=${e=>{e.stopPropagation(),r.choreAssignee=r.choreAssignee===t?"":t,this.triggerPreviewUpdate(!0,!0)}}
                    >
                      ${this._avatar(e,t,26)}
                    </button>`)}
                  <span class="uc-kit-sub">${r.choreAssignee?"":(0,n.kg)("editor.family_board.anyone",s,"Anyone")}</span>
                </div>`:o.s6}
            <div class="uc-kit-row" style="justify-content:flex-end;">
              <button
                class="uc-kit-btn uc-kit-ctl"
                @click=${t=>{t.stopPropagation(),r.adding=!1,this.triggerPreviewUpdate(!0,!0)}}
              >
                ${(0,n.kg)("editor.family_board.cancel",s,"Cancel")}
              </button>
              <button class="uc-kit-btn primary uc-kit-ctl" ?disabled=${r.busy} @click=${t=>(t.stopPropagation(),k())}>
                <ha-icon icon="mdi:plus"></ha-icon>${(0,n.kg)("editor.family_board.add_chore",s,"Add chore")}
              </button>
            </div>
          </div>`:o.qy`<button
            class="uc-kit-btn uc-kit-ctl"
            style="margin-top:8px;"
            @click=${e=>{var i;e.stopPropagation(),r.adding=!0,r.chorePoints=null!==(i=t.default_points)&&void 0!==i?i:r.chorePoints,this.triggerPreviewUpdate(!0,!0)}}
          >
            <ha-icon icon="mdi:plus"></ha-icon>${(0,n.kg)("editor.family_board.add_chore",s,"Add chore")}
          </button>`}
    `}_renderMeals(t,e,i,r,a){const s=t.todo_entity,c=l(new Date),d=(u=p(new Date,t.week_starts||"monday"),Array.from({length:7},(t,e)=>{const i=new Date(u);return i.setDate(u.getDate()+e),i}));var u;const h=new Intl.DateTimeFormat(a,{weekday:"short"}),g=t=>{const o=i.meals.find(e=>e.date===t),n=r.mealDraft.trim();r.mealEdit=null,((null==o?void 0:o.text)||"")!==n?this._do(e,s,r,()=>v.setMeal(e,s,t,n,o)):this.triggerPreviewUpdate(!0,!0)};return o.qy`<div class="uc-fb-meals">
      ${d.map(t=>{const e=l(t),s=i.meals.find(t=>t.date===e),d=r.mealEdit===e;return o.qy`<div class="uc-fb-meal ${e===c?"today":""}">
          <div class="uc-fb-meal-day">
            <div>${h.format(t)}</div>
            <div class="uc-fb-meal-date">${t.getDate()}</div>
          </div>
          ${d?o.qy`<div class="uc-fb-compose uc-kit-grow">
                ${this._input(r.mealDraft,(0,n.kg)("editor.family_board.meal_placeholder",a,"What's for dinner?"),t=>r.mealDraft=t,()=>g(e))}
                <button class="uc-kit-btn primary round uc-kit-ctl" @click=${t=>(t.stopPropagation(),g(e))}>
                  <ha-icon icon="mdi:check"></ha-icon>
                </button>
              </div>`:o.qy`<button
                class="uc-fb-meal-text uc-kit-ctl uc-kit-grow ${s?"":"empty"}"
                @click=${t=>{t.stopPropagation(),r.mealEdit=e,r.mealDraft=(null==s?void 0:s.text)||"",this.triggerPreviewUpdate(!0,!0)}}
              >
                ${(null==s?void 0:s.text)||(0,n.kg)("editor.family_board.add_meal",a,"Add a meal")}
              </button>`}
        </div>`})}
    </div>`}renderPreview(t,e,i,r){var a,s;const c=t,d=(null===(a=null==e?void 0:e.locale)||void 0===a?void 0:a.language)||"en",l=(0,f.s1)(c),u=(c.sections&&c.sections.length?c.sections:m).filter(t=>m.includes(t)),p=this._state(c),h=p.tab&&u.includes(p.tab)?p.tab:c.default_section&&u.includes(c.default_section)?c.default_section:u[0]||"notes",g=function(t,e){return(e&&e.length?e:Object.keys((null==t?void 0:t.states)||{}).filter(t=>t.startsWith("person."))).filter(e=>{var i;return null===(i=null==t?void 0:t.states)||void 0===i?void 0:i[e]})}(e,c.people),b=o.qy`<div class="uc-kit-head" style="margin-bottom:10px;flex-wrap:wrap;">
      ${!1!==c.show_title?o.qy`<ha-icon icon="mdi:account-group" style="color:${l.accent};"></ha-icon>
            <div class="uc-kit-title">${c.title||(0,n.kg)("editor.family_board.default_title",d,"Family Board")}</div>`:o.s6}
      <div class="uc-kit-grow"></div>
      ${u.length>1?o.qy`<div class="uc-kit-row" style="gap:6px;">
            ${u.map(t=>o.qy`<button
                class="uc-kit-chip uc-kit-ctl ${t===h?"active":""}"
                @click=${e=>{e.stopPropagation(),p.tab=t,p.pickFor=null,p.mealEdit=null,this.triggerPreviewUpdate(!0,!0)}}
              >
                <ha-icon icon=${y[t]}></ha-icon>${(0,n.kg)(`editor.family_board.tab_${t}`,d,t.charAt(0).toUpperCase()+t.slice(1))}
              </button>`)}
          </div>`:o.s6}
    </div>`,v=c.todo_entity;if(!v||!(null===(s=null==e?void 0:e.states)||void 0===s?void 0:s[v]))return this.renderKitPane(t,e,i,o.qy`${b}<div class="uc-kit-empty">
          <ha-icon icon="mdi:format-list-checks"></ha-icon>
          ${(0,n.kg)("editor.family_board.pick_todo",d,"Pick a to-do list in the General tab to save the board")}
        </div>`,{className:"uc-family-board"});const k=this._load(e,v),_=k.board?"chores"===h?this._renderChores(c,e,k.board,p,g,d):"meals"===h?this._renderMeals(c,e,k.board,p,d):this._renderNotes(c,e,k.board,p,g,d):o.qy`<div class="uc-kit-empty">
          <ha-icon class=${k.error?"":"uc-kit-spin"} icon=${k.error?"mdi:alert-circle-outline":"mdi:loading"}></ha-icon>
          ${k.error?(0,n.kg)("editor.family_board.load_error",d,"Could not read the to-do list"):""}
        </div>`;return this.renderKitPane(t,e,i,o.qy`${b}${_}`,{className:"uc-family-board"})}getStyles(){return`${super.getStyles()}\n      .uc-fb-avatar { display:inline-flex; align-items:center; justify-content:center; border-radius:50%; object-fit:cover; color:var(--text-primary-color, #fff); font-weight:600; flex-shrink:0; }\n      .uc-fb-compose { display:flex; gap:8px; align-items:center; }\n      .uc-fb-compose .uc-kit-input { flex:1; min-width:0; }\n      .uc-fb-pickers { margin:8px 0 10px; gap:6px; padding:2px; }\n      .uc-fb-swatch { width:24px; height:24px; border-radius:50%; border:2px solid transparent; cursor:pointer; padding:0; }\n      .uc-fb-swatch.active { border-color:var(--uc-kit-text); transform:scale(1.1); }\n      .uc-fb-person { background:none; border:2px solid transparent; border-radius:50%; padding:1px; cursor:pointer; display:inline-flex; }\n      .uc-fb-person.active { border-color:var(--uc-kit-accent); }\n      .uc-fb-notes { display:grid; grid-template-columns:repeat(auto-fill, minmax(140px, 1fr)); gap:10px; padding:2px; }\n      .uc-fb-note { color:#3a3a3a; border-radius:4px 4px 14px 4px; padding:10px 10px 6px; box-shadow:0 2px 6px rgba(0,0,0,0.15); display:flex; flex-direction:column; min-height:90px; transform:rotate(-0.6deg); }\n      .uc-fb-note:nth-child(2n) { transform:rotate(0.7deg); }\n      .uc-fb-note-text { flex:1; font-size:14px; line-height:1.35; white-space:pre-wrap; word-break:break-word; }\n      .uc-fb-note-foot { display:flex; align-items:center; gap:4px; font-size:11px; color:color-mix(in srgb, currentColor 75%, transparent); margin-top:6px; }\n      .uc-fb-icon-btn { background:none; border:none; color:inherit; cursor:pointer; padding:2px; display:inline-flex; border-radius:50%; min-width:28px; min-height:28px; align-items:center; justify-content:center; }\n      .uc-fb-icon-btn ha-icon { --mdc-icon-size:16px; }\n      .uc-fb-icon-btn.on { color:var(--uc-kit-accent); }\n      .uc-fb-leaders { display:flex; gap:14px; overflow-x:auto; padding:2px 2px 10px; margin-bottom:6px; border-bottom:1px solid var(--divider-color, rgba(127,127,127,0.2)); }\n      .uc-fb-leader { display:flex; flex-direction:column; align-items:center; min-width:52px; }\n      .uc-fb-leader-pic { position:relative; }\n      .uc-fb-leader.top .uc-fb-avatar { box-shadow:0 0 0 2px #FFC107; }\n      .uc-fb-crown { position:absolute; top:-12px; left:50%; transform:translateX(-50%) rotate(-12deg); color:#FFC107; --mdc-icon-size:18px; }\n      .uc-fb-leader-pts { font-weight:700; font-size:15px; margin-top:4px; }\n      .uc-fb-chores { display:flex; flex-direction:column; gap:4px; }\n      .uc-fb-chore { display:flex; align-items:center; gap:8px; min-height:44px; padding:2px 0; }\n      .uc-fb-chore.done .uc-fb-chore-title { text-decoration:line-through; opacity:0.6; }\n      .uc-fb-chore-title { font-size:14px; font-weight:500; }\n      .uc-fb-check { background:none; border:none; cursor:pointer; color:var(--uc-kit-accent); padding:4px; display:inline-flex; }\n      .uc-fb-check ha-icon { --mdc-icon-size:26px; }\n      .uc-fb-points { font-size:12px; font-weight:700; padding:2px 8px; border-radius:10px; }\n      .uc-fb-who { display:flex; align-items:center; gap:6px; padding:4px 0 8px 38px; flex-wrap:wrap; }\n      .uc-fb-add { display:flex; flex-direction:column; gap:8px; margin-top:10px; padding:10px; border-radius:12px; background:rgba(127,127,127,0.08); }\n      .uc-fb-meals { display:flex; flex-direction:column; gap:6px; }\n      .uc-fb-meal { display:flex; align-items:center; gap:10px; padding:6px 8px; border-radius:10px; }\n      .uc-fb-meal.today { background:color-mix(in srgb, var(--uc-kit-accent) 12%, transparent); }\n      .uc-fb-meal-day { width:42px; text-align:center; font-size:11px; text-transform:uppercase; color:var(--uc-kit-secondary); flex-shrink:0; }\n      .uc-fb-meal.today .uc-fb-meal-day { color:var(--uc-kit-accent); font-weight:600; }\n      .uc-fb-meal-date { font-size:17px; font-weight:600; color:var(--uc-kit-text); }\n      .uc-fb-meal.today .uc-fb-meal-date { color:var(--uc-kit-accent); }\n      .uc-fb-meal-text { background:none; border:none; color:inherit; font:inherit; font-size:14px; text-align:left; cursor:pointer; padding:8px 0; min-height:36px; }\n      .uc-fb-meal-text.empty { color:var(--uc-kit-secondary); font-style:italic; }\n    `}}},7977(t,e,i){i.d(e,{L:()=>c});var o=i(2618),n=i(3307),r=i(935),a=i(585);function s(t,e){const i=t[e];return"string"==typeof i?i:""}i(3534);class c extends n.m{constructor(){super(...arguments),this.kitControlSelectors=[".uc-kit-ctl"],this._kitTicks=new Set}kitTick(t,e){this._kitTicks.has(t)||(this._kitTicks.add(t),setTimeout(()=>{this._kitTicks.delete(t),this.triggerPreviewUpdate(!1,!0)},e))}renderLookSection(t,e,i,n,a=""){const c=(o,n,r,a)=>this.renderColorField(n,r,e,s(t,o),a,t=>{i({[o]:t}),this.triggerPreviewUpdate()});return this.renderSettingsSection((0,r.kg)("editor.uc_kit.colors",n,"Colors"),(0,r.kg)("editor.uc_kit.colors_desc",n,"Leave a colour empty to follow your Home Assistant theme."),[],o.qy`
        ${c("active_color",(0,r.kg)("editor.uc_kit.active_color",n,"Accent color"),(0,r.kg)("editor.uc_kit.active_color_desc",n,"Used for active states and buttons."),"var(--primary-color)")}
        ${c("text_color",(0,r.kg)("editor.uc_kit.text_color",n,"Text color"),"","var(--primary-text-color)")}
        ${c("secondary_text_color",(0,r.kg)("editor.uc_kit.secondary_text_color",n,"Secondary text color"),"","var(--secondary-text-color)")}
        ${c("card_background_color",(0,r.kg)("editor.uc_kit.card_bg",n,"Card background"),"","var(--card-background-color)")}
        ${a}
      `)}kitColor(t,e,i,o,n,r,a){return this.renderColorField(i,o,r,s(t,e),n,t=>{a({[e]:t}),this.triggerPreviewUpdate()})}renderKitPane(t,e,i,n,r){var s,d;const l=t,u=(0,a.s1)(t),p=this.buildStyleString(this.buildDesignStyles(t,e)),h=this.getHoverEffectClass(t),g=r.entity,b=(null===(s=l.tap_action)||void 0===s?void 0:s.action)?Object.assign(Object.assign({},l.tap_action),g?{entity:g}:{}):g?{action:"more-info",entity:g}:{action:"nothing"},v=this.createGestureHandlers(t.id,{tap_action:b,hold_action:l.hold_action,double_tap_action:l.double_tap_action,entity:g||"",module:t},e,i,this.kitControlSelectors);return o.qy`
      <style>
        ${c.kitStyles()}
      </style>
      <div
        class="uc-kit-pane ${r.className} ${h}"
        data-uc-role="pane"
        style="padding:${null!==(d=r.padding)&&void 0!==d?d:"16px"};border-radius:var(--uc-r-12, 12px);background:${u.bg};color:${u.text};--uc-kit-accent:${u.accent};--uc-kit-bg:${u.bg};--uc-kit-text:${u.text};--uc-kit-secondary:${u.secondary};${p}"
        @pointerdown=${v.onPointerDown}
        @pointermove=${v.onPointerMove}
        @pointerup=${v.onPointerUp}
        @pointerleave=${v.onPointerLeave}
        @pointercancel=${v.onPointerCancel}
      >
        ${this.wrapWithAnimation(n,t,e)}
      </div>
    `}validate(t){const e=[];return t.id||e.push("Module ID is required"),t.type||e.push("Module type is required"),{valid:0===e.length,errors:e}}static kitStyles(){return"\n      .uc-kit-pane { box-sizing: border-box; position: relative; overflow: hidden; }\n      .uc-kit-pane * { box-sizing: border-box; }\n      .uc-kit-head { display:flex; align-items:center; gap:10px; min-width:0; }\n      .uc-kit-head ha-icon { --mdc-icon-size: 26px; flex-shrink:0; }\n      .uc-kit-title { font-weight:600; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color: var(--uc-kit-text); }\n      .uc-kit-sub { font-size:12px; color: var(--uc-kit-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n      .uc-kit-grow { flex:1; min-width:0; }\n      .uc-kit-btn {\n        display:inline-flex; align-items:center; justify-content:center; gap:6px;\n        min-height:40px; min-width:40px; padding:0 12px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background:transparent; color: var(--uc-kit-text);\n        font: inherit; font-size:13px; font-weight:600; cursor:pointer;\n        transition: background .15s ease, transform .1s ease, border-color .15s ease;\n        -webkit-tap-highlight-color: transparent;\n      }\n      .uc-kit-btn:hover { background: color-mix(in srgb, var(--uc-kit-accent) 10%, transparent); }\n      .uc-kit-btn:active { transform: scale(.96); }\n      .uc-kit-btn:focus-visible { outline:2px solid var(--uc-kit-accent); outline-offset:2px; }\n      .uc-kit-btn[disabled] { opacity:.45; cursor:not-allowed; }\n      .uc-kit-btn.primary { background: var(--uc-kit-accent); border-color: var(--uc-kit-accent); color: var(--text-primary-color, #fff); }\n      .uc-kit-btn.round { border-radius:50%; padding:0; width:44px; height:44px; }\n      .uc-kit-btn ha-icon { --mdc-icon-size:20px; }\n      .uc-kit-chip {\n        display:inline-flex; align-items:center; gap:5px; padding:5px 10px; border-radius: var(--uc-r-16, 16px);\n        font-size:12px; font-weight:600; border:1px solid var(--divider-color); color: var(--uc-kit-secondary);\n        background: transparent; white-space:nowrap;\n      }\n      .uc-kit-chip ha-icon { --mdc-icon-size:14px; }\n      button.uc-kit-chip { cursor:pointer; font-family:inherit; min-height:32px; }\n      .uc-kit-chip.active { color: color-mix(in srgb, var(--uc-kit-accent) calc(100% - var(--uc-ink-shade, 0%)), #000); border-color: var(--uc-kit-accent); background: color-mix(in srgb, var(--uc-kit-accent) 14%, transparent); }\n      .uc-kit-row { display:flex; flex-wrap:wrap; gap:8px; align-items:center; }\n      .uc-kit-muted { color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty { display:flex; flex-direction:column; align-items:center; gap:6px; padding:18px 8px; text-align:center; color: var(--uc-kit-secondary); font-size:13px; }\n      .uc-kit-empty ha-icon { --mdc-icon-size:34px; color: var(--uc-kit-accent); opacity:.8; }\n      .uc-kit-input {\n        flex:1; min-width:0; min-height:40px; padding:8px 14px; border-radius: var(--uc-r-20, 20px);\n        border:1px solid var(--divider-color); background: var(--secondary-background-color, rgba(127,127,127,.08));\n        color: var(--uc-kit-text); font: inherit; font-size:14px; outline:none;\n      }\n      .uc-kit-input:focus { border-color: var(--uc-kit-accent); }\n      .uc-kit-section-label { font-size:11px; font-weight:700; letter-spacing:.06em; text-transform:uppercase; color: var(--uc-kit-secondary); margin: 12px 0 6px; }\n      @keyframes uc-kit-pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }\n      @keyframes uc-kit-spin { to { transform: rotate(360deg); } }\n      .uc-kit-spin { animation: uc-kit-spin 1s linear infinite; }\n      @media (prefers-reduced-motion: reduce) {\n        .uc-kit-pane *, .uc-kit-pane *::before, .uc-kit-pane *::after { animation: none !important; transition: none !important; }\n      }\n    "}getStyles(){return`${c.kitStyles()}\n      ${n.m.getSliderStyles()}`}}},3820(t,e,i){i.d(e,{pC:()=>r});var o=/*#__PURE__*/i(3647);const n=" ⌗";function r(t,e){var i,o,n,r;return!(64&~Number(null!==(r=null===(n=null===(o=null===(i=null==t?void 0:t.states)||void 0===i?void 0:i[e])||void 0===o?void 0:o.attributes)||void 0===n?void 0:n.supported_features)&&void 0!==r?r:0))}function a(t,e){var i;if(!t)return null;const o=t.trim();if(!o.startsWith("{"))return null;try{const t=JSON.parse(o);return t&&"object"==typeof t?t._ns!==e?null:null!==(i=t.data)&&void 0!==i?i:null:null}catch(t){return null}}function s(t){const e=t.lastIndexOf(n);if(-1!==e)return t.slice(0,e).trim();const i=t.indexOf("{");return i>0&&t.trimEnd().endsWith("}")?t.slice(0,i).trim():t.trim()}const c=new class{constructor(){this._todo=new o.i}async getRecords(t,e,i,o){if(!t||!e)return[];const n=await this._todo.getItems(t,e,o),r=[];for(const t of n){const e=this.parseItem(t,i);e&&r.push(e)}return r}parseItem(t,e){var i;const o=null!==(i=a(t.description,e))&&void 0!==i?i:function(t,e){const i=t.lastIndexOf(n);if(-1!==i)return a(t.slice(i+2),e);const o=t.indexOf("{");return-1===o?null:a(t.slice(o),e)}(t.summary||"",e);if(null===o)return null;const r=t.uid;return r?{uid:r,summary:s(t.summary||""),status:"completed"===t.status?"completed":"needs_action",due:t.due,payload:o}:null}async addRecord(t,e,i,o,a,s){if(!t||!e)return;const c=this._encode(i,a),d={entity_id:e};r(t,e)?(d.item=o,d.description=c):d.item=`${o}${n}${c}`,(null==s?void 0:s.due)&&(d.due_datetime=s.due),await t.callService("todo","add_item",d),this.invalidate(t,e)}async patchRecord(t,e,i,o,a){var s,c,d;if(!t||!e||!o)return;const l=(await this.getRecords(t,e,i)).find(t=>t.uid===o);if(!l)return;const u=Object.assign(Object.assign({},l.payload),null!==(s=a.payload)&&void 0!==s?s:{}),p=null!==(c=a.summary)&&void 0!==c?c:l.summary,h=this._encode(i,u),g={entity_id:e,item:o};r(t,e)?(g.rename=p,g.description=h):g.rename=`${p}${n}${h}`,a.status&&(g.status=a.status),void 0!==a.due&&(g.due_datetime=null!==(d=a.due)&&void 0!==d?d:null),await t.callService("todo","update_item",g),this.invalidate(t,e)}async setStatus(t,e,i,o){t&&e&&i&&(await t.callService("todo","update_item",{entity_id:e,item:i,status:o}),this.invalidate(t,e))}async removeRecord(t,e,i){t&&e&&i&&(await t.callService("todo","remove_item",{entity_id:e,item:i}),this.invalidate(t,e))}invalidate(t,e){this._todo.invalidateCache(t,e)}_encode(t,e){const i={_ns:t,_v:1,data:e};return JSON.stringify(i)}};i.d(e,["N2",0,c])},3647(t,e,i){i.d(e,{i:()=>n});const o="__uvc_todo_cache";class n{constructor(){this._unsubByEntity=new Map,this._callbacksByEntity=new Map}async getItems(t,e,i){if(!t||!e)return[];t[o]||(t[o]=Object.create(null));const n=t[o],r=()=>{if(i){let t=this._callbacksByEntity.get(e);t||(t=new Set,this._callbacksByEntity.set(e,t)),t.add(i)}},a=()=>{const t=this._callbacksByEntity.get(e);t&&t.forEach(t=>{try{t()}catch(t){}})},s=async()=>{var i;try{const o=await t.callService("todo","get_items",{entity_id:e},void 0,!0,!0),r=null!==(i=null==o?void 0:o.response)&&void 0!==i?i:{};let a=[];const s=r[e];if(Array.isArray(null==s?void 0:s.items))a=s.items;else if(Array.isArray(null==s?void 0:s.todo_items))a=s.todo_items;else if(Array.isArray(s))a=s;else if(Array.isArray(r))a=r;else if("object"==typeof r&&null!==r){const t=Object.keys(r).find(t=>t.startsWith("todo.")),e=t?r[t]:void 0;Array.isArray(null==e?void 0:e.items)?a=e.items:Array.isArray(null==e?void 0:e.todo_items)?a=e.todo_items:Array.isArray(e)&&(a=e)}return 0===a.length&&(s||r&&Object.keys(r).length>0)&&console.warn("[UltraCard] todo.get_items: unexpected response shape",{entityId:e,responseKeys:Object.keys(r),entry:s?Object.keys(s):null}),n[e]=a,a}catch(t){return console.warn("[UltraCard] todo.get_items failed for",e,t),n[e]=[],[]}};if(void 0!==n[e])return r(),this._ensureSubscription(t,e,s,a),n[e];const c=await s();return r(),this._ensureSubscription(t,e,s,a),c}_ensureSubscription(t,e,i,o){if(this._unsubByEntity.has(e))return;const n=t.connection;(null==n?void 0:n.subscribeEvents)&&n.subscribeEvents(t=>{var n;(null===(n=null==t?void 0:t.data)||void 0===n?void 0:n.entity_id)===e&&i().then(()=>o())},"state_changed").then(t=>{this._unsubByEntity.set(e,t)}).catch(()=>{})}unsubscribeEntity(t){const e=this._unsubByEntity.get(t);if(e){try{e()}catch(t){}this._unsubByEntity.delete(t)}this._callbacksByEntity.delete(t)}invalidateCache(t,e){if(!t||!e)return;const i=t[o];i&&e in i&&delete i[e]}}},585(t,e,i){i.d(e,{KW:()=>v,MM:()=>n,Pw:()=>h,Rs:()=>u,Sw:()=>y,UF:()=>a,Z_:()=>d,c1:()=>c,c5:()=>s,e3:()=>m,ei:()=>f,gK:()=>_,nj:()=>g,pU:()=>r,s1:()=>k,tf:()=>b,uF:()=>l,uq:()=>p});var o=i(935);function n(t){return(null==t?void 0:t.entities)||{}}function r(t,e){var i;return(null===(i=n(t)[e])||void 0===i?void 0:i.platform)||""}function a(t,e){var i;if(!t||!e)return[];const o=n(t),r=null===(i=o[e])||void 0===i?void 0:i.device_id;return r?Object.keys(o).filter(i=>{var n,a;return i!==e&&(null===(n=o[i])||void 0===n?void 0:n.device_id)===r&&!!(null===(a=t.states)||void 0===a?void 0:a[i])}):[]}function s(t,e,i,o,r=[]){if(!t)return;const s=a(t,e).filter(t=>i.includes(t.split(".")[0]||"")),c=n(t);for(const t of o){const e=s.find(e=>{var i;const o=(null===(i=c[e])||void 0===i?void 0:i.translation_key)||"";return e.toLowerCase().includes(t)||o.toLowerCase().includes(t)});if(e)return e}if(r.length){const e=s.find(e=>{var i,o;return r.includes(String((null===(o=null===(i=t.states[e])||void 0===i?void 0:i.attributes)||void 0===o?void 0:o.device_class)||""))});if(e)return e}}function c(t,e){var i;if(!t||!e)return null;const o=null===(i=t.states)||void 0===i?void 0:i[e];return o&&"unavailable"!==o.state&&"unknown"!==o.state?o.state:null}function d(t,e){const i=c(t,e);if(null===i)return null;const o=Number(String(i).replace(",","."));return Number.isFinite(o)?o:null}function l(t,e){var i,o,n;return t&&e?String((null===(n=null===(o=null===(i=t.states)||void 0===i?void 0:i[e])||void 0===o?void 0:o.attributes)||void 0===n?void 0:n.unit_of_measurement)||""):""}function u(t,e){var i,o,n;const r=null===(n=null===(o=null===(i=null==t?void 0:t.states)||void 0===i?void 0:i[e])||void 0===o?void 0:o.attributes)||void 0===n?void 0:n.friendly_name;return"string"==typeof r&&r.trim()?r.trim():(e.split(".").pop()||e).replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase())}function p(t,e=14){return t?/^#[0-9a-f]{6}$/i.test(t)?`${t}${Math.round(e/100*255).toString(16).padStart(2,"0")}`:`color-mix(in srgb, ${t} ${e}%, transparent)`:"transparent"}function h(t){return t?`color-mix(in srgb, ${t} calc(100% - var(--uc-ink-shade, 0%)), #000)`:t}function g(t,e){var i,o;if(null===t)return"var(--secondary-text-color)";const n=null!==(i=e.battery_threshold_low)&&void 0!==i?i:20,r=null!==(o=e.battery_threshold_medium)&&void 0!==o?o:50;return t<=n?e.battery_color_low||"#F44336":t<=r?e.battery_color_medium||"#FF9800":e.battery_color_high||"#4CAF50"}function b(t,e=!1){if(null===t)return"mdi:battery-unknown";const i=Math.max(10,Math.min(100,10*Math.round(t/10)));return e?i>=100?"mdi:battery-charging-100":`mdi:battery-charging-${i}`:i>=100?"mdi:battery":`mdi:battery-${i}`}function v(t,e,i=Date.now()){const n=Math.max(0,i-t),r=Math.floor(n/6e4);if(r<1)return(0,o.kg)("editor.uc_kit.just_now",e,"just now");if(r<60)return(0,o.kg)("editor.uc_kit.min_ago",e,"{n} min ago").replace("{n}",String(r));const a=Math.floor(r/60);if(a<24)return(0,o.kg)("editor.uc_kit.hours_ago",e,"{n} h ago").replace("{n}",String(a));const s=Math.floor(a/24);return(0,o.kg)("editor.uc_kit.days_ago",e,"{n} days ago").replace("{n}",String(s))}function f(t,e){var i,o;const n=String((null===(i=null==e?void 0:e.locale)||void 0===i?void 0:i.time_format)||"language"),r=(null===(o=null==e?void 0:e.locale)||void 0===o?void 0:o.language)||"en",a={hour:"numeric",minute:"2-digit"};"12"===n&&(a.hour12=!0),"24"===n&&(a.hour12=!1);try{return t.toLocaleTimeString(r,a)}catch(e){return t.toLocaleTimeString(void 0,a)}}function m(t){return`${t}_${Math.random().toString(36).slice(2,9)}`}function y(t,e){if(!e)return;const i=new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0});(t||window).dispatchEvent(i)}function k(t){return{accent:t.active_color||"var(--primary-color)",text:t.text_color||"var(--primary-text-color)",secondary:t.secondary_text_color||"var(--secondary-text-color)",bg:t.card_background_color||"var(--uc-pane-bg, var(--card-background-color))"}}function _(t,e="light"){const i=new CustomEvent("haptic",{detail:e,bubbles:!0,composed:!0});(t||window).dispatchEvent(i)}},3488(t,e,i){i.d(e,{SB:()=>c,b5:()=>s,gf:()=>a});var o=i(2618),n=i(378),r=i(935);function a(t){var e,i,o,r;if(!t)return!1;try{const a=n.xd.checkIntegrationAuth(t);if("pro"===(null===(e=null==a?void 0:a.subscription)||void 0===e?void 0:e.tier)&&"active"===(null===(i=null==a?void 0:a.subscription)||void 0===i?void 0:i.status))return!0;if(n.xd.isAuthenticated()){const t=n.xd.getCurrentUser();if("pro"===(null===(o=null==t?void 0:t.subscription)||void 0===o?void 0:o.tier)&&"active"===(null===(r=null==t?void 0:t.subscription)||void 0===r?void 0:r.status))return!0}}catch(t){return!1}return!1}function s(t,e,i){const n=function(t,e){const i=t||function(){var t;try{return null===(t=document.querySelector("home-assistant"))||void 0===t?void 0:t.hass}catch(t){return}}();if(!(null==i?void 0:i.states))return null;const o=i.states["sensor.ultra_card_pro_cloud_authentication_status"];if(!o)return(0,r.kg)("editor.pro.status_not_installed",e,"Already have Pro? Install Ultra Card Connect and sign in to unlock it here.");const n=o.attributes||{};return"unavailable"===o.state||"unknown"===o.state?(0,r.kg)("editor.pro.status_unreachable",e,"Ultra Card Connect can't reach ultracard.io right now. If you have Pro, it unlocks again when the connection is back."):"connected"===o.state&&n.authenticated?"pro"===n.subscription_tier&&n.subscription_status&&"active"!==n.subscription_status?(0,r.kg)("editor.pro.status_inactive",e,"Your Pro subscription is {status}. Renew it on ultracard.io to unlock this.").replace("{status}",String(n.subscription_status)):null:n.needs_reauth?(0,r.kg)("editor.pro.status_reauth",e,"Ultra Card Connect needs you to sign in again (Settings → Devices & services → Ultra Card Connect)."):(0,r.kg)("editor.pro.status_signed_out",e,"Already have Pro? Sign in to Ultra Card Connect from the Ultra Card Hub in the sidebar.")}(i,t);return o.qy`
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
        ${(0,r.kg)("editor.pro.feature_locked",t,"Pro Feature")}
      </div>
      <div
        style="font-size: 14px; color: var(--secondary-text-color); margin-bottom: 16px; max-width: 340px; line-height: 1.5;"
      >
        ${e}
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
        ${(0,r.kg)("editor.pro.upgrade_button",t,"Upgrade to Pro")}
      </a>
    </div>
  `}function c(t,e){return o.qy`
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
          ${(0,r.kg)("editor.pro.feature_locked",t,"Pro Feature")}
        </div>
      </div>
    </div>
  `}}};