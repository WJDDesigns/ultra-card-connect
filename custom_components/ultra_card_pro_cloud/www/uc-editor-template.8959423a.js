export const __webpack_esm_ids__=[1879];export const __webpack_esm_modules__={9511(t,e,r){r.r(e),r.d(e,{UltraTemplateEditor:()=>_});var o=r(2618),i=r(4791),a=/*#__PURE__*/r(1371),n=/*#__PURE__*/r(6585),s=/*#__PURE__*/r(5230),c=/*#__PURE__*/r(7404),l=/*#__PURE__*/r(7967),d=/*#__PURE__*/r(4576);const m=["if","elif","else","endif","for","endfor","in","is","not","and","or","true","false","none","True","False","None","set","endset","block","endblock","macro","endmacro","call","endcall","filter","endfilter"],p=["abs","attr","batch","capitalize","center","default","dictsort","escape","filesizeformat","first","float","forceescape","format","groupby","indent","int","join","last","length","list","lower","map","max","min","pprint","random","reject","rejectattr","replace","reverse","round","safe","select","selectattr","slice","sort","string","striptags","sum","title","tojson","trim","truncate","unique","upper","urlencode","urlize","wordcount","wordwrap","xmlattr","as_timestamp","timestamp_custom","timestamp_local","timestamp_utc","is_defined","regex_match","regex_replace","regex_search","regex_findall","distance","closest","expand","device_entities","integration_entities","area_entities","area_devices","slugify"],u=["states","state_attr","is_state","is_state_attr","has_value","states.domain","now","today_at","utcnow","as_datetime","as_local","as_timestamp","device_id","device_attr","is_device_attr","area_id","area_name","area_entities","area_devices","integration_entities","device_entities","closest","distance","expand","log","sin","cos","tan","sqrt","e","pi","max","min","float","int","bool","round"];function h(t){return t&&t.states?Object.keys(t.states).map(e=>({label:e,type:"variable",detail:t.states[e].attributes.friendly_name||"entity",info:`State: ${t.states[e].state}`})):[]}function f(){return p.map(t=>({label:t,type:"function",detail:"filter",apply:t}))}(0,c.et)([...m.map(t=>({label:t,type:"keyword"})),...p.map(t=>({label:t,type:"function",detail:"filter"})),...u.map(t=>({label:t,type:"function",detail:"HA function",apply:t.endsWith(")")?t:`${t}()`}))]),d.Tg.define({startState:()=>({inBlock:!1,inVariable:!1}),token:(t,e)=>{if(t.match("{{"))return e.inVariable=!0,"bracket";if(t.match("}}"))return e.inVariable=!1,"bracket";if(t.match("{%"))return e.inBlock=!0,"bracket";if(t.match("%}"))return e.inBlock=!1,"bracket";if(t.match("{#"))return t.skipToEnd(),"comment";if(e.inBlock||e.inVariable){if(t.match(/\b(if|elif|else|endif|for|endfor|in|is|not|and|or|true|false|none)\b/i))return"keyword";if(t.match(/\b(states|state_attr|is_state|now|as_timestamp)\b/))return"function";if(t.match(/"([^"\\]|\\.)*"/)||t.match(/'([^'\\]|\\.)*'/))return"string";if(t.match(/\b\d+(\.\d+)?\b/))return"number";if(t.match("|"))return"operator"}return t.next(),null}});var g,b=/*#__PURE__*/r(1001),v=function(t,e,r,o){var i,a=arguments.length,n=a<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,r):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,r,o);else for(var s=t.length-1;s>=0;s--)(i=t[s])&&(n=(a<3?i(n):a>3?i(e,r,n):i(e,r))||n);return a>3&&n&&Object.defineProperty(e,r,n),n};let _=g=class extends o.WF{constructor(){super(...arguments),this.value="",this.placeholder="",this.minHeight=100,this.maxHeight=400,this._isUpdating=!1,this._userIsTyping=!1}static get styles(){return o.AH`
      :host {
        display: block;
        width: 100%;
      }

      .editor-container {
        border: 1px solid var(--divider-color);
        border-radius: 4px;
        overflow: hidden;
        background: var(--code-editor-background-color, var(--card-background-color));
      }

      .cm-editor {
        font-family: 'Courier New', Consolas, Monaco, monospace;
        font-size: 13px;
      }

      .cm-scroller {
        overflow: auto;
      }

      .cm-content {
        padding: 8px 0;
      }

      .cm-line {
        padding: 0 8px;
      }

      /* Theme integration with Home Assistant */
      .cm-editor.cm-focused {
        outline: 2px solid var(--primary-color);
        outline-offset: -1px;
      }

      /* Autocomplete styling - force proper z-index and colors */
      .cm-tooltip-autocomplete {
        background: var(--card-background-color) !important;
        border: 1px solid var(--divider-color) !important;
        border-radius: 4px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2) !important;
        z-index: ${b.Mu.AUTOCOMPLETE} !important;
      }

      .cm-tooltip.cm-tooltip-autocomplete > ul {
        background: var(--card-background-color) !important;
      }

      .cm-tooltip.cm-tooltip-autocomplete > ul > li {
        color: var(--primary-text-color) !important;
        background: transparent !important;
      }

      .cm-tooltip.cm-tooltip-autocomplete > ul > li[aria-selected] {
        background: var(--primary-color) !important;
        color: var(--text-primary-color, white) !important;
      }

      .cm-completionLabel {
        color: var(--primary-text-color) !important;
      }

      .cm-completionDetail {
        color: var(--secondary-text-color) !important;
        font-style: italic;
        opacity: 0.8;
      }

      .cm-completionInfo {
        background: var(--secondary-background-color) !important;
        border: 1px solid var(--divider-color) !important;
        color: var(--primary-text-color) !important;
      }

      /* Syntax highlighting for light theme */
      :host-context([data-theme='light']) .cm-editor,
      .cm-editor {
        --cm-keyword: #0000ff;
        --cm-function: #795e26;
        --cm-variable: #001080;
        --cm-string: #a31515;
        --cm-number: #098658;
        --cm-comment: #008000;
        --cm-operator: #000000;
        --cm-bracket: #0431fa;
        --cm-property: #001080;
        --cm-atom: #0000ff;
        color: var(--primary-text-color);
      }

      /* Syntax highlighting for dark theme */
      :host-context([data-theme='dark']) .cm-editor,
      :host([theme='dark']) .cm-editor {
        --cm-keyword: #569cd6;
        --cm-function: #dcdcaa;
        --cm-variable: #9cdcfe;
        --cm-string: #ce9178;
        --cm-number: #b5cea8;
        --cm-comment: #6a9955;
        --cm-operator: #d4d4d4;
        --cm-bracket: #ffd700;
        --cm-property: #9cdcfe;
        --cm-atom: #569cd6;
        color: var(--primary-text-color);
      }

      .cm-keyword {
        color: var(--cm-keyword);
        font-weight: bold;
      }

      .cm-function {
        color: var(--cm-function);
      }

      .cm-variableName {
        color: var(--cm-variable);
      }

      .cm-string {
        color: var(--cm-string);
      }

      .cm-number {
        color: var(--cm-number);
      }

      .cm-comment {
        color: var(--cm-comment);
        font-style: italic;
      }

      .cm-operator {
        color: var(--cm-operator);
      }

      .cm-bracket {
        color: var(--cm-bracket);
      }

      .cm-propertyName {
        color: var(--cm-property);
      }

      .cm-atom {
        color: var(--cm-atom);
      }

      /* Placeholder styling */
      .cm-placeholder {
        color: var(--secondary-text-color);
        opacity: 0.6;
      }

      /* Selection */
      .cm-selectionBackground {
        background: var(--primary-color) !important;
        opacity: 0.3;
      }

      .cm-focused .cm-selectionBackground {
        background: var(--primary-color) !important;
        opacity: 0.3;
      }

      /* Cursor - make it highly visible */
      .cm-cursor,
      .cm-cursor-primary {
        border-left: 2px solid var(--primary-text-color) !important;
        border-left-color: var(--primary-text-color) !important;
        margin-left: -1px;
      }

      .cm-focused .cm-cursor,
      .cm-focused .cm-cursor-primary {
        border-left: 2px solid var(--primary-color) !important;
        border-left-color: var(--primary-color) !important;
      }

      /* Active line */
      .cm-activeLine {
        background: var(--secondary-background-color);
      }

      /* Gutters */
      .cm-gutters {
        background: var(--secondary-background-color);
        border-right: 1px solid var(--divider-color);
        color: var(--secondary-text-color);
      }

      .cm-lineNumbers .cm-gutterElement {
        padding: 0 8px;
      }
    `}firstUpdated(t){super.firstUpdated(t),this._initializeEditor()}updated(t){if(super.updated(t),!this._isUpdating&&!this._userIsTyping){if(t.has("value")&&this._editor){const t=this._editor.state.doc.toString(),e=this._editor.hasFocus;if(t!==this.value&&!e&&!this._userIsTyping){this._isUpdating=!0;const e=this._editor.state.selection.main;this._editor.dispatch({changes:{from:0,to:t.length,insert:this.value},selection:e.from<=this.value.length?e:void 0}),this._isUpdating=!1}}if(t.has("hass")&&this._editor&&this.hass){const e=t.get("hass");if(!(e&&Object.keys(e.states||{}).length===Object.keys(this.hass.states||{}).length||this._editor.hasFocus||this._userIsTyping)){const t=this._editor.hasFocus,e=this._editor.state.selection.main;this._reinitializeEditor(),t&&e&&requestAnimationFrame(()=>{this._editor&&e.from<=this._editor.state.doc.length&&(this._editor.focus(),this._editor.dispatch({selection:{anchor:e.from,head:e.to}}))})}}}}disconnectedCallback(){super.disconnectedCallback(),this._destroyEditor()}_initializeEditor(){var t;const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector(".editor-container");if(!e)return;const r=[a.Lz.lineWrapping,a.w4.of([...s.pw,s.Yc]),(0,l.Q2)(),(0,c.yU)({override:this.hass?[(i=this.hass,t=>{const e=t.matchBefore(/[\w.]+/);if(!e)return null;const r=t.state.doc.toString(),o=t.pos,a=r.substring(0,o),n=(r.substring(o),a.lastIndexOf("{{")>a.lastIndexOf("}}")),s=a.lastIndexOf("{%")>a.lastIndexOf("%}");if(!n&&!s&&e.from===e.to)return null;const c=[],l=e.text;if(/states\(['"]?$/.test(a)||/is_state\(['"]?$/.test(a))c.push(...h(i));else if(/state_attr\(['"][^'"]*['"],\s*['"]?$/.test(a)){const t=a.match(/state_attr\(['"]([^'"]+)['"]/);t&&t[1]&&c.push(...function(t,e){if(!t||!t.states||!t.states[e])return[];const r=t.states[e];return Object.keys(r.attributes||{}).map(t=>({label:t,type:"property",detail:"attribute",info:`${String(r.attributes[t])}`}))}(i,t[1]))}else/\|\s*\w*$/.test(a)?c.push(...f()):/states\.\w*$/.test(a)?c.push(...function(t){if(!t||!t.states)return[];const e=new Set;return Object.keys(t.states).forEach(t=>{const r=t.split(".")[0];e.add(r)}),Array.from(e).map(t=>({label:t,type:"namespace",detail:"domain"}))}(i)):/^[\w]+\.[\w]*$/.test(l)||/['"][\w]+\.[\w]*$/.test(a)?c.push(...h(i)):(s&&c.push(...m.map(t=>({label:t,type:"keyword"}))),c.push(...u.map(t=>({label:t,type:"function",detail:"HA function",apply:t.includes("(")?t:`${t}()`})),...h(i),...f()));const d=Array.from(new Map(c.map(t=>[t.label,t])).values());return{from:e.from,to:e.to,options:d,validFor:/^[\w.]*$/}})]:[],activateOnTyping:!0,maxRenderedOptions:20,closeOnBlur:!1}),a.Lz.contentAttributes.of({"aria-placeholder":this.placeholder}),a.Lz.updateListener.of(t=>{if(t.docChanged){this._userIsTyping=!0;const e=t.state.doc.toString();e===this.value||this._isUpdating||(this.value=e,requestAnimationFrame(()=>{this._dispatchValueChanged(e),setTimeout(()=>{this._userIsTyping=!1},150)}))}}),a.Lz.focusChangeEffect.of((t,e)=>(e&&(this._userIsTyping=!0),null)),a.Lz.theme({"&":{minHeight:`${this.minHeight}px`,maxHeight:`${this.maxHeight}px`},".cm-scroller":{overflow:"auto"},".cm-content":{caretColor:"var(--primary-color)"},".cm-cursor, .cm-dropCursor":{borderLeftColor:"var(--primary-color)"}}),a.Lz.domEventHandlers({keydown:t=>(t.stopPropagation(),t.stopImmediatePropagation(),!1),keypress:t=>(t.stopPropagation(),t.stopImmediatePropagation(),!1)})],o=n.$t.create({doc:this.value,extensions:r});var i;this._editor=new a.Lz({state:o,parent:e})}_reinitializeEditor(){this._destroyEditor(),this._initializeEditor()}_destroyEditor(){this._editor&&(this._editor.destroy(),this._editor=void 0)}_dispatchValueChanged(t){var e;!(null===(e=this._editor)||void 0===e?void 0:e.hasFocus)&&t.trim()&&t.includes("{{")&&!t.includes("}}")||t.includes("}}")&&!t.includes("{{")||this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:t},bubbles:!0,composed:!0}))}insertAtCursor(t){if(!this._editor)return;const e=this._editor.state.selection.main.head;this._editor.dispatch({changes:{from:e,insert:t},selection:{anchor:e+t.length,head:e+t.length}}),this._editor.focus()}focus(){var t;if(this._editor){const e=this._findScrollContainer(),r=null!==(t=null==e?void 0:e.scrollTop)&&void 0!==t?t:0;this._editor.focus(),e&&requestAnimationFrame(()=>{e.scrollTop=r})}}_findScrollContainer(){return g._findScrollableAncestor(this)}static _findScrollableAncestor(t){let e=t;for(;e;){const t=window.getComputedStyle(e);if("auto"===t.overflowY||"scroll"===t.overflowY||"auto"===t.overflow||"scroll"===t.overflow)return e;e=e.parentElement}return document.documentElement}_handleKeyDown(t){t.stopPropagation(),t.stopImmediatePropagation()}_handleKeyPress(t){t.stopPropagation(),t.stopImmediatePropagation()}render(){return o.qy`
      <div
        class="editor-container"
        @keydown=${this._handleKeyDown}
        @keypress=${this._handleKeyPress}
        @click=${t=>{var e;if(this._editor){const t=this._findScrollContainer(),r=null!==(e=null==t?void 0:t.scrollTop)&&void 0!==e?e:0;requestAnimationFrame(()=>{this._editor&&!this._editor.hasFocus&&(this._editor.focus(),t&&requestAnimationFrame(()=>{t.scrollTop=r}))})}}}
        @mousedown=${t=>{var e;if(this._editor){const t=this._findScrollContainer(),r=null!==(e=null==t?void 0:t.scrollTop)&&void 0!==e?e:0;setTimeout(()=>{this._editor&&!this._editor.hasFocus&&(this._editor.focus(),t&&requestAnimationFrame(()=>{t.scrollTop=r}))},0)}}}
      ></div>
    `}};v([(0,i.MZ)({attribute:!1})],_.prototype,"hass",void 0),v([(0,i.MZ)({type:String})],_.prototype,"value",void 0),v([(0,i.MZ)({type:String})],_.prototype,"placeholder",void 0),v([(0,i.MZ)({type:Number})],_.prototype,"minHeight",void 0),v([(0,i.MZ)({type:Number})],_.prototype,"maxHeight",void 0),v([(0,i.wk)()],_.prototype,"_editor",void 0),_=g=v([(0,i.EM)("ultra-template-editor")],_)},1587(t,e,r){r.d(e,{z:()=>s});let o=[],i=[];function a(t){if(t<768)return!1;for(let e=0,r=o.length;;){let a=e+r>>1;if(t<o[a])r=a;else{if(!(t>=i[a]))return!0;e=a+1}if(e==r)return!1}}function n(t){return t>=127462&&t<=127487}function s(t,e,r=!0,o=!0){return(r?c:l)(t,e,o)}function c(t,e,r){if(e==t.length)return e;e&&m(t.charCodeAt(e))&&p(t.charCodeAt(e-1))&&e--;let o=d(t,e);for(e+=u(o);e<t.length;){let i=d(t,e);if(8205==o||8205==i||r&&a(i))e+=u(i),o=i;else{if(!n(i))break;{let r=0,o=e-2;for(;o>=0&&n(d(t,o));)r++,o-=2;if(r%2==0)break;e+=2}}}return e}function l(t,e,r){for(;e>0;){let o=c(t,e-2,r);if(o<e)return o;e--}return 0}function d(t,e){let r=t.charCodeAt(e);if(!p(r)||e+1==t.length)return r;let o=t.charCodeAt(e+1);return m(o)?o-56320+(r-55296<<10)+65536:r}function m(t){return t>=56320&&t<57344}function p(t){return t>=55296&&t<56320}function u(t){return t<65536?1:2}(()=>{let t="lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7,2,b,2,t,,1m,,2,,2,,3,,5,2,7,2,b,2,s,2,1l,2,,,2,4,8,,9,,a,2,t,,20,,4,,2,3,,,8,,29,,2,7,c,8,2q,,2,9,b,6,22,2,r,,,,,,1j,e,,5,,2,5,b,,10,9,,2u,4,,6,,2,2,2,p,2,4,3,g,4,d,,2,2,6,,f,,jj,3,qa,3,t,3,t,2,u,2,1s,2,,7,8,,2,b,9,,19,3,3b,2,y,,3a,3,4,2,9,,6,3,63,2,2,,1m,,,7,,,,,2,8,6,a,2,,1c,h,1r,4,1c,7,,,5,,14,9,c,2,w,4,2,2,,3,1k,,,2,3,,,3,1m,8,2,2,48,3,,d,,7,4,,6,,3,2,5i,1m,,5,ek,,5f,x,2da,3,3x,,2o,w,fe,6,2x,2,n9w,4,,a,w,2,28,2,7k,,3,,4,,p,2,5,,47,2,q,i,d,,12,8,p,b,1a,3,1c,,2,4,2,2,13,,1v,6,2,2,2,2,c,,8,,1b,,1f,,,3,2,2,5,2,,,16,2,8,,6m,,2,,4,,fn4,,kh,g,g,g,a6,2,gt,,6a,,45,5,1ae,3,,2,5,4,14,3,4,,4l,2,fx,4,ar,2,49,b,4w,,1i,f,1k,3,1d,4,2,2,1x,3,10,5,,8,1q,,c,2,1g,9,a,4,2,,2n,3,2,,,2,6,,4g,,3,8,l,2,1l,2,,,,,m,,e,7,3,5,5f,8,2,3,,,n,,29,,2,6,,,2,,,2,,2,6j,,2,4,6,2,,2,r,2,2d,8,2,,,2,2y,,,,2,6,,,2t,3,2,4,,5,77,9,,2,6t,,a,2,,,4,,40,4,2,2,4,,w,a,14,6,2,4,8,,9,6,2,3,1a,d,,2,ba,7,,6,,,2a,m,2,7,,2,,2,3e,6,3,,,2,,7,,,20,2,3,,,,9n,2,f0b,5,1n,7,t4,,1r,4,29,,f5k,2,43q,,,3,4,5,8,8,2,7,u,4,44,3,1iz,1j,4,1e,8,,e,,m,5,,f,11s,7,,h,2,7,,2,,5,79,7,c5,4,15s,7,31,7,240,5,gx7k,2o,3k,6o".split(",").map(t=>t?parseInt(t,36):1);for(let e=0,r=0;e<t.length;e++)(e%2?i:o).push(r+=t[e])})()}};