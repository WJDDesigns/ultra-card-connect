export const __webpack_esm_ids__=[1905];export const __webpack_esm_modules__={9676(t,e,i){i.r(e),i.d(e,{UltraWysiwygEditor:()=>v});var o,r=i(2618),n=i(4791),s=/*#__PURE__*/i(7055),a=i(4930),l=i(7594),c=i(9798),h=i(8631),d=i(7846),p=i(4341),u=i(334),g=/*#__PURE__*/i(1001),f=function(t,e,i,o){var r,n=arguments.length,s=n<3?e:null===o?o=Object.getOwnPropertyDescriptor(e,i):o;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,o);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(s=(n<3?r(s):n>3?r(e,i,s):r(e,i))||s);return n>3&&s&&Object.defineProperty(e,i,s),s};let v=o=class extends r.WF{constructor(){super(...arguments),this.content="",this.placeholder="Start typing...",this.disabled=!1,this.editorStyles={},this._editor=null,this._isBold=!1,this._isItalic=!1,this._isUnderline=!1,this._isStrike=!1,this._isLink=!1,this._showLinkInput=!1,this._linkUrl="",this._showColorPicker=!1,this._showHighlightPicker=!1,this._currentColor="",this._currentHighlight="",this._isUpdating=!1,this._debounceTimer=null,this._stopKeys=t=>{t.stopPropagation()},this._savedSelection=null}static get styles(){return r.AH`
      :host {
        display: block;
        width: 100%;
      }

      .wysiwyg-container {
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        overflow: visible;
        background: var(--card-background-color, #fff);
      }

      .wysiwyg-container:focus-within {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 1px var(--primary-color);
      }

      .toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: 2px;
        padding: 6px 8px;
        background: var(--secondary-background-color);
        border-bottom: 1px solid var(--divider-color);
        align-items: center;
        border-radius: 8px 8px 0 0;
      }

      .toolbar-group {
        display: flex;
        gap: 2px;
        align-items: center;
      }

      .toolbar-group + .toolbar-group {
        margin-left: 4px;
        padding-left: 6px;
        border-left: 1px solid var(--divider-color);
      }

      .toolbar-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border: none;
        border-radius: 4px;
        background: transparent;
        color: var(--primary-text-color);
        cursor: pointer;
        padding: 0;
        transition: background 0.15s ease;
      }

      .toolbar-btn:hover {
        background: rgba(var(--rgb-primary-color, 33, 150, 243), 0.12);
      }

      @media (any-pointer: coarse) {
        .toolbar-btn {
          width: 44px;
          height: 44px;
        }
      }

      .toolbar-btn.active {
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }

      .toolbar-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }

      .toolbar-btn ha-icon {
        --mdc-icon-size: 18px;
      }

      .color-btn {
        position: relative;
      }

      .color-indicator {
        width: 14px;
        height: 3px;
        border-radius: 1px;
        position: absolute;
        bottom: 4px;
        left: 50%;
        transform: translateX(-50%);
      }

      .color-picker-popup {
        position: absolute;
        top: 100%;
        left: 0;
        z-index: ${g.Mu.AUTOCOMPLETE};
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        display: grid;
        grid-template-columns: repeat(6, 28px);
        gap: 4px;
      }

      .color-swatch {
        width: 28px;
        height: 28px;
        border-radius: 4px;
        border: 2px solid transparent;
        cursor: pointer;
        transition: transform 0.1s ease, border-color 0.1s ease;
      }

      .color-swatch:hover {
        transform: scale(1.15);
        border-color: var(--primary-color);
      }

      .color-swatch.active {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 2px var(--primary-color);
      }

      .color-swatch.clear-color {
        background: linear-gradient(
          135deg,
          #fff 45%,
          #ff0000 45%,
          #ff0000 55%,
          #fff 55%
        );
        border: 1px solid var(--divider-color);
      }

      .link-input-bar {
        display: flex;
        gap: 6px;
        align-items: center;
        padding: 8px;
        border-bottom: 1px solid var(--divider-color);
        background: var(--card-background-color);
      }

      .link-input-bar input {
        flex: 1;
        min-width: 0;
        padding: 6px 8px;
        border: 1px solid var(--divider-color);
        border-radius: 4px;
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
        font-size: 13px;
        outline: none;
      }

      .link-input-bar input:focus {
        border-color: var(--primary-color);
      }

      .link-input-bar button {
        padding: 6px 12px;
        border: none;
        border-radius: 4px;
        background: var(--primary-color);
        color: var(--text-primary-color, #fff);
        cursor: pointer;
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
      }

      .link-input-bar .remove-link-btn {
        background: var(--error-color, #db4437);
      }

      .editor-content {
        padding: 12px 16px;
        min-height: 80px;
        max-height: 300px;
        overflow-y: auto;
        outline: none;
        font-family: var(--primary-font-family, 'Roboto', sans-serif);
        font-size: 16px;
        line-height: 1.6;
        color: var(--primary-text-color);
        border-radius: 0 0 8px 8px;
      }
      .editor-content:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      .editor-content .ProseMirror {
        outline: none;
        min-height: 60px;
      }
      .editor-content .ProseMirror:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      .editor-content .ProseMirror p {
        margin: 0 0 0.5em 0;
      }

      .editor-content .ProseMirror p:last-child {
        margin-bottom: 0;
      }

      .editor-content .ProseMirror p.is-editor-empty:first-child::before {
        content: attr(data-placeholder);
        float: left;
        color: var(--secondary-text-color);
        opacity: 0.5;
        pointer-events: none;
        height: 0;
      }

      .editor-content .ProseMirror a {
        color: var(--primary-color);
        text-decoration: underline;
      }

      .editor-content .ProseMirror mark {
        border-radius: 2px;
        padding: 0 2px;
      }

      .popup-wrapper {
        position: relative;
        display: inline-flex;
      }

      .popup-backdrop {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: ${g.Mu.AUTOCOMPLETE-1};
      }
    `}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._stopKeys),this.addEventListener("keyup",this._stopKeys),this.addEventListener("keypress",this._stopKeys)}firstUpdated(t){super.firstUpdated(t),this._initEditor()}updated(t){var e;if(super.updated(t),t.has("_showLinkInput")&&this._showLinkInput){const t=null===(e=this.shadowRoot)||void 0===e?void 0:e.querySelector(".link-input-bar input");null==t||t.focus(),null==t||t.select()}if(!this._isUpdating&&t.has("content")&&this._editor){const t=this._editor.getHTML(),e="<p></p>"===t&&!this.content;t===this.content||e||this._editor.isFocused||(this._isUpdating=!0,this._editor.commands.setContent(this.content||"",{emitUpdate:!1}),this._isUpdating=!1)}}disconnectedCallback(){this.removeEventListener("keydown",this._stopKeys),this.removeEventListener("keyup",this._stopKeys),this.removeEventListener("keypress",this._stopKeys),super.disconnectedCallback(),this._destroyEditor()}_initEditor(){var t;const e=null===(t=this.shadowRoot)||void 0===t?void 0:t.querySelector(".editor-content");e&&(this._editor=new s.KE({element:e,extensions:[a.A.configure({heading:!1,codeBlock:!1,blockquote:!1,bulletList:!1,orderedList:!1,listItem:!1,horizontalRule:!1,code:!1}),l.A,c.xJ,h.A,d.Ay.configure({multicolor:!0}),p.A.configure({types:["paragraph"]}),u.Ay.configure({openOnClick:!1,HTMLAttributes:{rel:"noopener noreferrer nofollow",target:"_blank"}})],content:this.content||"",editable:!this.disabled,onUpdate:({editor:t})=>{this._isUpdating||(this._updateToolbarState(t),this._emitContentDebounced(t.getHTML()))},onSelectionUpdate:({editor:t})=>{this._updateToolbarState(t)},onFocus:()=>{this._updateToolbarState(this._editor)},editorProps:{attributes:{"data-placeholder":this.placeholder}}}),this._updateToolbarState(this._editor))}_destroyEditor(){this._debounceTimer&&clearTimeout(this._debounceTimer),this._editor&&(this._editor.destroy(),this._editor=null)}_updateToolbarState(t){this._isBold=t.isActive("bold"),this._isItalic=t.isActive("italic"),this._isUnderline=t.isActive("underline"),this._isStrike=t.isActive("strike"),this._isLink=t.isActive("link"),this._currentColor=t.getAttributes("textStyle").color||"",this._currentHighlight=t.getAttributes("highlight").color||""}_emitContentDebounced(t){this._debounceTimer&&clearTimeout(this._debounceTimer),this._debounceTimer=setTimeout(()=>{const e="<p></p>"===t;this.dispatchEvent(new CustomEvent("content-changed",{detail:{value:e?"":t},bubbles:!0,composed:!0}))},150)}_toggleBold(){var t;null===(t=this._editor)||void 0===t||t.chain().focus().toggleBold().run()}_toggleItalic(){var t;null===(t=this._editor)||void 0===t||t.chain().focus().toggleItalic().run()}_toggleUnderline(){var t;null===(t=this._editor)||void 0===t||t.chain().focus().toggleUnderline().run()}_toggleStrike(){var t;null===(t=this._editor)||void 0===t||t.chain().focus().toggleStrike().run()}_setColor(t){var e,i;t?null===(e=this._editor)||void 0===e||e.chain().focus().setColor(t).run():null===(i=this._editor)||void 0===i||i.chain().focus().unsetColor().run(),this._showColorPicker=!1}_setHighlight(t){var e,i;t?null===(e=this._editor)||void 0===e||e.chain().focus().setHighlight({color:t}).run():null===(i=this._editor)||void 0===i||i.chain().focus().unsetHighlight().run(),this._showHighlightPicker=!1}_toggleLinkInput(){if(this._showLinkInput)this._showLinkInput=!1;else{if(this._editor){const{from:t,to:e}=this._editor.state.selection;this._savedSelection={from:t,to:e},this._linkUrl=this._editor.getAttributes("link").href||""}else this._savedSelection=null,this._linkUrl="";this._showLinkInput=!0}}_removeLink(){var t;this._restoreSelection(),null===(t=this._editor)||void 0===t||t.chain().focus().extendMarkRange("link").unsetLink().run(),this._showLinkInput=!1,this._linkUrl="",this._savedSelection=null}_restoreSelection(){this._editor&&this._savedSelection&&this._editor.commands.setTextSelection(this._savedSelection)}_applyLink(){if(!this._linkUrl||!this._editor)return;let t=this._linkUrl.trim();!t||t.startsWith("http")||t.startsWith("/")||t.startsWith("#")||(t=`https://${t}`),this._restoreSelection();const{from:e,to:i}=this._editor.state.selection;e===i?this._editor.chain().focus().insertContent(`<a href="${t.replace(/"/g,"&quot;")}">${t}</a>`).run():this._editor.chain().focus().extendMarkRange("link").setLink({href:t}).run(),this._showLinkInput=!1,this._linkUrl="",this._savedSelection=null}_clearFormatting(){var t;null===(t=this._editor)||void 0===t||t.chain().focus().clearNodes().unsetAllMarks().run()}_renderColorPalette(t,e,i){return r.qy`
      <div class="color-picker-popup" @mousedown=${t=>t.preventDefault()}>
        <div
          role="button"
          tabindex="0"
          data-uc-activate
          class="color-swatch clear-color ${e?"":"active"}"
          @click=${()=>i("")}
          title="Remove color"
        ></div>
        ${t.map(t=>r.qy`
            <div
              role="button"
              tabindex="0"
              data-uc-activate
              class="color-swatch ${e===t?"active":""}"
              style="background: ${t}"
              @click=${()=>i(t)}
              title="${t}"
            ></div>
          `)}
      </div>
    `}_computeEditorStyle(){return Object.entries(this.editorStyles).filter(([,t])=>t&&"inherit"!==t&&"none"!==t).map(([t,e])=>`${t.replace(/([A-Z])/g,"-$1").toLowerCase()}: ${e}`).join("; ")}_handleKeyDown(t){t.stopPropagation(),t.stopImmediatePropagation()}_handleKeyPress(t){t.stopPropagation(),t.stopImmediatePropagation()}render(){return r.qy`
      <div
        class="wysiwyg-container"
        @keydown=${this._handleKeyDown}
        @keypress=${this._handleKeyPress}
        @mousedown=${t=>t.stopPropagation()}
        @dragstart=${t=>t.stopPropagation()}
      >
        <div class="toolbar">
          <!-- Text formatting -->
          <div class="toolbar-group">
            <button
              aria-label="Bold"
              class="toolbar-btn ${this._isBold?"active":""}"
              @click=${this._toggleBold}
              title="Bold"
              ?disabled=${this.disabled}
            >
              <ha-icon icon="mdi:format-bold"></ha-icon>
            </button>
            <button
              aria-label="Italic"
              class="toolbar-btn ${this._isItalic?"active":""}"
              @click=${this._toggleItalic}
              title="Italic"
              ?disabled=${this.disabled}
            >
              <ha-icon icon="mdi:format-italic"></ha-icon>
            </button>
            <button
              aria-label="Underline"
              class="toolbar-btn ${this._isUnderline?"active":""}"
              @click=${this._toggleUnderline}
              title="Underline"
              ?disabled=${this.disabled}
            >
              <ha-icon icon="mdi:format-underline"></ha-icon>
            </button>
            <button
              aria-label="Strikethrough"
              class="toolbar-btn ${this._isStrike?"active":""}"
              @click=${this._toggleStrike}
              title="Strikethrough"
              ?disabled=${this.disabled}
            >
              <ha-icon icon="mdi:format-strikethrough"></ha-icon>
            </button>
          </div>

          <!-- Colors -->
          <div class="toolbar-group">
            <div class="popup-wrapper">
              <button
                class="toolbar-btn color-btn"
                @click=${()=>{this._showColorPicker=!this._showColorPicker,this._showHighlightPicker=!1,this._showLinkInput=!1}}
                title="Text color"
                ?disabled=${this.disabled}
              >
                <ha-icon icon="mdi:format-color-text"></ha-icon>
                <span
                  class="color-indicator"
                  style="background: ${this._currentColor||"var(--primary-text-color)"}"
                ></span>
              </button>
              ${this._showColorPicker?r.qy`
                    <div class="popup-backdrop" @click=${()=>this._showColorPicker=!1}></div>
                    ${this._renderColorPalette(o.COLORS,this._currentColor,t=>this._setColor(t))}
                  `:""}
            </div>
            <div class="popup-wrapper">
              <button
                class="toolbar-btn color-btn"
                @click=${()=>{this._showHighlightPicker=!this._showHighlightPicker,this._showColorPicker=!1,this._showLinkInput=!1}}
                title="Highlight color"
                ?disabled=${this.disabled}
              >
                <ha-icon icon="mdi:format-color-highlight"></ha-icon>
                <span
                  class="color-indicator"
                  style="background: ${this._currentHighlight||"transparent"}"
                ></span>
              </button>
              ${this._showHighlightPicker?r.qy`
                    <div class="popup-backdrop" @click=${()=>this._showHighlightPicker=!1}></div>
                    ${this._renderColorPalette(o.COLORS,this._currentHighlight,t=>this._setHighlight(t))}
                  `:""}
            </div>
          </div>

          <!-- Link -->
          <div class="toolbar-group">
            <button
              aria-label="Link"
              class="toolbar-btn ${this._isLink||this._showLinkInput?"active":""}"
              @click=${this._toggleLinkInput}
              title="Link"
              ?disabled=${this.disabled}
            >
              <ha-icon icon="mdi:link-variant"></ha-icon>
            </button>
          </div>

          <!-- Clear formatting -->
          <div class="toolbar-group">
            <button
              aria-label="Clear formatting"
              class="toolbar-btn"
              @click=${this._clearFormatting}
              title="Clear formatting"
              ?disabled=${this.disabled}
            >
              <ha-icon icon="mdi:format-clear"></ha-icon>
            </button>
          </div>
        </div>

        ${this._showLinkInput?r.qy`
              <div class="link-input-bar">
                <input
                  type="text"
                  inputmode="url"
                  placeholder="https://example.com"
                  .value=${this._linkUrl}
                  @mousedown=${t=>t.stopPropagation()}
                  @input=${t=>this._linkUrl=t.target.value}
                  @keydown=${t=>{t.stopPropagation(),"Enter"===t.key&&(t.preventDefault(),this._applyLink()),"Escape"===t.key&&(this._showLinkInput=!1)}}
                />
                <button type="button" @click=${this._applyLink}>Apply</button>
                ${this._isLink?r.qy`<button
                      type="button"
                      class="remove-link-btn"
                      @click=${this._removeLink}
                    >
                      Remove
                    </button>`:""}
              </div>
            `:""}

        <div class="editor-content" style=${this._computeEditorStyle()}></div>
      </div>
    `}};v.COLORS=["#000000","#434343","#666666","#999999","#B7B7B7","#CCCCCC","#D9D9D9","#EFEFEF","#F3F3F3","#FFFFFF","#980000","#FF0000","#FF9900","#FFFF00","#00FF00","#00FFFF","#4A86E8","#0000FF","#9900FF","#FF00FF","#E6B8AF","#F4CCCC","#FCE5CD","#FFF2CC","#D9EAD3","#D0E0E3","#C9DAF8","#CFE2F3","#D9D2E9","#EAD1DC"],f([(0,n.MZ)({type:String})],v.prototype,"content",void 0),f([(0,n.MZ)({type:String})],v.prototype,"placeholder",void 0),f([(0,n.MZ)({type:Boolean})],v.prototype,"disabled",void 0),f([(0,n.MZ)({attribute:!1})],v.prototype,"editorStyles",void 0),f([(0,n.wk)()],v.prototype,"_editor",void 0),f([(0,n.wk)()],v.prototype,"_isBold",void 0),f([(0,n.wk)()],v.prototype,"_isItalic",void 0),f([(0,n.wk)()],v.prototype,"_isUnderline",void 0),f([(0,n.wk)()],v.prototype,"_isStrike",void 0),f([(0,n.wk)()],v.prototype,"_isLink",void 0),f([(0,n.wk)()],v.prototype,"_showLinkInput",void 0),f([(0,n.wk)()],v.prototype,"_linkUrl",void 0),f([(0,n.wk)()],v.prototype,"_showColorPicker",void 0),f([(0,n.wk)()],v.prototype,"_showHighlightPicker",void 0),f([(0,n.wk)()],v.prototype,"_currentColor",void 0),f([(0,n.wk)()],v.prototype,"_currentHighlight",void 0),v=o=f([(0,n.EM)("ultra-wysiwyg-editor")],v)},3622(t,e,i){function o(t){this.content=t}o.prototype={constructor:o,find:function(t){for(var e=0;e<this.content.length;e+=2)if(this.content[e]===t)return e;return-1},get:function(t){var e=this.find(t);return-1==e?void 0:this.content[e+1]},update:function(t,e,i){var r=i&&i!=t?this.remove(i):this,n=r.find(t),s=r.content.slice();return-1==n?s.push(i||t,e):(s[n+1]=e,i&&(s[n]=i)),new o(s)},remove:function(t){var e=this.find(t);if(-1==e)return this;var i=this.content.slice();return i.splice(e,2),new o(i)},addToStart:function(t,e){return new o([t,e].concat(this.remove(t).content))},addToEnd:function(t,e){var i=this.remove(t).content.slice();return i.push(t,e),new o(i)},addBefore:function(t,e,i){var r=this.remove(e),n=r.content.slice(),s=r.find(t);return n.splice(-1==s?n.length:s,0,e,i),new o(n)},forEach:function(t){for(var e=0;e<this.content.length;e+=2)t(this.content[e],this.content[e+1])},prepend:function(t){return(t=o.from(t)).size?new o(t.content.concat(this.subtract(t).content)):this},append:function(t){return(t=o.from(t)).size?new o(this.subtract(t).content.concat(t.content)):this},subtract:function(t){var e=this;t=o.from(t);for(var i=0;i<t.content.length;i+=2)e=e.remove(t.content[i]);return e},toObject:function(){var t={};return this.forEach(function(e,i){t[e]=i}),t},get size(){return this.content.length>>1}},o.from=function(t){if(t instanceof o)return t;var e=[];if(t)for(var i in t)e.push(i,t[i]);return new o(e)};const r=o;i.d(e,["A",0,r])},7147(t,e,i){var o=200,r=function(){};r.prototype.append=function(t){return t.length?(t=r.from(t),!this.length&&t||t.length<o&&this.leafAppend(t)||this.length<o&&t.leafPrepend(this)||this.appendInner(t)):this},r.prototype.prepend=function(t){return t.length?r.from(t).append(this):this},r.prototype.appendInner=function(t){return new s(this,t)},r.prototype.slice=function(t,e){return void 0===t&&(t=0),void 0===e&&(e=this.length),t>=e?r.empty:this.sliceInner(Math.max(0,t),Math.min(this.length,e))},r.prototype.get=function(t){if(!(t<0||t>=this.length))return this.getInner(t)},r.prototype.forEach=function(t,e,i){void 0===e&&(e=0),void 0===i&&(i=this.length),e<=i?this.forEachInner(t,e,i,0):this.forEachInvertedInner(t,e,i,0)},r.prototype.map=function(t,e,i){void 0===e&&(e=0),void 0===i&&(i=this.length);var o=[];return this.forEach(function(e,i){return o.push(t(e,i))},e,i),o},r.from=function(t){return t instanceof r?t:t&&t.length?new n(t):r.empty};var n=/*@__PURE__*/function(t){function e(e){t.call(this),this.values=e}t&&(e.__proto__=t),e.prototype=Object.create(t&&t.prototype),e.prototype.constructor=e;var i={length:{configurable:!0},depth:{configurable:!0}};return e.prototype.flatten=function(){return this.values},e.prototype.sliceInner=function(t,i){return 0==t&&i==this.length?this:new e(this.values.slice(t,i))},e.prototype.getInner=function(t){return this.values[t]},e.prototype.forEachInner=function(t,e,i,o){for(var r=e;r<i;r++)if(!1===t(this.values[r],o+r))return!1},e.prototype.forEachInvertedInner=function(t,e,i,o){for(var r=e-1;r>=i;r--)if(!1===t(this.values[r],o+r))return!1},e.prototype.leafAppend=function(t){if(this.length+t.length<=o)return new e(this.values.concat(t.flatten()))},e.prototype.leafPrepend=function(t){if(this.length+t.length<=o)return new e(t.flatten().concat(this.values))},i.length.get=function(){return this.values.length},i.depth.get=function(){return 0},Object.defineProperties(e.prototype,i),e}(r);r.empty=new n([]);var s=/*@__PURE__*/function(t){function e(e,i){t.call(this),this.left=e,this.right=i,this.length=e.length+i.length,this.depth=Math.max(e.depth,i.depth)+1}return t&&(e.__proto__=t),e.prototype=Object.create(t&&t.prototype),e.prototype.constructor=e,e.prototype.flatten=function(){return this.left.flatten().concat(this.right.flatten())},e.prototype.getInner=function(t){return t<this.left.length?this.left.get(t):this.right.get(t-this.left.length)},e.prototype.forEachInner=function(t,e,i,o){var r=this.left.length;return!(e<r&&!1===this.left.forEachInner(t,e,Math.min(i,r),o))&&!(i>r&&!1===this.right.forEachInner(t,Math.max(e-r,0),Math.min(this.length,i)-r,o+r))&&void 0},e.prototype.forEachInvertedInner=function(t,e,i,o){var r=this.left.length;return!(e>r&&!1===this.right.forEachInvertedInner(t,e-r,Math.max(i,r)-r,o+r))&&!(i<r&&!1===this.left.forEachInvertedInner(t,Math.min(e,r),i,o))&&void 0},e.prototype.sliceInner=function(t,e){if(0==t&&e==this.length)return this;var i=this.left.length;return e<=i?this.left.slice(t,e):t>=i?this.right.slice(t-i,e-i):this.left.slice(t,i).append(this.right.slice(0,e-i))},e.prototype.leafAppend=function(t){var i=this.right.leafAppend(t);if(i)return new e(this.left,i)},e.prototype.leafPrepend=function(t){var i=this.left.leafPrepend(t);if(i)return new e(i,this.right)},e.prototype.appendInner=function(t){return this.left.depth>=Math.max(this.right.depth,t.depth)+1?new e(this.left,new e(this.right,t)):new e(this,t)},e}(r);const a=r;i.d(e,["A",0,a])}};