export const __webpack_esm_ids__=[8473];export const __webpack_esm_modules__={6227(e,t,o){o.d(t,{UltraDynamicListModule:()=>C});var i=o(2618),a=o(3307),n=o(5147),s=o(5320),r=/*#__PURE__*/o(3647),l=o(5155),c=/*#__PURE__*/o(9327),d=o(8414),m=o(230),p=o(378),u=o(2034),v=o(935),_=o(5064);const y=/['"]([a-z][a-z0-9_]*\.[a-zA-Z0-9_]+)['"]/g,h=/\bstates\.([a-z][a-z0-9_]*\.[a-zA-Z0-9_]+)/g;function g(e){if(!e)return[];const t=new Set;for(const o of[y,h]){let i;for(o.lastIndex=0;null!==(i=o.exec(e));)i[1]&&t.add(i[1])}return[...t]}var f=/*#__PURE__*/o(6673);o(3534);const b="{# Todo Template — full control over how each item renders.\n   Available variables:\n     items   — list of todo item objects with keys:\n                 summary, status, due, description, uid, entity_id\n   Output a JSON array of module configs via | tojson. #}\n{% set ns = namespace(mods=[]) %}\n{% for item in items %}\n  {% set is_done = item.status == 'completed' %}\n  {% set color = '#9e9e9e' if is_done else 'var(--primary-text-color)' %}\n  {% set icon  = 'mdi:checkbox-marked-circle' if is_done else 'mdi:checkbox-blank-circle-outline' %}\n  {% set label = item.summary ~ (' ✓' if is_done else '') %}\n  {% set label = label ~ (' — ' ~ item.due if item.due else '') %}\n  {% set mod = {\n    'id': 'todo_tpl_' ~ loop.index,\n    'type': 'text',\n    'text': label,\n    'color': color,\n    'icon': icon,\n    'icon_position': 'before',\n    'display_mode': 'always', 'display_conditions': []\n  } %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}",x="{# Action Template — build modules from a HA service response.\n   'response' holds the raw return value of your configured action.\n   For todo.get_items with entity_id 'todo.shopping' the structure is:\n     response['todo.shopping']['items']  — list of items\n\n   Adapt the path below to match your own service response shape. #}\n{% set entity = 'todo.shopping' %}\n{% set raw = response.get(entity, {}).get('items', []) %}\n{% set ns = namespace(mods=[]) %}\n{% for item in raw %}\n  {% set is_done = item.status == 'completed' %}\n  {% set mod = {\n    'id': 'act_' ~ loop.index,\n    'type': 'text',\n    'text': item.summary ~ (' ✓' if is_done else ''),\n    'color': '#4caf50' if is_done else 'var(--primary-text-color)',\n    'display_mode': 'always', 'display_conditions': []\n  } %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}",w="{# Doors & Windows — shows open/closed with color-coded icon #}\n{% set sensors = [\n  {'entity': 'binary_sensor.front_door',        'name': 'Front Door',        'icon_on': 'mdi:door-open',    'icon_off': 'mdi:door-closed'},\n  {'entity': 'binary_sensor.back_door',         'name': 'Back Door',         'icon_on': 'mdi:door-open',    'icon_off': 'mdi:door-closed'},\n  {'entity': 'binary_sensor.garage_door',       'name': 'Garage',            'icon_on': 'mdi:garage-open',  'icon_off': 'mdi:garage'},\n  {'entity': 'binary_sensor.living_room_window','name': 'Living Room Window','icon_on': 'mdi:window-open',  'icon_off': 'mdi:window-closed'},\n  {'entity': 'binary_sensor.bedroom_window',   'name': 'Bedroom Window',    'icon_on': 'mdi:window-open',  'icon_off': 'mdi:window-closed'}\n] %}\n{% set ns = namespace(mods=[]) %}\n{% for s in sensors %}\n  {% set is_open = states(s.entity) == 'on' %}\n  {% set icon_item = {\n    'id': 'ii_' ~ loop.index,\n    'icon_mode': 'entity',\n    'entity': s.entity,\n    'name': s.name,\n    'icon_inactive': s.icon_off,\n    'icon_active':   s.icon_on,\n    'active_state':  'on',\n    'inactive_icon_color': '#4caf50',\n    'active_icon_color':   '#f44336',\n    'show_name_when_inactive': true, 'show_state_when_inactive': true, 'show_icon_when_inactive': true,\n    'show_name_when_active':   true, 'show_state_when_active':   true, 'show_icon_when_active':   true\n  } %}\n  {% set mod = {'id': 'dw_' ~ loop.index, 'type': 'icon', 'icons': [icon_item], 'display_mode': 'always', 'display_conditions': []} %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}",$="{# Tire Pressure — bar per wheel, color changes at thresholds #}\n{% set wheels = [\n  {'entity': 'sensor.car_tyre_pressure_front_left',  'name': 'Front Left'},\n  {'entity': 'sensor.car_tyre_pressure_front_right', 'name': 'Front Right'},\n  {'entity': 'sensor.car_tyre_pressure_rear_left',   'name': 'Rear Left'},\n  {'entity': 'sensor.car_tyre_pressure_rear_right',  'name': 'Rear Right'}\n] %}\n{% set ns = namespace(mods=[]) %}\n{% for w in wheels %}\n  {% set psi = states(w.entity) | float(0) | round(1) %}\n  {% set color = '#f44336' if psi < 30 or psi > 38 else ('#ff9800' if psi < 32 or psi > 36 else '#4caf50') %}\n  {% set mod = {\n    'id': 'tyre_' ~ loop.index,\n    'type': 'bar',\n    'entity': w.entity,\n    'name': w.name ~ ' (' ~ psi ~ ' psi)',\n    'bar_color': color,\n    'display_mode': 'always',\n    'display_conditions': []\n  } %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}",k="{# Lights — icon shows on/off, dimmer % shown in state text #}\n{% set lights = [\n  {'entity': 'light.living_room', 'name': 'Living Room'},\n  {'entity': 'light.kitchen',     'name': 'Kitchen'},\n  {'entity': 'light.bedroom',     'name': 'Bedroom'},\n  {'entity': 'light.hallway',     'name': 'Hallway'}\n] %}\n{% set ns = namespace(mods=[]) %}\n{% for l in lights %}\n  {% set is_on = states(l.entity) == 'on' %}\n  {% set brightness = (state_attr(l.entity, 'brightness') | int(0) / 255 * 100) | round(0) %}\n  {% set state_label = brightness ~ '%' if is_on else 'Off' %}\n  {% set icon_item = {\n    'id': 'li_' ~ loop.index,\n    'icon_mode': 'entity',\n    'entity': l.entity,\n    'name': l.name,\n    'icon_inactive': 'mdi:lightbulb-outline',\n    'icon_active':   'mdi:lightbulb',\n    'active_state':  'on',\n    'inactive_icon_color': '#9e9e9e',\n    'active_icon_color':   '#ffc107',\n    'show_name_when_inactive': true, 'show_state_when_inactive': true, 'show_icon_when_inactive': true,\n    'show_name_when_active':   true, 'show_state_when_active':   true, 'show_icon_when_active':   true\n  } %}\n  {% set mod = {'id': 'lt_' ~ loop.index, 'type': 'icon', 'icons': [icon_item], 'display_mode': 'always', 'display_conditions': []} %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}",S="{# Temperature sensors — text with hot/cold color coding #}\n{% set sensors = [\n  {'entity': 'sensor.living_room_temperature', 'name': 'Living Room'},\n  {'entity': 'sensor.bedroom_temperature',     'name': 'Bedroom'},\n  {'entity': 'sensor.outdoor_temperature',     'name': 'Outdoor'},\n  {'entity': 'sensor.garage_temperature',      'name': 'Garage'}\n] %}\n{% set ns = namespace(mods=[]) %}\n{% for s in sensors %}\n  {% set temp = states(s.entity) | float(0) | round(1) %}\n  {% set unit = state_attr(s.entity, 'unit_of_measurement') | default('°', true) %}\n  {% set color = '#f44336' if temp > 26 else ('#2196f3' if temp < 18 else '#4caf50') %}\n  {% set mod = {\n    'id': 'temp_' ~ loop.index,\n    'type': 'text',\n    'text': s.name ~ ':  ' ~ temp ~ unit,\n    'color': color,\n    'display_mode': 'always',\n    'display_conditions': []\n  } %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}",j="{# CPU & Memory bars — red above 80%, orange above 50% #}\n{% set sensors = [\n  {'entity': 'sensor.processor_use',    'name': 'CPU'},\n  {'entity': 'sensor.memory_use_percent','name': 'Memory'},\n  {'entity': 'sensor.disk_use_percent', 'name': 'Disk'}\n] %}\n{% set ns = namespace(mods=[]) %}\n{% for s in sensors %}\n  {% set val = states(s.entity) | float(0) | round(1) %}\n  {% set color = '#f44336' if val > 80 else ('#ff9800' if val > 50 else '#4caf50') %}\n  {% set mod = {\n    'id': 'sys_' ~ loop.index,\n    'type': 'bar',\n    'entity': s.entity,\n    'name': s.name ~ ' — ' ~ val ~ '%',\n    'bar_color': color,\n    'display_mode': 'always',\n    'display_conditions': []\n  } %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}",z="\n  background: rgba(var(--rgb-primary-color, 33,150,243), 0.1);\n  padding: 10px 14px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n",A="\n  margin: 0;\n  padding: 12px 14px;\n  font-size: 11px;\n  line-height: 1.6;\n  background: var(--code-editor-background-color, #1e1e1e);\n  color: var(--code-editor-text-color, #d4d4d4);\n  font-family: 'Fira Code', Consolas, monospace;\n  overflow-x: auto;\n  white-space: pre-wrap;\n",T="\n  background: var(--primary-color);\n  color: var(--text-primary-color, #fff);\n  border: none;\n  border-radius: var(--uc-r-6, 6px);\n  padding: 6px 12px;\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n",O="\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: 100%;\n  padding: 8px 12px;\n  background: rgba(var(--rgb-primary-color, 33,150,243), 0.12);\n  color: var(--uc-primary-ink, var(--primary-color));\n  border: 1px solid rgba(var(--rgb-primary-color, 33,150,243), 0.3);\n  border-radius: var(--uc-r-8, 8px);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n",E="\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(var(--rgb-primary-color, 33,150,243), 0.12);\n  color: var(--uc-primary-ink, var(--primary-color));\n  border: 1px solid rgba(var(--rgb-primary-color, 33,150,243), 0.3);\n  border-radius: var(--uc-r-6, 6px);\n  padding: 4px;\n  cursor: pointer;\n";class C extends a.m{constructor(){super(...arguments),this._templateService=null,this._todoService=null,this._prevHass=null,this._expandedModules=new Map,this._currentPage=new Map,this._actionCache=new Map,this._actionFetching=new Set,this._actionTimers=new Map,this._actionWatchUnsubs=new Map,this._actionWatchKeys=new Map,this._firstTodoMemo=new f.p,this._runtimeEntities=new Map,this.metadata={type:"dynamic-list",title:"Dynamic List",description:"Generate a list of modules dynamically using a Jinja2 template",author:"WJD Designs",version:"1.0.0",icon:"mdi:code-braces",category:"data",tags:["dynamic","template","jinja2","list","loop","advanced"]}}_firstTodoEntity(e){if(null==e?void 0:e.states)return this._firstTodoMemo.read("first",[e.states],"",()=>Object.keys(e.states).find(e=>e.startsWith("todo.")))}destroy(){for(const{timer:e}of this._actionTimers.values())clearInterval(e);this._actionTimers.clear();for(const e of this._actionWatchUnsubs.values())try{e()}catch(e){}this._actionWatchUnsubs.clear(),this._actionWatchKeys.clear(),this._actionCache.clear(),this._actionFetching.clear(),this._runtimeEntities.clear()}getRuntimeEntityIds(e){var t,o;const i=e,a=new Set(this._runtimeEntities.get(i.id)||[]);for(const e of[i.dynamic_template,i.todo_dynamic_template,i.action_template])for(const t of g(e))a.add(t);const n=null===(t=i.todo_entity)||void 0===t?void 0:t.trim();n&&n.includes(".")&&a.add(n);for(const e of i.todo_entities||[])(null==e?void 0:e.trim())&&e.includes(".")&&a.add(e.trim());for(const e of(null===(o=i.action_source)||void 0===o?void 0:o.watch_entities)||[])(null==e?void 0:e.trim())&&e.includes(".")&&a.add(e.trim());return[...a]}_readTemplateResult(e,t){var o,i;const a=null===(o=this._templateService)||void 0===o?void 0:o.getLastResult(t);return void 0!==a?a:null===(i=e.__uvc_template_strings)||void 0===i?void 0:i[t]}_recordTemplateEntities(e,t){var o,i,a;const n=null!==(i=null===(o=this._templateService)||void 0===o?void 0:o.getLastEntities(t))&&void 0!==i?i:[];if(0===n.length)return;const s=null!==(a=this._runtimeEntities.get(e))&&void 0!==a?a:[];this._runtimeEntities.set(e,[...new Set([...s,...n])])}_hashString(e){let t=0;for(let o=0;o<e.length;o+=1)t=(t<<5)-t+e.charCodeAt(o)&4294967295;return Math.abs(t).toString(36)}createDefault(e){return{id:e||this.generateId("dynamic-list"),type:"dynamic-list",source_type:"template",dynamic_template:w,todo_entity:void 0,todo_entities:[],todo_statuses:[],todo_item_template:{module_type:"text",primary_field:"summary",secondary_field:"due",icon:"mdi:checkbox-marked-circle-outline"},todo_dynamic_template:b,action_source:{domain:"todo",service:"get_items",service_data:{},watch_entities:[],refresh_interval:0},action_template:x,direction:"horizontal",gap:8,wrap:!0,columns:4,rows:0,limit:0,limit_behavior:"show_more",align_h:"center",align_v:"center",tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},display_mode:"always",display_conditions:[]}}renderGeneralTab(e,t,o,a){var n,s,r,l,c,d,m,p,u,_,y,h,g,f,O,E,C,D,L;const q=e,M=(null===(n=null==t?void 0:t.locale)||void 0===n?void 0:n.language)||"en",J=(()=>{const e=String(q.source_type||"template").toLowerCase();return"todo"===e?"todo":"todo-template"===e?"todo-template":"action"===e?"action":"template"})(),P="todo"===J,W="todo-template"===J,I="action"===J,U=q.todo_item_template||{module_type:"text",primary_field:"summary",secondary_field:"due",icon:"mdi:checkbox-marked-circle-outline"};return i.qy`
      ${this.injectUcFormStyles()}
      <style>
        .dynamic-list-editor ha-form { display: block; }
        .dynamic-list-editor ha-form .form-group { margin-bottom: 8px; }
        .dynamic-list-editor ha-form ha-select,
        .dynamic-list-editor ha-form .mdc-select { min-height: 40px; height: auto; }
        .dynamic-list-editor ha-form ha-select .mdc-select__anchor { min-height: 40px; }
      </style>
      <div class="module-general-settings ultra-clean-form dynamic-list-editor">

        <!-- Source type: Template vs Todo List (dropdown) -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 12px; letter-spacing: 0.5px;"
          >
            Source
          </div>
          <div class="field-group" style="margin-bottom: 0;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">List source</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"template",label:"Jinja2 Template"},{value:"todo",label:"Todo List (field mapping)"},{value:"todo-template",label:"Todo List + Jinja2 Template"},{value:"action",label:"HA Action / Service call"}]}}}
              .value=${J}
              @value-changed=${e=>a({source_type:e.detail.value||"template"})}
            ></ha-selector>
          </div>
        </div>

        ${P?i.qy`
        <!-- ── Todo List (field mapping) source ─────────────────────────────── -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px; display: flex; align-items: center; gap: 8px;"
          >
            <ha-icon icon="mdi:format-list-checks" style="--mdc-icon-size: 20px;"></ha-icon>
            Todo List
          </div>
          <div
            class="field-description"
            style="font-size: 12px; margin-bottom: 12px; color: var(--secondary-text-color); line-height: 1.5;"
          >
            Use one or more to-do list entities (e.g. Local Todo, M365). Items are fetched via <code>todo.get_items</code>. Combine multiple lists (e.g. M365 sub-lists) by adding them in "Also include".
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Todo list</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"",label:"Default (first available)"},...t.states?Object.keys(t.states).filter(e=>e.startsWith("todo.")).map(e=>{var o,i;return{value:e,label:(null===(i=null===(o=t.states[e])||void 0===o?void 0:o.attributes)||void 0===i?void 0:i.friendly_name)||e}}):[]]}}}
              .value=${null!==(s=q.todo_entity)&&void 0!==s?s:""}
              @value-changed=${e=>a({todo_entity:e.detail.value||void 0})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Also include</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{multiple:!0,options:[{value:"",label:"Default (first available)"},...t.states?Object.keys(t.states).filter(e=>e.startsWith("todo.")).map(e=>{var o,i;return{value:e,label:(null===(i=null===(o=t.states[e])||void 0===o?void 0:o.attributes)||void 0===i?void 0:i.friendly_name)||e}}):[]]}}}
              .value=${q.todo_entities||[]}
              @value-changed=${e=>a({todo_entities:Array.isArray(e.detail.value)?e.detail.value:[]})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Show statuses</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"both",label:"Both"},{value:"needs_action",label:"Needs action only"},{value:"completed",label:"Completed only"}]}}}
              .value=${(()=>{const e=q.todo_statuses||[];return 0===e.length||2===e.length?"both":"completed"===e[0]?"completed":"needs_action"})()}
              @value-changed=${e=>{const t=e.detail.value;a({todo_statuses:"both"===t?[]:"completed"===t?["completed"]:["needs_action"]})}}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 8px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Item display</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"text",label:"Text (primary + secondary)"},{value:"icon",label:"Icon"},{value:"bar",label:"Bar"}]}}}
              .value=${U.module_type||"text"}
              @value-changed=${e=>a({todo_item_template:Object.assign(Object.assign({},U),{module_type:e.detail.value||"text"})})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 8px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Primary field</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"summary",label:"Summary"},{value:"description",label:"Description"},{value:"due",label:"Due date"},{value:"status",label:"Status"}]}}}
              .value=${U.primary_field||"summary"}
              @value-changed=${e=>a({todo_item_template:Object.assign(Object.assign({},U),{primary_field:e.detail.value||"summary"})})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 8px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Secondary field</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"none",label:"None"},{value:"summary",label:"Summary"},{value:"description",label:"Description"},{value:"due",label:"Due date"},{value:"status",label:"Status"}]}}}
              .value=${null!==(r=U.secondary_field)&&void 0!==r?r:"due"}
              @value-changed=${e=>a({todo_item_template:Object.assign(Object.assign({},U),{secondary_field:"none"===e.detail.value?void 0:e.detail.value})})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            ${this.renderIconField("Icon (default / fallback)","",t,U.icon||"mdi:checkbox-marked-circle-outline",e=>a({todo_item_template:Object.assign(Object.assign({},U),{icon:e||"mdi:checkbox-marked-circle-outline"})}))}
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            ${this.renderIconField("Icon when incomplete","",t,null!==(c=null!==(l=U.icon_incomplete)&&void 0!==l?l:U.icon)&&void 0!==c?c:"mdi:checkbox-marked-circle-outline",e=>a({todo_item_template:Object.assign(Object.assign({},U),{icon_incomplete:e||void 0})}))}
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Icon color when incomplete</label>
            <ultra-color-picker
              .hass=${t}
              .value=${null!==(d=U.icon_color_incomplete)&&void 0!==d?d:""}
              .defaultValue=${"var(--secondary-text-color)"}
              @value-changed=${e=>{var t;return a({todo_item_template:Object.assign(Object.assign({},U),{icon_color_incomplete:null!==(t=e.detail.value)&&void 0!==t?t:void 0})})}}
            ></ultra-color-picker>
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            ${this.renderIconField("Icon when completed","",t,null!==(p=null!==(m=U.icon_completed)&&void 0!==m?m:U.icon)&&void 0!==p?p:"mdi:checkbox-marked-circle",e=>a({todo_item_template:Object.assign(Object.assign({},U),{icon_completed:e||void 0})}))}
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Icon color when completed</label>
            <ultra-color-picker
              .hass=${t}
              .value=${null!==(u=U.icon_color_completed)&&void 0!==u?u:""}
              .defaultValue=${"var(--primary-color)"}
              @value-changed=${e=>{var t;return a({todo_item_template:Object.assign(Object.assign({},U),{icon_color_completed:null!==(t=e.detail.value)&&void 0!==t?t:void 0})})}}
            ></ultra-color-picker>
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Icon position</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"before",label:"Before text"},{value:"after",label:"After text"},{value:"none",label:"None (hide icon)"}]}}}
              .value=${null!==(_=U.icon_position)&&void 0!==_?_:"before"}
              @value-changed=${e=>a({todo_item_template:Object.assign(Object.assign({},U),{icon_position:e.detail.value||"before"})})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Text alignment</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"left",label:"Left"},{value:"center",label:"Center"},{value:"right",label:"Right"},{value:"justify",label:"Justify"}]}}}
              .value=${null!==(y=U.alignment)&&void 0!==y?y:"left"}
              @value-changed=${e=>a({todo_item_template:Object.assign(Object.assign({},U),{alignment:e.detail.value||"left"})})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <ha-form
              .hass=${t}
              .data=${{allow_tap_to_complete:!0===U.allow_tap_to_complete}}
              .schema=${[{name:"allow_tap_to_complete",label:"Allow tap to complete",description:"Tap a row to toggle completed/needs action (shows checkbox icon; tap toggles status).",selector:{boolean:{}}}]}
              .computeLabel=${e=>e.label||e.name}
              .computeDescription=${e=>e.description||""}
              @value-changed=${e=>{var t;return a({todo_item_template:Object.assign(Object.assign({},U),{allow_tap_to_complete:!0===(null===(t=e.detail.value)||void 0===t?void 0:t.allow_tap_to_complete)})})}}
            ></ha-form>
          </div>
          <div
            class="field-description"
            style="font-size: 11px; margin-top: 12px; padding: 8px; background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.08); border-radius: var(--uc-r-6, 6px); color: var(--secondary-text-color); line-height: 1.4;"
          >
            <strong>Description JSON (Local Todo, etc.):</strong> You can put JSON in an item’s description to override display or define multiple modules. Object (e.g. <code>{"color": "#f00", "text": "Custom"}</code>) is merged into the row. Array of module configs shows multiple modules for that one item.
          </div>
        </div>

        `:W?i.qy`
        <!-- ── Todo List + Jinja2 Template source ────────────────────────────── -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px; display: flex; align-items: center; gap: 8px;"
          >
            <ha-icon icon="mdi:format-list-checks" style="--mdc-icon-size: 20px;"></ha-icon>
            Todo List
          </div>
          <div
            class="field-description"
            style="font-size: 12px; margin-bottom: 12px; color: var(--secondary-text-color); line-height: 1.5;"
          >
            Choose one or more todo lists. Items are fetched and injected into your template as <code>items</code> — a list of objects with keys <code>summary</code>, <code>status</code>, <code>due</code>, <code>description</code>, <code>uid</code>, and <code>entity_id</code>.
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Todo list</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"",label:"Default (first available)"},...t.states?Object.keys(t.states).filter(e=>e.startsWith("todo.")).map(e=>{var o,i;return{value:e,label:(null===(i=null===(o=t.states[e])||void 0===o?void 0:o.attributes)||void 0===i?void 0:i.friendly_name)||e}}):[]]}}}
              .value=${null!==(h=q.todo_entity)&&void 0!==h?h:""}
              @value-changed=${e=>a({todo_entity:e.detail.value||void 0})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 12px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Also include</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{multiple:!0,options:[{value:"",label:"Default (first available)"},...t.states?Object.keys(t.states).filter(e=>e.startsWith("todo.")).map(e=>{var o,i;return{value:e,label:(null===(i=null===(o=t.states[e])||void 0===o?void 0:o.attributes)||void 0===i?void 0:i.friendly_name)||e}}):[]]}}}
              .value=${q.todo_entities||[]}
              @value-changed=${e=>a({todo_entities:Array.isArray(e.detail.value)?e.detail.value:[]})}
            ></ha-selector>
          </div>
          <div class="field-group" style="margin-bottom: 0;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Show statuses</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"both",label:"Both"},{value:"needs_action",label:"Needs action only"},{value:"completed",label:"Completed only"}]}}}
              .value=${(()=>{const e=q.todo_statuses||[];return 0===e.length||2===e.length?"both":"completed"===e[0]?"completed":"needs_action"})()}
              @value-changed=${e=>{const t=e.detail.value;a({todo_statuses:"both"===t?[]:"completed"===t?["completed"]:["needs_action"]})}}
            ></ha-selector>
          </div>
        </div>

        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px; display: flex; align-items: center; gap: 8px;"
          >
            <ha-icon icon="mdi:code-braces" style="--mdc-icon-size: 20px;"></ha-icon>
            Jinja2 Template
          </div>
          <div
            class="field-description"
            style="font-size: 12px; margin-bottom: 16px; color: var(--secondary-text-color); line-height: 1.5;"
          >
            Write a Jinja2 template that receives <code>items</code> (your fetched todo items) and outputs a <strong>JSON array</strong> of module configs via <code>| tojson</code>. Each item has: <code>summary</code>, <code>status</code>, <code>due</code>, <code>description</code>, <code>uid</code>, <code>entity_id</code>.
          </div>
          <div class="field-group">
            <div class="field-title" style="font-size: 14px; font-weight: 600; margin-bottom: 8px;">Template</div>
            <div
              @mousedown=${e=>{const t=e.target;t.closest("ultra-template-editor")||t.closest(".cm-editor")||e.stopPropagation()}}
              @dragstart=${e=>e.stopPropagation()}
            >
              <ultra-template-editor
                .hass=${t}
                .value=${q.todo_dynamic_template||""}
                .placeholder=${b}
                .minHeight=${220}
                .maxHeight=${500}
                @value-changed=${e=>a({todo_dynamic_template:e.detail.value})}
              ></ultra-template-editor>
            </div>
          </div>
        </div>

        `:I?i.qy`
        <!-- ── Action / Service source ───────────────────────────────────────── -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px; display: flex; align-items: center; gap: 8px;"
          >
            <ha-icon icon="mdi:lightning-bolt" style="--mdc-icon-size: 20px;"></ha-icon>
            Action / Service Call
          </div>
          <div
            class="field-description"
            style="font-size: 12px; margin-bottom: 12px; color: var(--secondary-text-color); line-height: 1.5;"
          >
            Call any HA service with <code>return_response: true</code>. The response is injected into your template as <code>response</code>. Use <strong>Watch entities</strong> to re-fetch when state changes, or set a <strong>Refresh interval</strong> for periodic polling.
          </div>

          ${(()=>{var e,o;const n=q.action_source||{domain:"",service:"",service_data:{},watch_entities:[],refresh_interval:0},s=e=>a({action_source:Object.assign(Object.assign({},n),e)});return i.qy`
              <div class="field-group" style="margin-bottom: 12px;">
                <ha-form
                  .hass=${t}
                  .data=${{domain:n.domain||"",service:n.service||""}}
                  .schema=${[{name:"domain",label:"Domain",description:"e.g. todo, weather, calendar",selector:{text:{}}},{name:"service",label:"Service",description:"e.g. get_items, get_forecasts",selector:{text:{}}}]}
                  .computeLabel=${e=>e.label||e.name}
                  .computeDescription=${e=>e.description||""}
                  @value-changed=${e=>{var t,o;void 0!==(null===(t=e.detail.value)||void 0===t?void 0:t.domain)&&s({domain:e.detail.value.domain}),void 0!==(null===(o=e.detail.value)||void 0===o?void 0:o.service)&&s({service:e.detail.value.service})}}
                ></ha-form>
              </div>
              <div class="field-group" style="margin-bottom: 12px;">
                <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 6px;">Service data (JSON)</label>
                <div class="field-description" style="font-size: 11px; color: var(--secondary-text-color); margin-bottom: 8px;">
                  Passed as <code>service_data</code>. You may use <code>$variable</code> syntax. E.g. <code>{"entity_id": "todo.shopping"}</code>
                </div>
                <ultra-template-editor
                  .hass=${t}
                  .value=${JSON.stringify(null!==(e=n.service_data)&&void 0!==e?e:{},null,2)}
                  .placeholder=${'{\n  "entity_id": "todo.shopping"\n}'}
                  .minHeight=${80}
                  .maxHeight=${200}
                  @value-changed=${e=>{try{const t=JSON.parse(e.detail.value||"{}");s({service_data:"object"==typeof t&&null!==t?t:{}})}catch(e){}}}
                ></ultra-template-editor>
              </div>
              <div class="field-group" style="margin-bottom: 12px;">
                <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 6px;">Watch entities (state changed refresh)</label>
                <ha-selector
                  .hass=${t}
                  .selector=${{entity:{multiple:!0}}}
                  .value=${n.watch_entities||[]}
                  @value-changed=${e=>s({watch_entities:Array.isArray(e.detail.value)?e.detail.value:[]})}
                ></ha-selector>
              </div>
              <div class="field-group" style="margin-bottom: 0;">
                <ha-form
                  .hass=${t}
                  .data=${{refresh_interval:null!==(o=n.refresh_interval)&&void 0!==o?o:0}}
                  .schema=${[{name:"refresh_interval",label:"Refresh interval (seconds)",description:"0 = no polling (rely on watch entities only)",selector:{number:{min:0,max:3600,step:5,mode:"box"}}}]}
                  .computeLabel=${e=>e.label||e.name}
                  .computeDescription=${e=>e.description||""}
                  @value-changed=${e=>{var t,o;return s({refresh_interval:null!==(o=null===(t=e.detail.value)||void 0===t?void 0:t.refresh_interval)&&void 0!==o?o:0})}}
                ></ha-form>
              </div>
            `})()}
        </div>

        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px; display: flex; align-items: center; gap: 8px;"
          >
            <ha-icon icon="mdi:code-braces" style="--mdc-icon-size: 20px;"></ha-icon>
            Result Template
          </div>
          <div
            class="field-description"
            style="font-size: 12px; margin-bottom: 16px; color: var(--secondary-text-color); line-height: 1.5;"
          >
            Write a Jinja2 template that processes <code>response</code> (the raw service response object) and outputs a <strong>JSON array</strong> of module configs via <code>| tojson</code>.
          </div>
          <div class="field-group">
            <div class="field-title" style="font-size: 14px; font-weight: 600; margin-bottom: 8px;">Template</div>
            <div
              @mousedown=${e=>{const t=e.target;t.closest("ultra-template-editor")||t.closest(".cm-editor")||e.stopPropagation()}}
              @dragstart=${e=>e.stopPropagation()}
            >
              <ultra-template-editor
                .hass=${t}
                .value=${q.action_template||""}
                .placeholder=${x}
                .minHeight=${220}
                .maxHeight=${500}
                @value-changed=${e=>a({action_template:e.detail.value})}
              ></ultra-template-editor>
            </div>
          </div>
        </div>

        `:i.qy`
        <!-- ── Jinja2 Template source ─────────────────────────────────────────── -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px; display: flex; align-items: center; gap: 8px;"
          >
            <ha-icon icon="mdi:code-braces" style="--mdc-icon-size: 20px;"></ha-icon>
            Jinja2 Template
          </div>
          <div
            class="field-description"
            style="font-size: 12px; margin-bottom: 16px; color: var(--secondary-text-color); line-height: 1.5;"
          >
            Write a Jinja2 template that outputs a <strong>JSON array</strong> of module config
            objects using <code>| tojson</code>. Each object must have a unique
            <code>id</code>, a <code>type</code> (e.g. <code>text</code>, <code>icon</code>,
            <code>bar</code>), and any fields that module supports.
          </div>
          <div class="field-group">
            <div
              class="field-title"
              style="font-size: 14px; font-weight: 600; margin-bottom: 8px;"
            >
              ${(0,v.kg)("editor.dynamic_list.template_label",M,"Template")}
            </div>
            <div
              @mousedown=${e=>{const t=e.target;t.closest("ultra-template-editor")||t.closest(".cm-editor")||e.stopPropagation()}}
              @dragstart=${e=>e.stopPropagation()}
            >
              <ultra-template-editor
                .hass=${t}
                .value=${q.dynamic_template||""}
                .placeholder=${w}
                .minHeight=${220}
                .maxHeight=${500}
                @value-changed=${e=>{a({dynamic_template:e.detail.value})}}
              ></ultra-template-editor>
            </div>
          </div>
        </div>
        `}

        <!-- Layout Section -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 16px; letter-spacing: 0.5px;"
          >
            Layout
          </div>

          <div class="field-group" style="margin-bottom: 16px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">${(0,v.kg)("editor.dynamic_list.direction",M,"Direction")}</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"horizontal",label:"Horizontal (side by side)"},{value:"vertical",label:"Vertical (stacked)"}]}}}
              .value=${q.direction||"horizontal"}
              @value-changed=${e=>a({direction:e.detail.value||"horizontal"})}
            ></ha-selector>
          </div>

          <div class="field-group" style="margin-bottom: 16px;">
            <ha-form
              .hass=${t}
              .data=${{wrap:!1!==q.wrap}}
              .schema=${[{name:"wrap",label:"Auto Wrap",description:"Automatically wrap items onto new rows or columns when they run out of space",selector:{boolean:{}}}]}
              .computeLabel=${e=>e.label||e.name}
              .computeDescription=${e=>e.description||""}
              @value-changed=${e=>a({wrap:e.detail.value.wrap})}
            ></ha-form>
          </div>

          <div class="field-group" style="margin-bottom: 16px;">
            <ha-form
              .hass=${t}
              .data=${{columns:null!==(g=q.columns)&&void 0!==g?g:0}}
              .schema=${[{name:"columns",label:"Columns",description:"horizontal"===(q.direction||"horizontal")?"Columns per row — items fill left to right then wrap (0 = auto size)":"Columns in the grid — items fill top to bottom per column (0 = single stack)",selector:{number:{min:0,max:12,step:1,mode:"slider"}}}]}
              .computeLabel=${e=>e.label||e.name}
              .computeDescription=${e=>e.description||""}
              @value-changed=${e=>a({columns:e.detail.value.columns})}
            ></ha-form>
          </div>

          ${"horizontal"===(q.direction||"horizontal")?i.qy`
          <div class="field-group" style="margin-bottom: 16px;">
            <ha-form
              .hass=${t}
              .data=${{rows:null!==(f=q.rows)&&void 0!==f?f:0}}
              .schema=${[{name:"rows",label:"Max Rows",description:"Maximum rows in horizontal wrap layout (0 = unlimited). Works best with Columns set.",selector:{number:{min:0,max:20,step:1,mode:"slider"}}}]}
              .computeLabel=${e=>e.label||e.name}
              .computeDescription=${e=>e.description||""}
              @value-changed=${e=>a({rows:e.detail.value.rows})}
            ></ha-form>
          </div>`:""}

          <div class="field-group" style="margin-bottom: 16px;">
            <ha-form
              .hass=${t}
              .data=${{gap:null!==(O=q.gap)&&void 0!==O?O:8}}
              .schema=${[{name:"gap",label:(0,v.kg)("editor.dynamic_list.gap",M,"Gap (px)"),description:(0,v.kg)("editor.dynamic_list.gap_desc",M,"Space between generated modules in pixels"),selector:{number:{min:0,max:64,step:1,unit_of_measurement:"px",mode:"slider"}}}]}
              .computeLabel=${e=>e.label||e.name}
              .computeDescription=${e=>e.description||""}
              @value-changed=${e=>a({gap:e.detail.value.gap})}
            ></ha-form>
          </div>

          <div class="field-group" style="margin-bottom: 16px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Horizontal Alignment</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"start",label:"Left"},{value:"center",label:"Center"},{value:"end",label:"Right"},{value:"space-between",label:"Space Between"},{value:"space-around",label:"Space Around"},{value:"stretch",label:"Stretch"}]}}}
              .value=${q.align_h||"center"}
              @value-changed=${e=>a({align_h:e.detail.value||"center"})}
            ></ha-selector>
          </div>

          <div class="field-group" style="margin-bottom: 16px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Vertical Alignment</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"start",label:"Top"},{value:"center",label:"Center"},{value:"end",label:"Bottom"},{value:"stretch",label:"Stretch"}]}}}
              .value=${q.align_v||"center"}
              @value-changed=${e=>a({align_v:e.detail.value||"center"})}
            ></ha-selector>
          </div>

          <div class="field-group" style="margin-bottom: 16px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Sort by</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"default",label:"Default (source order)"},{value:"summary",label:"Summary / name (A–Z or Z–A)"},{value:"due",label:"Due date (todo only)"},{value:"status",label:"Status (todo: incomplete first/last)"}]}}}
              .value=${null!==(E=q.sort_by)&&void 0!==E?E:"default"}
              @value-changed=${e=>a({sort_by:e.detail.value||"default"})}
            ></ha-selector>
          </div>

          ${q.sort_by&&"default"!==q.sort_by?i.qy`
          <div class="field-group" style="margin-bottom: 16px;">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">Sort direction</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"asc",label:"Ascending (A→Z, oldest first, incomplete first)"},{value:"desc",label:"Descending (Z→A, newest first, completed first)"}]}}}
              .value=${null!==(C=q.sort_direction)&&void 0!==C?C:"asc"}
              @value-changed=${e=>a({sort_direction:e.detail.value||"asc"})}
            ></ha-selector>
          </div>`:""}

          <div class="field-group" style="margin-bottom: 16px;">
            <ha-form
              .hass=${t}
              .data=${{limit:null!==(D=q.limit)&&void 0!==D?D:0}}
              .schema=${[{name:"limit",label:"Show Only (items)",description:"Show only the first N items initially. 0 = show all. Set above 0 to enable Show More or Pagination.",selector:{number:{min:0,max:100,step:1,mode:"slider"}}}]}
              .computeLabel=${e=>e.label||e.name}
              .computeDescription=${e=>e.description||""}
              @value-changed=${e=>a({limit:e.detail.value.limit})}
            ></ha-form>
          </div>

          ${(null!==(L=q.limit)&&void 0!==L?L:0)>0?i.qy`
          <div class="field-group">
            <label class="field-title" style="display:block; font-size: 14px; font-weight: 600; margin-bottom: 8px;">When limit reached</label>
            <ha-selector
              .hass=${t}
              .selector=${{select:{options:[{value:"show_more",label:"Show More / Show Less button"},{value:"paginate",label:"Paginate (prev / next)"}]}}}
              .value=${q.limit_behavior||"show_more"}
              @value-changed=${e=>a({limit_behavior:e.detail.value||"show_more"})}
            ></ha-selector>
          </div>`:""}
        </div>

        <!-- Examples Section -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px;"
          >
            Examples
          </div>
          <div class="field-description" style="font-size: 12px; margin-bottom: 16px; color: var(--secondary-text-color); line-height: 1.5;">
            Click <strong>Use</strong> to load an example into the editor above, then swap in your own entity IDs. Each example is fully working — just replace the entity names.
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px;">

            ${[{title:"Doors & Windows",desc:"Binary sensors — icon changes open/closed, color-coded green/red",tpl:w},{title:"Tire Pressure",desc:"Bar per wheel — red if under/over-inflated, orange near threshold",tpl:$},{title:"Lights",desc:"Icon per light — shows dimmer % when on, grey when off",tpl:k},{title:"Temperature Sensors",desc:"Text per sensor — blue when cold, red when hot, green when comfortable",tpl:S},{title:"CPU / Memory / Disk",desc:"Bar per system metric — color shifts at 50% and 80%",tpl:j}].map(e=>i.qy`
              <details style="border: 1px solid var(--divider-color); border-radius: var(--uc-r-8, 8px); overflow: hidden;">
                <summary style="${z} list-style: none; cursor: pointer;">
                  <div style="flex: 1; min-width: 0;">
                    <div style="font-size: 13px; font-weight: 600; color: var(--primary-text-color);">${e.title}</div>
                    <div style="font-size: 11px; color: var(--secondary-text-color); margin-top: 2px;">${e.desc}</div>
                  </div>
                  <button
                    style="${T}"
                    @click=${t=>{t.stopPropagation(),a({dynamic_template:e.tpl})}}
                  >Use</button>
                </summary>
                <pre style="${A}">${e.tpl}</pre>
              </details>
            `)}

          </div>
        </div>

        <!-- Domain Cheat Sheet Section -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px;"
          >
            Domain Cheat Sheet
          </div>
          <div class="field-description" style="font-size: 12px; margin-bottom: 16px; color: var(--secondary-text-color); line-height: 1.5;">
            These templates loop over <strong>every entity</strong> in a domain automatically — no hardcoded entity IDs needed. New entities appear on the card instantly. Replace <code>states.light</code> with any domain below.
          </div>

          <div style="display: flex; flex-direction: column; gap: 10px;">
            ${[{domain:"light",label:"All Lights",icon_on:"mdi:lightbulb",icon_off:"mdi:lightbulb-outline",active_state:"on",icon_color_on:"#ffc107",icon_color_off:"#9e9e9e"},{domain:"switch",label:"All Switches",icon_on:"mdi:toggle-switch",icon_off:"mdi:toggle-switch-off-outline",active_state:"on",icon_color_on:"#4caf50",icon_color_off:"#9e9e9e"},{domain:"binary_sensor",label:"All Binary Sensors",icon_on:"mdi:checkbox-marked-circle",icon_off:"mdi:checkbox-blank-circle-outline",active_state:"on",icon_color_on:"#f44336",icon_color_off:"#4caf50"},{domain:"cover",label:"All Covers (Blinds / Garage)",icon_on:"mdi:window-shutter-open",icon_off:"mdi:window-shutter",active_state:"open",icon_color_on:"#ff9800",icon_color_off:"#4caf50"},{domain:"fan",label:"All Fans",icon_on:"mdi:fan",icon_off:"mdi:fan-off",active_state:"on",icon_color_on:"#2196f3",icon_color_off:"#9e9e9e"},{domain:"media_player",label:"All Media Players",icon_on:"mdi:play-circle",icon_off:"mdi:stop-circle-outline",active_state:"playing",icon_color_on:"#9c27b0",icon_color_off:"#9e9e9e"},{domain:"climate",label:"All Climate / Thermostats",icon_on:"mdi:thermostat",icon_off:"mdi:thermostat",active_state:"heat",icon_color_on:"#f44336",icon_color_off:"#2196f3"},{domain:"person",label:"All People (Presence)",icon_on:"mdi:home-account",icon_off:"mdi:account-arrow-right",active_state:"home",icon_color_on:"#4caf50",icon_color_off:"#9e9e9e"},{domain:"sensor",label:"All Sensors (text)",icon_on:"",icon_off:"",active_state:"",icon_color_on:"",icon_color_off:""}].map(e=>{const t="sensor"===e.domain?`{% set ns = namespace(mods=[]) %}\n{% for entity in states.${e.domain} %}\n  {% set mod = {\n    'id': '${e.domain}_' ~ loop.index,\n    'type': 'text',\n    'text': entity.name ~ ': ' ~ entity.state,\n    'display_mode': 'always', 'display_conditions': []\n  } %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}`:`{% set ns = namespace(mods=[]) %}\n{% for entity in states.${e.domain} %}\n  {% set icon_item = {\n    'id': '${e.domain}_ii_' ~ loop.index,\n    'icon_mode': 'entity',\n    'entity': entity.entity_id,\n    'name': entity.name,\n    'icon_inactive': '${e.icon_off}',\n    'icon_active':   '${e.icon_on}',\n    'active_state':  '${e.active_state}',\n    'inactive_icon_color': '${e.icon_color_off}',\n    'active_icon_color':   '${e.icon_color_on}',\n    'show_name_when_inactive': true, 'show_state_when_inactive': true, 'show_icon_when_inactive': true,\n    'show_name_when_active':   true, 'show_state_when_active':   true, 'show_icon_when_active':   true\n  } %}\n  {% set mod = {'id': '${e.domain}_' ~ loop.index, 'type': 'icon', 'icons': [icon_item], 'display_mode': 'always', 'display_conditions': []} %}\n  {% set ns.mods = ns.mods + [mod] %}\n{% endfor %}\n{{ ns.mods | tojson }}`;return i.qy`
                <details style="border: 1px solid var(--divider-color); border-radius: var(--uc-r-8, 8px); overflow: hidden;">
                  <summary style="${z} list-style: none; cursor: pointer;">
                    <div style="flex: 1; min-width: 0;">
                      <div style="font-size: 13px; font-weight: 600; color: var(--primary-text-color);">${e.label}</div>
                      <div style="font-size: 11px; color: var(--secondary-text-color); margin-top: 2px;">
                        <code>states.${e.domain}</code>
                      </div>
                    </div>
                    <button
                      style="${T}"
                      @click=${e=>{e.stopPropagation(),a({dynamic_template:t})}}
                    >Use</button>
                  </summary>
                  <pre style="${A}">${t}</pre>
                </details>
              `})}
          </div>
        </div>

        <!-- Reference / Key Section -->
        <div
          class="settings-section"
          style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 24px;"
        >
          <div
            class="section-title"
            style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 4px; letter-spacing: 0.5px;"
          >
            Reference & Key
          </div>
          <div class="field-description" style="font-size: 12px; margin-bottom: 16px; color: var(--secondary-text-color); line-height: 1.5;">
            Every template follows the same three-step pattern. Below is a complete reference for beginners and advanced users.
          </div>

          <!-- Pattern -->
          <div style="margin-bottom: 20px;">
            <div style="font-size: 13px; font-weight: 700; color: var(--primary-text-color); margin-bottom: 8px;">The 3-step pattern</div>
            <pre style="${A}">{% set ns = namespace(mods=[]) %}    {# Step 1 — create an empty list #}
{% for item in my_list %}              {# Step 2 — loop over your data  #}
  {% set mod = { 'id': 'mod_' ~ loop.index, 'type': 'text', 'text': item } %}
  {% set ns.mods = ns.mods + [mod] %}
{% endfor %}
{{ ns.mods | tojson }}                {# Step 3 — output as JSON        #}</pre>
          </div>

          <!-- Jinja2 helpers -->
          <div style="margin-bottom: 20px;">
            <div style="font-size: 13px; font-weight: 700; color: var(--primary-text-color); margin-bottom: 8px;">Jinja2 helpers</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
              ${[["states(entity)",'Current state string, e.g. "on", "22.5"'],["state_attr(entity, attr)","Single attribute, e.g. brightness, friendly_name"],["is_state(entity, value)","Returns true/false — great for if conditions"],["loop.index","1-based counter inside a {% for %} loop"],["loop.index0","0-based counter inside a {% for %} loop"],["value | float(0)","Convert state to number, fallback 0 if unavailable"],["value | round(1)","Round to 1 decimal place"],["value | title",'Capitalise first letter — "on" → "On"'],['value | default("N/A")',"Use fallback if value is undefined/none"],["A ~ B","Concatenate strings — equivalent to A + B"]].map(([e,t])=>i.qy`
                <div style="background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.08); border-radius: var(--uc-r-6, 6px); padding: 8px 10px;">
                  <code style="font-size: 11px; color: var(--uc-primary-ink, var(--primary-color)); font-family: 'Fira Code', Consolas, monospace; display: block; margin-bottom: 3px;">${e}</code>
                  <span style="font-size: 11px; color: var(--secondary-text-color);">${t}</span>
                </div>
              `)}
            </div>
          </div>

          <!-- Module type fields -->
          <div style="margin-bottom: 20px;">
            <div style="font-size: 13px; font-weight: 700; color: var(--primary-text-color); margin-bottom: 8px;">Module type fields</div>
            <div style="display: flex; flex-direction: column; gap: 8px;">

              <details style="border: 1px solid var(--divider-color); border-radius: var(--uc-r-6, 6px); overflow: hidden;">
                <summary style="padding: 8px 12px; cursor: pointer; font-size: 12px; font-weight: 600; background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06); color: var(--primary-text-color); list-style: none;">
                  text — plain text with optional color
                </summary>
                <pre style="${A}">{'id': 'unique_id', 'type': 'text',
 'text': 'Hello World',       {# required — the string to display     #}
 'color': '#4caf50',          {# optional — any CSS color             #}
 'display_mode': 'always', 'display_conditions': []}</pre>
              </details>

              <details style="border: 1px solid var(--divider-color); border-radius: var(--uc-r-6, 6px); overflow: hidden;">
                <summary style="padding: 8px 12px; cursor: pointer; font-size: 12px; font-weight: 600; background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06); color: var(--primary-text-color); list-style: none;">
                  icon — entity-linked icon with active/inactive states
                </summary>
                <pre style="${A}">{'id': 'unique_id', 'type': 'icon',
 'icons': [{
   'id': 'icon_item_1',
   'icon_mode': 'entity',         {# 'entity' = HA-linked, 'static' = standalone #}
   'entity': 'binary_sensor.door',
   'name': 'Front Door',          {# label shown below/beside the icon            #}
   'icon_inactive': 'mdi:door-closed',
   'icon_active':   'mdi:door-open',
   'active_state':  'on',         {# state value that triggers the active style    #}
   'inactive_icon_color': '#4caf50',
   'active_icon_color':   '#f44336',
   'show_name_when_inactive': true, 'show_state_when_inactive': true,
   'show_name_when_active':   true, 'show_state_when_active':   true
 }],
 'display_mode': 'always', 'display_conditions': []}</pre>
              </details>

              <details style="border: 1px solid var(--divider-color); border-radius: var(--uc-r-6, 6px); overflow: hidden;">
                <summary style="padding: 8px 12px; cursor: pointer; font-size: 12px; font-weight: 600; background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06); color: var(--primary-text-color); list-style: none;">
                  bar — horizontal progress bar
                </summary>
                <pre style="${A}">{'id': 'unique_id', 'type': 'bar',
 'entity': 'sensor.cpu_percent',  {# entity whose state drives the bar value  #}
 'name':   'CPU',                 {# label shown above the bar                #}
 'bar_color': '#4caf50',          {# optional — bar fill color                #}
 'display_mode': 'always', 'display_conditions': []}</pre>
              </details>

            </div>
          </div>

          <!-- Common required fields -->
          <div>
            <div style="font-size: 13px; font-weight: 700; color: var(--primary-text-color); margin-bottom: 8px;">Fields every module needs</div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
              ${[["id","Must be unique per item — use loop.index to guarantee this"],["type","Module type: text, icon, bar, gauge, markdown …"],["display_mode",'Always set to "always" unless using visibility conditions'],["display_conditions","Always set to [] unless using visibility conditions"]].map(([e,t])=>i.qy`
                <div style="background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.08); border-radius: var(--uc-r-6, 6px); padding: 8px 10px;">
                  <code style="font-size: 11px; color: var(--uc-primary-ink, var(--primary-color)); font-family: 'Fira Code', Consolas, monospace; display: block; margin-bottom: 3px;">${e}</code>
                  <span style="font-size: 11px; color: var(--secondary-text-color);">${t}</span>
                </div>
              `)}
            </div>
          </div>

        </div>

      </div>
    `}renderActionsTab(e,t,o,i){return n.A.render(e,t,e=>i(e))}_parseDescriptionJson(e){if(!e||"string"!=typeof e)return null;const t=e.trim();if(t.startsWith("{")&&t.endsWith("}")||t.startsWith("[")&&t.endsWith("]"))try{const e=JSON.parse(t);return"object"==typeof e&&null!==e?e:null}catch(e){return null}return null}_mapTodoItemsToModules(e,t,o,i){var a,n,s,r;const l=Array.isArray(t)&&t.length>0?e.filter(e=>t.includes(e.item.status)):e,c=o.icon||"mdi:checkbox-marked-circle-outline",d=null!==(n=null!==(a=o.icon_incomplete)&&void 0!==a?a:o.icon)&&void 0!==n?n:c,m=null!==(r=null!==(s=o.icon_completed)&&void 0!==s?s:o.icon)&&void 0!==r?r:"mdi:checkbox-marked-circle",p=[];return l.forEach(({item:e,entityId:t},a)=>{var n,s,r;const l=`${i}_todo_${a}_${(e.uid||a).toString().slice(0,8)}`,c=(e=>{const t=o.primary_field||"summary";return"summary"===t?e.summary||"":"description"===t?e.description||"":"due"===t?e.due||"":"status"===t?"completed"===e.status?"Done":"To do":e.summary||""})(e),u=(e=>{const t=o.secondary_field;return t&&"none"!==t?"summary"===t?e.summary||"":"description"===t?e.description||"":"due"===t?e.due||"":"status"===t?"completed"===e.status?"Done":"To do":"":""})(e),v=c,_=this._parseDescriptionJson(e.description);if(Array.isArray(_)&&_.length>0)return void _.forEach((e,t)=>{if(e&&"object"==typeof e&&!Array.isArray(e)){const o=e,i=o.id||`${l}_${t}`,a=Object.assign(Object.assign({},o),{id:"string"==typeof i?i:`${l}_${t}`,display_mode:o.display_mode||"always",display_conditions:Array.isArray(o.display_conditions)?o.display_conditions:[]});p.push(a)}});let y;if("icon"===o.module_type){const i="completed"===e.status;y={id:l,type:"icon",icons:[{id:`${l}_icon`,icon_mode:"static",entity:t,name:v,icon_inactive:i?m:d,icon_active:m,inactive_icon_color:i?null!==(n=o.icon_color_completed)&&void 0!==n?n:"var(--primary-color)":null!==(s=o.icon_color_incomplete)&&void 0!==s?s:"var(--secondary-text-color)",active_icon_color:null!==(r=o.icon_color_completed)&&void 0!==r?r:"var(--primary-color)",show_name_when_inactive:!0,show_state_when_inactive:!1,show_icon_when_inactive:!0,show_name_when_active:!0,show_state_when_active:!1,show_icon_when_active:!0}],display_mode:"always",display_conditions:[]}}else{const i=u?`${c} — ${u}`:c,a="completed"===e.status,n={id:l,type:"text",text:i,display_mode:"always",display_conditions:[],icon:a?m:d,icon_color:a?o.icon_color_completed:o.icon_color_incomplete,icon_position:("none"===o.icon_position?"none":o.icon_position)||"before",alignment:o.alignment||"left"};o.allow_tap_to_complete&&e.uid&&(n.tap_action={action:"perform-action",service:"todo.update_item",target:{entity_id:t},service_data:{item:e.uid,status:a?"needs_action":"completed"}}),y=n}if(_&&!Array.isArray(_)&&"object"==typeof _){const e=_,t=Object.assign(Object.assign({},y),e);t.id||(t.id=y.id),t.display_mode||(t.display_mode="always"),void 0===t.display_conditions&&(t.display_conditions=[]),p.push(t)}else p.push(y)}),p}renderPreview(e,t,o,a){var n,y,h,g,f,b,x,w,$,k,S,j,z,A,T;const C=e,D=(null===(n=null==t?void 0:t.locale)||void 0===n?void 0:n.language)||"en",L=(()=>{const e=String(C.source_type||"template").toLowerCase();return"todo"===e?"todo":"todo-template"===e?"todo-template":"action"===e?"action":"template"})();if(!t)return this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_waiting_ha",D,"Waiting for Home Assistant"),(0,v.kg)("editor.dynamic_list.error_waiting_ha_desc",D,"This module requires a live connection"),"mdi:loading");this._prevHass&&this._prevHass!==t&&this._prevHass.__uvc_todo_cache&&(t.__uvc_todo_cache||(t.__uvc_todo_cache=Object.create(null)),Object.assign(t.__uvc_todo_cache,this._prevHass.__uvc_todo_cache)),this._prevHass=t;let q=[];if("todo"===L){const e=this._firstTodoEntity(t),o=t=>((null==t?void 0:t.trim())||e||"").trim(),a=o(null!==(y=C.todo_entity)&&void 0!==y?y:""),n=(C.todo_entities||[]).map(e=>o(e)).filter(e=>e&&e!==a),s=a?[a,...n]:n.length?n:e?[e]:[];if(0===s.length)return this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_no_todo",D,"No Todo List"),(0,v.kg)("editor.dynamic_list.error_no_todo_desc",D,'Add a to-do list (e.g. Local Todo) or choose one in the General tab. Use "Default (first available)" when you have at least one todo entity.'),"mdi:format-list-checks");this._todoService||(this._todoService=new r.i);const l=t.__uvc_todo_cache,c=()=>{this.triggerPreviewUpdate()};let d=!1;for(const e of s)void 0===(null==l?void 0:l[e])&&(d=!0,this._todoService.getItems(t,e,c));if(d)return i.qy`
          <div
            style="
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              padding: 16px;
              color: var(--secondary-text-color);
              font-size: 13px;
            "
          >
            <ha-icon icon="mdi:loading" style="--mdc-icon-size: 16px; animation: spin 1s linear infinite;"></ha-icon>
            Loading todo items…
          </div>
        `;const m=[];s.forEach(e=>{((null==l?void 0:l[e])||[]).forEach(t=>m.push({item:t,entityId:e}))});const p=C.sort_by||"default",u=C.sort_direction||"asc";if("default"!==p){const e="asc"===u?1:-1;m.sort((t,o)=>{if("summary"===p){const i=(t.item.summary||"").toLowerCase(),a=(o.item.summary||"").toLowerCase();return e*(i<a?-1:i>a?1:0)}if("due"===p){const i=t.item.due||"",a=o.item.due||"",n=i?new Date(i).getTime():0,s=a?new Date(a).getTime():0;return e*(n-s)}if("status"===p){const i=e=>"completed"===e?1:0;return e*(i(t.item.status)-i(o.item.status))}return 0})}const _=C.todo_item_template||{module_type:"text",primary_field:"summary",secondary_field:"due",icon:"mdi:checkbox-marked-circle-outline"};q=this._mapTodoItemsToModules(m,C.todo_statuses,_,C.id)}else if("todo-template"===L){const e=this._firstTodoEntity(t),a=t=>((null==t?void 0:t.trim())||e||"").trim(),n=a(null!==(h=C.todo_entity)&&void 0!==h?h:""),d=(C.todo_entities||[]).map(e=>a(e)).filter(e=>e&&e!==n),m=n?[n,...d]:d.length?d:e?[e]:[];if(0===m.length)return this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_no_todo",D,"No Todo List"),(0,v.kg)("editor.dynamic_list.error_no_todo_entity_desc",D,"Choose a to-do list entity in the General tab."),"mdi:format-list-checks");const p=null===(g=C.todo_dynamic_template)||void 0===g?void 0:g.trim();if(!p)return this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_add_template",D,"Add a Template"),(0,v.kg)("editor.dynamic_list.error_add_template_todo_desc",D,"Enter a Jinja2 template in the General tab to map your todo items to modules."),"mdi:code-braces");this._todoService||(this._todoService=new r.i);const u=t.__uvc_todo_cache,_=()=>{this.triggerPreviewUpdate()};let y=!1;for(const e of m)void 0===(null==u?void 0:u[e])&&(y=!0,this._todoService.getItems(t,e,_));if(y)return i.qy`
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;padding:16px;color:var(--secondary-text-color);font-size:13px;">
            <ha-icon icon="mdi:loading" style="--mdc-icon-size:16px;animation:spin 1s linear infinite;"></ha-icon>
            Loading todo items…
          </div>`;const f=C.todo_statuses,b=[];m.forEach(e=>{((null==u?void 0:u[e])||[]).forEach(t=>{f&&0!==f.length&&!f.includes(t.status)||b.push(Object.assign(Object.assign({},t),{entity_id:e}))})});const x=JSON.stringify(b),w=`{% set items = ${x} %}\n${p}`;this._templateService?this._templateService.updateHass(t):this._templateService=new s.I(t),t.__uvc_template_strings||(t.__uvc_template_strings={});const $=(0,l.KD)(w,t,o),k=`layout_mods_dynlist_todotpl_${C.id}`,S=`${(0,c.Qq)(m,t)}|n:${b.length}|j:${this._hashString(x)}`;this._templateService.subscribeToTemplate($,k,()=>{this._recordTemplateEntities(C.id,k),this.triggerPreviewUpdate()},{},o,S),this._recordTemplateEntities(C.id,k);const j=this._readTemplateResult(t,k);if(!j)return i.qy`
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;padding:16px;color:var(--secondary-text-color);font-size:13px;">
            <ha-icon icon="mdi:loading" style="--mdc-icon-size:16px;animation:spin 1s linear infinite;"></ha-icon>
            Evaluating template…
          </div>`;try{const e=Array.isArray(j)?j:JSON.parse(String(j).trim());q=Array.isArray(e)?e:[]}catch(e){return console.error("[UltraCard] Dynamic List (todo-template): parse error",j,e),this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_invalid_template",D,"Invalid Template Output"),(0,v.kg)("editor.dynamic_list.error_invalid_template_desc",D,"Template must output a JSON array via {{ ns.mods | tojson }}."),"mdi:alert-circle-outline")}}else if("action"===L){const e=C.action_source;if(!(null==e?void 0:e.domain)||!(null==e?void 0:e.service))return this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_configure_action",D,"Configure an Action"),(0,v.kg)("editor.dynamic_list.error_configure_action_desc",D,"Set the Domain and Service in the General tab."),"mdi:lightning-bolt");const a=null===(f=C.action_template)||void 0===f?void 0:f.trim();if(!a)return this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_add_template",D,"Add a Template"),(0,v.kg)("editor.dynamic_list.error_add_template_action_desc",D,"Enter a Jinja2 template in the General tab to map the service response to modules."),"mdi:code-braces");const n=`__uvc_action_${C.id}`,r=this._actionCache.get(n),d=()=>{this.triggerPreviewUpdate()},m=async()=>{var o,i;if(!this._actionFetching.has(n)){this._actionFetching.add(n);try{const a=e.service_data?Object.assign({},e.service_data):{},s=await t.callService(e.domain,e.service,a,void 0,!0,!0);this._actionCache.set(n,null!==(i=null!==(o=null==s?void 0:s.response)&&void 0!==o?o:s)&&void 0!==i?i:{})}catch(e){console.warn("[UltraCard] Dynamic List action source failed:",e),this._actionCache.set(n,{})}finally{this._actionFetching.delete(n),d()}}};if(void 0===r)return m(),i.qy`
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;padding:16px;color:var(--secondary-text-color);font-size:13px;">
            <ha-icon icon="mdi:loading" style="--mdc-icon-size:16px;animation:spin 1s linear infinite;"></ha-icon>
            Calling action…
          </div>`;const p=null!==(b=e.watch_entities)&&void 0!==b?b:[],u=p.join(",");if(this._actionWatchKeys.get(n)!==u&&(null===(x=this._actionWatchUnsubs.get(n))||void 0===x||x(),this._actionWatchUnsubs.delete(n),this._actionWatchKeys.set(n,u),p.length>0)){const e=t.connection;null===(w=null==e?void 0:e.subscribeEvents)||void 0===w||w.call(e,e=>{var t;p.includes(null===(t=null==e?void 0:e.data)||void 0===t?void 0:t.entity_id)&&m()},"state_changed").then(e=>{this._actionWatchKeys.get(n)===u?this._actionWatchUnsubs.set(n,e):e()}).catch(()=>{})}const _=null!==($=e.refresh_interval)&&void 0!==$?$:0,y=this._actionTimers.get(n);if(y&&y.intervalSec!==_&&(clearInterval(y.timer),this._actionTimers.delete(n)),_>0&&!this._actionTimers.has(n)){const e=setInterval(m,1e3*_);this._actionTimers.set(n,{timer:e,intervalSec:_})}const h=JSON.stringify(r),g=`{% set response = ${h} %}\n${a}`;this._templateService?this._templateService.updateHass(t):this._templateService=new s.I(t),t.__uvc_template_strings||(t.__uvc_template_strings={});const k=(0,l.KD)(g,t,o),S=`layout_mods_dynlist_action_${C.id}`,j=e.watch_entities||[],z=`${(0,c.Qq)(j,t)}|r:${this._hashString(h)}`;this._templateService.subscribeToTemplate(k,S,()=>{this._recordTemplateEntities(C.id,S),d()},{},o,z),this._recordTemplateEntities(C.id,S);const A=this._readTemplateResult(t,S);if(!A)return i.qy`
          <div style="display:flex;align-items:center;justify-content:center;gap:8px;padding:16px;color:var(--secondary-text-color);font-size:13px;">
            <ha-icon icon="mdi:loading" style="--mdc-icon-size:16px;animation:spin 1s linear infinite;"></ha-icon>
            Evaluating template…
          </div>`;try{const e=Array.isArray(A)?A:JSON.parse(String(A).trim());q=Array.isArray(e)?e:[]}catch(e){return console.error("[UltraCard] Dynamic List (action): parse error",A,e),this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_invalid_template",D,"Invalid Template Output"),(0,v.kg)("editor.dynamic_list.error_invalid_template_action_desc",D,"Template must output a JSON array via {{ ns.mods | tojson }}."),"mdi:alert-circle-outline")}}else{if(!C.dynamic_template||""===C.dynamic_template.trim())return this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_add_jinja_template",D,"Add a Jinja2 Template"),(0,v.kg)("editor.dynamic_list.error_add_jinja_template_desc",D,"Enter a template in the General tab to generate modules dynamically"),"mdi:code-braces");this._templateService?this._templateService.updateHass(t):this._templateService=new s.I(t),t.__uvc_template_strings||(t.__uvc_template_strings={});const e=(0,l.KD)(C.dynamic_template,t,o),a=this._hashString(e),n=`layout_mods_dynlist_${C.id}_${a}`;this._templateService.subscribeToTemplate(e,n,()=>{this._recordTemplateEntities(C.id,n),this.triggerPreviewUpdate()},{},o),this._recordTemplateEntities(C.id,n);const r=this._readTemplateResult(t,n);if(!r)return i.qy`
          <div
            style="
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              padding: 16px;
              color: var(--secondary-text-color);
              font-size: 13px;
            "
          >
            <ha-icon icon="mdi:loading" style="--mdc-icon-size: 16px; animation: spin 1s linear infinite;"></ha-icon>
            Evaluating template…
          </div>
        `;if(Array.isArray(r))q=r;else if(null!==r&&"object"==typeof r)q=[];else try{const e=JSON.parse(String(r).trim());q=Array.isArray(e)?e:[]}catch(e){return console.error("[UltraCard] Dynamic List: failed to parse template output:",r,e),this.renderGradientErrorState((0,v.kg)("editor.dynamic_list.error_invalid_template",D,"Invalid Template Output"),(0,v.kg)("editor.dynamic_list.error_invalid_template_jinja_desc",D,"Template must output a JSON array. End your template with {{ ns.mods | tojson }}."),"mdi:alert-circle-outline")}const c=C.sort_by||"default",d=C.sort_direction||"asc";if("summary"===c&&q.length>0){const e="asc"===d?1:-1,t=e=>{var t,o,i,a,n;return(null!==(n=null!==(o=null!==(t=e.text)&&void 0!==t?t:e.name)&&void 0!==o?o:null===(a=null===(i=e.icons)||void 0===i?void 0:i[0])||void 0===a?void 0:a.name)&&void 0!==n?n:"").toString().toLowerCase()};q=[...q].sort((o,i)=>e*(t(o)<t(i)?-1:t(o)>t(i)?1:0))}}if(0===q.length){const e="todo"===L||"todo-template"===L,t=e?"No to-do items":"Template returned an empty list";return i.qy`
        <div
          style="
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 16px;
            color: var(--secondary-text-color);
            font-size: 13px;
          "
        >
          <ha-icon icon="${e?"mdi:format-list-checks":"mdi:playlist-remove"}" style="--mdc-icon-size: 16px;"></ha-icon>
          ${t}
        </div>
      `}const M=(0,d.oD)(),J=C.direction||"horizontal",P=null!==(k=C.gap)&&void 0!==k?k:8,W=!1!==C.wrap,I=null!==(S=C.columns)&&void 0!==S?S:4,U=null!==(j=C.rows)&&void 0!==j?j:0,N=null!==(z=C.limit)&&void 0!==z?z:0,B=C.limit_behavior||"show_more",H=C.align_h||"center",R=C.align_v||"center",G=C.id;let F=q;if(U>0&&"horizontal"===J){const e=I>0?U*I:U;F=q.slice(0,e)}const K=N>0&&N<F.length;let Z=F,V=i.qy``;if(K)if("show_more"===B){const e=null!==(A=this._expandedModules.get(G))&&void 0!==A&&A;Z=e?F:F.slice(0,N);const t=F.length-N;V=e?i.qy`
              <button style="${O}" @click=${()=>{this._expandedModules.set(G,!1),this.triggerPreviewUpdate()}}>
                <ha-icon icon="mdi:chevron-up" style="--mdc-icon-size:16px;"></ha-icon>
                Show less
              </button>`:i.qy`
              <button style="${O}" @click=${()=>{this._expandedModules.set(G,!0),this.triggerPreviewUpdate()}}>
                <ha-icon icon="mdi:chevron-down" style="--mdc-icon-size:16px;"></ha-icon>
                Show ${t} more
              </button>`}else{const e=Math.ceil(F.length/N),t=Math.min(null!==(T=this._currentPage.get(G))&&void 0!==T?T:0,e-1);Z=F.slice(t*N,t*N+N),V=i.qy`
          <div style="${"\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  padding: 4px 0;\n"}">
            <button
              style="${E}${0===t?"opacity:0.35;pointer-events:none;":""}"
              @click=${()=>{this._currentPage.set(G,Math.max(0,t-1)),this.triggerPreviewUpdate()}}
            ><ha-icon icon="mdi:chevron-left" style="--mdc-icon-size:18px;"></ha-icon></button>
            <span style="font-size:12px;color:var(--secondary-text-color);">${t+1} / ${e}</span>
            <button
              style="${E}${t>=e-1?"opacity:0.35;pointer-events:none;":""}"
              @click=${()=>{this._currentPage.set(G,Math.min(e-1,t+1)),this.triggerPreviewUpdate()}}
            ><ha-icon icon="mdi:chevron-right" style="--mdc-icon-size:18px;"></ha-icon></button>
          </div>`}const Q=I>0,Y=Q?`display:grid;grid-template-columns:repeat(${I},1fr);gap:${P}px;width:100%;justify-items:${"space-between"===H||"space-around"===H?"center":H};align-items:${R};`:"horizontal"===J?`display:flex;flex-direction:row;flex-wrap:${W?"wrap":"nowrap"};gap:${P}px;width:100%;justify-content:${H};align-items:${R};`:`display:flex;flex-direction:column;gap:${P}px;width:100%;align-items:${"space-between"===H||"space-around"===H?"center":H};justify-content:${R};`,X=!Q&&"horizontal"===J,ee=Z.map(e=>{var n,s,r,l,c,d,v,y;if(!m.S.evaluateModuleVisibility(e))return i.qy``;const h=M.getModule(e.type);if(!h)return u.E.renderModuleLoadingState(e,()=>this.triggerPreviewUpdate());const g=(null===(s=null===(n=h.metadata)||void 0===n?void 0:n.tags)||void 0===s?void 0:s.includes("pro"))||(null===(l=null===(r=h.metadata)||void 0===r?void 0:r.tags)||void 0===l?void 0:l.includes("premium"))||!1;let f=!1;const b=p.xd.checkIntegrationAuth(t);if("pro"===(null===(c=null==b?void 0:b.subscription)||void 0===c?void 0:c.tier)&&"active"===(null===(d=null==b?void 0:b.subscription)||void 0===d?void 0:d.status))f=!0;else if(p.xd.isAuthenticated()){const e=p.xd.getCurrentUser();"pro"===(null===(v=null==e?void 0:e.subscription)||void 0===v?void 0:v.tier)&&"active"===(null===(y=null==e?void 0:e.subscription)||void 0===y?void 0:y.status)&&(f=!0)}if(g&&!f)return i.qy`<div style="font-size:11px; color: var(--warning-color); padding: 4px;">🔒 Pro module</div>`;const x=Object.assign(Object.assign(Object.assign(Object.assign({},C.design||{}),void 0!==C.font_size&&null!==C.font_size&&{font_size:C.font_size}),void 0!==C.color&&null!==C.color&&{color:C.color}),void 0!==C.font_family&&null!=C.font_family&&{font_family:C.font_family}),w=Object.assign(Object.assign({},e),{design:Object.assign(Object.assign({},x),e.design||{})}),$=h.renderPreview((0,_.l8)(w),t,o,a),k=Q||"vertical"!==J||"center"!==H&&"end"!==H?"":`width: fit-content; max-width: 100%; align-self: ${"center"===H?"center":"flex-end"};`,S=k?i.qy`<div style="${k}">${$}</div>`:$;return X?i.qy`<div style="${"flex: 0 0 auto; min-width: 0;"}">${S}</div>`:S});return this.wrapWithAnimation(i.qy`
      <div style="display:flex;flex-direction:column;gap:8px;width:100%;">
        <div style="${Y}">${ee}</div>
        ${V}
      </div>
    `,e,t)}validate(e){var t,o;const i=e,a=[],n=String(i.source_type||"template").toLowerCase();return"todo"===n?i.todo_entity&&i.todo_entity.trim()||a.push("todo_entity is required when source is Todo List"):"todo-template"===n?i.todo_dynamic_template&&i.todo_dynamic_template.trim()||a.push("todo_dynamic_template is required when source is Todo List + Template"):"action"===n?((null===(t=i.action_source)||void 0===t?void 0:t.domain)&&(null===(o=i.action_source)||void 0===o?void 0:o.service)||a.push("action_source.domain and action_source.service are required when source is Action"),i.action_template&&i.action_template.trim()||a.push("action_template is required when source is Action")):i.dynamic_template&&""!==i.dynamic_template.trim()||a.push("dynamic_template is required when source is Template"),{valid:0===a.length,errors:a}}}},3647(e,t,o){o.d(t,{i:()=>a});const i="__uvc_todo_cache";class a{constructor(){this._unsubByEntity=new Map,this._callbacksByEntity=new Map}async getItems(e,t,o){if(!e||!t)return[];e[i]||(e[i]=Object.create(null));const a=e[i],n=()=>{if(o){let e=this._callbacksByEntity.get(t);e||(e=new Set,this._callbacksByEntity.set(t,e)),e.add(o)}},s=()=>{const e=this._callbacksByEntity.get(t);e&&e.forEach(e=>{try{e()}catch(e){}})},r=async()=>{var o;try{const i=await e.callService("todo","get_items",{entity_id:t},void 0,!0,!0),n=null!==(o=null==i?void 0:i.response)&&void 0!==o?o:{};let s=[];const r=n[t];if(Array.isArray(null==r?void 0:r.items))s=r.items;else if(Array.isArray(null==r?void 0:r.todo_items))s=r.todo_items;else if(Array.isArray(r))s=r;else if(Array.isArray(n))s=n;else if("object"==typeof n&&null!==n){const e=Object.keys(n).find(e=>e.startsWith("todo.")),t=e?n[e]:void 0;Array.isArray(null==t?void 0:t.items)?s=t.items:Array.isArray(null==t?void 0:t.todo_items)?s=t.todo_items:Array.isArray(t)&&(s=t)}return 0===s.length&&(r||n&&Object.keys(n).length>0)&&console.warn("[UltraCard] todo.get_items: unexpected response shape",{entityId:t,responseKeys:Object.keys(n),entry:r?Object.keys(r):null}),a[t]=s,s}catch(e){return console.warn("[UltraCard] todo.get_items failed for",t,e),a[t]=[],[]}};if(void 0!==a[t])return n(),this._ensureSubscription(e,t,r,s),a[t];const l=await r();return n(),this._ensureSubscription(e,t,r,s),l}_ensureSubscription(e,t,o,i){if(this._unsubByEntity.has(t))return;const a=e.connection;(null==a?void 0:a.subscribeEvents)&&a.subscribeEvents(e=>{var a;(null===(a=null==e?void 0:e.data)||void 0===a?void 0:a.entity_id)===t&&o().then(()=>i())},"state_changed").then(e=>{this._unsubByEntity.set(t,e)}).catch(()=>{})}unsubscribeEntity(e){const t=this._unsubByEntity.get(e);if(t){try{t()}catch(e){}this._unsubByEntity.delete(e)}this._callbacksByEntity.delete(e)}invalidateCache(e,t){if(!e||!t)return;const o=e[i];o&&t in o&&delete o[t]}}},6673(e,t,o){o.d(t,{W:()=>a,p:()=>i});class i{constructor(e=32){this._cache=new Map,this._limit=e}read(e,t,o,i){const a=this._cache.get(e);if(a&&a.key===o&&function(e,t){if(e.length!==t.length)return!1;for(let o=0;o<e.length;o++)if(e[o]!==t[o])return!1;return!0}(a.deps,t))return a.value;const n=i();if(this._cache.set(e,{deps:t,key:o,value:n}),this._cache.size>this._limit){const e=this._cache.keys().next().value;void 0!==e&&this._cache.delete(e)}return n}forget(e){this._cache.delete(e)}clear(){this._cache.clear()}}function a(...e){try{return JSON.stringify(e)}catch(e){return`__unserializable__${Math.random()}`}}}};