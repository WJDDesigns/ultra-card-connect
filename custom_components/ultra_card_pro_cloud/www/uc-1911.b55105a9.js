/*! For license information please see uc-1911.b55105a9.js.LICENSE.txt */
export const __webpack_esm_ids__=[1911];export const __webpack_esm_modules__={967(e,t,a){a.r(t),a.d(t,{HubThemesTab:()=>si});var r=a(2618),i=a(935);const o={white:"#ffffff",black:"#000000",transparent:"rgba(0,0,0,0)"};function n(e){if(!e)return null;let t=e.trim().toLowerCase();o[t]&&(t=o[t]);const a=/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(t);if(a){let e=a[1];e.length<=4&&(e=e.split("").map(e=>e+e).join(""));const t=parseInt(e.slice(0,6),16);return{r:t>>16&255,g:t>>8&255,b:255&t,a:8===e.length?parseInt(e.slice(6,8),16)/255:1}}const r=/^rgba?\(\s*([^)]+)\)$/.exec(t);if(r){const e=r[1].split(/[\s,/]+/).filter(Boolean);if(e.length<3||e.length>4)return null;const t=e=>{if(e.endsWith("%"))return Math.round(parseFloat(e)/100*255);const t=parseFloat(e);return Number.isFinite(t)?Math.round(t):NaN},a=t(e[0]),i=t(e[1]),o=t(e[2]);let n=1;return void 0!==e[3]&&(n=e[3].endsWith("%")?parseFloat(e[3])/100:parseFloat(e[3])),[a,i,o,n].some(e=>!Number.isFinite(e))?null:{r:s(a),g:s(i),b:s(o),a:Math.min(1,Math.max(0,n))}}return null}function s(e){return Math.min(255,Math.max(0,e))}function l(e){return e.a>=1?`#${[e.r,e.g,e.b].map(e=>e.toString(16).padStart(2,"0")).join("")}`:`rgba(${e.r}, ${e.g}, ${e.b}, ${function(e){return Math.round(1e3*e)/1e3}(e.a)})`}function d(e,t){return Object.assign(Object.assign({},e),{a:Math.min(1,Math.max(0,t))})}function c(e){const t=e=>{const t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return.2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function p(e){return c(e)>.35}function h(e,t){const a=c(e),r=c(t),[i,o]=a>r?[a,r]:[r,a];return(i+.05)/(o+.05)}const u={r:255,g:255,b:255,a:1},g={r:0,g:0,b:0,a:1};function b(e,t){return function(e,t,a){const r=Math.min(1,Math.max(0,a));return{r:Math.round(e.r+(t.r-e.r)*r),g:Math.round(e.g+(t.g-e.g)*r),b:Math.round(e.b+(t.b-e.b)*r),a:e.a}}(e,p(e)?g:u,t)}function m(e,t=u,a={r:33,g:33,b:33,a:1}){return h(e,t)>=h(e,a)?t:a}const f=["card_transparent","card_background","card_border_radius","card_border_color","card_border_width","card_padding","card_shadow_enabled","card_shadow_color","card_shadow_horizontal","card_shadow_vertical","card_shadow_blur","card_shadow_spread"],v={button:["style"],bar:["bar_style","glass_blur_amount"],slider_control:["slider_style","glass_blur_amount"],spinbox:["button_style","button_shape"],popup:["trigger_button_style"],grid:["grid_style"],navigation:["nav_style"],area_summary:["style_preset","accent_color","tile_border_radius"],auto_entity_list:["row_style"],unifi:["rack_style"],bambu:["style"],printer_3d:["style"],tabs:["style"],activity_feed:["feed_card_style"],button_input:["button_style"],light:["button_style"]},y="ha_native";function x(e){return`url("${_(e)}")`}function w(e,t){return`url("${_(e)}#${t}")`}function _(e){return`data:image/svg+xml,${e.replace(/\s+/g," ").replace(/>\s+</g,"><").trim().replace(/[%<>#"'(){}\[\]\\]/g,e=>`%${e.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0")}`)}`}function k(e,t,a,r){const i=Math.max(2,Math.round(.45*t)),o="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0 1";return`\n<filter id="${e}" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB">\n  <feFlood flood-color="#808080" result="mid"/>\n  <feFlood flood-color="#ffffff" result="box"/>\n  <feFlood flood-color="#ff8080" result="cl"/>\n  <feFlood flood-color="#008080" result="cr"/>\n  <feFlood flood-color="#80ff80" result="ct"/>\n  <feFlood flood-color="#800080" result="cb"/>\n  <feOffset in="box" dx="${t}" dy="0" result="bxp"/>\n  <feOffset in="box" dx="-${t}" dy="0" result="bxm"/>\n  <feOffset in="box" dx="0" dy="${t}" result="byp"/>\n  <feOffset in="box" dx="0" dy="-${t}" result="bym"/>\n  <feComposite in="cl" in2="bxp" operator="out" result="l"/>\n  <feComposite in="cr" in2="bxm" operator="out" result="r"/>\n  <feComposite in="ct" in2="byp" operator="out" result="t"/>\n  <feComposite in="cb" in2="bym" operator="out" result="b"/>\n  <feMerge result="mx"><feMergeNode in="mid"/><feMergeNode in="l"/><feMergeNode in="r"/></feMerge>\n  <feGaussianBlur in="mx" stdDeviation="${i}" result="mxs"/>\n  <feColorMatrix in="mxs" type="matrix" values="${o}" result="mxo"/>\n  <feMerge result="my"><feMergeNode in="mid"/><feMergeNode in="t"/><feMergeNode in="b"/></feMerge>\n  <feGaussianBlur in="my" stdDeviation="${i}" result="mys"/>\n  <feColorMatrix in="mys" type="matrix" values="${o}" result="myo"/>\n  <feComposite in="mxo" in2="myo" operator="arithmetic" k1="0" k2="1" k3="1" k4="-0.5" result="map"/>\n  <feComposite in="bxp" in2="bxm" operator="in" result="ix"/>\n  <feComposite in="byp" in2="bym" operator="in" result="iy"/>\n  <feComposite in="ix" in2="iy" operator="in" result="inset"/>\n  <feGaussianBlur in="inset" stdDeviation="${i}" result="interior"/>\n  <feGaussianBlur in="SourceGraphic" stdDeviation="${a}" result="frost"/>\n  <feComposite in="frost" in2="interior" operator="in" result="frostIn"/>\n  <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="clear"/>\n  <feMerge result="glass"><feMergeNode in="clear"/><feMergeNode in="frostIn"/></feMerge>\n  <feDisplacementMap in="glass" in2="map" scale="${r}" xChannelSelector="R" yChannelSelector="G"/>\n</filter>`}const M=35,S=10,T="normal",L=100,O={soft:{card:20,pane:10},normal:{card:40,pane:20},strong:{card:70,pane:34}},F=new Map;function C(e,t=10){if("off"===e)return null;const a=Math.max(0,Math.round(5*Math.min(40,t))/10),r=`${e}:${a}`,i=F.get(r);if(i)return i;const o=O[e],n=`<svg xmlns="http://www.w3.org/2000/svg">${k("card",26,a,o.card)}${k("pane",12,Math.round(6*a)/10,o.pane)}</svg>`,s={card:w(n,"card"),pane:w(n,"pane")};return F.set(r,s),s}const A="var(--ha-card-background, var(--card-background-color, white))";function P(e,t){const a=(e,t)=>{const a={};for(const t of Object.keys(e||{}))a[t]=void 0;return Object.assign(Object.assign({},a),t||{})},r=a(e.tokens,t.tokens);return r.palette=a(e.tokens.palette,t.tokens.palette),Object.assign(Object.assign({},e),{dark:{tokens:r,card:a(e.card,t.card),css:t.css}})}const j={id:y,name:"HA Native",version:1,author:"Ultra Card",description:"Follows your Home Assistant theme exactly. Modules use their own defaults.",icon:"mdi:home-assistant",source:"builtin",tokens:{surface:"flat",radius:12,border_width:1,border_color:"var(--divider-color)"}},R={id:"bold",name:"Bold",version:1,author:"Ultra Card",description:"Large radius, deep shadow and your theme accent on every control.",icon:"mdi:palette",source:"builtin",tokens:{surface:"glossy",radius:24,radius_sm:14,border_width:0,shadow:"0 10px 30px rgba(0, 0, 0, 0.16)",accent:"var(--primary-color)",density:"comfortable"},card:{card_background:A,card_border_radius:24,card_border_width:0,card_padding:20,card_shadow_enabled:!0,card_shadow_color:"rgba(0, 0, 0, 0.16)",card_shadow_horizontal:0,card_shadow_vertical:10,card_shadow_blur:30,card_shadow_spread:0},modules:{button:{style:"glossy"},bar:{bar_style:"gradient-overlay"},slider_control:{slider_style:"glossy"},spinbox:{button_style:"glossy"},popup:{trigger_button_style:"glossy"},grid:{grid_style:"style_17"},navigation:{nav_style:"uc_gradient"},area_summary:{style_preset:"graph_glow",accent_color:"var(--primary-color)"},auto_entity_list:{row_style:"card"},unifi:{rack_style:"dark"},activity_feed:{feed_card_style:"elevated"}}},z={id:"monochrome",name:"Monochrome",version:1,author:"Ultra Card",description:"Black, white and grey only. Every module is desaturated, including ones with their own colours. Thin outlines, no shadows, text does the talking.",icon:"mdi:contrast-box",source:"builtin",tokens:{surface:"outline",radius:6,radius_sm:4,border_width:1,border_color:"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.35)",shadow:"none",accent:"var(--primary-text-color)",density:"compact",grayscale:1,palette:{primary:"var(--primary-text-color)",accent:"var(--primary-text-color)",on_primary:"var(--ha-card-background, var(--card-background-color, white))",divider:"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.35)"}},card:{card_background:A,card_border_radius:6,card_border_color:"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.35)",card_border_width:1,card_padding:14,card_shadow_enabled:!1},modules:{button:{style:"outline"},bar:{bar_style:"outline"},slider_control:{slider_style:"outline"},spinbox:{button_style:"outline",button_shape:"square"},popup:{trigger_button_style:"outline"},grid:{grid_style:"style_8"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"compact_controls",accent_color:"var(--primary-text-color)"},auto_entity_list:{row_style:"slim"},unifi:{rack_style:"blueprint"},activity_feed:{feed_card_style:"outlined"},tabs:{style:"simple"}}},I="#6750a4",N="#f7f2fa",q="#ece6f0",B="#d0bcff",D="#1d1b20",H="#2b2930",E=(()=>{const e=[];for(let t=0;t<96;t++){const a=2*Math.PI*t/96,r=100+10*Math.cos(8*a);e.push(`${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`)}return`M ${e.join(" L ")} Z`})(),V=e=>x(`\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">\n  <path d="${E}" fill="${e.primaryContainer}" transform="translate(860 120) scale(2.5)"/>\n  <rect x="-80" y="720" width="540" height="210" rx="105" fill="${e.tertiaryContainer}" transform="rotate(-18 190 825)"/>\n  <g fill="${e.secondaryContainer}" transform="translate(170 400)">\n    <circle cx="-58" cy="-58" r="88"/><circle cx="58" cy="-58" r="88"/><circle cx="-58" cy="58" r="88"/><circle cx="58" cy="58" r="88"/>\n  </g>\n  <path d="M 108.5 0.0 L 107.7 6.0 L 105.3 11.9 L 101.8 17.3 L 97.5 22.3 L 93.0 26.8 L 88.7 31.0 L 85.1 35.3 L 82.4 39.7 L 80.6 44.6 L 79.6 50.0 L 78.9 56.0 L 78.2 62.3 L 77.0 68.8 L 75.0 75.0 L 71.9 80.4 L 67.6 84.8 L 62.4 88.0 L 56.4 89.8 L 49.9 90.4 L 43.4 90.1 L 37.0 89.4 L 31.0 88.7 L 25.5 88.5 L 20.4 89.2 L 15.4 90.8 L 10.5 93.4 L 5.4 96.6 L 0.0 100.0 L -5.8 103.1 L -11.9 105.3 L -18.1 106.3 L -24.1 105.8 L -29.9 103.6 L -35.0 100.1 L -39.5 95.4 L -43.4 90.1 L -46.8 84.7 L -50.0 79.6 L -53.3 75.2 L -57.0 71.5 L -61.4 68.7 L -66.5 66.5 L -72.1 64.5 L -78.2 62.3 L -84.2 59.7 L -89.8 56.4 L -94.4 52.2 L -97.8 47.1 L -99.6 41.3 L -100.1 35.0 L -99.2 28.6 L -97.5 22.3 L -95.4 16.2 L -93.4 10.5 L -92.0 5.2 L -91.5 0.0 L -92.0 -5.2 L -93.4 -10.5 L -95.4 -16.2 L -97.5 -22.3 L -99.2 -28.6 L -100.1 -35.0 L -99.6 -41.3 L -97.8 -47.1 L -94.4 -52.2 L -89.8 -56.4 L -84.2 -59.7 L -78.2 -62.3 L -72.1 -64.5 L -66.5 -66.5 L -61.4 -68.7 L -57.0 -71.5 L -53.3 -75.2 L -50.0 -79.6 L -46.8 -84.7 L -43.4 -90.1 L -39.5 -95.4 L -35.0 -100.1 L -29.9 -103.6 L -24.1 -105.8 L -18.1 -106.3 L -11.9 -105.3 L -5.8 -103.1 L -0.0 -100.0 L 5.4 -96.6 L 10.5 -93.4 L 15.4 -90.8 L 20.4 -89.2 L 25.5 -88.5 L 31.0 -88.7 L 37.0 -89.4 L 43.4 -90.1 L 49.9 -90.4 L 56.4 -89.8 L 62.4 -88.0 L 67.6 -84.8 L 71.9 -80.4 L 75.0 -75.0 L 77.0 -68.8 L 78.2 -62.3 L 78.9 -56.0 L 79.6 -50.0 L 80.6 -44.6 L 82.4 -39.7 L 85.1 -35.3 L 88.7 -31.0 L 93.0 -26.8 L 97.5 -22.3 L 101.8 -17.3 L 105.3 -11.9 L 107.7 -6.0 Z" fill="${e.primary}" transform="translate(760 790) scale(1.15)"/>\n  <path d="M 500 500 m -70 0 a 70 70 0 0 1 140 0 v 90 h -140 z" fill="${e.tertiaryContainer}" transform="rotate(12 500 545)"/>\n</svg>`),U=V({primary:I,primaryContainer:"#eaddff",secondaryContainer:"#e8def8",tertiaryContainer:"#ffd8e4"}),G=V({primary:"#4f378b",primaryContainer:H,secondaryContainer:"#4a4458",tertiaryContainer:"#633b48"}),W=e=>`\n.card-container {\n  --secondary-background-color: ${e.high};\n  --primary-background-color: ${e.container};\n  --input-fill-color: ${e.high};\n  --mdc-select-fill-color: ${e.high};\n  --mdc-text-field-fill-color: ${e.high};\n  --mdc-theme-surface: ${e.card};\n  /* Expressive buttons: full round at rest, medium corners while pressed. */\n  --uc-button-radius: 28px;\n  /* Emphasized label-large (M3 Expressive type scale): bold actions. */\n  --uc-button-weight: 700;\n  --uc-m3e-spring-fast: linear(0, 0.078, 0.256, 0.469, 0.672, 0.839, 0.962, 1.041, 1.082, 1.095, 1.089, 1.072, 1.052, 1.033, 1.017, 1.005, 0.997, 0.992, 0.991, 0.991, 0.993, 0.995, 0.997, 0.998, 1);\n  /* Background, corners and elevation come from the theme's card chrome,\n     so a colour set in the card's appearance settings still wins. */\n  /* MD3 body-medium tracking. */\n  letter-spacing: 0.25px;\n}\n/* Nested surfaces read as surface-container-high. */\n[style*="--uc-design-surface"] {\n  background-color: ${e.high};\n  background-image: none;\n  border: none;\n  box-shadow: none;\n}\n/* Shape morph on press, on the fast spatial spring. */\n.card-container .ultra-button {\n  transition-property: border-radius, transform, box-shadow, filter !important;\n  transition-duration: 366ms !important;\n  transition-timing-function: var(--uc-m3e-spring-fast) !important;\n}\n.card-container .ultra-button:active {\n  --uc-button-radius: 12px;\n}\n.card-container .spinbox-button {\n  transition: border-radius 366ms var(--uc-m3e-spring-fast), transform 366ms var(--uc-m3e-spring-fast), background-color 150ms linear !important;\n}\n.card-container .spinbox-button:active {\n  border-radius: 12px !important;\n}\n`.trim(),J={id:"material",name:"Material",version:3,author:"Ultra Card",description:"Material 3 Expressive: tonal surfaces in light and dark, the M3 purple, rounder 28dp cards, pill buttons that change shape when pressed, springy motion, Google Sans, and expressive shapes on the page.",icon:"mdi:material-design",source:"builtin",tokens:{surface:"flat",radius:28,radius_sm:16,border_width:0,border_color:"transparent",shadow:"0 1px 2px 0 rgba(0, 0, 0, 0.3), 0 1px 3px 1px rgba(0, 0, 0, 0.15)",page_background:`${U} center / cover no-repeat fixed, #fef7ff`,pane_background:q,pane_border:"none",pane_shadow:"none",density:"regular",font_family:'"Google Sans Flex", "Google Sans Text", "Google Sans", Roboto, "Roboto Flex", system-ui, sans-serif',palette:{primary:I,on_primary:"#ffffff",accent:I,card_bg:N,text:"#1d1b20",text_secondary:"#49454f",divider:"#cac4d0"}},card:{card_background:N,card_border_radius:28,card_border_color:"transparent",card_border_width:0,card_padding:16,card_shadow_enabled:!0,card_shadow_color:"rgba(0, 0, 0, 0.3)",card_shadow_horizontal:0,card_shadow_vertical:1,card_shadow_blur:2,card_shadow_spread:0},modules:{button:{style:"flat"},bar:{bar_style:"flat"},slider_control:{slider_style:"flat"},spinbox:{button_style:"flat",button_shape:"circle"},popup:{trigger_button_style:"flat"},grid:{grid_style:"style_14"},navigation:{nav_style:"uc_material"},area_summary:{style_preset:"iconic_soft",tile_border_radius:20},auto_entity_list:{row_style:"detailed"},unifi:{rack_style:"light"},activity_feed:{feed_card_style:"elevated"},tabs:{style:"simple"}},css:W({card:N,container:"#f3edf7",high:q}),dark:{tokens:{page_background:`${G} center / cover no-repeat fixed, #141218`,pane_background:H,palette:{primary:B,on_primary:"#381e72",accent:B,card_bg:D,text:"#e6e0e9",text_secondary:"#cac4d0",divider:"#49454f"}},card:{card_background:D},css:W({card:D,container:"#211f26",high:H})}},Q="#0f6cbd",Z="#479ef5",K="#ffffff",X="#f5f5f5",Y="#242424",$="#292929",ee="#1f1f1f",te="#ffffff",ae="100ms cubic-bezier(0.33, 0, 0.67, 1)",re=(e,t,a)=>`radial-gradient(1200px 800px at 0% 0%, ${t}, transparent 60%), radial-gradient(1000px 700px at 100% 100%, ${a}, transparent 60%), ${e}`,ie=e=>`\n.card-container {\n  --secondary-background-color: ${e.layer};\n  --primary-background-color: ${e.layer};\n  --input-fill-color: ${e.layer};\n  --mdc-select-fill-color: ${e.layer};\n  --mdc-text-field-fill-color: ${e.layer};\n  --mdc-theme-surface: ${e.card};\n  /* Fluent controls: 4px corners and semibold labels. */\n  --uc-button-radius: 4px;\n  --uc-button-weight: 600;\n}\n/* Nested surfaces are a lower layer: no stroke, no shadow. */\n[style*="--uc-design-surface"] {\n  background-color: ${e.layer};\n  background-image: none;\n  border: none;\n  box-shadow: none;\n}\n/* Elevation rises from shadow4 to shadow8 on hover; a press settles back. */\n.card-container .ultra-button {\n  transition-property: transform, box-shadow, filter !important;\n  transition-duration: 100ms !important;\n  transition-timing-function: cubic-bezier(0.33, 0, 0.67, 1) !important;\n}\n.card-container .ultra-button:hover {\n  box-shadow: ${e.shadow8};\n}\n.card-container .ultra-button:active {\n  box-shadow: none;\n  filter: brightness(0.92);\n}\n.card-container .spinbox-button {\n  transition: transform ${ae}, filter ${ae} !important;\n}\n.card-container .spinbox-button:active {\n  filter: brightness(0.92);\n}\n/* Fluent focus indicator: a 2px stroke in the foreground colour. */\n.card-container :focus-visible {\n  outline: 2px solid ${e.focus};\n  outline-offset: 1px;\n}\n`.trim(),oe={id:"fluent",name:"Fluent",version:1,author:"Ultra Card",description:"Fluent 2: calm layered surfaces in light and dark, Fluent blue, 8px cards with soft depth, 4px controls with semibold labels, Segoe UI, quick eased motion and clear focus outlines.",icon:"mdi:layers-outline",source:"builtin",tokens:{surface:"flat",radius:8,radius_sm:4,border_width:0,border_color:"transparent",shadow:"0 0 2px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.14)",page_background:re(X,"rgba(15, 108, 189, 0.10)","rgba(71, 158, 245, 0.10)"),pane_background:X,pane_border:"none",pane_shadow:"none",density:"regular",font_family:'"Segoe UI Variable Text", "Segoe UI Variable", "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, "Helvetica Neue", sans-serif',palette:{primary:Q,on_primary:K,accent:Q,card_bg:K,text:Y,text_secondary:"#616161",divider:"#e0e0e0"}},card:{card_background:K,card_border_radius:8,card_border_color:"transparent",card_border_width:0,card_padding:16,card_shadow_enabled:!0,card_shadow_color:"rgba(0, 0, 0, 0.14)",card_shadow_horizontal:0,card_shadow_vertical:2,card_shadow_blur:4,card_shadow_spread:0},modules:{button:{style:"flat"},bar:{bar_style:"flat"},slider_control:{slider_style:"flat"},spinbox:{button_style:"flat",button_shape:"rounded"},popup:{trigger_button_style:"flat"},grid:{grid_style:"style_14"},navigation:{nav_style:"uc_docked"},area_summary:{style_preset:"iconic_soft",tile_border_radius:8},auto_entity_list:{row_style:"card"},unifi:{rack_style:"light"},activity_feed:{feed_card_style:"elevated"},tabs:{style:"simple"}},css:ie({card:K,layer:X,shadow8:"0 0 2px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.14)",focus:Y}),dark:{tokens:{shadow:"0 0 2px rgba(0, 0, 0, 0.24), 0 2px 4px rgba(0, 0, 0, 0.28)",page_background:re("#141414","rgba(71, 158, 245, 0.10)","rgba(15, 108, 189, 0.12)"),pane_background:ee,palette:{primary:Z,on_primary:"#061724",accent:Z,card_bg:$,text:te,text_secondary:"#adadad",divider:"#525252"}},card:{card_background:$,card_shadow_color:"rgba(0, 0, 0, 0.28)"},css:ie({card:$,layer:ee,shadow8:"0 0 2px rgba(0, 0, 0, 0.24), 0 4px 8px rgba(0, 0, 0, 0.28)",focus:te})}},ne=`${x("\n<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'>\n  <filter id='n' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>\n    <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' seed='4' stitchTiles='stitch'/>\n    <feColorMatrix type='matrix' values='1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 1'/>\n  </filter>\n  <rect width='100%' height='100%' filter='url(#n)' opacity='0.07'/>\n</svg>")} 0 0 / 180px 180px repeat fixed`,se={primary:"#1fd38a",onPrimary:"#03140b",gold:"#d9a93a",corner:"#d9a93a",iron:"#0c120f",pane:"#111a15",text:"#e4ede6",textSoft:"#9fb5a8",line:"rgba(31, 211, 138, 0.28)",paneLine:"rgba(31, 211, 138, 0.18)",paneLip:"rgba(217, 169, 58, 0.10)",edge:"rgba(31, 211, 138, 0.07)",glow:"0 0 0 1px rgba(217, 169, 58, 0.12), 0 0 28px rgba(31, 211, 138, 0.14), 0 14px 34px rgba(0, 0, 0, 0.6)",glowColor:"rgba(31, 211, 138, 0.16)",page:`${ne}, linear-gradient(rgba(2, 4, 3, 0.25), rgba(2, 4, 3, 0.25)) fixed, url("data:image/webp;base64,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") center / cover no-repeat fixed, #030504`},le=["left 6px top 6px","right 6px top 6px","left 6px bottom 6px","right 6px bottom 6px"],de=e=>{const t=(e=>[...le.flatMap(t=>[{img:`linear-gradient(${e.corner}, ${e.corner})`,pos:t,size:"14px 2px"},{img:`linear-gradient(${e.corner}, ${e.corner})`,pos:t,size:"2px 14px"}]),{img:`linear-gradient(180deg, ${e.edge}, transparent 38%)`,pos:"0 0",size:"100% 100%"}])(e);return{id:"doom",name:"Doom",version:3,author:"Ultra Card",description:"A citadel: gold deco corners and an emerald edge on every card, a stained-glass stone hall behind them, emerald controls and gold accents. Sunlit limestone in light mode, iron by night in dark mode.",icon:"mdi:shield-crown-outline",source:"builtin",tokens:{surface:"flat",radius:4,radius_sm:2,border_width:1,border_color:e.line,shadow:e.glow,page_background:e.page,pane_background:e.pane,pane_border:`1px solid ${e.paneLine}`,pane_shadow:`inset 0 1px 0 ${e.paneLip}`,density:"regular",font_family:'"Josefin Sans", "Futura", "Century Gothic", "Avenir Next", "Trebuchet MS", system-ui, sans-serif',palette:{primary:e.primary,on_primary:e.onPrimary,accent:e.gold,card_bg:e.iron,text:e.text,text_secondary:e.textSoft,divider:e.line}},card:{card_background:e.iron,card_border_radius:4,card_border_color:e.line,card_border_width:1,card_padding:18,card_shadow_enabled:!0,card_shadow_color:e.glowColor,card_shadow_horizontal:0,card_shadow_vertical:0,card_shadow_blur:28,card_shadow_spread:0},modules:{button:{style:"neon-glow"},bar:{bar_style:"neon-glow"},slider_control:{slider_style:"neon-glow"},spinbox:{button_style:"outline",button_shape:"square"},popup:{trigger_button_style:"neon-glow"},grid:{grid_style:"style_8"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"graph_glow",accent_color:e.primary,tile_border_radius:4},auto_entity_list:{row_style:"card"},unifi:{rack_style:"dark"},activity_feed:{feed_card_style:"outlined"},tabs:{style:"simple_2"}},css:`\n.card-container {\n  --secondary-background-color: ${e.pane};\n  --primary-background-color: ${e.pane};\n  --input-fill-color: ${e.pane};\n  --mdc-select-fill-color: ${e.pane};\n  --mdc-text-field-fill-color: ${e.pane};\n  --mdc-theme-surface: ${e.iron};\n  --uc-button-radius: 2px;\n  --uc-button-weight: 700;\n  letter-spacing: 0.03em;\n}\n[style*="--uc-design-surface"] {\n  background-color: ${e.pane};\n  background-image: none;\n  border: 1px solid ${e.paneLine};\n  box-shadow: inset 0 1px 0 ${e.paneLip};\n}\n/* Gold corners and a lit top edge laid over the card colour, so a colour\n   from the Design tab still shows through. A card background image or a\n   transparent card replaces them. */\n.card-container:not([style*="background-image"]):not([style*="transparent"]) {\n  background-image: ${t.map(e=>e.img).join(", ")} !important;\n  background-position: ${t.map(e=>e.pos).join(", ")} !important;\n  background-size: ${t.map(e=>e.size).join(", ")} !important;\n  background-repeat: no-repeat !important;\n}\n.card-container .ultra-button {\n  text-transform: uppercase;\n  letter-spacing: 0.12em;\n}\n`.trim()}},ce=P(de({primary:"#0b6b40",onPrimary:"#ffffff",gold:"#7d5c10",corner:"#b8892a",iron:"#f4f0e6",pane:"#e9e3d4",text:"#18201b",textSoft:"#45524a",line:"rgba(11, 107, 64, 0.32)",paneLine:"rgba(11, 107, 64, 0.2)",paneLip:"rgba(255, 255, 255, 0.7)",edge:"rgba(184, 137, 42, 0.10)",glow:"0 0 0 1px rgba(184, 137, 42, 0.18), 0 10px 28px rgba(40, 32, 12, 0.22)",glowColor:"rgba(40, 32, 12, 0.18)",page:`${ne}, linear-gradient(rgba(250, 246, 236, 0.18), rgba(250, 246, 236, 0.18)) fixed, url("data:image/webp;base64,UklGRpSFAABXRUJQVlA4IIiFAAAwJgadASoABVUDPmEskEWqtC+nKvScKoAMCWduCd4uX/857/cL/5uR02UxoYp92L/E2QBrn55f8xrv+j/5T9sudZzT+z/sH5b/2P7N+SZ6x/n/YD/XPhzty/YD8i7+T5qf2z/VdNf/n+lt+gf73qF/8/JJYzywEc+8vsI8W/Rn+r+V6SX/71l817cmjbucKTfvgP4N/9v3m9t3w3/s/cn0n/Ev9P///2vWV//90fqv//47v+xmC///Zf8A//9f2y9xS9p6o2b9hZyp1U3QwojRVDikIQcXOW88ufknib/SVcPvQyRMT3Xd/JvNCVWL8cdQjFOqFH+Wm6bkEx7xBEkCTf6NXDFgoIK4OZ81wsm0PPnctMnAPr7wHLzPZWuWaKDLfWfq7+6LMOShovUZfg2CPPq6qAbrnEh83hDqcEkUokFkV1w1er3LHcg5AGiu8DHSwu3hZsUmjkFTWLvq68qfoo8Vsko62JRygc9HJfGlWrNXq49Zam5caDFDDXwqEhIjtce85vxbjpSxOoZ9j8doXd9yXWqi7mtzoROWQj2R4gLTKTOYcDdMJd0d/6fCQdz+llJf96dh4Z3MXTwZn0ECOVxf0KRBFAAINsdc9yC3LSdnP9AYtEoQO3k78tM1FMC6hOUaHokgUdyXk5kWrXrQwMYyOogYQoLFQSTse+u1Z6f9jvX0qKIX96m1NOtlK4roxWEi7Ih7mi8otE0SXbmoIdf8oqYHwqxZ/pMjlk+ZgUmi8IhmoWuTNRzsJPzeLAH9dQwy+K+zTpQ1Z3KGlGAC5ITdsWhhksOwGvJba7iPOU+Jm24l51Te0h+Dbr1XoLeCK6vAjcdhiQlW65WtF9etpO6dqCsDcFMUkYNjZaFQlQumfD6r0zYHbLiMVwHTxtz+9LnNzLS7b/acgn0HW64+A7ghUnx55ZSZKqaK0x7rTzXkVDcOtLgK/YKEV3MUf217znFJAzUVFS4WylAWxHFqTy660dqpFs94MBUQddMPeqFand/2uMuaIDqvLJg+z3rBx3QzCUduMCRx/fuHzd4PZ+BbqLzg9Eoe6ggPL0879ohKVZD2O4D0vy8pWrHin3Y7OEVnYwuXfQld8BzoMvcP4MmhIEuXZEXvPSXexEOdESh8lOSl4GffjLaOV65gQix/ivk434QMMYS6Oi1D+EoSNHF0W+gIbOhKybyB9n2NkL8uhRQV+y6otAbtDj3bqT0aaLN48tb3ubk6F1iTJbmvXZjcoYv5pwezGSDTR/hMwtBEEZoqlXohgm8Os5Lb+qPiFWNjGEGmJcwufbeWICcv2Rab0NqH6AZz+2tTIlz34gO1QF26KdAZ0eJXnliQpGd3awCpRrYkhiS4Re3W14km+YUvFhTETmACr+AQb5+F66wC41Eumiqqw4VyaIfmlP7vjTXHwJIa6m6OqFjSg7jLZfYjix7QSq6IyWf1bIL6WBaGn5Qv3faMaPe4xR+bf9UJvT04mnYw2h8iOqMwbdBO2PP7t6+jJakKp/dSW5KIzcNFVElvs4S6uZMDxUNNePDKAIOiUi5mOse7b5w7axFXWmW3nQaY7fAypN1WhkreXH69tvB7vSjZ9HkRmB03iRweGniFi8o/ODe4rTmfVY3tvl7N+tkPJIvPseYoLH72eNRMpZwFpjzOojtBp/wqVD2rwzF92MmIeEcYyrLL+6M5TMcJHNlN8uctz5Kjy3trwOsTCSnvq1PXcpRX5QvkSiXAmEnPNTn6GUpNB5yFuIQcntRc6fSSucqBwZcdKhFGA7cB6g22jIOtPHXqhAN3U/DNHzkI0AJzQfmXpSueJRqyj07dapEJjFV6aGhLv70Fu2bdw3IvQVJrWIyWkzppTKpgGeslFXurZckq4qUodIbrIWZfO8GtATQhxJeDVN/TwartG4l7cqQ9mrnFpc+5KbZqErn200z9BxPml4LbR/jgiSm+Dxe5a0AiIpvlGfnrMvJhba3Dr6fPAa5HCJtiTkRL8/ujeR2kZiDVSBzUfVMUizcm0heUA2aqaDvSHwwe7h5Rg6QdHmqM9q+9Q0K4KjO9B9+fF4uKujMDAotF4t7p6PjSfGfCVQwbdcRQUKJJZqPDD0Z6Fynw+UYYOMg+o9heTryvkUgr5hcOew68XRATr1AjJWE3qjqVICjmeAbTOSa4/C1kOMf9uheR+XdG20Vp8E+v4M+3ntdL1kTUjHjLxIzJx2936hTEP9Oz/yMFk0urYM/VJvWWvdNDecaSMot8/t8l26kD3eccateiTHc6RzNPTFAmbz6+uMzMWKyQA7Xlf8+8qW6KuvpbxxoIHw7qyyw58XhoUcZf7oTX/JnBiB/3OPFX6fdIhgtZaOcApBUK2AYQhvIHThtewt66CSfIQlRBuTCI6+WvYJpTyslPqGii+c1kZoEY3n9ixZTFThRMNwpZtCmU7SvX7uwk/8tY+aacmghKMpMfBH8zZf8HfXVzmqssoLWjlJjDM+JHF5+tRBJGOlN6ifccWoOPGxyazymXZLR8E8KoyTHP6XQnvAF2r9RUtH6UtldaD7PTNz+d5thlfm51j7ucfiFqO9dG+iKJLn3pvxbUzrK0513oB7TT4OyIcfWLdSyXMW7GnqFMBn3zF3z1HYq08KR9jRtYtSXTb+zGc/bFvT/qmBtHNaPimFtJVpgCyvfT+o/xgoUTzQNykISkELyRQjaezI2of9DkdrPpc2eYv41sxkpepUHBTrzDEfeZdNaAQFKUIExZR6Zkxp/mwRzKTGWCE4BcavxHldMHo0Di8nU4zFVygPYOGU3SNkIW04Bn3SH+i+xRV2dH3NoGiVKmschaw3bmjJk2mFiiKIxxdecxGhFWI2xvXiz8+IRWN+4uCzOqIJZJ4iwlOLT8n9oMmtKgY28C0wCLxTsFKeDpAZwRTZBMhjxr462sWeKhVxXU8qedaRpYmB5D4nM17zJ4Z5P1qWe56659FNxq7LGRLj8oy4scdpXogg/MFulh3ahl9/nmTaviYAHxtWH40KyHoNeFn4uvVNzoTAkfvBC07ri1HuPh3rXz6n1pNS4PxgrlIqdoAZ3jcIHq2OhL0cJ4ml0S8BK3l7pqacEEonriC9bnh2jzGP+4GcLNb4xUugZMVMxA/HqvRmJzsGQs4V05guB/MSKuKUZ55zcyPBgVACplVcK1r88l3PpOtIrQDIeENhOMR5hA3VZrH+FGqTpmXGfWvA9sppgGuwDDgdCNCBkw8TiQE97fXBabPCzJpDSY9xLOo3V0D6gjMJP/gQWjd/1/vjqDGM/vitZ2XCT60C606kpoqSNtJWGgvIzTsPvEX9SNkXA2ZZtmJQygiE97Nnim6iusmVOfcpuqFpeiMcaXlSp/ciUJUr7qQLDnxrd/h0qFR4Cg6MtSvkJ01nH9e0+pglJnODy9zEtaUgI9PBovzKmq2GFf1vuChTMJSqWJjz5xXIlNz0U9m39vnUcqtJshs2cz9nw27V4kpQ1TPmpHJ9eTuGu4XKirYv/JIk/bKGkJ3h/0WInRPionCovAnIwF/H7rl0/CVuSemdlwXmStojwbs11mlgvrmhbaeMiCrkCMZZdL0WSt0GISQMxGJIhb7e4yriz1ISA0n2Ia1nQs7UKdbnRDd2eIC3Scpa0vSSkQaaQjllw22xO7Y0uLXccNjY07olNsTHewmsvEVnIqkNujz3LvIe/Ick9qqRpZdMVkmN53Fq4hxleA3qHRepOemLkpMTtSyW8CKS+JB1TzvqB9++XzkSJiygz5N7qQDxmKMcyjlGP6XmICgAIrNUCyEZZE3yo+97FjYedUpEVN/+WOlF/o8uLNA9Kw8ecq35lrVTM7wIkFXT3DY3r2rVDALOzi9Ekn+gkSkay8dKpwrbDg+roWlLUYB1jwV6NisfdkaSBQBGZWOCwGFB8Wj6F68eJ9T0JT1M/QHeNWIMBf1Lvb06ihtOVsJT9NhJXOFPBcEjR7tNmrXPrhKhOkXZo5ebTAqVnrCuERADUuXQn7woa0WomUxQ+4lCtUqWOVj9a4r20cffSbeyJE8JAFWUg7/L/stkpbH0B1CLCIl48wVkKvUZmspnj2CZrJX0ScFBry6ppbQDf++Xf7lQDmRcXkLoW90rBIzPofd8hP5wxf3hBef8o5IHIv4GG/pqcpRGz1F3xm5SPgghNcx3/2i8Uf11kSr8jbU7dQT6yfvhjuigXXOjGueDDQt17/ixvcIrbaCdS/sYOzXv7P+d3nXX/LmKdMilKxRXKYScpe3claF4WmGjtce0z6hD7giLOFbshKLg45yL19fSil7JamVX8Blphk1/ExM/uPSvf0RwPjMIXk8QkzAMgZeuDyIT2dibJlJhyPOt9gNP5dA/AtaF//uj8YcisIIC3CBXW4yj9gO7eV8q8oqirlY/TgZb61kzIAK3/Y2HFSqHyXnAmfgD1qj3hKkIBlfVsmxMyexTZ8omUv4lqJXyqJLLT29d7+PmJY4xhm617VxHLI7Bgs5xk2N4InzuM2OXptlhhhj9sQ1DJmK0ZMxGggOPKMQ/Yy52mM9YOIgubv4wB1xod9vqlBSBJSFW4YrdObgHRgWwj2zfI9h/LMcUbBs6+36CPt4y2Fm69gzu/606siZZKawQADCPQimIsVX042Sa1WF+2LSWnqAn6Ocsc4YPcQxiDVXcHAsCYoAKEfb90LzDO2QGNBl5MM1bvl8AtaefECwASFTyJgAgWVs5tifGUR+ALqu0nThAkPfH+9gb7CCmPFo9pvquvYW+wXqmFHJ6ZczzMvT6YZ9XFmFMj9ari1aPGa5o+MZ5RlTocfZUJSwbMb+FqsR1S+rvFY0QJoBixOVYs+cRE6/V5xPbKJYhoE0foloCV3wH5CmGS+YfL6THgYgLIMFCWlQR0FIM7o1bxRjsF1ySNFzfSyqpxTa1CEG2aOMgkvLSwNFFEUEpL18g49s1KzvQioO8eD5u+NqH5og2BV1lIs4VqFZYNdaFSmWqtrhud237VyRWGehRbQTuB/Pt5ARNxO9vtefe+pKqRjn6StQrBZc77zreNe0kfOP29YRWKPxnwPCKhZfrgxWppOmWwdxUpsbzSU5mM/qMAh69taZ5ls1F56vDNWKAbkNXPQqA79HDuJIBAu3vDl/BfCNVHdmM2z5E77jcxziz5SKWfqSWI/Lppf436YTBoVtKcWJzkojSOJlTY0IN7BCx/ywQv00++3cR4FpEipFu6Ii+bKcco859LpA9mj60cqzQSkLtXJuSjZoUU/9irZFc0sW/TYWQIcBx8YSa/5DPwwAXdsw8F+c6pNYAcGg2FltEiZPROktIWWd8gSdpEaTFxEkbXXgUOYx1nzLNjPsYxXw1QtZgPRi45HMiKEYf4VGowJfxLAoqNtR9C8c4shXAaRjrkxTQ9/+iKA5tZ606GickzuY1bJVQvnNOesbMQSC5V0Em5FfbX3QVXLxuKqM2Nzk/AMyho3ueYm6QofCX9XXzS4igzXGTKv5yD2rIulF6usSAPNJrVxcWQlwiSpHXm9owdqAxjB8+CEGFNbO1181mL1Mcbr6TH2a26TgdS59QwlGe1Iuxdd/8te3zMLGeTdqGFS4x4bTwVOMT1O92MUNPEgpC1FWmOvORLfemF1hQU9j0/Ip1pUhGOdlpb4lZyTpqAgLJo0zT7njfhk+4XfAKUMPElVnlwe4Ysq50td6hDPxlK8YJFDPzVI0FfchN0z7A9WkSoxc7+XB4wRVRTLts6bXpki3S7q8Bvvzc3DXxXsIycvQR5W7HeatALGx+RzhiSCQDoVgWObHoCMKhfmR4vs2OCYj9LlmVaMEpc1HeAj+d9PUccwEl/NWdsNdASQI+IuP7YYGaq7EtUM09/BPeTvvco7dUcMB4uFurlrh/hQM+qyv3fKG/P9m+1HTqftRcba0mVmXWZ7Ond9I51I9iatlwwH1a0gP64WoIxQH3GHpQvg8KndVNkHSCmNzjeTzkp13SmAxT6AN5Tqox0gHy6H/WpobBQNuBpVdNjXPpADtw6o0mxcdApRiq0eU4As7HS5e/PiX/5C20nplmQjv1fQbSNaaL/hR3rYYlNzEXM5pKLX2vmingcIleY2jJoV9vBbLt1RGXmcv44WZIYrYaic4dGGZ+IB+34cGVuaNchgqh4fGbi+2FOgifMmTx81eUaNtydhywpUIFiCiysWHXF5uHjbQFA0gtvjmpANcLld4Ay5rT2ns9iy54cYvbMSpSOlPtz+2QrLbzlVeK0HYIQLifqWTx7LJnJL8SHrROaHXsw3Fm/VPgdt0jlk5o+BjxsRn9D0EEKegHfwRC/11JVMVgRUl6xiHxBX7Jynk/8wdLUTKcDp8+Liiw2+7zWmdOCxZ8mqjTL1VAHiEyVEzK6TBVaeKkktfHiplabboEUrfBMgvJ3JxK6YHJ5OoJEBdsQulaVpaF4rJHKlRrXt/lz/RL4WiKpeb47l+cOC3jWU6EEFzOpPbQAHsjEoKL/Pv9uFvFxkgKAfr9nYp/VOCTleiL5fLlR3yfTpFBEt413izKsgVNIluVJAGmX9y4dexd0dSqUKVhmzeFmSk6cuIF9Jw5J+YpAPz8Q5i0iZpReWgXGbNtb0pwx8Jk362L7gMX2/1KICHH/0qTkXXnlLX6vQ/JevATzOlAWhBCBWsFxDmgLQ2KvqFuBSfhT2yHIJiapAI4zb0P3zLbWvt6oVKMJeFq0IiamqqM6MPLonUgeijGrfWP/iTiNrzcufMnBD0EK5hv9VsHpnCiO3idt8+hSD3sKbnfKWKfhTTtC+N3bfEAdVO+z/CN5ivwVR4ricrcFSyfIFWXy+k3Qjboi5g68hTmME2eZpGbpYQLJlFzCwP257tDQGyjYaDnAiVtRERYeXr6VPnpYFfXpsVrN7IDBnaJeULt9cfjnYZDep7RkDPh0nch14Ijo+HJ26/JajQMSDBinQ/6DPo6D8Qc/wVFIgdbIC4yIY7UTV9FOYI2TRj3zT1Ze5Gb3mMoy5+lYr9/cWiUrdio1o7zJ3ikS7dpudozquw9Jm4BBspQbLrpgHclgw5SG/6566PYUch5MsODRv+1dIph6jo3nAVZY7JRwXLjRdCl/+s1bLrGCVgjMwXsbgP7ZvBgAa5la4kN5CoV8dKC67XQCO5tiHzW7jVYICKd4DjxQmnRf5JPN2ohtVzMac2T7+S6mQsbiSVpHld2QK/w7u7TIDySB/5KqmFX2GttBDU+0gJfR7ZK2iZz3jnwjyueOr8RNSLoSyvPyiqCrW2KTv2t43OS8tmyisPEvGO2RlQ+dhWt9mCehcH32HJdYC5pk0FPGprO9BgGSMShzntYennEssNDTeZnZIbtanNy3yv8A5pkdu52hqKp4n7L2+8eDM7M4L6c4qtg52lmq9eWqQ4IehQq9nsg+3zx2DdwqpnrNwUdUIkcPWEHcsshJd/ZvAjqs+5UluZ2mz9eqDhkpPqrAcv3EIhIl3LUk2tPD7q4dg+Bk67YhaqwKGRRG7jNPXafb7Dg8L9wFfxR3l8Q6V7dqBtUtVtcjMrJZ9wf5oblhnoyWnCalRm0Irr3qjregNcG2FlgmJohRJeiD7cr+uBxUi/1Z63oh/bVj/5CjTc6eZrIEMpHLHmaLcg8OzzPBtpJNAOeRQ8zJZjQVhip8eFJRRJ5hrFLgseArvujix6tWwRB+2DiFxRIaTmAP7OOIboiDpunox89qHeVnn75DyVPvZfNG3pDarC7m5e9gtrRB8OBzPeuaitlnJPxl155KrowMasQ9AigBpIC/c0aOnnfbiDBIq/xK2QqbOTdJ1z2f9Gm4AoEZPm6EXhiOmNkNRu3EtNDhpk3VYRFIB+fp3H98wTnhsIBGDr9ofoBTLbHiofnB2Brd4NELbcSbCH8Th4gW8BpbhQlTOJMLo0OamAuguAZhH2ToUauUc9lSwM+fsNFZ/aYGb0hgmcdf1Tk6OkSSaq6CMAuYmOnX4voFOaVTf1rviD00ZQtNR7GO6yhbjexal1ZdmPj4L4SnnCxrzbsraD3co3UG85wxUfOzzbvmZbe8bvyeSUVGHJCBqR+fFvSbaNlLWC5Ujn+6rYAaJNSH7mbdp3UtDOP4RcNuvONSxnncfD3pAqx4QomhJPhH/vErn40QGK5KG6M/SFIhGb4er7kU3DahbtLy3NjQMOD8lolkzArDZq7YneX0viqkJ5EwsTsiXdSXTY0d3ryU7HVEWibYvulcu6Zz25akOmxZs1dK5tlelcxAWmLEZ+YUyWuwKwJLErkRE06iYlWC+MSv4OI4qmRBZ6IF16Z/7C/C/Fppatwx82iW3+wYEYotFHnKjFg3UN+BljZTXRT3aj9K3E/eZYW4g/HYfFWBid0gp+nu+etXn0PpO3A7MzFKM+lAfASEyoANDvPZ2vWbmTbRKLFT+cZuPRPYtIstSbGYzc/mRvy7wxi7eSGWC4fPQ9XEnPtbX9MaQaGlzJveIlM0HQw2Q42FblttTdjivg9L7n+4lkVcFkRJEmqy3eXzVGzoPerMjN+yZc8KGl5O4igUzz0cjf5/wHOHA9olDGafQAmECkEiv2DHJCyi/cQIOFiZCa8A39wQYiekakOJBlr6YBTjRvFW7DZtpoUeu6WJ6PlSWG2sfdF4RAACFcqUx/EyPVvydsvGhVw50hJZado4zOqD10fqiMecodsgnwBraRoS+uK6g8SnMKJiUpjLXkmQxFkQB+6iWKSlNdnNRGKToYDaEMcXFxRco2WRWd6WnmPIUJWLmxCUisgWj2tN2O49uG9wm+wAfgIOazefJhgRuohIOXKCQxzMa7R3J8HFVTlBk8m2z0IfM8s1/kmf5YD8LoubV1ndemkOdL8mrFk0QX7/wn83rlwCBs60LnZpqZHCW8fIiU6KNpq+hxzuKX8bsOPYlTCRgtxfyZ2YNX6odcV7Uk+V+cNTKoBEOocmW3myrU4IxA4RMb78P0L3dig3eUlDAvuzSw/3XM3rgXEfBQsNqhTZs/nqmhfSzRSsLeIr4zOCRwVihT0ds5PC4gqAVnMuU9eRwflkN4n0nZIlM5pRxrxdt/3vaCgl6GdnxE8Bn2NtE3xvibCDHYb44KHIQ/CVN9DBXPJYtuX8r1SGzxe6S2AzYDDzDm+74qWWQZRC3uSLuXygCu+oRCxXOet7nDG1w378iaUJ93tzK6VtEDsWHhfbDQ5895xAmi3AyQohAfMquJXbR9JJu8f7VOeRI/VNt//scsZ2El4gd9MOwlpzHnjnP1YgkY5U3TxgKgmbhPzZuaulhYRkfptlwGC3ZRd+yc2C00fzlpTBJGfjAChPryI1nYKuttT8iATYaQXHEaOD00fOhQrKOnh+aYUGtNVTaUFALlgHVwHgYxT/c+5krip0+T051Up4oZgPLMJ8r/6+MHh1qOZ6AnV2pgo1TOz5PLIpsV2gKad0LD32xwLIIS7K84oq/aUUY2O0L5YJ5eSy790RuflvkFzk4TPoDBi2snxUWChJpt9EBN6Vj4f/EzmRHPNivh6pYkm4cm7nvGHUoYKdSWBteYUUtAsFHs3PWxnhanj+ujYGaqI9JQnly8qE/dt129gwujU2nXALn1Yot0rJ9Lse6+lfCw8OjioewqnHbvbO7ZZz0eyqdHGBzEro7VkXGJtAUaUMTNfJBLpC4vq7eCi6e3affI8leyzdNW/tgo0+44VaEltt7cIFS69mtgZUWbGNHzR9cvhs9na55fj3GwC5dRLvs0DPDMbxvB5JMXLtibQQeVRICTHlA/JwimFtws5A7BIievuY3BEfWbyCSJ2uIgdn58v4COdmC/AOxqGIgPLapjMl6V36kk2Di1QCnNPwzVEC14RoGxUJ8aurdtlDLw4ENry2bR5kyUcgVv8Gzz6zmC688cXSN8R8ZTsmweWj9RUjh2WP0+izehQAhQjUfQF7PMzJBaQbQq+PsBiKmuftcDBxiEwitfzS904kRT3yUwWL7Y09YK6R/5QV+2cHv/okgEIQLv1r1jmy0qNV/q6e1YHmqkR1srd82pdM4N9QeW4glboRT1SAcV1IzXTmrZqjn7igOH/ai3bNNi8O60s2VUrrM8dBv/AQZEOqHo8YJZSbU5C5/P5Pmx0bIM6To1YH97G3kXuj2bPekKoqU7S19xWffzI7wN6kN7dnH/WOR/ikEKi/zE6Wygwo5JEN5osRNQSzN57INbXuKLA3MNJTOHGQTSmDk/dHncJa/JBowQKseqRwuKTs+v3BUtEi1R40H7jtrr3iPEfYcvY5NH6VFSy6fGGMyNRY89MfCzR8QnWWCNNn9Gj+ohqu58zM2hrl5lbknK9MEomZnsI8tbyCiz6bD57mD6T2wqAje2XOVIXif8whc10DCy2uiCiTn+g/R3h0Kt8Me8rcq4JBy1D+6IpMdFEnWo7IPxOaqEd+w3QfAXsMi4y7wxLBKJwbj26hDVG9SHBfwlRh8ZOKPMCEQNXOvoZdlPLBP//lFky20HZZzGtAFJ2jK2x9RonAG3BNcjZvqWiZc7GKDx7tf5uXPUVvy/aql13jHRnW7vdH+1o7F35Qj/o3ZCz7nhtzediPW6bDSsjOXt8vorKdsjkg6M/GcqV3apwKJs5RyQTj5WpTzLjiF6ReeBt3Ri5x2qXwC6pPycECF4+PYBIlpK/6aWyAS59JyKZM5xN+Grv2SQyN74DNjQVUL1U7MM+QsnXQKYHluQTOcPVOmeMi5unPNsmQNzJ/Ps00socoIv5/wVOkqxvUGdsEIqwDwLrAgyoXxf+igPo4NPSSg4Iwj0Q+3QAHoFh20MXMxCknjxv71wzJA0WHscO1yI/QXFKV7pULA6B8PzEwTJtHVICK4GNb8Cl/5wojHfNCLClk6mr5bW9LZqRTTV6+fV6DELQB9rx/b5AXt3FS80X+WogZ5O7+oMK5KsAWbbFGfgs3U4UXQAQQ/2szZtL8gA+IxAK2v+EQiEh2pk0G49IiLTwvtgjIgWvD6lsmnFw37y6JVMOkaAEAivSUm2pXR4SDpTKtiQBDjnqVVekSSZJve0KyIri7UYHPhxuWAzZU03iWLzvUVNrEI+gLZYpKXJ/+Pg67NqQOfcCQ/GeXLiI23Jwyry1cnUhiMXVkI+kzeMdnDBJ1pllXJO5Z7W3mSZwQtLoVkvfiDbtbALA8z0mrd+Bx4ftSq2zd8KirMUzb8H6pwBfdicQTw1epfSr5UfDGyESBZ289E00Zm9Rp2Wwlk4Gs1Xa+irOsy/3RthBUmYBE5v8lRkn9keIw881YKgGnxDk7Tx15L012uWy7XKdUxebg5Skcm4SlX5pRMGb1tAfpgSaEbTLpspBgU6SsTKXnnMwKUGtFPEXWhhVNCtvgtEQ2rJXbxjU9ob6GSVCgQY+xhpd2wFZuBvs8bVdtxfH+EOX+TVerUuPkonDmT6caL6eMcnkqpDeLLE78h+UVKL41I5h4Ef3P5xKoKoGDs3KT+oHtGHLfyaT9wXGlWjgmKomlJijFB9mrdRzWM1D+B6SQbM6H3/RsK1FeaROAHfLSYM/VQXwzw9XbVsII2YV/bXFJPsjsPlJobAOiKmoF3ZgT17rx83jNroNCajZUorqoZkcmEe6XhMEfYlsKokU65FM2or212Tn4TwgS0eBiTGW3LfBOlTMR/G/SbCi+uYOzLpYcu6POT4ZFkjzWKMxy86JhoxpMdNYCVMvZCQlc13vOr+bXzesOV1alYHZWV2hIpKbadMXfpu9Q0scLuX0ndnH+BmVT6kfNVtLP+zQ9+5SvC/eZiWILDcOG6iGBds1qTpT6H6j5C9g+tXSdlFoE/gbnqFhjmnI/ApTv8KMVL4cj/4IqVPEMhFrEXmyBshnrAGZ2nZWlX+NSi02zuZp0fxOCKbZtvfJ5ppWiVcJpiWobA6EckWKkbrzOYTx5eOEyV+33xD/7KEMRhRPG2nc6hYFO2lzb6K+NEmj7F/fO1pDMb5wevSjHkXehxPUZF64Z4YjBpRRL3HHGQPMCZly1uVtjfolAm1vLra2jhj4xxCzQXK0RWDHlPFPcneBsYAczpFSkO14gE6JbRdTpa39K5YGF8KDd/JI9xdpKrqn5KOZYGUTknb5iJ3u3hDr2CwitsaTHyeSaRFWRrksJYU/E/qD6wwKNvV5iHLoSKTIqM+T9SiR4I9qfilMwkCIPPSdo5J/l0SETNncd8UQ2W6AXdyUTVk4G7aBQWSoZTgb7mPTmYMSwF8scrSIPaciYkUZQ8vaHZoHjR3r8aYsuelCsaifCbR0CNwNhOP354Wfcci7/2Xk5pu2BbkGYdtZJvLXsrBTr/U65GfAJwUSV6fX2ueiGeB26rIPnvSdOYiyCeodnbD27d0iD1h4Alvfrd1A9ZdOOlXjaySAHpvzOeDcSh9lYj/7DzSxzQEiOU34TVPuvBTiB6GotfNDVizXUKLWKiKcl7912+p7Ceiv57IlnTwMdLmle+cPVcNue2nLDxDSbU57V2pp7ORfnK4WDpogu60D0J0sB1t3AJX6vbQlwyP9qV6MKkED04QfL3u95UeDeXMzevl4BIwuA9JaV01YNs6e1hE1cbJo9AxtlZ/2Cp3Lg8q9zrR8LbmeZbj/9FEAOWeFpJ95TyZHqt2zj5Y9g4Ksd+emyBKvvYD/2CRs6mWlFjLjONHpOcMvRsCVVzCXQuqsJ9comrdfBPpbj+sFn6n8NaFrdedGpjLviOTcf/DHVnPAsipdJQZ8Ejf5HcRF/e72jwI7axT78ecm2h2HF57jZ7UDnaU/6fCvkQ98TpJRerWsje2PaeZjtaOmfImuEJvems3JlQIYyP4Mm4u0xI8o2iSiaMCQgaN3R71403bcCggXuHupbRz6dPRdebn6/Q+ughHd60npDE649DD0TOWII9eIwBuoVkhBWCN9GWiGQprCTgRjR+KQbQxHN/bJD1vOIf6muqGHf1Tti5Xgj+05rdvRnVYDrueEkOP7V7EoraSFF3lFd8aByX7BhbMubvwnGNYrs+V6vcSh/qHCN6pwh7ghW/g63Js0wZYB9w7xAWHmMUQKYMOVIM8+QfmvvDnBVQFOEtFk5PtBikRKvxY3DLhkK4IWrn8K4Xm4aepv/H9jX2orwHi1PXHXGUqABdCvZEmHR2tP8L02gxO/lnyZjRnx5Gh0wnXi877Q/VsCXPNQbdI94X5zQ5xwbgP5SJTuaMG0sm4NvQJRDTh8c9xD3//E5yY53t0T+1OM/Z8H3Q9kdMPGjgsoj+VB4hBU74rVr4MDQovIHiUUMNAwItKZhvFamch9RR8BuNZ1bwLiO18sB4yU4ZKv1KEAH5PQB2AAvrdMIZRjWfzj5qLPBXMc5lzulQHbUSSrbUI9U+wBzQNp2b+RdjhsGzzfpo/st20zj8n1Q8vWy0BjKAX2g/O0tn8T1j/V+ke4NP4cZWnrOw/rg6H7qONW9yKmfPQRdpcFhkPCNoPNDd9zB95VBGeACpa7YKbXM7LieFJUj/F5NsCdGx1uxhrfvwvjNj4+6AGEuE60OLlzU7c/pX55KR71reNvsXzSjQeyT4v7lfLKk5opWKIl+cUh6Mw/10fUoZYKjzSHFiUWrz1IGKjDMCRq44vtv72cyv8o32wKYpXJ9Hs9vfPadAcNOijB5pzeDznNJRmWnteMn+0yklALaSVemFx4OQSjw7VGuKngJFLJ5wp8CvPVjZbIdMOV1+1+CnjGY46dLUZzLk/aNWFeqwVCtJnWJp3JSo0ajN4npFlLgmxrisrSjz2Fs7dK8k+7CV7MPrctM+n6CT+BsCOqDsxGNk1IjvwI4Y23PmViiN2Lb2EMFHch1fu5NgZrTM6152pjtQ3HMwthDQ3DPXYGlzguifnCT72WoM3LXm/ehMQFEr6i/ZPWCDBffYNjSb6mQFZjK/DZKeYznEsTrzTA2beWoxhVJIkaZOYPlXwsbEWeRPLURcI/kONG+urDehm5ajzPwM2l5eJKm2glm2CfdApAH1S+IQtHkiHbKbhiyslsctf8yzXFPd4T6rxJLH5InxEoLAcS9t7+zkLs98IF4WA2gsa9lRw/uySUX3goXmIvC74LJm9Q2bP4F6du4LU5F4jeUaFG0cH4PYdCySh6q7S5FeAA3b+6w4Jwl+/xZJtffiuPRNtZ8xWoPpdymN0xBsA3eqgmtBWyWRMS0cRgpG82zVWTP5ZHSmGYVMFsphvV4K0BKwUbQY6SFvTY+fTRN0/bbSyWZiBgA8XNNkZBP8z7DwGxlo4Kd0gjSgvOGP0Fs8WsFs3ec6Q/VhKe7w0X+lnZ8MY81xyjDziuv0eJvZhwXadDmbiywakpEmWHO0+GP311rw14Drr4Jvmn/xHm6kTkbk9+wz34yM8SKCZqt1I05kiLIuTeAid9x+yx+fZOxBV1kh8kVk0Im014cTbnjuipIaTM3q50Xldv5IRFHAeheHr6LgzgYNlDtiD2IsWDxutIxWJr4+uajgUwvh/p4I3/SIJyPqOLfSLcNjoJbkU6+6K4o0THoiJnYsry5Z9WsgDPQTk/1VqRITsLSyITWhVD/6f6RpBs2H9lkE3qYystXLeJvUbfrq3sELkcRW4Tc7Uy0a5ku+ZHcJ6EfePojEGkqCV6N7jbrsRiibrmopV5ARRXLEElPr56+7YyZLSoKEQ1KwS5XQZoyEqXcfG4rNNU8dZMM4XYef4EOYB6dFcRtvMIvIisprB+xPE1vOtrazBKFFHXrN+FLcKzbGlvzf9IciCqIXQ6N1/Iw1OdmSbFW3XBjDY0k6tTWv1yabWaWFCBlnuP0jMwvvp1RMMkf+Gkdx1+jfce0nQfxWeRpXBRale3XCqwvhk2R8gVWC8CNuTpyqqLqEW/NV2y/taRTJtaX5js2H0fESi+uvwSS2YcI95irhZQSx5ZaqJ11ys3PFTitTnoPWzo8FNUk63DwRoALh6zoEIwE8D7XN04Q2btm3hX9rMTBINaR8/cj5n56jHh5tbrRa0gnFnsfDnpoFqBwuOXMOh/gK7g39cGdqXq/RPHqmxC8EwkSe1A95Je4+XWkTjc84dhInr/XdflCb0ZyOiIHCx69jeSyy0N697YR2OvPZVt4bDkImLsQ3Qptkjuh6ZkaPeZ0sqYs1ndhFj/yG1LnxYh4Yt3gTHdnNiURvhvE49dQ0yZuKz2eidCivL2EhhdEkrpT2aI14w1K0/6YC3e/CIHSjdThbsKLVh/7dWiXouGCvEoB17P9xcZI8fcb+1/XhwRkF402m3Yp/tcwTZD98jiCjdD+etBGz/761sVlLOHPPjXX1/RFUPbfWG1trAXfBKIfN81N0zUB8PyHNYvMh5ZVH4I2IelRh++lHeUnwKZNaWL43pD0169Z8UWJrTuKjC4cfviJiWcFBl7mhua/o9Slaq+49Orf0nsoZrtzcInYMahEGtpc2gN1kPFjiU593t0QPbzo+4W20DqdHIUsL1wiwSVqu47S2nrgAggV4Vl2ez+PmzXyMO8CCXHLWA3YuDZX2Q61B/sOKWs+7sREHQm4bLgsbmsdbDU/YapBXvzmqa6bKibW4d0ZpiAL5+7fhT2yIbD5EvgEL+Oo8qASzyJKmDPHEh2lePsls0ZcYphpKe5Vjs9+MQBIXmOJEgizodAys29FWOB51j3G7mIvCHB7JQQB52Ww6Z9gZ0d1nSg6K3hk8sDDM66zYgQMpyD5fBOEyU6x2HCKLIOPHXWfJ0whhPP5ZYtE7Vwz97E2jKYcHaUo1BB4HST+c7fSzb/OBw5StGH49cotxw9AotCEKG30yXtP9dHsS24AaVNrLpaKm4ExkvNrfo+wuV493PM36F/lqJ24kBt+OOq3RQeuszKTgs64uluJ5r7TuOTSuj5C3RxR3RZ7gHttfMtmRX/F6SHzw3jM0ne4HQV+tt6MgzlhIXNwpw9NIR1W1gnANOuGb/fvBCIxNEdEFY2u4TDVe26nANeCZXttv/IR1CIQW9dxisvquTXsUxDNJouvIDlcZXaLLgtbeNfHSXSAOGDlxLf0weHi7u5ZpGPpVL8A5P2BOvBA6lZNfz/PvCyfnMTK+/5gV4p/vnunN/Zp2bl1eFDFCVmzFOTYbJ24KamFB/ZGlyNQuCWTuDdFB621MnhKLLuVdL1QM3xNOW1eLVSWmvhTeuEZblmpsVv/2zJfkbNtieByRxGWN0KrDnHyouDGKT5/00LFfMcggGkgpalk5feeoOA2VytoXGtH1wVSI7KmOvl7QZqIRlVrtF6jRkZpyEy3PHSAvOk+HJ2eKpzJTqbsmlvNamTPG8ML3Cbx5WfhtJYaBTkc8IHm6BZttckQp5yoM9Mi+LHyG/nrnzWlD1Ud468whr5A7ShMuMb3IIIR81NCPOgn7U7G7nxpWa/1NeaK0Patc9pRGbPBY5XbCTtrgl4SrrbUFs4EhEwf5Aoxfh1ADvkBvZG7Eoqoe8dPk0LrYPWno314xcnNE/lplzKS6xgxXriznl1ueodCgLFpJlfpUoxmqRp19dReC4bVltrSWTAL86r6bPm53JkTc42/2iqGGzeLSFIaKGOGbvoUwvqBLouSuvUtq7XrejE1DfiHzkfHRGxm0JS4yjwMO+RyeyqJ5uZhNyvAJcFH+AImwDgqKI9wNA1PuaLItzFvsWuLS5RTkHBjMQxqJYdaACTghXghDt5e5956LBC/VOlWq+WLd+oOgZuVZfhaW0d+3y/xBt4AKLAGw5RUz+VsGKUo8awcaltbzxKW7cTmZUiNsChDha4tx9CJAi6f5afxyMPNrd9dL7D9EvMNqss/H23XdWIK8aq7MKgSZMrHNW3RQuOevgjMkJaSReEArD4P8tgKPBlcuh1wIgewRcxOFluFVFNhC32IEPfXr/amHqoPetotS9sVEsT71F+VXbpHojbRcAAD4DVZHqQOKP69di9Lbi8GsRI6yAPsPZ+4MYWMOWyrbTmfZZW1l0YxASBqwh3vZ0p9JOBy6r5BFwuoe+ixqAsK7C2R5KgJ+5Z+XIRAywSXzGUTP3DmSHfSMrgKF9GYU/LXNLdYgLnwnzR6lzlWm2vn15dFWb7IznblNDpOA5BHMBOOSWwwIfE8Tkf2wjzJHe2OTWLq6y5Dvt3NWfbon5KsrWmsIgr26kfh7dkqYgxV45Huonqsn0l4MOqEWbp0Dh3U3DHXNnaG2PxmN5R27l0CD91iTwyllrJcp0vlW48r0cjIljlueFpPmnjdnGyKMPmLRFn96C1knRdaMxnw+VoRiIEsFe91yR8vgMRjbO274SbxdFKMBMpEJMeqXLf0wZvLsUz9GBCyEkyyu6IXvVL50+qOoceWTnHBPDK9eqG1mXdFLHsBHP33JT8pzIOeGNvtTE/bVMPVPA6ujNn396TxrY8jjtRm34E1Sip3Fr1zBaS2rvc52Djuv3OJrAAQJiJZ8tuRJr/b39DYBK4FFWWfBzw5ySMmWerMAdpyv7eF10g3gVP4nrqbmAb+s4+28CMCLJIDS0b9HJ6zBLuqXaCCqmY03kK69DH9GgJrLk+nLifYtLrXQ5BH0RXP2i+whfbAS8n+uzvza9JZRrJsU6CUWHjQwnK8Xdz/aqOue79GQXXaiv9jQA4GJRkxDxcBQ+Lz+ypstwng7+lHhjf6LdfJrEfBUXfRAu/8NVXsTVStoxHBvnSfe/kryXsiI2JKyX6f//MqZvM18lo1Ev6fRZ/GXQiTzh+NpBV+Jfb1Y91O/Eynkj1IFQRKIYlfmTYHCc8BDRxsm1MFCP/pAxYBtoy1+bUTuf4rSZbHbEOzoqoDmMXoTAQH/2/9Ns38YhRHRbqKSwzyxwd1X2Oh4TaSxpW/dxlvzRtI920H+AgrEmlqTXursYF0lSIoJ7Lfzqtq7jX7OAFjwzxe/CDPkJdCKM8ECrK2Ch24xzLP1ZiI0KfwT4sTfjyV4Js9kv4LM+3kgNs+JJR3K96MvWKeJtkw1LErPY0tREy57J/eYRMMiZ4a2esr+xXG9v1lLgB87P9ZGl3/q8FovPHMdSVtddj1Xn+YfuEYWAqP6t+VIWoPUaSEobc1I9OXdlsn5fQZ/Id9kmWD/wcLACK1aPSZAt+Uzs3FhLBHpv6LOKwbB+QEZK5u6tbmlhh4OmDlrMZevVMfcLMmK+GqgwYDllSeJeBFg45nPNGiL8dEMMwD3my9aELLhAo0V/d4q9IwKm+sn6RcwMDoT6CB5fypCLdKRJ3Uq/hQmMMACCGI8X9rHQQgrg9cje35uNgBWc/cpR2KwhocYBTvvPX4TcTE/BSgduCjt/PWLvC7xb1w/+eqBXMkp68zcgo3CKRu9a8yry/Xv/YO0OBOnwmRzlHxq5YEwzjWTngz7Iy0R1FuCZUuurFb4ZCTCj6tHGI0HTTsc3ZmYYbimItpa97rIN/gQNb6JEV81t6Qvx9echosHovofZxgKrRyzlUkaTzgEMtgo/QugUcnLp8V1DydXyQg7DF2wCfUlyruvvTGfO9kmzXQCuw3r0OG/YBixNTXz9RuQEQvyYZRpCc16p4anvVKSErKZW4eldxFTTV2Cte2cv6FeNsJ1W+YYxSbHf0aNO+KcE7h7frX/X1HViNtYhOaX8zbPiN67z6bhpBfHzvR7rs+XJiCofMmVepZLDAnWzfp1j3C+XVVekd85C0g8ZK+DVMEamCPpt6dNFjPAt5LA0HDca2KrWty4haf/PnvdlJO/VZqH1RszOZcBMzGTTxpmdX4fSkepwlMbSZOH/+ch/Ops12PvyiS8PiIhi960bsJCE6XlPBGENaqpSPyqITKD6vdLDIQ8JHKTpUDMNQY7hkZlIgOEZqJ1caq5aIrQzULkXlW0Eo2K7oEUWlliJA8hBZ9yzdrfcuXNmsfODBktRMS4oi+CY31FOsNrwY+4PYjWK58rccZBDlbPkj7MBUXgI4tM2n0NFE7eVcLkyAIx4NdK7HuFXnWUyPDrX4RjVIgPhQJbGa+E0TR54um45JfspHatmy9xK8nXAr4qD04QYTuH4ADZwuvm6mq5l1hEPxco6hu7zOqPI5nzeYJKKGPSBfZQzRv4TgI9+/YG6vgTGxyISc6vzACvRyQ/tADtsUq6lEpXXQMMApOCWGd3MKKhVTl8q+6GhDAUtGmGOL+Qk0/4LNYfBP4DFNn014vhgDQ/juwj5HoUikgIokHHv0QDc17YchCzo4O3AHz0LeeeRvKoWaFaEAJmqc9y56Hq7ayIYAoq+JkdOkfFHkyqCe4+a5/Ts5QT/mo9etPoPjYzRfJHxWVHVIA4nW077rHFvlQDjUgxZOZmwTPrOWfb0VSIFwBPMWsBHNPhmofaHazbBmrMjLt3Nx79N1q393TcVYwlmLPDNpGfryIGUw725yzrPW4gOOpZl5ARuJwzPL/PGB5xQST+NVaOthiUI7r71xhrWxsJd373OnF41q88T6cZv0wZaVAazsm/2UHuWwO4ACap8xKpFHrvVNZQZuZX3vLT7MIbEs0Hsovi/0yTAWm3skqjoTMo6VjoukEovPTUT0kMxOJxARj5AFsHsPsuJVCNrIfEvlCU98EcQEDahP/RrYMpQlkS1YPqbVMjjyFFPtp8RjaBsLXHVRveeNp1wcXBCgBnRaxg1bNJrEF9+odJMHQhOBM8Rdtxavm4KxaMT/3/TELWtN8Vgd8LaRUNO1HOMNXSVIuTp5vC0JZU4EqWw3E3Ne0Whk0EfWNohc1ZDTLO1/eJQtH7pSlCpI/kbxVKC56NJOAqP39kwX8XSVsqwoYom6T+2q70bVwNbRVehNESC2VLYK2HmERBiJR4nxl6DiIRMQqQWysOqv0PT6/jlA0pMRgfSw1drQHIdvyr7jYPseMkrZqrWT43h6YCWE7IG7Rrg5igC6E09PwJmLeM7MMaEVldez9zSiA6+bi7K9+97D3tiHNFQ8BQ5y5LFtawNZE73xyMhxDseVxpZgzVRoESt7a4G7jUdtBGnLQvtKrKW4pFWZDAHNjIfvpWGZX0zBMpax5P0dy79gno/HfWt0L9nfUbtNU3JqrYq9Ss9Kd2SFVT9r1fh4QE0Xl1fcH1CKoDQNd0Ppppe+6kog31ow7rkRyzyRv+OOjTETMdWrVwyy1Gy7xdGwn1vJyS65v1brf/WgrK4Z+OPg1YOOylEVUzN3kAyQVYKoFH/l156gGG6lQJspdQ9jGspjXyyfFEIDDYPFh3efaTRMKgfamamEHUWUq+d6Coe23UTJ2Vlzf8gMH4M/AuH6c+b7/J6qxohOYBDRhjs3/apTf4uYMaXc0TUk2rgMQi8F6H05qeazvoD7xyh6LS0FniHuxHDiXZpxT14T4IEjsao9o9Q133B0n9kxhWJgHbV/XI1f8h9FNMgXxhQiXNLNDMgG4keiBRutsEyFUtWTLcKGFlFC4xfFe7U6pwKZ0/lGuxlbHtiJzdlwF66ls1DHFte43iQsOh/sp36/KHLP27RbU2pjiqy83UamvwtjF4NHVo+fTfZ7qnLsDYmRtGeNqcBbY1KOTt0Drm4J2uY1zHU2Nv1x5ni8zZ6TA+c/0pnJLPiIl4qshrWC2SMb8zngyN2yTVWphCaa8TtjW8mKCC5HdvJAbXA6gE3j9qLfwABLKNZdcM6cYQ3aneRx+Awc0EwRyG/WcpWauimPXh23uWsl4jwVV95tuIlbBb7jDV90yR4dpyism6HTxsRexkDMJ8XFYoTHd+sCbruHWg/2wVtLz04iK21nbwielixAl7q8I6I2d8AASOZyAYkuPestvvowXlkz8TPstFp9h5T5XCx4pz1Mp/df8ypRn2qpoetvAPAyHdZreCWhF6SIRi95pJ4x6ddUeLGRxv91ZbU3MxOrajXGubWEesrGNwFMWByJWsI4DFryMUueOBv44lywVpDRR/Yb/U8+vFpfLfkC19CvU5yyFVECKclbm23XLXw/NENnVBmzrYrPcGYxJL+xJmw8T7gM6TggfW1uPXA0xwtUHfTFV2WIB4mXwQqlqzrOWnxNAiVeD5cexx2VnJfs3fLpXr4AlA0wqjsgN4AntMb4nxUoKUx5iJOHCDDf35JvcTVhDOrFXgyl6o6zaGPLMZWAIs0AJnpcuM+qZlt+Ag//UcmEeW43bKFP7Oslns5gKRCwnNM1x0VHO0EiVIh3Z7YszJEc+V3nQfO4zb6bx78QkD2dGGli/qR4ju6NZ56+vfejAbJqbX4DaZQfJJz0D7uIqZROh50YCFt8JO9NyklpVzCIbZmMIR7Ybq4fOxf8ux77eTyPk3KpHL6vpWeZzBaVFMutyHQ9Eo+HVD1Oaka4S4ylwC8Y+98qsHuCMp2LinD4hwbG4X0EvHLYT8KO+BHlmZ9e8bnhiNiDt/v8ZyUSfBhebqiT8VN3G8bPgnmlYMK1w8FcsJr4+0kciukR068caXAFbX4mtcIzItBnhK7robKjiGJ0+j35dArRb+3HvFfaDTuyyZnTmsYpVxwPw2a4kk/YNaysApYqeIvNSfsUHTFLIM9DDjGzGehQ7fMTIsfjiog0q6TzW15ozgaHgq9PhtL4GNllezHHRYUWy3xa8yUKinz9JPb5lN88e8y4Aoz2PTo4HTXFAfLFoNVYwaCLN0qFUFlOyWIVandiKpk14uENue2b8/QBschwfD/1GYi00M9snmUgA1oUzqDWVxzPYpyuI8ITR7rAKOy6fveBFo/5QlrwzIdd8SkNPbSvKEGXomAyLSvyitbrZJKoJrfOdZbZd9Mf0XPGsOaJnioNifki9MVcF+j6TcSLjFTSVoJC1jXn2BjsiGfopfGAqo4fB4o5qfHa7aAV9Zn0Yrcis+VRK3rS8sp6lpNkKXa+T9Xbt+duAWIuXbosX/HP+ougxw5hPvDZh0eYLLwXx7PdL2xJaUOYEBv0SvzvaYXgPwTzxzFqUrbBhAo5txQEMJ26SRdIG2OP41cz9HgPCqnFpvsAK6f5Y1kmS4KdcX/IZGgDPfGQNZdB6SW5S9v2MpK05bV4zBTzfc+32IKhjB1RA7CGPPbtI36R6MpJA2JJRqQfTNn22/Sewi7WmIFYh9YbaQKlQODsrIfwYfbV2JOtprmcmin0id7yNhtjMr26fU7BuBHuPEB5hswZUk9lGXj/ovUVAl+plarCoJA4MBJiWuuK01Ic6lDUqbp2K/QSARKsQKCi53L3d1LQ2mU64rnaqfw/MbfPea6raevs0PP3R0ld4XYuUdxwBcRDI5YdVEzHzFy4VpSsBdxDOTanR71xY+cI6ZIlclwENSUlqKm7JR/tuH7UflBiNXsgl3IOXYygZnoOv8oNBbYq+cph6Q+Ce0/k9G5IdkPgJ9MicaGjYcz9cyP+8O9UJFvs4qi9KbfQvy8IUSEAkT3GfWltNqB2q90NARI6/akaHgUAtKb6swJS0q132QgyyNRK/2Fl9xkU+2NUCs1rOU5NkMO95VgD0eKjUhTLXDXT4SbHhaktciWqV/jjMUp5SswdCX/rm/1cwPYdLrClpRBAEa9Ts6yTE46GlrjB1K9cU+S0AZlKhuDFQdhFaEkTv7rXSla7yKUaHRk4ZhIH6Ad5ADgdxg4wLxgjrgmWklwYn1PL/7PlHQj1IjEe+tt6M1V6L8dQmFCb4MjEy16mETkz35P1G8fR6TvkiOFAyYSZpzZ0iwxJ03endewOwqB44jfTIIL6vTyEMYiKomCizpaZ9soTzlww6VzyzpSv7fkBkuSQMeuFuwopgURhrXWFVw5OFxd7CwPvLy9OATCGqBdIogGfJ2Gd3+EjOm/OCQzsOu8Rf/AMhFjX/nPSnKQmgM1aW/0fVBfrsWI2Y0zwOXYEIzSSM1EqhbGy31iO98DtY1bKFAz4E0qoenRDy0ohUgkPCPrrZ8T0DgLz9rt1qxx7NVg9EeMJlBU9BxiDQfGnQ5iCdysTb//rOBkpPlFtSAqXAd20bIYK3Wof0gGIkyFaCyJWjYwS0+TkiwB2qqGjxCxvEMOdZfE64moONGS2TH0Y9EpRunaNl2/1IGrW+A0x/08yKPnz3PWj/cK+x8OPGrRFd5hjZxXjlxYU5rg0q3rErRI3nRt4sUzJ3Nj72iax/M1H/k9IIEB1fIEGyrKM6y2OKvJmYNsKcTLKgDslt6YJDPCOkyYj299pCKrvOMB5maxvdQtQIfWhtBBab0kVs5WTXJABMJhhSC0JjYCXXG/Pwzj3J3i0y36hGxwxoEeNdSPYFGRSmcyR66V6MImGLp3G9sQV1EcwyJuIOCUSau7MwkRjaGYzSq2XdP/jaJgleaQ3eb8uNNJ/0BqXVBbsgJx+5VdKevEbxb2XWXrVYppoC42TTDx6L3GAttlpQi8qh61nobPfiQ10VnZ9Jexug8SkeebZuISFNfMoOBO+0jEPEq5RQrNV4zvnezSjrXm6Q4OHIwzqAboZuvMtrtYzk/O/Bo3x4e9SMv2ygMDgJ8SC/kMZXpDKisYi8agIu4U3lzdMXGg2rZZM9D1E60Gny3oVbEkxlR27B+fzagxauhQbUTSh0zhBT5bfrJZf2tjyaV6o7hpQ1KzA9+MBAfqSjBRDaqshTlu1soNnapR0LbmFRlVjKBimsFt+XOlhZzZRc2WUkba3/8MnzF80dR2l76PxfNt7XR5WHAgkTkZdPaAzOMNBn/vXWYuIAM0xrOcQL2vMhcJhHTfOenVL511V/a0LOfRTsqwprHuy0XaSpyDzELs5G2s9jwPSp3vmIdIsiAC+J2HF2FevDRkECNjCEwmMbPbS5h5RajNQIh4RC+Qk2UfeThv2dQKa01CABEcHUfizi8Az2Hu5B1b3NJ4q7lo5EFOWwe0XZCf1ggFTG2hLSTwNZvcxv3Fjy/bSBeQk2BJxugaXuhrnfde4FOR5mMbWCl5TLGsFUgtr7GFoTy7+KanqScnVctpnaMsIZfH06Lt5bFhtIls5R3W9NibK5KN9OwG7ZD3ETU7Zju3nSfr1DPmek5eROu0qkmMSSTWWRd2btWEDtD3kQKyC5gmU5cxCy0nqRALhQNLxdJ0U4b+n7IElGneRkK7MuiAdYPw/CyHvNjBwSSUAEcY7z7+0lj+Yd7Mowil39srrAgZTcqPkMKNfwKqsUi0bo5ph3RsJJGI/rhXpXQOxHiUxsYwZ7RmXYcLr9oC9DOHQOtyoIdujUmofamGYdwjIhWA+PgH/rJd3fbMoVHtBf43au7Osk1T5sCUTOXpbIFxi9/7NjkHkO1/CIsBEb5o9QjuIXHWDtPOudybn/TdWdVoDNLdB8rEQD4yS6+fAoBVu/+GkuvTd9/O4qdLbupQlwKtyI6eTpkbiI4QV/vu7wBNilL89ZSEGA0/sFV1F7nBsCEfcwvNxVglH5wNuaAC2RKOwMf5VQzN9CYxT/oOPCUp77uMzVdvjmUiTXEgnjscmy6nF9jVfzQcU72mnzaHZoH5AVwEDXY/GOqSf/2DREJhRkHLQdBjpxVW1swN7cC7OtkjdEJVc+5MCu8Krc9NaW16DWcTErrchcBjy57H0llJaeSJqKxS7jFCH27CXMfZDEsdxNqFCgcYilQYLOtMjwdp6O121mOF/whVrB2vOjul4RB3Lof1CUmPzaBVlzyorbcWGfJ7FA3H5UGKkslnzBn6k1P3S3fH6NwLMjA8gaYMNEfwAiAXgESHeQ3/Aj7Err0d9QiXrSfzxyoiBxEG099vJSIzKG67T1vyPPjbe4j7oyHWSt758gimEeXsqXLA5cAHzMU9528AnUHIQH+a9SYfCw8xxzml9yjBJOl+F7OH245F1zdw0ZDzkznDW5K5+wLqchihsCD9miIXPg8366SivNvAEyJB+WYzIMMo5R7H7Q6Vwp3Nf+Tm6Vnqzwtql/vE+/jfDXaj/CCmzxX3jmwCDHSS+rxdhk8XmPoJ6bumMvoa1yqc5Y+OHAbQwGonS+vyA6Epb/sDjRuBH53ZGqCy/xSZxUmIp/Jo4gv/i2r5QjDuqB61q1WMolw/purJM6aZksCKj2gAlrTvSDCZAxhnjiWCCk8JiqLkvHNtjIVuflCncMJ6oGkBO66rWc0wsbdv/D7vgqPttfhOHoU20ugGbXJ5HqDW+E88B7SXiSlJajANZ7BDB+kYUU8kLQ1MOxcJdEBLy1yAZZCJHrtCNtDMoBjvv9ODhY1jXZijxQYTOGX+SxRbhjyy/yjd6WmJGfcl6GyE1iEV4Vh5IeIWJE6jBGlzS69Bgd4pCoSfyl8rYibCmeBaEF0wJj4TLvhPV3QeFbwQHAfHF3czb7PNmtD8vhRF6EHcCyL9JYCK6TQejfJhEhZCQ/1uwUAG0ZtS9H1sInA1pTc+uLkPTAe6QetxF0UvVgUFG6Sge/OvmnqIommwQfNjlUuGnK0bMo9J3PHWFQiZn5bG2uSkER/K+O4OVovTX36Dijty9k1ivdEXUdT/PXTgdqkIah36sfM9S/neoz3Eu42kNZpbOMRzpBnk+5fCIu79mGMfYwsAofoDKOAS9yOXlPu6hffoSn5AGBH8NNQFS+A+tzna5brbBTilbRxgz1EZeHroVVEHOghTSfUkVWtvu3XLCqm9LReIq9pSBwArpDdarQbMlpgmSBPIwPLfXrJP6PAsmMvvpFg06jXcjH51UaC+RxRzhb7Nepgpi+bdYMxGKrkaKYwSxF5wmfNxUwpH6M7255K8rhchcAFK1eLL43sgIG4R+natEsB5mCo5w3/sSV/ecUmg4/7daZwE2KFSrfnx1Fjlh5WRBc2yovPpiWXwqYaBY5gRbRA7oN7X4SnoJqdaE3Dyk4EAeh9McBUnuk/LlsxPGiNe+d2KjuSrah0RC4l53AVjQXBVlzisZJN/94AmB/+jkYcRMDxDKfPiyyGzPT1l5U9QMr9qhOVumlS7PubxB9VWCuGdY58GEC4xs2MOpXEs72m8qAOK6WwhOH9bn8dVlKC6rD4SRNWkEFnhubHwg5QoCrzrRhRgjDUDo5cRuGm5QduyAANQBuMLvwc4QgzJ4nhX0Z2cL7X2jl5lsvp5Xt6mj4lQmX1hYkcLegyk3BzzVvNmCj/NMpOhhpuVamAEHwjvKssHXjeqyJ2NPuLswJ6MjQRbD75kEMAmlj3TgVSCRh5UKcmzL1WnlVacAVf2FTlMZyKcUg2mId9EN5hhr4wRnGNExcLmvKRyu+HGsypmXCUE++VJ9nRtuvRcxJwjs419GM/GBN/ZERYj3q/ISdr45paHDVCyaCKl6SqgkiRmAyQd1E1LprviBkHL3rSE74BpIZVL4uNITASzQit6wH/Fqe9N3sL47/5pCfwXvMvrtKMREoitEnehpauZ50lobZDUnZa04o66a2QEJq4RHQT559o4wFnIAoUz8VyPLqdACpm071jkMEhbPwUv7R50yIq+G6vtZF4H5lGoDi/pWzJ1DjOCaSsvngQQpvTMNV30oh2ZCnOx9DYcdAybW7ynqWwsifJtkUnyD13W3U/6Uq9qIQoguyMiVBkTI6pYW67hvN0sUXqmk/O8NuEDuw0UtHmW2hyo3H8f+2M/jeueUac/UJ0JVOMFsq54dxrfPra7fnk+HcAatjx8yRtV05rqWDr1c/WZa8IGhFzJuDTqa9utUUMtKxFgfBt63oUdN4ppBPtYL3wyV7EXvHrWmN+6i6LjimCJduzpoUCVHVLzt7S8ttn+qW8YMAVR5n13QlUkHWV0z8oHt+4DRpgMbWOQ0N6OQlX7lwmOuRhcyth8UGMd/ULqyItk+cRY/GDj4jrPcxNKoCC9V/2zL4S783a0Zujt0JAf3cP8s4JSH2EbrcJLk8540G4cHXHBt3J24kxQ27ckFVQJDQVqCi7THS794ZmcpP7ZhoUnWwyxEAndT8NQn7PKM6GOM0nuFDc2X40Y2r+p4LgjaFR4SU2Fh7FbZ+nz2vSgk+qpYsGithFplkraCMiYyV/K2KDPYcqYRsajRH8glMfPTxMed4KkTQaszU1l9x7YFFRah6VKqT+QAyytjoc5h3zOs/wMFDkyIDB1D220FwHw3bcAKFmVCGJNDwipzBFFbmV7QIiIhDAoJYV5WNWV9+DN6hw/X+D32pQUjMKD3TrPScs6D1BD7kDrfe4q6MzE+45m/sKPAmVmjMo1ZLxO6VbgCSIKDtijEvfJPUP5MTa24e2T2TRaj11jIdXlgAwUPEU+Fo1OFU/UA47bB77dMjBtSU4A/3RaVeSndMPQouk/GHPgbRJ70he1lsmFiOS9XX8SjC9bxyUtraMTfMs3vAQn2u4VUN0tqSW42JRSx+Bp5ORMBCiLJHyy4jy4d1CGSky6vMPQl/3GjsPL7MLPYGVqGMo43DkZEa3VjrDQNWqXn99WTQhMhU/u8qF7ZgI6amBYZngouLtnIbN8AsHn94wdeoFqi19BjdawbT8WuE/rZg7c2ebfKF92WcBFce6fcs2Ol/LBMeKhDtvikJyacxrSWKd0Z0GoqSb17nCsGVPxnyWNFPHpad1FPKqyGZrsgRShwY8yMqd5q6DXaIFEc8TxqfI4TJJJ1MTIE+oLCF3Js8OA9ovpyXN15PGhHCLuxxFRdW1ldKLAfPpoCjFbZwV2dr1Lbhfysd2kmOW8isEb4LzKXkUYoAq847YyfcbYuJL7x+3dfXfyqjTz02QyxyCrjfO+IgDkHUxKVRheptQpH3ka3QuVKwCC4MFbQ9Td5S2da99k8YDP9UDbLfNyhnCoThOE7q3EBcuIAGkNi4m6PqUFYItylsAHvDzLnOoBJtIMG7YrhkJZOfVCH40eFdSwug828BZOYxDyaRZub3fpkWc+wKVuBqW9JdVDUcWTo0LCPce4Yyg4oBmC+82P7X0/bc++S/K8mGquomXZc27Ih6Em40ukfQ3Myd/idq/Z/xDY5hIdf6hAqUp3SSoP8JnbgtUjlnXy9Cj9YZ2bQvb1A/27XrN42D8k2bZJxtW2bdRur3CQ8DTGlWoYOtn7jSnDCir9/5CLYu1905VjT14GNgmFRrqajNsOrtbSQ5vC1y/fisqEGs/rYh/j4ZM+lvrUwEPVWsd0IycW7XBQwCySwRfjfTfLb4Z0iJkMp+Fl+b5g5eU9OMokCtwMOHAlPQ8svzYFxoMPWZCU4/oNwHc0PK1f0l/Lc/NGSRv4WszSaG/PLqPl5I5rwP0aQadtlMBY9JIDpQBw/5Yyp6HSy/erjsYluZG31ehKatQ9DlvkxwVCQAFDagzcn/e59ZaLPFg4eH0Bg7NYxV4XbjOP1tHPfzcdBj0xMA/x84d/r+8FIHHPyHXAZi1E/kXBOAojyYCtBaYOMK/Y+/RZALMuDJJlB9DU0IQDnONc0Nf7QS/dFuVwqy4jrDS2RS6BC1BFoI1j/+QKCwI4F0vTOpzjCnm4b07RKV+MtLg9d1LkJm2BtcpOhR9CVhBHBGMdCYaGn7VDne3ZWyvUemPJzI1nV+D5imkowwQHu5WYF4IRVhTcjb0cOjWrOBhDBf3kdn3WP8e4n0Gx2Ei8supTFSd2JiZ9tcr0rOmLSdu/rK9D4ujlZtaEXSYdKXWn+kSMjTiUToXSMJ58BJOdf62w1tNlIxKB8jgC3R/vjqn6hJBi2hbLVFNpce2rtU3BR7i9O2Lit14yfqeGoPfz8LRlYbAi8PE4ficpenAlZlkxsjk8gee9AAFrC9leiLOSVe6eI0KbRQ42He0HvDBWESYy4wm0bk5hZPyoA07AndimxNnjgQEqVyxKfaegGG9ZIs7u+6WKuscJEMzvXfLIIDc781Gjxbfg0YgWPj+BE6upmQPC6fJiD8DaXw+NN3PJaFbicH/Y6RCI46IF785durJNM0MS65Bj5RZaxQXid2eFJ+IP72NKnlnqEyGIRtk+wUGG+k1hRGlU0Pvl5lXX3QpJgu9BEzWmzR//kzgEJcsTjHzB+A31XFv68nuPrdZKJm6LD7lfpbOXxYiYFF5Y+pl1jO5ZfLzRF8sckx9Z0Cb5wipphwDgmiUBICIOjw42jyFwCHWPewWzZ5BOY8WOZMDR8ZqWiB3nbgMeLCPJwCn6fuVX5NdhJ98SuGsRdoChaYGuMabILHXA+egcDP9GPP6WH860AF3JTmJ1RDy6rITkSf0+L38k5j8lDwIIy+Y2sAMrvyNe8DpEfWPnJdPHF/UPI8YuwTTwFEHF2Xqdt0vA8UjAWBWLHR+ojDzwxDsGF9QXe0DtHTB0iEHKfmkp6UPw86fCSpJSJw3G5pbp9v13yWyjTysBjyNNvPc6Sdb4gLzyi9wNdRSwgrI9GrdDj2BgMF9mrnUW6P0iS6Vj5kmpWCIkfIEzHHboBkf9eRyl7twKStJ+ZWyE+ScraXH5Zz8NKJxwmdw+WoazGw7ucVrNRaUlxrw4x2e+xffLOrY5OIot8aQxhFvy5++qPjS7IsMdszBwB+jXU1572nwt3NQFC4i3V7z8ZuO65eyWDhuu6qVMhK6CE1t7Jg14+F1svUgsfEDbh5bnZKGh2hQPFCGzif9EhguYBTsJor5eqQV8G31eJrj0TUbtdinqLaP9o2FzPuVy87Dw5jgDiB1jXq27c9EtpFkOKIaRcHpAV3wrftT4SiMfaFZ0WPRJ9EOIYqwxNmDM591tt+PBK6mWHkHghovkgu15E3q5lJL6rscJv/B2AlgFCdDuTcOU8TUlyT5pyqeT8zAb69UGYdLrgiVeevdF7NFOA1jXmCqsEJKO9e0CvVxEWXKLhKYDb+ulDAqYpdqN/3cICvc9zy7HTmrl3+piwv6uCS5Y/FRn1mXViWNM4guylWj5k1PijI41l2KcNeDz+Vx4NDBiUgw4TrCutK2ofxFRaBeiU0LWVWz5hSZaBniF+eoV4qqB4y1f4F/aA/MkFJ9MIbA3dZY15CRyZi5RpeFfj3DwetydHL53GrPzfpuZYVMaUpymj6uqlPMyq1Y1c2wilutGJnWmvM7PW7gkA2iEg/HakXyls1ubDyaCivd10eBGYysFOwLH2Q+KXnAtt+nIICo9QmTIkHorKlLB308o+5Y6yoQ+AT0S7gwDxs7Be5dMMJmuK2l/FSFyTIxwv/phaPtnmfE7dznH6iE676L8Evb7LfqNFDL8uc6LiALrFNt1aMmI9XgbjnGDw4LH3Vq6xJAYKOczDnawmT7ftgrXH2+egDKp3ZssIp2s9o0cly2fS7oF752rzRkCq5IwHpkzVfsNNNIlf4UWaj7PyHs+3C9X0h6MV70mTy7TUbDqTM7CgwdHVo0d4nswMPI6ZA1LKGCcubjE0DnwpgfNuTnuXbsOVwappRtphDDKxio4T6arsV1sXu0vNrLsVXYTbJC8NadaoBnBP2K6rcMlag1AzWs6sTh1qs4SWFZZYWBDrh7Srv4txpMqDNh789fSloPhWmZ32n/TOU1dTVZmsAPkTd1bwJ1TEhO/6I2osO6t45+7xRTjVyDcUREJ4b6a6uI4oAnSeKAvoCD7Mf7rlkaAFi940Gni89Ii+U+UaosIzDazG5fQ1Btw44U3sJqtO0eKB7eYoLx6kcdIsL1vLFdCZDwl0xf/+GG+o9vkvml1GbYflQs6T9jXXUG6nKbzrVZq72nFp3RS9DjgRkyDNWXwudJvqyyzblsM7flxsV6hf6sIVS7XDTjs5AIweoO1ZAnhTsnkN0N96A4A+xFY89C6aduDcwDkj+XkqMEW+B+imDu0VLBRKhedtIWgGjaVi5jiKTgfHN2LSgYuFUfR2e9ddXxymhLVRWH1idREuy/iFgeElcKaWQmqVeUfRBS43Stsl6j+TdMiWwtxnQ0BP13yjAmfEoZWha6ZKvBmMZn+nFQdjzVtryaADH2iC9I/wnR9ns1eLZ5lGAE64YgMWgO+M4iP+AMQ8KMTBjVcvU8TQ/dRLO3RFU+TjjjpDUO6FtHQ7IUql7DNZuJQiUthbB6tjKCP5E7EqFZmckZj67lpPqcTYNDXT/OidEX0n7LQf2lAOuFd2CPUYbMgSweL7T25YYhuTIkRpQi5I6XbVTpumn9nQJtA8BlWClHFqpN7VhR1Y8F/fQfWVV0Fk0rAbCDLWnoC07gekYomDMashDFUR95gxKb/KMLEc3hPdXilFDxxz9u5q74wBF6BkCXES7BpictVyHgAANsomfEpawIjiuYEsDitaSYbCgFOFsQlxj63h/9NC0c4z6RPLz5B0M/ehwJhCrpZf/Ib2wdfHikIPCr+lf30dgGhmKn179IrgMJTUhqmshHqXrc4m+oY1AN2kezZKC1WcqMR0Bl+a9fOoTcIQ7c7pmzgvbknzFli6hdsXUMPJqJCUCzJT+HcW6+VZpL7HzdJIyGZubk7zeTE8jOQK8rVC8upHlVy60wHElfTW8dGpAqy0TTh1s2CMkEJm3ij1r5A3EIGtiVyyZZEMD2iPizBrCctqDYU1NQPse1Fsfl53HHltIKwVPn2cnyJ7qmFZO7qCmGBLUDUG0u5uQf8KexWyN9uDl9ZeCQ8Wsjc3jeie4ZESpNCM3R9s8ItpHnwMjtE2YB6oneMTL90qVxTgGdrAYonKSrh7O1tTygGxoXPegT/Kj/lRTKWnaoS0duDu6b8h5pt85wHCPXxXC1/go+QocuCOF7OP8K2AqKK9UN9gaygY4n4C+jESATNztaQH83rkRhvrTK4odkKhbSqFsjvg4RG3GqueTgFjNJffWHCKItVvpxMbolXQd3vYvDRASoPWUljNMI8nIKMkJAd8Sx9tQvFhX91g35/g508JieCHSqG7yooNqdonqIro1XhHdSDuu7jEGjMo97o94MaUh8uS+cHMMy19iTB+vkkxdiy+XX74xOZaI1kKa4zknySixX7afvBo5KBe42cJqCUbA06pv/DxUJhYaEC0JR1/TYssi1NIzR1mf4J8X6OOS8NAO8H5iQHUdEylggaZVJ13IvrqvOcf8/3ABHadKjk+pRtEZFipIRrNt0oGbVkUqcaeTpQuVWaH6SehGzP4lVFeS/a6xznUOmz59GkuoSbFqOcrN3h0tYRf0Mx/ubHTlFj3UEJ1vawNB9qph2KHIZ/TnxzUjx370vvvy3O1EKLt2oOFBuVS/jOIrdAmhA1lQ5uAFrIT44Pej2eqgjpH5o6pfkrPGi7PuKKLthjbZJ5+MStWQ1QOkgdv7idK6sLs8zbBb8NT8NQjS6oc6k1Q5lRlhEEVToX/lB8dHTgeWNxCWPi5ajC8epEtPubCeLTOxW5EQ2dbP171QaI0wXmSkEozsFg3E6g0G+y1bNR1g3lPKz5Vk6fbJ7Tq7izLiSDLRCO4xX0opzojcm0dMjd/g2l3F7VbEp62R67TQxDitVpNtRRWw6fHHUxvug1lzQxNlmTNKXWMnlOtd3NWb+1Mtan5TpSkhDKEm+1WQRe8A6XT8p1VTHP0E1MuVc8i2ZfwsqXSCEUaRd48i7Fyr7ueYiEyB8GfuOGJ/0aAXrknI9lGuyPASVpD9cY6n/3US2jwXHJBK8qCe/QYbbiQVltlQeaG33ErO1yLzAB67dZwB4oqtmRigReLVP9YEu16H8yu3jwSS/b084smiMZB7rFUa5MiAoS2JS+ythLyVbpRFTRoJxudWPr+g+y3+vOMajU3EEkxoc5jFYDqfn86L0qY63ZH6oyBvKXflBZo8wgkn+b68B7UxZUfXiMI2is19MYunC03dI401CjG/upZlwS974bI3C0o9hPgoDz4BW4ivtrhMtNB1Jz+SOiq75eCZFuqomtKiOZTXlFWSyDpXnYegHqKTRDyG234KqW9Blh19czf4GSjlkkj5eC9ZimPgT4TgCwwnlNGC3UGB7KkcnTuwnARuZQ05Ws2KIuhSaIeGsIimdSMr95d4PLxzXLqxM+bOzmFC/Yees2RWsepUe2qIUkqpHMwmIhUcKG19j3xXtbGyvO2zRRzWU1GR3cTIwgJsUiCLooft9kdkmVR0LDjZrLLvmLeFNvSKMhk+lvaGjITJnUffOR8bAYppFcu/pXRckt9QFkR0XP+29LqiqTw1z7ZvdNeIDPauhGcfYhrwSbrAYDkVRDSZ9GyKyqPScaamloXfzNDeSZ/tSVRDgiZWmiHerhJuAR/7kVyr9AJNFFkWyNFz7us3/HrGr3lrOJMcofypjuERNQIF2aZBmH23/bhaikfBdMaYpY5HLr9G1GShL9tRifzq25D/HwyjP63DenCOINeHLTRHX2/E6T0zQMkNcqgbxqt687voFZx37d6bSWXQ7KlnYP24hlrOwIoW5quJQxtbvc4miHdv1Fh7ZHqSRmu1aNowz4VyEl6FMr+LkR3ALo0Um/N8/Bd0OWYkK672PgOg4HihR70ByoLMPQdPspqenqWp2u1anuB0xAKUhdF+ayoRuTo+qNKepbw8p2n4Gg1jioGtVkBvOwEbpRQVbWhPc8vo9JhbBXeUSIg3y1t7DbihIxx2lROFZwAzqyGJWdOdmmZcI3FblXKsFJmChC2eij7DtTp6ATQHOJNkxgTImvZws+N2LYGrpF0OwOFu+jbYYDZuymi7E/vpO/RIG5UDTdMO/FGFNh1FF7UqKOosLHHDCQ0XaDkw+VZPLtbvBQcmuFHH9EIMmpLsk50Kst7KxhiGjm3wIn9drE56z+pR2h22USbRg0abVuRhZ7pymxFUd0QLm1OXfv8V0ypSlZ80LnpghQxIp8xouGibSnNdgHE9b6PglT8810saZfDcirhJGsVVeNtjYdK5y0UAXDxkqzoaMcUJowY9Vx8pv92DwhVELyVcU5318CAJsbZYQkLVn11GVU0VJJB0IAftn3iXbRBahbFLIZApMhRiuAudzz/1UozF8W3ibKrcS2qD/QwHBGg43e5AB66GPg7kUmJvGx+aVpg0wZQoUccUl+7BXcCs/r4t8nMSVj7lTR7L1EfofxQR8I60BKf/N9sI7lXfDrpcuoak8SUCSoOmF1xQKGeq7LHpL2nJ9l0vo9twhGG307pnmDQwemzVujwyVbgfmH5hmKjsNqRlqFWYEzGR6mTRsEtxqLSlIQfRsvJTjzmBHCZ92oscYQu4015sIOlfSWlQGvvuN558fO1Ubd/DMoeVd2HirquTc4IQarrUzrA4aOBA9RaBw/Y64USe6swIK1zNTzX7lxHJyr2g7BvOprVzidY300l5pls5LJ08p/qdRifeWI7j+b46xzC6X8FfJlvmfeV2Q0ubrnV/frnxli56MGFiUmizyrVqoK6I++vlZd1094a0PdAQ2bjQTLVnWQdPGPrTJBpxscOHYLnLSSRX1b00HzugChbmLP6ylS9zzC12pIAA5Yu1UAwgi84McVAfJILw8cAbQncj+TV7HTLcNwu8TKDMaOiegfbnBQI/LiB798jld6ErW+twLEHgK0qV5nPFK2YDRTeiN6hK6hFv4vtqIdF8Zef90OrLKTCNcnyx8heUIdkkQM+NMguEtf+iBE6/dbeQ0fREzSb0ET52uHiJf0s4gXpBfl3LhUEz/4sm1lJIqoNuMYQLQ2H00+56+/XN28Ez/nPOkAxuESqrryDZbO51sJ3+Rc0EVFpoUEqxbhAdPVeW8CXrUN5WN0SEqz88ia4lk6U0/9+XN5dKFqpUa1EVZGRpAoQKDFmZKQowco9zWunKfBnj9oLxSETX0hQ/O4RaaxvuqlAdoozCn+HVpM9m1TEkeISJ7Dn6z58DCL9FW90AXBPcomeQTuCJFXUTjrPDMshRsYINjHl2EmoVRuz51g3tB2iBaP1rXZddb9JRQVNw5muQJP9B+r49Q3gDrCFwKQjeHPlS2nxi+VNIMVRrBV3eHVZmqB2aAmmpvRKhoVmCU21eyEY/t2ZmOl9WYjKd5oGpKcVHaVEn1fKGiJKrAm4vjLhziVWe8H/0kN3dmCDWpRJh8Z5yU9nCh120ewF1LSETg/fzxt1BGO6IQNmgci6h4B8kIis4djPHRwQKS1MYXsgMS4JhoyPrRCh+7dW3/YgvAKHBXhNGyfGLkQu6EBoeUNlllXdTYR5NMKLqna+DgfHhk+QX33AwrmuZ4a5jXSxd79hsvLsbFbpRYuXiopb35gmh9zYViUUZlaYu/lnwjY19d72dUTvEUdSMctQPC7tjRF6IXEIw7cWp9mDgWexJayI8xntqo0F771o9FzFWVFMX6XwDg2aoyToE0GFTNvtgEzLIXuO4n9TPQVML+u7uHgTXhtmEtTeO9yKPD0BKnKE8UrRDylC8DDqMa14ZYIn9IsaPSmF6cQv13/J6m5wqse/Shg9eng5eyg/v8OApSg+h1XUkKxXvFVNlwkyRgRW9sRhGbwdf/6aD0FaQ5HQSoJ0WXi37XNbVdIw91MBlGxQ1CSJLRTcf9kosvYodc+FQK8qahlxUdm5+Ula2JMrYf5GGoU1/evurHpNzxU47AT0H3bN/R6TRYA/yHwGVdKJprfW0JXsIDHuaJokbkOz0AJ7RzfOMr0AxxsuCqkLEN5CaP1AwGEekk4GncJcX8t71RRcGUMXzwPcAR7u2HNRQY92aaCvOVVwgvVc4g1Vwo7dROU8gMARHDwiL9u/Vv/ShCP5XqyaxkywYW0ifEGJ5tIe+yWzDvsoLT+8ddUBvNqK2DkCFIwSxFuhNZISYaEYbSnDFw41o9ilPVF19+lmYMeXpZpQmS9wEEXDDOiO5JpLwdn/C+2IbxHSEnuoVB3BPGgcU2ztJA01bDneRF9x1YPEEsSeCBedTID9swMU6e3upPG/ISVrnyg01gP/XW2gpewEbnX/r6g+GoYNOo11u331awm5NSLCJCW5z5bubpG9wRHB55EVDz2Kqn2iQXwB7/LkyLThLyMddxjanW8vETiwE/PRKzPgNL4Jkem1eCzbEwS+Phx2v90O/qFlkor5B/qyY2Czz2yWbQ91s6WLR4/R2pweLFfOJGZ7FLPbZcbQSy6o3k0As7EskeIK1F6WFR0lrzvGRf0exyWa2OhbCM2VbehvOUhssr5d+wY0VjZkrZ3IRM2A2UD0dVNbleW86ITKO/A/GqUuSVupzf56j4UlIM3sZd/j9nduCPTTQ/cmYfOmJwz4LLsPbd5PEowXog2W/Snp3PaeB7NCfm6X7ZZjuR8fEm5VMux4wZcIkk7MsUGfxofVbEED64hzKmfHegDMO05mEA8AYt06M1Tl+FVk/9p3yDE+PPw2zw2ZocrZ4Np+b8GMhCnyQ3sMHxC3HLC3O8BXK3vdfywZUbRp5CO/CXLXRj+XndAGN6Bv5E4ZUWZ53DkQu5iZAC3nverLaZ+DUKan8J92OUfFT5CeBdIs3eC3DZ2pP5kTynxv/6Rhu352ZTAOfKcvm8bNteaAmTfTgO30xEWwylNTuq/PXVI8RXIEge3GIg+XBtruzazrOSM3l3N6wSh4Aj+sSsW11udX259pPL9k6tGFVry0KaUjK3TS6UE2nLheYW0fOcDwMQmukAmhjBsGcHW3jKwDCoSUU9PHQVdrbpnjc0cCsBXvc9aqy2d4XhZ4M5jeq8uPczzTc1TOImm3SEYAwqGVz/GC5HyILMJ4q+yuDwQWCH3AsIrhKgMgEUvzDcnAZd8gF0SLxOPmDk+3H7sedORe9i2KvbHQNjmUe/m3A7fDblMPRxNBOwPO+rW8agjWkxS9M9l6Cu/5a1fbtpHGEcR2HXhBmg52dUw8PYNxQjdXD+q4HeQnzqPoXMQJPxhYzfrd1W0i7jwdDbfSJGTrx9uXasIRGI2JeeGFQHPHmjOvS88GJCMqUn+/wiU2q6Em3jawFPPWFHB1RBqEXMN5tKXNwohQcaA1utOY6jNEspo4dY7dDaGi+cSkhTCiRY/K2or8dd+74tyg0VRdAo7+uvuFLn7RoNfCSkUhTZFXwUukWG1qaDFK5q1hzDU4fKfwTvowAxNK49j8/Q671Y3YQ61rAV7PHHC5rxhBip1XN66PydzZ2gbLOB/bUf3gizNOSZ/WEjMeNGMw0nW+iIczI0ZPNTz6sf6TZjtCuTCgvWCgjhSflyxXKkCYcQCbPU2ET+AC9XThi0pnzEbCtdZ+f62NuF5eHGMlrCYzThhqrJZxxHtS6VgeTAnFYCjbNCydJzFMmcgQb7KCElLRt+X9/HvL2j0ixhKu35k+yWZalvLI7idIDwr6XT+tVvaDJsxzNL4mfjzbSFV+TqUI2+uJoT0O68COC+W2OWLDPpFEexnkwtLPMwx4TyIaxEKUqh71SELqoC9ox/lHDZ/+0vvoNxwDUtmNmHxswPx95WbxL7kr3OOaVgXHH/meCRmUYgUCbYyL3iVZSeT+oXaiPOb4+TcShl0InDyidSBmQ1fc5kUEJ198fUyo3RyQFDVzdZe8Q6f6zgzltYTexp53tqzhZC8GZZhfkXoek6eg93lX6O1BmDoZl9cie5kAwZninEEE3DittqBe/ngscJgOGbFv/PzcUT29WB5miS3QyvBT06zV4zkxr+FEUHQJc2/yzNdJkM16aOpIeP35omuOI2Rr9YNfc1CvRynWRqOLDc+wx6281vCqCMpUdQBQU1elitd+kaVDoC9pen+OylANrlHqderi22lJYqK1wxTD/sVkaXbqKPHogs5JdAzci80mEClqhI+jQaiqIZQ2l/2LisX0GOss7e2XtL+BizkMdz0/3XapS/8HnnXkNuMsqfgHbXyx7JAVr1Um6P8KTwvOsd7fvZSd7WVt89dzrNlRuTVsH2UKMmWgNIKHxqVJ9OH7bH8orbesJP1YCK4bFCR6Eqv4v57EZp2OfAybMMKQmyapx85qexbo45DeamkmtK40qqD8ga0D0RYZ2cf2MtbEV8RE/Euy5C4Z+Il8fEYWxgO+SecavCJScIuxKhtgl6eW055cYPAT4ZmQ3ujZ4Z/sFglhPrrS0nfQflO+++NLoVut4PU3oZ6jyBFfpk8yxzBdWs4uN0zfUdyQPRddCpk9wIDP9pU+23VaJzwmjc0lEjjlnrH8Aduc8Pu1K1wvlrzdBHhR2mjr1FvYvRvBztrLct0SMkysB2z8leBJt/X5pScAz4MFOluIlQ1tcFCsrDIEAboHFvupFM9gfxek+o2au+PpyGLJhahG587+7ajoEoV7I922CSiLouKw8x0W9XlONZbDPuIRciJr4C9b4BO0EYSASMSqclKloA+B9A4aURG2vOBOPsXyjb39F0YkaTw8oJO7ergKk08oiL4uF+Erft7e3hpMzpnwit/SLSEQgPoavWNKXVA9dBkSMOhdu/oYZLyksUtMByto3PQBFSM/JP4y8Wsqot9S9xB6gE+FQ1sj9cFPSUs2409EAVUJvMAgqiza5UaXDH0g4MCxnNOgSu7zirSxs4Vr/5E6QfTMkFq3qDRRQMKAwq9Wx529fBbcSrUXXo7w5cWj6IM6FVjTB+c1DkVrb0S0vu1jTTBdrtOvsAyedG5PrIOlk/cIfOJ+JbZFwhKlaDH+jDSGkeLK+eN20uHRzbkKjsEAw5A1fDTOpAFxdD0C9l9RtwSkk7eNJrhDvU6bYO46DWhHZAX2LvzafMLRR74t6q5UpaS14u9/QpJdEZ+SPVu03DkU6h+q0Qf7potR3bAIfEm+QhMucAtYvB1C4MVR6+uNtKQSVWWB096309AzXhLTKlWgFhwlPQuU40mPfXkb4oglsJELOZYlALjp6at4098a8x5jCfTPh36+eht85oL/2QzW6B+kEKKtquZMR+uO0riJlrt9xbMXSIaWtRL3RwixjZYwHcyppCbcAqKidyR0u4SNzfa7BhY59q7B302vzRE/L5geHXDNzzebT/Le9U73yorZ/CvkGvu3HJ7gXONsYwNqPOEHltvx29sV0inhLZ2QjZimitKjljtV/6UijdvvedrjxEDjtov71weDpcm0L0ugqZuAoZROkVtwDaV7iNA7sqJsmUUEW1cQvTsoGymB9/4rICjj0oN76QDjem5i0y1f2iF/4hOUqxvK62mRRWubhlA9VTwzzsnyybukPa3Gpa4ZV9rtj4xgHw2Ec9iV89AjsYPIFASNd0FUEhU+UOkfvBMXnxP58ov+Qn+NLdEaKJ7miQmlbJCqVTP/UA0dUPhe9icGzlM8QBmcanrL8OILCQ7kQuWxHnqNcvx5x3U/CEpjiBJAkp4xmLvv7cX+hnDnUPUSxWLzRCfEvjiyTOnredRDcWwi53qT99jeMeqlrIm75id5Ti0pQsT+F8H55yDo0A72pncu/sGbG3HuQHiBCdh3utfgrUdvpYD5Qvpqmx+WQxlgdb45liIZKMejothSWoFY4Ndw0TzNyklan/1psDbGEk1d0GR3nnBpAgc5ZhV4rfovX/m8faa92mn7XJ99Og8vhy/9s4Oct9pTRVe6nL39eV/HqLtmYRVgTaVYF7x0PTVYYpBAulijb7iHOfBVqiYclmj3etIIzHK5tNPu2EC6Dc62SSMK4mSu1GXxXduoroPTeNmmQa2aYGXCBiCT+GlqWEowaQvDuY0GPbPd25mj+3X+7EJp781FS3AwJ6MW/mlseHJ+4quQ+z0/UJF+a2E3kg4GhU6ZnUE4cYBKCinYOhAqHpFoKOKcU3Q+7wJMxQBhCvK0zy9C5kC86MF0J/CflvO51QGoTJsFi/a1l3BGRohIfrAJwJMuue9JUU9uQlRq71btN15KWTX4xztQKusPDIkguUqJT2uT/8XIjlO/ydPyrrDoIHgoIEo1tDU85Edby7jO0w6NqmEluoukMJPcbfvYuhGzA5f/RKj//7MXG4nP3BFRHU0ZRed5CnB7qECWZ6LxTBW2J1IVQxSEUMjVsfjGxuJRdPQxC7RsGleIZKeml3T+eHitNyRo8EnXjZ0HQuEOK8jFVt1VEGfONWmR4SINGGpfCWWSx3MA3ycQUGX2zGA28RZdfNyF5XPNygnJN+ihKq0dsfXpb9Tz9kGFoeZiL7hm1SaeVdqeTz7KrePoU+JGvXiw18Px+37q11hRAIFUT2RPmLtaLEwyFk9/mrLnJo7iJG7SkyX5QKAFwvO23yxuJ0dkoCCquIf/LR1Bvbn7BgxrioBcmdAUtL9v7cjP3TzbVDMVtjCfF+Q0rQcYxBborbOhDRFYtQFcz5JMHy2elnTJffvwaSR0IDTBSkgfWNMwqe6hNsaH7pUSj9QYOafESabuukbUeIlgG9ldmgXg5zmBtkgzBBJnEAlR0dQtoW04uXhUVKvVKQtU0JE3dlZANEi93onFCNWrINPNHvaMQ17Pt0jzKD/XuV4Wsb8lVTJa/MnSBHT9dZXX1sO87BA6NDVbgY7npVTo0oCluJ2yuGhv3lTcn37j5GzcpZ8O+d0z+oipbHIQj04QDrCz+W752ZBCDuyq0RwMFNR/tIbAafscgXf/V825kOvyLsSeo7i3HFn1DCSRMirKnVLOYkoxvUAg2IOS/HTFkPeCIQynMZ167XLuUpJ32ct6MrodIfGJr+KJJlo1CF8z2B1JyNbLDH0HGcp0rDaPBjuHQGLmRlcxUdkcmW9QKZC7dw8xFscSJi8B6MzE3MoPArXuB+KnrtunooSl7uObk/nR4AnQv+Sxfz6c0659LV8kFkIUonosFpIX9TSq9wxtd1LIk/57NNCaZUJyJSsRPtBckdOkHXMR+dEgXThsQgXKwjAmWM16VRnnWgu2BHSOorcDhfeDBi8ebTopsJBvFx60rNmX1X7aCViRol2sLwLdHnWingZKidOHHdb+W3iaQhUF1MxNtRXBa4Hx+1gzn6r1GI8AekTHrocsTMSUXzdgzFHSiio2vLOs+wUC+j0APUt7izAbOiWs7EboPXawklYFUDx3pTDSaHY3M9l0sJFTyb8OgJ/oTBM9qWnkmxURS0iBRpHZwiZjvLGPEwRcqJad8edgMfLYyK29Fudui6FsGfv3wXFYXov/7fB1tMhvKNY9TklEqRpp2r6acjnM2S+3qAfhtTiJe1Zo3iKe7p6lOoB0BGrH80O9AotKQFSXYr6NjUXppOPXmbLUOJ+2fshW5mnXC+EE7Mmoskqf4CJksbKWgs2iHDHzO6wFfK9z7/eVDlaaexcjlNJ1d61fsoj1Ob2tpwhbIHmN+525ZwFzIUbp+g2Uiz6WHkyAFFM32PkSep0u6KKZvo1N5rdhx0QAgFFY8z67/yBDQ5PHtvXqZNfx+OXITkDYeC/lhhUTfj4LY7cqNX3KfL7XDA1O3LkbOODmme44jdcUtPc6wX0shVrYlEMfBrzdwQus7PDL61xKvbAGvMDLtDOlQ1OZy8YbE1UVE8/KXeiN8I3RHMI/+TUu/QNmPPzoVgkcl/JEgeAKeHPDDz9VoBPoD5JA/OVCFk3KVVspe0GBoz4zNXvK0XnqdZMnNuoW6rGE0VmrbNBa1FA9RsAqr6Qi1nhEtvY5Kvljq8ZsYIHt7vG2dn1GaIPnq/Ud81mGkqUG70UmsDuSu1LSSAbOAOnUS+pfmxLZo9BxxN2/KS/0kNyDhOz9PLXzI3+iC1b5vgIJ9K7urColjrM7UgmgYNPxwkc0s/oBGIyRHtX/wWSw/AYMr2jtvQNOGGoCpwR1kp1qul+u5gdjDSKJRFASbMT8jRzm32ssdH9IiIOtMWlg59iAdB7quBPs87km0QicGWFmDY+m3bpq8RbLVWqMH+SEHwoOfTZDkW5/mtNX6N11b7zWys1mhIxt5eYm5IA6jH/CXSi+C0mCZEHm/kBZ2yhsmIL3lhkRoFi37kYi6s1o/dd6p42s/OVyEF5pEGx0P459J9UR+zHxY/zMld5ImyuP0cys1qx59Z7FDo167rdnYLRw9NShdStfgZurQEA8XJM272iTOhFpFDUfjDNzR2vjCtriMXdTVOLSa91X7fNDNqPvyn2ei9KmOpxQIXlMVXX+PFgdWHEI/XoS+1ZRGoYu5TyMPqg0TpsZAtmwOVsw3P7o6dKPZrYKUdv8wF3SA1ybRzi/bEk5nW7WwySzN4eiQXWTZelmStYiUWFQPG2FhzcdI5iFAtToI4nFQf98ZGCHRSssMBVpv9zFRzepE6VuWYiG2orMiRx696WQO1Q922rO4xWOTYe9fYf8VabQhB+G1e5nv25T3cU68u123TjmKjsLQGGNPxbuOJdfHJrKYqkBcK1462CF/jUoLIHzu69EP8vbUvxfemc2BigSSRd+Elv5er886QMDut252U2A/lRQY4zPx/P2AdaLpvV2SS39ffeTI19J1/BUpkAn4iR2qrBHYsj4o8vn92OXn+WQ4yjEVjCrYBGr26DtnikEE+PkOLGIyZSUcHirNXRT9SwgZ8aEe25ZAbX6deWSSZi86H9/DfCkzpjYkunecGBhMoNQI/tgb7KpechDeAIH91HzaLHeAkm1MjG2NCGLODi9OLhrsDA257bcqwxqzL7H9ufcI5Rf6TebSV5iEMFyDwjtM68vzdiq52v8PQeWMH7omzyBDyEbJ88wFD8hUIYJ7foZATO9UGrcmQLggHhV/xYw0NC7NvZDxEHQ/F+VjBGjCo5NvBXZWuPVIjaAqN/aj3xSFchekpiS9UBuxj6107jLoG5T4Vtsf8AZNDMwOwjRnAzZ/MaYj9jrHopqG4zIGuJs9GacTj58OYYesxGogKjeJrA1TmoMCphXkP/+6TcHagOy68eEYIvNnK9MQ0Y3bW2rwa4RwierRe2VhhZ5YKk9xT9ntyKkuSk3VBRkt/WZE6bKFznLivEjQcT94uwoWFDMBZ/S6GBRcQuv7Kr1jf2p9J8IU2DM6jKVFPQ0NDbRtfnGzydFBaf3pMH/FznPpVXPlHovmOVtZrI0a3CcH2DTaVgb2DBZ3P9yTdf4bqC+N5rn+2LOFvvoDqZZ+QuLsvTWDLWAx8Q8SgOG0HRZczKPXSGAdAkalOVa0wELRjUa6CW4LYy6561EXzN4/gVFWiPQ/Oy3pYTWESy5XRHkt4bp7vwZppiZHRe5YC592Tgg9DFA/vDEN5IOuJuG2MxdduVRx1N5i8AkETwO64k6nQvGkFE7q77QJB2InnKvlXA1PgQSjVxkuB0nkiRLLUG+IkZvvK969JtJDhg9x3t2iOglq7FmNxncXcfw9NYt8Yk44TWngS4piJi2bsseuJ2p5nJvmpfiAoUgfZegH0dfo6Obb2mTe66PNN32a3unKOq616yMO9JUkWjroKVehuQrF0uHvju4cgyOHjvd/puT20HkUK00Tn9GYUjEVZo49VguafWA9qn7KPcwuX2+3WByszd9bWl5odaiYhB7mQtqyPjxkheiv7HA5U+nncsgtrx28xlD8BtnQwruOrZccqGaJP62yV0lzhGMUIOSGtwoaXOTiOnSrnewET4Dlw+U4kEQVLZtGz+DszrJhhN/ohBYNicKwiQ3MC65TbgJMXDUhZQYH8PgTBLtx9L41IYO6go5eIQX/ngtrsTk8WiRuqHh4D8DqZljXzQgHK2/naZVPXq8PVrQ5drikxAZgvNuLDD6H4RVqIS8MtcvveK6Ce8xUqIbOKVYUB0VUtcmM+I0tT8T/B176RZj71WbJkWfzzvvwqeG1gpi7UJL1dRcC5JA91Dp5w/c5gGbj4fmebs5nXFcf0j/HT+bNy1g17zRwquRUNHokwtw1Hy/7qXwHX0zAQgAhf/kywxYmMtxQDuOUY8uGr4c+6ewpgqVfMK3BABjpGvV+kUtkNefFVpYCPTsl7sD4HNcOYYCVtt0X+26A3vJ4AIaVEqhduzlEHHIygldwaCVmoO9nG2WvZX2wAzsQ9KzryW8jouNsO65XZJsUdPPGCXWTQQLYb+o+1TDb4qDaU+yfhFO5ejgCrTqEL9DF1KoJH8QLdUWNPsXDsPEaNbcbw+9xo5w+E8TiDL06YwyP7rFCoPyWKqLElHKdpST9XHIJnbpfuCUGYlcDCdaSFVA3wbfQ7yDdKQkJ6Jso+re/S6OLsufYSfCcGVdvlkGO/obvxVLHgNZFUv6AKZ4KDY3Adpad5ysVJxTDzh5xpsAdt2KRB5PDCLtzMmN6eyJ6M5FeMavCB9h9VTecOnWa6lWQrKgcMIYMD0lpgmTFovKuL23ZRiJyCCE/tYluFu/YlLD7RyVRwGMeKVEh9qmPcXD4qF/7yZHtWtJGn36ydjVml7w71k6FDBpvs/xbJiNXqm7org9Qdb4PTV6fVhN5yZ4f+8CWc/l9/Rf64WTYL0kGzM8xQcXlOEKXmErx+RKhdZ8oV0IreikPUBWEZLCdqFHYStzo5V69vuLxPwVCmQt+f12EtUUALMtg3IhK4ehAeXZ2kwGF5IGU8eyBMfsdl7Z/sXu53L9Os38do1oIlsBdfzvDCQeMky/Phc56jVeLBlpf6x/QUsWTIxjijDG/jyB+uiHRHNLI42vdB+3VYHmGY9MEzCJA6nfz5dFhpaMkwxJdzRH8gDNUDCLshK4+PHs1FEI8v7c8WsxBuzxLzGV8Y/M+WonEFmqb7SE8lQTiJJV45tq2zrvz+t0AdhTJXlit1Jp63JfGUM6O7b0952IfCCxq7rjhSmicrpMeObrr0V3UQiVKE7WE0wo2oMPanKNV6w6uJvt2Up58a3yiTKnSVx0vKwNh1tT//F4QC07TWluYHL3oe5KKgKFi1GUHgkgY3JOjsE6nN4rb6H4wIPuKqVBPRAjhdSze3zSji4aPRksRXN14En4CFIOwQHk8XkUmJqeveszYuDPDFfCuycKFZm4X5nOys0Zdl+LX0KA6/pPahPOobz9at6zYqo7I32Fo5vUeOfvMTxDaHX1t9Fn/g7SXdyWGzXc74an813QLeifT8/Vvs56EO3YBHCHUXiRk7eF+h7oLovZIunQfUnl1q6eOotOWT/2z8CeXtaQ/TUvOqz2vGHFHyLszkzK3416pJ/HurUZe0jrJy0M6TVBYV0DApqY2J4CYXg/VN7lhJRCahTSMN0rlV2ufTJb+RJ0y/a3KGcJ2PFJV+0BSijgsfuoJOw3QDSJ1H3mYnz8MlM6nEwCNZFFM41H4hdyJDOUGmvudHq0/YA60P+8KspZPhsf+x5hb4WXEHOekprztqrXS2jtR2AfUSEqKNMGcqUX3+SOFdRJ1a+URlx2gb+8laafhbwRkI5zPlVA3RpPkDkvko6ZgbW6ey2nctHbiny6ydb7lhMF6KtcXkeRowP6XErzTaqxrGsIc8T5wbbZLoROw6qW1XmbsRIgYB5d/flxWjVi31pId9YxdhGrmgbzbgcKB1CVoNJCh2dW7NarHpwM7pVK6cAJriAIzXBxJNKaVGfdzJw1zMh2IfdIDr8HwEZP8jZRyl6f/NiYmu53Tz+bOChtpeqHuU/NJJI8DwcC7QewmcWhxQiq4uH5g/BQ+9myUY4dw6/az3vdhVXDf/CUfqB5t7pZkXW9XD+kXu8YfAcb0ih1Tx4tuWVMYnGWbcehZiRNCcC1ovMxG5QG+iSg+cSaUqYL5yXzu8eI1xEaF0fmT1+vsx7QlJEFAHwn9a1vxgUWpwarsMW58p8gyn8NpIhOmgNVq5bNZi487D8WVd6F03addxAYJk1f1QpMvIBX0AIPjdWHebYvdEhQaHUF/YhQI1rIyeW4TRJa8fCV3lzws+82J1vW+Tl3qUu1Zbe60pANAaIfboKx8pqUK9ASU1tKEtHNaTamLMYMaMmp3dyYTXWyIA1z4TVLZFBvh1iDTLGKn5dYxALQO9Xx7qIzAn12PmZtcOju39g4JTGcIN1vTt7taCxHFfGBPVGuWGD5c+v8C21zBnLww1zuDprk03IHCRPpK8H9lcgAJCJJ3QcMfb7DAZaLYfSxBWvwVWqr5qc2Mv+lOH4J3mF1hdBf5DKOH5S7KAPhBf8FyNG2RLk9Rkuih2AmmoRUAWRzMvq8ajqiwabrhdzVeasdMmqcj1PBeXNKCY3i2++b5uEyZr4e4VUDYlOzkzTtvW9+OXbnt8rs886/LJ83V+V5R6Jjd5wRLzNh0AAA==") center / cover no-repeat fixed, #e9e3d4`}),de(se)),pe="#33ff66",he="rgba(51, 255, 102, 0.35)",ue={id:"green_terminal",name:"Green Terminal",version:1,author:"Ultra Card",description:"Green phosphor on black. Monospace type, square corners, hairline borders and a glow. Everything on the card is tinted green.",icon:"mdi:console",source:"builtin",tokens:{surface:"outline",radius:0,radius_sm:0,border_width:1,border_color:he,shadow:"0 0 14px rgba(51, 255, 102, 0.18)",page_background:"#020503",accent:pe,density:"compact",font_family:"'JetBrains Mono', 'Fira Code', 'SF Mono', Menlo, Consolas, 'Courier New', monospace",palette:{primary:pe,accent:pe,card_bg:"#050a06",text:pe,text_secondary:"rgba(51, 255, 102, 0.6)",divider:he},color_filter:"grayscale(1) sepia(1) hue-rotate(80deg) saturate(2.5) brightness(1.05)"},card:{card_background:"#050a06",card_border_radius:0,card_border_color:he,card_border_width:1,card_padding:14,card_shadow_enabled:!0,card_shadow_color:"rgba(51, 255, 102, 0.18)",card_shadow_horizontal:0,card_shadow_vertical:0,card_shadow_blur:14,card_shadow_spread:0},modules:{button:{style:"outline"},bar:{bar_style:"outline"},slider_control:{slider_style:"outline"},spinbox:{button_style:"outline",button_shape:"square"},popup:{trigger_button_style:"outline"},grid:{grid_style:"style_8"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"compact_controls",accent_color:pe,tile_border_radius:0},auto_entity_list:{row_style:"slim"},unifi:{rack_style:"blueprint"},activity_feed:{feed_card_style:"outlined"},tabs:{style:"simple"}},css:"\n.card-container {\n  text-shadow: 0 0 6px rgba(51, 255, 102, 0.45);\n  letter-spacing: 0.02em;\n}\n".trim()},ge="rgba(13, 74, 31, 0.35)",be=Object.assign(Object.assign({},ue),{tokens:Object.assign(Object.assign({},ue.tokens),{border_color:ge,shadow:"0 1px 3px rgba(13, 40, 20, 0.14)",page_background:"#dde8d8",accent:"#0d6b2b",palette:{primary:"#0d6b2b",on_primary:"#ffffff",accent:"#0d6b2b",card_bg:"#eef5ea",text:"#0d4a1f",text_secondary:"#2d5f39",divider:ge},color_filter:"grayscale(1) sepia(1) hue-rotate(80deg) saturate(1.8) brightness(0.97)"}),card:Object.assign(Object.assign({},ue.card),{card_background:"#eef5ea",card_border_color:ge,card_shadow_color:"rgba(13, 40, 20, 0.14)",card_shadow_vertical:1,card_shadow_blur:3}),css:"\n.card-container {\n  letter-spacing: 0.02em;\n}\n".trim()}),me=Object.assign(Object.assign({},P(be,ue)),{version:3,description:"A terminal: green phosphor on black in dark mode, dark green type on pale green paper in light mode. Monospace type, square corners, hairline borders. Everything on the card is tinted green."}),fe="#10224d",ve="#3d8bff",ye="30, 60, 140",xe=x('\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">\n  <defs>\n    <linearGradient id="fa" x1="0" y1="0" x2="0" y2="1">\n      <stop offset="0" stop-color="#fff" stop-opacity="0.3"/>\n      <stop offset="0.45" stop-color="#fff" stop-opacity="0.08"/>\n      <stop offset="1" stop-color="#fff" stop-opacity="0.2"/>\n    </linearGradient>\n    <linearGradient id="fb" x1="0" y1="0" x2="0" y2="1">\n      <stop offset="0" stop-color="#fff" stop-opacity="0.38"/>\n      <stop offset="1" stop-color="#fff" stop-opacity="0.08"/>\n    </linearGradient>\n    <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1">\n      <stop offset="0" stop-color="#fff" stop-opacity="0.95"/>\n      <stop offset="0.6" stop-color="#fff" stop-opacity="0.5"/>\n      <stop offset="1" stop-color="#fff" stop-opacity="0.85"/>\n    </linearGradient>\n    <filter id="s" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="6"/></filter>\n    <filter id="r" x="-10%" y="-100%" width="120%" height="300%"><feGaussianBlur stdDeviation="5"/></filter>\n    <clipPath id="ca"><rect x="20" y="380" width="960" height="580" rx="330"/></clipPath>\n    <clipPath id="cb"><ellipse cx="500" cy="420" rx="520" ry="110"/></clipPath>\n    <clipPath id="cc"><circle cx="500" cy="-300" r="730"/></clipPath>\n  </defs>\n  <circle cx="500" cy="-300" r="730" fill="#fff" fill-opacity="0.12" stroke="#fff" stroke-opacity="0.65" stroke-width="2.5" vector-effect="non-scaling-stroke"/>\n  <path d="M 40 300 Q 500 480 960 300" fill="none" stroke="#3f6fe0" stroke-opacity="0.3" stroke-width="9" filter="url(#r)" clip-path="url(#cc)"/>\n  <rect x="20" y="380" width="960" height="580" rx="330" fill="url(#fa)" stroke="url(#rim)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>\n  <path d="M 60 930 Q 500 1000 940 930" fill="none" stroke="#3f6fe0" stroke-opacity="0.35" stroke-width="10" filter="url(#r)" clip-path="url(#ca)"/>\n  <path d="M 250 386 Q 500 374 750 386" fill="none" stroke="#fff" stroke-opacity="0.95" stroke-width="5" filter="url(#s)" clip-path="url(#ca)"/>\n  <ellipse cx="500" cy="420" rx="520" ry="110" fill="url(#fb)" stroke="url(#rim)" stroke-width="2.5" vector-effect="non-scaling-stroke"/>\n  <path d="M 20 440 Q 500 560 980 440" fill="none" stroke="#3f6fe0" stroke-opacity="0.4" stroke-width="9" filter="url(#r)" clip-path="url(#cb)"/>\n  <path d="M 120 340 Q 500 296 880 340" fill="none" stroke="#fff" stroke-opacity="0.95" stroke-width="5" filter="url(#s)" clip-path="url(#cb)"/>\n</svg>'),we=[`${xe} center / 100% 100% no-repeat fixed`,"radial-gradient(60% 28% at 50% 100%, rgba(150, 225, 245, 0.55) 0%, rgba(150, 225, 245, 0) 70%) fixed","radial-gradient(70% 32% at 50% 80%, rgba(242, 200, 230, 0.8) 0%, rgba(242, 200, 230, 0) 70%) fixed","linear-gradient(180deg, #5e9bf3 0%, #86b5ff 28%, #b3c6fb 52%, #d6c8f2 74%, #e8cfe9 100%) fixed"].join(", "),_e=(()=>{const e=e=>`rgba(var(--uc-light-rgb, 255, 255, 255), calc(${e} * var(--uc-light-intensity, 1)))`;return`linear-gradient(var(--uc-light-angle, 135deg), ${e(.95)} 0%, ${e(.35)} 18%, ${e(.08)} 42%, ${e(.06)} 58%, ${e(.4)} 84%, ${e(.85)} 100%)`})(),ke="linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",Me=`0 14px 36px rgba(${ye}, 0.22), 0 2px 6px rgba(${ye}, 0.12)`,Se="inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1px 0 rgba(255, 255, 255, 0.14), inset 0 0 18px rgba(255, 255, 255, 0.05)",Te=`inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 1px 0 0 rgba(255, 255, 255, 0.18), inset 0 -1px 0 rgba(255, 255, 255, 0.1), 0 4px 12px rgba(${ye}, 0.12)`,Le=`<svg xmlns="http://www.w3.org/2000/svg">${k("card",26,5,40)}${k("pane",12,3,20)}</svg>`,Oe=w(Le,"card"),Fe=w(Le,"pane"),Ce=e=>`\n.card-container {\n  position: relative;\n  isolation: isolate;\n  --secondary-background-color: ${e.fill};\n  --primary-background-color: ${e.fillSoft};\n  --input-fill-color: ${e.fill};\n  --mdc-select-fill-color: ${e.fill};\n  --mdc-text-field-fill-color: ${e.fill};\n  --rgb-card-background-color: ${e.cardRgb};\n  --rgb-primary-text-color: ${e.inkRgb};\n  color: ${e.ink};\n  background-color: var(--uc-lg-tint, var(--uc-lg-matte-tint, rgba(${e.tintRgb}, max(${e.tintFloor}, calc(${e.tintAlpha} * var(--uc-lg-opacity, 0.35)))))) !important;\n  /* A light halo (or shade) behind type so it reads over busy wallpapers too. */\n  text-shadow: ${e.halo};\n  /* Soft sky wash keeps dark ink readable when the page wallpaper is owned by\n     another card (theme galleries). Specular highlights sit on top. */\n  background-image:\n    radial-gradient(120% 70% at var(--uc-light-x, 8%) var(--uc-light-y, 0%), rgba(var(--uc-light-rgb, 255, 255, 255), calc(${e.specular} * var(--uc-light-intensity, 1))) 0%, rgba(255, 255, 255, 0) 48%),\n    radial-gradient(80% 50% at 96% 100%, rgba(255, 255, 255, ${e.glow}) 0%, rgba(255, 255, 255, 0) 55%),\n    linear-gradient(165deg, rgba(${e.wash[0]}, var(--uc-lg-opacity, 0.35)) 0%, rgba(${e.wash[1]}, var(--uc-lg-opacity, 0.35)) 48%, rgba(${e.wash[2]}, var(--uc-lg-opacity, 0.35)) 100%) !important;\n  /* See-through: a moderate blur keeps the wallpaper's shapes legible through the pane. */\n  backdrop-filter: var(--uc-lg-backdrop, blur(var(--uc-lg-blur, 10px)) saturate(150%)) !important;\n  -webkit-backdrop-filter: var(--uc-lg-backdrop, blur(var(--uc-lg-blur, 10px)) saturate(150%)) !important;\n  border: none !important;\n  box-shadow: ${e.shadow} !important;\n}\n/* Chromium accepts an SVG filter as backdrop-filter: blur, then bend the\n   backdrop at the bezel. Other engines keep the blur above. */\n@supports (-webkit-app-region: no-drag) {\n  .card-container {\n    backdrop-filter: var(--uc-lg-card-filter, blur(var(--uc-lg-blur-extra, 0px)) saturate(150%) var(--uc-lg-refract-card, ${Oe})) !important;\n    -webkit-backdrop-filter: var(--uc-lg-card-filter, blur(var(--uc-lg-blur-extra, 0px)) saturate(150%) var(--uc-lg-refract-card, ${Oe})) !important;\n  }\n  [style*="--uc-design-surface"] {\n    backdrop-filter: var(--uc-lg-pane-filter, saturate(130%) var(--uc-lg-refract-pane, ${Fe}));\n    -webkit-backdrop-filter: var(--uc-lg-pane-filter, saturate(130%) var(--uc-lg-refract-pane, ${Fe}));\n  }\n}\n/* The refraction rim: a 1.5px ring painted with the lensing gradient,\n   masked to the border zone so it is an edge, not a fill. */\n.card-container::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  border-radius: inherit;\n  padding: 1.5px;\n  pointer-events: none;\n  opacity: ${e.rim};\n  background: ${_e};\n  -webkit-mask: ${ke};\n  -webkit-mask-composite: xor;\n  mask: ${ke};\n  mask-composite: exclude;\n}\n/* Nested surfaces are smaller lenses of the same glass. */\n[style*="--uc-design-surface"] {\n  background-color: ${e.pane};\n  background-image: radial-gradient(120% 80% at 10% 0%, rgba(255, 255, 255, ${e.paneGlow}) 0%, rgba(255, 255, 255, 0) 50%);\n  border: none;\n  box-shadow: ${e.paneShadow};\n  backdrop-filter: var(--uc-lg-backdrop, blur(6px) saturate(130%));\n  -webkit-backdrop-filter: var(--uc-lg-backdrop, blur(6px) saturate(130%));\n}\n/* Hairlines are ink at low opacity, never solid. */\n/* Only empty elements are lines: a flip clock's ":" separator is text. */\n.card-container hr,\n.card-container [class*="divider"]:empty,\n.card-container [class*="separator"]:empty {\n  border-color: ${e.hairline};\n  background-color: ${e.hairline};\n}\n`.trim(),Ae={fill:"rgba(255, 255, 255, 0.1)",fillSoft:"rgba(255, 255, 255, 0.06)",cardRgb:"255, 255, 255",inkRgb:"16, 34, 77",ink:fe,tintRgb:"255, 255, 255",tintAlpha:.62,tintFloor:.22,halo:"0 0 6px rgba(255, 255, 255, 0.45)",specular:.55,glow:.28,wash:["212, 230, 250","232, 221, 245","243, 213, 232"],shadow:`${Se}, ${Me}`,rim:1,pane:"rgba(255, 255, 255, 0.1)",paneGlow:.16,paneShadow:Te,hairline:"rgba(16, 34, 77, 0.12)"},Pe="#f4f6ff",je="#6aa8ff",Re="inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 rgba(255, 255, 255, 0.06), inset 0 0 18px rgba(255, 255, 255, 0.03)",ze="0 14px 36px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.3)",Ie="inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 1px 0 0 rgba(255, 255, 255, 0.06), inset 0 -1px 0 rgba(255, 255, 255, 0.04), 0 4px 12px rgba(0, 0, 0, 0.3)",Ne={fill:"rgba(255, 255, 255, 0.08)",fillSoft:"rgba(0, 0, 0, 0.14)",cardRgb:"28, 30, 40",inkRgb:"244, 246, 255",ink:Pe,tintRgb:"18, 20, 28",tintAlpha:.9,tintFloor:.25,halo:"0 1px 6px rgba(0, 0, 0, 0.45)",specular:.22,glow:.08,wash:["34, 44, 72","42, 36, 66","54, 34, 58"],shadow:`${Re}, ${ze}`,rim:.55,pane:"rgba(255, 255, 255, 0.06)",paneGlow:.07,paneShadow:Ie,hairline:"rgba(255, 255, 255, 0.14)"},qe=[`${xe} center / 100% 100% no-repeat fixed`,"radial-gradient(60% 28% at 50% 100%, rgba(70, 110, 190, 0.45) 0%, rgba(70, 110, 190, 0) 70%) fixed","radial-gradient(70% 32% at 50% 80%, rgba(150, 70, 140, 0.45) 0%, rgba(150, 70, 140, 0) 70%) fixed","linear-gradient(180deg, #0a1230 0%, #14225a 30%, #262a68 55%, #36244f 78%, #43203f 100%) fixed"].join(", "),Be={id:"liquid_glass",name:"Liquid Glass",version:11,author:"Ultra Card",description:"Apple Liquid Glass: clear glass over a pale blue-to-pink wallpaper that bends what is behind it at the edge. Blur, refraction, a rim light that can follow the real sun, capsule controls.",icon:"mdi:water-opacity",source:"builtin",tokens:{surface:"glass",radius:32,radius_sm:22,light:{angle:135},blur:10,border_width:0,border_color:"transparent",shadow:`${Se}, ${Me}`,page_background:we,pane_background:"rgba(255, 255, 255, 0.1)",pane_border:"none",pane_shadow:Te,density:"comfortable",accent:ve,font_family:"-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Helvetica Neue', Inter, system-ui, sans-serif",palette:{primary:"#1b5fd6",on_primary:"#ffffff",accent:ve,card_bg:"rgba(232, 236, 248, 0.92)",text:fe,text_secondary:"rgba(16, 34, 77, 0.7)",divider:"rgba(16, 34, 77, 0.12)"}},card:{card_background:"rgba(255, 255, 255, 0.62)",card_border_radius:32,card_border_color:"transparent",card_border_width:0,card_padding:18},modules:{button:{style:"glass"},bar:{bar_style:"glass",glass_blur_amount:16},slider_control:{slider_style:"glass",glass_blur_amount:16},spinbox:{button_style:"glass",button_shape:"circle"},popup:{trigger_button_style:"glass"},grid:{grid_style:"style_16"},navigation:{nav_style:"uc_ios_glass"},area_summary:{style_preset:"graph_glow",accent_color:ve,tile_border_radius:22},auto_entity_list:{row_style:"card"},unifi:{rack_style:"glass"},activity_feed:{feed_card_style:"flat"},tabs:{style:"switch_2"}},css:Ce(Ae),dark:{tokens:{shadow:`${Re}, ${ze}`,page_background:qe,pane_background:"rgba(255, 255, 255, 0.06)",pane_shadow:Ie,accent:je,palette:{primary:"#2f7bff",on_primary:"#ffffff",accent:je,card_bg:"rgba(30, 32, 44, 0.92)",text:Pe,text_secondary:"rgba(235, 240, 255, 0.68)",divider:"rgba(255, 255, 255, 0.14)"}},card:{card_background:"rgba(18, 20, 28, 0.56)"},css:Ce(Ne)}},De="#1f3b2e",He=[[60,34,9,0],[44,40,9,0],[76,40,9,1],[30,52,9,1],[58,50,10,0],[88,54,9,1],[40,64,10,1],[70,64,10,0],[26,74,8,2],[52,76,9,1],[82,76,9,2],[38,86,8,2],[64,88,9,2],[92,66,7,2],[48,28,6,0],[74,28,6,0],[20,62,6,2]];function Ee(e){var t,a,r;const i=[e.light,e.mid,e.deep],o=He.map(([t,a,r,o])=>{const n=.62*r;return`<g transform='translate(${t} ${a})' fill='${i[o]}' fill-opacity='.92'><circle cx='${-n}' cy='0' r='${n}'/><circle cx='${n}' cy='0' r='${n}'/><circle cx='0' cy='${-n}' r='${n}'/><circle cx='0' cy='${n}' r='${n}'/><circle r='${(.4*n).toFixed(1)}' fill='${e.eye}'/></g>`}).join("");return x(`\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'>\n  <g fill='${null!==(t=e.leaf)&&void 0!==t?t:"#8a9a7b"}'>\n    <path d='M14 98 C30 70 62 78 78 100 C56 116 28 116 14 98Z'/>\n    <path d='M70 104 C80 84 106 84 114 100 C102 112 82 114 70 104Z' fill='${null!==(a=e.leafDeep)&&void 0!==a?a:"#7c8d6e"}'/>\n  </g>\n  <g stroke='${null!==(r=e.vein)&&void 0!==r?r:"#6c7c5f"}' stroke-width='1' fill='none' stroke-linecap='round'>\n    <path d='M18 99 C40 92 58 92 76 100 M74 104 C86 96 100 96 112 100'/>\n  </g>\n  ${o}\n</svg>`)}const Ve=Ee({light:"#a7bad6",mid:"#8fa5c4",deep:"#7489a8",eye:"#e4ebf5"}),Ue=Ee({light:"#e6c9cc",mid:"#d9b3b8",deep:"#c497a0",eye:"#f7ecec"}),Ge=Ee({light:"#4d5f7c",mid:"#435470",deep:"#384763",eye:"#7d90ad",leaf:"#3f4c38",leafDeep:"#364231",vein:"#2d3829"}),We=Ee({light:"#6e4f58",mid:"#62454f",deep:"#553b45",eye:"#a98691",leaf:"#3f4c38",leafDeep:"#364231",vein:"#2d3829"}),Je=e=>({id:"hillary",name:"Hillary",version:2,author:"Ultra Card",description:"Linen, pine ink and taupe with gold accents, a hydrangea tucked into the odd corner. A Nancy Meyers palette in Ralph Lauren tailoring: warm, elevated, unhurried.",icon:"mdi:flower-tulip-outline",source:"builtin",tokens:{surface:"flat",radius:14,radius_sm:10,border_width:1,border_color:e.hairline,shadow:`0 8px 24px ${e.shadow}, 0 1px 2px ${e.shadowSoft}`,page_background:e.page,pane_background:e.pane,pane_border:`1px solid ${e.hairline}`,pane_shadow:`inset 0 1px 0 ${e.paneLip}`,density:"comfortable",accent:e.gold,font_family:"'Playfair Display', 'Didot', 'Bodoni 72', 'Cormorant Garamond', 'Libre Baskerville', Georgia, 'Times New Roman', serif",palette:{primary:e.primary,on_primary:e.onPrimary,accent:e.gold,card_bg:e.card,text:e.ink,text_secondary:e.inkSoft,divider:e.hairline}},card:{card_background:e.card,card_border_radius:14,card_border_color:e.hairline,card_border_width:1,card_padding:20,card_shadow_enabled:!0,card_shadow_color:e.shadow,card_shadow_horizontal:0,card_shadow_vertical:8,card_shadow_blur:24,card_shadow_spread:0},modules:{button:{style:"outline"},bar:{bar_style:"flat"},slider_control:{slider_style:"flat"},spinbox:{button_style:"outline",button_shape:"rounded"},popup:{trigger_button_style:"outline"},grid:{grid_style:"style_20"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"iconic_soft",accent_color:e.gold,tile_border_radius:12},auto_entity_list:{row_style:"card"},unifi:{rack_style:"light"},activity_feed:{feed_card_style:"elevated"},tabs:{style:"simple_2"}},css:`\n.card-container {\n  /* Which corners get a bloom, from the card's seeds. */\n  --h-s1: var(--uc-card-seed-1, 0.5);\n  --h-s2: var(--uc-card-seed-2, 0.5);\n  --h-s3: var(--uc-card-seed-3, 0.5);\n  --h-size: calc(96px + var(--h-s3) * 40px);\n  /* 0 or 1: the blue head sits top-right or bottom-right; the blush head keeps to the bottom-left, clear of titles. */\n  --h-side: clamp(0, (var(--h-s2) - 0.5) * 100, 1);\n  /* Each head shows only when its seed clears the bar; otherwise its size collapses to 0. */\n  --h-blue: calc(clamp(0, (var(--h-s1) - 0.35) * 20, 1) * var(--h-size));\n  --h-blush: calc(clamp(0, (var(--h-s3) - 0.55) * 20, 1) * var(--h-size) * 0.85);\n  background-color: ${e.card} !important;\n  /* Blue head off the right edge, blush head off the bottom-left, each cropped by the corner. */\n  background-image: ${e.bloomVeil?`linear-gradient(${e.bloomVeil}, ${e.bloomVeil})`:"none"}, ${e.bloomBlue}, ${e.bloomBlush} !important;\n  background-repeat: no-repeat !important;\n  background-size: 100% 100%, var(--h-blue) var(--h-blue), var(--h-blush) var(--h-blush) !important;\n  background-position:\n    0 0,\n    calc(100% + var(--h-size) * 0.3 - var(--h-s2) * 12px) calc(var(--h-size) * -0.3 + var(--h-side) * (100% + var(--h-size) * 0.55)),\n    calc(var(--h-size) * -0.3 + var(--h-s1) * 10px) calc(100% + var(--h-size) * 0.22) !important;\n  /* Gold piping along the top edge, then the navy-tinted shadow. */\n  box-shadow:\n    inset 0 2px 0 ${e.gold},\n    0 8px 24px ${e.shadow},\n    0 1px 2px ${e.shadowSoft} !important;\n  letter-spacing: 0.01em;\n}\n`.trim()}),Qe="#d9b675",Ze=Object.assign(Object.assign({},P(Je({card:"#eae2d6",page:"#f5f0e8",pane:"#e1d8c9",ink:De,inkSoft:"#6f5a40",primary:De,onPrimary:"#ffffff",gold:"#d4af6c",hairline:"rgba(139, 115, 85, 0.35)",shadow:"rgba(30, 47, 75, 0.14)",shadowSoft:"rgba(30, 47, 75, 0.06)",paneLip:"rgba(255, 255, 255, 0.5)",bloomBlue:Ve,bloomBlush:Ue}),Je({card:"#1d2b25",bloomVeil:"rgba(29, 43, 37, 0.62)",page:"#121b17",pane:"#263830",ink:"#efe6d8",inkSoft:"#c9b89e",primary:Qe,onPrimary:"#1d2b25",gold:Qe,hairline:"rgba(217, 182, 117, 0.26)",shadow:"rgba(0, 0, 0, 0.45)",shadowSoft:"rgba(0, 0, 0, 0.3)",paneLip:"rgba(239, 230, 216, 0.06)",bloomBlue:Ge,bloomBlush:We}))),{version:3}),Ke="#8b5a2b",Xe=e=>({id:"moose",name:"Moose",version:1,author:"Ultra Card",description:"All browns, like a moose: dark cocoa hide, antler-cream text, saddle-brown controls and a warm tan accent.",icon:"mdi:pine-tree",source:"builtin",tokens:{surface:"flat",radius:18,radius_sm:12,border_width:1,border_color:e.hairline,shadow:`0 10px 28px ${e.shadow}, 0 1px 2px ${e.shadowSoft}`,page_background:e.page,density:"regular",accent:e.accent,font_family:"'Bitter', 'Merriweather', 'Source Serif 4', 'Roboto Slab', Georgia, serif",palette:{primary:e.primary,on_primary:e.onPrimary,accent:e.accent,card_bg:e.card,text:e.text,text_secondary:e.textSoft,divider:e.hairline}},card:{card_background:e.card,card_border_radius:18,card_border_color:e.hairline,card_border_width:1,card_padding:18,card_shadow_enabled:!0,card_shadow_color:e.shadow,card_shadow_horizontal:0,card_shadow_vertical:10,card_shadow_blur:28,card_shadow_spread:0},modules:{button:{style:"flat"},bar:{bar_style:"flat"},slider_control:{slider_style:"flat"},spinbox:{button_style:"flat",button_shape:"rounded"},popup:{trigger_button_style:"flat"},grid:{grid_style:"style_20"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"iconic_soft",accent_color:e.accent,tile_border_radius:14},auto_entity_list:{row_style:"card"},unifi:{rack_style:"dark"},activity_feed:{feed_card_style:"elevated"},tabs:{style:"simple_2"}},css:`\n.card-container {\n  /* A faint antler highlight on the top edge over a warm hide gradient. */\n  background-image: linear-gradient(180deg, ${e.sheen} 0%, ${e.sheenFade} 40%) !important;\n  box-shadow:\n    inset 0 1px 0 ${e.lip},\n    0 10px 28px ${e.shadow},\n    0 1px 2px ${e.shadowSoft} !important;\n}\n`.trim()}),Ye=Object.assign(Object.assign({},P(Xe({card:"#f1e7d8",page:"#e3d4bf",text:"#2b1d14",textSoft:"#6a4e33",primary:Ke,onPrimary:"#ffffff",accent:"#8b6a42",hairline:"rgba(139, 90, 43, 0.24)",shadow:"rgba(60, 35, 15, 0.18)",shadowSoft:"rgba(60, 35, 15, 0.1)",sheen:"rgba(255, 255, 255, 0.45)",sheenFade:"rgba(255, 255, 255, 0)",lip:"rgba(255, 255, 255, 0.7)"}),Xe({card:"#2b1d14",page:"#1a110b",text:"#e8d9c3",textSoft:"#b89a74",primary:Ke,onPrimary:"#ffffff",accent:"#c2a37c",hairline:"rgba(194, 163, 124, 0.22)",shadow:"rgba(12, 7, 3, 0.45)",shadowSoft:"rgba(12, 7, 3, 0.3)",sheen:"rgba(232, 217, 195, 0.05)",sheenFade:"rgba(232, 217, 195, 0)",lip:"rgba(232, 217, 195, 0.1)"}))),{version:2,description:"All browns, like a moose: a pale antler card with cocoa type by day, a dark cocoa hide with antler-cream type by night, saddle-brown controls and a warm tan accent."}),$e="50% 50%",et="var(--uc-light-angle, 135deg)";function tt(e,t){const a=[];for(let r=0;r<=360;r+=5){const i=r*Math.PI/180,o=.55*Math.abs(Math.cos(i))**2+.3*Math.abs(Math.cos(2*i+.6))**3+.15*Math.abs(Math.cos(3*i+1.1))**4-.35,n=o>=0?`rgba(255, 255, 255, ${(o*e).toFixed(3)})`:`rgba(0, 0, 0, ${(-o*t).toFixed(3)})`;a.push(`${n} ${r}deg`)}return`conic-gradient(from ${et} at ${$e}, ${a.join(", ")})`}const at={metal:"#c2c7cc",ink:"#0f171c",inkSoft:"#2a363d",primary:"#1b63c6",onPrimary:"#ffffff",sheenWhite:1.5,sheenBlack:.9,rings:.04,glare:.32,rim:1,shadow:"inset 0 1px 1px rgba(255, 255, 255, 0.95), inset 0 -2px 3px rgba(0, 0, 0, 0.2), 0 14px 32px rgba(20, 30, 45, 0.3), 0 3px 8px rgba(20, 30, 45, 0.22)",textShadow:"0 1px 0 rgba(255, 255, 255, 0.3)",pane:"linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.24))",paneBorder:"rgba(255, 255, 255, 0.55)",paneShadow:"inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(0, 0, 0, 0.08), 0 4px 10px rgba(20, 30, 45, 0.16)",divider:"rgba(15, 23, 28, 0.16)",track:"linear-gradient(180deg, rgba(0, 0, 0, 0.52), rgba(0, 0, 0, 0.36))",trackShadow:"inset 0 2px 4px rgba(0, 0, 0, 0.4), 0 1px 0 rgba(255, 255, 255, 0.55)",glaze:"rgba(255, 255, 255, 0.22)",page:"radial-gradient(120% 80% at 50% 0%, #eef0f2 0%, #d6dadd 60%, #c3c8cc 100%)",rack:"light"},rt={metal:"#3c4147",ink:"#eef3f7",inkSoft:"#c3ccd4",primary:"#4da3ff",onPrimary:"#04121c",sheenWhite:.4,sheenBlack:1,rings:.035,glare:.12,rim:.7,shadow:"inset 0 1px 1px rgba(255, 255, 255, 0.35), inset 0 -2px 3px rgba(0, 0, 0, 0.45), 0 14px 32px rgba(0, 0, 0, 0.6), 0 3px 8px rgba(0, 0, 0, 0.45)",textShadow:"0 1px 2px rgba(0, 0, 0, 0.55)",pane:"linear-gradient(180deg, rgba(10, 12, 14, 0.55), rgba(10, 12, 14, 0.4))",paneBorder:"rgba(255, 255, 255, 0.08)",paneShadow:"inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -1px 0 rgba(0, 0, 0, 0.4), 0 4px 10px rgba(0, 0, 0, 0.35)",divider:"rgba(220, 230, 240, 0.14)",track:"linear-gradient(180deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.42))",trackShadow:"inset 0 2px 4px rgba(0, 0, 0, 0.6), 0 1px 0 rgba(255, 255, 255, 0.1)",glaze:"rgba(0, 0, 0, 0.2)",page:"radial-gradient(120% 80% at 50% 0%, #34373a 0%, #1d1f21 55%, #111213 100%)",rack:"dark"};function it(e){const t=[`radial-gradient(60% 50% at var(--uc-light-x, 25%) var(--uc-light-y, 15%), rgba(255, 255, 255, ${e.glare}), rgba(255, 255, 255, 0) 70%)`,...(a=e.rings,[[1.3,1],[1.9,.9],[2.9,.7],[4.3,.5]].map(([e,t],r)=>{const i=r%2?"0, 0, 0":"255, 255, 255",o=+(a*t).toFixed(4);return`repeating-radial-gradient(circle at ${$e}, rgba(${i}, ${o}) 0px, rgba(${i}, 0) ${e/2}px, rgba(${i}, ${o}) ${e}px)`})),tt(e.sheenWhite,e.sheenBlack),"radial-gradient(70% 70% at 50% 50%, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0))"];var a;const r=e=>t.map(()=>e).join(", ");return{layers:t,sizes:r("100% 100%"),repeats:r("no-repeat"),positions:r("0 0"),blends:r("normal")}}const ot=e=>{const{layers:t,sizes:a,repeats:r,positions:i,blends:o}=it(e);return{id:"metallic",name:"Metallic",version:12,author:"Ultra Card",description:"Spun aluminium: fine, even rings round a centred spin, with bright sectors that face the light. Set the light to a fixed angle or the real sun in the Hub. Bright silver by day, gunmetal by night.",icon:"mdi:anvil",source:"builtin",tokens:{surface:"glossy",radius:22,radius_sm:14,border_width:0,border_color:"rgba(0, 0, 0, 0)",shadow:e.shadow,page_background:e.page,pane_background:e.pane,pane_border:`1px solid ${e.paneBorder}`,pane_shadow:e.paneShadow,density:"regular",accent:e.primary,recipes:{control:"metallic",track:"metallic",fill:"metallic",pane:"metallic"},font_family:"-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif",light_only:{angle:135},palette:{primary:e.primary,on_primary:e.onPrimary,accent:e.primary,card_bg:e.metal,text:e.ink,text_secondary:e.inkSoft,divider:e.divider}},card:{card_background:e.metal,card_border_radius:22,card_border_width:0,card_padding:22,card_shadow_enabled:!0,card_shadow_color:"rgba(0, 0, 0, 0.35)",card_shadow_horizontal:0,card_shadow_vertical:14,card_shadow_blur:32,card_shadow_spread:0},modules:{button:{style:"metallic"},bar:{bar_style:"metallic"},slider_control:{slider_style:"metallic"},spinbox:{button_style:"metallic",button_shape:"circle"},popup:{trigger_button_style:"metallic"},grid:{grid_style:"style_12"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"compact_controls",accent_color:e.primary,tile_border_radius:12},auto_entity_list:{row_style:"detailed"},unifi:{rack_style:e.rack},activity_feed:{feed_card_style:"outlined"},tabs:{style:"switch_1"}},css:`\n.card-container {\n  position: relative;\n  box-shadow: ${e.shadow};\n  text-shadow: ${e.textShadow};\n  /* Bar value text sits on the groove and the fill, so it stays white here. */\n  --uc-bar-text: #ffffff;\n  --uc-bar-text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);\n  --secondary-background-color: ${e.glaze};\n  --primary-background-color: ${e.glaze};\n}\n/* The spun finish over the card colour, so a Design-tab colour is turned\n   metal too. A card background image or a transparent card replaces it. */\n.card-container:not([style*="background-image"]):not([style*="transparent"]) {\n  background-image: ${t.join(", ")} !important;\n  background-size: ${a} !important;\n  background-repeat: ${r} !important;\n  background-position: ${i} !important;\n  background-blend-mode: ${o} !important;\n}\n/* Drawings (printers, plants) keep their own labels crisp. */\n.card-container svg {\n  text-shadow: none;\n}\n/* The lit rim: a thin bright edge that turns with the light, masked to the\n   border so it never covers the content. */\n.card-container::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  border-radius: inherit;\n  padding: 2.5px;\n  pointer-events: none;\n  background: linear-gradient(${et}, rgba(255, 255, 255, ${e.rim}) 0%, rgba(255, 255, 255, ${(.5*e.rim).toFixed(2)}) 18%, rgba(255, 255, 255, 0.04) 45%, rgba(255, 255, 255, 0.04) 60%, rgba(255, 255, 255, ${(.6*e.rim).toFixed(2)}) 88%, rgba(255, 255, 255, ${(.85*e.rim).toFixed(2)}) 100%);\n  -webkit-mask: ${ke};\n  -webkit-mask-composite: xor;\n  mask: ${ke};\n  mask-composite: exclude;\n}\n/* Metallic controls are silver keys. Only the metallic recipe is touched, so\n   a control a user has switched to another style keeps it. */\n[data-uc-surface="metallic"][data-uc-role="control"] {\n  background: radial-gradient(120% 90% at 30% 0%, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0) 60%), linear-gradient(180deg, #f2f4f6, #c3c9cf) !important;\n  border: 0 !important;\n  box-shadow: inset 0 1px 0 #ffffff, inset 0 -1px 1px rgba(0, 0, 0, 0.2), 0 3px 8px rgba(0, 0, 0, 0.28) !important;\n  color: #15191d !important;\n  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.7);\n}\n[data-uc-surface="metallic"][data-uc-role="control"]:active {\n  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2) !important;\n}\n/* Tracks are grooves turned into the metal. */\n[data-uc-surface="metallic"][data-uc-role="track"]:not([data-uc-palette]) {\n  background: ${e.track} !important;\n  box-shadow: ${e.trackShadow} !important;\n}\n/* Fills keep their own colour (theme, Design tab or colour-by-state) and get\n   a glossy cap. Animated fills keep their effect. */\n[data-uc-surface="metallic"][data-uc-role="fill"]:not([class*="bar-anim-"])::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0.08) 45%, rgba(0, 0, 0, 0.1) 55%, rgba(255, 255, 255, 0.05) 100%);\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4);\n}\n@media (prefers-reduced-transparency: reduce) {\n  .card-container::before { opacity: 0.6; }\n}\n`.trim()}},nt=P(ot(at),ot(rt)),st="#f3e9d2",lt="#1f3a4d",dt="#6b5d4a",ct="#186a7a",pt="#c9543a",ht=x(`\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 24' preserveAspectRatio='none'>\n  <path d='M0 11 C30 3 50 19 80 11 S130 3 160 11 S210 19 240 11 V24 H0Z' fill='${ct}' fill-opacity='.18'/>\n  <path d='M0 16 C30 8 50 24 80 16 S130 8 160 16 S210 24 240 16 V24 H0Z' fill='${ct}' fill-opacity='.3'/>\n  <path d='M0 11 C30 3 50 19 80 11 S130 3 160 11 S210 19 240 11' fill='none' stroke='#ffffff' stroke-opacity='.75' stroke-width='1.5'/>\n</svg>`),ut=x(`\n<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56'>\n  <g fill='${dt}' fill-opacity='.14'>\n    <circle cx='6' cy='9' r='1'/><circle cx='23' cy='4' r='.8'/><circle cx='41' cy='12' r='1'/>\n    <circle cx='14' cy='26' r='.8'/><circle cx='33' cy='30' r='1.1'/><circle cx='50' cy='27' r='.7'/>\n    <circle cx='8' cy='45' r='1'/><circle cx='27' cy='49' r='.8'/><circle cx='45' cy='44' r='1'/><circle cx='52' cy='52' r='.7'/>\n  </g>\n</svg>`),gt=x(`\n<svg xmlns='http://www.w3.org/2000/svg' width='12' height='6'>\n  <path d='M0 3 Q3 0 6 3 T12 3' fill='none' stroke='${dt}' stroke-opacity='.45' stroke-width='1.4'/>\n</svg>`),bt=x(`\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 28'>\n  <g stroke='${pt}' stroke-width='2' stroke-linecap='round' fill='none'>\n    <path d='M11 20 L5 25 M14 22 L10 27 M26 22 L30 27 M29 20 L35 25 M14 11 L12 4 M26 11 L28 4'/>\n  </g>\n  <g fill='${pt}'>\n    <ellipse cx='20' cy='16' rx='11' ry='7'/>\n    <circle cx='8' cy='9' r='4.5'/><circle cx='32' cy='9' r='4.5'/>\n  </g>\n  <g fill='${st}'>\n    <path d='M8 4.5 L10.5 9 L5.5 9 Z'/><path d='M32 4.5 L34.5 9 L29.5 9 Z'/>\n  </g>\n  <circle cx='12' cy='4' r='1.8' fill='${lt}'/><circle cx='28' cy='4' r='1.8' fill='${lt}'/>\n  <circle cx='12.5' cy='3.5' r='.6' fill='#fff'/><circle cx='28.5' cy='3.5' r='.6' fill='#fff'/>\n  <path d='M16 18 Q20 21 24 18' stroke='${lt}' stroke-width='1.2' fill='none' stroke-linecap='round'/>\n</svg>`),mt=x("\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'>\n  <path d='M16 2 L19.6 12 L30 12.5 L21.8 19 L24.7 29.5 L16 23.6 L7.3 29.5 L10.2 19 L2 12.5 L12.4 12 Z' fill='#e9a25b' stroke='#c77f3a' stroke-width='1.2' stroke-linejoin='round'/>\n  <g fill='#c77f3a'>\n    <circle cx='16' cy='8' r='1'/><circle cx='16' cy='13' r='1'/><circle cx='24' cy='14.5' r='1'/><circle cx='8' cy='14.5' r='1'/>\n    <circle cx='20.5' cy='22.5' r='1'/><circle cx='11.5' cy='22.5' r='1'/><circle cx='16' cy='17.5' r='1.2'/>\n  </g>\n</svg>"),ft=x("\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>\n  <circle cx='12' cy='12' r='11' fill='#efe3cc' stroke='#c8b797' stroke-width='1'/>\n  <g fill='none' stroke='#c8b797' stroke-width='1'>\n    <ellipse cx='12' cy='7' rx='2' ry='4.5'/>\n    <ellipse cx='12' cy='7' rx='2' ry='4.5' transform='rotate(72 12 12)'/>\n    <ellipse cx='12' cy='7' rx='2' ry='4.5' transform='rotate(144 12 12)'/>\n    <ellipse cx='12' cy='7' rx='2' ry='4.5' transform='rotate(216 12 12)'/>\n    <ellipse cx='12' cy='7' rx='2' ry='4.5' transform='rotate(288 12 12)'/>\n  </g>\n  <circle cx='12' cy='12' r='1.2' fill='#c8b797'/>\n</svg>"),vt=e=>({id:"beach",name:"Beach",version:2,author:"Ultra Card",description:"Sand cards with waves lapping the bottom edge, a sun glow, sand grain and a rope hairline. Every card scatters its own crabs, starfish and sand dollars. Deep-water text, ocean controls, coral accents.",icon:"mdi:beach",source:"builtin",tokens:{surface:"flat",radius:22,radius_sm:14,border_width:1,border_color:e.hairline,shadow:`0 10px 26px ${e.shadow}, 0 1px 2px ${e.shadowSoft}`,page_background:e.page,pane_background:e.pane,pane_border:`1px solid ${e.paneLine}`,pane_shadow:`inset 0 1px 0 ${e.lip}`,density:"comfortable",accent:e.accent,font_family:"'Nunito', 'Quicksand', 'Varela Round', 'Avenir Next Rounded', system-ui, sans-serif",palette:{primary:e.primary,on_primary:e.onPrimary,accent:e.accent,card_bg:e.card,text:e.text,text_secondary:e.textSoft,divider:e.hairline}},card:{card_background:e.card,card_border_radius:22,card_border_color:e.hairline,card_border_width:1,card_padding:22,card_shadow_enabled:!0,card_shadow_color:e.shadow,card_shadow_horizontal:0,card_shadow_vertical:10,card_shadow_blur:26,card_shadow_spread:0},modules:{button:{style:"flat"},bar:{bar_style:"flat"},slider_control:{slider_style:"flat"},spinbox:{button_style:"flat",button_shape:"circle"},popup:{trigger_button_style:"flat"},grid:{grid_style:"style_14"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"iconic_soft",accent_color:e.accent,tile_border_radius:16},auto_entity_list:{row_style:"card"},unifi:{rack_style:"light"},activity_feed:{feed_card_style:"elevated"},tabs:{style:"simple"}},css:`\n.card-container {\n  /* This card's stretch of beach, from its seeds. */\n  --b-s1: var(--uc-card-seed-1, 0.5);\n  --b-s2: var(--uc-card-seed-2, 0.5);\n  --b-s3: var(--uc-card-seed-3, 0.5);\n  --b-tide: calc(16px + var(--b-s3) * 12px);\n  --b-sun-x: calc(60% + var(--b-s1) * 40%);\n  /* Each find is on the sand only when its seed clears the bar; otherwise its size collapses to 0. */\n  /* Small, and down at the water's edge under the content, so a find never sits behind text. */\n  --b-crab: calc(clamp(0, (var(--b-s1) - 0.45) * 20, 1) * 28px);\n  --b-star: calc(clamp(0, (var(--b-s3) - 0.5) * 20, 1) * 20px);\n  --b-dollar: calc(clamp(0, (0.5 - (var(--b-s1) + var(--b-s2)) / 2) * 20, 1) * 15px);\n  --b-sand-line: calc(100% - 3px);\n  background-color: ${e.card} !important;\n  /* Layers, top to bottom: the finds (small, down in the card's bottom padding so they never sit behind text), waves at the foot, rope under the top edge, sun glow, sand grain, sky wash. */\n  background-image:\n    ${bt},\n    ${mt},\n    ${ft},\n    ${e.waves},\n    ${e.rope},\n    radial-gradient(circle at var(--b-sun-x) -8%, rgba(${e.sun}, 0.55) 0%, rgba(${e.sun}, 0.18) 18%, rgba(${e.sun}, 0) 42%),\n    ${e.grain},\n    linear-gradient(180deg, ${e.sky} 0%, rgba(24, 106, 122, 0) 45%) !important;\n  background-repeat: no-repeat, no-repeat, no-repeat, no-repeat, repeat-x, no-repeat, repeat, no-repeat !important;\n  background-size:\n    var(--b-crab) calc(var(--b-crab) * 0.7),\n    var(--b-star) var(--b-star),\n    var(--b-dollar) var(--b-dollar),\n    100% var(--b-tide), 12px 6px, auto, 56px 56px, auto !important;\n  background-position:\n    calc(64% + var(--b-s2) * 34%) var(--b-sand-line),\n    calc(30% + var(--b-s1) * 22%) var(--b-sand-line),\n    calc(50% + var(--b-s3) * 18%) var(--b-sand-line),\n    bottom center, left 9px, 0 0, 0 0, 0 0 !important;\n  box-shadow:\n    inset 0 1px 0 ${e.lip},\n    0 10px 26px ${e.shadow},\n    0 1px 2px ${e.shadowSoft} !important;\n}\n`.trim()}),yt=Object.assign(Object.assign({},P(vt({card:st,page:"linear-gradient(180deg, #c8e1ee 0%, #eaf2f4 55%, #e6dbc3 100%)",pane:"rgba(255, 255, 255, 0.42)",paneLine:"rgba(107, 93, 74, 0.22)",text:lt,textSoft:dt,primary:ct,onPrimary:"#ffffff",accent:pt,hairline:"rgba(107, 93, 74, 0.28)",lip:"rgba(255, 255, 255, 0.7)",shadow:"rgba(31, 58, 77, 0.14)",shadowSoft:"rgba(31, 58, 77, 0.08)",sun:"255, 196, 110",sky:"rgba(24, 106, 122, 0.06)",waves:ht,grain:ut,rope:gt}),vt({card:"#1c2a35",page:"linear-gradient(180deg, #08131d 0%, #0f2232 55%, #2a2b28 100%)",pane:"rgba(255, 255, 255, 0.06)",paneLine:"rgba(214, 200, 170, 0.16)",text:"#f1e7d0",textSoft:"#b5c0c6",primary:"#58bccb",onPrimary:"#0b1e27",accent:"#ff8f70",hairline:"rgba(214, 200, 170, 0.2)",lip:"rgba(255, 255, 255, 0.07)",shadow:"rgba(0, 0, 0, 0.45)",shadowSoft:"rgba(0, 0, 0, 0.3)",sun:"210, 225, 255",sky:"rgba(88, 188, 203, 0.06)",waves:(xt="#58bccb",x(`\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 24' preserveAspectRatio='none'>\n  <path d='M0 11 C30 3 50 19 80 11 S130 3 160 11 S210 19 240 11 V24 H0Z' fill='${xt}' fill-opacity='.22'/>\n  <path d='M0 16 C30 8 50 24 80 16 S130 8 160 16 S210 24 240 16 V24 H0Z' fill='${xt}' fill-opacity='.36'/>\n  <path d='M0 11 C30 3 50 19 80 11 S130 3 160 11 S210 19 240 11' fill='none' stroke='#dff4ff' stroke-opacity='.6' stroke-width='1.5'/>\n</svg>`)),grain:x("\n<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56'>\n  <g fill='#d6c8aa' fill-opacity='.16'>\n    <circle cx='6' cy='9' r='1'/><circle cx='23' cy='4' r='.8'/><circle cx='41' cy='12' r='1'/>\n    <circle cx='14' cy='26' r='.8'/><circle cx='33' cy='30' r='1.1'/><circle cx='50' cy='27' r='.7'/>\n    <circle cx='8' cy='45' r='1'/><circle cx='27' cy='49' r='.8'/><circle cx='45' cy='44' r='1'/><circle cx='52' cy='52' r='.7'/>\n  </g>\n</svg>"),rope:x("\n<svg xmlns='http://www.w3.org/2000/svg' width='12' height='6'>\n  <path d='M0 3 Q3 0 6 3 T12 3' fill='none' stroke='#b5a27f' stroke-opacity='.5' stroke-width='1.4'/>\n</svg>")}))),{version:3});var xt;const wt="#ff4fd8",_t="#4ff0ff",kt=x(`\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'>\n  <defs>\n    <linearGradient id='g' x1='0' y1='0' x2='0' y2='1'>\n      <stop offset='0' stop-color='${wt}'/><stop offset='.55' stop-color='#ff7ac8'/><stop offset='1' stop-color='#ffb347'/>\n    </linearGradient>\n    <clipPath id='c'>\n      <rect x='0' y='0' width='120' height='62'/><rect x='0' y='66' width='120' height='10'/><rect x='0' y='80' width='120' height='8'/>\n      <rect x='0' y='92' width='120' height='6'/><rect x='0' y='102' width='120' height='4'/><rect x='0' y='110' width='120' height='3'/>\n    </clipPath>\n  </defs>\n  <circle cx='60' cy='60' r='54' fill='url(#g)' clip-path='url(#c)' opacity='.6'/>\n</svg>`),Mt=x(`\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 90' preserveAspectRatio='none'>\n  <defs>\n    <linearGradient id='f' x1='0' y1='0' x2='0' y2='1'>\n      <stop offset='0' stop-color='${_t}' stop-opacity='0'/><stop offset='1' stop-color='${_t}' stop-opacity='.5'/>\n    </linearGradient>\n  </defs>\n  <path fill='none' stroke='url(#f)' stroke-width='1'\n    d='M-160 90 L200 -70 M-80 90 L200 -70 M0 90 L200 -70 M60 90 L200 -70 M120 90 L200 -70 M160 90 L200 -70 M200 90 L200 -70 M240 90 L200 -70 M280 90 L200 -70 M340 90 L200 -70 M400 90 L200 -70 M480 90 L200 -70 M560 90 L200 -70 M0 6 H400 M0 14 H400 M0 24 H400 M0 36 H400 M0 50 H400 M0 67 H400 M0 88 H400'/>\n</svg>`),St=e=>({id:"vapor",name:"Vapor",version:3,author:"Ultra Card",description:"Vaporwave: midnight purple, a striped sunset sun, a cyan perspective grid, VHS scanlines and a hot-pink neon rim. Every card is a different frame: some get the sun, some the grid, some both, some just stars.",icon:"mdi:weather-sunset",source:"builtin",tokens:{surface:"glass",radius:14,radius_sm:10,blur:10,border_width:1,border_color:`rgba(${e.pink}, 0.55)`,shadow:e.glow,page_background:e.page,pane_background:`rgba(${e.pink}, 0.08)`,pane_border:`1px solid rgba(${e.pink}, 0.35)`,pane_shadow:`0 0 10px rgba(${e.pink}, 0.15), inset 0 0 12px rgba(${e.cyan}, 0.06)`,density:"regular",accent:e.accent,font_family:"'Orbitron', 'Exo 2', 'Michroma', 'Audiowide', 'Trebuchet MS', system-ui, sans-serif",palette:{primary:e.primary,on_primary:e.onPrimary,accent:e.accent,card_bg:e.card,text:e.text,text_secondary:e.textSoft,divider:`rgba(${e.pink}, 0.3)`}},card:{card_background:e.card,card_border_radius:14,card_border_color:`rgba(${e.pink}, 0.55)`,card_border_width:1,card_padding:18,card_shadow_enabled:!0,card_shadow_color:`rgba(${e.pink}, 0.28)`,card_shadow_horizontal:0,card_shadow_vertical:0,card_shadow_blur:22,card_shadow_spread:0},modules:{button:{style:"neon-glow"},bar:{bar_style:"neon-glow"},slider_control:{slider_style:"neon-glow"},spinbox:{button_style:"neon-glow",button_shape:"rounded"},popup:{trigger_button_style:"neon-glow"},grid:{grid_style:"style_17"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"graph_glow",accent_color:e.accent,tile_border_radius:12},auto_entity_list:{row_style:"slim"},unifi:{rack_style:"blueprint"},activity_feed:{feed_card_style:"flat"},tabs:{style:"modern"}},css:`\n.card-container {\n  /* This card's frame, from its seeds. */\n  --v-s1: var(--uc-card-seed-1, 0.5);\n  --v-s2: var(--uc-card-seed-2, 0.5);\n  --v-s3: var(--uc-card-seed-3, 0.5);\n  /* Sky: a sun on about two cards in five (size collapses to 0 when the seed\n     misses), anywhere from high in one corner to setting low behind the grid,\n     at anything from a small distant disc to a huge close one. */\n  --v-sun: calc(clamp(0, (var(--v-s3) - 0.6) * 20, 1) * (64px + (1 - var(--v-s3)) * 300px));\n  --v-sun-x: calc(-6% + var(--v-s1) * 112%);\n  --v-sun-y: calc(-14% + var(--v-s2) * 84%);\n  --v-haze: calc(190 + var(--v-s2) * 130); /* cyan .. violet .. pink */\n  --v-haze-x: calc(10% + var(--v-s3) * 80%);\n  /* The grid runs off the foot of about two cards in three; the others end in haze. */\n  --v-horizon: calc(clamp(0, (var(--v-s1) - 0.34) * 20, 1) * (48px + var(--v-s2) * 40px));\n  --v-sky: hsl(calc(250 + var(--v-s1) * 40) ${e.skySL});\n  background-color: ${e.card} !important;\n  /* Layers, top to bottom: grid at the foot, sun, three stars, haze, scanlines, night gradient. */\n  background-image:\n    ${e.grid},\n    ${kt},\n    radial-gradient(circle 1.2px at calc(var(--v-s2) * 100%) calc(6% + var(--v-s1) * 30%), rgba(255, 255, 255, 0.9) 0, rgba(255, 255, 255, 0) 100%),\n    radial-gradient(circle 1px at calc(var(--v-s3) * 100%) calc(4% + var(--v-s2) * 34%), rgba(255, 255, 255, 0.8) 0, rgba(255, 255, 255, 0) 100%),\n    radial-gradient(circle 1.5px at calc(100% - var(--v-s1) * 100%) calc(8% + var(--v-s3) * 26%), rgba(${e.cyan}, 0.9) 0, rgba(${e.cyan}, 0) 100%),\n    radial-gradient(ellipse at var(--v-haze-x) 110%, hsl(var(--v-haze) 100% 65% / 0.3) 0%, hsl(var(--v-haze) 100% 65% / 0) 55%),\n    repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.07) 0 1px, rgba(0, 0, 0, 0) 1px 3px),\n    linear-gradient(180deg, var(--v-sky) 0%, ${e.card} 55%, ${e.cardDeep} 100%) !important;\n  background-repeat: no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, no-repeat, repeat, no-repeat !important;\n  background-size: 100% var(--v-horizon), var(--v-sun) var(--v-sun), auto, auto, auto, auto, auto, auto !important;\n  background-position: bottom center, var(--v-sun-x) var(--v-sun-y), 0 0, 0 0, 0 0, 0 0, 0 0, 0 0 !important;\n  box-shadow: ${e.glow} !important;\n  text-shadow: 0 0 8px rgba(${e.pink}, 0.25);\n  letter-spacing: 0.03em;\n}\n`.trim()}),Tt=Object.assign(Object.assign({},P(St({card:"#fbeaff",cardDeep:"#e9e2ff",page:"linear-gradient(180deg, #ffd7f1 0%, #dccfff 55%, #bdf1fb 100%)",text:"#2a1052",textSoft:"#5e3f8c",primary:"#b0168f",onPrimary:"#ffffff",accent:"#007f94",pink:"176, 22, 143",cyan:"0, 127, 148",glow:(Ot="176, 22, 143",`0 0 0 1px rgba(${Ot}, 0.55), 0 0 22px rgba(${Ot}, 0.28), 0 0 44px rgba(0, 127, 148, 0.14), 0 12px 30px rgba(90, 30, 120, 0.18)`),grid:(Lt="#007f94",x(`\n<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 90' preserveAspectRatio='none'>\n  <defs>\n    <linearGradient id='f' x1='0' y1='0' x2='0' y2='1'>\n      <stop offset='0' stop-color='${Lt}' stop-opacity='0'/><stop offset='1' stop-color='${Lt}' stop-opacity='.6'/>\n    </linearGradient>\n  </defs>\n  <path fill='none' stroke='url(#f)' stroke-width='1'\n    d='M-160 90 L200 -70 M-80 90 L200 -70 M0 90 L200 -70 M60 90 L200 -70 M120 90 L200 -70 M160 90 L200 -70 M200 90 L200 -70 M240 90 L200 -70 M280 90 L200 -70 M340 90 L200 -70 M400 90 L200 -70 M480 90 L200 -70 M560 90 L200 -70 M0 6 H400 M0 14 H400 M0 24 H400 M0 36 H400 M0 50 H400 M0 67 H400 M0 88 H400'/>\n</svg>`)),skySL:"85% 92%"}),St({card:"#160b2b",cardDeep:"#0e0821",page:"linear-gradient(180deg, #08041a 0%, #180b3a 55%, #2d1058 100%)",text:"#f3e8ff",textSoft:"#b8a3dc",primary:wt,onPrimary:"#1a0626",accent:_t,pink:"255, 79, 216",cyan:"79, 240, 255",glow:"0 0 0 1px rgba(255, 79, 216, 0.55), 0 0 22px rgba(255, 79, 216, 0.28), 0 0 44px rgba(79, 240, 255, 0.14), 0 12px 30px rgba(0, 0, 0, 0.5)",grid:Mt,skySL:"62% 15%"}))),{version:4,description:"Vaporwave: a pastel sunset sky by day, midnight purple by night, a striped sunset sun, a perspective grid, VHS scanlines and a neon rim. Every card is a different frame."});var Lt,Ot;const Ft="var(--uc-card-hue, 340)",Ct="#2a1838",At=e=>{const t=(t,a,r)=>((e,t,a)=>void 0===a?`hsl(${Ft} ${e}% ${t}%)`:`hsl(${Ft} ${e}% ${t}% / ${a})`)(t,Math.round(a*e.light),r),a=t=>`rgba(255, 255, 255, ${+(t*e.glare).toFixed(3)})`,r=`inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -2px 0 rgba(255, 255, 255, 0.55), inset 0 0 0 3px ${t(92,56,.42)}, inset 0 0 36px ${t(96,46,.62)}, inset 0 -16px 22px ${t(96,44,.5)}, 0 12px 26px ${t(80,40,.42)}, 0 2px 6px ${t(80,35,.35)}`;return{id:"gummy",name:"Gummy",version:4,author:"Ultra Card",description:"Gummy-bear cards: every card its own candy colour, rendered as translucent jelly that catches the light differently on each card. Dark-plum ink, liquorice controls.",icon:"mdi:candy",source:"builtin",tokens:{surface:"glossy",radius:26,radius_sm:18,border_width:0,border_color:"transparent",shadow:r,page_background:e.page,pane_background:`linear-gradient(180deg, ${t(90,88)}, ${t(92,78)})`,pane_border:"none",pane_shadow:`inset 0 -1px 0 ${a(.6)}, inset 0 0 0 2px ${t(90,66,.3)}, inset 0 0 12px ${t(95,55,.45)}, inset 0 -6px 10px ${t(95,50,.4)}, 0 3px 8px ${t(80,40,.25)}`,density:"comfortable",accent:`hsl(calc(${Ft} + 40) 90% 52%)`,font_family:"'Baloo 2', 'Fredoka', 'Nunito', 'Varela Round', 'Quicksand', system-ui, sans-serif",palette:{primary:e.primary,on_primary:e.onPrimary,accent:`hsl(calc(${Ft} + 40) 90% 52%)`,card_bg:t(88,72),text:e.ink,text_secondary:e.inkSoft,divider:e.divider}},card:{card_background:t(88,72),card_border_radius:26,card_border_color:"transparent",card_border_width:0,card_padding:20,card_shadow_enabled:!0,card_shadow_color:t(80,40,.42),card_shadow_horizontal:0,card_shadow_vertical:12,card_shadow_blur:26,card_shadow_spread:0},modules:{button:{style:"glossy"},bar:{bar_style:"glossy"},slider_control:{slider_style:"glossy"},spinbox:{button_style:"glossy",button_shape:"circle"},popup:{trigger_button_style:"glossy"},grid:{grid_style:"style_14"},navigation:{nav_style:"uc_ios_glass"},area_summary:{style_preset:"iconic_soft",tile_border_radius:20},auto_entity_list:{row_style:"card"},unifi:{rack_style:"light"},activity_feed:{feed_card_style:"elevated"},tabs:{style:"switch_2"}},css:`\n.card-container {\n  /* Companions that must follow the per-card hue rather than a fixed palette. */\n  --secondary-background-color: ${t(90,86)};\n  --primary-background-color: ${t(90,82)};\n  --input-fill-color: ${t(90,86)};\n  --mdc-select-fill-color: ${t(90,86)};\n  --mdc-text-field-fill-color: ${t(90,86)};\n  --mdc-theme-surface: ${t(88,72)};\n  /* Where this card catches the light, from its own seeds. */\n  --g-s1: var(--uc-card-seed-1, 0.5);\n  --g-s2: var(--uc-card-seed-2, 0.5);\n  --g-s3: var(--uc-card-seed-3, 0.5);\n  --g-x: calc(14% + var(--g-s1) * 56%);\n  --g-y: calc(3% + var(--g-s2) * 14%);\n  --g-w: calc(22% + var(--g-s3) * 26%);\n  --g-h: calc(9% + var(--g-s2) * 10%);\n  --g-a: calc(96deg + var(--g-s3) * 48deg);\n  --g-p: calc(28% + var(--g-s1) * 30%);\n  background-color: ${t(88,72)} !important;\n  /* Layers, top to bottom: hot core, specular bloom, sheen band, floor reflection, saturated pool, jelly body. */\n  background-image:\n    radial-gradient(ellipse calc(var(--g-w) * 0.32) calc(var(--g-h) * 0.42) at calc(var(--g-x) - var(--g-w) * 0.14) calc(var(--g-y) + 1%), ${a(.9)} 0%, ${a(.7)} 45%, rgba(255, 255, 255, 0) 100%),\n    radial-gradient(ellipse var(--g-w) var(--g-h) at var(--g-x) var(--g-y), ${a(.6)} 0%, ${a(.2)} 45%, rgba(255, 255, 255, 0) 100%),\n    linear-gradient(var(--g-a), rgba(255, 255, 255, 0) calc(var(--g-p) - 14%), ${a(.2)} var(--g-p), rgba(255, 255, 255, 0) calc(var(--g-p) + 12%)),\n    radial-gradient(ellipse calc(18% + var(--g-s2) * 16%) 8% at calc(56% + var(--g-s3) * 34%) 95%, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0) 100%),\n    radial-gradient(ellipse 70% 45% at calc(30% + var(--g-s1) * 40%) 108%, ${t(95,58,.9)} 0%, ${t(95,58,0)} 70%),\n    radial-gradient(ellipse 110% 75% at calc(35% + var(--g-s2) * 30%) 45%, ${t(86,80)} 0%, ${t(90,72)} 60%, ${t(94,62)} 100%) !important;\n  border: none !important;\n  box-shadow: ${r} !important;\n}\n/* Nested surfaces are smaller gummies: lighter body, their own bloom and sheen, the same glowing rim. */\n[style*="--uc-design-surface"] {\n  background-color: ${t(90,84)};\n  background-image:\n    radial-gradient(ellipse calc(14% + var(--g-s3) * 14%) 45% at calc(10% + var(--g-s2) * 30%) 0%, ${a(.65)} 0%, ${a(0)} 100%),\n    linear-gradient(calc(100deg + var(--g-s1) * 40deg), ${a(0)} 35%, ${a(.18)} 50%, ${a(0)} 62%),\n    linear-gradient(180deg, ${t(90,88)}, ${t(92,78)});\n  box-shadow: inset 0 -1px 0 ${a(.6)}, inset 0 0 0 2px ${t(90,66,.3)}, inset 0 0 12px ${t(95,55,.45)}, inset 0 -6px 10px ${t(95,50,.4)}, 0 3px 8px ${t(80,40,.25)};\n}\n`.trim()}},Pt=Object.assign(Object.assign({},P(At({light:1,glare:1,page:"#f7f3ec",ink:Ct,inkSoft:"#35243f",primary:"#3a2350",onPrimary:"#ffffff",divider:"rgba(42, 24, 56, 0.18)"}),At({light:.32,glare:.35,page:"#120d16",ink:"#fff1fb",inkSoft:"#f0dcf3",primary:"#ffd9f1",onPrimary:Ct,divider:"rgba(255, 241, 251, 0.18)"}))),{version:5}),jt="#5a3218",Rt=[[78,140,1],[182,420,.8]],zt=e=>x(`\n<svg xmlns='http://www.w3.org/2000/svg' width='208' height='600'>\n  <defs>\n    <radialGradient id='kl'><stop offset='0' stop-color='rgb(235,128,0)'/><stop offset='1' stop-color='rgb(128,128,0)' stop-opacity='0'/></radialGradient>\n    <radialGradient id='kR'><stop offset='0' stop-color='rgb(21,128,0)'/><stop offset='1' stop-color='rgb(128,128,0)' stop-opacity='0'/></radialGradient>\n    <radialGradient id='kc'><stop offset='0' stop-color='${e.knot}' stop-opacity='.75'/><stop offset='.5' stop-color='${e.knot}' stop-opacity='.45'/><stop offset='.9' stop-color='${e.knot}' stop-opacity='.6'/><stop offset='1' stop-color='${e.knot}' stop-opacity='.2'/></radialGradient>\n    <radialGradient id='kh'><stop offset='0' stop-color='${e.knot}' stop-opacity='.45'/><stop offset='.4' stop-color='${e.knot}' stop-opacity='.18'/><stop offset='1' stop-color='${e.knot}' stop-opacity='0'/></radialGradient>\n    <filter id='kr' x='-50%' y='-50%' width='200%' height='200%'>\n      <feTurbulence type='fractalNoise' baseFrequency='0.35' numOctaves='2' seed='3' result='n'/>\n      <feDisplacementMap in='SourceGraphic' in2='n' scale='2.2' xChannelSelector='R' yChannelSelector='G'/>\n    </filter>\n    <filter id='d' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>\n      <feGaussianBlur in='SourceGraphic' stdDeviation='4' result='m'/>\n      <feTurbulence type='fractalNoise' baseFrequency='0.16 0.0035' numOctaves='4' seed='5' stitchTiles='stitch'/>\n      <feColorMatrix values='${e.figure}  1.7 0 0 0 -0.7' result='g'/>\n      <feDisplacementMap in='g' in2='m' scale='44' xChannelSelector='R' yChannelSelector='G'/>\n    </filter>\n    <filter id='l' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>\n      <feGaussianBlur in='SourceGraphic' stdDeviation='4' result='m'/>\n      <feTurbulence type='fractalNoise' baseFrequency='0.09 0.005' numOctaves='3' seed='13' stitchTiles='stitch'/>\n      <feColorMatrix values='${e.streak}  1.4 0 0 0 -0.9' result='g'/>\n      <feDisplacementMap in='g' in2='m' scale='44' xChannelSelector='R' yChannelSelector='G'/>\n    </filter>\n    <filter id='p' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>\n      <feTurbulence type='fractalNoise' baseFrequency='0.9 0.9' numOctaves='1' seed='2' stitchTiles='stitch'/>\n      <feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.3 0 0 0 -0.08'/>\n    </filter>\n    <g id='m'><rect width='100%' height='100%' fill='rgb(128,128,0)'/>${Rt.map(([e,t,a])=>`\n  <g transform='translate(${e} ${t}) scale(${a})'>\n    <ellipse cx='-10' rx='14' ry='70' fill='url(#kl)'/>\n    <ellipse cx='10' rx='14' ry='70' fill='url(#kR)'/>\n  </g>`).join("")}</g>\n  </defs>\n  <rect width='100%' height='100%' fill='${e.base}'/>\n  <g filter='url(#l)'><use href='#m'/></g>\n  <g filter='url(#d)'><use href='#m'/></g>\n  <rect width='100%' height='100%' filter='url(#p)'/>\n  ${Rt.map(([t,a,r])=>((e,t,a,r)=>`\n  <g transform='translate(${e} ${t}) scale(${a})'>\n    <ellipse rx='11' ry='46' fill='url(#kh)'/>\n    <ellipse rx='8' ry='12.5' fill='url(#kc)' filter='url(#kr)'/>\n    <g fill='none' stroke='${r}' filter='url(#kr)'>\n      <ellipse rx='8' ry='12.5' stroke-opacity='.85' stroke-width='1.8'/>\n      <ellipse rx='6.5' ry='10.5' stroke-opacity='.4' stroke-width='.9'/>\n      <ellipse rx='4.6' ry='7.5' stroke-opacity='.45' stroke-width='.8'/>\n      <ellipse rx='2.8' ry='4.6' stroke-opacity='.5' stroke-width='.7'/>\n      <path d='M-0.6 -2.5 L0.4 0.5 L-0.3 3' stroke-opacity='.7' stroke-width='.6'/>\n    </g>\n  </g>`)(t,a,r,e.knot)).join("")}\n  <g>\n    <rect x='0' y='0' width='2' height='100%' fill='${e.seam}' fill-opacity='.85'/><rect x='2' y='0' width='1' height='100%' fill='${e.seamLit}' fill-opacity='.3'/>\n    <rect x='52' y='0' width='2' height='100%' fill='${e.seam}' fill-opacity='.85'/><rect x='54' y='0' width='1' height='100%' fill='${e.seamLit}' fill-opacity='.3'/>\n    <rect x='104' y='0' width='2' height='100%' fill='${e.seam}' fill-opacity='.85'/><rect x='106' y='0' width='1' height='100%' fill='${e.seamLit}' fill-opacity='.3'/>\n    <rect x='156' y='0' width='2' height='100%' fill='${e.seam}' fill-opacity='.85'/><rect x='158' y='0' width='1' height='100%' fill='${e.seamLit}' fill-opacity='.3'/>\n    <rect x='51' y='0' width='1' height='100%' fill='${e.seam}' fill-opacity='.35'/><rect x='103' y='0' width='1' height='100%' fill='${e.seam}' fill-opacity='.35'/>\n    <rect x='155' y='0' width='1' height='100%' fill='${e.seam}' fill-opacity='.35'/><rect x='207' y='0' width='1' height='100%' fill='${e.seam}' fill-opacity='.35'/>\n  </g>\n</svg>`),It=zt({base:jt,figure:"0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 0 0.01",streak:"0 0 0 0 0.85  0 0 0 0 0.55  0 0 0 0 0.3",knot:"#1f0f05",seam:"#1a0d05",seamLit:"#c48a55"}),Nt=e=>({id:"wood",name:"Wood",version:3,author:"Ultra Card",description:"Varnished mahogany planks with real grain, seams and knots, offset per card. Pale maple controls, amber indicators, routed recesses.",icon:"mdi:tree",source:"builtin",tokens:{surface:"neumorphic",radius:12,radius_sm:10,border_width:1,border_color:e.edge,shadow:`inset 0 1px 0 rgba(${e.lit}, 0.18), inset 0 -1px 0 rgba(0, 0, 0, 0.5), 0 10px 24px ${e.drop}`,page_background:e.page,pane_background:`linear-gradient(180deg, ${e.recessTop} 0%, ${e.recessBottom} 100%)`,pane_border:`1px solid ${e.edge}`,pane_shadow:`inset 0 2px 6px ${e.recessShadow}, inset 0 -1px 0 rgba(${e.lit}, 0.12), 0 1px 0 rgba(${e.lit}, 0.16)`,density:"regular",accent:e.accent,font_family:"'Lora', 'Merriweather', 'Source Serif 4', Georgia, 'Times New Roman', serif",palette:{primary:e.primary,on_primary:e.onPrimary,accent:e.accent,card_bg:e.base,text:e.ink,text_secondary:e.inkSoft,divider:e.divider}},card:{card_background:e.base,card_border_radius:12,card_border_color:e.edge,card_border_width:1,card_padding:18,card_shadow_enabled:!0,card_shadow_color:`${e.drop}`,card_shadow_horizontal:0,card_shadow_vertical:10,card_shadow_blur:24,card_shadow_spread:0},modules:{button:{style:"embossed"},bar:{bar_style:"embossed"},slider_control:{slider_style:"embossed"},spinbox:{button_style:"embossed",button_shape:"rounded"},popup:{trigger_button_style:"embossed"},grid:{grid_style:"style_12"},navigation:{nav_style:"uc_minimal"},area_summary:{style_preset:"iconic_soft",accent_color:e.accent,tile_border_radius:10},auto_entity_list:{row_style:"card"},unifi:{rack_style:"dark"},activity_feed:{feed_card_style:"elevated"},tabs:{style:"simple_3"}},css:`\n.card-container {\n  /* Which stretch of the wall this card shows. */\n  --w-s1: var(--uc-card-seed-1, 0.5);\n  --w-s2: var(--uc-card-seed-2, 0.5);\n  background-color: ${e.base} !important;\n  /* Layers, top to bottom: vignette, varnish sheen, planks. */\n  background-image:\n    radial-gradient(ellipse 120% 95% at 50% 40%, rgba(0, 0, 0, 0) 55%, ${e.vignette} 100%),\n    linear-gradient(180deg, rgba(${e.litVarnish}, 0.14) 0%, rgba(${e.litVarnish}, 0) 40%, rgba(0, 0, 0, 0) 70%, rgba(0, 0, 0, 0.16) 100%),\n    ${e.planks} !important;\n  background-repeat: no-repeat, no-repeat, repeat !important;\n  background-size: auto, auto, 208px 600px !important;\n  background-position: 0 0, 0 0, calc(var(--w-s1) * 208px) calc(var(--w-s2) * 600px) !important;\n  border: 1px solid ${e.edge} !important;\n  box-shadow:\n    inset 0 1px 0 rgba(${e.lit}, 0.18),\n    inset 0 -1px 0 rgba(0, 0, 0, 0.5),\n    inset 1px 0 0 rgba(${e.lit}, 0.06),\n    inset -1px 0 0 rgba(0, 0, 0, 0.3),\n    0 10px 24px ${e.drop} !important;\n  text-shadow: ${e.textShadow};\n}\n/* Nested surfaces are routed recesses: dark, with a lit lower lip like the slider tracks. */\n[style*="--uc-design-surface"] {\n  background-image: linear-gradient(180deg, ${e.recessTop} 0%, ${e.recessBottom} 100%);\n  box-shadow: inset 0 2px 6px ${e.recessShadow}, inset 0 -1px 0 rgba(${e.lit}, 0.12), 0 1px 0 rgba(${e.lit}, 0.16);\n}\n`.trim()}),qt=Object.assign(Object.assign({},P(Nt({base:"#d8b78c",edge:"#9c7449",page:"#efe5d4",ink:"#2b170a",inkSoft:"#4f3219",primary:"#5a3218",onPrimary:"#f3e4c8",accent:"#8a4a0f",divider:"rgba(43, 23, 10, 0.18)",planks:zt({base:"#d8b78c",figure:"0 0 0 0 0.45  0 0 0 0 0.27  0 0 0 0 0.12",streak:"0 0 0 0 1  0 0 0 0 0.93  0 0 0 0 0.8",knot:"#7d5634",seam:"#6b4423",seamLit:"#fff3dc"}),recessTop:"#c4a074",recessBottom:"#d6b58b",recessShadow:"rgba(70, 40, 15, 0.45)",lit:"255, 248, 230",litVarnish:"255, 250, 235",drop:"rgba(80, 50, 20, 0.22)",vignette:"rgba(90, 55, 20, 0.22)",textShadow:"0 1px 0 rgba(255, 245, 225, 0.35)"}),Nt({base:jt,edge:"#2a160a",page:"#1f120a",ink:"#f3e4c8",inkSoft:"#d9bd97",primary:"#e6c08f",onPrimary:"#3a2210",accent:"#e0953f",divider:"rgba(243, 228, 200, 0.16)",planks:It,recessTop:"#24120a",recessBottom:"#3b2010",recessShadow:"rgba(0, 0, 0, 0.75)",lit:"255, 200, 140",litVarnish:"255, 210, 150",drop:"rgba(20, 8, 2, 0.55)",vignette:"rgba(20, 8, 2, 0.5)",textShadow:"0 1px 0 rgba(0, 0, 0, 0.45)"}))),{version:3,description:"Wooden planks with real grain, seams and knots, offset per card: pale oak with walnut controls by day, varnished mahogany with maple controls by night."});function Bt(e,t,a,r,i){const o=`${"light"===r?"inset 1px 1px 0 rgba(255, 255, 255, 0.9), inset -1px -1px 0 rgba(0, 0, 0, 0.08)":"inset 1px 1px 0 rgba(255, 255, 255, 0.06), inset -1px -1px 0 rgba(0, 0, 0, 0.3)"}, 10px 10px 22px ${i.dark}, -10px -10px 22px ${i.light}`,n=`5px 5px 12px ${i.dark}, -5px -5px 12px ${i.light}`,s=`inset 5px 5px 10px ${i.dark}, inset -5px -5px 10px ${i.light}`;return{id:e,name:t,version:1,author:"Ultra Card",description:"light"===r?"Soft UI in a pale grey: one material lit from the top-left, raised cards and controls, recessed panels, no lines anywhere.":"Soft UI in charcoal: one material lit from the top-left, raised cards and controls, recessed panels, no lines anywhere.",icon:a,source:"builtin",tokens:{surface:"neumorphic",radius:22,radius_sm:16,border_width:0,border_color:"transparent",shadow:o,page_background:i.surface,pane_background:i.surface,pane_border:"none",pane_shadow:s,density:"comfortable",accent:i.accent,font_family:"'Nunito', 'Poppins', 'Quicksand', 'Varela Round', system-ui, sans-serif",palette:{primary:i.primary,on_primary:i.onPrimary,accent:i.accent,card_bg:i.surface,text:i.text,text_secondary:i.textSoft,divider:"transparent"}},card:{card_background:i.surface,card_border_radius:22,card_border_color:"transparent",card_border_width:0,card_padding:22,card_shadow_enabled:!0,card_shadow_color:i.dark,card_shadow_horizontal:10,card_shadow_vertical:10,card_shadow_blur:22,card_shadow_spread:0},modules:{button:{style:"neumorphic"},bar:{bar_style:"neumorphic"},slider_control:{slider_style:"neumorphic"},spinbox:{button_style:"neumorphic",button_shape:"circle"},popup:{trigger_button_style:"neumorphic"},grid:{grid_style:"style_19"},navigation:{nav_style:"uc_neumorphic"},area_summary:{style_preset:"iconic_soft",accent_color:i.accent,tile_border_radius:18},auto_entity_list:{row_style:"card"},unifi:{rack_style:"light"===r?"light":"dark"},activity_feed:{feed_card_style:"flat"},tabs:{style:"switch_2"}},css:`\n.card-container {\n  --secondary-background-color: ${i.surface};\n  --primary-background-color: ${i.surface};\n  --input-fill-color: ${i.surface};\n  --mdc-select-fill-color: ${i.surface};\n  --mdc-text-field-fill-color: ${i.surface};\n  --divider-color: transparent;\n  background-color: ${i.surface} !important;\n  /* A barely-there sheen toward the light so the slab reads as a solid, not a flat fill. */\n  background-image: linear-gradient(145deg, ${i.light}22 0%, ${i.surface}00 45%, ${i.dark}1f 100%) !important;\n  border: none !important;\n  box-shadow: ${o} !important;\n}\n/* Nested surfaces are the same material, recessed into the slab. */\n[style*="--uc-design-surface"] {\n  background-image: linear-gradient(${i.surface}, ${i.surface});\n  border: none;\n  box-shadow: ${s};\n}\n/* Hairlines vanish: neumorphism draws edges with light, not lines. */\n.card-container hr,\n.card-container [class*="divider"]:empty,\n.card-container [class*="separator"]:empty {\n  border-color: transparent;\n  background: transparent;\n  box-shadow: ${n};\n}\n`.trim()}}const Dt=Object.assign(Object.assign({},P(Bt("neumorphic","Neumorphic","mdi:circle-opacity","light",{surface:"#e4e8ef",light:"#ffffff",dark:"#b8c2d3",text:"#3b4656",textSoft:"#56637a",primary:"#4f63d2",onPrimary:"#ffffff",accent:"#4f63d2"}),Bt("neumorphic","Neumorphic","mdi:circle-opacity","dark",{surface:"#2a2e35",light:"#3c424c",dark:"#131519",text:"#e8ecf2",textSoft:"#aab3c2",primary:"#8b9cff",onPrimary:"#10142a",accent:"#8b9cff"}))),{version:2,description:"Soft UI: one material lit from the top-left, raised cards and controls, recessed panels, no lines anywhere. Pale grey in light mode, charcoal in dark mode."}),Ht={"neumorphic-light":"neumorphic","neumorphic-dark":"neumorphic"},Et=[j,{id:"glass",name:"Glass",version:1,author:"Ultra Card",description:"Translucent panels with a fine border and backdrop blur. Made for wallpaper backgrounds.",icon:"mdi:blur",source:"builtin",tokens:{surface:"glass",radius:18,radius_sm:12,blur:12,border_width:1,border_color:"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.12)",shadow:"0 8px 24px rgba(0, 0, 0, 0.18)",density:"regular"},card:{card_background:"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.05)",card_border_radius:18,card_border_color:"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.12)",card_border_width:1,card_padding:16,card_shadow_enabled:!0,card_shadow_color:"rgba(0, 0, 0, 0.18)",card_shadow_horizontal:0,card_shadow_vertical:8,card_shadow_blur:24,card_shadow_spread:0},modules:{button:{style:"glass"},bar:{bar_style:"glass",glass_blur_amount:8},slider_control:{slider_style:"glass",glass_blur_amount:8},spinbox:{button_style:"glass"},popup:{trigger_button_style:"glass"},grid:{grid_style:"style_16"},navigation:{nav_style:"uc_ios_glass"},area_summary:{style_preset:"graph_glow"},auto_entity_list:{row_style:"slim"},unifi:{rack_style:"glass"},activity_feed:{feed_card_style:"flat"}},css:".card-container { backdrop-filter: blur(var(--uc-blur, 12px)) saturate(160%) !important; -webkit-backdrop-filter: blur(var(--uc-blur, 12px)) saturate(160%) !important; }"},R,z,J,oe,Dt,Be,Ze,Ye,nt,yt,Tt,Pt,qt,me,ce],Vt=["flat","glossy","embossed","inset","gradient-overlay","neon-glow","outline","glass","metallic","neumorphic","dashed","dots","minimal"],Ut=["control","track","fill","pane"],Gt=["flat","glossy","embossed","inset","gradient-overlay","neon-glow","outline","glass","metallic","neumorphic"],Wt={control:Gt,track:Vt,fill:Vt,pane:Gt},Jt={gradient:"gradient-overlay",neon:"neon-glow",glow:"neon-glow",neumorphism:"neumorphic",frosted:"glass"};function Qt(e){if("string"!=typeof e)return;const t=e.trim().toLowerCase();return Vt.includes(t)?t:Jt[t]}const Zt={button:{style:"control"},popup:{trigger_button_style:"control"},spinbox:{button_style:"control"},bar:{bar_style:"track"},slider_control:{slider_style:"track"},button_input:{button_style:"control"},light:{button_style:"control"}};function Kt(e,t){var a;return null===(a=Zt[e])||void 0===a?void 0:a[t]}function Xt(e){switch(e){case"glass":return{control:"glass",track:"glass",fill:"flat",pane:"glass"};case"neumorphic":return{control:"neumorphic",track:"neumorphic",fill:"flat",pane:"neumorphic"};case"glossy":return{control:"glossy",track:"glossy",fill:"glossy",pane:"glossy"};case"outline":return{control:"outline",track:"outline",fill:"flat",pane:"outline"};case"minimal":return{control:"flat",track:"minimal",fill:"flat",pane:"flat"};default:return{control:"flat",track:"flat",fill:"flat",pane:"flat"}}}const Yt=["flat","glass","neumorphic","glossy","outline","minimal"],$t=["compact","regular","comfortable"],ea=["builtin","official","community","local"],ta=["primary","accent","card_bg","text","text_secondary","divider","on_primary"],aa=/^[a-z0-9][a-z0-9_-]{0,63}$/,ra=[/@import/i,/url\s*\(/i,/expression\s*\(/i,/javascript:/i,/behavior\s*:/i,/-moz-binding/i,/<\s*\/?\s*(script|style|iframe)/i,/@font-face/i],ia=/url\(\s*(["']?)data:image\/(svg\+xml|png|jpeg|gif|webp)((?:;[a-z0-9=-]+)*),([^)"']*)\1\s*\)/gi;function oa(e,t,a){if(!/svg/i.test(e))return!1;let r=a;try{r=/;base64/i.test(t)?atob(a):decodeURIComponent(a)}catch(e){}return na.some(e=>e.test(r))}const na=[/<\s*script/i,/\bon[a-z]+\s*=/i,/javascript:/i,/<\s*foreignObject/i,/(?:xlink:)?href\s*=\s*["']?\s*(?:https?:|\/\/)/i,/url\s*\(\s*["']?\s*(?!#)/i];function sa(e){if(!e)return{ok:!0,reasons:[]};const t=[];e.length>6e4&&t.push("css longer than 60000 chars");const a=e.replace(ia,(e,a,r,i,o)=>(oa(r,i,o)&&t.push("inline svg contains script, event handlers or external references"),"inline-image"));for(const e of ra)e.test(a)&&t.push(`css contains forbidden pattern ${e.source}`);return{ok:0===t.length,reasons:t}}function la(e,t=500){if("string"!=typeof e)return;const a=e.trim();return a?a.length>t?a.slice(0,t):a:void 0}function da(e,t=300){const a=la(e,t);if(a&&!(/[{};<>]/.test(a)||/url\s*\(/i.test(a)||/expression\s*\(/i.test(a)))return a}function ca(e,t){if("string"!=typeof e)return;const a=e.trim();if(!a||a.length>t)return;let r=!1;const i=a.replace(ia,(e,t,a,i,o)=>(oa(a,i,o)&&(r=!0),"inline-image"));return r||void 0===da(i,t)?void 0:a}const pa=/^(grayscale|sepia|saturate|hue-rotate|brightness|contrast|invert|opacity)\(\s*-?\d*\.?\d+\s*(deg|turn|rad|%)?\s*\)$/;function ha(e,t,a){const r="string"==typeof e?parseFloat(e):e;if("number"==typeof r&&isFinite(r))return Math.min(a,Math.max(t,r))}function ua(e){return"boolean"==typeof e?e:void 0}function ga(e,t){var a,r,i,o;const n=[];if(!e||"object"!=typeof e)return{theme:null,warnings:["not an object"]};const s=e;let l=null!==(r=null===(a=la(s.id,80))||void 0===a?void 0:a.toLowerCase().replace(/[^a-z0-9_-]/g,"-"))&&void 0!==r?r:"";if((null==t?void 0:t.idPrefix)&&!l.startsWith(t.idPrefix)&&(l=`${t.idPrefix}${l}`),!aa.test(l))return{theme:null,warnings:["invalid id"]};const d=la(s.name,80);if(!d)return{theme:null,warnings:["missing name"]};const c=function(e){var t;if(!e||"object"!=typeof e)return null;const a=e,r={surface:Yt.includes(a.surface)?a.surface:"flat",radius:null!==(t=ha(a.radius,0,200))&&void 0!==t?t:12},i=ha(a.radius_sm,0,200);void 0!==i&&(r.radius_sm=i);const o=ha(a.blur,0,100);void 0!==o&&(r.blur=o);const n=ha(a.border_width,0,20);void 0!==n&&(r.border_width=n);const s=da(a.border_color);s&&(r.border_color=s);const l=da(a.shadow,600);l&&(r.shadow=l);const d=ca(a.pane_background,2e4);d&&(r.pane_background=d);const c=da(a.pane_border);c&&(r.pane_border=c);const p=da(a.pane_shadow,600);p&&(r.pane_shadow=p);const h=ca(a.page_background,2e5);h&&(r.page_background=h),$t.includes(a.density)&&(r.density=a.density);const u=da(a.accent);u&&(r.accent=u);const g=da(a.font_family,200);g&&(r.font_family=g);const b="boolean"==typeof a.grayscale?a.grayscale?1:void 0:ha(a.grayscale,0,1);void 0!==b&&b>0&&(r.grayscale=b);const m=function(e){const t=la(e,200);if(!t||"none"===t)return;const a=t.split(/\)\s+(?=[a-z])/i).map((e,t,a)=>t<a.length-1?`${e})`:e);return a.every(e=>pa.test(e.trim()))?a.map(e=>e.trim()).join(" "):void 0}(a.color_filter);if(m&&(r.color_filter=m),a.palette&&"object"==typeof a.palette){const e={};for(const t of ta){const r=da(a.palette[t]);r&&(e[t]=r)}Object.keys(e).length&&(r.palette=e)}if(a.recipes&&"object"==typeof a.recipes){const e={};for(const t of Ut){const r=Qt(a.recipes[t]);r&&Wt[t].includes(r)&&(e[t]=r)}Object.keys(e).length&&(r.recipes=e)}if(!0===a.light)r.light={};else if(a.light&&"object"==typeof a.light){const e=ha(a.light.angle,0,360);r.light=void 0!==e?{angle:e}:{}}if(!0===a.light_only)r.light_only={};else if(a.light_only&&"object"==typeof a.light_only){const e=ha(a.light_only.angle,0,360);r.light_only=void 0!==e?{angle:e}:{}}return r}(s.tokens);if(!c)return{theme:null,warnings:["missing tokens"]};const p={id:l,name:d,version:null!==(i=ha(s.version,1,1e6))&&void 0!==i?i:1,tokens:c},h=la(s.author,80);h&&(p.author=h);const u=la(s.description,600);u&&(p.description=u);const g=la(s.preview,4e3);g&&/^(https:\/\/|data:image\/(png|jpe?g|webp);base64,)/i.test(g)?p.preview=g:g&&n.push("preview dropped (must be https or data:image)");const b=la(s.icon,60);b&&/^mdi:[a-z0-9-]+$/.test(b)&&(p.icon=b);const m=null!==(o=null==t?void 0:t.source)&&void 0!==o?o:ea.includes(s.source)?s.source:void 0;m&&(p.source=m);const y=function(e){if(!e||"object"!=typeof e)return;const t=e,a={};for(const e of f){if(!(e in t))continue;const r=t[e];switch(e){case"card_transparent":case"card_shadow_enabled":{const t=ua(r);void 0!==t&&(a[e]=t);break}case"card_background":case"card_border_color":case"card_shadow_color":{const t=da(r);t&&(a[e]=t);break}default:{const t=ha(r,-200,400);void 0!==t&&(a[e]=t)}}}return Object.keys(a).length?a:void 0}(s.card);y&&(p.card=y);const x=function(e){if(!e||"object"!=typeof e)return;const t={};for(const[a,r]of Object.entries(v)){const i=e[a];if(!i||"object"!=typeof i)continue;const o={};for(const e of r){const t=i[e];if("number"==typeof t&&isFinite(t))o[e]=t;else{const a=da(t,100);a&&(o[e]=a)}}Object.keys(o).length&&(t[a]=o)}return Object.keys(t).length?t:void 0}(s.modules);x&&(p.modules=x);const w=la(s.css,60001);if(w){const e=sa(w);e.ok?p.css=w:n.push(...e.reasons.map(e=>`css dropped: ${e}`))}return{theme:p,warnings:n}}var ba=/*#__PURE__*/a(9286),ma=/*#__PURE__*/a(8690),fa=a(3045);const va=[1,1.5,2,3,4,5,6,8,9,10,12,13,14,16,18,20,22,24].map(e=>`  --uc-r-${String(e).replace(".","_")}: min(calc(${e}px * var(--uc-radius-scale, 1)), var(--uc-radius-inner, 999px));`).join("\n"),ya=(`\n.card-container.uc-solo > .card-row > .card-column > .uc-module-wrap > [data-uc-role="pane"]:not([style*="--uc-design-surface"]):not(.style-dark, .style-carbon, .style-glass, .uc-train--led),\n.card-container.uc-solo > .card-row > .card-column > .uc-module-wrap :is(${['.sports-module-container > [data-uc-role="pane"]',".uc-kit-pane",".light-module-container",".vacuum-module-container",".media-player-container",".uc-timer-wrapper",".uc-fan-wrapper",".uc-lock-wrapper",".uc-ar:not(.uc-ar--photo)",".uc-alarm-wrapper",".uc-solar-wrapper",".uc-time-machine",".uc-vm-wrapper",".uc-pc-wrapper",".uc-rain-radar",".weather-forecast",".uc-printer-root.style-light",".uc-printer-root.style-theme"].map(e=>`${e}:not([style*="--uc-design-surface"])`).join(", ")}) {\n  background: transparent !important;\n  border: none !important;\n  box-shadow: none !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n  padding: 0 !important;\n}\n/* With their padding gone, these shells' rounded clip would cut whatever\n   touches their edge: Area Summary's first letter and badge circles, the\n   glow on a due bin, Alert Center's title. Maps and album art keep their clip. The card's own edge does the clipping now. */\n.card-container.uc-solo > .card-row > .card-column > .uc-module-wrap > [data-uc-role="pane"]:not([style*="--uc-design-surface"]):not(.style-dark, .style-carbon, .style-glass, .uc-train--led, .uc-rain-radar, .media-player-container),\n.card-container.uc-solo > .card-row > .card-column > .uc-module-wrap .uc-ar:not(.uc-ar--photo):not([style*="--uc-design-surface"]),\n.card-container.uc-solo > .card-row > .card-column > .uc-module-wrap .uc-kit-pane:not([style*="--uc-design-surface"]) {\n  border-radius: 0 !important;\n  overflow: visible !important;\n}\n/* A solo Moon card in a theme loses its night-sky background to the theme's\n   surface, so its white-on-sky text switches to the theme's text colours. */\n.card-container.uc-solo > .card-row > .card-column > .uc-module-wrap > .uc-lunar-wrapper:not([style*="--uc-design-surface"]) {\n  --uc-lunar-sky-text: var(--primary-text-color);\n  --uc-lunar-sky-dim: var(--secondary-text-color);\n  --uc-lunar-sky-line: color-mix(in srgb, var(--divider-color) 60%, transparent);\n  --uc-lunar-sky-chip: color-mix(in srgb, var(--divider-color) 12%, transparent);\n}\n/* A solo 3D printer card in the Light preset loses its light panel the same way,\n   so it takes the theme's colours instead of dark text on a dark card. */\n.card-container.uc-solo > .card-row > .card-column > .uc-module-wrap > .uc-printer-root.style-light:not([style*="--uc-design-surface"]) {\n  --primary-text-color: inherit;\n  --secondary-text-color: inherit;\n  --card-background-color: inherit;\n  --uc-printer-text: var(--primary-text-color);\n  --uc-printer-text-2: var(--secondary-text-color);\n  --uc-printer-surface-2: var(--secondary-background-color);\n  --uc-printer-border: var(--divider-color);\n}\n/* Media Player's blurred album-art backdrop is clipped to the module's own\n   rounded box: in a solo card that is the box in the box, so the card is the backdrop. */\n.card-container.uc-solo > .card-row > .card-column > .uc-module-wrap .media-player-container > .mp-blurred-bg {\n  display: none;\n}\n[style*="--uc-design-surface"]:not([style*="border-radius"]) {\n  border-radius: var(--uc-radius-inner, var(--uc-radius-sm));\n}\n/* Cards placed inside (External Card, HA cards) are inner boxes too: their\n   corners step down from this card's so the two curves stay concentric. */\n.card-container .uc-module-wrap {\n  --ha-card-border-radius: var(--uc-radius-inner);\n}\n[style*="--uc-design-surface"] {\n  box-shadow: var(--uc-pane-shadow, none);\n}\n[data-uc-role="pane"] {\n  backdrop-filter: var(--uc-pane-backdrop, none);\n  -webkit-backdrop-filter: var(--uc-pane-backdrop, none);\n}\n[data-uc-role="pane"]:not([style*="box-shadow"]) {\n  box-shadow: var(--uc-pane-shadow, none);\n}\n.card-container {\n  background: var(--uc-surface-bg, var(--ha-card-background, var(--card-background-color, white)));\n  box-shadow: var(--uc-shadow, var(--ha-card-box-shadow, none));\n  backdrop-filter: var(--uc-surface-backdrop, var(--ha-card-backdrop-filter, none));\n  -webkit-backdrop-filter: var(--uc-surface-backdrop, var(--ha-card-backdrop-filter, none));\n  filter: var(--uc-color-filter, none);\n${va}\n}\n`.trim(),{flat:{width:1,color:"var(--divider-color)"},glass:{width:1,color:"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.12)"},outline:{width:1,color:"var(--divider-color)"},neumorphic:{width:0,color:void 0},glossy:{width:0,color:void 0},minimal:{width:0,color:void 0}});function xa(e){return e?Object.assign(Object.assign({},function(e){var t,a,r;const i=null!==(t=ya[e.surface])&&void 0!==t?t:ya.flat,o={card_border_radius:e.radius,card_border_width:null!==(a=e.border_width)&&void 0!==a?a:i.width},n=null!==(r=e.border_color)&&void 0!==r?r:i.color;return n&&(o.card_border_color=n),"outline"!==e.surface&&"minimal"!==e.surface||(o.card_background="transparent"),o}(e.tokens)),e.card):{}}function wa(e){var t,a;const r=Xt(null===(t=null==e?void 0:e.tokens)||void 0===t?void 0:t.surface);return(null===(a=null==e?void 0:e.tokens)||void 0===a?void 0:a.recipes)?Object.assign(Object.assign({},r),e.tokens.recipes):r}const _a="ultra-card-theme-library",ka="ultra-card-global-theme",Ma="ultra-card-theme-light",Sa="ultra-card-theme-paint-page",Ta=new WeakMap,La=new WeakMap;let Oa=0;const Fa=Math.floor(4294967295*Math.random())>>>0,Ca={compact:"0.875",regular:"1",comfortable:"1.125"};function Aa(e){const t=Math.min(1.75,Math.max(0,e/12));return String(Math.round(100*t)/100)}const Pa={flat:["var(--secondary-background-color)","1px solid var(--divider-color)","none"],glossy:["linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.02)), var(--card-background-color)","none","inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 2px 6px rgba(0, 0, 0, 0.15)"],embossed:["var(--secondary-background-color)","1px solid rgba(0, 0, 0, 0.12)","inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 -1px 0 rgba(0, 0, 0, 0.12)"],inset:["var(--secondary-background-color)","none","inset 0 2px 5px rgba(0, 0, 0, 0.25)"],"gradient-overlay":["linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(0, 0, 0, 0.1)), var(--secondary-background-color)","none","none"],"neon-glow":["var(--secondary-background-color)","1px solid rgba(var(--rgb-primary-color), 0.5)","0 0 8px rgba(var(--rgb-primary-color), 0.45)"],outline:["transparent","1px solid var(--divider-color)","none"],glass:["rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.05)","1px solid rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.1)","none"],metallic:["linear-gradient(90deg, #d7d7d7, #f0f0f0 50%, #d7d7d7)","1px solid #bbb","inset 0 1px 0 rgba(255, 255, 255, 0.6)"],neumorphic:["var(--card-background-color)","none","inset 4px 4px 9px rgba(0, 0, 0, 0.22), inset -4px -4px 9px rgba(255, 255, 255, 0.07)"]};function ja(e,t){if(e<=0)return 0;const a=e-(null!=t?t:16),r=.5*e;return Math.round(10*Math.max(r,Math.min(e-2,a)))/10}const Ra={primary:["--primary-color"],accent:["--accent-color"],card_bg:["--card-background-color","--ha-card-background"],text:["--primary-text-color"],text_secondary:["--secondary-text-color"],divider:["--divider-color"],on_primary:["--text-primary-color"]};function za(e){const t=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e.trim());if(!t)return null;let a=t[1];3===a.length&&(a=a.split("").map(e=>e+e).join(""));const r=parseInt(a,16);return`${r>>16&255}, ${r>>8&255}, ${255&r}`}const Ia=["fixed","sun","pointer","tilt"],Na=["auto","full","matte"];function qa(e){const t={};if(!e||"object"!=typeof e)return t;const a=e,r=e=>"string"==typeof e&&e.length>0&&e.length<=255?e:void 0,i=(e,t,a)=>"number"==typeof e&&Number.isFinite(e)?Math.min(a,Math.max(t,e)):void 0;Ia.includes(a.source)&&(t.source=a.source),Na.includes(a.quality)&&(t.quality=a.quality);const o=i(a.angle,0,360);void 0!==o&&(t.angle=o);const n=i(a.tint_strength,0,100);void 0!==n&&(t.tint_strength=n);const s=i(a.opacity,10,100);void 0!==s&&(t.opacity=s);const l=i(a.blur,0,40);void 0!==l&&(t.blur=l);const d=i(a.rim,0,200);void 0!==d&&(t.rim=d),["off","soft","normal","strong"].includes(a.refraction)&&(t.refraction=a.refraction);for(const e of["sun_entity","weather_entity","tint_entity"]){const i=r(a[e]);i&&(t[e]=i)}return t}const Ba=new class{constructor(){this._library=new Map,this._globalDefaultId=null,this._globalLight={},this._paintPage=!0,this._listeners=new Set,this._hass=null,this._darkMode=!1,this._darkVariants=new WeakMap,this._connectLoaded=!1,this._connectMissing=!1,this._loadPromise=null,this._pendingGlobalSync=!1,this._lastSyncAttempt=0,this._globalWrites=0,this._loadFromStorage(),"undefined"!=typeof window&&window.addEventListener("storage",e=>{e.key!==_a&&e.key!==ka&&e.key!==Ma&&e.key!==Sa||(this._loadFromStorage(),this._notify())})}getPaintPage(){return this._paintPage}setPaintPage(e){e!==this._paintPage&&(this._paintPage=e,e?(0,ba.Pw)(Sa):(0,ba.FX)(Sa,"0"),this._notify())}pageBackgroundFor(e){if(this._paintPage)return(null==e?void 0:e.tokens.page_background)||void 0}getBuiltinThemes(){return Et}getLibraryThemes(){return[...this._library.values()]}getAllThemes(){return[...Et,...this._library.values()]}getTheme(e){var t,a;if(!e)return;const r=null!==(t=Ht[e])&&void 0!==t?t:e;return null!==(a=Et.find(e=>e.id===r))&&void 0!==a?a:this._library.get(e)}isBuiltin(e){var t;const a=null!==(t=Ht[e])&&void 0!==t?t:e;return Et.some(e=>e.id===a)}saveToLibrary(e,t){const{theme:a,warnings:r}=ga(e,t);return a?(this.isBuiltin(a.id)&&(a.id=`local-${a.id}`),a.source||(a.source="local"),this._library.set(a.id,a),this._saveLibrary(),this._notify(),a):(fa.v&&console.warn("[UltraCard themes] rejected theme:",r),null)}removeFromLibrary(e){return!!this._library.delete(e)&&(this._saveLibrary(),this._globalDefaultId===e?this.setGlobalDefault(null):this._notify(),!0)}exportTheme(e){const t=this.getTheme(e);if(!t)return null;const{source:a}=t,r=function(e,t){var a={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(a[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(a[r[i]]=e[r[i]])}return a}(t,["source"]);return JSON.stringify(r,null,2)}getGlobalDefaultId(){return this._globalDefaultId}setGlobalDefault(e){const t=e&&this.getTheme(e)?e:null;t!==this._globalDefaultId&&(this._globalDefaultId=t,this._globalWrites++,t?(0,ba.FX)(ka,t):(0,ba.Pw)(ka),this._notify(),this._syncGlobalToConnect())}getGlobalLight(){return this._globalLight}resetGlobalLight(){const e={};for(const t of Object.keys(this._globalLight))e[t]=void 0;this.setGlobalLight(e)}setGlobalLight(e){const t=Object.assign(Object.assign({},this._globalLight),e);for(const e of Object.keys(t))void 0!==t[e]&&""!==t[e]||delete t[e];const a=qa(t);JSON.stringify(a)!==JSON.stringify(this._globalLight)&&(this._globalLight=a,this._globalWrites++,Object.keys(a).length?(0,ba.FX)(Ma,JSON.stringify(a)):(0,ba.Pw)(Ma),this._notify(),this._syncGlobalToConnect())}resolveThemeId(e){var t,a;const r=null==e?void 0:e.uc_theme;return"none"===r?"none":r&&this.getTheme(r)?null!==(t=Ht[r])&&void 0!==t?t:r:this._globalDefaultId&&this.getTheme(this._globalDefaultId)?null!==(a=Ht[this._globalDefaultId])&&void 0!==a?a:this._globalDefaultId:y}resolveTheme(e){var t;const a=this.resolveThemeId(e);return"none"===a||a===y?null:this.forMode(null!==(t=this.getTheme(a))&&void 0!==t?t:null)}get darkMode(){return this._darkMode}setDarkMode(e){e!==this._darkMode&&(this._darkMode=e,this._notify())}forMode(e,t=this._darkMode){var a,r,i;if(!(null==e?void 0:e.dark)||!t)return e;const o=this._darkVariants.get(e);if(o)return o;const n=e.dark,s=Object.assign(Object.assign({},e.tokens),n.tokens||{});(e.tokens.palette||(null===(a=n.tokens)||void 0===a?void 0:a.palette))&&(s.palette=Object.assign(Object.assign({},e.tokens.palette||{}),(null===(r=n.tokens)||void 0===r?void 0:r.palette)||{}));const l=Object.assign(Object.assign({},e),{tokens:s,card:Object.assign(Object.assign({},e.card||{}),n.card||{}),css:null!==(i=n.css)&&void 0!==i?i:e.css,dark:void 0,mode:"dark"});return this._darkVariants.set(e,l),l}getCardChrome(e){return xa(this.resolveTheme(e))}getModuleDefault(e,t,a){var r,i;const o=this.resolveTheme(e);if(!o)return;const n=v[t];if(!n||!n.includes(a))return;const s=null===(i=null===(r=o.modules)||void 0===r?void 0:r[t])||void 0===i?void 0:i[a];if(void 0!==s)return s;const l=Kt(t,a);return l?function(e,t){const a=Qt(e);return a&&Wt[t].includes(a)?a:"flat"}(wa(o)[l],l):void 0}getRecipes(e){return wa(this.resolveTheme(e))}resolveModuleStyle(e,t,a,r,i){var o,n;return null!=(n=r)&&""!==n&&"theme"!==n?r:null!==(o=this.getModuleDefault(e,t,a))&&void 0!==o?o:i}cardSeed(e){let t=La.get(e);return void 0===t&&(t=Oa++,La.set(e,t)),function(e,t){const a=Math.round(t%360+137.50776*e)%360;let r=(Math.imul(e+1,2654435761)^t)>>>0||1;const i=()=>(r^=r<<13,r>>>=0,r^=r>>>17,r^=r<<5,r>>>=0,Math.round(r/4294967296*100)/100);return{hue:a,seeds:[i(),i(),i()]}}(t,Fa)}getHostVars(e){var t,a,r,i,o,s,c;if(!e)return{};const h=e.tokens,u=function(e,t){var a,r,i,o,n,s,l;const d=null!==(a=t.blur)&&void 0!==a?a:12,c=t.borderWidth,p=t.borderColor,h=(e,t)=>`${null!=c?c:e}px solid ${null!=p?p:t}`;switch(e){case"glass":return{background:"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.05)",border:h(1,"rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.12)"),shadow:null!==(r=t.shadow)&&void 0!==r?r:"0 8px 24px rgba(0, 0, 0, 0.18)",backdropFilter:`blur(${d}px) saturate(160%)`};case"neumorphic":return{background:"var(--card-background-color, var(--ha-card-background, white))",border:h(0,"transparent"),shadow:null!==(i=t.shadow)&&void 0!==i?i:"6px 6px 14px rgba(0, 0, 0, 0.14), -6px -6px 14px rgba(255, 255, 255, 0.08)",backdropFilter:"none"};case"glossy":return{background:"linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0)), var(--card-background-color, var(--ha-card-background, white))",border:h(0,"transparent"),shadow:null!==(o=t.shadow)&&void 0!==o?o:"0 4px 16px rgba(0, 0, 0, 0.12)",backdropFilter:"none"};case"outline":return{background:"transparent",border:h(1,"var(--divider-color)"),shadow:null!==(n=t.shadow)&&void 0!==n?n:"none",backdropFilter:"none"};case"minimal":return{background:"transparent",border:h(0,"transparent"),shadow:null!==(s=t.shadow)&&void 0!==s?s:"none",backdropFilter:"none"};default:return{background:"var(--card-background-color, var(--ha-card-background, white))",border:h(1,"var(--divider-color)"),shadow:null!==(l=t.shadow)&&void 0!==l?l:"none",backdropFilter:"none"}}}(h.surface,{blur:h.blur,borderWidth:h.border_width,borderColor:h.border_color,shadow:h.shadow}),g=Object.assign({"--uc-theme-surface":h.surface,"--uc-radius":`${h.radius}px`,"--uc-radius-sm":`${null!==(t=h.radius_sm)&&void 0!==t?t:Math.round(h.radius/2)}px`,"--uc-blur":`${null!==(a=h.blur)&&void 0!==a?a:12}px`,"--uc-border-width":`${null!==(r=h.border_width)&&void 0!==r?r:1}px`,"--uc-surface-bg":u.background,"--uc-surface-border":u.border,"--uc-surface-backdrop":u.backdropFilter,"--uc-shadow":u.shadow,"--uc-density":null!==(o=Ca[null!==(i=h.density)&&void 0!==i?i:"regular"])&&void 0!==o?o:"1","--uc-radius-scale":Aa(h.radius),"--uc-radius-inner":`${ja(h.radius,null===(s=e.card)||void 0===s?void 0:s.card_padding)}px`},function(e,t){var a,r,i,o,n;const s={flat:["var(--secondary-background-color)","1px solid var(--divider-color)","none"],glass:["rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.05)","1px solid rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.1)","none"],neumorphic:["var(--card-background-color)","none","inset 4px 4px 9px rgba(0, 0, 0, 0.22), inset -4px -4px 9px rgba(255, 255, 255, 0.07)"],glossy:["linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.02)), var(--card-background-color)","none","inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 2px 6px rgba(0, 0, 0, 0.15)"],outline:["transparent","1px solid var(--divider-color)","none"],minimal:["transparent","none","none"]};let[l,d,c]=null!==(a=s[e.surface])&&void 0!==a?a:s.flat;const p=Xt(e.surface).pane,h=null!=t?t:p;h!==p&&Pa[h]&&([l,d,c]=Pa[h]);const u={"--uc-pane-bg":null!==(r=e.pane_background)&&void 0!==r?r:l,"--uc-pane-border":null!==(i=e.pane_border)&&void 0!==i?i:d,"--uc-pane-shadow":null!==(o=e.pane_shadow)&&void 0!==o?o:c};return"glass"===h&&(u["--uc-pane-backdrop"]=`blur(${Math.round((null!==(n=e.blur)&&void 0!==n?n:12)/2)}px) saturate(140%)`),u}(h,wa(e).pane));for(const[t,a]of Object.entries(wa(e)))g[`--uc-recipe-${t}`]=a;if(h.border_color&&(g["--uc-border-color"]=h.border_color),h.accent&&(g["--uc-accent"]=h.accent),h.font_family&&(g["--uc-font-family"]=h.font_family),h.color_filter?g["--uc-color-filter"]=h.color_filter:h.grayscale&&h.grayscale>0&&(g["--uc-color-filter"]=`grayscale(${Math.min(1,h.grayscale)})`),h.palette){for(const[e,t]of Object.entries(h.palette))if(t)for(const a of null!==(c=Ra[e])&&void 0!==c?c:[]){g[a]=t;const e=za(t);e&&a.endsWith("-color")&&(g[`--rgb${a.slice(1)}`]=e)}!function(e,t){const a=(e,a)=>{void 0===t[e]&&(t[e]=a)},r=(e,t)=>{a(e,l(t)),e.endsWith("-color")&&a(`--rgb${e.slice(1)}`,function(e){return`${e.r}, ${e.g}, ${e.b}`}(t))},i=n(e.card_bg),o=n(e.text),s=n(e.primary),c=n(e.text_secondary);if(i&&i.a>=.5){const e=b(i,.06);if(r("--secondary-background-color",e),r("--primary-background-color",b(i,.03)),a("--mdc-theme-surface",l(i)),a("--input-fill-color",l(e)),a("--mdc-select-fill-color",l(e)),a("--mdc-text-field-fill-color",l(e)),!o){const e=m(i);r("--primary-text-color",e),r("--secondary-text-color",d(e,.7))}}if(o){a("--mdc-theme-on-surface",l(o)),a("--input-ink-color",l(o)),a("--mdc-select-ink-color",l(o)),a("--mdc-text-field-ink-color",l(o)),r("--disabled-text-color",d(o,.38));const t=null!=c?c:d(o,.7);a("--input-label-ink-color",l(t)),a("--input-dropdown-icon-color",l(t)),c||r("--secondary-text-color",t),e.divider||r("--divider-color",d(o,.12))}if(s){const e=m(s);r("--text-primary-color",e),a("--mdc-theme-primary",l(s)),a("--mdc-theme-on-primary",l(e))}const h=o?!p(o):i&&i.a>=.5?p(i):void 0;void 0!==h&&(a("--uc-ink-shade",h?"35%":"0%"),a("--uc-primary-ink",h?"color-mix(in srgb, var(--primary-color) 68%, #000)":"var(--primary-color)"),a("--uc-ink-backing",i&&i.a>=.95?l(i):h?"#f4f6f9":"#1d2027"));const u=null!=o?o:i?m(i):void 0;h&&u&&(a("--uc-bar-text",l(u)),a("--uc-bar-text-shadow","0 1px 0 rgba(255, 255, 255, 0.6)"))}(h.palette,g)}return g}applyThemeToHost(e,t,a){const r=Ta.get(e),i=t?`${t.id}@${t.version}${t.mode?`:${t.mode}`:""}#${a?`${a.hue}/${a.seeds.join(",")}`:""}`:"";if((null==r?void 0:r.key)===i)return!1;if(r)for(const t of r.props)e.style.removeProperty(t);if(!t)return Ta.delete(e),e.removeAttribute("data-uc-theme"),!!r;const o=this.getHostVars(t);a&&(o["--uc-card-hue"]=String(a.hue),a.seeds.forEach((e,t)=>o[`--uc-card-seed-${t+1}`]=String(e)));for(const[t,a]of Object.entries(o))e.style.setProperty(t,a);return e.setAttribute("data-uc-theme",t.id),Ta.set(e,{key:i,props:Object.keys(o)}),!0}subscribe(e){return this._listeners.add(e),()=>this._listeners.delete(e)}_notify(){for(const e of this._listeners)try{e()}catch(e){fa.v&&console.warn("[UltraCard themes] listener failed",e)}"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("ultra-card-theme-changed",{detail:{globalDefault:this._globalDefaultId}}))}_loadFromStorage(){this._library.clear();const e=(0,ba.bi)(_a);if(e)try{const t=JSON.parse(e);if(Array.isArray(t))for(const e of t){const{theme:t}=ga(e);t&&!this.isBuiltin(t.id)&&this._library.set(t.id,t)}}catch(e){}const t=(0,ba.bi)(ka);this._globalDefaultId=t&&this.getTheme(t)?t:null;try{const e=(0,ba.bi)(Ma);this._globalLight=e?qa(JSON.parse(e)):{}}catch(e){this._globalLight={}}this._paintPage="0"!==(0,ba.bi)(Sa)}_saveLibrary(){(0,ba.FX)(_a,JSON.stringify([...this._library.values()]))}setHass(e){var t;if(this._hass=e,e&&this.setDarkMode(!0===(null===(t=e.themes)||void 0===t?void 0:t.darkMode)),e&&!this._connectMissing){if(this._pendingGlobalSync){const e=Date.now();if(e-this._lastSyncAttempt<5e3)return;return this._lastSyncAttempt=e,this._connectLoaded=!0,void this._syncGlobalToConnect()}this._connectLoaded||this._loadGlobalFromConnect(e)}}async _loadGlobalFromConnect(e){if(null==e?void 0:e.callApi)return this._loadPromise||(this._loadPromise=(async()=>{var t,a,r;try{if(!(0,ma.fu)(e).installed)return void(this._connectMissing=!0);const t=this._globalWrites,a=await e.callApi("GET","ultra_card_pro_cloud/theme_settings");if(this._connectLoaded=!0,this._globalWrites!==t)return;let r=!1;const i="string"==typeof(null==a?void 0:a.global_theme)?a.global_theme:null;if(null===i||i===this._globalDefaultId||""!==i&&!this.getTheme(i)||(this._globalDefaultId=i||null,i?(0,ba.FX)(ka,i):(0,ba.Pw)(ka),r=!0),a&&"object"==typeof a.global_light&&null!==a.global_light){const e=qa(a.global_light);JSON.stringify(e)!==JSON.stringify(this._globalLight)&&(this._globalLight=e,Object.keys(e).length?(0,ba.FX)(Ma,JSON.stringify(e)):(0,ba.Pw)(Ma),r=!0)}r&&this._notify()}catch(e){const i=null!==(a=null!==(t=null==e?void 0:e.status)&&void 0!==t?t:null==e?void 0:e.status_code)&&void 0!==a?a:null===(r=null==e?void 0:e.response)||void 0===r?void 0:r.status;404!==i&&401!==i&&403!==i||(this._connectLoaded=!0,this._connectMissing=404===i),fa.v&&console.debug("[UltraCard themes] Connect theme settings unavailable:",e)}finally{this._loadPromise=null}})()),this._loadPromise}_syncGlobalToConnect(){var e;if(this._connectMissing)return;const t=this._hass;(null==t?void 0:t.callApi)?(this._pendingGlobalSync=!1,t.callApi("POST","ultra_card_pro_cloud/theme_settings",{global_theme:null!==(e=this._globalDefaultId)&&void 0!==e?e:"",global_light:this._globalLight}).catch(e=>{var t,a,r;404===(null!==(a=null!==(t=null==e?void 0:e.status)&&void 0!==t?t:null==e?void 0:e.status_code)&&void 0!==a?a:null===(r=null==e?void 0:e.response)||void 0===r?void 0:r.status)?this._connectMissing=!0:this._pendingGlobalSync=!0,fa.v&&console.debug("[UltraCard themes] Connect theme sync failed:",e)})):this._pendingGlobalSync=!0}},Da=["--uc-light-angle","--uc-light-x","--uc-light-y","--uc-light-rgb","--uc-light-intensity","--uc-lg-backdrop","--uc-lg-card-filter","--uc-lg-pane-filter","--uc-lg-matte-tint","--uc-lg-opacity","--uc-lg-blur","--uc-lg-blur-extra","--uc-lg-refract-card","--uc-lg-refract-pane"],Ha=[255,255,255],Ea=[255,196,140],Va=[176,196,255],Ua=new Set(["cloudy","fog","rainy","pouring","snowy","snowy-rainy","hail","lightning","lightning-rainy","exceptional"]);function Ga(e,t,a){return Math.min(a,Math.max(t,e))}function Wa(e,t,a){const r=Ga(a,0,1);return[0,1,2].map(a=>Math.round(e[a]+(t[a]-e[a])*r))}function Ja(e,t){const a=50-e,r=50-t;if(Math.abs(a)<.001&&Math.abs(r)<.001)return 180;const i=180*Math.atan2(a,-r)/Math.PI;return Math.round((i%360+360)%360)}function Qa(e=135){const t=e*Math.PI/180,a=Ga(50-60*Math.sin(t),0,100),r=Ga(50+60*Math.cos(t),0,100);return{angle:e,x:Math.round(a),y:Math.round(r),rgb:Ha,intensity:1}}function Za(){if("undefined"==typeof navigator)return!1;const e=navigator;return"number"==typeof e.hardwareConcurrency&&e.hardwareConcurrency>0&&e.hardwareConcurrency<=4||"number"==typeof e.deviceMemory&&e.deviceMemory>0&&e.deviceMemory<=2}const Ka=new class{constructor(){this._regs=new Map,this._hass=null,this._active=null,this._written="",this._pointer=null,this._tilt=null,this._raf=0,this._onPointer=e=>{const t=window.innerWidth||1,a=window.innerHeight||1;this._pointer={x:Ga(e.clientX/t*100,0,100),y:Ga(e.clientY/a*100,0,100)},this._schedule()},this._onTilt=e=>{if(null===e.gamma||void 0===e.gamma||null===e.beta||void 0===e.beta)return;const t=Ga(50-e.gamma/45*50,0,100),a=Ga((e.beta-20)/60*50,0,100);this._tilt={x:t,y:a},this._schedule()},this._listening=null}register(e,t,a){this._regs.set(e,{settings:t,pro:a}),this._recompute()}unregister(e){this._regs.delete(e)&&this._recompute()}setHass(e){var t,a,r,i,o;if(!e||e===this._hass)return;const n=this._hass;if(this._hass=e,"sun"!==(null===(t=this._active)||void 0===t?void 0:t.source))return;const s=this._active.sunEntity||"sun.sun",l=this._active.weatherEntity;(!n||(null===(a=n.states)||void 0===a?void 0:a[s])!==(null===(r=e.states)||void 0===r?void 0:r[s])||l&&(null===(i=n.states)||void 0===i?void 0:i[l])!==(null===(o=e.states)||void 0===o?void 0:o[l]))&&this._schedule()}get active(){return this._active}async requestTiltPermission(){const e="undefined"!=typeof window?window.DeviceOrientationEvent:void 0;if(!e)return!1;if("function"!=typeof e.requestPermission)return!0;try{return"granted"===await e.requestPermission()}catch(e){return!1}}currentLight(){var e,t,a,r,i,o,n,s;const l=this._active;if(!l)return Qa();switch(l.source){case"sun":{const n=null===(t=null===(e=this._hass)||void 0===e?void 0:e.states)||void 0===t?void 0:t[l.sunEntity||"sun.sun"],s=null!==(a=null==n?void 0:n.attributes)&&void 0!==a?a:{},d=l.weatherEntity?null===(o=null===(i=null===(r=this._hass)||void 0===r?void 0:r.states)||void 0===i?void 0:i[l.weatherEntity])||void 0===o?void 0:o.state:void 0;return function(e,t,a){if("number"!=typeof e||"number"!=typeof t||!isFinite(e)||!isFinite(t))return Qa();let r;if(t<=-6)r={angle:180,x:50,y:0,rgb:Va,intensity:.35};else{const a=Ga((e-90)/180*100,0,100),i=Ga(55*(1-Ga(t,0,60)/60),0,55),o=t<0?1:1-Ga(t/20,0,1),n=t<0?1-Ga((t+6)/6,0,1):0,s=n>0?Wa(Ea,Va,n):Wa(Ha,Ea,o),l=t<0?.55-.2*n:.75+.25*Ga(t/30,0,1);r={angle:Ja(a,i),x:Math.round(a),y:Math.round(i),rgb:s,intensity:l}}return a&&Ua.has(a)?r=Object.assign(Object.assign({},r),{intensity:Math.round(.6*r.intensity*100)/100}):"partlycloudy"===a&&(r=Object.assign(Object.assign({},r),{intensity:Math.round(.85*r.intensity*100)/100})),r}(Number(s.azimuth),Number(s.elevation),d)}case"pointer":case"tilt":{const e="pointer"===l.source?this._pointer:this._tilt;return e?{angle:Ja(e.x,e.y),x:Math.round(e.x),y:Math.round(e.y),rgb:Ha,intensity:1}:Qa(null!==(n=l.angle)&&void 0!==n?n:135)}default:return Qa(null!==(s=l.angle)&&void 0!==s?s:135)}}_recompute(){var e;let t=null,a=null;for(const{settings:e,pro:r}of this._regs.values()){const i=r||"fixed"===e.source?e:Object.assign(Object.assign({},e),{source:"fixed"});(!t||"fixed"===t.source&&"fixed"!==i.source)&&(t=i),a||!1===i.glass||(a=i)}t&&function(){if("undefined"==typeof window||!window.matchMedia)return!1;try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return!1}}()&&("pointer"===t.source||"tilt"===t.source)&&(t=Object.assign(Object.assign({},t),{source:"fixed"})),t&&a&&t!==a&&(t=Object.assign(Object.assign({},a),{source:t.source,angle:t.angle,sunEntity:t.sunEntity,weatherEntity:t.weatherEntity})),this._active=t,this._listen(null!==(e=null==t?void 0:t.source)&&void 0!==e?e:null),this._schedule()}_listen(e){"undefined"!=typeof window&&e!==this._listening&&("pointer"===this._listening&&window.removeEventListener("pointermove",this._onPointer),"tilt"===this._listening&&window.removeEventListener("deviceorientation",this._onTilt),this._listening=e,"pointer"===e&&window.addEventListener("pointermove",this._onPointer,{passive:!0}),"tilt"===e&&window.addEventListener("deviceorientation",this._onTilt,{passive:!0}))}_schedule(){if("undefined"==typeof window)return;if(this._raf)return;const e=()=>{this._raf=0,this._write()};this._raf="function"==typeof requestAnimationFrame?requestAnimationFrame(e):setTimeout(e,16)}_write(){var e,t;if("undefined"==typeof document)return;const a=document.documentElement;if(!this._active){if(this._written){for(const e of Da)a.style.removeProperty(e);this._written=""}return}const r=this.currentLight(),i=function(e){return"matte"===e?{matte:!0,refract:!1}:"full"===e?{matte:!1,refract:!0}:function(){if("undefined"==typeof window||!window.matchMedia)return!1;try{return window.matchMedia("(prefers-reduced-transparency: reduce)").matches}catch(e){return!1}}()?{matte:!0,refract:!1}:{matte:!1,refract:!Za()}}(this._active.quality),o={"--uc-light-angle":`${r.angle}deg`,"--uc-light-x":`${r.x}%`,"--uc-light-y":`${r.y}%`,"--uc-light-rgb":r.rgb.join(", "),"--uc-light-intensity":String(Math.round(r.intensity*((null!==(e=this._active.rim)&&void 0!==e?e:L)/100)*100)/100)},n=this._active;if(!1===n.glass)return void this._commit(o);if("number"==typeof n.opacity&&(o["--uc-lg-opacity"]=String(Math.min(1,Math.max(.1,n.opacity/100)))),"number"==typeof n.blur){const e=Math.min(40,Math.max(0,n.blur));o["--uc-lg-blur"]=`${e}px`}const s=null!==(t=n.refraction)&&void 0!==t?t:"normal";if(i.matte)o["--uc-lg-backdrop"]="none",o["--uc-lg-card-filter"]="none",o["--uc-lg-pane-filter"]="none",o["--uc-lg-matte-tint"]="rgba(244, 246, 252, 0.94)";else if(i.refract&&"off"!==s){if("normal"!==s||"number"==typeof n.blur){const e=C(s,"number"==typeof n.blur?n.blur:S);e&&(o["--uc-lg-refract-card"]=e.card,o["--uc-lg-refract-pane"]=e.pane)}}else o["--uc-lg-card-filter"]="blur(var(--uc-lg-blur, 10px)) saturate(150%)",o["--uc-lg-pane-filter"]="blur(6px) saturate(130%)";this._commit(o)}_commit(e){const t=document.documentElement,a=JSON.stringify(e);if(a!==this._written){for(const a of Da)a in e||t.style.removeProperty(a);for(const[a,r]of Object.entries(e))t.style.setProperty(a,r);this._written=a}}_resetForTests(){this._regs.clear(),this._active=null,this._listen(null),this._hass=null,this._pointer=null,this._tilt=null,this._raf&&"function"==typeof cancelAnimationFrame&&cancelAnimationFrame(this._raf),this._raf=0,this._write()}_flushForTests(){this._raf=0,this._write()}};var Xa=a(378);const Ya="undefined"!=typeof CSS&&"function"==typeof CSS.supports&&CSS.supports("-webkit-app-region","no-drag");class $a extends r.WF{constructor(){super(),this._unsub=null,this._draft={},this._previewMode=null,this.metal=!1}get _dark(){var e,t;return this._previewMode?"dark"===this._previewMode:!0===(null===(t=null===(e=this.hass)||void 0===e?void 0:e.themes)||void 0===t?void 0:t.darkMode)}connectedCallback(){super.connectedCallback(),this._unsub=Ba.subscribe(()=>this.requestUpdate())}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._unsub)||void 0===e||e.call(this),this._unsub=null}_set(e){Ba.setGlobalLight(e);const t=Object.assign({},this._draft);for(const a of Object.keys(e))delete t[a];this._draft=t}_slider(e,t,a,i,o,n,s,l,d=""){return r.qy`<div>
      <div class="row-head"><span>${t}</span><span class="val">${a}${s}</span></div>
      <input
        type="range"
        min=${i}
        max=${o}
        step=${n}
        .value=${String(a)}
        @input=${t=>this._draft=Object.assign(Object.assign({},this._draft),{[e]:Number(t.target.value)})}
        @change=${t=>{const a=Number(t.target.value);this._set({[e]:a===l?void 0:a})}}
      />
      ${d?r.qy`<div class="desc">${d}</div>`:r.s6}
    </div>`}_metalPreviewStyle(e,t){var a,r;const i="sun"===(null!==(a=e.source)&&void 0!==a?a:"fixed")&&"sun"===(null===(r=Ka.active)||void 0===r?void 0:r.source)?Ka.currentLight():Qa("number"==typeof e.angle?e.angle:135);return function(e,t,a,r){const i=e?rt:at,o=it(i);return[`--uc-light-angle: ${t}deg`,`--uc-light-x: ${a}%`,`--uc-light-y: ${r}%`,`background-color: ${i.metal}`,`background-image: ${o.layers.join(", ")}`,`background-size: ${o.sizes}`,`background-repeat: ${o.repeats}`,`background-position: ${o.positions}`,`background-blend-mode: ${o.blends}`,`box-shadow: ${i.shadow}`,`color: ${i.ink}`].join("; ")}(t,i.angle,i.x,i.y)}_previewStyle(e,t){var a,r,i,o,n;const s=(null!==(a=e.opacity)&&void 0!==a?a:M)/100,l=null!==(r=e.blur)&&void 0!==r?r:S,d=null!==(i=e.refraction)&&void 0!==i?i:T,c="matte"===e.quality,p=(null!==(o=e.rim)&&void 0!==o?o:L)/100,h="number"==typeof e.angle&&"fixed"===(null!==(n=e.source)&&void 0!==n?n:"fixed")?e.angle:135;let u=`blur(${l}px) saturate(150%)`;if(c)u="none";else if(Ya&&"off"!==d){const e=C(d,l);e&&(u=`saturate(150%) ${e.card}`)}const g=c?t?"rgba(30, 32, 44, 0.94)":"rgba(244, 246, 252, 0.94)":t?`rgba(18, 20, 28, ${Math.max(.25,.9*s).toFixed(3)})`:`rgba(255, 255, 255, ${Math.max(.22,.62*s).toFixed(3)})`,b=t?["34, 44, 72","42, 36, 66","54, 34, 58"]:["212, 230, 250","232, 221, 245","243, 213, 232"],m=`linear-gradient(165deg, rgba(${b[0]}, ${s}) 0%, rgba(${b[1]}, ${s}) 48%, rgba(${b[2]}, ${s}) 100%)`,f=`radial-gradient(120% 70% at 8% 0%, rgba(255, 255, 255, ${((t?.22:.55)*p).toFixed(3)}) 0%, rgba(255, 255, 255, 0) 48%)`;return[`--uc-light-angle: ${h}deg`,`--uc-light-intensity: ${t?.55*p:p}`,`--lg-rim: ${_e}`,`--lg-rim-mask: ${ke}`,`background-color: ${g}`,"background-image: "+(c?"none":`${f}, ${m}`),`backdrop-filter: ${u}`,`-webkit-backdrop-filter: ${u}`].join("; ")}render(){var e,t,a,o,n,s,l,d,c;const p=(null===(t=null===(e=this.hass)||void 0===e?void 0:e.locale)||void 0===t?void 0:t.language)||"en",h=(e,t)=>(0,i.kg)(`editor.light.${e}`,p,t),u=Ba.getGlobalLight(),g=Object.assign(Object.assign({},u),this._draft),b=null!==(a=g.source)&&void 0!==a?a:"fixed",m=function(e){var t,a,r,i;if(!e)return!1;try{const o=Xa.xd.checkIntegrationAuth(e);if("pro"===(null===(t=null==o?void 0:o.subscription)||void 0===t?void 0:t.tier)&&"active"===(null===(a=null==o?void 0:o.subscription)||void 0===a?void 0:a.status))return!0;if(Xa.xd.isAuthenticated()){const e=Xa.xd.getCurrentUser();if("pro"===(null===(r=null==e?void 0:e.subscription)||void 0===r?void 0:r.tier)&&"active"===(null===(i=null==e?void 0:e.subscription)||void 0===i?void 0:i.status))return!0}}catch(e){return!1}return!1}(this.hass),f=m?"":` (${h("pro","Pro")})`,v=[{value:"fixed",label:h("source_fixed","Fixed angle"),pro:!1},{value:"sun",label:h("source_sun","Real sun (follows sun.sun and the weather)"),pro:!0},{value:"pointer",label:h("source_pointer","Follow the pointer"),pro:!0},{value:"tilt",label:h("source_tilt","Follow phone tilt"),pro:!0}].filter(e=>!this.metal||"fixed"===e.value||"sun"===e.value),y=[{value:"auto",label:h("quality_auto","Auto (no refraction on weak devices)")},{value:"full",label:h("quality_full","Full (blur + refraction)")},{value:"matte",label:h("quality_matte","Matte (fastest, no blur)")}],x=null!==(o=g.refraction)&&void 0!==o?o:T,w=[{v:"off",label:h("refraction_off","Off")},{v:"soft",label:h("refraction_soft","Soft")},{v:"normal",label:h("refraction_normal","Normal")},{v:"strong",label:h("refraction_strong","Strong")}],_="number"==typeof g.angle?g.angle:135,k=this._dark;return r.qy`
      <div class="layout">
        <div class="preview-col">
          <div class="mode-row">
            <div class="seg small" role="group">
              ${["light","dark"].map(e=>r.qy`<button
                  type="button"
                  aria-pressed=${String("dark"===e===k)}
                  @click=${()=>this._previewMode=e}
                >
                  <ha-icon icon=${"dark"===e?"mdi:weather-night":"mdi:white-balance-sunny"}></ha-icon>
                  ${"dark"===e?h("preview_dark","Dark"):h("preview_light","Light")}
                </button>`)}
            </div>
          </div>
          <div class="stage ${k?"dark":""}" style="background: ${((e=!1)=>(e?qe:we).replace(/ fixed/g,""))(k)}">
            ${this.metal?r.s6:r.qy`<div class="shape s1"></div>
                  <div class="shape s2"></div>
                  <div class="shape s3"></div>
                  <div class="bigword">Aa 21°</div>`}
            <div class="glass" style=${this.metal?this._metalPreviewStyle(g,k):this._previewStyle(g,k)}>
              <div class="t1">${h("preview_room","Living Room")}</div>
              <div class="t2">21.5°</div>
              <div class="t3">${h("preview_sub","Humidity 44% · Lights on")}</div>
            </div>
          </div>
          <div class="preview-note">
            ${this.metal?h("metal_preview_note","The bright sectors of the spun metal face the light."):r.qy`${h("defaults_note","Defaults match Apple's Liquid Glass: mostly clear, light frost, bent edges.")}
                ${Ya?r.s6:r.qy` ${h("preview_no_refraction","This browser does not show edge refraction.")}`}`}
          </div>
          <button
            type="button"
            class="reset"
            ?disabled=${0===Object.keys(u).length}
            @click=${()=>{this._draft={},Ba.resetGlobalLight()}}
          >
            <ha-icon icon="mdi:restore"></ha-icon>${h("reset","Reset to defaults")}
          </button>
        </div>

        <div class="groups">
          ${this.metal?r.s6:r.qy`          <section class="group">
            <div class="group-head"><ha-icon icon="mdi:water-opacity"></ha-icon>${h("group_glass","Glass")}</div>
            <div class="two">
              ${this._slider("opacity",h("opacity","Opacity"),null!==(n=g.opacity)&&void 0!==n?n:M,10,100,5,"%",M,h("opacity_desc","Lower shows more of the wallpaper. Text keeps a readable minimum of tint."))}
              ${this._slider("blur",h("blur","Blur"),null!==(s=g.blur)&&void 0!==s?s:S,0,40,1,"px",S,h("blur_desc","How frosted the glass is."))}
            </div>
            <div>
              <div class="row-head"><span>${h("refraction","Edge refraction")}</span></div>
              <div class="seg" role="group">
                ${w.map(e=>r.qy`<button
                    type="button"
                    aria-pressed=${String(e.v===x)}
                    @click=${()=>this._set({refraction:e.v===T?void 0:e.v})}
                  >
                    ${e.label}
                  </button>`)}
              </div>
              <div class="desc">
                ${h("refraction_desc","How much the glass edge bends what is behind it. Chrome, Edge and the Android app only.")}
              </div>
            </div>
            <div>
              <div class="row-head"><span>${h("quality","Quality")}</span></div>
              <select
                .value=${null!==(l=g.quality)&&void 0!==l?l:"auto"}
                @change=${e=>{const t=e.target.value;this._set({quality:"auto"===t?void 0:t})}}
              >
                ${y.map(e=>{var t;return r.qy`<option value=${e.value} ?selected=${e.value===(null!==(t=g.quality)&&void 0!==t?t:"auto")}>${e.label}</option>`})}
              </select>
            </div>
          </section>`}

          <section class="group">
            <div class="group-head"><ha-icon icon="mdi:white-balance-sunny"></ha-icon>${this.metal?h("group_metal_light","Light"):h("group_light","Rim light")}</div>
            <div class="two">
              <div>
                <div class="row-head"><span>${h("source","Light source")}</span></div>
                <select
                  .value=${b}
                  @change=${e=>{const t=e.target.value;this._set({source:"fixed"===t?void 0:t}),"tilt"===t&&Ka.requestTiltPermission()}}
                >
                  ${v.map(e=>r.qy`<option value=${e.value} ?selected=${e.value===b} ?disabled=${e.pro&&!m}>
                      ${e.label}${e.pro?f:""}
                    </option>`)}
                </select>
                ${m?r.s6:r.qy`<div class="desc">
                      ${this.metal?h("pro_note_metal","The real sun needs Ultra Card Pro. A fixed angle is free."):h("pro_note","Moving light (sun, pointer, tilt) needs Ultra Card Pro. Fixed angle is free.")}
                    </div>`}
              </div>
              ${"fixed"===b?this._slider("angle",h("angle","Angle"),_,0,359,1,"°",void 0):r.s6}
              ${this.metal?r.s6:this._slider("rim",h("rim","Brightness"),null!==(d=g.rim)&&void 0!==d?d:L,0,200,10,"%",L)}
            </div>
            ${"sun"===b?r.qy`<div class="two">
                  <ha-entity-picker
                    .hass=${this.hass}
                    .value=${g.sun_entity||""}
                    .includeDomains=${["sun"]}
                    .label=${h("sun_entity","Sun entity (default sun.sun)")}
                    allow-custom-entity
                    @value-changed=${e=>this._set({sun_entity:e.detail.value||void 0})}
                  ></ha-entity-picker>
                  <ha-entity-picker
                    .hass=${this.hass}
                    .value=${g.weather_entity||""}
                    .includeDomains=${["weather"]}
                    .label=${h("weather_entity","Weather (dims the light when cloudy)")}
                    allow-custom-entity
                    @value-changed=${e=>this._set({weather_entity:e.detail.value||void 0})}
                  ></ha-entity-picker>
                </div>`:r.s6}
          </section>

          ${this.metal?r.s6:r.qy`          <section class="group">
            <div class="group-head"><ha-icon icon="mdi:palette-outline"></ha-icon>${h("group_tint","Tint (optional)")}</div>
            <ha-entity-picker
              .hass=${this.hass}
              .value=${g.tint_entity||""}
              .label=${h("tint_entity","Tint the glass with an entity colour")}
              allow-custom-entity
              @value-changed=${e=>this._set({tint_entity:e.detail.value||void 0})}
            ></ha-entity-picker>
            ${g.tint_entity?this._slider("tint_strength",h("tint_strength","Tint strength"),null!==(c=g.tint_strength)&&void 0!==c?c:35,5,80,5,"%",void 0):r.s6}
          </section>`}
        </div>
      </div>
    `}}$a.properties={hass:{attribute:!1},_draft:{state:!0},_previewMode:{state:!0},metal:{type:Boolean}},$a.styles=r.AH`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    .layout {
      display: grid;
      grid-template-columns: minmax(260px, 380px) minmax(0, 1fr);
      gap: 20px;
      align-items: start;
    }
    @media (max-width: 820px) {
      .layout {
        grid-template-columns: minmax(0, 1fr);
      }
    }
    .preview-col {
      position: sticky;
      top: 12px;
      display: grid;
      gap: 10px;
    }
    .stage {
      position: relative;
      height: 240px;
      border-radius: 18px;
      overflow: hidden;
      isolation: isolate;
    }
    .shape {
      position: absolute;
      border-radius: 50%;
    }
    .s1 {
      width: 110px;
      height: 110px;
      left: 14px;
      top: 20px;
      background: #ff7a59;
    }
    .s2 {
      width: 80px;
      height: 80px;
      right: 24px;
      bottom: 18px;
      background: #22c55e;
    }
    .s3 {
      left: 0;
      right: 0;
      top: 112px;
      height: 14px;
      border-radius: 0;
      background: repeating-linear-gradient(90deg, #1b5fd6 0 14px, #fff 14px 28px);
    }
    .bigword {
      position: absolute;
      left: 18px;
      bottom: 10px;
      font: 800 54px/1 -apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, system-ui, sans-serif;
      color: #10224d;
      letter-spacing: -1px;
    }
    .glass {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 64%;
      height: 62%;
      transform: translate(-50%, -50%);
      border-radius: 28px;
      padding: 16px 18px;
      box-sizing: border-box;
      color: #10224d;
      font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, system-ui, sans-serif;
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.5),
        inset 0 -1px 0 rgba(255, 255, 255, 0.14),
        0 14px 36px rgba(30, 60, 140, 0.22),
        0 2px 6px rgba(30, 60, 140, 0.12);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .glass::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      padding: 1.5px;
      pointer-events: none;
      background: var(--lg-rim);
      -webkit-mask: var(--lg-rim-mask);
      -webkit-mask-composite: xor;
      mask: var(--lg-rim-mask);
      mask-composite: exclude;
    }
    .stage.dark .bigword {
      color: #f4f6ff;
    }
    .stage.dark .glass {
      color: #f4f6ff;
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.22),
        inset 0 -1px 0 rgba(255, 255, 255, 0.06),
        0 14px 36px rgba(0, 0, 0, 0.45),
        0 2px 6px rgba(0, 0, 0, 0.3);
    }
    .mode-row {
      display: flex;
      justify-content: flex-end;
    }
    .seg.small button {
      padding: 4px 10px;
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .seg.small ha-icon {
      --mdc-icon-size: 15px;
    }
    .glass .t1 {
      font-size: 13px;
      opacity: 0.75;
    }
    .glass .t2 {
      font-size: 26px;
      font-weight: 600;
    }
    .glass .t3 {
      font-size: 12px;
      opacity: 0.7;
    }
    .preview-note {
      font-size: 12px;
      color: var(--secondary-text-color);
      line-height: 1.4;
    }
    .reset {
      justify-self: start;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: transparent;
      color: var(--primary-color);
      border-radius: 999px;
      padding: 6px 14px;
      font: inherit;
      font-size: 13px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .reset:disabled {
      opacity: 0.45;
      cursor: default;
    }
    .reset ha-icon {
      --mdc-icon-size: 16px;
    }
    .groups {
      display: grid;
      gap: 14px;
    }
    .group {
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
      border-radius: 14px;
      padding: 14px 16px;
      display: grid;
      gap: 14px;
    }
    .group-head {
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      font-size: 14px;
    }
    .group-head ha-icon {
      --mdc-icon-size: 18px;
      color: var(--primary-color);
    }
    .row-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 4px;
    }
    .row-head .val {
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
      font-weight: 400;
    }
    .desc {
      font-size: 12px;
      line-height: 1.4;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
    input[type='range'] {
      width: 100%;
      margin: 0;
    }
    select {
      width: 100%;
      box-sizing: border-box;
      padding: 8px 10px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font: inherit;
    }
    .seg {
      display: grid;
      grid-auto-flow: column;
      grid-auto-columns: 1fr;
      border: 1px solid var(--divider-color);
      border-radius: 10px;
      overflow: hidden;
    }
    .seg button {
      border: none;
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      font-size: 13px;
      padding: 7px 4px;
      cursor: pointer;
    }
    .seg button + button {
      border-left: 1px solid var(--divider-color);
    }
    .seg button[aria-pressed='true'] {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .two {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
    }
    ha-entity-picker {
      display: block;
    }
  `,customElements.get("uc-light-settings")||customElements.define("uc-light-settings",$a);var er=a(4791),tr=a(9978);const ar=new Set(["custom:ultra-card"]),rr=new class{constructor(){this._undo=null}async listDashboards(e){const t=[{urlPath:null,title:"Overview (default)",mode:"storage"}];try{const a=await e.callWS({type:"lovelace/dashboards/list"});if(Array.isArray(a))for(const e of a)(null==e?void 0:e.url_path)&&t.push({urlPath:e.url_path,title:e.title||e.url_path,mode:e.mode})}catch(e){fa.v&&console.debug("[UltraCard themes] dashboards/list failed",e)}return t}currentDashboard(){if("undefined"==typeof window)return null;const e=window.location.pathname,t=/^\/([^/]+)/.exec(e);if(!t)return null;const a=t[1];return"lovelace"===a||["ultra-card-hub","config","developer-tools","hacs","logbook","history","map","energy","todo","profile"].includes(a)?null:a}async countUltraCards(e,t){const a=await this._load(e,t);let r=0;return this._walk(a,()=>{r++}),r}async applyTheme(e,t,a){if("yaml"===t.mode)throw new Error("This dashboard is managed in YAML and cannot be edited from the Hub.");const r=await this._load(e,t),i=JSON.parse(JSON.stringify(r));let o=0,n=0;return this._walk(i,e=>{var t;o++;const r=null!==(t=e.uc_theme)&&void 0!==t?t:"",i=null!=a?a:"";r!==i&&(i?e.uc_theme=i:delete e.uc_theme,n++)}),n>0&&(await this._save(e,t,i),this._undo={ref:t,config:r}),{cardsUpdated:n,cardsSeen:o,dashboard:t}}canUndo(){var e,t;return null!==(t=null===(e=this._undo)||void 0===e?void 0:e.ref)&&void 0!==t?t:null}async undo(e){if(!this._undo)return null;const{ref:t,config:a}=this._undo;return await this._save(e,t,a),this._undo=null,t}async _load(e,t){const a=await e.callWS({type:"lovelace/config",url_path:t.urlPath});if(!a||"object"!=typeof a)throw new Error("Dashboard configuration could not be loaded.");return a}async _save(e,t,a){await e.callWS({type:"lovelace/config/save",url_path:t.urlPath,config:a})}_walk(e,t,a=0){if(!e||"object"!=typeof e||a>40)return;if(Array.isArray(e)){for(const r of e)this._walk(r,t,a+1);return}const r=e;"string"==typeof r.type&&ar.has(r.type)&&t(r);for(const[e,i]of Object.entries(r))"type"!==e&&i&&"object"==typeof i&&this._walk(i,t,a+1)}};var ir=a(2063);const or="https://ultracard.io/wp-json/ultra-card/v1",nr="ultra-card-themes-v1:",sr=8e3;function lr(e){if(!e||"object"!=typeof e)return null;const t=e,a=Number(t.id);if(!Number.isFinite(a)||a<=0)return null;const r="official"===t.source?"official":"community",{theme:i,warnings:o}=ga(t.definition,{source:r,idPrefix:"wp-"});if(!i)return null;const n="string"==typeof t.catalog_id&&t.catalog_id?t.catalog_id:i.id;i.id=n;const s=Math.max(1,Number(t.version)||i.version||1);i.version=s;const l=Array.isArray(t.tags)?t.tags.map(e=>String(e).trim()).filter(Boolean):[],d="string"==typeof t.preview&&t.preview?t.preview:i.preview;return{id:a,catalogId:n,name:String(t.name||i.name),description:String(t.description||i.description||""),author:String(t.author||i.author||"Community"),source:r,tags:l,preview:d,downloads:Number(t.downloads)||0,rating:Math.max(0,Math.min(5,Number(t.rating)||0)),ratingCount:Math.max(0,Number(t.rating_count)||0),myRating:Math.max(0,Math.min(5,Number(t.my_rating)||0)),authorId:Number(t.author_id)||0,version:s,created:String(t.date||""),updated:String(t.modified||""),definition:i,partial:!0===t.definition_partial,warnings:o}}const dr=new class{constructor(){this._memory=new Map,this._inflight=new Map}async fetchThemes(e={}){var t,a,r,i,o;const n=JSON.stringify({page:null!==(t=e.page)&&void 0!==t?t:1,per_page:null!==(a=e.per_page)&&void 0!==a?a:50,search:null!==(r=e.search)&&void 0!==r?r:"",tag:null!==(i=e.tag)&&void 0!==i?i:"",orderby:null!==(o=e.orderby)&&void 0!==o?o:"date"}),s=this._read(n,36e5);if(s)return s;const l=this._inflight.get(n);if(l)return l;const d=this._fetch(e).then(e=>(this._write(n,e),e)).catch(e=>{fa.v&&console.warn("[UltraCard themes] catalog fetch failed:",e);const t=this._read(n,864e5);if(t)return t;throw e instanceof Error?e:new Error(String(e))}).finally(()=>this._inflight.delete(n));return this._inflight.set(n,d),d}async fetchTheme(e){const t=await fetch(`${or}/themes/${e}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(sr)});return t.ok?lr(await t.json()):null}trackDownload(e){fetch(`${or}/themes/${e}/track-download`,{method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(sr)}).catch(e=>fa.v&&console.debug("[UltraCard themes] track-download failed:",e))}installState(e){const t=Ba.getTheme(e.catalogId);return t?t.version<e.version?"update_available":"installed":"not_installed"}async install(e){let t=e;if(e.partial){const a=await this.fetchTheme(e.id).catch(()=>null);if(!a||a.partial)return null;t=a}const a=this.installState(t),r=Ba.saveToLibrary(t.definition,{source:t.source});return r&&"installed"!==a&&this.trackDownload(t.id),r}clearCache(){this._memory.clear();try{for(const e of Object.keys(localStorage))e.startsWith(nr)&&(0,ba.Pw)(e)}catch(e){}}async _fetch(e){var t,a,r,i,o,n,s;const l=new URLSearchParams;l.set("page",String(null!==(t=e.page)&&void 0!==t?t:1)),l.set("per_page",String(null!==(a=e.per_page)&&void 0!==a?a:50)),e.search&&l.set("search",e.search),e.tag&&l.set("tag",e.tag),l.set("orderby",null!==(r=e.orderby)&&void 0!==r?r:"date");const d=await fetch(`${or}/themes?${l.toString()}`,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(sr)});if(!d.ok)throw new Error(`HTTP ${d.status}: ${d.statusText}`);const c=await d.json(),p=(Array.isArray(null==c?void 0:c.themes)?c.themes:[]).map(lr).filter(e=>!!e);return{themes:p,total:Number(null!==(i=c.total)&&void 0!==i?i:p.length),pages:Number(null!==(o=c.total_pages)&&void 0!==o?o:1),page:Number(null!==(s=null!==(n=c.page)&&void 0!==n?n:e.page)&&void 0!==s?s:1)}}_read(e,t){const a=Date.now(),r=this._memory.get(e);if(r&&a-r.timestamp<t)return r.data;const i=(0,ba.bi)(nr+e);if(!i)return null;try{const r=JSON.parse(i);if(!(null==r?void 0:r.data)||"number"!=typeof r.timestamp)return null;if(a-r.timestamp>=t)return null;const o=r.data.themes.map(e=>{const{theme:t}=ga(e.definition,{source:e.source});return t?Object.assign(Object.assign({},e),{definition:t}):null}).filter(e=>!!e),n=Object.assign(Object.assign({},r.data),{themes:o});return this._memory.set(e,{data:n,timestamp:r.timestamp}),n}catch(t){return(0,ba.Pw)(nr+e),null}}_write(e,t){const a={data:t,timestamp:Date.now()};this._memory.set(e,a),(0,ba.FX)(nr+e,JSON.stringify(a))}};const cr="https://ultracard.io/wp-json/ultra-card/v1";function pr(e){if(null==e||"object"!=typeof e)return e;const t=e;return"_body"in t&&void 0!==t._body?pr(t._body):"data"in t&&null!=t.data&&"object"==typeof t.data&&!("id"in t)?t.data:e}function hr(e){var t,a,r,i,o;const n=null!==(t=pr(e))&&void 0!==t?t:{},s=Number(n.id);if(!Number.isFinite(s)||s<=0)throw new Error("Invalid theme response: missing id");const l="string"==typeof n.catalog_id&&n.catalog_id?n.catalog_id:`wp-${s}`,{theme:d}=ga(n.definition,{idPrefix:"wp-"});d&&(d.id=l);const c={id:s,catalogId:l,name:String(null!==(a=n.name)&&void 0!==a?a:""),description:String(null!==(r=n.description)&&void 0!==r?r:""),tags:(p=n.tags,Array.isArray(p)?p.map(e=>String(e)).filter(Boolean):"string"==typeof p&&p.trim()?p.split(",").map(e=>e.trim()).filter(Boolean):[]),status:String(null!==(i=n.status)&&void 0!==i?i:"pending"),review_status:String(null!==(o=n.review_status)&&void 0!==o?o:"pending")||"pending",has_pending_revision:Boolean(n.has_pending_revision),downloads:Number(n.downloads)||0,rating:Math.max(0,Math.min(5,Number(n.rating)||0)),rating_count:Math.max(0,Number(n.rating_count)||0),version:Math.max(1,Number(n.version)||1),definition:d};var p;return"string"==typeof n.moderator_note&&n.moderator_note&&(c.moderator_note=n.moderator_note),void 0!==n.pending_revision&&(c.pending_revision=n.pending_revision&&"object"==typeof n.pending_revision?n.pending_revision:null),"string"==typeof n.preview&&n.preview&&(c.preview=n.preview),"string"==typeof n.submitted_at&&(c.submitted_at=n.submitted_at),"string"==typeof n.reviewed_at&&(c.reviewed_at=n.reviewed_at),null!=n.author_id&&Number.isFinite(Number(n.author_id))&&(c.author_id=Number(n.author_id)),c}async function ur(e){return e.json().catch(()=>null)}async function gr(e,t){const a=await ur(e),r=new Error(function(e,t){if(!e||"object"!=typeof e)return t;const a=e;if("string"==typeof a.message&&a.message)return a.message;if("string"==typeof a.error&&a.error)return a.error;if(a.data&&"object"==typeof a.data&&"message"in a.data){const e=a.data.message;if("string"==typeof e&&e)return e}return t}(a,`${t} (HTTP ${e.status})`));throw r.status=e.status,r}function br(e){if(!Xa.xd.isAuthenticated())throw new Error(`Authentication required to ${e}`)}function mr(e){const t={};return void 0!==e.name&&(t.name=e.name),void 0!==e.description&&(t.description=e.description),void 0!==e.tags&&(t.tags=e.tags),void 0!==e.definition&&(t.definition=function(e){const{source:t}=e;return function(e,t){var a={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(a[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(a[r[i]]=e[r[i]])}return a}(e,["source"])}(e.definition)),void 0!==e.preview_image_id&&(t.preview_image_id=e.preview_image_id),t}const fr=new class{async listMine(){br("list your themes");const e=await Xa.xd.authenticatedFetch(`${cr}/themes/mine`);e.ok||await gr(e,"Failed to load your themes");const t=pr(await ur(e));let a=[];return Array.isArray(t)?a=t:t&&"object"==typeof t&&Array.isArray(t.themes)&&(a=t.themes),a.map(hr)}async get(e){br("load a theme");const t=await Xa.xd.authenticatedFetch(`${cr}/themes/${e}`);return t.ok||await gr(t,"Failed to load theme"),hr(await ur(t))}async submit(e){br("submit themes");const t=await Xa.xd.authenticatedFetch(`${cr}/themes`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(mr(e))});return t.ok||await gr(t,"Failed to submit theme"),hr(await ur(t))}async update(e,t){br("update themes");const a=await Xa.xd.authenticatedFetch(`${cr}/themes/${e}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(mr(t))});return a.ok||await gr(a,"Failed to update theme"),hr(await ur(a))}async remove(e){br("delete themes");const t=await Xa.xd.authenticatedFetch(`${cr}/themes/${e}`,{method:"DELETE"});t.ok||await gr(t,"Failed to delete theme")}async rate(e,t){var a;br("rate themes");const r=Math.round(t),i=r>=1?await Xa.xd.authenticatedFetch(`${cr}/themes/${e}/rate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({rating:Math.min(5,r)})}):await Xa.xd.authenticatedFetch(`${cr}/themes/${e}/rate`,{method:"DELETE"});i.ok||await gr(i,"Failed to rate theme");const o=null!==(a=pr(await ur(i)))&&void 0!==a?a:{};return{rating:Math.max(0,Math.min(5,Number(o.rating)||0)),ratingCount:Math.max(0,Number(o.rating_count)||0),myRating:Math.max(0,Math.min(5,Number(o.my_rating)||0))}}async myRatings(){const e=new Map;if(!Xa.xd.isAuthenticated())return e;const t=await Xa.xd.authenticatedFetch(`${cr}/themes?per_page=100&orderby=downloads`);if(!t.ok)return e;const a=pr(await ur(t)),r=a&&Array.isArray(a.themes)?a.themes:[];for(const t of r){const a=Number(t.id),r=Number(t.my_rating)||0;a>0&&r>0&&e.set(a,r)}return e}async withdraw(e){br("withdraw themes");const t=await Xa.xd.authenticatedFetch(`${cr}/themes/${e}/withdraw`,{method:"POST"});return t.ok||await gr(t,"Failed to withdraw theme"),hr(await ur(t))}},vr=["ultracard.io","home-assistant.io"],yr=[{re:/display\s*:\s*none/i,reason:"hides elements (display: none)"},{re:/visibility\s*:\s*hidden/i,reason:"hides elements (visibility: hidden)"},{re:/opacity\s*:\s*0(?:\.0+)?\s*[;}]/i,reason:"makes elements invisible (opacity: 0)"},{re:/pointer-events\s*:\s*none/i,reason:"disables clicks (pointer-events: none)"},{re:/position\s*:\s*(fixed|sticky)/i,reason:"positions content over the page (position: fixed/sticky)"},{re:/z-index\s*:\s*\d{4,}/i,reason:"very high z-index (may cover dialogs)"},{re:/content\s*:\s*["'][^"']+["']/i,reason:'injects text (content: "...")'},{re:/url\(\s*["']?data:image\//i,reason:"ships inline artwork (data: images)"}],xr=/(^|[\s,>+~])(:host|html|body|ha-card|hui-[a-z-]+|home-assistant[a-z-]*)(?![\w-])/i;function wr(e){var t,a,r,i;if(!e)return{css:null,paletteOverrides:[],remoteHosts:[],pageBackground:null,hasAny:!1};const o=function(e){if(!e||!e.trim())return null;const t=function(e){const t=[],a=e.replace(/\/\*[\s\S]*?\*\//g,"");let r=0,i=0,o=-1,n="";for(let e=0;e<a.length;e++){const s=a[e];"{"===s?(0===r&&(n=a.slice(i,e).trim(),o=e+1),r++):"}"===s&&(r--,0===r&&o>=0?(t.push({selector:n,body:a.slice(o,e)}),i=e+1,o=-1):r<0&&(r=0))}return t}(e),a=new Map,r=(e,t)=>{var r;const i=null!==(r=a.get(e))&&void 0!==r?r:new Set;i.add(t||"(at-rule)"),a.set(e,i)};for(const e of t){xr.test(e.selector)&&r("targets the card host or Home Assistant chrome",e.selector);for(const t of yr)t.re.test(e.body+"}")&&r(t.reason,e.selector)}const i=Array.from(a,([e,t])=>({reason:e,selectors:Array.from(t).sort().slice(0,8)})).sort((e,t)=>e.reason.localeCompare(t.reason));return{lines:e.split("\n").length,rules:t.length,findings:i}}(e.css),n=Object.entries(null!==(a=null===(t=e.tokens)||void 0===t?void 0:t.palette)&&void 0!==a?a:{}).filter(([,e])=>!!e).map(([e])=>e).sort(),s=[];if(e.preview&&/^https?:\/\//i.test(e.preview))try{const t=new URL(e.preview).hostname;t&&!function(e){const t=e.toLowerCase();return vr.some(e=>t===e||t.endsWith(`.${e}`))}(t)&&s.push(t)}catch(e){}const l=(null===(i=null===(r=e.tokens)||void 0===r?void 0:r.page_background)||void 0===i?void 0:i.trim())||null,d={css:o,paletteOverrides:n,remoteHosts:s,pageBackground:l,hasAny:!1};return d.hasAny=!!o||n.length>0||s.length>0||!!l,d}function _r(e){const t=[];if(e.css){t.push(`Custom CSS: ${e.css.rules} rule${1===e.css.rules?"":"s"} (${e.css.lines} lines).`);for(const a of e.css.findings)t.push(`  - ${a.reason}: ${a.selectors.join(", ")}`)}return e.pageBackground&&t.push(`Paints the dashboard background behind its cards (${e.pageBackground.slice(0,60)}).`),e.paletteOverrides.length&&t.push(`Overrides Home Assistant colours on the card: ${e.paletteOverrides.join(", ")}.`),e.remoteHosts.length&&t.push(`Loads its preview image from: ${e.remoteHosts.join(", ")}.`),t}var kr=/*#__PURE__*/a(6335);const Mr={primary:["primary-color"],accent:["accent-color"],card_bg:["ha-card-background","card-background-color"],text:["primary-text-color"],text_secondary:["secondary-text-color"],divider:["divider-color"],on_primary:["text-primary-color"]},Sr=["primary-font-family","paper-font-common-base_-_font-family","ha-font-family-body"];function Tr(e,t,a=0){if(a>6||!e.includes("var("))return e;const r=e.replace(/var\(\s*--([a-zA-Z0-9_-]+)\s*(?:,\s*([^)]*))?\)/g,(e,a,r)=>a in t?t[a]:void 0!==r?r.trim():e);return r===e?e:Tr(r,t,a+1)}function Lr(e){if(!e)return;const t=/^\s*(-?\d+(?:\.\d+)?)\s*px\s*$/i.exec(e);if(t)return Math.round(parseFloat(t[1]));const a=/^\s*(-?\d+(?:\.\d+)?)\s*$/.exec(e);return a?Math.round(parseFloat(a[1])):void 0}function Or(e,t){for(const a of t){const t=e[a];if(void 0!==t&&""!==t)return Tr(t,e)}}var Fr=a(6752),Cr=/*#__PURE__*/a(7804);const Ar="important",Pr=" !"+Ar,jr=(0,Cr.u$)(class extends Cr.WL{constructor(e){if(super(e),e.type!==Cr.OA.ATTRIBUTE||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,a)=>{const r=e[a];return null==r?t:t+`${a=a.includes("-")?a:a.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(e,[t]){const{style:a}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(const e of this.ft)null==t[e]&&(this.ft.delete(e),e.includes("-")?a.removeProperty(e):a[e]=null);for(const e in t){const r=t[e];if(null!=r){this.ft.add(e);const t="string"==typeof r&&r.endsWith(Pr);e.includes("-")||t?a.setProperty(e,t?r.slice(0,-11):r,t?Ar:""):a[e]=r}}return Fr.c0}});var Rr=function(e,t,a,r){var i,o=arguments.length,n=o<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,a,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(o<3?i(n):o>3?i(t,a,n):i(t,a))||n);return o>3&&n&&Object.defineProperty(t,a,n),n};let zr=class extends r.WF{constructor(){super(...arguments),this.theme=null,this.large=!1}render(){var e,t,a,i,o,n,s,l,d,c,p,h,u,g,b,m;const f=this.theme,v=f?Ba.getHostVars(f):{},y=xa(f),x=null!==(e=y.card_border_radius)&&void 0!==e?e:12,w=y.card_transparent?"transparent":null!==(a=null!==(t=y.card_background)&&void 0!==t?t:f?v["--uc-surface-bg"]:void 0)&&void 0!==a?a:"var(--card-background-color, var(--ha-card-background, white))",_=y.card_transparent?0:null!==(i=y.card_border_width)&&void 0!==i?i:1,k=null!==(o=y.card_border_color)&&void 0!==o?o:"var(--divider-color)",M=!1===y.card_shadow_enabled||y.card_transparent?"none":y.card_shadow_enabled?`${null!==(n=y.card_shadow_horizontal)&&void 0!==n?n:0}px ${null!==(s=y.card_shadow_vertical)&&void 0!==s?s:4}px ${null!==(l=y.card_shadow_blur)&&void 0!==l?l:12}px ${null!==(d=y.card_shadow_spread)&&void 0!==d?d:0}px ${null!==(c=y.card_shadow_color)&&void 0!==c?c:"rgba(0,0,0,0.15)"}`:f?null!==(p=v["--uc-shadow"])&&void 0!==p?p:"none":"var(--ha-card-box-shadow, none)",S=null!==(h=null==f?void 0:f.tokens.surface)&&void 0!==h?h:"flat",T=null!==(u=null==f?void 0:f.tokens.accent)&&void 0!==u?u:"var(--primary-color)",L=null==f?void 0:f.tokens.font_family,O=this.large?2:1,F=Object.assign(Object.assign({},v),{borderRadius:`${Math.min(Number(x)||0,14*O)}px`,background:w,border:`${_}px solid ${k}`,boxShadow:M,backdropFilter:"glass"===S&&null!==(g=v["--uc-surface-backdrop"])&&void 0!==g?g:"none",filter:null!==(b=v["--uc-color-filter"])&&void 0!==b?b:"none"});L&&(F.fontFamily=L);const C=(null==f?void 0:f.tokens.page_background)?{background:f.tokens.page_background.replace(/\s+fixed\b/g,"")}:{};return r.qy`
      <div class="swatch ${this.large?"large":""}" style=${jr(C)}>
        <div class="mini-card" style=${jr(F)}>
          <div class="mini-title">${this.large?null!==(m=null==f?void 0:f.name)&&void 0!==m?m:"HA Native":""}</div>
          <div class="mini-row">
            <div
              class="mini-btn ${S}"
              style=${jr({background:"outline"===S?"transparent":T,borderColor:T})}
            ></div>
            <div class="mini-btn ghost"></div>
          </div>
          <div class="mini-bar">
            <div class="mini-fill" style=${jr({background:T})}></div>
          </div>
        </div>
      </div>
    `}};zr.styles=r.AH`
    :host {
      display: block;
    }
    .swatch {
      /* A neutral stage so glass / outline themes have something to sit on. */
      padding: 10px;
      border-radius: 8px;
      background:
        linear-gradient(135deg, rgba(var(--rgb-primary-color, 3, 169, 244), 0.18), transparent 60%),
        var(--secondary-background-color, rgba(0, 0, 0, 0.05));
    }
    .swatch.large {
      padding: 24px;
      border-radius: 12px;
    }
    .mini-card {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px;
      min-height: 46px;
      box-sizing: border-box;
      color: var(--primary-text-color);
    }
    .large .mini-card {
      gap: 12px;
      padding: 16px;
      min-height: 96px;
    }
    .mini-title {
      width: 55%;
      height: 5px;
      border-radius: 3px;
      background: currentColor;
      opacity: 0.65;
    }
    .large .mini-title {
      width: auto;
      height: auto;
      background: none;
      opacity: 1;
      font-size: 14px;
      font-weight: 600;
    }
    .mini-row {
      display: flex;
      gap: 4px;
    }
    .large .mini-row {
      gap: 8px;
    }
    .mini-btn {
      flex: 1;
      height: 10px;
      border-radius: var(--uc-radius-sm, 4px);
      border: 1px solid transparent;
      box-sizing: border-box;
    }
    .large .mini-btn {
      height: 28px;
    }
    .mini-btn.ghost {
      background: currentColor;
      opacity: 0.12;
      border-color: transparent !important;
    }
    .mini-btn.outline {
      border-width: 1px;
      border-style: solid;
    }
    .mini-btn.glass {
      opacity: 0.75;
    }
    .mini-btn.neumorphic {
      box-shadow:
        2px 2px 4px rgba(0, 0, 0, 0.18),
        -2px -2px 4px rgba(255, 255, 255, 0.12);
    }
    .mini-btn.glossy {
      background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0)) !important;
      background-blend-mode: overlay;
    }
    .mini-bar {
      height: 5px;
      border-radius: var(--uc-radius-sm, 3px);
      background: currentColor;
      opacity: 0.9;
      position: relative;
      overflow: hidden;
    }
    .large .mini-bar {
      height: 10px;
    }
    .mini-bar::before {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--card-background-color, white);
      opacity: 0.85;
    }
    .mini-fill {
      position: absolute;
      inset: 0 40% 0 0;
      border-radius: inherit;
    }
  `,Rr([(0,er.MZ)({attribute:!1})],zr.prototype,"theme",void 0),Rr([(0,er.MZ)({type:Boolean})],zr.prototype,"large",void 0),zr=Rr([(0,er.EM)("uc-theme-swatch")],zr);var Ir=function(e,t,a,r){var i,o=arguments.length,n=o<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,a,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(o<3?i(n):o>3?i(t,a,n):i(t,a))||n);return o>3&&n&&Object.defineProperty(t,a,n),n};let Nr=class extends r.WF{constructor(){super(...arguments),this.value="",this.hideFollowGlobal=!1,this.hideNone=!1,this.compact=!1,this._tick=0,this._unsubscribe=null}connectedCallback(){super.connectedCallback(),this._unsubscribe=Ba.subscribe(()=>{this._tick++})}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._unsubscribe)||void 0===e||e.call(this),this._unsubscribe=null}get _lang(){var e,t;return(null===(t=null===(e=this.hass)||void 0===e?void 0:e.locale)||void 0===t?void 0:t.language)||"en"}_themes(){const e=Ba.getAllThemes();return this.themeIds?this.themeIds.map(t=>e.find(e=>e.id===t)).filter(e=>!!e):e}_pick(e){e!==this.value&&this.dispatchEvent(new CustomEvent("theme-picked",{detail:{value:e},bubbles:!0,composed:!0}))}render(){var e;const t=this._lang,a=Ba.getGlobalDefaultId(),o=null!==(e=Ba.getTheme(a))&&void 0!==e?e:Ba.getTheme(y),n=this._themes();return r.qy`
      <div class="tiles ${this.compact?"compact":""}" role="radiogroup" data-tick=${this._tick}>
        ${this.hideFollowGlobal?r.s6:this._renderTile({value:"",name:(0,i.kg)("editor.theme.follow_global",t,"Follow global default"),desc:o.name,icon:"mdi:earth",theme:o.id===y?null:o})}
        ${n.map(e=>{var t,a;return this._renderTile({value:e.id,name:e.name,desc:null!==(t=e.description)&&void 0!==t?t:"",icon:null!==(a=e.icon)&&void 0!==a?a:"mdi:palette",theme:e.id===y?null:e,badge:e.source&&"builtin"!==e.source?e.source:void 0})})}
        ${this.hideNone?r.s6:this._renderTile({value:"none",name:(0,i.kg)("editor.theme.none",t,"None"),desc:(0,i.kg)("editor.theme.none_desc",t,"Ignore every theme, including the global default."),icon:"mdi:cancel",theme:null})}
      </div>
    `}_renderTile(e){const t=e.value===this.value;return r.qy`
      <button
        type="button"
        role="radio"
        class="tile ${t?"selected":""}"
        aria-checked=${t}
        title=${e.desc}
        @click=${()=>this._pick(e.value)}
      >
        <div class="art">
          <uc-theme-swatch .theme=${e.theme}></uc-theme-swatch>
          ${e.badge?r.qy`<span class="badge">${e.badge}</span>`:r.s6}
        </div>
        <div class="meta">
          <div class="name-row">
            <ha-icon .icon=${e.icon}></ha-icon>
            <span class="name">${e.name}</span>
          </div>
          ${this.compact?r.s6:r.qy`<span class="desc">${e.desc}</span>`}
        </div>
      </button>
    `}};Nr.styles=r.AH`
    :host {
      display: block;
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 8px;
    }
    .tiles.compact {
      grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    }
    .tile {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 8px;
      border-radius: 12px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      text-align: left;
      cursor: pointer;
      font: inherit;
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease;
    }
    /* Pointer-only: touch devices keep :hover latched on the last tapped tile,
       which reads as a second selection. */
    @media (hover: hover) {
      .tile:hover {
        border-color: var(--primary-color);
      }
    }
    .tile.selected {
      border-color: var(--primary-color);
      box-shadow: 0 0 0 1px var(--primary-color) inset;
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
    }
    .tile:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    .meta {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .name-row {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .name-row ha-icon {
      --mdc-icon-size: 18px;
      color: var(--primary-color);
      flex: none;
    }
    .name {
      flex: 1;
      min-width: 0;
      font-weight: 500;
      font-size: 13px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* The source badge sits on the swatch so a narrow tile never trades the
       theme's name for the word "community". */
    .art {
      position: relative;
      min-width: 0;
    }
    .art uc-theme-swatch {
      display: block;
    }
    .badge {
      position: absolute;
      top: 6px;
      right: 6px;
      font-size: 9px;
      font-weight: 600;
      line-height: 1.2;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      padding: 1px 6px;
      border-radius: 999px;
      background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.85);
      color: var(--text-primary-color, #fff);
      pointer-events: none;
    }
    .desc {
      font-size: 11px;
      color: var(--secondary-text-color);
      line-height: 1.35;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `,Ir([(0,er.MZ)({attribute:!1})],Nr.prototype,"hass",void 0),Ir([(0,er.MZ)({type:String})],Nr.prototype,"value",void 0),Ir([(0,er.MZ)({type:Boolean,attribute:"hide-follow-global"})],Nr.prototype,"hideFollowGlobal",void 0),Ir([(0,er.MZ)({type:Boolean,attribute:"hide-none"})],Nr.prototype,"hideNone",void 0),Ir([(0,er.MZ)({attribute:!1})],Nr.prototype,"themeIds",void 0),Ir([(0,er.MZ)({type:Boolean})],Nr.prototype,"compact",void 0),Ir([(0,er.wk)()],Nr.prototype,"_tick",void 0),Nr=Ir([(0,er.EM)("uc-theme-picker")],Nr);const qr=e=>e.replace(/[-_]/g," ").replace(/\b\w/g,e=>e.toUpperCase()),Br=(e=[])=>[...Gt,...e].map(e=>({value:e,label:qr(e)})),Dr=[{moduleType:"button",moduleLabel:"Button",key:"style",label:"Style",kind:"select",options:Br()},{moduleType:"bar",moduleLabel:"Bar",key:"bar_style",label:"Bar style",kind:"select",options:Br(["dashed","dots","minimal"])},{moduleType:"bar",moduleLabel:"Bar",key:"glass_blur_amount",label:"Glass blur (px)",kind:"number",min:0,max:40},{moduleType:"slider_control",moduleLabel:"Slider Control",key:"slider_style",label:"Slider style",kind:"select",options:Br(["minimal"])},{moduleType:"slider_control",moduleLabel:"Slider Control",key:"glass_blur_amount",label:"Glass blur (px)",kind:"number",min:0,max:40},{moduleType:"spinbox",moduleLabel:"Spinbox",key:"button_style",label:"Button style",kind:"select",options:Br()},{moduleType:"spinbox",moduleLabel:"Spinbox",key:"button_shape",label:"Button shape",kind:"select",options:["rounded","square","circle"].map(e=>({value:e,label:qr(e)}))},{moduleType:"popup",moduleLabel:"Popup",key:"trigger_button_style",label:"Trigger button style",kind:"select",options:Br()},{moduleType:"grid",moduleLabel:"Grid",key:"grid_style",label:"Tile style",kind:"select",options:Object.entries({style_1:"Name / icon / state",style_2:"Icon above state",style_3:"Icon left, text right",style_4:"Large icon, state badge",style_5:"Icon + name, state below",style_6:"Icon only",style_7:"Icon + state",style_8:"Text only",style_9:"Ring progress",style_10:"Square tile",style_11:"Card with shadow",style_12:"Button with border",style_13:"Horizontal list",style_14:"Rounded badge",style_15:"Panel with header",style_16:"Glass morphism",style_17:"Gradient",style_18:"Split colour",style_19:"Neumorphic",style_20:"Flat, accent border"}).map(([e,t])=>({value:e,label:t}))},{moduleType:"navigation",moduleLabel:"Navigation",key:"nav_style",label:"Navbar preset",kind:"select",options:["uc_modern","uc_minimal","uc_ios_glass","uc_material","uc_floating","uc_docked","uc_neumorphic","uc_gradient","uc_sidebar","uc_compact"].map(e=>({value:e,label:qr(e.replace(/^uc_/,""))}))},{moduleType:"area_summary",moduleLabel:"Area Summary",key:"style_preset",label:"Preset",kind:"select",options:["iconic_soft","graph_glow","compact_controls","photo_overlay"].map(e=>({value:e,label:qr(e)}))},{moduleType:"area_summary",moduleLabel:"Area Summary",key:"accent_color",label:"Accent colour",kind:"select",options:[{value:"var(--primary-color)",label:"Primary"},{value:"var(--accent-color)",label:"Accent"},{value:"var(--primary-text-color)",label:"Text"}]},{moduleType:"area_summary",moduleLabel:"Area Summary",key:"tile_border_radius",label:"Tile radius (px)",kind:"number",min:0,max:60},{moduleType:"auto_entity_list",moduleLabel:"Auto Entity List",key:"row_style",label:"Row style",kind:"select",options:["compact","detailed","slim","card"].map(e=>({value:e,label:qr(e)}))},{moduleType:"unifi",moduleLabel:"UniFi",key:"rack_style",label:"Rack style",kind:"select",options:["dark","light","glass","blueprint","blank"].map(e=>({value:e,label:qr(e)}))},{moduleType:"bambu",moduleLabel:"Bambu Lab",key:"style",label:"Style",kind:"select",options:["theme","dark","light","glass","carbon"].map(e=>({value:e,label:qr(e)}))},{moduleType:"printer_3d",moduleLabel:"3D Printer",key:"style",label:"Style",kind:"select",options:["theme","dark","light","glass"].map(e=>({value:e,label:qr(e)}))},{moduleType:"tabs",moduleLabel:"Tabs",key:"style",label:"Style",kind:"select",options:["default","simple","simple_2","simple_3","switch_1","switch_2","switch_3","modern","trendy"].map(e=>({value:e,label:qr(e)}))},{moduleType:"activity_feed",moduleLabel:"Activity Feed",key:"feed_card_style",label:"Card style",kind:"select",options:["flat","elevated","outlined"].map(e=>({value:e,label:qr(e)}))},{moduleType:"button_input",moduleLabel:"Button Input",key:"button_style",label:"Button style",kind:"select",options:Br(["filled","outlined","text"])},{moduleType:"light",moduleLabel:"Light",key:"button_style",label:"Button style",kind:"select",options:Br(["filled","outlined","text"])}];var Hr=a(3284),Er=function(e,t,a,r){var i,o=arguments.length,n=o<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,a,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(o<3?i(n):o>3?i(t,a,n):i(t,a))||n);return o>3&&n&&Object.defineProperty(t,a,n),n};const Vr={control:"Controls (buttons, chips)",track:"Tracks (bars, sliders)",fill:"Fills (bar and slider fill)",pane:"Panes (rows, tiles)"},Ur=["flat","glass","neumorphic","glossy","outline","minimal"],Gr=["compact","regular","comfortable"],Wr=[{key:"primary",label:"Primary",placeholder:"var(--primary-color)"},{key:"accent",label:"Accent",placeholder:"var(--accent-color)"},{key:"card_bg",label:"Card background",placeholder:"var(--card-background-color)"},{key:"text",label:"Text",placeholder:"var(--primary-text-color)"},{key:"text_secondary",label:"Secondary text",placeholder:"var(--secondary-text-color)"},{key:"divider",label:"Divider",placeholder:"var(--divider-color)"},{key:"on_primary",label:"Text on primary",placeholder:"auto (derived from primary)"}];function Jr(e){return e.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60)}function Qr(e){var t,a,r,i,o,n,s,l,d,c,p,h,u,g,b,m,f,v,y,x,w,_,k,M;const S=null==e?void 0:e.tokens,T={};for(const[a,r]of Object.entries(null!==(t=null==e?void 0:e.modules)&&void 0!==t?t:{}))if(r){T[a]={};for(const[e,t]of Object.entries(r))T[a][e]=String(t)}return{id:null!==(a=null==e?void 0:e.id)&&void 0!==a?a:"",name:null!==(r=null==e?void 0:e.name)&&void 0!==r?r:"",description:null!==(i=null==e?void 0:e.description)&&void 0!==i?i:"",author:null!==(o=null==e?void 0:e.author)&&void 0!==o?o:"",icon:null!==(n=null==e?void 0:e.icon)&&void 0!==n?n:"mdi:palette",surface:null!==(s=null==S?void 0:S.surface)&&void 0!==s?s:"flat",radius:S?String(S.radius):"12",radius_sm:void 0!==(null==S?void 0:S.radius_sm)?String(S.radius_sm):"",blur:void 0!==(null==S?void 0:S.blur)?String(S.blur):"",border_width:void 0!==(null==S?void 0:S.border_width)?String(S.border_width):"",border_color:null!==(l=null==S?void 0:S.border_color)&&void 0!==l?l:"",shadow:null!==(d=null==S?void 0:S.shadow)&&void 0!==d?d:"",density:null!==(c=null==S?void 0:S.density)&&void 0!==c?c:"",recipes:Object.assign({},null!==(p=null==S?void 0:S.recipes)&&void 0!==p?p:{}),accent:null!==(h=null==S?void 0:S.accent)&&void 0!==h?h:"",font_family:null!==(u=null==S?void 0:S.font_family)&&void 0!==u?u:"",grayscale:void 0!==(null==S?void 0:S.grayscale)?String(S.grayscale):"",color_filter:null!==(g=null==S?void 0:S.color_filter)&&void 0!==g?g:"",page_background:null!==(b=null==S?void 0:S.page_background)&&void 0!==b?b:"",pane_background:null!==(m=null==S?void 0:S.pane_background)&&void 0!==m?m:"",pane_border:null!==(f=null==S?void 0:S.pane_border)&&void 0!==f?f:"",pane_shadow:null!==(v=null==S?void 0:S.pane_shadow)&&void 0!==v?v:"",card_background:null!==(x=null===(y=null==e?void 0:e.card)||void 0===y?void 0:y.card_background)&&void 0!==x?x:"",card_padding:void 0!==(null===(w=null==e?void 0:e.card)||void 0===w?void 0:w.card_padding)?String(e.card.card_padding):"",card_shadow_enabled:void 0===(null===(_=null==e?void 0:e.card)||void 0===_?void 0:_.card_shadow_enabled)?"":e.card.card_shadow_enabled?"true":"false",palette:Object.assign({},null!==(k=null==S?void 0:S.palette)&&void 0!==k?k:{}),modules:T,css:null!==(M=null==e?void 0:e.css)&&void 0!==M?M:""}}function Zr(e){const t=parseFloat(e);return isFinite(t)?t:void 0}function Kr(e,t){var a,r,i,o,n;const s={surface:e.surface,radius:null!==(a=Zr(e.radius))&&void 0!==a?a:12},l=Zr(e.radius_sm);void 0!==l&&(s.radius_sm=l);const d=Zr(e.blur);void 0!==d&&(s.blur=d);const c=Zr(e.border_width);void 0!==c&&(s.border_width=c),e.border_color.trim()&&(s.border_color=e.border_color.trim()),e.shadow.trim()&&(s.shadow=e.shadow.trim()),e.density&&(s.density=e.density);const p={};for(const t of Ut)e.recipes[t]&&(p[t]=e.recipes[t]);Object.keys(p).length&&(s.recipes=p),e.accent.trim()&&(s.accent=e.accent.trim()),e.font_family.trim()&&(s.font_family=e.font_family.trim());const h=Zr(e.grayscale);void 0!==h&&h>0&&(s.grayscale=Math.min(1,h)),e.color_filter.trim()&&(s.color_filter=e.color_filter.trim()),e.page_background.trim()&&(s.page_background=e.page_background.trim()),e.pane_background.trim()&&(s.pane_background=e.pane_background.trim()),e.pane_border.trim()&&(s.pane_border=e.pane_border.trim()),e.pane_shadow.trim()&&(s.pane_shadow=e.pane_shadow.trim());const u={};for(const t of Wr){const a=null===(r=e.palette[t.key])||void 0===r?void 0:r.trim();a&&(u[t.key]=a)}Object.keys(u).length&&(s.palette=u);const g={card_border_radius:s.radius};void 0!==c&&(g.card_border_width=c),e.border_color.trim()&&(g.card_border_color=e.border_color.trim()),e.card_background.trim()&&(g.card_background=e.card_background.trim());const b=Zr(e.card_padding);void 0!==b&&(g.card_padding=b),e.card_shadow_enabled&&(g.card_shadow_enabled="true"===e.card_shadow_enabled);const m={};for(const t of Dr){const a=null===(i=e.modules[t.moduleType])||void 0===i?void 0:i[t.key];void 0!==a&&""!==a&&(null!==(o=m[n=t.moduleType])&&void 0!==o||(m[n]={}),m[t.moduleType][t.key]="number"===t.kind?Zr(a):a)}const f={id:e.id||Jr(e.name),name:e.name.trim(),version:t,tokens:s,card:g};return e.description.trim()&&(f.description=e.description.trim()),e.author.trim()&&(f.author=e.author.trim()),e.icon.trim()&&(f.icon=e.icon.trim()),Object.keys(m).length&&(f.modules=m),e.css.trim()&&(f.css=e.css),f}let Xr=class extends r.WF{constructor(){super(...arguments),this.theme=null,this.asCopy=!1,this._draft=Qr(null),this._error="",this._cssWarnings=[],this._modulesOpen=!1,this._paletteOpen=!1}get _lang(){var e,t;return(null===(t=null===(e=this.hass)||void 0===e?void 0:e.locale)||void 0===t?void 0:t.language)||"en"}willUpdate(e){if(e.has("theme")||e.has("asCopy")){const e=Qr(this.theme);this.asCopy&&(e.id="",e.name=this.theme?`${this.theme.name} copy`:""),this._draft=e,this._error="",this._cssWarnings=[],Object.keys(e.palette).length&&(this._paletteOpen=!0)}}_setPalette(e,t){const a=Object.assign({},this._draft.palette);""===t.trim()?delete a[e]:a[e]=t,this._draft=Object.assign(Object.assign({},this._draft),{palette:a})}_set(e,t){this._draft=Object.assign(Object.assign({},this._draft),{[e]:t}),"css"===e&&(this._cssWarnings=sa(t).reasons)}_setRecipe(e,t){this._draft=Object.assign(Object.assign({},this._draft),{recipes:Object.assign(Object.assign({},this._draft.recipes),{[e]:t})})}_setModule(e,t,a){var r;const i=Object.assign(Object.assign({},this._draft.modules),{[e]:Object.assign({},null!==(r=this._draft.modules[e])&&void 0!==r?r:{})});""===a?delete i[e][t]:i[e][t]=a,Object.keys(i[e]).length||delete i[e],this._draft=Object.assign(Object.assign({},this._draft),{modules:i})}_previewTheme(){const e=Kr(Object.assign(Object.assign({},this._draft),{name:this._draft.name||"Preview"}),1);return e.id||(e.id="preview"),ga(e).theme}_save(){var e;const t=this._lang;if(!this._draft.name.trim())return void(this._error=(0,i.kg)("hub.themes.editor_name_required",t,"Give the theme a name first"));const a=this.asCopy||!this.theme?1:(null!==(e=this.theme.version)&&void 0!==e?e:0)+1,r=Kr(this._draft,a),{theme:o,warnings:n}=ga(r,{source:"local"});o?this.dispatchEvent(new CustomEvent("theme-save",{detail:{theme:r,warnings:n},bubbles:!0,composed:!0})):this._error=n.join(", ")||"Invalid theme"}_cancel(){this.dispatchEvent(new CustomEvent("theme-cancel",{bubbles:!0,composed:!0}))}render(){const e=this._lang,t=this._draft,a=this.asCopy||!this.theme,o=(t,a)=>(0,i.kg)(`hub.themes.${t}`,e,a);return r.qy`
      <div class="backdrop" @click=${this._cancel}></div>
      <div class="panel" ${(0,Hr.p)(()=>this._cancel())} role="dialog" aria-modal="true" aria-label=${a?o("editor_title_new","New theme"):o("editor_title_edit","Edit theme")}>
        <header>
          <ha-icon icon="mdi:palette-swatch"></ha-icon>
          <h2>${a?o("editor_title_new","New theme"):o("editor_title_edit","Edit theme")}</h2>
          <button class="icon-btn" @click=${this._cancel} aria-label=${o("editor_cancel","Cancel")}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </header>

        <div class="body">
          <div class="form">
            <section>
              <h3>${o("editor_basics","Basics")}</h3>
              <div class="grid-2">
                ${this._text("name",o("editor_name","Name"),t.name,e=>{this._set("name",e),a&&this._set("id",Jr(e))})}
                ${this._text("id",o("editor_id","Id"),t.id,e=>this._set("id",Jr(e)),"my-theme")}
                ${this._text("author",o("editor_author","Author"),t.author,e=>this._set("author",e))}
                ${this._text("icon",o("editor_icon","Icon (mdi:...)"),t.icon,e=>this._set("icon",e))}
              </div>
              ${this._text("description",o("editor_description","Description"),t.description,e=>this._set("description",e))}
            </section>

            <section>
              <h3>${o("editor_tokens","Surface & shape")}</h3>
              <div class="grid-2">
                ${this._select(o("editor_surface","Surface"),t.surface,Ur.map(e=>({value:e,label:e})),e=>this._set("surface",e))}
                ${this._select(o("editor_density","Density"),t.density,[{value:"",label:"—"},...Gr.map(e=>({value:e,label:e}))],e=>this._set("density",e))}
                ${this._text("radius",o("editor_radius","Card radius (px)"),t.radius,e=>this._set("radius",e),"12","number")}
                ${this._text("radius_sm",o("editor_radius_sm","Control radius (px)"),t.radius_sm,e=>this._set("radius_sm",e),"radius / 2","number")}
                ${this._text("blur",o("editor_blur","Glass blur (px)"),t.blur,e=>this._set("blur",e),"12","number")}
                ${this._text("border_width",o("editor_border_width","Border width (px)"),t.border_width,e=>this._set("border_width",e),"1","number")}
                ${this._text("border_color",o("editor_border_color","Border colour"),t.border_color,e=>this._set("border_color",e),"var(--divider-color)")}
                ${this._text("accent",o("editor_accent","Accent colour"),t.accent,e=>this._set("accent",e),"var(--primary-color)")}
              </div>
              ${this._text("shadow",o("editor_shadow","Shadow (CSS box-shadow)"),t.shadow,e=>this._set("shadow",e),"0 4px 16px rgba(0,0,0,0.08)")}
              ${this._text("font_family",o("editor_font","Font family"),t.font_family,e=>this._set("font_family",e),"inherit")}
              ${this._text("grayscale",o("editor_grayscale","Desaturate whole card (0 = colour, 1 = monochrome)"),t.grayscale,e=>this._set("grayscale",e),"0","number")}
              ${this._text("color_filter",o("editor_color_filter","Colour filter (CSS filter chain, overrides desaturate)"),t.color_filter,e=>this._set("color_filter",e),"grayscale(1) sepia(1) hue-rotate(80deg) saturate(2.5)")}
            </section>

            <section>
              <h3>${o("editor_recipes","Surfaces")}</h3>
              <p class="hint">
                ${o("editor_recipes_hint",'How controls, tracks, fills and inner panes are painted for modules that follow the theme. Leave on "From surface" to derive from the surface above; Module defaults below can still override one module.')}
              </p>
              <div class="grid-2">
                ${Ut.map(e=>{var a;const r=Xt(t.surface)[e];return this._select(o(`editor_recipe_${e}`,Vr[e]),null!==(a=t.recipes[e])&&void 0!==a?a:"",[{value:"",label:`${o("editor_recipe_from_surface","From surface")} (${r})`},...Wt[e].map(e=>({value:e,label:e}))],t=>this._setRecipe(e,t))})}
              </div>
            </section>

            <section>
              <h3>${o("editor_layers","Layers")}</h3>
              <p class="hint">
                ${o("editor_layers_hint","The page behind the card and the panes modules draw inside it (rows, tiles, chips, tracks). Leave empty to derive panes from the surface and leave the page to Home Assistant.")}
              </p>
              ${this._text("page_background",o("editor_page_background","Page background (view behind the card)"),t.page_background,e=>this._set("page_background",e),"#e4e8ef")}
              ${this._text("pane_background",o("editor_pane_background","Pane background"),t.pane_background,e=>this._set("pane_background",e),"var(--secondary-background-color)")}
              <div class="grid-2">
                ${this._text("pane_border",o("editor_pane_border","Pane border"),t.pane_border,e=>this._set("pane_border",e),"1px solid var(--divider-color)")}
                ${this._text("pane_shadow",o("editor_pane_shadow","Pane shadow"),t.pane_shadow,e=>this._set("pane_shadow",e),"inset 0 1px 3px rgba(0,0,0,0.2)")}
              </div>
            </section>

            <section>
              <h3>${o("editor_card","Card chrome")}</h3>
              <p class="hint">${o("editor_card_hint","Leave a field empty to let the card fall back to Home Assistant's own variables.")}</p>
              <div class="grid-2">
                ${this._text("card_background",o("editor_card_background","Background"),t.card_background,e=>this._set("card_background",e),"var(--card-background-color)")}
                ${this._text("card_padding",o("editor_card_padding","Padding (px)"),t.card_padding,e=>this._set("card_padding",e),"16","number")}
                ${this._select(o("editor_card_shadow","Card shadow"),t.card_shadow_enabled,[{value:"",label:"—"},{value:"true",label:"On"},{value:"false",label:"Off"}],e=>this._set("card_shadow_enabled",e))}
              </div>
            </section>

            <section>
              <button class="section-toggle" @click=${()=>this._paletteOpen=!this._paletteOpen}>
                <h3>${o("editor_palette","Colours")}</h3>
                <ha-icon icon=${this._paletteOpen?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
              </button>
              ${this._paletteOpen?r.qy`
                    <p class="hint">${o("editor_palette_hint","Pins Home Assistant colour variables on cards using this theme. Leave empty to follow the active HA theme.")}</p>
                    <div class="grid-2">
                      ${Wr.map(e=>{var a;return this._text(`palette.${e.key}`,o(`editor_palette_${e.key}`,e.label),null!==(a=t.palette[e.key])&&void 0!==a?a:"",t=>this._setPalette(e.key,t),e.placeholder)})}
                    </div>
                  `:r.s6}
            </section>

            <section>
              <button class="section-toggle" @click=${()=>this._modulesOpen=!this._modulesOpen}>
                <h3>${o("editor_modules","Module defaults")}</h3>
                <ha-icon icon=${this._modulesOpen?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
              </button>
              ${this._modulesOpen?r.qy`<div class="grid-2">
                    ${Dr.map(e=>{var a,r,i;const n=null!==(r=null===(a=t.modules[e.moduleType])||void 0===a?void 0:a[e.key])&&void 0!==r?r:"",s=`${e.moduleLabel} · ${e.label}`,l=Kt(e.moduleType,e.key),d=l?`${o("editor_module_recipe","Theme surface")} (${t.recipes[l]||Xt(t.surface)[l]})`:o("editor_module_inherit","Module default");return"select"===e.kind?this._select(s,n,[{value:"",label:d},...null!==(i=e.options)&&void 0!==i?i:[]],t=>this._setModule(e.moduleType,e.key,t)):this._text(`${e.moduleType}.${e.key}`,s,n,t=>this._setModule(e.moduleType,e.key,t),"","number")})}
                  </div>`:r.s6}
            </section>

            <section>
              <h3>${o("editor_css","Custom CSS")}</h3>
              <p class="hint">${o("editor_css_help","Scoped to this card's shadow root. Use .card-container and module classes. Inline SVG/PNG artwork via url('data:image/...') is allowed; remote url(), @import and @font-face are not.")}</p>
              <textarea
                rows="6"
                spellcheck="false"
                .value=${t.css}
                @input=${e=>this._set("css",e.target.value)}
              ></textarea>
              ${this._cssWarnings.length?r.qy`<ul class="warn">${this._cssWarnings.map(e=>r.qy`<li>${e}</li>`)}</ul>`:r.s6}
            </section>
          </div>

          <aside class="preview">
            <h3>${o("editor_preview","Preview")}</h3>
            <uc-theme-swatch large .theme=${this._previewTheme()}></uc-theme-swatch>
          </aside>
        </div>

        <footer>
          ${this._error?r.qy`<span class="error">${this._error}</span>`:r.qy`<span></span>`}
          <div class="actions">
            <button class="btn ghost" @click=${this._cancel}>${o("editor_cancel","Cancel")}</button>
            <button class="btn primary" @click=${this._save}>${o("editor_save","Save theme")}</button>
          </div>
        </footer>
      </div>
    `}_text(e,t,a,i,o="",n="text"){return r.qy`
      <label class="field">
        <span>${t}</span>
        <input
          type=${n}
          data-key=${e}
          .value=${a}
          placeholder=${o}
          @input=${e=>i(e.target.value)}
        />
      </label>
    `}_select(e,t,a,i){return r.qy`
      <label class="field">
        <span>${e}</span>
        <select .value=${t} @change=${e=>i(e.target.value)}>
          ${a.map(e=>r.qy`<option value=${e.value} ?selected=${e.value===t}>${e.label}</option>`)}
        </select>
      </label>
    `}};Xr.styles=r.AH`
    :host {
      position: fixed;
      inset: 0;
      z-index: 1000;
      display: block;
    }
    .backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
    }
    .panel {
      position: absolute;
      inset: 4vh 50% auto auto;
      transform: translateX(50%);
      width: min(960px, 96vw);
      max-height: 92vh;
      display: flex;
      flex-direction: column;
      background: var(--card-background-color, white);
      color: var(--primary-text-color);
      border-radius: 16px;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
      overflow: hidden;
    }
    header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 16px 20px;
      border-bottom: 1px solid var(--divider-color);
    }
    header ha-icon {
      color: var(--primary-color);
    }
    header h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 600;
      flex: 1;
    }
    .icon-btn {
      border: none;
      background: transparent;
      color: var(--secondary-text-color);
      cursor: pointer;
      padding: 4px;
      border-radius: 50%;
      display: flex;
    }
    .icon-btn:hover {
      background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06);
    }
    .body {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 280px;
      gap: 20px;
      padding: 20px;
      overflow: auto;
    }
    @media (max-width: 760px) {
      .body {
        grid-template-columns: 1fr;
      }
      .preview {
        order: -1;
      }
    }
    .form {
      display: flex;
      flex-direction: column;
      gap: 20px;
      min-width: 0;
    }
    section h3 {
      margin: 0 0 10px;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color);
    }
    .section-toggle {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      background: none;
      border: none;
      padding: 0;
      cursor: pointer;
      color: inherit;
      font: inherit;
    }
    .section-toggle h3 {
      margin: 0;
    }
    .section-toggle ha-icon {
      color: var(--secondary-text-color);
    }
    .hint {
      margin: -4px 0 10px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 10px 14px;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12px;
      color: var(--secondary-text-color);
      margin-bottom: 6px;
    }
    .field input,
    .field select,
    textarea {
      font: inherit;
      font-size: 13px;
      color: var(--primary-text-color);
      background: var(--primary-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 8px 10px;
      outline: none;
      width: 100%;
      box-sizing: border-box;
    }
    .field input:focus,
    .field select:focus,
    textarea:focus {
      border-color: var(--primary-color);
    }
    textarea {
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      resize: vertical;
    }
    .warn {
      margin: 8px 0 0;
      padding-left: 18px;
      font-size: 12px;
      color: var(--warning-color, #ff9800);
    }
    .preview {
      position: sticky;
      top: 0;
      align-self: start;
    }
    .preview h3 {
      margin: 0 0 10px;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--secondary-text-color);
    }
    footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 20px;
      border-top: 1px solid var(--divider-color);
    }
    .error {
      color: var(--error-color, #f44336);
      font-size: 13px;
    }
    .actions {
      display: flex;
      gap: 8px;
    }
    .btn {
      border-radius: 10px;
      padding: 8px 16px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      border: 1px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
    }
    .btn.primary {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, white);
    }
  `,Er([(0,er.MZ)({attribute:!1})],Xr.prototype,"hass",void 0),Er([(0,er.MZ)({attribute:!1})],Xr.prototype,"theme",void 0),Er([(0,er.MZ)({type:Boolean})],Xr.prototype,"asCopy",void 0),Er([(0,er.wk)()],Xr.prototype,"_draft",void 0),Er([(0,er.wk)()],Xr.prototype,"_error",void 0),Er([(0,er.wk)()],Xr.prototype,"_cssWarnings",void 0),Er([(0,er.wk)()],Xr.prototype,"_modulesOpen",void 0),Er([(0,er.wk)()],Xr.prototype,"_paletteOpen",void 0),Xr=Er([(0,er.EM)("uc-theme-editor-dialog")],Xr),a(5387);var Yr=a(7568),$r=a(7907),ei=function(e,t,a,r){var i,o=arguments.length,n=o<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,a,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(o<3?i(n):o>3?i(t,a,n):i(t,a))||n);return o>3&&n&&Object.defineProperty(t,a,n),n};function ti(e){if(!e)return"";const{source:t}=e,a=function(e,t){var a={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(a[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(a[r[i]]=e[r[i]])}return a}(e,["source"]);return JSON.stringify(a,null,2)}class ai extends r.WF{constructor(){super(...arguments),this.theme=null,this.mode="create",this.existing=null,this.language="en",this._title="",this._description="",this._tags="",this._json="",this._previewFile=null,this._keptPreview="",this._submitting=!1,this._submitted=!1,this._submitStep="",this._error="",this._showValidation=!1,this._prefilledExistingId=null}_t(e,t){return(0,i.kg)(`hub.submit_theme.${e}`,this.language,t)}connectedCallback(){super.connectedCallback(),"edit"===this.mode&&this.existing?this._prefillFromExisting(this.existing):this.theme&&this._prefillFromTheme(this.theme)}updated(e){e.has("theme")&&this.theme&&"create"===this.mode&&!this._json&&this._prefillFromTheme(this.theme),(e.has("existing")||e.has("mode"))&&"edit"===this.mode&&this.existing&&this.existing.id!==this._prefilledExistingId&&this._prefillFromExisting(this.existing)}_prefillFromTheme(e){var t;this._title=e.name,this._description=null!==(t=e.description)&&void 0!==t?t:"",this._json=ti(e)}_prefillFromExisting(e){var t;this._prefilledExistingId=e.id,this._title=e.name,this._description=e.description,this._tags=e.tags.join(", "),this._json=ti(e.definition),this._keptPreview=null!==(t=e.preview)&&void 0!==t?t:"",this._previewFile=null,this._error="",this._submitted=!1,this._showValidation=!1}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_parsedDefinition(){if(!this._json.trim())return{theme:null,warnings:[],error:this._t("json_required","Theme JSON is required.")};let e;try{e=JSON.parse(this._json)}catch(e){return{theme:null,warnings:[],error:this._t("json_invalid","Theme JSON is not valid JSON.")}}const{theme:t,warnings:a}=ga(e);return t?{theme:t,warnings:a,error:""}:{theme:null,warnings:a,error:`${this._t("json_rejected","Not a valid Ultra Card theme")}: ${a.join("; ")}`}}get _titleValid(){return this._title.trim().length>0}get _descriptionValid(){return this._description.trim().length>0}get _canSubmit(){return this._titleValid&&this._descriptionValid&&!this._parsedDefinition().error&&!this._submitting}_handlePreviewInput(e){var t;const a=e.target,r=null===(t=a.files)||void 0===t?void 0:t[0];if(r){if(r.size>16777216)return this._error=this._t("preview_too_large","Preview image exceeds the 16 MB limit."),void(a.value="");this._previewFile=r,this._keptPreview="",this._error="",a.value=""}}async _handleSubmit(){var e,t;if(this._showValidation=!0,!this._canSubmit)return;const a=this._parsedDefinition();if(a.theme){this._submitting=!0,this._error="";try{let r;this._previewFile&&(this._submitStep="preview",r=(await Yr.Q.uploadPresetPhoto(this._previewFile)).id),this._submitStep="theme";const i=this._tags.trim()?this._tags.split(",").map(e=>e.trim()).filter(Boolean):void 0,o=Object.assign(Object.assign({},a.theme),{name:this._title.trim(),description:this._description.trim()});if("edit"===this.mode&&this.existing){const t={name:o.name,description:null!==(e=o.description)&&void 0!==e?e:"",definition:o};i&&(t.tags=i),r&&(t.preview_image_id=r),await fr.update(this.existing.id,t),this._submitted=!0,this.dispatchEvent(new CustomEvent("theme-updated",{detail:{id:this.existing.id},bubbles:!0,composed:!0}))}else{const e={name:o.name,description:null!==(t=o.description)&&void 0!==t?t:"",definition:o};i&&(e.tags=i),r&&(e.preview_image_id=r);const a=await fr.submit(e);this._submitted=!0,this.dispatchEvent(new CustomEvent("theme-submitted",{detail:{id:a.id},bubbles:!0,composed:!0}))}}catch(e){this._error=e instanceof Error?e.message:this._t("submit_failed","Failed to submit theme. Please try again.")}finally{this._submitting=!1,this._submitStep=""}}}render(){const e="edit"===this.mode;return r.qy`
      <ha-dialog
        open
        width="large"
        header-title=${e?this._t("edit_title","Edit your theme"):this._t("create_title","Share your theme")}
        header-subtitle=${e?this._t("edit_subtitle","Update on ultracard.io"):this._t("create_subtitle","Submit to ultracard.io")}
        @closed=${this._close}
      >
        <span slot="headerNavigationIcon" class="header-nav-placeholder"></span>
        <ha-icon-button slot="headerActionItems" .label=${"Close"} @click=${this._close}>
          <ha-icon icon="mdi:close"></ha-icon>
        </ha-icon-button>

        ${this._submitted?this._renderSuccess():this._renderForm()}

        ${this._submitted?r.s6:r.qy`
              <div slot="footer" class="dialog-footer-actions">
                <button type="button" class="btn btn-secondary" @click=${this._close} ?disabled=${this._submitting}>
                  ${this._t("cancel","Cancel")}
                </button>
                <button
                  type="button"
                  class="btn btn-primary"
                  ?disabled=${this._submitting||this._showValidation&&!this._canSubmit}
                  @click=${this._handleSubmit}
                >
                  ${this._submitting?r.qy`<ha-icon icon="mdi:loading" class="spin"></ha-icon>
                        ${"preview"===this._submitStep?this._t("uploading_preview","Uploading preview…"):e?this._t("saving","Saving…"):this._t("sending","Sending…")}`:e?r.qy`<ha-icon icon="mdi:content-save"></ha-icon>${this._t("save","Save")}`:r.qy`<ha-icon icon="mdi:send"></ha-icon>${this._t("send","Send")}`}
                </button>
              </div>
            `}
      </ha-dialog>
    `}_renderSuccess(){var e;const t="edit"===this.mode,a="publish"===(null===(e=this.existing)||void 0===e?void 0:e.status);return r.qy`
      <div class="submit-success">
        <ha-icon icon="mdi:check-circle"></ha-icon>
        <h3>${t?this._t("success_edit_title","Theme updated"):this._t("success_create_title","Theme submitted")}</h3>
        <p>
          ${t?a?this._t("success_edit_review","Update submitted for review. Your live theme stays online until the update is approved."):this._t("success_edit_saved","Saved."):this._t("success_create_body","Thank you for sharing. Your theme is pending review and will appear in the catalog once approved.")}
        </p>
        <button class="btn btn-primary" @click=${this._close}>
          <ha-icon icon="mdi:check"></ha-icon>${this._t("got_it","Got it")}
        </button>
      </div>
    `}_renderForm(){const e="edit"===this.mode,t=this._parsedDefinition(),a=t.theme?_r(wr(t.theme)):[];return r.qy`
      <p class="dialog-subtitle">
        ${e?this._t("edit_blurb","Update the details below. Changes to a live theme are queued for review while the current version stays online."):this._t("create_blurb","Share your theme with the Ultra Card community. Once reviewed and approved it appears in the Themes catalog for everyone to install.")}
      </p>

      <div class="field">
        <label>${this._t("field_title","Theme name")}<span class="required-star">*</span></label>
        <input
          type="text"
          class=${this._showValidation&&!this._titleValid?"invalid":""}
          .value=${this._title}
          @input=${e=>{this._title=e.target.value,this._error=""}}
          placeholder="Frosted Glass"
          ?disabled=${this._submitting}
        />
        ${this._showValidation&&!this._titleValid?r.qy`<span class="field-error">${this._t("title_required","Name is required.")}</span>`:r.s6}
      </div>

      <div class="field">
        <label>${this._t("field_description","Description")}<span class="required-star">*</span></label>
        <textarea
          class=${this._showValidation&&!this._descriptionValid?"invalid":""}
          .value=${this._description}
          @input=${e=>{this._description=e.target.value,this._error=""}}
          placeholder=${this._t("description_placeholder","What does this theme look like, and which HA themes does it pair with?")}
          ?disabled=${this._submitting}
        ></textarea>
        ${this._showValidation&&!this._descriptionValid?r.qy`<span class="field-error">${this._t("description_required","Description is required.")}</span>`:r.s6}
      </div>

      <div class="field">
        <label>${this._t("field_tags","Tags")}</label>
        <input
          type="text"
          .value=${this._tags}
          @input=${e=>this._tags=e.target.value}
          placeholder="glass, dark, minimal"
          ?disabled=${this._submitting}
        />
        <span class="field-hint">${this._t("tags_hint","Comma-separated")}</span>
      </div>

      <div class="field">
        <label>${this._t("field_json","Theme JSON")}<span class="required-star">*</span></label>
        <div class="json-row">
          <textarea
            class=${"code-field"+(this._showValidation&&t.error?" invalid":"")}
            spellcheck="false"
            .value=${this._json}
            @input=${e=>{this._json=e.target.value,this._error=""}}
            ?disabled=${this._submitting}
          ></textarea>
          <uc-theme-swatch .theme=${t.theme} large></uc-theme-swatch>
        </div>
        ${t.error?r.qy`<span class="field-error">${t.error}</span>`:t.warnings.length?r.qy`<span class="field-hint">${this._t("json_warnings","Dropped before publishing")}: ${t.warnings.join("; ")}</span>`:r.qy`<span class="field-hint">${this._t("json_hint","Exported from the Hub theme editor. Colours may reference HA variables.")}</span>`}
        ${a.length?r.qy`
              <div class="risk-box">
                <ha-icon icon="mdi:shield-check-outline"></ha-icon>
                <div>
                  <strong>${this._t("risk_title","Installers will be told this theme:")}</strong>
                  <ul>
                    ${a.map(e=>r.qy`<li>${e}</li>`)}
                  </ul>
                </div>
              </div>
            `:r.s6}
      </div>

      <div class="field">
        <label>${this._t("field_preview","Preview image")} <span style="font-weight:500;opacity:0.7">${this._t("optional","(optional)")}</span></label>
        ${this._keptPreview?r.qy`<img class="preview-img" src=${this._keptPreview} alt="" />`:this._previewFile?r.qy`<span class="file-chip"><ha-icon icon="mdi:image"></ha-icon>${this._previewFile.name}</span>`:r.s6}
        ${this._keptPreview||this._previewFile?r.qy`<button
              type="button"
              class="btn btn-secondary btn-small"
              style="align-self:flex-start"
              ?disabled=${this._submitting}
              @click=${()=>{this._previewFile=null,this._keptPreview=""}}
            >
              <ha-icon icon="mdi:close"></ha-icon>${this._t("replace_preview","Remove / replace")}
            </button>`:r.qy`
              <label class="upload-zone" for="theme-preview-upload">
                <span class="upload-zone-label">
                  <ha-icon icon="mdi:image-outline"></ha-icon>
                  <strong>${this._t("upload_preview","Click to upload a screenshot")}</strong>
                  <span>${this._t("preview_hint","Shown in the catalog instead of the generated swatch")}</span>
                </span>
                <input
                  id="theme-preview-upload"
                  type="file"
                  accept=${$r.iC}
                  @change=${this._handlePreviewInput}
                  ?disabled=${this._submitting}
                />
              </label>
            `}
      </div>

      ${this._error?r.qy`<div class="submit-error">${this._error}</div>`:r.s6}
    `}}ai.styles=r.AH`
    :host {
      display: contents;
    }
    ha-dialog {
      --ha-dialog-width-lg: min(720px, calc(100vw - 16px));
      --ha-dialog-max-width: min(720px, calc(100vw - 16px));
      --mdc-dialog-min-width: min(560px, calc(100vw - 32px));
      --mdc-dialog-max-width: min(720px, calc(100vw - 16px));
      --dialog-content-padding: var(--ha-space-4) var(--ha-space-6) var(--ha-space-6) var(--ha-space-6);
      --mdc-dialog-z-index: 8000;
      --dialog-z-index: 8000;
    }
    @media (max-width: 600px) {
      ha-dialog {
        --ha-dialog-width-lg: calc(100vw - 16px);
        --ha-dialog-max-width: calc(100vw - 16px);
        --mdc-dialog-min-width: calc(100vw - 32px);
        --mdc-dialog-max-width: calc(100vw - 16px);
        --mdc-dialog-max-height: calc(100dvh - 32px);
      }
    }
    .header-nav-placeholder {
      display: inline-block;
      width: 0;
      height: 0;
      overflow: hidden;
      pointer-events: none;
    }
    .dialog-subtitle {
      font-size: 13px;
      color: var(--secondary-text-color);
      margin: 0 0 20px;
      line-height: 1.5;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 16px;
    }
    .field label {
      font-size: 12px;
      font-weight: 600;
      color: var(--secondary-text-color);
      letter-spacing: 0.2px;
    }
    .required-star {
      color: var(--error-color, #db4437);
      margin-left: 2px;
    }
    .field input,
    .field textarea {
      width: 100%;
      padding: 9px 12px;
      border-radius: 7px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, var(--ha-card-background));
      color: var(--primary-text-color);
      font-size: 14px;
      font-family: inherit;
      box-sizing: border-box;
    }
    .field input:focus,
    .field textarea:focus {
      outline: none;
      border-color: var(--primary-color);
    }
    .field input.invalid,
    .field textarea.invalid {
      border-color: var(--error-color, #db4437);
    }
    .field textarea {
      min-height: 80px;
      resize: vertical;
      line-height: 1.4;
    }
    .field textarea.code-field {
      min-height: 180px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
      line-height: 1.5;
    }
    .field-hint {
      font-size: 11px;
      color: var(--secondary-text-color);
      opacity: 0.8;
    }
    .field-error {
      font-size: 11px;
      color: var(--error-color, #db4437);
    }
    .json-row {
      display: grid;
      grid-template-columns: 1fr 220px;
      gap: 14px;
      align-items: start;
    }
    .json-row uc-theme-swatch {
      width: 100%;
    }
    @media (max-width: 600px) {
      .json-row {
        grid-template-columns: 1fr;
      }
    }
    .risk-box {
      display: flex;
      gap: 8px;
      align-items: flex-start;
      padding: 10px 12px;
      border-radius: 8px;
      background: var(--secondary-background-color);
      font-size: 12px;
      line-height: 1.5;
      color: var(--primary-text-color);
    }
    .risk-box ha-icon {
      flex: 0 0 auto;
      --mdc-icon-size: 18px;
      color: var(--primary-color);
    }
    .risk-box ul {
      margin: 4px 0 0;
      padding-left: 18px;
    }
    .upload-zone {
      border: 2px dashed var(--divider-color, rgba(0, 0, 0, 0.18));
      border-radius: 8px;
      padding: 14px 16px;
      cursor: pointer;
      text-align: center;
      display: block;
    }
    .upload-zone:hover {
      border-color: var(--primary-color);
    }
    .upload-zone input[type='file'] {
      display: none;
    }
    .upload-zone-label {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      color: var(--secondary-text-color);
      font-size: 13px;
    }
    .upload-zone-label ha-icon {
      --mdc-icon-size: 28px;
      color: var(--primary-color);
      opacity: 0.7;
    }
    .upload-zone-label strong {
      color: var(--primary-color);
    }
    .preview-img {
      width: 100%;
      max-width: 280px;
      height: 160px;
      border-radius: 10px;
      object-fit: cover;
      border: 1px solid var(--divider-color);
      display: block;
      margin-bottom: 8px;
    }
    .file-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 8px;
      background: var(--secondary-background-color);
      font-size: 12px;
      margin-bottom: 8px;
    }
    .submit-error {
      font-size: 13px;
      color: var(--error-color, #db4437);
      padding: 10px 12px;
      background: rgba(219, 68, 55, 0.07);
      border-radius: 6px;
      margin-bottom: 8px;
    }
    .submit-success {
      text-align: center;
      padding: 24px 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }
    .submit-success ha-icon {
      --mdc-icon-size: 48px;
      color: var(--success-color, #4caf50);
    }
    .submit-success h3 {
      margin: 0;
      font-size: 18px;
    }
    .submit-success p {
      margin: 0;
      font-size: 13px;
      color: var(--secondary-text-color);
      line-height: 1.5;
    }
    .dialog-footer-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      align-items: center;
      gap: var(--ha-space-3);
      width: 100%;
      box-sizing: border-box;
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-width: 120px;
      padding: 10px 20px;
      border-radius: 10px;
      border: none;
      font: inherit;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn ha-icon {
      --mdc-icon-size: 18px;
    }
    .btn-primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .btn-primary:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .btn-secondary {
      background: transparent;
      color: var(--secondary-text-color);
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.15));
    }
    .btn-small {
      min-width: 0;
      padding: 6px 12px;
      font-size: 12px;
    }
    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
    .spin {
      animation: spin 0.8s linear infinite;
    }
  `,ei([(0,er.MZ)({attribute:!1})],ai.prototype,"theme",void 0),ei([(0,er.MZ)()],ai.prototype,"mode",void 0),ei([(0,er.MZ)({attribute:!1})],ai.prototype,"existing",void 0),ei([(0,er.MZ)()],ai.prototype,"language",void 0),ei([(0,er.wk)()],ai.prototype,"_title",void 0),ei([(0,er.wk)()],ai.prototype,"_description",void 0),ei([(0,er.wk)()],ai.prototype,"_tags",void 0),ei([(0,er.wk)()],ai.prototype,"_json",void 0),ei([(0,er.wk)()],ai.prototype,"_previewFile",void 0),ei([(0,er.wk)()],ai.prototype,"_keptPreview",void 0),ei([(0,er.wk)()],ai.prototype,"_submitting",void 0),ei([(0,er.wk)()],ai.prototype,"_submitted",void 0),ei([(0,er.wk)()],ai.prototype,"_submitStep",void 0),ei([(0,er.wk)()],ai.prototype,"_error",void 0),ei([(0,er.wk)()],ai.prototype,"_showValidation",void 0),customElements.get("uc-hub-submit-theme-dialog")||customElements.define("uc-hub-submit-theme-dialog",ai),a(7894);var ri=function(e,t,a,r){var i,o=arguments.length,n=o<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(e,t,a,r);else for(var s=e.length-1;s>=0;s--)(i=e[s])&&(n=(o<3?i(n):o>3?i(t,a,n):i(t,a))||n);return o>3&&n&&Object.defineProperty(t,a,n),n};const ii="https://ultracard.io/theme-builder/";function oi(e,t){return e.replace(/\{(\w+)\}/g,(e,a)=>{var r;return String(null!==(r=t[a])&&void 0!==r?r:"")})}function ni(e,...t){if(!e)return!0;const a=e.toLowerCase();return t.some(e=>Array.isArray(e)?e.some(e=>e.toLowerCase().includes(a)):(null!=e?e:"").toLowerCase().includes(a))}let si=class extends r.WF{constructor(){super(...arguments),this.initialView="browse",this._tick=0,this._view="browse",this._search="",this._toastMsg="",this._editor=null,this._importOpen=!1,this._importText="",this._haImportOpen=!1,this._haImportName="",this._haImportMode="auto",this._dashboards=[],this._applyDashboard="",this._applyTheme="",this._applying=!1,this._catalog=[],this._catalogLoading=!1,this._catalogError="",this._catalogSort="downloads",this._installing=new Set,this._myRatings=new Map,this._rating=null,this._cloudUser=null,this._showLogin=!1,this._share=null,this._editSubmission=null,this._mine=[],this._mineLoading=!1,this._mineError="",this._mineLoaded=!1,this._unsub=null,this._authListener=null}connectedCallback(){super.connectedCallback(),this._unsub=Ba.subscribe(()=>{this._tick++}),this._cloudUser=Xa.xd.getCurrentUser(),this._authListener=e=>{this._cloudUser=e,e?(this._showLogin=!1,this._loadMyRatings(),"mine"===this._view&&this._loadMine()):(this._mine=[],this._mineError="",this._mineLoaded=!1,this._myRatings=new Map)},Xa.xd.addListener(this._authListener),this._loadDashboards(),this._loadCatalog(),this._loadMyRatings()}disconnectedCallback(){var e;super.disconnectedCallback(),null===(e=this._unsub)||void 0===e||e.call(this),this._unsub=null,this._authListener&&(Xa.xd.removeListener(this._authListener),this._authListener=null),this._toastTimer&&clearTimeout(this._toastTimer)}updated(e){e.has("hass")&&this.hass&&(Ba.setHass(this.hass),this._dashboards.length||this._loadDashboards()),e.has("initialView")&&"mine"===this.initialView&&(this._setView("mine"),this.dispatchEvent(new CustomEvent("themes-view-applied",{bubbles:!0,composed:!0})))}get _lang(){var e,t;return(null===(t=null===(e=this.hass)||void 0===e?void 0:e.locale)||void 0===t?void 0:t.language)||"en"}_renderGlassSettings(){var e,t;const a=Ba.getTheme(Ba.getGlobalDefaultId());return(null===(e=null==a?void 0:a.tokens)||void 0===e?void 0:e.light)?r.qy`<div class="hub-section">
        <div class="section-header">
          <div class="header-icon"><ha-icon icon="mdi:water-opacity"></ha-icon></div>
          <div class="header-content">
            <h3>${this._t("light_title","Liquid Glass settings")}</h3>
            <p>
              ${this._t("light_desc","Shared by every Liquid Glass card. Drag a control to see the glass change in the preview.")}
            </p>
          </div>
        </div>
        <uc-light-settings .hass=${this.hass}></uc-light-settings>
      </div>`:(null===(t=null==a?void 0:a.tokens)||void 0===t?void 0:t.light_only)?this._renderMetalLight():r.s6}_renderMetalLight(){return r.qy`<div class="hub-section">
      <div class="section-header">
        <div class="header-icon"><ha-icon icon="mdi:white-balance-sunny"></ha-icon></div>
        <div class="header-content">
          <h3>${this._t("metal_light_title","Metallic light")}</h3>
          <p>
            ${this._t("metal_light_desc","Where the light on the spun metal comes from: a fixed angle you set, or the real sun. Shared by every Metallic card.")}
          </p>
        </div>
      </div>
      <uc-light-settings .hass=${this.hass} metal></uc-light-settings>
    </div>`}_t(e,t){return(0,i.kg)(`hub.themes.${e}`,this._lang,t)}_toast(e){this._toastMsg=e,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>this._toastMsg="",2500)}_setView(e){this._view=e,this._importOpen=!1,this._haImportOpen=!1,"mine"===e&&this._cloudUser&&!this._mineLoaded&&this._loadMine()}async _loadDashboards(){if(this.hass)try{if(this._dashboards=await rr.listDashboards(this.hass),!this._applyDashboard){const e=rr.currentDashboard();this._applyDashboard=null!=e?e:"__default__"}}catch(e){}}_selectedDashboard(){return"__default__"===this._applyDashboard?this._dashboards.find(e=>null===e.urlPath):this._dashboards.find(e=>e.urlPath===this._applyDashboard)}async _apply(){const e=this._selectedDashboard();if(e&&this.hass&&await ir.W.confirm(this._t("apply_confirm_title","Apply theme to dashboard?"),oi(this._t("apply_confirm",'This rewrites uc_theme on every Ultra Card in "{dashboard}". Continue?'),{dashboard:e.title}),{confirmText:this._t("apply_button","Apply to all Ultra Cards")})){this._applying=!0;try{const t=await rr.applyTheme(this.hass,e,this._applyTheme||void 0);this._toast(t.cardsUpdated?oi(this._t("apply_done","Updated {count} of {seen} Ultra Cards"),{count:t.cardsUpdated,seen:t.cardsSeen}):this._t("apply_none","No Ultra Cards needed changing"))}catch(e){const t=e instanceof Error?e.message:String(e);this._toast(`${this._t("apply_failed","Could not update dashboard")}: ${t}`)}finally{this._applying=!1}}}async _undo(){if(this.hass)try{await rr.undo(this.hass),this._toast(this._t("undo_done","Restored previous dashboard configuration"))}catch(e){const t=e instanceof Error?e.message:String(e);this._toast(`${this._t("apply_failed","Could not update dashboard")}: ${t}`)}}async _loadCatalog(e=!1){e&&dr.clearCache(),this._catalogLoading=!0,this._catalogError="";try{const e=await dr.fetchThemes({orderby:"downloads",per_page:100});this._catalog=e.themes}catch(e){this._catalog=[],this._catalogError=e instanceof Error?e.message:String(e)}finally{this._catalogLoading=!1}}async _loadMyRatings(){if(Xa.xd.isAuthenticated())try{this._myRatings=await fr.myRatings()}catch(e){}}_sorted(e){const t=[...e];switch(this._catalogSort){case"rating":t.sort((e,t)=>t.rating-e.rating||t.ratingCount-e.ratingCount||t.downloads-e.downloads);break;case"date":t.sort((e,t)=>t.created>e.created?1:t.created<e.created?-1:0);break;case"title":t.sort((e,t)=>e.name.localeCompare(t.name));break;default:t.sort((e,t)=>t.downloads-e.downloads)}return t}_catalogBySource(e){const t=this._search.trim();return this._sorted(this._catalog.filter(a=>a.source===e&&ni(t,a.name,a.description,a.author,a.tags)))}async _install(e){if(this._installing.has(e.id))return;const t=wr(e.definition);if(t.hasAny||e.warnings.length){const a=[..._r(t),...e.warnings.map(e=>`Dropped: ${e}`)];if(!await ir.W.confirm(oi(this._t("install_confirm_title",'Install "{name}"?'),{name:e.name}),`${this._t("install_confirm","Before this theme lands on your cards, know that it:")}\n\n${a.join("\n")}`,{confirmText:this._t("install","Install")}))return}this._installing=new Set(this._installing).add(e.id);try{const t=await dr.install(e);t&&(this._catalog=this._catalog.map(t=>t.id===e.id?Object.assign(Object.assign({},t),{downloads:t.downloads+1}):t)),this._toast(t?oi(this._t("installed_done",'Installed "{name}"'),{name:t.name}):this._t("import_invalid","That does not look like a valid Ultra Card theme"))}finally{const t=new Set(this._installing);t.delete(e.id),this._installing=t}}_openRate(e){Xa.xd.isAuthenticated()?this._cloudUser&&e.authorId&&e.authorId===this._cloudUser.id?this._toast(this._t("rate_own","You cannot rate your own theme")):this._rating=e:this._showLogin=!0}async _submitRating(e,t){const a=await fr.rate(e.id,t);return this._myRatings=new Map(this._myRatings).set(e.id,a.myRating),this._catalog=this._catalog.map(t=>t.id===e.id?Object.assign(Object.assign({},t),{rating:a.rating,ratingCount:a.ratingCount,myRating:a.myRating}):t),{rating:a.rating,count:a.ratingCount}}_openShare(e){Xa.xd.isAuthenticated()?this._share=e:this._showLogin=!0}async _loadMine(){if(Xa.xd.isAuthenticated()){this._mineLoading=!0,this._mineError="";try{this._mine=await fr.listMine(),this._mineLoaded=!0}catch(e){const t=null==e?void 0:e.status;this._mineError=403===t?this._t("mine_admin_only","Theme authoring is available to Home Assistant administrators only. Sign in as an admin via Ultra Card Connect."):e instanceof Error?e.message:String(e)}finally{this._mineLoading=!1}}}async _withdraw(e){if(await ir.W.confirm(this._t("withdraw_confirm_title","Withdraw submission?"),oi(this._t("withdraw_confirm",'"{name}" is taken out of the review queue. You can edit and resubmit later.'),{name:e.name}),{confirmText:this._t("withdraw","Withdraw")}))try{await fr.withdraw(e.id),this._toast(oi(this._t("withdrawn",'Withdrew "{name}"'),{name:e.name})),await this._loadMine()}catch(e){this._toast(e instanceof Error?e.message:String(e))}}async _deleteSubmission(e){if(await ir.W.confirm(this._t("delete_submission_title","Delete from ultracard.io?"),oi(this._t("delete_submission_confirm",'"{name}" is removed from the catalog for everyone. This cannot be undone.'),{name:e.name}),{destructive:!0,confirmText:this._t("delete","Delete")}))try{await fr.remove(e.id),this._toast(oi(this._t("deleted",'Deleted "{name}"'),{name:e.name})),await this._loadMine(),this._loadCatalog(!0)}catch(e){this._toast(e instanceof Error?e.message:String(e))}}_builtinThemes(){const e=this._search.trim();return Ba.getAllThemes().filter(e=>{var t;return"builtin"===(null!==(t=e.source)&&void 0!==t?t:"builtin")}).filter(t=>ni(e,t.name,t.description,t.author))}_libraryThemes(){return Ba.getAllThemes().filter(e=>{var t;return"builtin"!==(null!==(t=e.source)&&void 0!==t?t:"builtin")})}_setGlobal(e){var t,a;Ba.setGlobalDefault(e===y?null:e);const r=null!==(a=null===(t=Ba.getTheme(e))||void 0===t?void 0:t.name)&&void 0!==a?a:e;this._toast(oi(this._t("global_set","Global default: {name}"),{name:r}))}async _delete(e){await ir.W.confirm(this._t("delete_confirm_title","Delete theme?"),oi(this._t("delete_confirm",'"{name}" will be removed from this browser. Cards using it fall back to the global default.'),{name:e.name}),{destructive:!0,confirmText:this._t("delete","Delete")})&&(Ba.removeFromLibrary(e.id),this._toast(oi(this._t("deleted",'Deleted "{name}"'),{name:e.name})))}async _export(e){const t=Ba.exportTheme(e.id);t&&(await(0,kr.e)(t),this._toast(this._t("export_copied","Theme JSON copied to clipboard")))}_onEditorSave(e){const t=this._editor,a=Ba.saveToLibrary(e.detail.theme,{source:"local"});a?(!(null==t?void 0:t.theme)||t.asCopy||Ba.isBuiltin(t.theme.id)||t.theme.id===a.id||Ba.removeFromLibrary(t.theme.id),this._editor=null,"mine"!==this._view&&this._setView("mine"),this._toast(oi(this._t("saved",'Saved "{name}"'),{name:a.name}))):this._toast(this._t("import_invalid","That does not look like a valid Ultra Card theme"))}_import(){let e;try{e=JSON.parse(this._importText)}catch(e){return void this._toast(this._t("import_invalid","That does not look like a valid Ultra Card theme"))}const t=Ba.saveToLibrary(e,{source:"local"});t?(this._importOpen=!1,this._importText="",this._toast(oi(this._t("import_done",'Imported "{name}"'),{name:t.name}))):this._toast(this._t("import_invalid","That does not look like a valid Ultra Card theme"))}_importFromHa(){var e,t,a,r,i;const o=null===(a=null===(t=null===(e=this.hass)||void 0===e?void 0:e.themes)||void 0===t?void 0:t.themes)||void 0===a?void 0:a[this._haImportName];if(!o)return;const{theme:n,mapped:s}=function(e,t,a={}){var r,i,o;const n=function(e,t,a){var r,i;const o={};for(const[t,a]of Object.entries(e))"modes"!==t&&("string"!=typeof a&&"number"!=typeof a||(o[t]=String(a)));const n=e.modes;if(n){const e=null!==(i=null!==(r=n["auto"===t?a?"dark":"light":t])&&void 0!==r?r:n.light)&&void 0!==i?i:n.dark;if(e)for(const[t,a]of Object.entries(e))o[t]=String(a)}return o}(t,null!==(r=a.mode)&&void 0!==r?r:"auto",!!a.darkMode),s=[],l={};for(const[e,t]of Object.entries(Mr)){const a=Or(n,t);a&&(l[e]=a,s.push(`palette.${e}`))}const d=Lr(Or(n,["ha-card-border-radius"])),c=Lr(Or(n,["ha-card-border-width"])),p=Or(n,["ha-card-border-color"]),h=Or(n,["ha-card-box-shadow"]),u=function(e){if(!e)return;const t=/blur\(\s*(\d+(?:\.\d+)?)\s*px\s*\)/i.exec(e);return t?Math.round(parseFloat(t[1])):void 0}(Or(n,["ha-card-backdrop-filter"])),g=Or(n,Sr),b={surface:void 0!==u?"glass":"flat",radius:null!=d?d:12};void 0!==d&&s.push("radius"),void 0!==u&&(b.blur=u,s.push("blur")),void 0!==c&&(b.border_width=c,s.push("border_width")),p&&(b.border_color=p,s.push("border_color")),h&&"none"!==h&&(b.shadow=h,s.push("shadow")),g&&(b.font_family=g,s.push("font_family")),Object.keys(l).length&&(b.palette=l);const m={id:null!==(i=a.id)&&void 0!==i?i:`local-ha-${f=e,f.toLowerCase().trim().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"").slice(0,50)||"theme"}`,name:null!==(o=a.name)&&void 0!==o?o:e,version:1,source:"local",description:`Imported from the Home Assistant theme "${e}"${t.modes?` (${"auto"!==a.mode&&a.mode?a.mode:a.darkMode?"dark":"light"} mode)`:""}.`,icon:"mdi:home-assistant",tokens:b};var f;const v={};return void 0!==d&&(v.card_border_radius=d),void 0!==c&&(v.card_border_width=c),p&&(v.card_border_color=p),l.card_bg&&(v.card_background=l.card_bg),"none"===h&&(v.card_shadow_enabled=!1),Object.keys(v).length&&(m.card=v),{theme:m,mapped:s}}(this._haImportName,o,{mode:this._haImportMode,darkMode:!!(null===(i=null===(r=this.hass)||void 0===r?void 0:r.themes)||void 0===i?void 0:i.darkMode)});this._haImportOpen=!1,this._editor={theme:n,asCopy:!1},this._toast(s.length?oi(this._t("ha_import_mapped",'Mapped {count} values from "{name}"'),{count:s.length,name:this._haImportName}):oi(this._t("ha_import_nothing",'"{name}" sets no card variables; starting from defaults'),{name:this._haImportName}))}render(){var e,t;return r.qy`
      <div class="themes-view-switch" role="tablist" aria-label=${this._t("view_switch","Themes view")} data-tick=${this._tick}>
        <button
          class="themes-view-option ${"browse"===this._view?"active":""}"
          role="tab"
          aria-selected=${"browse"===this._view?"true":"false"}
          @click=${()=>this._setView("browse")}
        >
          <ha-icon icon="mdi:palette-swatch"></ha-icon>
          ${this._t("view_browse","Themes")}
        </button>
        <button
          class="themes-view-option ${"mine"===this._view?"active":""}"
          role="tab"
          aria-selected=${"mine"===this._view?"true":"false"}
          @click=${()=>this._setView("mine")}
        >
          <ha-icon icon="mdi:account-edit-outline"></ha-icon>
          ${this._t("view_mine","My Themes")}
        </button>
      </div>

      ${"mine"===this._view?this._renderMine():this._renderBrowse()}

      ${this._editor?r.qy`<uc-theme-editor-dialog
            .hass=${this.hass}
            .theme=${this._editor.theme}
            .asCopy=${this._editor.asCopy}
            @theme-save=${this._onEditorSave}
            @theme-cancel=${()=>this._editor=null}
          ></uc-theme-editor-dialog>`:r.s6}
      ${this._showLogin?r.qy`<uc-hub-login-dialog @close=${()=>this._showLogin=!1}></uc-hub-login-dialog>`:r.s6}
      ${this._share?r.qy`<uc-hub-submit-theme-dialog
            mode="create"
            .theme=${this._share}
            .language=${this._lang}
            @theme-submitted=${()=>{this._setView("mine"),this._loadMine()}}
            @close=${()=>this._share=null}
          ></uc-hub-submit-theme-dialog>`:r.s6}
      ${this._editSubmission?r.qy`<uc-hub-submit-theme-dialog
            mode="edit"
            .existing=${this._editSubmission}
            .language=${this._lang}
            @theme-updated=${()=>{this._loadMine()}}
            @close=${()=>this._editSubmission=null}
          ></uc-hub-submit-theme-dialog>`:r.s6}
      ${this._rating?r.qy`<uc-hub-rate-dialog
            .presetId=${String(this._rating.id)}
            .presetName=${this._rating.name}
            .heading=${oi(this._t("rate_title",'Rate "{name}"'),{name:this._rating.name})}
            .existingRating=${null!==(t=null!==(e=this._myRatings.get(this._rating.id))&&void 0!==e?e:this._rating.myRating)&&void 0!==t?t:0}
            .submitRating=${e=>this._submitRating(this._rating,e)}
            @rating-submitted=${()=>{this._rating=null,this._toast(this._t("rate_thanks","Thanks for rating!"))}}
            @close=${()=>this._rating=null}
          ></uc-hub-rate-dialog>`:r.s6}

      <div class="toast ${this._toastMsg?"show":""}">${this._toastMsg}</div>
    `}_renderBrowse(){var e;const t=null!==(e=Ba.getGlobalDefaultId())&&void 0!==e?e:y,a=this._builtinThemes(),i=this._catalogBySource("official"),o=this._catalogBySource("community"),n=this._search.trim();return r.qy`
      <div class="hub-tab-blurb">
        <ha-icon icon="mdi:information-outline"></ha-icon>
        <p>
          <strong>${this._t("view_browse","Themes")}</strong>
          ${this._t("browse_blurb","set the look of every Ultra Card at once: surface, corners, shadows, colours and each module’s default style. Pick a global default, install more from the catalog, and override per card or per module whenever you like.")}
        </p>
      </div>

      <div class="hub-section">
        <div class="section-header">
          <div class="header-icon"><ha-icon icon="mdi:earth"></ha-icon></div>
          <div class="header-content">
            <h3>${this._t("global_title","Global default")}</h3>
            <p>${this._t("global_desc","Used by every Ultra Card that has no theme of its own.")}</p>
          </div>
        </div>
        <uc-theme-picker
          .hass=${this.hass}
          .value=${t}
          hide-follow-global
          hide-none
          compact
          @theme-picked=${e=>this._setGlobal(e.detail.value)}
        ></uc-theme-picker>
        <label class="paint-page">
          <ha-switch
            .checked=${Ba.getPaintPage()}
            @change=${e=>Ba.setPaintPage(e.target.checked)}
          ></ha-switch>
          <span>
            <strong>${this._t("paint_page","Let themes paint the dashboard background")}</strong>
            <small
              >${this._t("paint_page_desc","Themes such as Neumorphic and Wood set the view behind their cards so shadows and materials read correctly. A background set on the view in the dashboard config still wins.")}</small
            >
          </span>
        </label>
      </div>

      ${this._renderGlassSettings()}

      <div class="themes-toolbar">
        <div class="search-box">
          <ha-icon icon="mdi:magnify"></ha-icon>
          <input
            type="search"
            placeholder=${this._t("search","Search themes…")}
            .value=${this._search}
            @input=${e=>this._search=e.target.value}
          />
        </div>
        <select
          class="catalog-sort"
          .value=${this._catalogSort}
          @change=${e=>this._catalogSort=e.target.value}
        >
          <option value="downloads" ?selected=${"downloads"===this._catalogSort}>${this._t("sort_downloads","Most installed")}</option>
          <option value="rating" ?selected=${"rating"===this._catalogSort}>${this._t("sort_rating","Top rated")}</option>
          <option value="date" ?selected=${"date"===this._catalogSort}>${this._t("sort_date","Newest")}</option>
          <option value="title" ?selected=${"title"===this._catalogSort}>${this._t("sort_title","Name")}</option>
        </select>
        <button class="btn ghost" ?disabled=${this._catalogLoading} @click=${()=>{this._loadCatalog(!0)}}>
          <ha-icon icon=${this._catalogLoading?"mdi:loading":"mdi:refresh"} class=${this._catalogLoading?"spin":""}></ha-icon>
          ${this._t("catalog_refresh","Refresh")}
        </button>
      </div>

      ${this._catalogError?r.qy`<div class="catalog-error">
            <ha-icon icon="mdi:cloud-off-outline"></ha-icon>
            <span>${this._t("catalog_error","Could not reach ultracard.io")}: ${this._catalogError}</span>
          </div>`:r.s6}

      <div class="hub-section">
        <div class="section-header">
          <div class="header-icon"><ha-icon icon="mdi:check-decagram"></ha-icon></div>
          <div class="header-content">
            <h3>${this._t("default_title","Default themes")}</h3>
            <p>${this._t("default_desc","Built into Ultra Card and maintained by the Ultra Card team. Official catalog themes install into your library with one tap.")}</p>
          </div>
          <span class="section-count">${a.length+i.length}</span>
        </div>
        ${a.length||i.length?r.qy`<div class="theme-grid">
              ${a.map(e=>this._renderThemeCard(e,e.id===t))}
              ${i.map(e=>this._renderCatalogCard(e,t))}
            </div>`:r.qy`<div class="section-empty">${oi(this._t("search_empty",'Nothing matches "{query}"'),{query:n})}</div>`}
      </div>

      <div class="hub-section">
        <div class="section-header">
          <div class="header-icon"><ha-icon icon="mdi:account-group"></ha-icon></div>
          <div class="header-content">
            <h3>${this._t("community_title","Community themes")}</h3>
            <p>${this._t("community_desc","Made by Ultra Card members with the theme builder on ultracard.io. Rate the ones you install to help others find the good stuff.")}</p>
          </div>
          <span class="section-count">${o.length}</span>
        </div>
        ${this._catalogLoading&&!this._catalog.length?r.qy`<div class="catalog-loading"><ha-icon icon="mdi:loading" class="spin"></ha-icon>${this._t("catalog_loading","Loading catalog…")}</div>`:o.length?r.qy`<div class="theme-grid">${o.map(e=>this._renderCatalogCard(e,t))}</div>`:n?r.qy`<div class="section-empty">${oi(this._t("search_empty",'Nothing matches "{query}"'),{query:n})}</div>`:this._catalogError?r.s6:r.qy`
                    <div class="empty-state">
                      <div class="empty-state-icon"><ha-icon icon="mdi:palette-swatch-outline"></ha-icon></div>
                      <h3>${this._t("catalog_empty_title","No community themes yet")}</h3>
                      <p>${this._t("catalog_empty","Be the first: build a theme and share it with the catalog.")}</p>
                      <a class="btn primary" href=${ii} target="_blank" rel="noopener noreferrer">
                        <ha-icon icon="mdi:palette-advanced"></ha-icon>${this._t("open_builder","Open theme builder")}
                      </a>
                    </div>
                  `}
        <div class="builder-cta">
          <ha-icon icon="mdi:palette-advanced"></ha-icon>
          <span>${this._t("builder_hint","Want to make your own? The theme builder on ultracard.io has live previews for every control, and finished themes sync straight back here.")}</span>
          <a class="btn ghost" href=${ii} target="_blank" rel="noopener noreferrer">
            ${this._t("open_builder","Open theme builder")}<ha-icon icon="mdi:open-in-new"></ha-icon>
          </a>
        </div>
      </div>

      ${this._renderApply()}
    `}_renderStars(e,t=14){const a=Math.round(e);return r.qy`<span class="star-rating" style="--star-size:${t}px">
      ${[1,2,3,4,5].map(e=>r.qy`<ha-icon icon=${e<=a?"mdi:star":"mdi:star-outline"} class=${e<=a?"":"empty"}></ha-icon>`)}
    </span>`}_renderCatalogRating(e){var t;const a=null!==(t=this._myRatings.get(e.id))&&void 0!==t?t:e.myRating,i=!!this._cloudUser&&!!e.authorId&&e.authorId===this._cloudUser.id,o=i?this._t("rate_own","You cannot rate your own theme"):a?oi(this._t("rate_yours","You rated this {stars}/5. Tap to change."),{stars:a}):this._cloudUser?this._t("rate_tap","Tap to rate"):this._t("rate_sign_in","Sign in to rate");return r.qy`
      <button
        type="button"
        class="rating-btn ${i?"static":""} ${a?"mine":""}"
        title=${o}
        ?disabled=${i}
        @click=${t=>{t.stopPropagation(),this._openRate(e)}}
      >
        ${this._renderStars(e.rating)}
        <span class="rating-count">
          ${e.ratingCount?`${e.rating.toFixed(1)} (${e.ratingCount})`:this._t("rate_none","No ratings yet")}${a?` · ${oi(this._t("rate_you","you: {stars}"),{stars:a})}`:""}
        </span>
      </button>
    `}_renderCatalogCard(e,t){var a;const i=dr.installState(e),o=this._installing.has(e.id),n=wr(e.definition),s="not_installed"!==i,l=s&&e.catalogId===t;return r.qy`
      <div class="theme-card catalog-card ${l?"is-global":""}">
        ${e.preview?r.qy`<img class="catalog-preview" src=${e.preview} alt="" loading="lazy" />`:r.qy`<uc-theme-swatch .theme=${e.definition}></uc-theme-swatch>`}
        <div class="theme-meta">
          <div class="theme-title">
            <ha-icon icon=${null!==(a=e.definition.icon)&&void 0!==a?a:"mdi:palette"}></ha-icon>
            <span class="name" title=${e.name}>${e.name}</span>
            <span class="badge ${e.source}">${e.source}</span>
          </div>
          ${e.description?r.qy`<p class="desc">${e.description}</p>`:r.s6}
          <div class="theme-sub">
            <span class="author" title=${e.author}>${e.author}</span>
            <span title=${this._t("downloads","Installs")}><ha-icon icon="mdi:download"></ha-icon>${e.downloads}</span>
            <span>v${e.version}</span>
            ${n.css?r.qy`<span class="risk-pill" title=${_r(n).join("\n")}>
                  <ha-icon icon="mdi:code-braces"></ha-icon>CSS
                </span>`:r.s6}
            ${l?r.qy`<span class="global-pill">${this._t("is_global","Global default")}</span>`:r.s6}
          </div>
          ${this._renderCatalogRating(e)}
          ${e.tags.length?r.qy`<div class="tag-row">${e.tags.slice(0,4).map(e=>r.qy`<span class="tag">${e}</span>`)}</div>`:r.s6}
        </div>
        <div class="theme-actions">
          ${"installed"===i?r.qy`<button class="btn ghost installed" disabled>
                <ha-icon icon="mdi:check"></ha-icon>${this._t("installed","Installed")}
              </button>`:r.qy`<button class="btn primary" ?disabled=${o} @click=${()=>this._install(e)}>
                <ha-icon icon=${o?"mdi:loading":"update_available"===i?"mdi:update":"mdi:download"} class=${o?"spin":""}></ha-icon>
                ${"update_available"===i?this._t("update","Update"):this._t("install","Install")}
              </button>`}
          ${s&&!l?r.qy`<button class="action-btn" title=${this._t("set_global","Set as global default")} @click=${()=>this._setGlobal(e.catalogId)}>
                <ha-icon icon="mdi:earth"></ha-icon>
              </button>`:r.s6}
          <a
            class="action-btn"
            title=${this._t("view_on_site","View on ultracard.io")}
            href=${`https://ultracard.io/themes/#theme-${e.id}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ha-icon icon="mdi:open-in-new"></ha-icon>
          </a>
        </div>
      </div>
    `}_renderThemeCard(e,t){var a,i;const o=Ba.isBuiltin(e.id),n=null!==(a=e.source)&&void 0!==a?a:"builtin";return r.qy`
      <div class="theme-card ${t?"is-global":""}">
        <uc-theme-swatch .theme=${e.id===y?null:e}></uc-theme-swatch>
        <div class="theme-meta">
          <div class="theme-title">
            <ha-icon icon=${null!==(i=e.icon)&&void 0!==i?i:"mdi:palette"}></ha-icon>
            <span class="name">${e.name}</span>
            <span class="badge ${n}">${this._sourceLabel(n)}</span>
          </div>
          ${e.description?r.qy`<p class="desc">${e.description}</p>`:r.s6}
          <div class="theme-sub">
            ${e.author?r.qy`<span class="author">${e.author}</span>`:r.s6}
            <span>v${e.version}</span>
            ${t?r.qy`<span class="global-pill">${this._t("is_global","Global default")}</span>`:r.s6}
          </div>
        </div>
        <div class="theme-actions">
          ${t?r.s6:r.qy`<button class="action-btn" title=${this._t("set_global","Set as global default")} @click=${()=>this._setGlobal(e.id)}>
                <ha-icon icon="mdi:earth"></ha-icon>
              </button>`}
          ${o?r.s6:r.qy`<button class="action-btn" title=${this._t("edit","Edit")} @click=${()=>this._editor={theme:e,asCopy:!1}}>
                <ha-icon icon="mdi:pencil"></ha-icon>
              </button>`}
          <button class="action-btn" title=${this._t("duplicate","Duplicate")} @click=${()=>this._editor={theme:e,asCopy:!0}}>
            <ha-icon icon="mdi:content-copy"></ha-icon>
          </button>
          <button class="action-btn" title=${this._t("export","Export")} @click=${()=>this._export(e)}>
            <ha-icon icon="mdi:export-variant"></ha-icon>
          </button>
          ${"local"===n?r.qy`<button class="action-btn" title=${this._t("share","Share to catalog")} @click=${()=>this._openShare(e)}>
                <ha-icon icon="mdi:cloud-upload-outline"></ha-icon>
              </button>`:r.s6}
          ${o?r.s6:r.qy`<button class="action-btn delete" title=${this._t("delete","Delete")} @click=${()=>this._delete(e)}>
                <ha-icon icon="mdi:delete-outline"></ha-icon>
              </button>`}
        </div>
      </div>
    `}_sourceLabel(e){switch(e){case"builtin":return this._t("filter_builtin","Built-in");case"local":return this._t("filter_local","Mine");case"official":return this._t("filter_official","Official");default:return this._t("filter_community","Community")}}_renderApply(){const e=Ba.getAllThemes(),t=rr.canUndo(),a=this._selectedDashboard(),i="yaml"===(null==a?void 0:a.mode);return r.qy`
      <div class="hub-section">
        <div class="section-header">
          <div class="header-icon"><ha-icon icon="mdi:view-dashboard-edit"></ha-icon></div>
          <div class="header-content">
            <h3>${this._t("apply_title","Apply to a dashboard")}</h3>
            <p>${this._t("apply_desc","Write a theme onto every Ultra Card of a dashboard.")}</p>
          </div>
        </div>
        <div class="apply-row">
          <label class="field">
            <span>${this._t("apply_dashboard","Dashboard")}</span>
            <select
              .value=${this._applyDashboard}
              @change=${e=>this._applyDashboard=e.target.value}
            >
              ${this._dashboards.map(e=>{var t,a;return r.qy`<option value=${null!==(t=e.urlPath)&&void 0!==t?t:"__default__"} ?selected=${(null!==(a=e.urlPath)&&void 0!==a?a:"__default__")===this._applyDashboard}>
                  ${e.title}${"yaml"===e.mode?` · ${this._t("yaml_mode","YAML mode (read-only)")}`:""}
                </option>`})}
            </select>
          </label>
          <label class="field">
            <span>${this._t("apply_theme","Theme")}</span>
            <select
              .value=${this._applyTheme}
              @change=${e=>this._applyTheme=e.target.value}
            >
              <option value="" ?selected=${""===this._applyTheme}>
                ${this._t("apply_follow_global","Follow global default (clear per-card theme)")}
              </option>
              ${e.map(e=>r.qy`<option value=${e.id} ?selected=${e.id===this._applyTheme}>${e.name}</option>`)}
            </select>
          </label>
          <div class="apply-actions">
            <button class="btn primary" ?disabled=${this._applying||!a||i} @click=${this._apply}>
              <ha-icon icon=${this._applying?"mdi:loading":"mdi:check-all"}></ha-icon>
              ${this._t("apply_button","Apply to all Ultra Cards")}
            </button>
            ${t?r.qy`<button class="btn ghost" @click=${this._undo}>
                  <ha-icon icon="mdi:undo"></ha-icon>${this._t("undo","Undo last apply")} (${t.title})
                </button>`:r.s6}
          </div>
        </div>
      </div>
    `}_renderMine(){var e;const t=null!==(e=Ba.getGlobalDefaultId())&&void 0!==e?e:y,a=this._libraryThemes(),i=function(e){var t,a;const r=null!==(a=null===(t=null==e?void 0:e.themes)||void 0===t?void 0:t.themes)&&void 0!==a?a:{};return Object.keys(r).sort((e,t)=>e.localeCompare(t)).map(e=>{var t;return{name:e,hasModes:!!(null===(t=r[e])||void 0===t?void 0:t.modes)}})}(this.hass),o=i.find(e=>e.name===this._haImportName);return r.qy`
      <div class="hub-tab-blurb">
        <ha-icon icon="mdi:information-outline"></ha-icon>
        <p>
          <strong>${this._t("view_mine","My Themes")}</strong>
          ${this._t("mine_blurb","holds the themes you created, imported or installed in this browser, plus anything you shared with the catalog and where it is in review.")}
        </p>
      </div>

      <div class="hub-section">
        <div class="section-header">
          <div class="header-icon"><ha-icon icon="mdi:bookshelf"></ha-icon></div>
          <div class="header-content">
            <h3>${this._t("library_title","Your library")}</h3>
            <p>${this._t("library_desc","Themes you created, imported or installed. Edit and duplicate them here, or share one with the catalog.")}</p>
          </div>
          <div class="header-actions">
            ${i.length?r.qy`<button
                  class="btn ghost"
                  @click=${()=>{var e,t;this._haImportOpen=!this._haImportOpen,this._importOpen=!1,this._haImportName||(this._haImportName=(null===(t=null===(e=this.hass)||void 0===e?void 0:e.themes)||void 0===t?void 0:t.theme)||i[0].name)}}
                >
                  <ha-icon icon="mdi:home-assistant"></ha-icon>${this._t("ha_import","From HA theme")}
                </button>`:r.s6}
            <button
              class="btn ghost"
              @click=${()=>{this._importOpen=!this._importOpen,this._haImportOpen=!1}}
            >
              <ha-icon icon="mdi:import"></ha-icon>${this._t("import","Import JSON")}
            </button>
            <a class="btn ghost" href=${ii} target="_blank" rel="noopener noreferrer" title=${this._t("builder_title","Full theme builder with live previews on ultracard.io")}>
              <ha-icon icon="mdi:palette-advanced"></ha-icon>${this._t("open_builder_short","Theme builder")}
            </a>
            <button class="btn primary" @click=${()=>this._editor={theme:null,asCopy:!1}}>
              <ha-icon icon="mdi:plus"></ha-icon>${this._t("new_theme","New theme")}
            </button>
          </div>
        </div>

        ${this._haImportOpen?r.qy`
              <div class="import-box">
                <h4>${this._t("ha_import_title","Import from a Home Assistant theme")}</h4>
                <p>${this._t("ha_import_desc","Reads the card colours, radius, shadow and font from an installed HA theme and opens the result in the editor. Add a surface and module presets, then save.")}</p>
                <div class="apply-row">
                  <label class="field">
                    <span>${this._t("ha_import_theme","HA theme")}</span>
                    <select
                      .value=${this._haImportName}
                      @change=${e=>this._haImportName=e.target.value}
                    >
                      ${i.map(e=>r.qy`<option value=${e.name} ?selected=${e.name===this._haImportName}>${e.name}</option>`)}
                    </select>
                  </label>
                  ${(null==o?void 0:o.hasModes)?r.qy`<label class="field">
                        <span>${this._t("ha_import_mode","Mode")}</span>
                        <select
                          .value=${this._haImportMode}
                          @change=${e=>this._haImportMode=e.target.value}
                        >
                          <option value="auto" ?selected=${"auto"===this._haImportMode}>${this._t("ha_import_mode_auto","Current (follow HA dark mode)")}</option>
                          <option value="light" ?selected=${"light"===this._haImportMode}>${this._t("ha_import_mode_light","Light")}</option>
                          <option value="dark" ?selected=${"dark"===this._haImportMode}>${this._t("ha_import_mode_dark","Dark")}</option>
                        </select>
                      </label>`:r.s6}
                </div>
                <div class="row-end">
                  <button class="btn ghost" @click=${()=>this._haImportOpen=!1}>
                    ${this._t("editor_cancel","Cancel")}
                  </button>
                  <button class="btn primary" ?disabled=${!o} @click=${this._importFromHa}>
                    <ha-icon icon="mdi:import"></ha-icon>${this._t("ha_import_button","Open in editor")}
                  </button>
                </div>
              </div>
            `:r.s6}
        ${this._importOpen?r.qy`
              <div class="import-box">
                <h4>${this._t("import_title","Import theme")}</h4>
                <p>${this._t("import_desc","Paste a theme JSON exported from Ultra Card or downloaded from the theme gallery.")}</p>
                <textarea
                  rows="5"
                  spellcheck="false"
                  placeholder=${this._t("import_placeholder",'{ "id": "my-theme", ... }')}
                  .value=${this._importText}
                  @input=${e=>this._importText=e.target.value}
                ></textarea>
                <div class="row-end">
                  <button class="btn ghost" @click=${()=>this._importOpen=!1}>
                    ${this._t("editor_cancel","Cancel")}
                  </button>
                  <button class="btn primary" ?disabled=${!this._importText.trim()} @click=${this._import}>
                    ${this._t("import_button","Import")}
                  </button>
                </div>
              </div>
            `:r.s6}

        ${a.length?r.qy`<div class="theme-grid">${a.map(e=>this._renderThemeCard(e,e.id===t))}</div>`:r.qy`
              <div class="empty-state">
                <div class="empty-state-icon"><ha-icon icon="mdi:palette-swatch-outline"></ha-icon></div>
                <h3>${this._t("library_empty_title","No themes of your own yet")}</h3>
                <p>${this._t("library_empty","Create one here, import a JSON file, or install a theme from the catalog and it shows up in this list.")}</p>
                <div class="empty-actions">
                  <button class="btn primary" @click=${()=>this._editor={theme:null,asCopy:!1}}>
                    <ha-icon icon="mdi:plus"></ha-icon>${this._t("new_theme","New theme")}
                  </button>
                  <button class="btn ghost" @click=${()=>this._setView("browse")}>
                    <ha-icon icon="mdi:palette-swatch"></ha-icon>${this._t("browse_catalog","Browse themes")}
                  </button>
                </div>
              </div>
            `}
      </div>

      ${this._renderSubmissions()}
    `}_renderSubmissions(){const e=e=>{if(e.has_pending_revision)return{text:this._t("status_revision","Update in review"),cls:"pending"};switch(e.review_status){case"approved":return{text:this._t("status_approved","Published"),cls:"approved"};case"changes_requested":return{text:this._t("status_changes","Changes requested"),cls:"changes"};case"rejected":return{text:this._t("status_rejected","Rejected"),cls:"rejected"};default:return{text:this._t("status_pending","In review"),cls:"pending"}}};return r.qy`
      <div class="hub-section">
        <div class="section-header">
          <div class="header-icon"><ha-icon icon="mdi:cloud-upload-outline"></ha-icon></div>
          <div class="header-content">
            <h3>${this._t("mine_title","Shared with the catalog")}</h3>
            <p>${this._t("mine_desc","Themes you submitted to ultracard.io: review status, installs and ratings.")}</p>
          </div>
          ${this._cloudUser?r.qy`<div class="header-actions">
                <button class="btn ghost" ?disabled=${this._mineLoading} @click=${()=>{this._loadMine()}}>
                  <ha-icon icon=${this._mineLoading?"mdi:loading":"mdi:refresh"} class=${this._mineLoading?"spin":""}></ha-icon>
                  ${this._t("catalog_refresh","Refresh")}
                </button>
              </div>`:r.s6}
        </div>
        ${this._cloudUser?this._mineLoading&&!this._mine.length?r.qy`<div class="catalog-loading"><ha-icon icon="mdi:loading" class="spin"></ha-icon>${this._t("mine_loading","Loading your themes…")}</div>`:this._mineError?r.qy`<div class="catalog-error"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span>${this._mineError}</span></div>`:this._mine.length?r.qy`
                    <div class="mine-list">
                      ${this._mine.map(t=>{const a=e(t),i="approved"===t.review_status;return r.qy`
                          <div class="mine-row">
                            <div class="mine-thumb">
                              ${t.preview?r.qy`<img src=${t.preview} alt="" loading="lazy" />`:t.definition?r.qy`<uc-theme-swatch .theme=${t.definition}></uc-theme-swatch>`:r.qy`<ha-icon icon="mdi:palette"></ha-icon>`}
                            </div>
                            <div class="mine-meta">
                              <div class="theme-title">
                                <span class="name">${t.name}</span>
                                <span class="status-pill ${a.cls}">${a.text}</span>
                              </div>
                              <div class="theme-sub">
                                <span>v${t.version}</span>
                                ${i?r.qy`<span title=${this._t("downloads","Installs")}><ha-icon icon="mdi:download"></ha-icon>${t.downloads}</span>
                                      <span class="rating-inline" title=${this._t("rating","Rating")}>
                                        ${this._renderStars(t.rating,12)}
                                        ${t.rating_count?`${t.rating.toFixed(1)} (${t.rating_count})`:this._t("rate_none","No ratings yet")}
                                      </span>`:r.s6}
                                ${t.submitted_at?r.qy`<span>${t.submitted_at.slice(0,10)}</span>`:r.s6}
                              </div>
                              ${t.moderator_note?r.qy`<p class="mod-note"><ha-icon icon="mdi:message-text-outline"></ha-icon>${t.moderator_note}</p>`:r.s6}
                            </div>
                            <div class="theme-actions mine-actions">
                              <button class="action-btn" title=${this._t("edit","Edit")} @click=${()=>this._editSubmission=t}>
                                <ha-icon icon="mdi:pencil"></ha-icon>
                              </button>
                              <a
                                class="action-btn"
                                title=${this._t("open_in_builder","Open in theme builder")}
                                href=${`${ii}?id=${t.id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ha-icon icon="mdi:palette-advanced"></ha-icon>
                              </a>
                              ${"pending"===t.review_status||t.has_pending_revision?r.qy`<button class="action-btn" title=${this._t("withdraw","Withdraw")} @click=${()=>this._withdraw(t)}>
                                    <ha-icon icon="mdi:undo-variant"></ha-icon>
                                  </button>`:r.s6}
                              <button class="action-btn delete" title=${this._t("delete","Delete")} @click=${()=>this._deleteSubmission(t)}>
                                <ha-icon icon="mdi:delete-outline"></ha-icon>
                              </button>
                            </div>
                          </div>
                        `})}
                    </div>
                  `:r.qy`
                    <div class="empty-state">
                      <div class="empty-state-icon"><ha-icon icon="mdi:palette-swatch-outline"></ha-icon></div>
                      <h3>${this._t("mine_empty_title","Nothing shared yet")}</h3>
                      <p>${this._t("mine_empty","Use the share button on one of your library themes, or build one on ultracard.io and submit it from there.")}</p>
                    </div>
                  `:r.qy`
              <div class="empty-state">
                <div class="empty-state-icon"><ha-icon icon="mdi:account-lock-outline"></ha-icon></div>
                <h3>${this._t("mine_login_title","Sign in to manage your shared themes")}</h3>
                <p>${this._t("mine_login_desc","Sharing, rating and editing catalog themes goes through Ultra Card Connect.")}</p>
                <button class="btn primary" @click=${()=>this._showLogin=!0}>
                  <ha-icon icon="mdi:login"></ha-icon>${this._t("sign_in","Sign in")}
                </button>
              </div>
            `}
      </div>
    `}};si.styles=[tr.z,r.AH`
      :host {
        display: block;
        animation: fadeSlideIn 0.3s ease-out;
      }

      /* Themes | My Themes segmented control (matches Presets) */
      .themes-view-switch {
        display: flex;
        gap: 4px;
        padding: 4px;
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
        border-radius: 14px;
        margin-bottom: 16px;
      }
      .themes-view-option {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 10px 14px;
        border: none;
        border-radius: 10px;
        background: transparent;
        color: var(--secondary-text-color);
        font-size: 14px;
        font-weight: 600;
        font-family: inherit;
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
      }
      .themes-view-option ha-icon {
        --mdc-icon-size: 18px;
      }
      .themes-view-option:hover:not(.active) {
        color: var(--primary-text-color);
      }
      .themes-view-option.active {
        background: var(--ha-card-background, var(--card-background-color));
        color: var(--primary-color);
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
      }

      .hub-tab-blurb p {
        margin: 0;
      }
      .section-header .header-actions {
        margin-left: auto;
        display: flex;
        gap: 8px;
        flex: none;
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      .section-header .header-content {
        min-width: 0;
      }
      .section-count {
        margin-left: auto;
        align-self: flex-start;
        font-size: 12px;
        font-weight: 600;
        padding: 2px 9px;
        border-radius: 999px;
        background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06);
        color: var(--secondary-text-color);
      }
      .section-empty {
        padding: 18px 4px 6px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .paint-page {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        margin-top: 16px;
        padding-top: 14px;
        border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        cursor: pointer;
      }
      .paint-page span {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .paint-page strong {
        font-size: 14px;
        font-weight: 600;
        color: var(--primary-text-color);
      }
      .paint-page small {
        font-size: 12px;
        line-height: 1.4;
        color: var(--secondary-text-color);
      }
      .btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: 10px;
        font: inherit;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        background: var(--ha-card-background, var(--card-background-color));
        color: var(--primary-text-color);
        transition: all 0.2s ease;
      }
      .btn ha-icon {
        --mdc-icon-size: 18px;
      }
      .btn:hover:not(:disabled) {
        border-color: var(--primary-color);
        color: var(--primary-color);
      }
      .btn.primary {
        background: var(--primary-color);
        border-color: var(--primary-color);
        color: var(--text-primary-color, #fff);
      }
      .btn.primary:hover:not(:disabled) {
        color: var(--text-primary-color, #fff);
        filter: brightness(1.1);
      }
      .btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .import-box {
        border: 2px solid var(--primary-color);
        border-radius: 12px;
        padding: 16px;
        margin-bottom: 16px;
      }
      .import-box h4 {
        margin: 0 0 4px;
        font-size: 15px;
      }
      .import-box p {
        margin: 0 0 10px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      textarea,
      .field select {
        width: 100%;
        box-sizing: border-box;
        font: inherit;
        font-size: 13px;
        color: var(--primary-text-color);
        background: var(--primary-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        padding: 8px 10px;
        outline: none;
      }
      textarea {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        resize: vertical;
      }
      textarea:focus,
      .field select:focus {
        border-color: var(--primary-color);
      }
      .row-end {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 10px;
      }

      /* Toolbar */
      .themes-toolbar {
        display: flex;
        gap: 10px;
        align-items: center;
        margin-bottom: 16px;
      }
      .search-box {
        flex: 1 1 200px;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
        background: var(--ha-card-background, var(--card-background-color));
      }
      .search-box ha-icon {
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color);
        flex: none;
      }
      .search-box input {
        flex: 1;
        min-width: 0;
        border: none;
        outline: none;
        background: transparent;
        font: inherit;
        font-size: 14px;
        color: var(--primary-text-color);
        padding: 10px 0;
      }
      .search-box input:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .search-box:focus-within {
        border-color: var(--primary-color);
      }
      .catalog-sort {
        font: inherit;
        font-size: 13px;
        color: var(--primary-text-color);
        background: var(--ha-card-background, var(--card-background-color));
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        padding: 10px 10px;
        outline: none;
        flex: none;
      }
      .catalog-sort:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }
      .catalog-sort:focus {
        border-color: var(--primary-color);
      }
      .themes-toolbar .btn {
        flex: none;
        padding: 9px 14px;
      }

      /* Grid */
      .theme-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 14px;
        margin-top: 16px;
      }
      .theme-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        border-radius: 14px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.1));
        background: var(--ha-card-background, var(--card-background-color));
        transition: border-color 0.2s ease;
        min-width: 0;
      }
      .theme-card:hover {
        border-color: var(--primary-color);
      }
      .theme-card.is-global {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 1px var(--primary-color) inset;
      }
      .theme-meta {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .theme-title {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .theme-title ha-icon {
        --mdc-icon-size: 18px;
        color: var(--primary-color);
        flex: none;
      }
      .theme-title .name {
        font-weight: 600;
        font-size: 15px;
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .badge {
        flex: none;
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06);
        color: var(--secondary-text-color);
      }
      .badge.official {
        background: rgba(76, 175, 80, 0.15);
        color: var(--success-color, #4caf50);
      }
      .badge.community {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
        color: var(--primary-color);
      }
      .badge.local {
        background: rgba(255, 152, 0, 0.15);
        color: var(--warning-color, #ff9800);
      }
      .desc {
        margin: 0;
        font-size: 12px;
        color: var(--secondary-text-color);
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .theme-sub {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 10px;
        align-items: center;
        font-size: 11px;
        color: var(--secondary-text-color);
      }
      .theme-sub .author {
        max-width: 140px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .theme-sub ha-icon {
        --mdc-icon-size: 13px;
        vertical-align: -2px;
        margin-right: 2px;
      }
      .global-pill {
        color: var(--primary-color);
        font-weight: 600;
      }
      .theme-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: auto;
        align-items: center;
      }
      a.action-btn {
        text-decoration: none;
      }
      .apply-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
        align-items: end;
      }
      .apply-actions {
        grid-column: 1 / -1;
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      /* Stars */
      .star-rating {
        display: inline-flex;
        gap: 1px;
        line-height: 0;
      }
      .star-rating ha-icon {
        --mdc-icon-size: var(--star-size, 14px);
        color: #ffb300;
        margin: 0;
      }
      .star-rating ha-icon.empty {
        opacity: 0.3;
      }
      .rating-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        align-self: flex-start;
        margin-top: 2px;
        padding: 3px 6px 3px 2px;
        border: none;
        border-radius: 8px;
        background: transparent;
        font: inherit;
        font-size: 11px;
        color: var(--secondary-text-color);
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .rating-btn:hover:not(:disabled) {
        background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06);
      }
      .rating-btn.static {
        cursor: default;
      }
      .rating-btn.mine {
        color: var(--primary-color);
      }
      .rating-inline {
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }

      /* Catalog */
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
      .spin {
        animation: spin 0.9s linear infinite;
      }
      .catalog-loading,
      .catalog-error {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 18px 12px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }
      .catalog-error {
        color: var(--error-color, #db4437);
        margin-bottom: 8px;
      }
      .catalog-preview {
        width: 100%;
        aspect-ratio: 16 / 9;
        object-fit: cover;
        border-radius: 10px;
        background: var(--secondary-background-color);
      }
      .risk-pill {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: 1px 6px;
        border-radius: 999px;
        background: rgba(255, 152, 0, 0.15);
        color: var(--warning-color, #ff9800);
        font-weight: 600;
        cursor: help;
      }
      .tag-row {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .tag {
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 6px;
        background: rgba(var(--rgb-primary-text-color, 0, 0, 0), 0.06);
        color: var(--secondary-text-color);
      }
      .btn.installed {
        color: var(--success-color, #4caf50);
        border-color: transparent;
        opacity: 1;
        cursor: default;
      }
      .builder-cta {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 18px;
        padding: 12px 14px;
        border-radius: 12px;
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.08);
        font-size: 13px;
        color: var(--primary-text-color);
      }
      .builder-cta > ha-icon {
        --mdc-icon-size: 22px;
        color: var(--primary-color);
        flex: none;
      }
      .builder-cta span {
        flex: 1;
        min-width: 0;
        line-height: 1.4;
      }
      .builder-cta .btn {
        flex: none;
      }
      .empty-state .btn,
      .empty-actions {
        margin-top: 14px;
      }
      .empty-actions {
        display: flex;
        gap: 8px;
        justify-content: center;
        flex-wrap: wrap;
      }
      .empty-actions .btn {
        margin-top: 0;
      }

      /* Shared with the catalog */
      .mine-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 12px;
      }
      .mine-row {
        display: grid;
        grid-template-columns: 140px minmax(0, 1fr) auto;
        gap: 14px;
        align-items: center;
        padding: 10px 12px;
        border-radius: 12px;
        border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.1));
        background: var(--ha-card-background, var(--card-background-color));
      }
      .mine-thumb {
        width: 140px;
        aspect-ratio: 16 / 10;
        border-radius: 10px;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--secondary-background-color, rgba(0, 0, 0, 0.04));
        color: var(--secondary-text-color);
      }
      .mine-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .mine-thumb uc-theme-swatch {
        width: 100%;
      }
      .mine-meta {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .mine-actions {
        margin-top: 0;
        justify-content: flex-end;
      }
      .status-pill {
        flex: none;
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding: 2px 7px;
        border-radius: 999px;
        font-weight: 600;
      }
      .status-pill.pending {
        background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
        color: var(--primary-color);
      }
      .status-pill.approved {
        background: rgba(76, 175, 80, 0.15);
        color: var(--success-color, #4caf50);
      }
      .status-pill.changes {
        background: rgba(255, 152, 0, 0.15);
        color: var(--warning-color, #ff9800);
      }
      .status-pill.rejected {
        background: rgba(219, 68, 55, 0.12);
        color: var(--error-color, #db4437);
      }
      .mod-note {
        margin: 2px 0 0;
        font-size: 12px;
        color: var(--secondary-text-color);
        display: flex;
        gap: 6px;
        align-items: flex-start;
      }
      .mod-note ha-icon {
        --mdc-icon-size: 14px;
        margin-top: 1px;
      }

      /* Mobile */
      @media (max-width: 700px) {
        .apply-row {
          grid-template-columns: 1fr;
        }
        .themes-toolbar {
          flex-wrap: wrap;
        }
        .search-box {
          flex: 1 1 100%;
        }
        .catalog-sort {
          flex: 1 1 auto;
        }
        .section-header {
          flex-wrap: wrap;
        }
        .section-header .header-actions {
          flex: 1 1 100%;
          margin-left: 0;
          justify-content: flex-start;
        }
        .section-header .header-actions .btn {
          flex: 1 1 auto;
          justify-content: center;
        }
        .builder-cta {
          flex-wrap: wrap;
        }
        .builder-cta span {
          flex: 1 1 100%;
        }
        .builder-cta .btn {
          flex: 1 1 100%;
          justify-content: center;
        }
      }
      @media (max-width: 600px) {
        .theme-grid {
          grid-template-columns: 1fr;
        }
        .mine-row {
          grid-template-columns: 96px minmax(0, 1fr);
          align-items: start;
        }
        .mine-thumb {
          width: 96px;
        }
        .mine-actions {
          grid-column: 1 / -1;
          justify-content: flex-start;
        }
      }
    `],ri([(0,er.MZ)({attribute:!1})],si.prototype,"hass",void 0),ri([(0,er.MZ)()],si.prototype,"initialView",void 0),ri([(0,er.wk)()],si.prototype,"_tick",void 0),ri([(0,er.wk)()],si.prototype,"_view",void 0),ri([(0,er.wk)()],si.prototype,"_search",void 0),ri([(0,er.wk)()],si.prototype,"_toastMsg",void 0),ri([(0,er.wk)()],si.prototype,"_editor",void 0),ri([(0,er.wk)()],si.prototype,"_importOpen",void 0),ri([(0,er.wk)()],si.prototype,"_importText",void 0),ri([(0,er.wk)()],si.prototype,"_haImportOpen",void 0),ri([(0,er.wk)()],si.prototype,"_haImportName",void 0),ri([(0,er.wk)()],si.prototype,"_haImportMode",void 0),ri([(0,er.wk)()],si.prototype,"_dashboards",void 0),ri([(0,er.wk)()],si.prototype,"_applyDashboard",void 0),ri([(0,er.wk)()],si.prototype,"_applyTheme",void 0),ri([(0,er.wk)()],si.prototype,"_applying",void 0),ri([(0,er.wk)()],si.prototype,"_catalog",void 0),ri([(0,er.wk)()],si.prototype,"_catalogLoading",void 0),ri([(0,er.wk)()],si.prototype,"_catalogError",void 0),ri([(0,er.wk)()],si.prototype,"_catalogSort",void 0),ri([(0,er.wk)()],si.prototype,"_installing",void 0),ri([(0,er.wk)()],si.prototype,"_myRatings",void 0),ri([(0,er.wk)()],si.prototype,"_rating",void 0),ri([(0,er.wk)()],si.prototype,"_cloudUser",void 0),ri([(0,er.wk)()],si.prototype,"_showLogin",void 0),ri([(0,er.wk)()],si.prototype,"_share",void 0),ri([(0,er.wk)()],si.prototype,"_editSubmission",void 0),ri([(0,er.wk)()],si.prototype,"_mine",void 0),ri([(0,er.wk)()],si.prototype,"_mineLoading",void 0),ri([(0,er.wk)()],si.prototype,"_mineError",void 0),ri([(0,er.wk)()],si.prototype,"_mineLoaded",void 0),si=ri([(0,er.EM)("hub-themes-tab")],si)},7907(e,t,a){a.d(t,{iC:()=>r}),new Map,new Map,new Set,a(3045);const r=["image/*","image/png","image/jpeg","image/gif","image/webp","image/avif","image/svg+xml","image/bmp","image/tiff","image/x-icon","image/vnd.microsoft.icon","image/heic","image/heif","image/jxl","image/apng",".png",".jpg",".jpeg",".gif",".webp",".avif",".svg",".bmp",".tif",".tiff",".ico",".heic",".heif",".jxl",".apng"].join(",")},9286(e,t,a){function r(e){try{return localStorage.getItem(e)}catch(e){return null}}function i(e,t){try{return localStorage.setItem(e,t),!0}catch(e){return!1}}function o(e){try{localStorage.removeItem(e)}catch(e){}}a.d(t,{FX:()=>i,Pw:()=>o,bi:()=>r})},6335(e,t,a){async function r(e){const t="undefined"!=typeof navigator?navigator.clipboard:void 0;if(!(null==t?void 0:t.writeText))return i(e);try{return await t.writeText(e),!0}catch(t){return i(e)}}function i(e){if("undefined"==typeof document||!document.body)return!1;const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="0",t.style.left="-9999px",t.style.opacity="0",document.body.appendChild(t);const a=document.getSelection(),r=a&&a.rangeCount>0?a.getRangeAt(0):null;try{return t.focus(),t.select(),t.setSelectionRange(0,t.value.length),document.execCommand("copy")}catch(e){return!1}finally{document.body.removeChild(t),a&&r&&(a.removeAllRanges(),a.addRange(r))}}a.d(t,{e:()=>r})},6201(e,t,a){a.d(t,{Kq:()=>p});var r=a(8504),i=/*#__PURE__*/a(7804);const o=(e,t)=>{const a=e._$AN;if(void 0===a)return!1;for(const e of a)e._$AO?.(t,!1),o(e,t);return!0},n=e=>{let t,a;do{if(void 0===(t=e._$AM))break;a=t._$AN,a.delete(e),e=t}while(0===a?.size)},s=e=>{for(let t;t=e._$AM;e=t){let a=t._$AN;if(void 0===a)t._$AN=a=new Set;else if(a.has(e))break;a.add(e),c(t)}};function l(e){void 0!==this._$AN?(n(this),this._$AM=e,s(this)):this._$AM=e}function d(e,t=!1,a=0){const r=this._$AH,i=this._$AN;if(void 0!==i&&0!==i.size)if(t)if(Array.isArray(r))for(let e=a;e<r.length;e++)o(r[e],!1),n(r[e]);else null!=r&&(o(r,!1),n(r));else o(this,e)}const c=e=>{e.type==i.OA.CHILD&&(e._$AP??=d,e._$AQ??=l)};class p extends i.WL{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,a){super._$AT(e,t,a),s(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(o(this,e),n(this))}setValue(e){if((0,r.Rt)(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}},8504(e,t,a){var r=a(6752);const{I:i}=r.ge;a.d(t,["Rt",0,e=>void 0===e.strings,"sO",0,e=>null===e||"object"!=typeof e&&"function"!=typeof e])},7804(e,t,a){a.d(t,{WL:()=>r});class r{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,a){this._$Ct=e,this._$AM=t,this._$Ci=a}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}a.d(t,["OA",0,{ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},"u$",0,e=>(...t)=>({_$litDirective$:e,values:t})])},7921(e,t,a){a.d(t,{Kq:()=>r.Kq});var r=a(6201)}};