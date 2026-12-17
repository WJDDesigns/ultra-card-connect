export const __webpack_esm_ids__=[6885];export const __webpack_esm_modules__={1097(t,e,i){i.r(e),i.d(e,{UltraFreeSpaceViewImpl:()=>Ht});var s=i(2618),o=i(4791),n=i(1145),r=/*#__PURE__*/i(9165),a=i(2737),l=i(1162),d=/*#__PURE__*/i(8690),c=i(2063),h=i(935),u=/*#__PURE__*/i(9123),p=/*#__PURE__*/i(6344);function _(t,e){return!e||e<=0?t:Math.round(t/e)*e}function v(t,e){return b(!e||e<=0?t:Object.assign(Object.assign({},t),{x:_(t.x,e),y:_(t.y,e),w:Math.max(80,_(t.w,e)),h:Math.max(60,_(t.h,e))}))}function b(t){const e={x:Number.isFinite(t.x)?t.x:0,y:Number.isFinite(t.y)?Math.max(0,t.y):0,w:Number.isFinite(t.w)?Math.max(80,t.w):320,h:Number.isFinite(t.h)?Math.max(60,t.h):160,r:Number.isFinite(t.r)?$(t.r):0,z:Number.isFinite(t.z)?Math.round(t.z):0};t.pin&&"left"!==t.pin&&Number.isFinite(t.ref_w)&&t.ref_w>0&&(e.pin=t.pin,e.ref_w=Math.round(t.ref_w));for(const i of u.Ct)!0===t[i]&&(e[i]=!0);return"string"==typeof t.group&&t.group&&(e.group=t.group),e}function g(t,e){if(!(t.pin&&"left"!==t.pin&&t.ref_w&&e>0))return t;const i=e-t.ref_w;if(0===i)return t;const s=Object.assign(Object.assign({},t),{ref_w:Math.round(e)});if("right"===t.pin)s.x=t.x+i;else if("center"===t.pin)s.x=t.x+i/2;else if("stretch"===t.pin){const i=e/t.ref_w;s.x=Math.round(t.x*i),s.w=Math.max(80,Math.round(t.w*i))}return s}function f(t,e){return t.map(t=>g(t,e))}function y(t,e,i){const{pin:s,ref_w:o}=t,n=function(t,e){var i={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(i[s]=t[s]);if(null!=t&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(s=Object.getOwnPropertySymbols(t);o<s.length;o++)e.indexOf(s[o])<0&&Object.prototype.propertyIsEnumerable.call(t,s[o])&&(i[s[o]]=t[s[o]])}return i}(t,["pin","ref_w"]);return"left"!==e&&i>0?Object.assign(Object.assign({},n),{pin:e,ref_w:Math.round(i)}):n}const m=16;function w(t){return{left:Math.min(...t.map(t=>t.x)),top:Math.min(...t.map(t=>t.y)),right:Math.max(...t.map(t=>t.x+t.w)),bottom:Math.max(...t.map(t=>t.y+t.h))}}function x(t,e){if(!(t.length&&e>0))return{scale:1,tx:0,right:0};const i=t.map(C),s=Math.min(...i.map(t=>t.left))-16,o=Math.max(...i.map(t=>t.right))+16,n=o-s,r=n>e?e/n:1;return{scale:r,tx:(e-n*r)/2-s*r,right:o}}function k(t,e,i){const s=Object.assign(Object.assign({},t),{x:Math.round(t.x*e.scale+e.tx),y:Math.round(t.y*e.scale),w:Math.round(t.w*e.scale),h:Math.round(t.h*e.scale)});return s.pin&&"left"!==s.pin&&(s.ref_w=Math.round(i)),b(s)}function $(t){let e=t%360;return e>180&&(e-=360),e<=-180&&(e+=360),e}function M(t,e,i,s){return 180*Math.atan2(s-e,i-t)/Math.PI}function O(t){return{cx:t.x+t.w/2,cy:t.y+t.h/2}}function C(t){if(!t.r)return{left:t.x,top:t.y,right:t.x+t.w,bottom:t.y+t.h};const{cx:e,cy:i}=O(t),s=t.r*Math.PI/180,o=Math.abs(Math.cos(s)),n=Math.abs(Math.sin(s)),r=(t.w*o+t.h*n)/2,a=(t.w*n+t.h*o)/2;return{left:e-r,top:i-a,right:e+r,bottom:i+a}}function S(t,e,i=8){const s=C(t),o=C(e);return!(s.right+i<=o.left||o.right+i<=s.left||s.bottom+i<=o.top||o.bottom+i<=s.top)}function z(t,e,i=320,s=160,o=8){const n=Math.max(o||8,i),r=Math.max(o||8,s),a=Math.max(1,Math.floor((e-i)/n)+1),l=t.length?Math.max(...t.map(t=>t.z))+1:0;for(let e=0;e<200;e++)for(let d=0;d<a;d++){const a=b({x:d*n,y:e*r,w:i,h:s,r:0,z:l});if(!t.some(t=>S(a,t)))return o>0?v(a,o):a}return b({x:0,y:t.reduce((t,e)=>Math.max(t,C(e).bottom),0)+16,w:i,h:s,r:0,z:l})}function L(t,e){const i=[],s=[];return t.forEach((t,o)=>{if(o===e)return;const n=C(t);i.push(n.left,(n.left+n.right)/2,n.right),s.push(n.top,(n.top+n.bottom)/2,n.bottom)}),{vertical:i,horizontal:s}}function A(t){const e=t.filter(t=>!t.hidden);return e.length?e:t}function E(t,e){const i=e.filter((i,s)=>t[i]&&e.indexOf(i)===s),s=t.map((t,e)=>({i:e,z:t.z})).filter(t=>!i.includes(t.i)).sort((t,e)=>e.z-t.z||e.i-t.i).map(t=>t.i),o=[...i,...s],n=t.map(t=>Object.assign({},t));return o.forEach((t,e)=>{const i=n[t];i&&(i.z=o.length-1-e)}),n}function B(t){return t.map((t,e)=>({i:e,z:t.z})).sort((t,e)=>e.z-t.z||e.i-t.i).map(t=>t.i)}var j=function(t,e){var i={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(i[s]=t[s]);if(null!=t&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(s=Object.getOwnPropertySymbols(t);o<s.length;o++)e.indexOf(s[o])<0&&Object.prototype.propertyIsEnumerable.call(t,s[o])&&(i[s[o]]=t[s[o]])}return i};function F(t){return!!t&&"object"==typeof t&&!Array.isArray(t)}function P(t,e){const i="number"==typeof t?t:Number(t);return Number.isFinite(i)?i:e}const H=["fit_width","cover","contain","stretch","repeat","original"];function I(t){return"string"==typeof t&&t.trim()?t.trim():void 0}function q(t){return F(t)?I(t.media_content_id):I(t)}const D=new Set(["primary","accent","disabled","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white"]);function W(t){return F(t)?function(t){const e=F(t)?t:{},i="scale"===e.narrow?"scale":"stack",s=Math.max(320,Math.round(P(e.canvas_width,u.Mf.canvas_width))),o=Math.max(200,Math.round(P(e.min_height,u.Mf.min_height))),n=Math.max(0,Math.round(P(e.grid,u.Mf.grid))),r=function(t){if(!F(t))return;const e={};let i=!1;for(const s of p.eC){if(void 0===t[s]||null===t[s]||""===t[s])continue;const o=Math.round(P(t[s],NaN));Number.isFinite(o)&&(e[s]=Math.max(280,o),i=!0)}return i?e:void 0}(e.canvas_widths),a={canvas_width:s,min_height:o,grid:n,narrow:i};"screen"===e.fit&&(a.fit="screen");const l=function(t){var e;if(!F(t))return;const i=q(t.image),s=I(t.color),o={};if(F(t.images))for(const e of["laptop","tablet","phone"]){const i=q(t.images[e]);i&&(o[e]=i)}if(!i&&!s&&!Object.keys(o).length)return;const n={size:H.includes(t.size)?t.size:"fit_width",position:null!==(e=I(t.position))&&void 0!==e?e:"top center",opacity:Math.min(100,Math.max(0,Math.round(P(t.opacity,100))))};return i&&(n.image=i),s&&(n.color=s),Object.keys(o).length&&(n.images=o),n}(e.background);return l&&(a.background=l),r&&(a.canvas_widths=r,r.desktop&&(a.canvas_width=r.desktop)),a}(t.freespace):Object.assign({},u.Mf)}function T(t,e){var i;const s=null===(i=t.canvas_widths)||void 0===i?void 0:i[e];return"number"==typeof s&&Number.isFinite(s)?Math.max(280,Math.round(s)):"desktop"===e?t.canvas_width:p.HL[e].canvasWidth}function K(t){if(!function(t){return!!F(t)&&Number.isFinite(Number(t.x))&&Number.isFinite(Number(t.y))&&Number.isFinite(Number(t.w))&&Number.isFinite(Number(t.h))}(t))return null;const e=P(t.r,0),i=Math.round(P(t.z,0)),s={x:Number(t.x),y:Number(t.y),w:Number(t.w),h:Number(t.h),r:e,z:i};u.Ce.includes(t.pin)&&(s.pin=t.pin,s.ref_w=P(t.ref_w,NaN));for(const e of u.Ct)!0===t[e]&&(s[e]=!0);return"string"==typeof t.group&&t.group&&(s.group=t.group),b(s)}function R(t){if(!F(t))return{};const e={};if((0,p.G6)(t))for(const i of p.eC){const s=K(t[i]);s&&(e[i]=s)}if((0,p._e)(t)&&!e.desktop){const i=K(t);i&&(e.desktop=i)}return e}function U(t){const e=p.eC.filter(e=>t[e]);if(0===e.length)return{};if(1===e.length&&"desktop"===e[0]&&t.desktop)return Object.assign({},t.desktop);const i={};for(const s of e)i[s]=Object.assign({},t[s]);return i}function N(t,e){return!!t[e]}function G(t,e,i){if(!F(t))return null;const s=function(t,e){for(const i of p.z7[e]){const e=t[i];if(e)return{layout:Object.assign({},e),from:i}}return null}(R(t.view_layout),e);return s?s.from===e?s.layout:function(t,e){return t.pin&&"left"!==t.pin&&e>0?Object.assign(Object.assign({},t),{ref_w:Math.round(e)}):t}(s.layout,i):null}function X(t,e,i,s="desktop"){var o;const n=T(e,s),r=[];for(let a=0;a<t.length;a++){const l=null!==(o=null==i?void 0:i[a])&&void 0!==o?o:null,d=null!=l?l:G(t[a],s,n);d?r.push(d):r.push(z(r,n,320,160,e.grid))}return r}function V(t,e){let i=0;for(const e of t)i=Math.max(i,e.y+e.h);return Math.max(e,i+24)}function Y(t,e,i,s,o=0,n="desktop"){const r=o>0?v(s,o):b(s),a=Array.isArray(null==t?void 0:t.views)?[...t.views]:[],l=F(a[e])?Object.assign({},a[e]):{},d=Array.isArray(l.cards)?[...l.cards]:[],c=F(d[i])?Object.assign({},d[i]):{},h=R(c.view_layout);return h[n]=Object.assign({},r),c.view_layout=U(h),d[i]=c,l.cards=d,a[e]=l,Object.assign(Object.assign({},t),{views:a})}function Z(t,e,i,s="desktop"){const o=Array.isArray(null==t?void 0:t.views)?[...t.views]:[],n=F(o[e])?Object.assign({},o[e]):{},r=Array.isArray(n.cards)?[...n.cards]:[];for(let t=0;t<r.length&&t<i.length;t++){const e=F(r[t])?Object.assign({},r[t]):{},o=R(e.view_layout);o[s]=Object.assign({},i[t]),e.view_layout=U(o),r[t]=e}return n.cards=r,o[e]=n,Object.assign(Object.assign({},t),{views:o})}function J(t,e){const i=F(t)?t:{},s=Array.isArray(i.cards)?i.cards:[],o=W(i),n=T(o,e),r=X(s,o,void 0,"desktop"),a=x(A(r),n);return r.map(t=>k(t,a,n))}function Q(t,e,i){if("desktop"===i||!(0,p.OY)(i))return t;const s=Array.isArray(null==t?void 0:t.views)?[...t.views]:[],o=F(s[e])?Object.assign({},s[e]):{},n=Array.isArray(o.cards)?[...o.cards]:[],r=J(o,i);for(let t=0;t<n.length;t++){const e=F(n[t])?Object.assign({},n[t]):{},s=R(e.view_layout);s[i]||(s[i]=r[t],e.view_layout=U(s),n[t]=e)}return o.cards=n,s[e]=o,Object.assign(Object.assign({},t),{views:s})}function tt(t){const e=t.replace(/^custom:/,"").replace(/-card$/,"").replace(/[-_]+/g," ").trim();return e?e.charAt(0).toUpperCase()+e.slice(1):t}function et(t,e){var i,s;const o=F(t)?t:{},n="string"==typeof o.type?tt(o.type):"";for(const t of["name","title","card_name","header"]){const e=o[t];if("string"==typeof e&&e.trim()&&!e.includes("{{")&&!e.includes("[[["))return{name:e.trim(),type:n}}if("custom:ultra-card"===o.type){const t=function(t){const e=[],i=t=>{if(Array.isArray(t))t.forEach(i);else if(F(t)){if("string"==typeof t.type&&"horizontal"!==t.type&&"vertical"!==t.type){const i=tt(t.type);e.includes(i)||e.push(i)}for(const e of["rows","columns","modules"])e in t&&i(t[e])}};return i(t),e}(o.layout);return{name:t.length?t.slice(0,3).join(", "):"Ultra Card",type:"Ultra Card"}}const r=function(t){if("string"==typeof t.entity)return t.entity;if(Array.isArray(t.entities))for(const e of t.entities){if("string"==typeof e)return e;if(F(e)&&"string"==typeof e.entity)return e.entity}}(o);if(r){const t=null===(s=null===(i=null==e?void 0:e[r])||void 0===i?void 0:i.attributes)||void 0===s?void 0:s.friendly_name;return{name:"string"==typeof t&&t?t:r,type:n}}return{name:n||"?",type:""}}function it(t){t.map((t,e)=>({i:e,z:t.z})).sort((t,e)=>t.z-e.z||t.i-e.i).forEach((e,i)=>{t[e.i].z=i})}function st(t,e){return"desktop"===e||t.some(t=>F(t)&&N(R(t.view_layout),e))}function ot(t,e,i){const s=new Set(i),o=Array.isArray(null==t?void 0:t.views)?[...t.views]:[],n=F(o[e])?Object.assign({},o[e]):{},r=Array.isArray(n.cards)?n.cards:[];return n.cards=r.filter((t,e)=>!s.has(e)),o[e]=n,Object.assign(Object.assign({},t),{views:o})}function nt(t,e){var i;const s=null===(i=t[e])||void 0===i?void 0:i.group;return s?[...t.flatMap((t,i)=>t.group===s&&i!==e?[i]:[]),e]:[e]}function rt(t,e){const i=new Set;for(const s of e)for(const e of nt(t,s))i.add(e);const s=e[e.length-1];return void 0!==s&&i.has(s)?(i.delete(s),[...i,s]):[...i]}function at(t,e,i){const s=new Set(e);return t.map((t,e)=>{if(!s.has(e))return t;const{group:o}=t,n=j(t,["group"]);return i?Object.assign(Object.assign({},n),{group:i}):n})}function lt(t){const e=F(t)?t:{};return{style:"lines"===e.style||"none"===e.style?e.style:"dots",dot:Math.min(4,Math.max(1,Math.round(P(e.dot,1)))),wallpaper:Math.min(100,Math.max(0,Math.round(P(e.wallpaper,100))))}}class dt{constructor(t){this._state=null,this._longPressTimer=null,this._scale=1,this._shiftKey=!1,this._lastClick=null,this._additive=!1,this._forceAdditive=!1,this._artboardOrigin={left:0,top:0},this._callbacks=t,this._onKeyDown=t=>{this._shiftKey=t.shiftKey,"Escape"===t.key&&this._state&&this.cancel()},this._onKeyUp=t=>{this._shiftKey=t.shiftKey}}get state(){return this._state}setForceAdditive(t){this._forceAdditive=t}setScale(t){this._scale=t>0?t:1}attachWindowListeners(){window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}detachWindowListeners(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this._clearLongPress()}pointerDown(t,e){if(this._state)return;const i="touch"===t.pointerType;this._shiftKey=t.shiftKey,this._additive=t.shiftKey||t.ctrlKey||t.metaKey||this._forceAdditive;const s=()=>{var i,s,o,n;const r=O(e.origin),a=this._clientToArtboard(t.clientX,t.clientY),l={mode:e.mode,cardIndex:e.cardIndex,startX:a.x,startY:a.y,origin:Object.assign({},e.origin),current:Object.assign({},e.origin),pointerId:t.pointerId,moved:!1,clientStartX:t.clientX,clientStartY:t.clientY};void 0!==e.handle&&(l.handle=e.handle),"rotate"===e.mode&&(l.startAngle=M(r.cx,r.cy,a.x,a.y)),this._state=l;try{null===(s=(i=e.captureTarget).setPointerCapture)||void 0===s||s.call(i,t.pointerId)}catch(t){}null===(n=(o=this._callbacks).onStart)||void 0===n||n.call(o,l)};if(i&&"move"===e.mode)return this._clearLongPress(),this._longPressTimer=window.setTimeout(()=>{this._longPressTimer=null,s()},250),void(this._state={mode:"idle",cardIndex:e.cardIndex,startX:0,startY:0,origin:Object.assign({},e.origin),current:Object.assign({},e.origin),pointerId:t.pointerId,moved:!1,clientStartX:t.clientX,clientStartY:t.clientY});t.preventDefault(),s()}pointerMove(t){var e,i,s,o;if(null!==this._longPressTimer){const n=t.clientX-(null!==(i=null===(e=this._state)||void 0===e?void 0:e.clientStartX)&&void 0!==i?i:t.clientX),r=t.clientY-(null!==(o=null===(s=this._state)||void 0===s?void 0:s.clientStartY)&&void 0!==o?o:t.clientY);return void(Math.hypot(n,r)>4&&(this._clearLongPress(),this._state=null))}if(!this._state||"idle"===this._state.mode)return;if(t.pointerId!==this._state.pointerId)return;const n=t.clientX-this._state.clientStartX,r=t.clientY-this._state.clientStartY;if(!this._state.moved&&Math.hypot(n,r)<4)return;this._state.moved=!0,this._shiftKey=t.shiftKey;const a=this._clientToArtboard(t.clientX,t.clientY),l=a.x-this._state.startX,d=a.y-this._state.startY;let c;if("move"===this._state.mode)c=function(t,e,i){return b(Object.assign(Object.assign({},t),{x:t.x+e,y:Math.max(0,t.y+i)}))}(this._state.origin,l,d);else if("resize"===this._state.mode&&this._state.handle){const t=this._shiftKey!==!!this._state.origin.keep_ratio;c=function(t,e,i,s,o=!1){if(o)return function(t,e,i,s){const o=t.w/Math.max(1,t.h),n=e.includes("e")?i:e.includes("w")?-i:0,r=e.includes("s")?s:e.includes("n")?-s:0;let a="e"===e||"w"===e||2===e.length&&Math.abs(n)>=Math.abs(r*o)?t.w+n:(t.h+r)*o;a=Math.max(a,80,60*o);const l=a/o;let d=t.x,c=t.y;return e.includes("w")?d=t.x+t.w-a:"n"!==e&&"s"!==e||(d=t.x+(t.w-a)/2),e.includes("n")?c=t.y+t.h-l:"e"!==e&&"w"!==e||(c=t.y+(t.h-l)/2),b(Object.assign(Object.assign({},t),{x:d,y:c,w:a,h:l}))}(t,e,i,s);let{x:n,y:r,w:a,h:l}=t;return e.includes("e")&&(a=t.w+i),e.includes("w")&&(a=t.w-i,n=t.x+i),e.includes("s")&&(l=t.h+s),e.includes("n")&&(l=t.h-s,r=t.y+s),a<80&&(e.includes("w")&&(n=t.x+t.w-80),a=80),l<60&&(e.includes("n")&&(r=t.y+t.h-60),l=60),b(Object.assign(Object.assign({},t),{x:n,y:r,w:a,h:l}))}(this._state.origin,this._state.handle,l,d,t)}else{if("rotate"!==this._state.mode||void 0===this._state.startAngle)return;{const t=O(this._state.origin),e=M(t.cx,t.cy,a.x,a.y);c=function(t,e,i,s){let o=t.r+(i-e);return s&&(o=function(t,e=15){return _(t,e)}(o,15)),b(Object.assign(Object.assign({},t),{r:o}))}(this._state.origin,this._state.startAngle,e,this._shiftKey)}}this._state.current=c,this._callbacks.onMove(this._state)}pointerUp(t){var e;if(null!==this._longPressTimer){this._clearLongPress();const t=null===(e=this._state)||void 0===e?void 0:e.cardIndex;return this._state=null,void(void 0!==t&&this._emitClick(t))}if(!this._state||"idle"===this._state.mode)return void(this._state=null);if(t.pointerId!==this._state.pointerId)return;const i=this._state;this._state=null,i.moved||"move"!==i.mode?this._callbacks.onEnd(i,!1):this._emitClick(i.cardIndex)}_emitClick(t){var e,i,s,o,n,r;if(this._additive)return this._lastClick=null,void(null===(i=(e=this._callbacks).onClick)||void 0===i||i.call(e,t,!0));const a=Date.now(),l=this._lastClick;if(l&&l.index===t&&a-l.time<=350)return this._lastClick=null,void(null===(o=(s=this._callbacks).onDoubleClick)||void 0===o||o.call(s,t));this._lastClick={index:t,time:a},null===(r=(n=this._callbacks).onClick)||void 0===r||r.call(n,t,!1)}cancel(){if(this._clearLongPress(),!this._state||"idle"===this._state.mode)return void(this._state=null);const t=this._state;t.current=Object.assign({},t.origin),this._state=null,this._callbacks.onEnd(t,!0)}_clientToArtboard(t,e){const i=this._artboardOrigin;return{x:(t-i.left)/this._scale,y:(e-i.top)/this._scale}}setArtboardOrigin(t,e){this._artboardOrigin={left:t,top:e}}_clearLongPress(){null!==this._longPressTimer&&(clearTimeout(this._longPressTimer),this._longPressTimer=null)}}class ct{constructor(t=50,e=600,i=()=>Date.now()){this._limit=t,this._mergeMs=e,this._now=i,this._past=[],this._future=[],this._lastPushAt=0}get canUndo(){return this._past.length>0}get canRedo(){return this._future.length>0}record(t){const e=this._now(),i=this._past.length>0&&e-this._lastPushAt<this._mergeMs;this._lastPushAt=e,this._future=[],i||(this._past.push(t),this._past.length>this._limit&&this._past.shift())}undo(t){const e=this._past.pop();if(void 0!==e)return this._future.push(t),this._lastPushAt=0,e}redo(t){const e=this._future.pop();if(void 0!==e)return this._past.push(t),this._lastPushAt=0,e}clear(){this._past=[],this._future=[],this._lastPushAt=0}}const ht={wall:{id:"wall",fit:"screen",slots:[{kind:"clock",desktop:[16,16,760,168]},{kind:"weather",desktop:[792,16,392,168]},{kind:"light",desktop:[16,200,280,96]},{kind:"light",desktop:[312,200,280,96]},{kind:"light",desktop:[608,200,280,96]},{kind:"light",desktop:[904,200,280,96]},{kind:"camera",desktop:[16,312,576,328]},{kind:"climate",desktop:[608,312,576,328]}]},phone:{id:"phone",slots:[{kind:"clock",desktop:[16,16,568,136],phone:[16,16,358,120]},{kind:"weather",desktop:[600,16,584,136],phone:[16,152,358,136]},{kind:"light",desktop:[16,168,280,96],phone:[16,304,171,96]},{kind:"light",desktop:[312,168,280,96],phone:[203,304,171,96]},{kind:"light",desktop:[608,168,280,96],phone:[16,416,171,96]},{kind:"light",desktop:[904,168,280,96],phone:[203,416,171,96]},{kind:"media",desktop:[16,280,584,200],phone:[16,528,358,200]},{kind:"climate",desktop:[616,280,568,320],phone:[16,744,358,320]}]},desktop:{id:"desktop",slots:[{kind:"clock",desktop:[16,16,376,160]},{kind:"weather",desktop:[408,16,376,160]},{kind:"sensor",desktop:[800,16,384,160]},{kind:"camera",desktop:[16,192,768,432]},{kind:"light",desktop:[800,192,384,96]},{kind:"light",desktop:[800,304,384,96]},{kind:"light",desktop:[800,416,384,96]},{kind:"light",desktop:[800,528,384,96]},{kind:"climate",desktop:[16,640,568,320]},{kind:"media",desktop:[600,640,584,320]}]}},ut=["wall","phone","desktop"],pt={weather:"weather",camera:"camera",climate:"climate",light:"light",media:"media_player",sensor:"sensor"},_t={clock:"",weather:"Weather",camera:"Camera",climate:"Thermostat",light:"Light",media:"Media player",sensor:"Sensor"};function vt([t,e,i,s],o){return{x:t,y:e,w:i,h:s,r:0,z:o}}function bt(t,e){const i=ht[t],s=Object.keys(null!=e?e:{}).sort(),o=new Set,n=i.slots.map((t,e)=>{const i={desktop:vt(t.desktop,e)};return t.phone&&(i.phone=vt(t.phone,e)),Object.assign(Object.assign({},function(t,e){if("clock"===t)return{type:"markdown",content:"# {{ now().strftime('%H:%M') }}\n{{ now().strftime('%A %d %B') }}"};if(!e)return function(t){return{type:"markdown",content:`### ${_t[t]}\nEdit this card to choose what it shows.`}}(t);switch(t){case"weather":return{type:"weather-forecast",entity:e,forecast_type:"daily"};case"camera":return{type:"picture-entity",entity:e,camera_view:"auto",show_state:!1};case"climate":return{type:"thermostat",entity:e};case"media":return{type:"media-control",entity:e};default:return{type:"tile",entity:e}}}(t.kind,(t=>{if("clock"===t)return;const e=`${pt[t]}.`,i=s.find(t=>t.startsWith(e)&&!o.has(t));return i&&o.add(i),i})(t.kind))),{view_layout:U(i)})});return i.fit?{cards:n,fit:i.fit}:{cards:n}}var gt=function(t,e,i,s){var o,n=arguments.length,r=n<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(r=(n<3?o(r):n>3?o(e,i,r):o(e,i))||r);return n>3&&r&&Object.defineProperty(e,i,r),r};const ft={left:{icon:r.GuD,key:"menu_pin_left",label:"Left"},center:{icon:r.kVQ,key:"menu_pin_center",label:"Center"},right:{icon:r.BIl,key:"menu_pin_right",label:"Right"},stretch:{icon:r.M1z,key:"menu_pin_stretch",label:"Stretch with the screen"}},yt=["n","s","e","w","ne","nw","se","sw"];let mt=class extends s.WF{constructor(){super(...arguments),this.card=null,this.cardIndex=0,this.editMode=!1,this.selected=!1,this.stacked=!1,this.editingAllowed=!0,this.scale=1,this.hosted=!1,this.language="en",this._hover=!1,this._menuOpen=!1,this._clipped=!1,this._touchStarted=!1,this._sizeObserver=null,this._lastMeasuredH=0,this._onFocus=()=>{this._hover=!0},this._onBlur=()=>{this._menuOpen||(this._hover=!1)},this._onMouseEnter=()=>{this._touchStarted||(this._hover=!0)},this._onMouseLeave=()=>{this._menuOpen||(this._hover=!1)},this._documentClicked=t=>{this._hover=t.composedPath().includes(this),this._hover||(this._menuOpen=!1),document.removeEventListener("click",this._documentClicked)},this._onContextMenu=t=>{this.editMode&&this.editingAllowed&&(t.preventDefault(),t.stopPropagation(),this._hover=!0,this._menuOpen=!0,this._fire("fs-select-card",{cardIndex:this.cardIndex}),document.addEventListener("click",this._documentClicked))}}connectedCallback(){super.connectedCallback(),this.addEventListener("focus",this._onFocus),this.addEventListener("blur",this._onBlur),this.addEventListener("mouseenter",this._onMouseEnter),this.addEventListener("mouseleave",this._onMouseLeave),this.addEventListener("contextmenu",this._onContextMenu)}disconnectedCallback(){var t;super.disconnectedCallback(),this.removeEventListener("focus",this._onFocus),this.removeEventListener("blur",this._onBlur),this.removeEventListener("mouseenter",this._onMouseEnter),this.removeEventListener("mouseleave",this._onMouseLeave),this.removeEventListener("contextmenu",this._onContextMenu),document.removeEventListener("click",this._documentClicked),null===(t=this._sizeObserver)||void 0===t||t.disconnect(),this._sizeObserver=null}updated(t){var e,i;(t.has("layout")||t.has("stacked")||t.has("_menuOpen"))&&this._applyPosition(),t.has("_menuOpen")&&this._menuOpen&&this._keepMenuOnScreen(),t.has("card")&&this.card&&this._mountCard(),t.has("editMode")&&(this.toggleAttribute("tabindex",this.editMode&&this.editingAllowed),this.editMode&&this.editingAllowed?this.setAttribute("tabindex","0"):this.removeAttribute("tabindex")),(t.has("selected")||t.has("editMode"))&&(this.toggleAttribute("selected",this.selected&&this.editMode),this.editMode||(this._menuOpen=!1)),t.has("stacked")&&this.toggleAttribute("stacked",this.stacked),(t.has("layout")||t.has("editMode"))&&(this.toggleAttribute("hidden-here",!!(null===(e=this.layout)||void 0===e?void 0:e.hidden)&&this.editMode),this.toggleAttribute("locked",!!(null===(i=this.layout)||void 0===i?void 0:i.locked))),(t.has("layout")||t.has("stacked")||t.has("editMode"))&&this._measure()}_autoHeight(){var t;return!!(null===(t=this.layout)||void 0===t?void 0:t.auto_h)&&!this.stacked}_measure(){var t,e;if(!(this._autoHeight()||this.editMode&&!this.stacked))return null===(t=this._sizeObserver)||void 0===t||t.disconnect(),this._sizeObserver=null,void(this._clipped=!1);if(!this._sizeObserver&&"undefined"!=typeof ResizeObserver){this._sizeObserver=new ResizeObserver(()=>this._onResize()),this._sizeObserver.observe(this);const t=null===(e=this.renderRoot)||void 0===e?void 0:e.querySelector(".card-slot");t&&this._sizeObserver.observe(t),this.card&&this._sizeObserver.observe(this.card)}this._onResize()}_onResize(){var t;const e=null===(t=this.renderRoot)||void 0===t?void 0:t.querySelector(".card-slot");if(this._autoHeight()){this._clipped=!1;const t=Math.max(60,Math.round(this.offsetHeight));return void(t>0&&Math.abs(t-this._lastMeasuredH)>=1&&(this._lastMeasuredH=t,this._fire("fs-measured",{cardIndex:this.cardIndex,h:t})))}if(this._lastMeasuredH=0,!e||!this.editMode)return void(this._clipped=!1);const i=Math.max(e.scrollHeight,...Array.from(e.children).map(t=>t.scrollHeight||0));this._clipped=i>e.clientHeight+2+function(t){const e=function(t){const e=[t];for(let t=0;e.length&&t<400;t++){const t=e.shift();if(t instanceof HTMLElement&&"ha-card"===t.localName)return t;t instanceof Element&&t.shadowRoot&&e.push(t.shadowRoot),e.push(...Array.from(t.children))}return null}(t);if(!e)return 0;const i=getComputedStyle(e);return function(t){if(!t||"transparent"===t)return!0;const e=t.match(/rgba?\(([^)]+)\)/);if(!e)return!1;const i=e[1].split(/[\s,/]+/).filter(Boolean);return 4===i.length&&0===parseFloat(i[3])}(i.backgroundColor)&&("none"===i.backgroundImage||!i.backgroundImage)&&0===(parseFloat(i.borderBottomWidth)||0)&&!/\d/.test(i.boxShadow||"")&&parseFloat(i.paddingBottom)||0}(e)}_applyPosition(){var t;!this.stacked&&this.layout&&(this.style.left=`${this.layout.x}px`,this.style.top=`${this.layout.y}px`,this.style.width=`${this.layout.w}px`,this.style.height=this._autoHeight()?"auto":`${this.layout.h}px`,this.style.minHeight=this._autoHeight()?"60px":"",this.toggleAttribute("auto-h",this._autoHeight()),this.style.zIndex=this._menuOpen?String(9e3):String(null!==(t=this.layout.z)&&void 0!==t?t:0),this.style.transform=this.layout.r?`rotate(${this.layout.r}deg)`:"")}_mountCard(){var t;const e=null===(t=this.renderRoot)||void 0===t?void 0:t.querySelector(".card-slot");if(e&&this.card){for(;e.firstChild;)e.removeChild(e.firstChild);try{this.card.layout="grid"}catch(t){}e.appendChild(this.card),this._sizeObserver&&(this._sizeObserver.disconnect(),this._sizeObserver=null,this._measure())}}firstUpdated(){this._mountCard(),this._applyPosition()}_showChrome(){return this.editMode&&this.editingAllowed&&(this._hover||this.selected||this._menuOpen)}_icon(t){return s.qy`<svg viewBox="0 0 24 24"><path d=${t}></path></svg>`}_t(t,e){return(0,h.kg)(`freespace.${t}`,this.language,e)}_fire(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_onOverlayPointerDown(t){this.editMode&&this.editingAllowed&&(t.target.closest(".more, .menu, .handle, .rotate-zone")||("touch"===t.pointerType&&(this._touchStarted=!0),this._fire("fs-interaction-start",{cardIndex:this.cardIndex,mode:"move",origin:this.layout,pointerEvent:t,captureTarget:this})))}_onHandlePointerDown(t,e){t.stopPropagation(),t.preventDefault(),this._fire("fs-interaction-start",{cardIndex:this.cardIndex,mode:"resize",handle:e,origin:this.layout,pointerEvent:t,captureTarget:this})}_onRotatePointerDown(t){t.stopPropagation(),t.preventDefault(),this._fire("fs-interaction-start",{cardIndex:this.cardIndex,mode:"rotate",origin:this.layout,pointerEvent:t,captureTarget:this})}_keepMenuOnScreen(){const t=this.renderRoot.querySelector(".menu");if(!t)return;t.style.transform="",t.style.maxHeight="",t.style.overflowY="";const e=window.innerWidth,i=window.innerHeight;let s=t.getBoundingClientRect();const o=t.offsetHeight>0&&s.height/t.offsetHeight||1;s.height>i-16&&(t.style.maxHeight=`${Math.floor((i-16)/o)}px`,t.style.overflowY="auto",s=t.getBoundingClientRect());let n=0,r=0;s.right>e-8&&(n=e-8-s.right),s.left+n<8&&(n=8-s.left),s.bottom>i-8&&(r=i-8-s.bottom),s.top+r<8&&(r=8-s.top),(n||r)&&(t.style.transform=`translate(${n/o}px, ${r/o}px)`)}_toggleMenu(t){var e;if(t.stopPropagation(),this.hosted){const i=null===(e=t.currentTarget)||void 0===e?void 0:e.getBoundingClientRect();return void this.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,composed:!0,cancelable:!0,clientX:i?i.left:0,clientY:i?i.bottom+4:0}))}this._menuOpen=!this._menuOpen,this._menuOpen&&(document.addEventListener("click",this._documentClicked),this._fire("fs-select-card",{cardIndex:this.cardIndex}))}_setPin(t,e){e.stopPropagation(),this._menuOpen=!1,this._fire("fs-set-pin",{cardIndex:this.cardIndex,pin:t})}_menuAction(t,e){switch(e.stopPropagation(),this._menuOpen=!1,t){case"edit":this._fire("fs-edit-card",{cardIndex:this.cardIndex});break;case"duplicate":this._fire("fs-duplicate-card",{cardIndex:this.cardIndex});break;case"copy":this._fire("fs-copy-card",{cardIndex:this.cardIndex});break;case"cut":this._fire("fs-cut-card",{cardIndex:this.cardIndex});break;case"delete":this._fire("fs-delete-card",{cardIndex:this.cardIndex});break;case"forward":case"backward":case"front":case"back":this._fire("fs-z-order",{cardIndex:this.cardIndex,action:t});break;case"reset-rotation":this._fire("fs-reset-rotation",{cardIndex:this.cardIndex});break;case"lock":case"hidden":case"auto_h":this._fire("fs-toggle-flag",{cardIndex:this.cardIndex,flag:t})}}_renderBadges(){var t,e;if(!this.editMode||this.stacked)return s.s6;const i=!!(null===(t=this.layout)||void 0===t?void 0:t.locked),o=!!(null===(e=this.layout)||void 0===e?void 0:e.hidden);return i||o||this._clipped?s.qy`
      <div class="badges">
        ${i?s.qy`<span class="badge" title=${this._t("badge_locked_hint","Locked: unlock it to move or resize")}
              >${this._icon(r.kHm)}</span
            >`:s.s6}
        ${o?s.qy`<span class="badge" title=${this._t("badge_hidden_hint","Hidden on this screen size")}
              >${this._icon(r.tQ_)} ${this._t("badge_hidden","Hidden")}</span
            >`:s.s6}
        ${this._clipped?s.qy`<span
              class="badge warn"
              title=${this._t("badge_clipped_hint","The content is taller than this card and is cut off. Make the card taller or set its height to Auto.")}
              >${this._t("badge_clipped","Cut off")}</span
            >`:s.s6}
      </div>
    `:s.s6}render(){var t,e,i;const o=this._showChrome(),n=!!(null===(t=this.layout)||void 0===t?void 0:t.locked),a=!!(null===(e=this.layout)||void 0===e?void 0:e.hidden);return s.qy`
      <div class="frame">
        <div class="card-slot"></div>
        ${this._renderBadges()}
        ${this.editMode&&this.editingAllowed?s.qy`
              <div
                class="overlay ${o?"visible":""}"
                @pointerdown=${this._onOverlayPointerDown}
              >
                <div class="control-overlay"></div>
                <div class="control-icon">${this._icon(n?r.kHm:r.iEg)}</div>
                <button
                  type="button"
                  class="more"
                  aria-label=${this._t("menu_options","Card options")}
                  @click=${this._toggleMenu}
                  @pointerdown=${t=>t.stopPropagation()}
                >
                  ${this._icon(r.TdJ)}
                </button>
                ${this._menuOpen?s.qy`
                      <ul class="menu" role="menu">
                        <li>
                          <button type="button" @click=${t=>this._menuAction("edit",t)}>
                            ${this._icon(r.Q43)} ${this._t("menu_edit","Edit")}
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            @click=${t=>this._menuAction("duplicate",t)}
                          >
                            ${this._icon(r.df3)} ${this._t("tb_duplicate","Duplicate")}
                          </button>
                        </li>
                        <li>
                          <button type="button" @click=${t=>this._menuAction("copy",t)}>
                            ${this._icon(r.$BT)} ${this._t("menu_copy","Copy")}
                          </button>
                        </li>
                        <li>
                          <button type="button" @click=${t=>this._menuAction("cut",t)}>
                            ${this._icon(r.y0W)} ${this._t("menu_cut","Cut")}
                          </button>
                        </li>
                        <li class="divider" role="separator"></li>
                        <li>
                          <button
                            type="button"
                            @click=${t=>this._menuAction("forward",t)}
                          >
                            ${this._icon(r.QP)} ${this._t("tb_forward","Bring forward")}
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            @click=${t=>this._menuAction("backward",t)}
                          >
                            ${this._icon(r.cUU)} ${this._t("tb_backward","Send backward")}
                          </button>
                        </li>
                        <li>
                          <button type="button" @click=${t=>this._menuAction("front",t)}>
                            ${this._icon(r.lml)} ${this._t("tb_front","Bring to front")}
                          </button>
                        </li>
                        <li>
                          <button type="button" @click=${t=>this._menuAction("back",t)}>
                            ${this._icon(r.DDH)} ${this._t("tb_back","Send to back")}
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            @click=${t=>this._menuAction("reset-rotation",t)}
                          >
                            ${this._icon(r.VWA)} ${this._t("menu_reset_rotation","Reset rotation")}
                          </button>
                        </li>
                        <li class="divider" role="separator"></li>
                        <li>
                          <button type="button" @click=${t=>this._menuAction("lock",t)}>
                            ${n?s.qy`${this._icon(r.D1t)} ${this._t("menu_unlock","Unlock")}`:s.qy`${this._icon(r.kHm)} ${this._t("menu_lock","Lock")}`}
                          </button>
                        </li>
                        <li>
                          <button type="button" @click=${t=>this._menuAction("auto_h",t)}>
                            ${this._icon(r.JgA)}
                            ${(null===(i=this.layout)||void 0===i?void 0:i.auto_h)?this._t("menu_fixed_height","Fixed height"):this._t("menu_auto_height","Auto height")}
                          </button>
                        </li>
                        <li>
                          <button type="button" @click=${t=>this._menuAction("hidden",t)}>
                            ${a?s.qy`${this._icon(r._r5)} ${this._t("menu_show_here","Show on this screen")}`:s.qy`${this._icon(r.tQ_)} ${this._t("menu_hide_here","Hide on this screen")}`}
                          </button>
                        </li>
                        <li class="divider" role="separator"></li>
                        <li class="menu-label" role="presentation">${this._t("menu_pin_to","Pin to")}</li>
                        ${u.Ce.map(t=>{var e,i,o,n;return s.qy`
                            <li>
                              <button
                                type="button"
                                role="menuitemradio"
                                aria-checked=${(null!==(i=null===(e=this.layout)||void 0===e?void 0:e.pin)&&void 0!==i?i:"left")===t?"true":"false"}
                                class=${(null!==(n=null===(o=this.layout)||void 0===o?void 0:o.pin)&&void 0!==n?n:"left")===t?"active":""}
                                @click=${e=>this._setPin(t,e)}
                              >
                                ${this._icon(ft[t].icon)} ${this._t(ft[t].key,ft[t].label)}
                              </button>
                            </li>
                          `})}
                        <li class="divider" role="separator"></li>
                        <li>
                          <button
                            type="button"
                            class="danger"
                            @click=${t=>this._menuAction("delete",t)}
                          >
                            ${this._icon(r.y_G)} ${this._t("tb_delete","Delete")}
                          </button>
                        </li>
                      </ul>
                    `:s.s6}
              </div>
              ${o&&!n?s.qy`
                    ${yt.map(t=>s.qy`
                        <div
                          class="handle ${t}"
                          @pointerdown=${e=>this._onHandlePointerDown(e,t)}
                        ></div>
                      `)}
                  `:s.s6}
              ${this.selected&&!n?s.qy`
                    <div
                      class="rotate-zone nw"
                      title=${this._t("menu_rotate","Rotate")}
                      @pointerdown=${this._onRotatePointerDown}
                    >
                      ${this._icon(r.VWA)}
                    </div>
                  `:s.s6}
            `:s.s6}
      </div>
    `}};mt.styles=s.AH`
    :host {
      display: block;
      position: absolute;
      box-sizing: border-box;
      outline: none;
    }
    :host([stacked]) {
      position: relative;
      left: auto !important;
      top: auto !important;
      width: 100% !important;
      height: auto !important;
      transform: none !important;
      margin-bottom: 12px;
    }
    .frame {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
    }
    :host([stacked]) .frame {
      height: auto;
    }
    .card-slot {
      width: 100%;
      height: 100%;
      border-radius: inherit;
      overflow: hidden;
    }
    :host([stacked]) .card-slot {
      height: auto;
      overflow: visible;
    }
    .card-slot > * {
      display: block;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }
    :host([stacked]) .card-slot > * {
      height: auto;
    }

    .overlay {
      position: absolute;
      inset: 0;
      opacity: 0;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 180ms ease-in-out;
      border-radius: inherit;
      z-index: 2;
      cursor: move;
    }
    .overlay.visible {
      opacity: 1;
      pointer-events: auto;
      /* Without this the browser claims touch drags for scrolling and cancels the pointer. */
      touch-action: none;
    }
    .control-overlay {
      position: absolute;
      inset: 0;
      opacity: 0.8;
      background-color: var(--primary-background-color);
      border: 1px solid var(--divider-color);
      border-radius: inherit;
      z-index: 0;
    }
    .control-icon {
      position: relative;
      z-index: 1;
      display: flex;
      color: var(--primary-text-color);
      border-radius: 50%;
      padding: 8px;
      background: var(--secondary-background-color);
    }
    .control-icon svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }

    .more {
      position: absolute;
      right: -6px;
      top: -6px;
      z-index: 3;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 50%;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    .more svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
    .more:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }

    .menu {
      position: absolute;
      right: 0;
      top: 28px;
      z-index: 4;
      min-width: 200px;
      padding: 4px 0;
      margin: 0;
      list-style: none;
      background: var(--card-background-color, var(--ha-card-background, #fff));
      color: var(--primary-text-color);
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
      border: 1px solid var(--divider-color);
    }
    .menu button {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      padding: 10px 16px;
      border: none;
      background: transparent;
      color: inherit;
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      text-align: left;
    }
    .menu button:hover,
    .menu button:focus-visible {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.12);
      outline: none;
    }
    .menu button.danger {
      color: var(--error-color, #db4437);
    }
    .menu button.active {
      color: var(--primary-color);
    }
    .menu .menu-label {
      padding: 6px 12px 2px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
    }
    .menu button svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      flex-shrink: 0;
    }
    .menu .divider {
      height: 1px;
      margin: 4px 0;
      background: var(--divider-color);
    }

    .handle {
      position: absolute;
      width: 10px;
      height: 10px;
      background: var(--primary-color);
      border: 1px solid var(--card-background-color, #fff);
      border-radius: 2px;
      z-index: 3;
      box-sizing: border-box;
      touch-action: none;
    }
    .handle.n {
      top: -5px;
      left: 50%;
      transform: translateX(-50%);
      cursor: ns-resize;
    }
    .handle.s {
      bottom: -5px;
      left: 50%;
      transform: translateX(-50%);
      cursor: ns-resize;
    }
    .handle.e {
      right: -5px;
      top: 50%;
      transform: translateY(-50%);
      cursor: ew-resize;
    }
    .handle.w {
      left: -5px;
      top: 50%;
      transform: translateY(-50%);
      cursor: ew-resize;
    }
    .handle.ne {
      top: -5px;
      right: -5px;
      cursor: nesw-resize;
    }
    .handle.nw {
      top: -5px;
      left: -5px;
      cursor: nwse-resize;
    }
    .handle.se {
      bottom: -5px;
      right: -5px;
      cursor: nwse-resize;
    }
    .handle.sw {
      bottom: -5px;
      left: -5px;
      cursor: nesw-resize;
    }

    .rotate-zone {
      position: absolute;
      width: 22px;
      height: 22px;
      z-index: 3;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--primary-color);
      cursor: grab;
      touch-action: none;
      /* Only when the item is selected (highlighted) */
      opacity: 0;
      pointer-events: none;
      transition: opacity 120ms ease-in-out;
    }
    :host([selected]) .rotate-zone {
      opacity: 1;
      pointer-events: auto;
    }
    .rotate-zone svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
      filter: drop-shadow(0 0 1px var(--card-background-color, #fff));
    }
    /* Single rotate control: top-left only */
    .rotate-zone.nw {
      top: -28px;
      left: -28px;
    }

    :host(:focus-visible) .frame {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    :host([selected]) .frame {
      box-shadow: 0 0 0 2px var(--primary-color);
    }
    /* The selection border already marks the card, so don't wash it out too. */
    :host([selected]) .control-overlay {
      opacity: 0;
    }
    :host([locked]) .overlay {
      cursor: default;
    }
    /* Height follows the card's content. */
    :host([auto-h]) .frame,
    :host([auto-h]) .card-slot,
    :host([auto-h]) .card-slot > * {
      height: auto;
    }
    /* Hidden on this screen: only drawn in edit mode, faded. */
    :host([hidden-here]) .card-slot {
      opacity: 0.35;
      filter: grayscale(1);
    }
    .badges {
      position: absolute;
      left: 6px;
      bottom: 6px;
      z-index: 3;
      display: flex;
      gap: 4px;
      pointer-events: none;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 22px;
      padding: 0 6px;
      border-radius: 11px;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    .badge.warn {
      background: var(--warning-color, #ffa600);
      color: #000;
    }
    .badge svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
    }
  `,gt([(0,o.MZ)({attribute:!1})],mt.prototype,"card",void 0),gt([(0,o.MZ)({attribute:!1})],mt.prototype,"layout",void 0),gt([(0,o.MZ)({type:Number})],mt.prototype,"cardIndex",void 0),gt([(0,o.MZ)({type:Boolean})],mt.prototype,"editMode",void 0),gt([(0,o.MZ)({type:Boolean})],mt.prototype,"selected",void 0),gt([(0,o.MZ)({type:Boolean})],mt.prototype,"stacked",void 0),gt([(0,o.MZ)({type:Boolean})],mt.prototype,"editingAllowed",void 0),gt([(0,o.MZ)({type:Number})],mt.prototype,"scale",void 0),gt([(0,o.MZ)({type:Boolean})],mt.prototype,"hosted",void 0),gt([(0,o.MZ)({attribute:!1})],mt.prototype,"language",void 0),gt([(0,o.wk)()],mt.prototype,"_hover",void 0),gt([(0,o.wk)()],mt.prototype,"_menuOpen",void 0),gt([(0,o.wk)()],mt.prototype,"_clipped",void 0),mt=gt([(0,o.EM)(u.WS)],mt);var wt=function(t,e,i,s){var o,n=arguments.length,r=n<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)r=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(r=(n<3?o(r):n>3?o(e,i,r):o(e,i))||r);return n>3&&r&&Object.defineProperty(e,i,r),r};const xt="ultra-card:freespace:snap";function kt(){var t;try{return"off"!==(null===(t=window.localStorage)||void 0===t?void 0:t.getItem(xt))}catch(t){return!0}}function $t(t){var e;try{null===(e=window.localStorage)||void 0===e||e.setItem(xt,t?"on":"off")}catch(t){}}function Mt(){var t;try{return"off"!==(null===(t=window.localStorage)||void 0===t?void 0:t.getItem("ultra-card:freespace:smart-guides"))}catch(t){return!0}}const Ot="ultra-card:freespace:layers",Ct="ultra-card:freespace:canvas-look";function St(){var t;try{return lt(JSON.parse((null===(t=window.localStorage)||void 0===t?void 0:t.getItem(Ct))||"null"))}catch(t){return lt(null)}}const zt="ultra-card:freespace:clipboard";let Lt;function At(){var t;if(void 0!==Lt)return Lt;let e=null;try{const i=null===(t=window.localStorage)||void 0===t?void 0:t.getItem(zt),s=i?JSON.parse(i):null;s&&Array.isArray(s.cards)&&s.cards.length&&(e=s)}catch(t){}return Lt=e,e}function Et(...t){console.warn(...t)}"undefined"!=typeof window&&window.addEventListener("storage",t=>{t.key===zt&&(Lt=void 0)});const Bt=1.25,jt={fit_width:{size:"100% auto",repeat:"no-repeat"},cover:{size:"cover",repeat:"no-repeat"},contain:{size:"contain",repeat:"no-repeat"},stretch:{size:"100% 100%",repeat:"no-repeat"},repeat:{size:"auto",repeat:"repeat"},original:{size:"auto",repeat:"no-repeat"}},Ft={wall:r.Fou,phone:r.BYm,desktop:r.T8n},Pt={desktop:r.F5c,laptop:r.Jf0,tablet:r.Fzw,phone:r.vrq};let Ht=class extends s.WF{get _selected(){return this._selection.length?this._selection[this._selection.length-1]:null}set _selected(t){this._selection=null===t?[]:[t]}constructor(){super(),this.index=0,this.narrow=!1,this.isStrategy=!1,this.cards=[],this.badges=[],this.sections=[],this._options=W(void 0),this._layouts=[],this._alignTarget="selection",this._snapOn=kt(),this._smartGuides=Mt(),this._gaps=[],this._historyTick=0,this._scale=1,this._zoom=1,this._baseScale=1,this._multiMode=!1,this._handMode=!1,this._spaceHeld=!1,this._pan=null,this._headerObserver=null,this._observedHeader=null,this._layersOpen=function(t){var e;try{return"on"===(null===(e=window.localStorage)||void 0===e?void 0:e.getItem(t))}catch(t){return!1}}(Ot),this._layerDrag=null,this._shortcutsOpen=!1,this._copyFromOpen=!1,this._canvasLook=St(),this._canvasOpen=!1,this._guideOriginY=0,this._clipTick=0,this._equalGaps={},this._mediaUrls=new Map,this._mediaPending=new Set,this._artboardWidth=1200,this._artboardHeight=800,this._artboardOffsetX=0,this._devicePreview=!1,this._showWidthBounds=!1,this._following=!1,this._frameLeft=0,this._frameWidth=0,this._selection=[],this._marquee=null,this._groupOrigins=null,this._marqueeStart=null,this._guides={vertical:[],horizontal:[]},this._discoverable=!1,this._connectInstalled=!1,this._liveBreakpoint="desktop",this._editBreakpoint="desktop",this._containerWidth=1200,this._history=new ct,this._lastView=void 0,this._restoringView=void 0,this._measuredH=new Map,this._resizeObserver=null,this._optimistic=new Map,this._optimisticCardCount=-1,this._saving=!1,this._pendingSave=null,this._savingAll=!1,this._pendingAll=null,this._fillHeightPx=0,this._rawLayouts=[],this._pinWidth=-1,this._unsubSectionsWidth=null,this._onWindowResize=()=>{this._measureHeader(),this._fillHeightPx=0,this._updateScale()},this._onFsMeasured=t=>{const{cardIndex:e,h:i}=t.detail;if(this._measuredH.get(e)===i)return;this._measuredH.set(e,i);const s=t=>t.map((t,s)=>s===e&&t.auto_h&&t.h!==i?Object.assign(Object.assign({},t),{h:i}):t);this._rawLayouts=s(this._rawLayouts),this._layouts=s(this._layouts),this._updateScale()},this._onFsToggleFlag=t=>{const{cardIndex:e,flag:i}=t.detail,s=this._selection.includes(e)?this._selection:[e];this._toggleFlag(s,"lock"===i?"locked":i)},this._onFsStart=t=>{var e;const i=t.detail;if(!this._editingAllowed())return;this.matches(":focus-within")||this.focus({preventScroll:!0}),this._copyFromOpen=!1;const s=this._artboardRect();s&&this._engine.setArtboardOrigin(s.left,s.top);const o=i.pointerEvent,n=o.shiftKey||o.ctrlKey||o.metaKey||this._multiMode,r=this._selection.includes(i.cardIndex);n||r||(this._selection=nt(this._layouts,i.cardIndex)),this._groupOrigins="move"===i.mode&&this._selection.length>1&&this._selection.includes(i.cardIndex)?new Map(this._movable(this._selection).filter(t=>t!==i.cardIndex).map(t=>[t,this._layouts[t]])):null,this._engine.pointerDown(i.pointerEvent,Object.assign(Object.assign({cardIndex:i.cardIndex,mode:i.mode},void 0!==i.handle?{handle:i.handle}:{}),{origin:null!==(e=this._layouts[i.cardIndex])&&void 0!==e?e:i.origin,captureTarget:i.captureTarget}))},this._onPointerMove=t=>{this._engine.pointerMove(t)},this._onPointerUp=t=>{this._engine.pointerUp(t)},this._onMarqueeMove=t=>{const e=this._marqueeStart;if(!e||t.pointerId!==e.pointerId)return;if(!e.moved&&Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY)<4)return;e.moved=!0;const i=this._artboardPoint(t.clientX,t.clientY);if(!i)return;const s={left:Math.min(e.x,i.x),top:Math.min(e.y,i.y),right:Math.max(e.x,i.x),bottom:Math.max(e.y,i.y)};this._marquee=s;const o=rt(this._layouts,function(t,e){const i=[];return t.forEach((t,s)=>{const o=C(t);o.left<e.right&&o.right>e.left&&o.top<e.bottom&&o.bottom>e.top&&i.push(s)}),i}(this._layouts,s));this._selection=e.additive?[...new Set([...e.base,...o])]:o},this._onMarqueeUp=t=>{const e=this._marqueeStart;e&&t.pointerId===e.pointerId&&(window.removeEventListener("pointermove",this._onMarqueeMove),window.removeEventListener("pointerup",this._onMarqueeUp),window.removeEventListener("pointercancel",this._onMarqueeUp),this._marqueeStart=null,this._marquee=null,e.moved||e.keys||(this._selection=[]))},this._onViewportWheel=t=>{(t.ctrlKey||t.metaKey)&&this._editMode()&&this._discoverable&&!this._useStacked()&&!this._following&&(t.preventDefault(),this._zoomBy(Math.exp(.01*-t.deltaY)))},this._measureHeader=()=>{var t,e,i;let s=this,o=null;for(let i=0;s&&i<40&&!o;i++){const i=s.getRootNode(),n=i instanceof ShadowRoot?i.host:null;"hui-root"===(null==n?void 0:n.localName)&&(o=null!==(e=null===(t=n.shadowRoot)||void 0===t?void 0:t.querySelector(".header"))&&void 0!==e?e:null),s=n}let n=0;if(o){const t=getComputedStyle(o).position;"fixed"!==t&&"sticky"!==t||(n=Math.max(0,Math.round(o.getBoundingClientRect().bottom))),o!==this._observedHeader&&"undefined"!=typeof ResizeObserver&&(null===(i=this._headerObserver)||void 0===i||i.disconnect(),this._headerObserver=new ResizeObserver(()=>this._measureHeader()),this._headerObserver.observe(o),this._observedHeader=o)}this.style.setProperty("--uc-fs-sticky-top",`${n}px`)},this._onViewportPointerDownCapture=t=>{!this._handActive()||t.button>0||(t.preventDefault(),t.stopPropagation(),this._pan={id:t.pointerId,x:t.clientX,y:t.clientY,moved:!1},this.toggleAttribute("panning",!0),window.addEventListener("pointermove",this._onPanMove),window.addEventListener("pointerup",this._onPanEnd),window.addEventListener("pointercancel",this._onPanEnd))},this._onPanMove=t=>{const e=this._pan;if(!e||t.pointerId!==e.id)return;t.preventDefault();const i=t.clientX-e.x,s=t.clientY-e.y;e.x=t.clientX,e.y=t.clientY,(i||s)&&(e.moved=!0);const o=this.renderRoot.querySelector(".viewport");o&&i&&(o.scrollLeft-=i),s&&function(t,e){var i;let s=t;for(let t=0;s&&t<60;t++){if(s instanceof HTMLElement&&s!==document.body&&s!==document.documentElement){const t=getComputedStyle(s).overflowY;if(("auto"===t||"scroll"===t)&&s.scrollHeight>s.clientHeight+1)return void(s.scrollTop+=e)}const t=s.parentNode;s=t instanceof ShadowRoot?t.host:t}(null!==(i=document.scrollingElement)&&void 0!==i?i:document.documentElement).scrollTop+=e}(this,-s)},this._onPanEnd=t=>{this._pan&&t.pointerId!==this._pan.id||this._endPan()},this._onViewportClickCapture=t=>{this._handActive()&&(t.preventDefault(),t.stopPropagation())},this._onKeyUp=t=>{" "===t.key&&this._spaceHeld&&(this._spaceHeld=!1,this._endPan())},this._onWindowBlur=()=>{this._spaceHeld=!1,this._endPan()},this._studioState="",this._onStudioCommand=t=>{var e;if(!this._hosted()||!this.isConnected)return;const i=t.detail;if(!i)return;const s=i.index,o=this._selection.length>1,n=Array.isArray(i.indices)?i.indices.filter(t=>Number.isInteger(t)&&!!this._layouts[t]):null,r=()=>n||("number"==typeof s?this._selection.includes(s)?[...this._selection]:[s]:[...this._selection]);switch(i.type){case"set-field":"number"==typeof s&&i.key&&["x","y","w","h","r"].includes(i.key)&&this._setField(s,i.key,String(null!==(e=i.value)&&void 0!==e?e:""));break;case"toggle-flag":i.flag&&u.Ct.includes(i.flag)&&this._toggleFlag(r(),i.flag);break;case"pin":if(!i.pin||!u.Ce.includes(i.pin)||!this._editingAllowed())break;o?this._pinSelection(i.pin):"number"==typeof s&&this._setPin(s,i.pin);break;case"align":if(!i.align||!this._editingAllowed())break;o?(this._alignTarget="canvas"===i.target?"canvas":"selection",this._alignSelection(i.align)):"number"==typeof s&&this._align(s,i.align);break;case"distribute":i.axis&&this._editingAllowed()&&this._distributeSelection(i.axis);break;case"z-order":"number"==typeof s&&i.action&&this._editingAllowed()&&this._onFsZOrder(new CustomEvent("fs-z-order",{detail:{cardIndex:s,action:i.action}}));break;case"group":this._setGroupFor(r(),!!i.grouped);break;case"group-set":if((null==n?void 0:n.length)&&this._editingAllowed()){const t="string"==typeof i.group&&i.group.trim()?i.group.trim().slice(0,40):null;this._persistAllLayouts(at(this._layouts,n,t))}break;case"select-set":n&&(this._selection=n);break;case"duplicate":(null==n?void 0:n.length)?this._duplicate(n):"number"==typeof s&&this._duplicate(this._targets(s));break;case"copy":"number"==typeof s&&this._copy(this._targets(s));break;case"paste":this._paste();break;case"prefs-changed":this._smartGuides=Mt(),this._snapOn=kt(),this._canvasLook=St();break;case"place-at":{const t="number"==typeof s?this._layouts[s]:void 0,e="number"==typeof i.clientX&&"number"==typeof i.clientY?this._artboardPoint(i.clientX,i.clientY):null;if(!t||"number"!=typeof s||!this._editingAllowed())break;this._updateCardLayout(s,b(Object.assign(Object.assign(Object.assign({},t),{auto_h:!0}),e?{x:Math.max(0,Math.round(e.x-t.w/2)),y:Math.max(0,Math.round(e.y-40))}:{})));break}case"reset-desktop":this._resetSelectionToDesktop();break;case"hand":this._setHandMode(!this._handMode);break;case"multi":this._editingAllowed()&&this._setMultiMode(!this._multiMode);break;case"canvas-panel":this._canvasOpen=!this._canvasOpen;break;case"shortcuts":this._shortcutsOpen=!this._shortcutsOpen;break;case"zoom":"fit"===i.value?this._zoom=1:"in"===i.value?this._zoomBy(Bt):"out"===i.value&&this._zoomBy(.8);break;case"snap":this._snapOn=!this._snapOn,$t(this._snapOn);break;case"bp-mode":"desktop"!==i.value&&"custom"!==i.value||this._setBreakpointMode(i.value);break;case"copy-from":i.breakpoint&&p.eC.includes(i.breakpoint)&&this._copyLayoutFrom(i.breakpoint);break;case"key":"string"==typeof i.key&&this._onKeyDown(new KeyboardEvent("keydown",{key:i.key,shiftKey:!!i.shiftKey,altKey:!!i.altKey}));break;case"state":this._studioState="",this._announceToStudio();break;case"breakpoint":i.breakpoint&&p.eC.includes(i.breakpoint)&&this._setEditBreakpoint(i.breakpoint);break;case"select":"number"==typeof s&&this._selectFromLayers(s,{shiftKey:!!i.additive,ctrlKey:!1,metaKey:!1});break;case"deselect":this._selection=[];break;case"toggle-hidden":"number"==typeof s&&this._toggleFlag([s],"hidden");break;case"toggle-locked":"number"==typeof s&&this._toggleFlag([s],"locked");break;case"bring":"number"==typeof s&&this._bringIntoView(s);break;case"reorder":Array.isArray(i.order)&&this._editingAllowed()&&this._persistAllLayouts(E(this._layouts,i.order))}},this._onFsSelect=t=>{const{cardIndex:e}=t.detail;this._selection.includes(e)||(this._selection=nt(this._layouts,e))},this._onArtboardPointerDown=t=>{if(!this._editMode())return;if(t.composedPath().some(t=>t instanceof HTMLElement&&t.tagName.toLowerCase()===u.WS))return;const e=this._artboardPoint(t.clientX,t.clientY);this._editingAllowed()&&("touch"!==t.pointerType||this._multiMode)&&0===t.button&&e?(t.preventDefault(),this.focus({preventScroll:!0}),this._copyFromOpen=!1,this._marqueeStart={x:e.x,y:e.y,additive:t.shiftKey||t.ctrlKey||t.metaKey||this._multiMode,keys:t.shiftKey||t.ctrlKey||t.metaKey,base:[...this._selection],pointerId:t.pointerId,moved:!1,clientX:t.clientX,clientY:t.clientY},window.addEventListener("pointermove",this._onMarqueeMove),window.addEventListener("pointerup",this._onMarqueeUp),window.addEventListener("pointercancel",this._onMarqueeUp)):this._selected=null},this._onFsEdit=t=>{const{cardIndex:e}=t.detail;this._editCard(e)},this._onFsDuplicate=t=>{const{cardIndex:e}=t.detail;this._duplicate(this._targets(e))},this._onFsCopy=t=>{const{cardIndex:e}=t.detail;this._copy(this._targets(e))},this._onFsCut=t=>{const{cardIndex:e}=t.detail;this._cut(this._targets(e))},this._onFsDelete=t=>{const{cardIndex:e}=t.detail;this.dispatchEvent(new CustomEvent("ll-delete-card",{detail:{path:[this.index,e],silent:!1},bubbles:!0,composed:!0}))},this._onFsZOrder=async t=>{const{cardIndex:e,action:i}=t.detail,s=function(t,e,i){if(e<0||e>=t.length)return t.map(t=>Object.assign({},t));const s=t.map(t=>Object.assign({},t)),o=s.map(t=>t.z),n=Math.max(0,...o),r=Math.min(0,...o),a=s[e].z;switch(i){case"front":s[e].z=n+1;break;case"back":s[e].z=r-1;break;case"forward":{const t=o.filter(t=>t>a).sort((t,e)=>t-e);s[e].z=t.length?t[0]+.001:a+1,it(s);break}case"backward":{const t=o.filter(t=>t<a).sort((t,e)=>e-t);s[e].z=t.length?t[0]-.001:a-1,it(s);break}}return s}(this._layouts,e,i);await this._persistAllLayouts(s)},this._onFsResetRotation=async t=>{const{cardIndex:e}=t.detail,i=this._layouts[e];i&&!i.locked&&await this._updateCardLayout(e,Object.assign(Object.assign({},i),{r:0}))},this._onFsSetPin=async t=>{const{cardIndex:e,pin:i}=t.detail;this._setPin(e,i)},this._onKeyDown=t=>{if(!this._editMode()||!this._discoverable)return;const e=t.composedPath()[0];if(e&&("INPUT"===e.tagName||"TEXTAREA"===e.tagName||e.isContentEditable))return;const i=t.metaKey||t.ctrlKey,s=t.key.toLowerCase();if("Escape"===t.key&&(this._shortcutsOpen||this._copyFromOpen||this._canvasOpen))return t.preventDefault(),this._shortcutsOpen=!1,this._copyFromOpen=!1,void(this._canvasOpen=!1);if(" "===t.key&&!i&&!this._useStacked())return t.preventDefault(),void(t.repeat||(this._spaceHeld=!0));if("h"===s&&!i&&!t.altKey&&!this._useStacked())return t.preventDefault(),void this._setHandMode(!this._handMode);if("?"===t.key&&!i)return t.preventDefault(),void(this._shortcutsOpen=!this._shortcutsOpen);if(i&&("z"===s||"y"===s))return t.preventDefault(),void this._undoRedo("y"===s||t.shiftKey?"redo":"undo");if(i&&!t.altKey&&("="===s||"+"===s||"-"===s||"0"===s||"1"===s)){if(this._useStacked())return;return t.preventDefault(),void("0"===s?this._zoom=1:"1"===s?this._zoomTo(1):this._zoomBy("-"===s?.8:Bt))}if(!this._editingAllowed())return;if(i&&"a"===s)return t.preventDefault(),void(this._selection=this._layouts.map((t,e)=>e));if(i&&"v"===s)return t.preventDefault(),void this._paste();if(null===this._selected)return;if(i&&("c"===s||"x"===s||"d"===s)){t.preventDefault();const e=[...this._selection];return void("c"===s?this._copy(e):"x"===s?this._cut(e):this._duplicate(e))}const o=this._selected,n=this._layouts[o];if(!n)return;const r=t.shiftKey?10:1,a=this._selection.length>1;if("Escape"===t.key)return this._selected=null,void this._engine.cancel();if("Enter"===t.key)return t.preventDefault(),void this._editCard(o);if("Delete"===t.key||"Backspace"===t.key)return t.preventDefault(),a?void this._deleteSelection():void this.dispatchEvent(new CustomEvent("ll-delete-card",{detail:{path:[this.index,o],silent:!1},bubbles:!0,composed:!0}));if(a&&t.key.startsWith("Arrow")){t.preventDefault();const e="ArrowLeft"===t.key?-r:"ArrowRight"===t.key?r:0,i="ArrowUp"===t.key?-r:"ArrowDown"===t.key?r:0,s=new Set(this._movable(this._selection));if(!s.size)return;return void this._persistAllLayouts(this._layouts.map((t,o)=>s.has(o)?b(Object.assign(Object.assign({},t),{x:t.x+e,y:t.y+i})):t))}if("["===t.key)return t.preventDefault(),void this._onFsZOrder(new CustomEvent("fs-z-order",{detail:{cardIndex:o,action:"backward"}}));if("]"===t.key)return t.preventDefault(),void this._onFsZOrder(new CustomEvent("fs-z-order",{detail:{cardIndex:o,action:"forward"}}));if(n.locked&&t.key.startsWith("Arrow"))return;let l=n;if("ArrowLeft"===t.key)l=Object.assign(Object.assign({},n),{x:n.x-r});else if("ArrowRight"===t.key)l=Object.assign(Object.assign({},n),{x:n.x+r});else if("ArrowUp"===t.key)l=Object.assign(Object.assign({},n),{y:Math.max(0,n.y-r)});else{if("ArrowDown"!==t.key)return;l=Object.assign(Object.assign({},n),{y:n.y+r})}t.preventDefault(),this._updateCardLayout(o,l)},this._engine=new dt({onMove:t=>this._onInteractionMove(t),onEnd:(t,e)=>this._onInteractionEnd(t,e),onClick:(t,e)=>{this._selection=e?this._selection.includes(t)?this._selection.filter(e=>e!==t):[...this._selection,t]:nt(this._layouts,t)},onDoubleClick:t=>this._editCard(t)})}setConfig(t){this._config=t,this._options=W(t),this._rebuildLayouts()}connectedCallback(){super.connectedCallback(),this._engine.attachWindowListeners(),this._unsubSectionsWidth=l.Es.subscribe(()=>{this._applyFullWidthAttr(),this._fillHeightPx=0,this._updateScale()}),this._refreshGating(),this._applyFullWidthAttr(),window.addEventListener("resize",this._onWindowResize),this.addEventListener("pointermove",this._onPointerMove),this.addEventListener("pointerup",this._onPointerUp),this.addEventListener("pointercancel",this._onPointerUp),window.addEventListener("uc-studio-command",this._onStudioCommand),this.addEventListener("fs-interaction-start",this._onFsStart),this.addEventListener("fs-select-card",this._onFsSelect),this.addEventListener("fs-edit-card",this._onFsEdit),this.addEventListener("fs-duplicate-card",this._onFsDuplicate),this.addEventListener("fs-copy-card",this._onFsCopy),this.addEventListener("fs-cut-card",this._onFsCut),this.addEventListener("fs-delete-card",this._onFsDelete),this.addEventListener("fs-z-order",this._onFsZOrder),this.addEventListener("fs-reset-rotation",this._onFsResetRotation),this.addEventListener("fs-set-pin",this._onFsSetPin),this.addEventListener("fs-toggle-flag",this._onFsToggleFlag),this.addEventListener("fs-measured",this._onFsMeasured),this.addEventListener("keydown",this._onKeyDown),this.addEventListener("keyup",this._onKeyUp),window.addEventListener("blur",this._onWindowBlur),requestAnimationFrame(()=>this._measureHeader())}disconnectedCallback(){var t,e,i;super.disconnectedCallback(),this._engine.detachWindowListeners(),window.removeEventListener("pointermove",this._onMarqueeMove),window.removeEventListener("pointerup",this._onMarqueeUp),window.removeEventListener("pointercancel",this._onMarqueeUp),this._marqueeStart=null,null===(t=this._unsubSectionsWidth)||void 0===t||t.call(this),this._unsubSectionsWidth=null,null===(e=this._resizeObserver)||void 0===e||e.disconnect(),this._resizeObserver=null,window.removeEventListener("resize",this._onWindowResize),this.removeEventListener("pointermove",this._onPointerMove),this.removeEventListener("pointerup",this._onPointerUp),this.removeEventListener("pointercancel",this._onPointerUp),window.removeEventListener("uc-studio-command",this._onStudioCommand),this.removeEventListener("fs-interaction-start",this._onFsStart),this.removeEventListener("fs-select-card",this._onFsSelect),this.removeEventListener("fs-edit-card",this._onFsEdit),this.removeEventListener("fs-duplicate-card",this._onFsDuplicate),this.removeEventListener("fs-copy-card",this._onFsCopy),this.removeEventListener("fs-cut-card",this._onFsCut),this.removeEventListener("fs-delete-card",this._onFsDelete),this.removeEventListener("fs-z-order",this._onFsZOrder),this.removeEventListener("fs-reset-rotation",this._onFsResetRotation),this.removeEventListener("fs-set-pin",this._onFsSetPin),this.removeEventListener("fs-toggle-flag",this._onFsToggleFlag),this.removeEventListener("fs-measured",this._onFsMeasured),this.removeEventListener("keydown",this._onKeyDown),this.removeEventListener("keyup",this._onKeyUp),window.removeEventListener("blur",this._onWindowBlur),null===(i=this._headerObserver)||void 0===i||i.disconnect(),this._headerObserver=null,this._observedHeader=null,this._endPan()}firstUpdated(){const t=this.renderRoot.querySelector(".viewport");t&&"undefined"!=typeof ResizeObserver&&(this._resizeObserver=new ResizeObserver(()=>this._updateScale()),this._resizeObserver.observe(t)),this._updateScale()}willUpdate(t){var e;if(t.has("index")&&(this._history.clear(),this._lastView=void 0,this._historyTick++),(t.has("cards")||t.has("_config"))&&this._rebuildLayouts(),t.has("hass")&&this._refreshGating(),t.has("lovelace")){const t=!!(null===(e=this.lovelace)||void 0===e?void 0:e.editMode),i=t!==this.hasAttribute("edit");this.toggleAttribute("edit",t),i&&requestAnimationFrame(()=>this._measureHeader()),t?this.setAttribute("tabindex","-1"):this.removeAttribute("tabindex"),t||(this._selected=null,this._guides={vertical:[],horizontal:[]},this._setMultiMode(!1),this._setHandMode(!1),this._spaceHeld=!1,this._shortcutsOpen=!1,this._copyFromOpen=!1,this._canvasOpen=!1,this._zoom=1),i&&this._rebuildLayouts(),this._trackHistory(t)}}_trackHistory(t){var e,i,s;const o=null===(s=null===(i=null===(e=this.lovelace)||void 0===e?void 0:e.config)||void 0===i?void 0:i.views)||void 0===s?void 0:s[this.index];if(!t)return(this._history.canUndo||this._history.canRedo)&&(this._history.clear(),this._historyTick++),this._restoringView=void 0,void(this._lastView=o);void 0!==this._lastView&&void 0!==o&&o!==this._lastView&&(void 0===this._restoringView||o!==this._restoringView&&JSON.stringify(o)!==JSON.stringify(this._restoringView)?(this._history.record(this._lastView),this._historyTick++):this._restoringView=void 0),this._lastView=o}_busy(){return this._saving||this._savingAll||!!this._engine.state}async _undoRedo(t){var e,i,s;if(!(null===(e=this.lovelace)||void 0===e?void 0:e.saveConfig)||this._busy())return;const o=null===(s=null===(i=this.lovelace.config)||void 0===i?void 0:i.views)||void 0===s?void 0:s[this.index];if(void 0===o)return;const n="undo"===t?this._history.undo(o):this._history.redo(o);if(this._historyTick++,void 0===n)return;const r=[...this.lovelace.config.views];r[this.index]=n,this._restoringView=n,this._selection=[],this._optimistic.clear();try{await this.lovelace.saveConfig(Object.assign(Object.assign({},this.lovelace.config),{views:r}))}catch(t){throw this._restoringView=void 0,t}finally{this._rebuildLayouts()}}updated(t){this._hosted()&&this._announceToStudio();const e=this._handActive();e!==this.hasAttribute("hand")&&(this.toggleAttribute("hand",e),e||this._endPan()),(t.has("_options")||t.has("_layouts")||t.has("_editBreakpoint")||t.has("_zoom"))&&this._updateScale()}_lang(){var t,e,i;return null!==(i=null===(e=null===(t=this.hass)||void 0===t?void 0:t.locale)||void 0===e?void 0:e.language)&&void 0!==i?i:"en"}_t(t,e){return(0,h.kg)(`freespace.${t}`,this._lang(),e)}_refreshGating(){this._connectInstalled=(0,d.Jo)(this.hass),this._discoverable=a.D.isDiscoverable(this.hass)}_applyFullWidthAttr(){const t=l.Es.get().mode;this.toggleAttribute("data-uc-full-width","full"===t)}_preferFullWidth(){return"full"===l.Es.get().mode}_cardsOutsideWidthBounds(){if(!(this._showWidthBounds&&this._artboardWidth>0))return!1;const t=this._artboardWidth;return this._layouts.some(e=>e.x<0||e.x+e.w>t)}_editMode(){var t;return!!(null===(t=this.lovelace)||void 0===t?void 0:t.editMode)&&!this.isStrategy}_activeBreakpoint(){return this._editMode()?this._editBreakpoint:this._liveBreakpoint}_optKey(t,e){return`${null!=e?e:this._activeBreakpoint()}:${t}`}_canvasWidth(){return T(this._options,this._activeBreakpoint())}_editingAllowed(){return this._editMode()&&this._discoverable&&!this._useStacked()&&!this._following}_useStacked(){if("phone"!==this._activeBreakpoint())return!1;const t=this._viewConfig();return function(t,e){if("stack"!==e.narrow)return!1;for(const e of t)if(F(e)&&N(R(e.view_layout),"phone"))return!1;return!0}(Array.isArray(t.cards)?t.cards:[],this._options)}_viewConfig(){var t,e,i,s,o;return null!==(o=null!==(s=null===(i=null===(e=null===(t=this.lovelace)||void 0===t?void 0:t.config)||void 0===e?void 0:e.views)||void 0===i?void 0:i[this.index])&&void 0!==s?s:this._config)&&void 0!==o?o:{}}_rebuildLayouts(){this._computeLayouts(),this._updateScale()}_followsDesktop(t){return("laptop"===t||"tablet"===t)&&!this._isCustom(t,{views:[this._viewConfig()]},0)}_computeLayouts(){var t,e;const i=this._activeBreakpoint();this._following=this._followsDesktop(i);const s=this._following?"desktop":i,o=this._viewConfig(),n=Array.isArray(o.cards)?o.cards:[],r=Math.max(null!==(e=null===(t=this.cards)||void 0===t?void 0:t.length)&&void 0!==e?e:0,n.length);r!==this._optimisticCardCount&&(this._optimistic.clear(),this._measuredH.clear(),this._optimisticCardCount=r);const a=Array.from({length:r},(t,e)=>{var i;return null!==(i=n[e])&&void 0!==i?i:{}}),l=Array.from({length:r},(t,e)=>{var i;return null!==(i=this._optimistic.get(this._optKey(e,s)))&&void 0!==i?i:null});this._rawLayouts=this._withMeasured(X(a,this._options,l,s)),this._layouts=this._rawLayouts,this._pinWidth=-1}_withMeasured(t){return this._measuredH.size?t.map((t,e)=>{const i=this._measuredH.get(e);return t.auto_h&&void 0!==i&&i!==t.h?Object.assign(Object.assign({},t),{h:i}):t}):t}_movable(t){return t.filter(t=>{const e=this._layouts[t];return!!e&&!e.locked})}_toggleFlag(t,e){if(!this._editingAllowed()||!t.length)return;const i=!t.every(t=>{var i;return null===(i=this._layouts[t])||void 0===i?void 0:i[e]});this._persistAllLayouts(function(t,e,i,s){const o=new Set(e);return t.map((t,e)=>{if(!o.has(e))return t;const n=Object.assign({},t);return s?n[i]=!0:delete n[i],n})}(this._layouts,t,e,i))}_setGroupFor(t,e){if(!this._editingAllowed()||!t.length)return;const i=e?t:rt(this._layouts,t);this._persistAllLayouts(at(this._layouts,i,e?function(t){const e=new Set(t.map(t=>t.group).filter(Boolean));let i=1;for(;e.has(`g${i}`);)i++;return`g${i}`}(this._layouts):null)),this._selection=i}_commitLayouts(t){this._rawLayouts=t,this._pinWidth=this._artboardWidth,this._layouts=t}_commitLayout(t,e){this._optimistic.set(this._optKey(t),e),this._commitLayouts(this._layouts.map((i,s)=>s===t?e:i))}_addCanvasGuides(t){const e=this._artboardWidth;e>0&&t.vertical.push(0,e/2,e)}_grid(){return this._snapOn?this._options.grid:0}_availableViewportPx(){if("undefined"==typeof window)return 0;if(this._fillHeightPx>0)return this._fillHeightPx;const t=this.getBoundingClientRect().top,e=t>=-40&&t<window.innerHeight?Math.floor(window.innerHeight-Math.max(0,t)-8):Math.floor(.85*window.innerHeight);return this._fillHeightPx=Math.max(320,e),this._fillHeightPx}_artboardRect(){var t,e;const i=null===(t=this.renderRoot)||void 0===t?void 0:t.querySelector(".artboard");return null!==(e=null==i?void 0:i.getBoundingClientRect())&&void 0!==e?e:null}_onInteractionMove(t){var e,i;if(null===(e=this._layouts[t.cardIndex])||void 0===e?void 0:e.locked)return;let s=t.current;if("resize"===t.mode&&/[ns]/.test(null!==(i=t.handle)&&void 0!==i?i:"")&&s.auto_h){const{auto_h:e}=s,i=function(t,e){var i={};for(var s in t)Object.prototype.hasOwnProperty.call(t,s)&&e.indexOf(s)<0&&(i[s]=t[s]);if(null!=t&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(s=Object.getOwnPropertySymbols(t);o<s.length;o++)e.indexOf(s[o])<0&&Object.prototype.propertyIsEnumerable.call(t,s[o])&&(i[s[o]]=t[s[o]])}return i}(s,["auto_h"]);s=i,this._measuredH.delete(t.cardIndex)}const o="move"===t.mode?this._groupOrigins:null;let n=!1,r=!1;if(this._smartGuides&&"resize"===t.mode&&t.handle){const e=this._layouts[t.cardIndex],i=L(this._layouts.filter(t=>t!==e&&!t.hidden),-1);this._addCanvasGuides(i);const o=function(t,e,i,s=6,o=80,n=60){if(t.r)return{layout:t,activeV:[],activeH:[]};const r=(t,e)=>{let i=null;for(const o of t)Math.abs(o-e)<=s&&(null===i||Math.abs(o-e)<Math.abs(i-e))&&(i=o);return i};let{x:a,y:l,w:d,h:c}=t;const h=[],u=[];if(e.includes("e")){const t=r(i.vertical,a+d);null!==t&&t-a>=o&&(d=t-a,h.push(t))}else if(e.includes("w")){const t=r(i.vertical,a);null!==t&&a+d-t>=o&&(d=a+d-t,a=t,h.push(t))}if(e.includes("s")){const t=r(i.horizontal,l+c);null!==t&&t-l>=n&&(c=t-l,u.push(t))}else if(e.includes("n")){const t=r(i.horizontal,l);null!==t&&l+c-t>=n&&(c=l+c-t,l=t,u.push(t))}return{layout:Object.assign(Object.assign({},t),{x:a,y:l,w:d,h:c}),activeV:h,activeH:u}}(s,t.handle,i);s=o.layout,n=o.activeV.length>0,r=o.activeH.length>0,this._guides={vertical:o.activeV,horizontal:o.activeH},this._equalGaps={}}else if(this._smartGuides&&"move"===t.mode){const e=this._layouts.filter((e,i)=>i===t.cardIndex||!(null==o?void 0:o.has(i))),i=e.indexOf(this._layouts[t.cardIndex]),a=L(e,i);this._addCanvasGuides(a);const l=function(t,e,i=6){const s=C(t),o=[s.left,(s.left+s.right)/2,s.right],n=[s.top,(s.top+s.bottom)/2,s.bottom];let r=0,a=0;const l=[],d=[];let c=i+1;for(const t of e.vertical)for(const e of o){const s=t-e;Math.abs(s)<c?(c=Math.abs(s),r=s,l.length=0,l.push(t)):Math.abs(s)===c&&Math.abs(s)<=i&&l.push(t)}c>i&&(r=0,l.length=0);let h=i+1;for(const t of e.horizontal)for(const e of n){const s=t-e;Math.abs(s)<h?(h=Math.abs(s),a=s,d.length=0,d.push(t)):Math.abs(s)===h&&Math.abs(s)<=i&&d.push(t)}return h>i&&(a=0,d.length=0),{layout:b(Object.assign(Object.assign({},t),{x:t.x+r,y:t.y+a})),activeV:l,activeH:d}}(s,a);s=l.layout,n=l.activeV.length>0,r=l.activeH.length>0,this._guides={vertical:l.activeV,horizontal:l.activeH};const d=function(t,e,i={},s=6){const o=e.filter(t=>!t.hidden).map(C),n=C(t),r={layout:t};let a=0,l=0;const d=t=>{const e="x"===t?n.left:n.top,i="x"===t?n.right:n.bottom;let r=null,a=null;for(const l of o){if(("x"===t?Math.min(n.bottom,l.bottom)-Math.max(n.top,l.top):Math.min(n.right,l.right)-Math.max(n.left,l.left))<=0)continue;const o="x"===t?l.left:l.top,d="x"===t?l.right:l.bottom;d<=e+s&&(null===r||d>r)&&(r=d),o>=i-s&&(null===a||o<a)&&(a=o)}const l=[];if(null!==r&&null!==a){const t=(a-r-(i-e))/2;t>0&&l.push({d:r+t-e,gap:t})}for(const s of function(t,e){const i=[];return t.forEach((s,o)=>{let n=1/0;t.forEach((t,i)=>{if(o===i)return;if(("x"===e?Math.min(s.bottom,t.bottom)-Math.max(s.top,t.top):Math.min(s.right,t.right)-Math.max(s.left,t.left))<=0)return;const r="x"===e?t.left-s.right:t.top-s.bottom;r>0&&r<n&&(n=r)}),Number.isFinite(n)&&i.push(n)}),i}(o,t))null!==r&&l.push({d:r+s-e,gap:s}),null!==a&&l.push({d:a-s-i,gap:s});let d=null;for(const t of l)Math.abs(t.d)<=s&&(!d||Math.abs(t.d)<Math.abs(d.d))&&(d=t);return d};if(!i.x){const t=d("x");t&&(a=t.d,r.x=Math.round(t.gap))}if(!i.y){const t=d("y");t&&(l=t.d,r.y=Math.round(t.gap))}return(a||l)&&(r.layout=b(Object.assign(Object.assign({},t),{x:Math.round(t.x+a),y:Math.round(t.y+l)}))),r}(s,e.filter((t,e)=>e!==i),{x:n,y:r});s=d.layout,void 0!==d.x&&(n=!0),void 0!==d.y&&(r=!0),this._equalGaps=Object.assign(Object.assign({},void 0!==d.x?{x:d.x}:{}),void 0!==d.y?{y:d.y}:{})}else this._guides={vertical:[],horizontal:[]},this._equalGaps={};if(this._grid()>0&&"rotate"!==t.mode){const e=v(s,this._grid());s="resize"===t.mode?Object.assign(Object.assign(Object.assign({},e),n?{x:s.x,w:s.w}:{}),r?{y:s.y,h:s.h}:{}):Object.assign(Object.assign({},e),{x:n?s.x:e.x,y:r?s.y:e.y})}if(!o)return this._commitLayout(t.cardIndex,s),void(this._gaps="rotate"===t.mode?[]:function(t,e,i=new Set){const s=t[e];if(!s)return[];const o=C(s),n={left:null,right:null,top:null,bottom:null},r=t=>t?t.to-t.from:1/0;return t.forEach((t,s)=>{if(s===e||i.has(s)||t.hidden)return;const a=C(t),l=Math.min(o.bottom,a.bottom)-Math.max(o.top,a.top),d=Math.min(o.right,a.right)-Math.max(o.left,a.left);if(l>0){const t=(Math.max(o.top,a.top)+Math.min(o.bottom,a.bottom))/2;if(a.right<=o.left){const e={axis:"x",from:a.right,to:o.left,at:t};r(e)<r(n.left)&&(n.left=e)}else if(a.left>=o.right){const e={axis:"x",from:o.right,to:a.left,at:t};r(e)<r(n.right)&&(n.right=e)}}if(d>0){const t=(Math.max(o.left,a.left)+Math.min(o.right,a.right))/2;if(a.bottom<=o.top){const e={axis:"y",from:a.bottom,to:o.top,at:t};r(e)<r(n.top)&&(n.top=e)}else if(a.top>=o.bottom){const e={axis:"y",from:o.bottom,to:a.top,at:t};r(e)<r(n.bottom)&&(n.bottom=e)}}}),Object.values(n).filter(t=>!!t&&t.to-t.from>0)}(this._layouts,t.cardIndex));this._gaps=[];const a=s.x-t.origin.x,l=s.y-t.origin.y;this._commitLayouts(this._layouts.map((e,i)=>{if(i===t.cardIndex)return s;const n=o.get(i);return n?b(Object.assign(Object.assign({},n),{x:n.x+a,y:n.y+l})):e}))}async _onInteractionEnd(t,e){var i,s;this._guides={vertical:[],horizontal:[]},this._gaps=[],this._equalGaps={};const o=this._groupOrigins;if(this._groupOrigins=null,null===(i=this._layouts[t.cardIndex])||void 0===i?void 0:i.locked)return;if(e)return this._optimistic.delete(this._optKey(t.cardIndex)),null==o||o.forEach((t,e)=>this._optimistic.delete(this._optKey(e))),void this._rebuildLayouts();if(o)return void await this._persistAllLayouts(this._layouts);const n=null!==(s=this._layouts[t.cardIndex])&&void 0!==s?s:t.current;this._commitLayout(t.cardIndex,n),await this._persistLayout(t.cardIndex,n),"move"===t.mode&&this._hosted()&&this._announceDropOn(t.cardIndex,n)}_announceDropOn(t,e){const i=e.x+e.w/2,s=e.y+e.h/2,o=[...B(this._layouts)].find(e=>{const o=this._layouts[e];return e!==t&&!!o&&!o.hidden&&i>=o.x&&i<=o.x+o.w&&s>=o.y&&s<=o.y+o.h});void 0!==o&&this.dispatchEvent(new CustomEvent("uc-fs-drop-on",{detail:{index:t,target:o},bubbles:!0,composed:!0}))}_artboardPoint(t,e){const i=this._artboardRect();return i&&this._scale>0?{x:(t-i.left)/this._scale,y:(e-i.top)/this._scale}:null}async _persistLayout(t,e){var i;if(!(null===(i=this.lovelace)||void 0===i?void 0:i.saveConfig))return;let s=this._activeBreakpoint();if(this._saving)this._pendingSave={cardIndex:t,layout:e,breakpoint:s};else{this._saving=!0;try{let i={cardIndex:t,layout:e,breakpoint:s};for(;i;){t=i.cardIndex,e=i.layout,s=i.breakpoint,this._pendingSave=null;const o=Y(this._breakpointBase(this.lovelace.config,s),this.index,t,e,0,s);await this.lovelace.saveConfig(o),this._dropOptimistic(this._optKey(t,s),e),i=this._pendingSave}}catch(e){Et("[FreeSpace] save failed",e),this._optimistic.delete(this._optKey(t,s)),this._rebuildLayouts()}finally{this._saving=!1}}}async _persistAllLayouts(t){var e;if(!(null===(e=this.lovelace)||void 0===e?void 0:e.saveConfig))return;const i=this._activeBreakpoint();if(t.forEach((t,e)=>this._optimistic.set(this._optKey(e,i),t)),this._commitLayouts(t),this._savingAll)return void(this._pendingAll={layouts:t,bp:i});this._savingAll=!0;let s={layouts:t,bp:i};try{for(;s;){const t=s;this._pendingAll=null;try{const e=this._breakpointBase(this.lovelace.config,t.bp);await this.lovelace.saveConfig(Z(e,this.index,t.layouts,t.bp)),t.layouts.forEach((e,i)=>this._dropOptimistic(this._optKey(i,t.bp),e))}catch(e){Et("[FreeSpace] save failed",e),t.layouts.forEach((e,i)=>this._dropOptimistic(this._optKey(i,t.bp),e)),this._rebuildLayouts()}s=this._pendingAll}}finally{this._savingAll=!1}}_dropOptimistic(t,e){this._optimistic.get(t)===e&&this._optimistic.delete(t)}_isCustom(t,e,i){var s,o,n;void 0===e&&(e=null===(s=this.lovelace)||void 0===s?void 0:s.config),void 0===i&&(i=this.index);const r=null===(n=null===(o=null==e?void 0:e.views)||void 0===o?void 0:o[i])||void 0===n?void 0:n.cards;return st(Array.isArray(r)?r:[],t)}_breakpointBase(t,e){return"desktop"===e||this._isCustom(e,t)?t:Q(t,this.index,e)}async _setBreakpointMode(t){var e;const i=this._editBreakpoint;if(!(null===(e=this.lovelace)||void 0===e?void 0:e.saveConfig)||"desktop"===i)return;if("custom"===t===this._isCustom(i))return;const s=p.HL[i].label;if("desktop"!==t||await c.W.confirm(this._t("reset_to_desktop_title","Use the Desktop layout?").replace("{bp}",s),this._t("reset_to_desktop_body","Your {bp} positions will be removed and {bp} will follow the Desktop layout again.").replace(/\{bp\}/g,s),{destructive:!0,confirmText:this._t("reset_to_desktop_confirm","Use Desktop")}))try{const e=this.lovelace.config,s="custom"===t?Q(e,this.index,i):function(t,e,i){if("desktop"===i)return t;const s=Array.isArray(null==t?void 0:t.views)?[...t.views]:[],o=F(s[e])?Object.assign({},s[e]):{},n=Array.isArray(o.cards)?[...o.cards]:[];for(let t=0;t<n.length;t++){if(!F(n[t]))continue;const e=R(n[t].view_layout);e[i]&&(delete e[i],n[t]=Object.assign(Object.assign({},n[t]),{view_layout:U(e)}))}return o.cards=n,s[e]=o,Object.assign(Object.assign({},t),{views:s})}(e,this.index,i);this._selection=[],this._optimistic.clear(),await this.lovelace.saveConfig(s),this._rebuildLayouts()}catch(t){Et("[FreeSpace] breakpoint layout change failed",t)}}async _deleteSelection(){var t;const e=[...this._selection];if(e.length&&(null===(t=this.lovelace)||void 0===t?void 0:t.saveConfig)&&await c.W.confirm(this._t("delete_selected_title","Delete {count} cards?").replace("{count}",String(e.length)),this._t("delete_selected_body","The selected cards will be removed from this view."),{destructive:!0,confirmText:this._t("tb_delete","Delete")}))try{this._selection=[],this._optimistic.clear(),await this.lovelace.saveConfig(ot(this.lovelace.config,this.index,e))}catch(t){Et("[FreeSpace] delete failed",t)}}_alignSelection(t){const e=this._movable(this._selection);e.length&&this._persistAllLayouts("canvas"===this._alignTarget?function(t,e,i,s){const o=e.map(e=>t[e]).filter(Boolean);if(!o.length)return t;const n=w(o);let r=0,a=0;if("left"===i)r=m-n.left;else if("center"===i)r=(s-(n.right-n.left))/2-n.left;else if("right"===i)r=s-m-n.right;else{if("top"!==i)return t;a=m-n.top}const l=new Set(e);return t.map((t,e)=>l.has(e)?b(Object.assign(Object.assign({},t),{x:Math.round(t.x+r),y:Math.round(t.y+a)})):t)}(this._layouts,e,t,this._artboardWidth):function(t,e,i){const s=e.map(e=>t[e]).filter(Boolean);if(s.length<2)return t;const o=w(s),n=new Set(e);return t.map((t,e)=>{if(!n.has(e))return t;let{x:s,y:r}=t;return"left"===i?s=o.left:"right"===i?s=o.right-t.w:"center"===i?s=(o.left+o.right)/2-t.w/2:"top"===i?r=o.top:"bottom"===i?r=o.bottom-t.h:"middle"===i&&(r=(o.top+o.bottom)/2-t.h/2),b(Object.assign(Object.assign({},t),{x:Math.round(s),y:Math.round(r)}))})}(this._layouts,e,t))}_resetSelectionToDesktop(){const t=this._activeBreakpoint();if("desktop"===t||!this._selection.length)return;const e=J(this._viewConfig(),t),i=new Set(this._movable(this._selection));this._persistAllLayouts(this._layouts.map((t,s)=>i.has(s)&&e[s]?g(e[s],this._artboardWidth):t))}_resetDesktopButton(){if("desktop"===this._activeBreakpoint())return s.s6;const t=p.HL[this._activeBreakpoint()].label;return this._tbButton({icon:r.r6y,label:this._t("tb_reset_desktop","Reset to Desktop"),title:this._t("tb_reset_desktop_hint","Put the selected cards back where Desktop has them, shrunk to fit {bp}").replace("{bp}",t),onClick:()=>this._resetSelectionToDesktop()})}_distributeSelection(t){const e=this._movable(this._selection);e.length<3||this._persistAllLayouts(function(t,e,i){if(e.length<3)return t;const s="horizontal"===i?"x":"y",o="horizontal"===i?"w":"h",n=[...e].filter(e=>t[e]).sort((e,i)=>t[e][s]-t[i][s]),r=t[n[0]],a=t[n[n.length-1]],l=(a[s]+a[o]-r[s]-n.reduce((e,i)=>e+t[i][o],0))/(n.length-1),d=[...t];let c=r[s];for(const e of n)d[e]=b(Object.assign(Object.assign({},t[e]),{[s]:Math.round(c)})),c+=t[e][o]+l;return d}(this._layouts,e,t))}_pinSelection(t){const e=new Set(this._selection);this._persistAllLayouts(this._layouts.map((i,s)=>e.has(s)?y(i,t,this._artboardWidth):i))}_zoomTo(t){const e=this._baseScale>0?this._baseScale:1,i=Math.min(4,Math.max(.1,t));this._zoom=Math.abs(i-e)<.001?1:i/e,this._fillHeightPx=0}_zoomBy(t){this._zoomTo(this._scale*t)}_handActive(){return(this._handMode||this._spaceHeld)&&this._editMode()&&!this._useStacked()}_guideStyle(){return function(t,e,i,s,o){let n=Math.max(1,e>0?e:16)*(i>0?i:1);for(;n<12;)n*=2;const r="var(--uc-fs-guide-color, var(--divider-color, rgba(127, 127, 127, 0.45)))",a=t.dot,l={backgroundColor:t.wallpaper>=100?"transparent":`color-mix(in srgb, var(--primary-background-color, #111) ${100-t.wallpaper}%, transparent)`,backgroundImage:"none"};if("none"===t.style)return l;const d=`${n}px ${n}px`;if("dots"===t.style)l.backgroundImage=`radial-gradient(circle, ${r} ${a}px, transparent ${a}px)`,l.backgroundSize=d,l.backgroundPosition=`${s-n/2}px ${o-n/2}px`;else{l.backgroundImage=`linear-gradient(to right, ${r} ${a}px, transparent ${a}px), linear-gradient(to bottom, ${r} ${a}px, transparent ${a}px)`,l.backgroundSize=`${d}, ${d}`;const t=`${s-a/2}px ${o-a/2}px`;l.backgroundPosition=`${t}, ${t}`}return l}(this._canvasLook,this._options.grid,this._scale,this._artboardOffsetX,this._guideOriginY)}_setCanvasLook(t){this._canvasLook=lt(Object.assign(Object.assign({},this._canvasLook),t)),function(t){var e;try{null===(e=window.localStorage)||void 0===e||e.setItem(Ct,JSON.stringify(t))}catch(t){}}(this._canvasLook)}async _setGridSize(t){var e;if((null===(e=this.lovelace)||void 0===e?void 0:e.saveConfig)&&t!==this._options.grid)try{await this.lovelace.saveConfig(function(t,e,i){const s=t;if(!Array.isArray(null==s?void 0:s.views)||!s.views[e])return t;const o=s.views.slice(),n=Object.assign({},o[e]),r=F(n.freespace)?Object.assign({},n.freespace):{};return r.grid=Math.max(0,Math.round(i)),n.freespace=r,o[e]=n,Object.assign(Object.assign({},t),{views:o})}(this.lovelace.config,this.index,t))}catch(t){Et("[FreeSpace] grid size save failed",t)}}_renderCanvasPanel(){var t;const e=this._canvasLook,i=[["dots",this._t("canvas_dots","Dots")],["lines",this._t("canvas_lines","Lines")],["none",this._t("canvas_none","None")]],o=!!(null===(t=this.lovelace)||void 0===t?void 0:t.saveConfig)&&this._editingAllowed(),n=this._options.grid,r=t=>Number(t.target.value);return s.qy`<div class="canvas-panel" role="dialog" aria-label=${this._t("tb_canvas","Canvas")}>
      <div class="cp-row">
        <div class="cp-label"><span>${this._t("canvas_guides","Guides")}</span></div>
        <div class="cp-seg" role="radiogroup">
          ${i.map(([t,i])=>s.qy`<button
              type="button"
              role="radio"
              aria-checked=${e.style===t?"true":"false"}
              class=${e.style===t?"active":""}
              @click=${()=>this._setCanvasLook({style:t})}
            >
              ${i}
            </button>`)}
        </div>
      </div>
      ${o?s.qy`<div class="cp-row">
            <div class="cp-label">
              <span>${this._t("canvas_grid_size","Grid size")}</span>
              <span>${n>0?`${n}px`:this._t("canvas_grid_off","Off")}</span>
            </div>
            <input
              type="range"
              min="0"
              max="64"
              step="4"
              .value=${String(n)}
              aria-label=${this._t("canvas_grid_size","Grid size")}
              @change=${t=>{this._setGridSize(r(t))}}
            />
            <div class="cp-help">
              ${this._t("canvas_grid_help","Cards snap to this grid when Snap to grid is on. Saved with the view.")}
            </div>
          </div>`:s.s6}
      ${"none"!==e.style?s.qy`<div class="cp-row">
            <div class="cp-label">
              <span>${"lines"===e.style?this._t("canvas_line_width","Line width"):this._t("canvas_dot_size","Dot size")}</span>
              <span>${e.dot}px</span>
            </div>
            <input
              type="range"
              min="1"
              max="4"
              step="1"
              .value=${String(e.dot)}
              aria-label=${"lines"===e.style?this._t("canvas_line_width","Line width"):this._t("canvas_dot_size","Dot size")}
              @input=${t=>this._setCanvasLook({dot:r(t)})}
            />
          </div>`:s.s6}
      <div class="cp-row">
        <div class="cp-label">
          <span>${this._t("canvas_wallpaper","Wallpaper")}</span>
          <span>${e.wallpaper}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          .value=${String(e.wallpaper)}
          aria-label=${this._t("canvas_wallpaper","Wallpaper")}
          @input=${t=>this._setCanvasLook({wallpaper:r(t)})}
        />
        <div class="cp-help">
          ${this._t("canvas_wallpaper_help","How much of the view's background shows while editing. Only on this browser.")}
        </div>
      </div>
    </div>`}_setHandMode(t){this._handMode=t,t&&this._multiMode&&this._setMultiMode(!1)}_endPan(){this._pan=null,this.removeAttribute("panning"),window.removeEventListener("pointermove",this._onPanMove),window.removeEventListener("pointerup",this._onPanEnd),window.removeEventListener("pointercancel",this._onPanEnd)}_setMultiMode(t){t&&this._handMode&&(this._handMode=!1),this._multiMode=t,this._engine.setForceAdditive(t),this.toggleAttribute("multi-select",t)}_toggleLayers(){this._layersOpen=!this._layersOpen,function(t,e){var i;try{null===(i=window.localStorage)||void 0===i||i.setItem(t,e?"on":"off")}catch(t){}}(Ot,this._layersOpen)}_copySources(){const t=this._editBreakpoint;return p.eC.filter(e=>e!==t&&("desktop"===e||this._isCustom(e)))}async _copyLayoutFrom(t){var e;this._copyFromOpen=!1;const i=this._editBreakpoint;if(!(null===(e=this.lovelace)||void 0===e?void 0:e.saveConfig)||t===i)return;const s=this._t(`bp_${t}`,p.HL[t].label),o=this._t(`bp_${i}`,p.HL[i].label);if(!this._isCustom(i)||await c.W.confirm(this._t("copy_from_title","Copy the {from} layout to {to}?").replace("{from}",s).replace("{to}",o),this._t("copy_from_body","Every card on {to} moves to where {from} has it, shrunk to fit if {from} is wider. Undo brings your {to} layout back.").replace(/\{from\}/g,s).replace(/\{to\}/g,o),{confirmText:this._t("copy_from_confirm","Copy layout")}))try{this._selection=[],this._optimistic.clear(),await this.lovelace.saveConfig(function(t,e,i,s){if(i===s||!(0,p.OY)(i)||!(0,p.OY)(s))return t;const o=Array.isArray(null==t?void 0:t.views)?[...t.views]:[],n=F(o[e])?Object.assign({},o[e]):{},r=Array.isArray(n.cards)?[...n.cards]:[],a=function(t,e,i){const s=F(t)?t:{},o=T(W(s),i),n=function(t,e){const i=F(t)?t:{},s=Array.isArray(i.cards)?i.cards:[];if("desktop"!==e&&!st(s,e))return J(i,e);const o=W(i),n=T(o,e);return X(s,o,void 0,e).map(t=>g(t,n))}(s,e),r=x(A(n),o);return n.map(t=>k(t,r,o))}(n,i,s);for(let t=0;t<r.length;t++){const e=F(r[t])?Object.assign({},r[t]):{},i=R(e.view_layout),o=a[t];o&&(i[s]=o,e.view_layout=U(i),r[t]=e)}return n.cards=r,o[e]=n,Object.assign(Object.assign({},t),{views:o})}(this.lovelace.config,this.index,t,i)),this._rebuildLayouts()}catch(t){Et("[FreeSpace] copy layout failed",t)}}_hosted(){var t;return!!(null===(t=this.lovelace)||void 0===t?void 0:t.ucStudio)}_announceToStudio(){var t;const e=this._viewConfig(),i=Array.isArray(e.cards)?e.cards:[],s={editing:this._editingAllowed(),breakpoint:this._activeBreakpoint(),custom:this._isCustom(this._activeBreakpoint()),selection:[...this._selection],count:this._selection.length,sel:this._studioSel(),pinsActive:this._preferFullWidth(),grouped:this._selection.some(t=>{var e;return!!(null===(e=this._layouts[t])||void 0===e?void 0:e.group)}),canPaste:(this._clipTick,!!At()),prefs:{smartGuides:this._smartGuides,snap:this._snapOn,style:this._canvasLook.style},tools:{hand:this._handMode,multi:this._multiMode,canvas:this._canvasOpen,shortcuts:this._shortcutsOpen,stacked:this._useStacked(),zoom:Math.round(100*this._scale),canZoom:!this._useStacked()&&!this._following,canZoomOut:this._scale>.101,canZoomIn:this._scale<3.999,grid:this._options.grid>0,copyFrom:this._discoverable&&(null===(t=this.lovelace)||void 0===t?void 0:t.saveConfig)?this._copySources():[]},layers:B(this._layouts).flatMap(t=>{var e;const s=this._layouts[t];if(!s)return[];const o=et(i[t],null===(e=this.hass)||void 0===e?void 0:e.states);return[{index:t,name:o.name,type:o.type,hidden:!!s.hidden,locked:!!s.locked,grouped:!!s.group,group:s.group||"",off:this._offCanvas(s)}]})},o=JSON.stringify(s);o!==this._studioState&&(this._studioState=o,this.dispatchEvent(new CustomEvent("uc-fs-state",{detail:s,bubbles:!0,composed:!0})))}_studioSel(){var t;const e=1===this._selection.length?this._selected:null,i=null===e?void 0:this._layouts[e];return null!==e&&i?{index:e,x:Math.round(i.x),y:Math.round(i.y),w:Math.round(i.w),h:Math.round(i.h),r:Math.round(i.r),auto_h:!!i.auto_h,keep_ratio:!!i.keep_ratio,locked:!!i.locked,hidden:!!i.hidden,pin:null!==(t=i.pin)&&void 0!==t?t:"left"}:null}_selectFromLayers(t,e){var i,s,o;const n=e.shiftKey||e.ctrlKey||e.metaKey||this._multiMode;this._selection=n?this._selection.includes(t)?this._selection.filter(e=>e!==t):[...this._selection,t]:nt(this._layouts,t);const r=[...null!==(s=null===(i=this.renderRoot)||void 0===i?void 0:i.querySelectorAll(u.WS))&&void 0!==s?s:[]].find(e=>e.cardIndex===t);null===(o=null==r?void 0:r.scrollIntoView)||void 0===o||o.call(r,{block:"nearest",inline:"nearest",behavior:"smooth"})}_offCanvas(t){return t.x+t.w<=0||t.x>=this._artboardWidth||t.y>=this._artboardHeight}_bringIntoView(t){const e=this._layouts[t];if(!e||!this._editingAllowed())return;const i=Math.min(Math.max(0,e.x),Math.max(0,this._artboardWidth-e.w));this._updateCardLayout(t,b(Object.assign(Object.assign({},e),{x:i})))}_onLayerGripDown(t,e,i){if(!this._editingAllowed()||0!==t.button)return;t.preventDefault(),t.stopPropagation();const s=t.currentTarget.closest(".layer");try{t.currentTarget.setPointerCapture(t.pointerId)}catch(t){}this._layerDrag={card:e,pointerId:t.pointerId,startY:t.clientY,rowH:(null==s?void 0:s.getBoundingClientRect().height)||40,from:i,over:i}}_onLayerGripMove(t){const e=this._layerDrag;if(!e||t.pointerId!==e.pointerId)return;const i=this._layouts.length,s=Math.min(i-1,Math.max(0,e.from+Math.round((t.clientY-e.startY)/e.rowH)));s!==e.over&&(this._layerDrag=Object.assign(Object.assign({},e),{over:s}))}_onLayerGripUp(t){const e=this._layerDrag;if(!e||t.pointerId!==e.pointerId)return;if(this._layerDrag=null,"pointercancel"===t.type||e.over===e.from)return;const i=B(this._layouts).filter(t=>t!==e.card);i.splice(e.over,0,e.card),this._persistAllLayouts(E(this._layouts,i))}_onLayerGripKey(t,e,i){if("ArrowUp"!==t.key&&"ArrowDown"!==t.key)return;if(t.preventDefault(),t.stopPropagation(),!this._editingAllowed())return;const s=B(this._layouts).filter(t=>t!==e),o=Math.min(s.length,Math.max(0,i+("ArrowUp"===t.key?-1:1)));o!==i&&(s.splice(o,0,e),this._persistAllLayouts(E(this._layouts,s)))}_editCard(t){this._selected=t,this.dispatchEvent(new CustomEvent("ll-edit-card",{detail:{path:[this.index,t]},bubbles:!0,composed:!0}))}_setEditBreakpoint(t){t!==this._editBreakpoint&&(this._selected=null,this._editBreakpoint=t,this._fillHeightPx=0,this._rebuildLayouts(),this._updateScale())}_updateScale(){var t;const e=null===(t=this.renderRoot)||void 0===t?void 0:t.querySelector(".viewport"),i=e?Math.round(e.offsetTop):0;if(i!==this._guideOriginY&&(this._guideOriginY=i),!e)return this._scale=1,this._artboardOffsetX=0,this._devicePreview=!1,this._showWidthBounds=!1,void this._engine.setScale(1);const s=e.clientWidth||this._canvasWidth();this._containerWidth=s;const o=(0,p.iW)(s);if(o!==this._liveBreakpoint&&(this._liveBreakpoint=o,this._editMode()||this._computeLayouts()),this._useStacked())return this._scale=1,this._baseScale=1,e.style.overflowX="",this._artboardWidth=s,this._artboardOffsetX=0,this._devicePreview=!1,this._showWidthBounds=!1,0!==this._pinWidth&&(this._pinWidth=0,this._layouts=this._rawLayouts),this._engine.setScale(1),this._artboardHeight=V(this._layouts,this._options.min_height),e.style.height="",void(e.style.minHeight="");const n=this._canvasWidth(),r=this._preferFullWidth(),a=this._editMode()&&p.HL[this._editBreakpoint].minWidth<p.HL[o].minWidth,l="screen"===this._options.fit&&!a;let d=0;if(l){const t=this._following?T(this._options,"desktop"):n,i=this._following?this._rawLayouts:f(this._rawLayouts,t),o=this._editMode()?i:A(i),r=Math.max(function(t,e=16){return t.length?Math.max(...t.map(t=>C(t).bottom))+e:0}(o),1),a=e.getBoundingClientRect().top-this.getBoundingClientRect().top;d=Math.max(200,this._availableViewportPx()-Math.max(0,Math.round(a))),this._scale=function(t,e,i,s){return t>0&&e>0&&i>0&&s>0?Math.min(i/t,s/e):1}(t,r,s,d),this._devicePreview=!1,this._showWidthBounds=!1,this._artboardWidth=t,this._artboardOffsetX=Math.max(0,Math.round((s-t*this._scale)/2)),this._following&&(this._frameLeft=this._artboardOffsetX,this._frameWidth=Math.round(t*this._scale),this._engine.setScale(this._scale),this._pinWidth=-2,this._layouts=this._rawLayouts)}else if(this._following){const t=a?n:s,e=a?Math.max(0,Math.round((s-t)/2)):0,i=x(A(this._rawLayouts),t);this._devicePreview=a,this._showWidthBounds=a,this._frameLeft=e,this._frameWidth=t,this._scale=i.scale,this._artboardOffsetX=e+i.tx,this._artboardWidth=Math.max(i.right,1),this._engine.setScale(this._scale),this._pinWidth=-2,this._layouts=this._rawLayouts}else a?(this._devicePreview=!0,this._showWidthBounds=!0,this._artboardWidth=n,this._scale=1,this._artboardOffsetX=Math.max(0,Math.round((s-n)/2))):!r&&n>0&&n<s?(this._devicePreview=!1,this._showWidthBounds=!0,this._artboardWidth=n,this._scale=1,this._artboardOffsetX=Math.max(0,Math.round((s-n)/2))):n>s&&s>0&&!r?(this._devicePreview=!1,this._showWidthBounds=!1,this._artboardWidth=n,this._scale=s/n,this._artboardOffsetX=0):(this._devicePreview=!1,this._showWidthBounds=!1,this._artboardWidth=Math.max(s,1),this._scale=1,this._artboardOffsetX=0);if(this._baseScale=this._scale,e.style.overflowX="",this._editMode()&&!this._following&&1!==this._zoom){this._scale=this._baseScale*this._zoom;const t=this._artboardWidth*this._scale;this._artboardOffsetX=Math.max(0,Math.round((s-t)/2)),t>s+1&&(e.style.overflowX="auto")}if(this._following||(this._frameLeft=this._artboardOffsetX,this._frameWidth=Math.round(this._artboardWidth*this._scale),this._engine.setScale(this._scale),this._pinWidth!==this._artboardWidth&&(this._pinWidth=this._artboardWidth,this._layouts=f(this._rawLayouts,this._artboardWidth))),l)return this._artboardHeight=Math.max(Math.ceil(d/this._baseScale),1),e.style.height=`${Math.round(this._artboardHeight*this._scale)}px`,void(e.style.minHeight="");const c=V(this._editMode()?this._layouts:this._layouts.filter(t=>!t.hidden),this._options.min_height),h=this._availableViewportPx(),u=this._scale>0&&h>0?Math.ceil(h/this._scale):0;this._artboardHeight=Math.max(c,u,1),e.style.height=this._artboardHeight*this._scale+"px",e.style.minHeight=""}_targets(t){return this._selection.includes(t)?[...this._selection]:nt(this._layouts,t)}_clipFor(t){const e=this._viewConfig().cards,i=Array.isArray(e)?e:[];return{cards:[...new Set(t)].sort((t,e)=>t-e).flatMap(t=>{const e=this._layouts[t];return i[t]&&e?[{config:JSON.parse(JSON.stringify(i[t])),layout:Object.assign({},e)}]:[]})}}_copy(t){const e=this._clipFor(t);e.cards.length&&(function(t){var e;Lt=t;try{null===(e=window.localStorage)||void 0===e||e.setItem(zt,JSON.stringify(t))}catch(t){}}(e),this._clipTick++,1===t.length&&this.dispatchEvent(new CustomEvent("ll-copy-card",{detail:{path:[this.index,t[0]]},bubbles:!0,composed:!0})))}async _cut(t){var e;if(t.length&&(null===(e=this.lovelace)||void 0===e?void 0:e.saveConfig)&&this._editingAllowed()){this._copy(t);try{this._selection=[],this._optimistic.clear(),await this.lovelace.saveConfig(ot(this.lovelace.config,this.index,t))}catch(t){Et("[FreeSpace] cut failed",t)}}}async _pasteClip(t){var e,i,s;if(!(null==t?void 0:t.cards.length)||!(null===(e=this.lovelace)||void 0===e?void 0:e.saveConfig)||!this._editingAllowed())return;const o=this._breakpointBase(this.lovelace.config,this._activeBreakpoint()),n=null!==(s=null===(i=null==o?void 0:o.views)||void 0===i?void 0:i[this.index])&&void 0!==s?s:{},r=Array.isArray(n.cards)?n.cards:[],a=function(t,e,i,s){var o,n;if(!t.cards.length)return[];const r=new Set(s.map(t=>`${Math.round(t.x)},${Math.round(t.y)}`));let a=0;for(let e=0;e<64&&(a=16*e,t.cards.some(t=>r.has(`${Math.round(t.layout.x+a)},${Math.round(t.layout.y+a)}`)));e++);const l=e.map(t=>R(F(t)?t.view_layout:void 0)),d={desktop:-1,laptop:-1,tablet:-1,phone:-1};for(const t of l)for(const e of p.eC){const i=null===(o=t[e])||void 0===o?void 0:o.z;void 0!==i&&i>d[e]&&(d[e]=i)}for(const t of s)t.z>d[i]&&(d[i]=t.z);const c=new Set;for(const t of l)for(const e of p.eC){const i=null===(n=t[e])||void 0===n?void 0:n.group;i&&c.add(i)}for(const t of s)t.group&&c.add(t.group);const h=new Map,u=t.cards.map((t,e)=>({i:e,z:t.layout.z})).sort((t,e)=>t.z-e.z||t.i-e.i).reduce((t,e,i)=>(t[e.i]=i,t),[]),_=(t,e,i)=>{var s;const{group:o}=t,n=j(t,["group"]),r=(t=>{if(!t)return;let e=h.get(t);if(!e){let i=1;for(;c.has(`g${i}`);)i++;e=`g${i}`,c.add(e),h.set(t,e)}return e})(t.group),l=Object.assign(Object.assign({},n),{x:t.x+a,y:t.y+a,z:d[e]+1+(null!==(s=u[i])&&void 0!==s?s:i)});return r&&(l.group=r),b(l)};return t.cards.map((t,e)=>{const s=R(t.config.view_layout);for(const t of p.eC){const o=s[t];t!==i&&o&&(s[t]=_(o,t,e))}return s[i]=_(t.layout,i,e),Object.assign(Object.assign({},t.config),{view_layout:U(s)})})}(t,r,this._activeBreakpoint(),this._layouts);if(!a.length)return;const l=r.length;try{this._optimistic.clear(),await this.lovelace.saveConfig(function(t,e,i){const s=Array.isArray(null==t?void 0:t.views)?[...t.views]:[],o=F(s[e])?Object.assign({},s[e]):{},n=Array.isArray(o.cards)?o.cards:[];return o.cards=[...n,...i],s[e]=o,Object.assign(Object.assign({},t),{views:s})}(o,this.index,a)),this._selection=a.map((t,e)=>l+e)}catch(t){Et("[FreeSpace] paste failed",t)}}async _paste(){await this._pasteClip(At())}async _duplicate(t){await this._pasteClip(this._clipFor(t))}async _updateCardLayout(t,e){this._commitLayout(t,e),await this._persistLayout(t,e)}_setPin(t,e){var i;const s=this._layouts[t];s&&(null!==(i=s.pin)&&void 0!==i?i:"left")!==e&&this._updateCardLayout(t,y(s,e,this._artboardWidth))}_align(t,e){const i=this._layouts[t];i&&!i.locked&&this._updateCardLayout(t,function(t,e,i){let{x:s,y:o}=t;return"left"===e?s=m:"right"===e?s=i-t.w-m:"center"===e?s=(i-t.w)/2:"top"===e&&(o=m),b(Object.assign(Object.assign({},t),{x:Math.round(s),y:Math.round(o)}))}(i,e,this._artboardWidth))}_setField(t,e,i){const s=this._layouts[t],o=Number(i);if(!s||s.locked||""===i.trim()||!Number.isFinite(o))return void this.requestUpdate();let n=Object.assign(Object.assign({},s),{[e]:o});if("h"===e&&n.auto_h&&(delete n.auto_h,this._measuredH.delete(t)),s.keep_ratio&&("w"===e||"h"===e)&&s.w>0&&s.h>0){const t=s.w/s.h;n="w"===e?Object.assign(Object.assign({},n),{h:Math.round(o/t)}):Object.assign(Object.assign({},n),{w:Math.round(o*t)})}this._updateCardLayout(t,b(n))}async _applyStarter(t){var e,i,s;if(!(null===(e=this.lovelace)||void 0===e?void 0:e.saveConfig))return;const o=this._viewConfig(),n=bt(t,null===(i=this.hass)||void 0===i?void 0:i.states),r=Object.assign(Object.assign({},o),{cards:n.cards});n.fit&&(r.freespace=Object.assign(Object.assign({},null!==(s=o.freespace)&&void 0!==s?s:{}),{fit:n.fit}));const a=[...this.lovelace.config.views];a[this.index]=r,this._optimistic.clear(),await this.lovelace.saveConfig(Object.assign(Object.assign({},this.lovelace.config),{views:a}))}_addCard(){this.dispatchEvent(new CustomEvent("ll-create-card",{bubbles:!0,composed:!0}))}async _importSections(){var t;if(!(null===(t=this.lovelace)||void 0===t?void 0:t.saveConfig))return;const e=function(t,e,i){const s=null!=e?e:W(t),o=Array.isArray(null==t?void 0:t.cards)?[...t.cards]:[],n=Array.isArray(null==t?void 0:t.sections)?t.sections:[];for(const t of n){if(!F(t))continue;const e=Array.isArray(t.cards)?t.cards:[];for(const t of e)o.push(t)}let r;if(null==i?void 0:i.some(Boolean)){const t=function(t){const e=t.map(t=>t?Object.assign({},t):null),i=e.map((t,e)=>({b:t,i:e})).filter(t=>!!t.b).sort((t,e)=>t.b.y-e.b.y);for(const{b:t}of i){const e=60-t.h;if(e<=0)continue;const s=t.y+t.h;for(const{b:o}of i)o===t||o.y<s-1||o.x<t.x+t.w-1&&o.x+o.w>t.x+1&&(o.y+=e);t.h=60}return e}(i),e=Math.max(0,...t.map(t=>t?t.y+t.h:0));let s=0;r=o.map((i,o)=>{const n=t[o];if(n&&n.w>0&&n.h>0)return b({x:Math.round(n.x),y:Math.round(n.y),w:Math.round(n.w),h:Math.round(n.h),r:0,z:o+1});const r={x:16+s%3*336,y:e+24+176*Math.floor(s/3),w:320,h:160,r:0,z:o+1};return s+=1,r})}const a=X(o,s,r,"desktop"),l=o.map((t,e)=>{const i=F(t)?Object.assign({},t):{};return i.view_layout=U({desktop:a[e]}),i}),d=Object.assign(Object.assign({},t),{cards:l});return delete d.sections,d}(this._viewConfig(),this._options);e.type="custom:ultra-freespace-view",e.freespace=Object.assign({},this._options);const i=[...this.lovelace.config.views];i[this.index]=e;try{await this.lovelace.saveConfig(Object.assign(Object.assign({},this.lovelace.config),{views:i})),this._optimistic.clear(),this.setConfig(e)}catch(t){Et("[FreeSpace] import sections failed",t)}}_icon(t){return s.qy`<svg viewBox="0 0 24 24"><path d=${t}></path></svg>`}_tbButton(t){var e;return s.qy`
      <button
        type="button"
        class="tb-btn ${t.active?"active":""} ${t.danger?"danger":""}"
        title=${null!==(e=t.title)&&void 0!==e?e:t.label}
        aria-label=${t.label}
        aria-pressed=${void 0===t.active?s.s6:t.active?"true":"false"}
        ?disabled=${!!t.disabled}
        @click=${t.onClick}
      >
        ${this._icon(t.icon)}
        ${t.showLabel?s.qy`<span class="tb-label">${t.label}</span>`:s.s6}
      </button>
    `}_tbField(t,e,i,o,n=!1){return s.qy`
      <label class="tb-field" title=${this._t(`tb_field_${e}`,i)}>
        ${i}
        <input
          type="number"
          inputmode="decimal"
          ?disabled=${n}
          .value=${String(Math.round(o))}
          @change=${i=>this._setField(t,e,i.target.value)}
          @keydown=${t=>{"Enter"===t.key&&t.target.blur()}}
        />
      </label>
    `}_renderSelectionTools(t,e){var i;const o=null!==(i=e.pin)&&void 0!==i?i:"left",n=this._preferFullWidth(),a=n?"":` ${this._t("tb_pin_inactive","(takes effect when Full width is on in Hub → Home)")}`,l=this._pinMeta(),d=e=>{this._onFsZOrder(new CustomEvent("fs-z-order",{detail:{cardIndex:t,action:e}}))},c=!!e.locked;return s.qy`
      <span class="tb-sep"></span>
      <div class="tb-group">
        ${this._tbField(t,"x","X",e.x,c)} ${this._tbField(t,"y","Y",e.y,c)}
        ${this._tbField(t,"w","W",e.w,c)}
        ${this._tbField(t,"h","H",e.h,c||!!e.auto_h)}
        ${this._tbButton({icon:r.JgA,label:this._t("tb_auto_height","Auto height"),title:this._t("tb_auto_height_hint","Auto height: the card is as tall as its content"),active:!!e.auto_h,disabled:c,onClick:()=>this._toggleFlag([t],"auto_h")})}
        ${this._tbButton({icon:r.Ms,label:this._t("tb_keep_ratio","Keep ratio"),title:this._t("tb_keep_ratio_hint","Keep the width and height in proportion when resizing (hold Shift to switch it for one drag)"),active:!!e.keep_ratio,disabled:c,onClick:()=>this._toggleFlag([t],"keep_ratio")})}
        ${this._tbField(t,"r","°",e.r,c)}
      </div>
      <span class="tb-sep"></span>
      <div class="tb-group">${this._cardStateButtons([t])}</div>
      <span class="tb-sep"></span>
      <div
        class="tb-group ${n?"":"muted"}"
        role="radiogroup"
        aria-label=${this._t("tb_pin","Horizontal pin")}
      >
        ${u.Ce.map(e=>this._tbButton({icon:l[e].icon,label:l[e].label,title:`${l[e].label}${a}`,active:o===e,onClick:()=>this._setPin(t,e)}))}
      </div>
      <span class="tb-sep"></span>
      <div class="tb-group ${c?"muted":""}" aria-label=${this._t("tb_align","Align")}>
        ${[["left",r.XTc,this._t("tb_align_left","Align left")],["center",r.DV9,this._t("tb_align_center","Align center")],["right",r.U6c,this._t("tb_align_right","Align right")],["top",r.diJ,this._t("tb_align_top","Align top")]].map(([e,i,s])=>this._tbButton({icon:i,label:s,disabled:c,onClick:()=>this._align(t,e)}))}
      </div>
      <span class="tb-sep"></span>
      <div class="tb-group" aria-label=${this._t("tb_layer","Layer")}>
        ${this._tbButton({icon:r.lml,label:this._t("tb_front","Bring to front"),onClick:()=>d("front")})}
        ${this._tbButton({icon:r.QP,label:this._t("tb_forward","Bring forward"),onClick:()=>d("forward")})}
        ${this._tbButton({icon:r.cUU,label:this._t("tb_backward","Send backward"),onClick:()=>d("backward")})}
        ${this._tbButton({icon:r.DDH,label:this._t("tb_back","Send to back"),onClick:()=>d("back")})}
      </div>
      <span class="tb-sep"></span>
      <div class="tb-group">
        ${this._resetDesktopButton()}
        ${this._tbButton({icon:r.Q43,label:this._t("tb_edit","Edit card"),onClick:()=>this._editCard(t)})}
        ${this._tbButton({icon:r.rt5,label:this._t("tb_duplicate","Duplicate"),title:this._t("tb_duplicate_hint","Duplicate (Ctrl+D)"),onClick:()=>{this._duplicate(this._targets(t))}})}
        ${this._tbButton({icon:r.$BT,label:this._t("tb_copy","Copy"),title:this._t("tb_copy_hint","Copy (Ctrl+C). Paste with Ctrl+V, also in another FreeSpace view."),onClick:()=>this._copy(this._targets(t))})}
        ${this._tbButton({icon:r.y_G,label:this._t("tb_delete","Delete"),danger:!0,onClick:()=>this._onFsDelete(new CustomEvent("fs-delete-card",{detail:{cardIndex:t}}))})}
      </div>
    `}_cardStateButtons(t){const e=t.map(t=>this._layouts[t]).filter(Boolean),i=e.length>0&&e.every(t=>t.locked),o=e.length>0&&e.every(t=>t.hidden),n=p.HL[this._activeBreakpoint()].label,a=e.some(t=>t.group),l=e.length>1&&a&&1===new Set(e.map(t=>t.group)).size;return s.qy`
      ${this._tbButton({icon:i?r.kHm:r.D1t,label:i?this._t("tb_unlock","Unlock"):this._t("tb_lock","Lock"),title:i?this._t("tb_unlock_hint","Unlock so it can be moved and resized again"):this._t("tb_lock_hint","Lock so it cannot be moved or resized by accident"),active:i,onClick:()=>this._toggleFlag(t,"locked")})}
      ${this._tbButton({icon:o?r.tQ_:r._r5,label:o?this._t("tb_show_here","Show on {bp}").replace("{bp}",n):this._t("tb_hide_here","Hide on {bp}").replace("{bp}",n),title:o?this._t("tb_show_here","Show on {bp}").replace("{bp}",n):this._t("tb_hide_here_hint","Hide on {bp}. Hidden cards stay visible, faded, while editing.").replace("{bp}",n),active:o,onClick:()=>this._toggleFlag(t,"hidden")})}
      ${t.length>1&&!l?this._tbButton({icon:r.kOJ,label:this._t("tb_group","Group"),title:this._t("tb_group_hint","Group: select and move these cards together"),onClick:()=>this._setGroupFor(t,!0)}):s.s6}
      ${a?this._tbButton({icon:r.V7q,label:this._t("tb_ungroup","Ungroup"),onClick:()=>this._setGroupFor(t,!1)}):s.s6}
    `}_pinMeta(){return{left:{icon:r.GuD,label:this._t("tb_pin_left","Pin left")},center:{icon:r.kVQ,label:this._t("tb_pin_center","Pin center")},right:{icon:r.BIl,label:this._t("tb_pin_right","Pin right")},stretch:{icon:r.M1z,label:this._t("tb_pin_stretch","Stretch with the screen")}}}_renderMultiTools(){const t=this._selection,e=t.map(t=>this._layouts[t]).filter(Boolean),i=new Set(e.map(t=>{var e;return null!==(e=t.pin)&&void 0!==e?e:"left"})),o=1===i.size?[...i][0]:null,n=this._preferFullWidth(),a=n?"":` ${this._t("tb_pin_inactive","(takes effect when Full width is on in Hub → Home)")}`,l=this._pinMeta(),d=[["left",r.XTc,this._t("tb_align_left","Align left")],["center",r.DV9,this._t("tb_align_center","Align center")],["right",r.U6c,this._t("tb_align_right","Align right")],["top",r.diJ,this._t("tb_align_top","Align top")],["middle",r.LAA,this._t("tb_align_middle","Align middle")],["bottom",r.D3_,this._t("tb_align_bottom","Align bottom")]],c=t.length>=3,h="canvas"===this._alignTarget,p=h?d.filter(([t])=>"middle"!==t&&"bottom"!==t):d;return s.qy`
      <span class="tb-sep"></span>
      <span class="tb-count">
        ${this._t("tb_selected","{count} selected").replace("{count}",String(t.length))}
      </span>
      <span class="tb-sep"></span>
      <div class="tb-segment" role="radiogroup" aria-label=${this._t("tb_align_to","Align to")}>
        ${this._tbButton({icon:r.Lny,label:this._t("tb_align_selection","Selection"),title:this._t("tb_align_selection_hint","Line the cards up with each other"),active:!h,onClick:()=>this._alignTarget="selection"})}
        ${this._tbButton({icon:r.k$o,label:this._t("tb_align_canvas","Canvas"),title:this._t("tb_align_canvas_hint","Move the cards together against the canvas, keeping their spacing"),active:h,onClick:()=>this._alignTarget="canvas"})}
      </div>
      <div class="tb-group" aria-label=${this._t("tb_align","Align")}>
        ${p.map(([t,e,i])=>this._tbButton({icon:e,label:i,onClick:()=>this._alignSelection(t)}))}
      </div>
      <span class="tb-sep"></span>
      <div class="tb-group ${c?"":"muted"}" aria-label=${this._t("tb_distribute","Distribute")}>
        ${this._tbButton({icon:r.lQ0,label:this._t("tb_distribute_h","Distribute horizontally"),title:c?this._t("tb_distribute_h","Distribute horizontally"):this._t("tb_distribute_need","Select 3 or more cards to distribute"),onClick:()=>c&&this._distributeSelection("horizontal")})}
        ${this._tbButton({icon:r.RXF,label:this._t("tb_distribute_v","Distribute vertically"),title:c?this._t("tb_distribute_v","Distribute vertically"):this._t("tb_distribute_need","Select 3 or more cards to distribute"),onClick:()=>c&&this._distributeSelection("vertical")})}
      </div>
      <span class="tb-sep"></span>
      <div
        class="tb-group ${n?"":"muted"}"
        role="radiogroup"
        aria-label=${this._t("tb_pin","Horizontal pin")}
      >
        ${u.Ce.map(t=>this._tbButton({icon:l[t].icon,label:l[t].label,title:`${l[t].label}${a}`,active:o===t,onClick:()=>this._pinSelection(t)}))}
      </div>
      <span class="tb-sep"></span>
      <div class="tb-group">${this._cardStateButtons(t)}</div>
      <span class="tb-sep"></span>
      <div class="tb-group">
        ${this._resetDesktopButton()}
        ${this._tbButton({icon:r.rt5,label:this._t("tb_duplicate","Duplicate"),title:this._t("tb_duplicate_hint","Duplicate (Ctrl+D)"),onClick:()=>{this._duplicate([...this._selection])}})}
        ${this._tbButton({icon:r.$BT,label:this._t("tb_copy","Copy"),title:this._t("tb_copy_hint","Copy (Ctrl+C). Paste with Ctrl+V, also in another FreeSpace view."),onClick:()=>this._copy([...this._selection])})}
        ${this._tbButton({icon:r.y_G,label:this._t("tb_delete","Delete"),danger:!0,onClick:()=>{this._deleteSelection()}})}
      </div>
    `}_historyButtons(){return this._historyTick,this._hosted()?this._viewTools():s.qy`
      <div class="tb-group" aria-label=${this._t("tb_history","History")}>
        ${this._tbButton({icon:r.P$h,label:this._t("tb_undo","Undo"),title:this._t("tb_undo_hint","Undo (Ctrl+Z)"),disabled:!this._history.canUndo,onClick:()=>{this._undoRedo("undo")}})}
        ${this._tbButton({icon:r.xJN,label:this._t("tb_redo","Redo"),title:this._t("tb_redo_hint","Redo (Ctrl+Shift+Z)"),disabled:!this._history.canRedo,onClick:()=>{this._undoRedo("redo")}})}
      </div>
      <span class="tb-sep"></span>
      ${this._viewTools()}
    `}_viewTools(){const t=!this._useStacked()&&!this._following;return s.qy`
      <div class="tb-group" aria-label=${this._t("tb_view_tools","View")}>
        ${this._useStacked()?s.s6:this._tbButton({icon:r.rv1,label:this._t("tb_hand","Hand"),title:this._t("tb_hand_hint","Hand (H): drag to move around the canvas without moving cards. Or hold Space while dragging."),active:this._handMode,onClick:()=>this._setHandMode(!this._handMode)})}
        ${this._editingAllowed()?this._tbButton({icon:r.Sy3,label:this._t("tb_multi_select","Select several"),title:this._t("tb_multi_select_hint","Select several: tap cards to add or remove them, or drag on empty space to draw a box. Handy on touch screens."),active:this._multiMode,onClick:()=>this._setMultiMode(!this._multiMode)}):s.s6}
        ${this._tbButton({icon:r.nEy,label:this._t("tb_canvas","Canvas"),title:this._t("tb_canvas_hint","Canvas: guides, grid size and wallpaper while editing"),active:this._canvasOpen,onClick:()=>this._canvasOpen=!this._canvasOpen})}
        ${this._hosted()?s.s6:this._tbButton({icon:r.tGI,label:this._t("tb_layers","Layers"),title:this._t("tb_layers_hint","Layers: every card in stacking order"),active:this._layersOpen,onClick:()=>this._toggleLayers()})}
        ${t?s.qy`
              ${this._tbButton({icon:r.C6M,label:this._t("tb_zoom_out","Zoom out"),title:this._t("tb_zoom_out_hint","Zoom out (Ctrl+-)"),disabled:this._scale<=.101,onClick:()=>this._zoomBy(.8)})}
              <button
                type="button"
                class="tb-btn tb-zoom ${1!==this._zoom?"active":""}"
                title=${this._t("tb_zoom_fit_hint","Fit to the window (Ctrl+0). Ctrl+1 shows true size.")}
                aria-label=${this._t("tb_zoom_fit","Fit to window")}
                @click=${()=>this._zoom=1}
              >
                ${Math.round(100*this._scale)}%
              </button>
              ${this._tbButton({icon:r.WiI,label:this._t("tb_zoom_in","Zoom in"),title:this._t("tb_zoom_in_hint","Zoom in (Ctrl++). Ctrl + scroll or pinch also zooms."),disabled:this._scale>=3.999,onClick:()=>this._zoomBy(Bt)})}
            `:s.s6}
        ${this._tbButton({icon:r.ATo,label:this._t("tb_shortcuts","Keyboard shortcuts"),title:this._t("tb_shortcuts_hint","Keyboard shortcuts (?)"),active:this._shortcutsOpen,onClick:()=>this._shortcutsOpen=!this._shortcutsOpen})}
      </div>
      <span class="tb-sep"></span>
    `}_copyFromTools(){var t;const e=this._copySources();if(!e.length||!this._discoverable||!(null===(t=this.lovelace)||void 0===t?void 0:t.saveConfig))return s.s6;const i=this._t(`bp_${this._editBreakpoint}`,p.HL[this._editBreakpoint].label);return s.qy`
      <span class="tb-sep"></span>
      <div class="tb-group" aria-label=${this._t("copy_from","Copy layout from")}>
        ${this._tbButton({icon:r.$BT,label:this._t("copy_from","Copy layout from"),title:this._t("copy_from_hint","Give {bp} the same layout as another screen size").replace("{bp}",i),active:this._copyFromOpen,showLabel:!this._copyFromOpen,onClick:()=>this._copyFromOpen=!this._copyFromOpen})}
        ${this._copyFromOpen?e.map(t=>this._tbButton({icon:Pt[t],label:this._t(`bp_${t}`,p.HL[t].label),title:this._t("copy_from_choice","Copy the {from} layout to {to}").replace("{from}",this._t(`bp_${t}`,p.HL[t].label)).replace("{to}",i),showLabel:!0,onClick:()=>{this._copyLayoutFrom(t)}})):s.s6}
      </div>
    `}_renderToolbar(){if(!this._editMode()||!this._discoverable)return s.s6;const t=this._editBreakpoint,e=this._editingAllowed(),i=e?this._selected:null,o=null!==i?this._layouts[i]:void 0,n=e&&this._selection.length>1,a=this._isCustom(t);return this._hosted()?s.qy`<div class="tb-wrap hosted">
        ${this._canvasOpen?this._renderCanvasPanel():s.s6}
      </div>`:s.qy`
      <div class="tb-wrap">
      <div class="toolbar" role="toolbar" aria-label=${this._t("toolbar","FreeSpace tools")}>
        ${this._historyButtons()}
        <div
          class="tb-group"
          role="radiogroup"
          aria-label=${this._t("breakpoints","Breakpoints")}
          ?hidden=${this._hosted()}
        >
          ${p.eC.map(e=>{const i=p.HL[e];return this._tbButton({icon:Pt[e],label:this._t(`bp_${e}`,i.label),title:`${i.label} (≥ ${i.minWidth}px)`,active:e===t,showLabel:!0,onClick:()=>this._setEditBreakpoint(e)})})}
        </div>
        ${"desktop"!==t?s.qy`
              <span class="tb-sep"></span>
              <div
                class="tb-segment"
                role="radiogroup"
                aria-label=${this._t("bp_layout","{bp} layout").replace("{bp}",p.HL[t].label)}
              >
                ${this._tbButton({icon:r.F5c,label:this._t("use_desktop","Use Desktop"),title:this._t("use_desktop_hint","Show the Desktop layout, shrunk and centered to fit this screen size."),active:!a,showLabel:!0,onClick:()=>{this._setBreakpointMode("desktop")}})}
                ${this._tbButton({icon:r.Q43,label:this._t("custom_layout","Custom"),title:this._t("custom_layout_hint","Arrange this screen size on its own"),active:a,showLabel:!0,onClick:()=>{this._setBreakpointMode("custom")}})}
              </div>
            `:s.s6}
        ${this._copyFromTools()}
        ${n&&!this._hosted()?this._renderMultiTools():null!==i&&o&&!this._hosted()?this._renderSelectionTools(i,o):s.qy`
              <span class="tb-sep"></span>
              <div class="tb-group">
                ${this._options.grid>0?this._tbButton({icon:r.t4N,label:this._t("tb_snap","Snap to grid"),active:this._snapOn,showLabel:!0,onClick:()=>{this._snapOn=!this._snapOn,$t(this._snapOn)}}):s.s6}
                ${this._editingAllowed()&&!this._hosted()?this._tbButton({icon:r.biz,label:this._t("add_card","Add card"),showLabel:!0,onClick:()=>this._addCard()}):s.s6}
                ${this._editingAllowed()&&!this._hosted()&&(this._clipTick,At())?this._tbButton({icon:r.FRl,label:this._t("tb_paste","Paste"),title:this._t("tb_paste_hint","Paste the copied cards (Ctrl+V)"),showLabel:!0,onClick:()=>{this._paste()}}):s.s6}
              </div>
              ${e&&!this._hosted()?s.qy`<span class="tb-meta">
                    ${this._multiMode?this._t("tb_multi_mode_hint","Tap cards to add them, or drag on empty space"):this._t("tb_multi_hint","Shift-click or drag on empty space to select several")}
                  </span>`:s.s6}
            `}
      </div>
      ${this._layersOpen&&!this._hosted()?this._renderLayers():s.s6}
      ${this._canvasOpen?this._renderCanvasPanel():s.s6}
      </div>
    `}_renderLayers(){const t=this._editingAllowed(),e=this._viewConfig(),i=Array.isArray(e.cards)?e.cards:[];let o=B(this._layouts);const n=this._layerDrag;n&&(o=o.filter(t=>t!==n.card),o.splice(n.over,0,n.card));const a=p.HL[this._activeBreakpoint()].label;return s.qy`
      <div class="layers" role="region" aria-label=${this._t("tb_layers","Layers")}>
        <div class="layers-head">
          <span>${this._t("tb_layers","Layers")}</span>
          <button
            type="button"
            class="layer-btn"
            aria-label=${this._t("close","Close")}
            title=${this._t("close","Close")}
            @click=${()=>this._toggleLayers()}
          >
            ${this._icon(r.hyP)}
          </button>
        </div>
        ${o.length?s.qy`<ol>
              ${o.map((e,o)=>{var l;const d=this._layouts[e];if(!d)return s.s6;const c=et(i[e],null===(l=this.hass)||void 0===l?void 0:l.states),h=this._offCanvas(d),u=[d.hidden?this._t("badge_hidden","Hidden"):"",h?this._t("layer_off_canvas","Off canvas"):"",d.group?this._t("layer_grouped","Grouped"):""].filter(Boolean);return s.qy`<li
                  class="layer ${this._selection.includes(e)?"selected":""} ${(null==n?void 0:n.card)===e?"dragging":""} ${d.hidden?"faded":""}"
                  @click=${t=>this._selectFromLayers(e,t)}
                  @dblclick=${()=>t&&this._editCard(e)}
                >
                  ${t?s.qy`<span
                        class="layer-grip"
                        role="button"
                        tabindex="0"
                        aria-label=${this._t("layer_move","Drag to change the layer order (or use the arrow keys)")}
                        title=${this._t("layer_move","Drag to change the layer order (or use the arrow keys)")}
                        @pointerdown=${t=>this._onLayerGripDown(t,e,o)}
                        @pointermove=${t=>this._onLayerGripMove(t)}
                        @pointerup=${t=>this._onLayerGripUp(t)}
                        @pointercancel=${t=>this._onLayerGripUp(t)}
                        @keydown=${t=>this._onLayerGripKey(t,e,o)}
                        @click=${t=>t.stopPropagation()}
                        >${this._icon(r.zmZ)}</span
                      >`:s.s6}
                  <span class="layer-text">
                    <span class="layer-name">${c.name}</span>
                    <span class="layer-type"
                      >${c.type}${u.length?s.qy`${c.type?" · ":""}<span class="layer-tag">${u.join(" · ")}</span>`:s.s6}</span
                    >
                  </span>
                  ${h&&t?s.qy`<button
                        type="button"
                        class="layer-btn"
                        title=${this._t("layer_bring_back","Move onto the canvas")}
                        aria-label=${this._t("layer_bring_back","Move onto the canvas")}
                        @click=${t=>{t.stopPropagation(),this._bringIntoView(e)}}
                      >
                        ${this._icon(r.n7l)}
                      </button>`:s.s6}
                  <button
                    type="button"
                    class="layer-btn ${d.hidden?"on":""}"
                    ?disabled=${!t}
                    aria-pressed=${d.hidden?"true":"false"}
                    title=${d.hidden?this._t("tb_show_here","Show on {bp}").replace("{bp}",a):this._t("tb_hide_here","Hide on {bp}").replace("{bp}",a)}
                    aria-label=${d.hidden?this._t("tb_show_here","Show on {bp}").replace("{bp}",a):this._t("tb_hide_here","Hide on {bp}").replace("{bp}",a)}
                    @click=${t=>{t.stopPropagation(),this._toggleFlag([e],"hidden")}}
                  >
                    ${this._icon(d.hidden?r.tQ_:r._r5)}
                  </button>
                  <button
                    type="button"
                    class="layer-btn ${d.locked?"on":""}"
                    ?disabled=${!t}
                    aria-pressed=${d.locked?"true":"false"}
                    title=${d.locked?this._t("tb_unlock","Unlock"):this._t("tb_lock","Lock")}
                    aria-label=${d.locked?this._t("tb_unlock","Unlock"):this._t("tb_lock","Lock")}
                    @click=${t=>{t.stopPropagation(),this._toggleFlag([e],"locked")}}
                  >
                    ${this._icon(d.locked?r.kHm:r.D1t)}
                  </button>
                </li>`})}
            </ol>`:s.qy`<p class="hint">${this._t("empty","Add a card to start building.")}</p>`}
      </div>
    `}_renderShortcuts(){if(!this._shortcutsOpen||!this._editMode())return s.s6;const t="undefined"!=typeof navigator&&/Mac|iPhone|iPad/.test(navigator.platform||"")?"⌘":"Ctrl",e=(...t)=>t.map((t,e)=>s.qy`${e?" + ":""}<kbd>${t}</kbd>`),i=[[e(t,"Z"),this._t("sc_undo","Undo")],[s.qy`${e(t,"Shift","Z")} / ${e(t,"Y")}`,this._t("sc_redo","Redo")],[e(t,"C"),this._t("sc_copy","Copy the selected cards")],[e(t,"X"),this._t("sc_cut","Cut the selected cards")],[e(t,"V"),this._t("sc_paste","Paste (also works in another FreeSpace view)")],[e(t,"D"),this._t("sc_duplicate","Duplicate the selected cards")],[e(t,"A"),this._t("sc_select_all","Select every card")],[e("Shift"),this._t("sc_shift_click","Hold while clicking to add or remove a card")],[e("Delete"),this._t("sc_delete","Delete the selected cards")],[s.qy`${e("←")} ${e("↑")} ${e("→")} ${e("↓")}`,this._t("sc_nudge","Nudge 1px (hold Shift for 10px)")],[s.qy`${e("[")} / ${e("]")}`,this._t("sc_layer","Send backward / bring forward")],[e("Enter"),this._t("sc_edit","Edit the selected card")],[e("Esc"),this._t("sc_escape","Deselect")],[s.qy`${e(t,"+")} / ${e(t,"-")}`,this._t("sc_zoom","Zoom in / out (or Ctrl + scroll)")],[e(t,"0"),this._t("sc_zoom_fit","Fit to the window")],[e(t,"1"),this._t("sc_zoom_100","True size (100%)")],[e("H"),this._t("sc_hand","Hand tool on / off: drag to move around the canvas")],[s.qy`${e("Space")} + ${this._t("sc_drag","drag")}`,this._t("sc_space_pan","Move around the canvas while held")],[e("?"),this._t("sc_help","Show this list")]];return s.qy`<div
      class="shortcuts-backdrop"
      @click=${t=>{t.target===t.currentTarget&&(this._shortcutsOpen=!1)}}
    >
      <div class="shortcuts" role="dialog" aria-modal="true" aria-label=${this._t("tb_shortcuts","Keyboard shortcuts")}>
        <div class="shortcuts-head">
          <span>${this._t("tb_shortcuts","Keyboard shortcuts")}</span>
          <button
            type="button"
            class="layer-btn"
            aria-label=${this._t("close","Close")}
            @click=${()=>this._shortcutsOpen=!1}
          >
            ${this._icon(r.hyP)}
          </button>
        </div>
        <dl>
          ${i.map(([t,e])=>s.qy`<dt>${t}</dt><dd>${e}</dd>`)}
        </dl>
      </div>
    </div>`}_renderPinLines(){if(!this._editMode()||null===this._selected||this._selection.length>1)return s.s6;const t=this._layouts[this._selected];if(!(null==t?void 0:t.pin)||"left"===t.pin)return s.s6;const e=this._artboardWidth,i=t.y+t.h/2,o=s.qy`<div class="pin-line" style="left:0;width:${Math.max(0,t.x)}px;top:${i}px"></div>`,n=s.qy`<div
      class="pin-line"
      style="left:${t.x+t.w}px;width:${Math.max(0,e-t.x-t.w)}px;top:${i}px"
    ></div>`;return"right"===t.pin?n:"stretch"===t.pin?s.qy`${o}${n}`:s.qy`<div
      class="pin-line vertical"
      style="left:${e/2}px;top:${t.y-12}px;height:${t.h+24}px"
    ></div>`}_backgroundUrl(t){var e,i;if(!t||!(i=t)||!i.startsWith("media-source://"))return t;const s=this._mediaUrls.get(t);if(s)return s;!this._mediaPending.has(t)&&(null===(e=this.hass)||void 0===e?void 0:e.callWS)&&(this._mediaPending.add(t),this.hass.callWS({type:"media_source/resolve_media",media_content_id:t}).then(e=>{var i;if(null==e?void 0:e.url){const s=(null===(i=this.hass)||void 0===i?void 0:i.hassUrl)?this.hass.hassUrl(e.url):e.url;this._mediaUrls.set(t,s),this.requestUpdate()}}).catch(e=>Et("[FreeSpace] background image not found",t,e)).finally(()=>this._mediaPending.delete(t)))}_renderBackground(){const t=this._options.background;if(!t)return s.s6;const e=this._following?"desktop":this._activeBreakpoint(),i=this._backgroundUrl(function(t,e){var i,s;if(t)return null!==(s="desktop"!==e?null===(i=t.images)||void 0===i?void 0:i[e]:void 0)&&void 0!==s?s:t.image}(t,e)),o=function(t){if(t&&"none"!==t)return D.has(t)?`var(--${t}-color)`:t}(t.color),r=`${this._following?T(this._options,"desktop"):this._artboardWidth}px`,a=jt[t.size],l=null==i?void 0:i.replace(/["\\\n\r]/g,t=>encodeURIComponent(t));return s.qy`
      ${o?s.qy`<div class="canvas-bg" style=${(0,n.W)({width:r,background:o})}></div>`:s.s6}
      ${l?s.qy`<div
            class="canvas-bg-img"
            style=${(0,n.W)({width:r,backgroundImage:`url("${l}")`,backgroundSize:a.size,backgroundRepeat:a.repeat,backgroundPosition:t.position,opacity:String(t.opacity/100)})}
          ></div>`:s.s6}
    `}_renderGaps(){if(!this._gaps.length)return s.s6;const t=`${Math.round(11/(this._scale||1))}px`;return this._gaps.map(e=>{const i=(e.from+e.to)/2,o=this._equalGaps[e.axis],n=void 0!==o&&Math.abs(e.to-e.from-o)<1?"equal":"",r=s.qy`<div
        class="gap-label ${n}"
        style="left:${"x"===e.axis?i:e.at}px;top:${"x"===e.axis?e.at:i}px;font-size:${t}"
      >
        ${Math.round(e.to-e.from)}
      </div>`;return"x"===e.axis?s.qy`<div class="gap-line x ${n}" style="left:${e.from}px;top:${e.at}px;width:${e.to-e.from}px"></div>
            ${r}`:s.qy`<div class="gap-line y ${n}" style="left:${e.at}px;top:${e.from}px;height:${e.to-e.from}px"></div>
            ${r}`})}_renderEmpty(){var t;const e=this._editingAllowed()&&!!(null===(t=this.lovelace)||void 0===t?void 0:t.saveConfig),i={wall:{title:this._t("starter_wall","Wall tablet"),desc:this._t("starter_wall_desc","Fills the screen, no scrolling")},phone:{title:this._t("starter_phone","Phone home"),desc:this._t("starter_phone_desc","With its own Phone layout")},desktop:{title:this._t("starter_desktop","Desktop overview"),desc:this._t("starter_desktop_desc","Camera, lights and climate")}};return s.qy`<div class="empty">
      ${e?s.qy`
            ${this._t("empty_starters","Add a card to start building, or begin with a starter layout:")}
            <div class="starters">
              ${ut.map(t=>s.qy`<button type="button" class="starter" @click=${()=>{this._applyStarter(t)}}>
                  ${this._icon(Ft[t])}
                  <strong>${i[t].title}</strong>
                  <span>${i[t].desc}</span>
                </button>`)}
            </div>
          `:this._t("empty","Add a card to start building.")}
    </div>`}render(){var t,e,i,o,a,l;const d=this._editMode(),c=this._useStacked(),h=this._editingAllowed(),u=function(t){if(!F(t)||!Array.isArray(t.sections))return 0;let e=0;for(const i of t.sections)F(i)&&Array.isArray(i.cards)&&(e+=i.cards.length);return e}(this._viewConfig()),_=c?this._layouts.map((t,e)=>({i:e,y:t.y,x:t.x})).sort((t,e)=>t.y-e.y||t.x-e.x||t.i-e.i).map(t=>t.i):this._layouts.map((t,e)=>e);return s.qy`
      <div class="grid-layer" aria-hidden="true" style=${(0,n.W)(this._guideStyle())}></div>
      ${(null===(t=this.badges)||void 0===t?void 0:t.length)?s.qy`<div class="badges">${this.badges.map(t=>t)}</div>`:s.s6}

      ${this._renderToolbar()}

      ${d&&u>0?s.qy`
            <div class="banner">
              <span>
                ${this._t("import_sections","This view still has {count} cards in Sections. Import them into FreeSpace?").replace("{count}",String(u))}
              </span>
              <button type="button" @click=${()=>this._importSections()}>
                ${this._t("import_sections_action","Import sections")}
              </button>
            </div>
          `:s.s6}

      ${d&&!this._connectInstalled?s.qy`
            <p class="hint">
              ${(null===(i=null===(e=this.hass)||void 0===e?void 0:e.panels)||void 0===i?void 0:i["uc-studio"])||(null===(a=null===(o=this.hass)||void 0===o?void 0:o.panels)||void 0===a?void 0:a["ultra-card-hub"])?s.qy`${this._t("connect_not_added","Ultra Card Connect is installed but not added yet. Add it to arrange FreeSpace cards (no account needed).")}
                      <a href="/config/integrations/dashboard/add?domain=ultra_card_pro_cloud"
                        >${this._t("connect_add","Add Ultra Card Connect")}</a
                      >`:this._t("requires_connect","Install Ultra Card Connect to arrange FreeSpace cards.")}
            </p>
          `:s.s6}

      ${d&&c&&!this._hosted()?s.qy`
            <p class="hint">
              ${this._t("narrow_hint","Phone is using the Desktop layout, stacked for readability. Choose Custom in the toolbar to arrange a Phone layout.")}
            </p>
          `:s.s6}

      ${d&&this._following&&this._discoverable?s.qy`
            <p class="hint">
              ${this._t("follow_hint","{bp} is using the Desktop layout, shrunk to fit. Choose Custom in the toolbar to arrange {bp} on its own.").replace(/\{bp\}/g,p.HL[this._activeBreakpoint()].label)}
            </p>
          `:s.s6}

      ${d&&h&&!this._hosted()?s.qy`
            <p class="hint">
              ${this._t("select_hint","Click to select, Shift-click or drag on empty space to select several. Double-click to edit. Right-click for the card menu.")}
              ${this._devicePreview?` ${this._t("device_preview_hint","Showing {bp} at true size. Dashed lines mark the device edges.").replace("{bp}",p.HL[this._activeBreakpoint()].label)}`:this._showWidthBounds?` ${this._t("width_bounds_hint","Dashed lines mark the design canvas width (Hub → Home → Full width is off).")}`:""}${this._showWidthBounds&&this._cardsOutsideWidthBounds()?` ${this._t("outside_bounds_hint","Some cards sit outside the lines. They still work; drag them back to keep them inside the canvas.")}`:""}
            </p>
          `:s.s6}

      <div
        class="viewport"
        @wheel=${this._onViewportWheel}
        @pointerdown=${{handleEvent:this._onViewportPointerDownCapture,capture:!0}}
        @click=${{handleEvent:this._onViewportClickCapture,capture:!0}}
      >
        ${d&&this._showWidthBounds?s.qy`
              <div
                class="width-bound visible"
                style="left:${this._frameLeft}px"
                title=${this._t("width_bound","Design canvas edge")}
              ></div>
              <div
                class="width-bound visible"
                style="left:${this._frameLeft+this._frameWidth}px"
                title=${this._t("width_bound","Design canvas edge")}
              ></div>
            `:s.s6}
        <div
          class="artboard ${c?"stacked":""} ${this._following?"following":""} ${d&&this._devicePreview&&!this._following?"device-preview":""} ${d&&this._showWidthBounds&&!this._following?"width-bounds":""}"
          style=${c?"":`width:${this._artboardWidth}px;height:${this._artboardHeight}px;transform:scale(${this._scale});left:${this._artboardOffsetX}px`}
          @pointerdown=${this._onArtboardPointerDown}
        >
          ${c?s.s6:this._renderBackground()}
          ${(null===(l=this.cards)||void 0===l?void 0:l.length)?_.map(t=>{const e=this.cards[t];if(!e)return s.s6;const i=this._layouts[t];return!i||i.hidden&&!d?s.s6:s.qy`
                  <uc-freespace-item
                    .card=${e}
                    .layout=${i}
                    .cardIndex=${t}
                    .editMode=${d}
                    .editingAllowed=${h}
                    .selected=${this._selection.includes(t)}
                    .stacked=${c}
                    .scale=${this._scale}
                    .hosted=${this._hosted()}
                    .language=${this._lang()}
                    @focus=${()=>{this._selection.includes(t)||(this._selected=t)}}
                  ></uc-freespace-item>
                `}):this._renderEmpty()}
          ${c||!this._guides.vertical.length&&!this._guides.horizontal.length?s.s6:s.qy`
                <div class="guides">
                  ${this._guides.vertical.map(t=>s.qy`<div class="guide-v" style="left:${t}px"></div>`)}
                  ${this._guides.horizontal.map(t=>s.qy`<div class="guide-h" style="top:${t}px"></div>`)}
                </div>
              `}
          ${c?s.s6:this._renderPinLines()}
          ${c?s.s6:this._renderGaps()}
          ${this._marquee?s.qy`<div
                class="marquee"
                style="left:${this._marquee.left}px;top:${this._marquee.top}px;width:${this._marquee.right-this._marquee.left}px;height:${this._marquee.bottom-this._marquee.top}px"
              ></div>`:s.s6}
        </div>
      </div>

      ${h?s.qy`
            <button
              type="button"
              class="fab"
              aria-label=${this._t("add_card","Add card")}
              @click=${()=>this._addCard()}
            >
              <svg viewBox="0 0 24 24"><path d=${r.biz}></path></svg>
            </button>
          `:s.s6}
      ${this._renderShortcuts()}
    `}};Ht.styles=s.AH`
    :host {
      display: flex;
      flex-direction: column;
      position: relative;
      flex: 1 1 auto;
      min-height: 100%;
      height: 100%;
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
    }
    /* Hub → Home → Full width: FreeSpace uses the whole content column. */
    :host([data-uc-full-width]) {
      width: 100%;
      max-width: none;
      margin-inline: 0;
    }
    .badges {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: center;
      padding: 12px 16px 0;
      position: relative;
      z-index: 2;
    }
    .viewport {
      position: relative;
      width: 100%;
      flex: 1 1 auto;
      min-height: 0;
      /* Fixed to the *scaled* artboard size so the unscaled child cannot
         expand the page (transform: scale does not affect layout). */
      overflow: hidden;
      background: transparent;
      z-index: 1;
    }
    /* Full-bleed edit grid: covers the entire FreeSpace host (behind cards),
       not only the artboard / empty gaps. */
    .grid-layer {
      display: none;
      position: absolute;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      /* Guides and wallpaper fade come from canvasGuideStyle() (inline). */
      background-repeat: repeat;
    }
    .canvas-panel {
      position: absolute;
      top: 100%;
      left: 16px;
      margin-top: 8px;
      width: min(300px, calc(100vw - 32px));
      box-sizing: border-box;
      padding: 12px;
      display: grid;
      gap: 12px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, var(--ha-card-background, #1c1c1c));
      box-shadow: var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, 0.25));
      color: var(--primary-text-color);
      font-size: 13px;
      z-index: 7;
    }
    .canvas-panel .cp-row {
      display: grid;
      gap: 6px;
    }
    .canvas-panel .cp-label {
      display: flex;
      justify-content: space-between;
      font-weight: 500;
    }
    .canvas-panel .cp-label span:last-child {
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .canvas-panel .cp-seg {
      display: flex;
      gap: 4px;
    }
    .canvas-panel .cp-seg button {
      flex: 1;
      padding: 6px 8px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    .canvas-panel .cp-seg button.active {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.18);
      border-color: var(--primary-color);
      color: var(--primary-color);
    }
    .canvas-panel input[type='range'] {
      width: 100%;
      accent-color: var(--primary-color);
    }
    .canvas-panel .cp-help {
      color: var(--secondary-text-color);
      font-size: 12px;
    }
    :host([edit]) .grid-layer {
      display: block;
    }
    .artboard {
      position: absolute;
      top: 0;
      left: 0;
      transform-origin: top left;
      box-sizing: border-box;
      background: transparent;
    }
    /* Outline only — keep the grid layer visible through the frame. */
    .artboard.device-preview {
      box-shadow: 0 0 0 1px var(--divider-color, rgba(127, 127, 127, 0.45));
    }
    /* Full-width off (edit only): left/right edges mark the design canvas. */
    :host([edit]) .artboard.width-bounds {
      box-shadow:
        inset 1px 0 0 var(--primary-color, #03a9f4),
        inset -1px 0 0 var(--primary-color, #03a9f4);
      /* Keep cards that sit past the lines visible & draggable. */
      overflow: visible;
    }
    .width-bound {
      display: none;
      position: absolute;
      top: 0;
      bottom: 0;
      width: 0;
      pointer-events: none;
      z-index: 3;
      border-left: 1px dashed rgba(var(--rgb-primary-color, 3, 169, 244), 0.85);
    }
    :host([edit]) .width-bound.visible {
      display: block;
    }
    /* "Use Desktop" preview in edit mode: look, don't operate the cards. */
    :host([edit]) .artboard.following uc-freespace-item {
      pointer-events: none;
    }
    .artboard.stacked {
      position: relative;
      transform: none !important;
      width: 100% !important;
      height: auto !important;
      min-height: 100%;
      padding: 12px 16px 80px;
      box-sizing: border-box;
      background: none;
    }
    .guides {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
    }
    .guide-v,
    .guide-h {
      position: absolute;
      background: var(--uc-fs-guide-color, #ff3df2);
      opacity: 0.95;
      box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.5);
    }
    .guide-v {
      top: 0;
      bottom: 0;
      width: 1px;
    }
    .guide-h {
      left: 0;
      right: 0;
      height: 1px;
    }
    .banner {
      margin: 12px 16px 0;
      padding: 12px 16px;
      border-radius: 12px;
      border: 1px solid rgba(var(--rgb-primary-color, 3, 169, 244), 0.3);
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      font-size: 14px;
      position: relative;
      z-index: 2;
    }
    .banner button {
      margin-left: auto;
      border: 1px solid var(--primary-color);
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      border-radius: 8px;
      padding: 6px 12px;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
    }
    .hint {
      margin: 8px 16px;
      color: var(--secondary-text-color);
      font-size: 13px;
      position: relative;
      z-index: 2;
    }
    .hint a {
      color: var(--primary-color);
      font-weight: 600;
      margin-left: 4px;
    }
    .fab {
      position: fixed;
      right: calc(16px + env(safe-area-inset-right));
      bottom: calc(16px + env(safe-area-inset-bottom));
      z-index: 10;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: none;
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .fab svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
    }
    .fab:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
    .empty {
      padding: 48px 24px;
      text-align: center;
      color: var(--secondary-text-color);
    }
    .toolbar {
      position: relative;
      container-type: inline-size;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 4px;
      margin: 8px 16px 0;
      padding: 4px 6px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, var(--ha-card-background, #1c1c1c));
      box-shadow: var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, 0.25));
    }
    .tb-group {
      display: inline-flex;
      align-items: center;
      gap: 2px;
    }
    .tb-group.muted {
      opacity: 0.55;
    }
    .tb-group[hidden] {
      display: none;
    }
    .tb-sep {
      width: 1px;
      height: 22px;
      margin: 0 4px;
      background: var(--divider-color);
    }
    .tb-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      height: 32px;
      min-width: 32px;
      padding: 0 8px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      box-sizing: border-box;
    }
    .tb-btn:hover {
      background: rgba(127, 127, 127, 0.14);
    }
    .tb-btn.active {
      color: var(--primary-color);
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.14);
    }
    .tb-btn.danger {
      color: var(--error-color, #db4437);
    }
    .tb-btn:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 1px;
    }
    .tb-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      flex-shrink: 0;
    }
    .tb-field {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 32px;
      padding: 0 6px;
      border-radius: 8px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
      color: var(--secondary-text-color);
      font-size: 11px;
      font-weight: 600;
      box-sizing: border-box;
    }
    .tb-field:focus-within {
      outline: 2px solid var(--primary-color);
    }
    .tb-field input {
      width: 48px;
      border: none;
      outline: none;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      -moz-appearance: textfield;
    }
    .tb-field input:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .tb-field input::-webkit-outer-spin-button,
    .tb-field input::-webkit-inner-spin-button {
      -webkit-appearance: none;
      margin: 0;
    }
    .tb-segment {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px;
      border-radius: 10px;
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    }
    .tb-count {
      padding: 0 6px;
      font-size: 12px;
      font-weight: 600;
      color: var(--primary-color);
      white-space: nowrap;
    }
    .marquee {
      position: absolute;
      border: 1px solid var(--primary-color);
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);
      pointer-events: none;
      z-index: 9997;
    }
    .tb-meta {
      margin-left: auto;
      padding: 0 6px;
      font-size: 12px;
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    @container (max-width: 1100px) {
      .tb-btn .tb-label {
        display: none;
      }
    }
    .pin-line {
      position: absolute;
      height: 0;
      border-top: 1px dashed var(--primary-color);
      pointer-events: none;
      z-index: 9998;
    }
    .pin-line.vertical {
      width: 0;
      height: auto;
      border-top: none;
      border-left: 1px dashed var(--primary-color);
    }
    .tb-btn:disabled {
      opacity: 0.4;
      cursor: default;
      background: transparent;
    }
    .tb-field input:disabled {
      color: var(--secondary-text-color);
    }
    /* Canvas background: behind every card, moves and scales with them. */
    .canvas-bg,
    .canvas-bg-img {
      position: absolute;
      top: 0;
      left: 0;
      height: 100%;
      pointer-events: none;
      z-index: -100000;
    }
    .gap-line {
      position: absolute;
      pointer-events: none;
      z-index: 9998;
      border-color: var(--accent-color, #ff9800);
      border-style: solid;
      border-width: 0;
    }
    .gap-line.x {
      height: 0;
      border-top-width: 1px;
    }
    .gap-line.y {
      width: 0;
      border-left-width: 1px;
    }
    .gap-label {
      position: absolute;
      transform: translate(-50%, -50%);
      padding: 1px 4px;
      border-radius: 4px;
      background: var(--accent-color, #ff9800);
      color: #000;
      font-weight: 600;
      line-height: 1.3;
      white-space: nowrap;
      font-variant-numeric: tabular-nums;
    }
    .starters {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
      margin-top: 16px;
    }
    .starter {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      width: 160px;
      padding: 16px 12px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, var(--ha-card-background, #1c1c1c));
      color: var(--primary-text-color);
      font: inherit;
      cursor: pointer;
    }
    .starter:hover,
    .starter:focus-visible {
      border-color: var(--primary-color);
      outline: none;
    }
    .starter svg {
      width: 32px;
      height: 32px;
      fill: var(--primary-color);
    }
    .starter strong {
      font-size: 14px;
    }
    .starter span {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    :host(:focus) {
      outline: none;
    }
    /* Select several on touch: drag on empty space draws a selection box. */
    :host([multi-select]) .artboard {
      touch-action: none;
    }
    .gap-line.equal {
      border-color: var(--primary-color);
    }
    .gap-label.equal {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .tb-zoom {
      min-width: 48px;
      font-variant-numeric: tabular-nums;
    }
    .layers {
      position: absolute;
      top: 100%;
      right: 16px;
      margin-top: 8px;
      width: min(300px, calc(100vw - 32px));
      max-height: min(60vh, 520px);
      overflow: auto;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, var(--ha-card-background, #1c1c1c));
      box-shadow: var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, 0.25));
      color: var(--primary-text-color);
      font-size: 13px;
      z-index: 7;
    }
    .layers-head {
      position: sticky;
      top: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 8px 8px 12px;
      font-weight: 600;
      background: inherit;
      border-bottom: 1px solid var(--divider-color);
      z-index: 1;
    }
    .layers-head span {
      flex: 1;
    }
    .layers ol {
      list-style: none;
      margin: 0;
      padding: 4px;
    }
    .layer {
      display: flex;
      align-items: center;
      gap: 4px;
      min-height: 40px;
      padding: 0 4px;
      border-radius: 8px;
      cursor: pointer;
      user-select: none;
    }
    .layer:hover {
      background: rgba(127, 127, 127, 0.1);
    }
    .layer.selected {
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.16);
    }
    .layer.dragging {
      opacity: 0.6;
      outline: 1px dashed var(--primary-color);
    }
    .layer.faded .layer-text {
      opacity: 0.55;
    }
    .layer-grip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 32px;
      color: var(--secondary-text-color);
      cursor: grab;
      touch-action: none;
    }
    .layer-grip svg,
    .layer-btn svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
    }
    .layer-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      line-height: 1.25;
    }
    .layer-name,
    .layer-type {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .layer-type {
      font-size: 11px;
      color: var(--secondary-text-color);
    }
    .layer-tag {
      color: var(--warning-color, #ffa600);
    }
    .layer-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    .layer-btn:hover {
      background: rgba(127, 127, 127, 0.14);
    }
    .layer-btn.on {
      color: var(--primary-color);
    }
    .layer-btn:disabled {
      opacity: 0.4;
      cursor: default;
    }
    .layer-btn:focus-visible,
    .layer-grip:focus-visible {
      outline: 2px solid var(--primary-color);
    }
    .shortcuts-backdrop {
      position: fixed;
      inset: 0;
      z-index: 20;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(0, 0, 0, 0.45);
    }
    .shortcuts {
      width: min(560px, 100%);
      max-height: 85vh;
      overflow: auto;
      border-radius: 16px;
      background: var(--card-background-color, var(--ha-card-background, #1c1c1c));
      color: var(--primary-text-color);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
    }
    .shortcuts-head {
      display: flex;
      align-items: center;
      padding: 12px 12px 12px 20px;
      font-size: 18px;
      font-weight: 600;
      border-bottom: 1px solid var(--divider-color);
    }
    .shortcuts-head span {
      flex: 1;
    }
    .shortcuts dl {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: 8px 16px;
      margin: 0;
      padding: 16px 20px 20px;
      font-size: 14px;
    }
    .shortcuts dt {
      white-space: nowrap;
    }
    .shortcuts dd {
      margin: 0;
      color: var(--secondary-text-color);
    }
    .shortcuts kbd {
      display: inline-block;
      min-width: 18px;
      padding: 1px 6px;
      border-radius: 6px;
      border: 1px solid var(--divider-color);
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      text-align: center;
    }
    .tb-wrap.hosted {
      height: 0;
    }
    .tb-wrap.hosted .canvas-panel {
      top: 8px;
      left: auto;
      right: 16px;
      margin-top: 0;
    }
    .tb-wrap {
      position: sticky;
      /* Below Home Assistant's fixed header and view tabs (measured in JS). */
      top: var(--uc-fs-sticky-top, 0px);
      z-index: 3;
    }
    :host([hand]) .viewport {
      cursor: grab;
      touch-action: none;
    }
    :host([hand]) .viewport * {
      cursor: inherit !important;
    }
    :host([panning]) .viewport {
      cursor: grabbing;
    }
    :host([panning]) {
      user-select: none;
    }
  `,wt([(0,o.MZ)({attribute:!1})],Ht.prototype,"hass",void 0),wt([(0,o.MZ)({attribute:!1})],Ht.prototype,"lovelace",void 0),wt([(0,o.MZ)({type:Number})],Ht.prototype,"index",void 0),wt([(0,o.MZ)({type:Boolean})],Ht.prototype,"narrow",void 0),wt([(0,o.MZ)({type:Boolean})],Ht.prototype,"isStrategy",void 0),wt([(0,o.MZ)({attribute:!1})],Ht.prototype,"cards",void 0),wt([(0,o.MZ)({attribute:!1})],Ht.prototype,"badges",void 0),wt([(0,o.MZ)({attribute:!1})],Ht.prototype,"sections",void 0),wt([(0,o.wk)()],Ht.prototype,"_config",void 0),wt([(0,o.wk)()],Ht.prototype,"_options",void 0),wt([(0,o.wk)()],Ht.prototype,"_layouts",void 0),wt([(0,o.wk)()],Ht.prototype,"_alignTarget",void 0),wt([(0,o.wk)()],Ht.prototype,"_snapOn",void 0),wt([(0,o.wk)()],Ht.prototype,"_smartGuides",void 0),wt([(0,o.wk)()],Ht.prototype,"_gaps",void 0),wt([(0,o.wk)()],Ht.prototype,"_historyTick",void 0),wt([(0,o.wk)()],Ht.prototype,"_scale",void 0),wt([(0,o.wk)()],Ht.prototype,"_zoom",void 0),wt([(0,o.wk)()],Ht.prototype,"_multiMode",void 0),wt([(0,o.wk)()],Ht.prototype,"_handMode",void 0),wt([(0,o.wk)()],Ht.prototype,"_spaceHeld",void 0),wt([(0,o.wk)()],Ht.prototype,"_layersOpen",void 0),wt([(0,o.wk)()],Ht.prototype,"_layerDrag",void 0),wt([(0,o.wk)()],Ht.prototype,"_shortcutsOpen",void 0),wt([(0,o.wk)()],Ht.prototype,"_copyFromOpen",void 0),wt([(0,o.wk)()],Ht.prototype,"_canvasLook",void 0),wt([(0,o.wk)()],Ht.prototype,"_canvasOpen",void 0),wt([(0,o.wk)()],Ht.prototype,"_guideOriginY",void 0),wt([(0,o.wk)()],Ht.prototype,"_clipTick",void 0),wt([(0,o.wk)()],Ht.prototype,"_equalGaps",void 0),wt([(0,o.wk)()],Ht.prototype,"_artboardWidth",void 0),wt([(0,o.wk)()],Ht.prototype,"_artboardHeight",void 0),wt([(0,o.wk)()],Ht.prototype,"_artboardOffsetX",void 0),wt([(0,o.wk)()],Ht.prototype,"_devicePreview",void 0),wt([(0,o.wk)()],Ht.prototype,"_showWidthBounds",void 0),wt([(0,o.wk)()],Ht.prototype,"_following",void 0),wt([(0,o.wk)()],Ht.prototype,"_frameLeft",void 0),wt([(0,o.wk)()],Ht.prototype,"_frameWidth",void 0),wt([(0,o.wk)()],Ht.prototype,"_selection",void 0),wt([(0,o.wk)()],Ht.prototype,"_marquee",void 0),wt([(0,o.wk)()],Ht.prototype,"_guides",void 0),wt([(0,o.wk)()],Ht.prototype,"_discoverable",void 0),wt([(0,o.wk)()],Ht.prototype,"_connectInstalled",void 0),wt([(0,o.wk)()],Ht.prototype,"_liveBreakpoint",void 0),wt([(0,o.wk)()],Ht.prototype,"_editBreakpoint",void 0),wt([(0,o.wk)()],Ht.prototype,"_containerWidth",void 0),Ht=wt([(0,o.EM)(u.Zm)],Ht),u.WS},2063(t,e,i){var s=/*#__PURE__*/i(1001);const o=new class{confirm(t,e,i={}){return new Promise(s=>{const{destructive:o=!1,confirmText:n="Confirm",cancelText:r="Cancel",hideCancel:a=!1}=i,{overlay:l,style:d}=this._buildOverlay();l.innerHTML='\n        <div class="uc-cd-backdrop"></div>\n        <div class="uc-cd-panel" role="dialog" aria-modal="true" aria-labelledby="uc-cd-title">\n          <h2 class="uc-cd-title" id="uc-cd-title"></h2>\n          <p class="uc-cd-message"></p>\n          <div class="uc-cd-actions"></div>\n        </div>\n      ',l.querySelector(".uc-cd-title").textContent=t,l.querySelector(".uc-cd-message").textContent=e;const c=l.querySelector(".uc-cd-actions"),h=this._makeButton(r,!1,o),u=this._makeButton(n,!0,o);a||c.appendChild(h),c.appendChild(u);let p=!1;const _=t=>{p||(p=!0,document.removeEventListener("keydown",v),d.remove(),l.remove(),s(t))},v=t=>{if("Escape"===t.key)return t.preventDefault(),void _(!1);if("Enter"===t.key){const e=document.activeElement;if(e===h)return t.preventDefault(),void _(!1);if(e===u)return t.preventDefault(),void _(!0);if(o)return;t.preventDefault(),_(!0)}};l.querySelector(".uc-cd-backdrop").addEventListener("click",()=>_(!1)),h.addEventListener("click",()=>_(!1)),u.addEventListener("click",()=>_(!0)),document.body.appendChild(l),document.addEventListener("keydown",v),requestAnimationFrame(()=>(o&&!a?h:u).focus())})}async notice(t,e,i="OK"){await this.confirm(t,e,{confirmText:i,hideCancel:!0})}prompt(t,e,i=""){return new Promise(s=>{const{overlay:o,style:n}=this._buildOverlay();o.innerHTML='\n        <div class="uc-cd-backdrop"></div>\n        <div class="uc-cd-panel" role="dialog" aria-modal="true" aria-labelledby="uc-cd-title">\n          <h2 class="uc-cd-title" id="uc-cd-title"></h2>\n          <p class="uc-cd-message"></p>\n          <input class="uc-cd-input" type="text" />\n          <div class="uc-cd-actions"></div>\n        </div>\n      ',o.querySelector(".uc-cd-title").textContent=t,o.querySelector(".uc-cd-message").textContent=e;const r=o.querySelector(".uc-cd-input");r.value=i;const a=o.querySelector(".uc-cd-actions"),l=this._makeButton("Cancel",!1,!1),d=this._makeButton("OK",!0,!1);a.appendChild(l),a.appendChild(d);let c=!1;const h=t=>{c||(c=!0,document.removeEventListener("keydown",u),n.remove(),o.remove(),s(t))},u=t=>{"Escape"===t.key&&(t.preventDefault(),h(null)),"Enter"===t.key&&(t.preventDefault(),h(r.value.trim()||null))};o.querySelector(".uc-cd-backdrop").addEventListener("click",()=>h(null)),l.addEventListener("click",()=>h(null)),d.addEventListener("click",()=>h(r.value.trim()||null)),document.body.appendChild(o),document.addEventListener("keydown",u),requestAnimationFrame(()=>r.focus())})}_makeButton(t,e,i){const s=document.createElement("button");return s.type="button",s.className=e?"uc-cd-btn primary":"uc-cd-btn secondary",e&&i&&s.classList.add("destructive"),s.textContent=t,s}_buildOverlay(){const t=document.createElement("div");t.className="uc-cd-overlay";const e=document.createElement("style");return e.textContent=`\n      .uc-cd-overlay {\n        position: fixed;\n        inset: 0;\n        z-index: ${s.Mu.DIALOG_OVERLAY};\n        display: grid;\n        place-items: center;\n      }\n      .uc-cd-backdrop {\n        position: absolute;\n        inset: 0;\n        background: rgba(0, 0, 0, 0.5);\n      }\n      .uc-cd-panel {\n        position: relative;\n        width: min(92vw, 480px);\n        border-radius: 12px;\n        background: var(--card-background-color, #1f1f1f);\n        color: var(--primary-text-color);\n        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);\n        padding: 20px 20px 16px;\n      }\n      .uc-cd-title {\n        margin: 0 0 8px;\n        font-size: 18px;\n        font-weight: 600;\n        line-height: 1.3;\n        color: var(--primary-text-color);\n      }\n      .uc-cd-message {\n        margin: 0 0 16px;\n        font-size: 14px;\n        line-height: 1.5;\n        color: var(--secondary-text-color);\n      }\n      .uc-cd-input {\n        width: 100%;\n        box-sizing: border-box;\n        padding: 8px 10px;\n        margin-bottom: 16px;\n        border: 1px solid var(--divider-color);\n        border-radius: 6px;\n        background: var(--secondary-background-color, #2b2b2b);\n        color: var(--primary-text-color);\n        font-size: 14px;\n        outline: none;\n      }\n      .uc-cd-input:focus {\n        border-color: var(--primary-color);\n      }\n      .uc-cd-actions {\n        display: flex;\n        justify-content: flex-end;\n        gap: 8px;\n      }\n      .uc-cd-btn {\n        border-radius: 6px;\n        min-height: 36px;\n        padding: 0 16px;\n        font-size: 14px;\n        font-weight: 500;\n        cursor: pointer;\n        transition: opacity 0.15s ease;\n      }\n      .uc-cd-btn:hover { opacity: 0.85; }\n      .uc-cd-btn.secondary {\n        border: 1px solid var(--divider-color);\n        background: transparent;\n        color: var(--primary-text-color);\n      }\n      .uc-cd-btn.primary {\n        border: 1px solid var(--primary-color);\n        background: var(--primary-color);\n        color: var(--text-primary-color, #fff);\n      }\n      .uc-cd-btn.primary.destructive {\n        border-color: var(--error-color, #f44336);\n        background: var(--error-color, #f44336);\n        color: #fff;\n      }\n    `,document.head.appendChild(e),{overlay:t,style:e}}};i.d(e,["W",0,o])}};