export const __webpack_esm_ids__=[1797];export const __webpack_esm_modules__={8716(e,o,t){var r=t(2618),a=t(4791);class i extends r.WF{constructor(){super(...arguments),this.size="medium"}render(){return r.qy`<span role="progressbar" aria-label="Loading"></span>`}}i.styles=r.AH`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      --uc-spinner-size: 36px;
    }
    :host([size='tiny']) {
      --uc-spinner-size: 16px;
    }
    :host([size='small']) {
      --uc-spinner-size: 24px;
    }
    :host([size='large']) {
      --uc-spinner-size: 48px;
    }
    span {
      display: block;
      box-sizing: border-box;
      width: var(--uc-spinner-size);
      height: var(--uc-spinner-size);
      border-radius: 50%;
      border: calc(var(--uc-spinner-size) / 8) solid
        var(--uc-spinner-track-color, rgba(127, 127, 127, 0.25));
      border-top-color: var(--uc-spinner-color, var(--primary-color, #03a9f4));
      animation: uc-spin 0.9s linear infinite;
    }
    @keyframes uc-spin {
      to {
        transform: rotate(360deg);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      span {
        animation-duration: 2.5s;
      }
    }
  `,function(e,o,t,r){var a,i=arguments.length,s=i<3?o:null===r?r=Object.getOwnPropertyDescriptor(o,t):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,o,t,r);else for(var n=e.length-1;n>=0;n--)(a=e[n])&&(s=(i<3?a(s):i>3?a(o,t,s):a(o,t))||s);i>3&&s&&Object.defineProperty(o,t,s)}([(0,a.MZ)({reflect:!0})],i.prototype,"size",void 0),customElements.get("uc-spinner")||customElements.define("uc-spinner",i)},2858(e,o,t){t.d(o,{UltraSportsScoreModule:()=>v});var r=t(2618),a=t(3307),i=t(5147),s=t(378),n=t(3045);const l="https://site.api.espn.com/apis/site/v2/sports",d={nfl:"football/nfl",nba:"basketball/nba",mlb:"baseball/mlb",nhl:"hockey/nhl",mls:"soccer/usa.1",premier_league:"soccer/eng.1",ncaaf:"football/college-football",ncaab:"basketball/mens-college-basketball",la_liga:"soccer/esp.1",bundesliga:"soccer/ger.1",serie_a:"soccer/ita.1",ligue_1:"soccer/fra.1"},c={nfl:"NFL",nba:"NBA",mlb:"MLB",nhl:"NHL",mls:"MLS",premier_league:"Premier League",ncaaf:"NCAA Football",ncaab:"NCAA Basketball",la_liga:"La Liga",bundesliga:"Bundesliga",serie_a:"Serie A",ligue_1:"Ligue 1"};class m{constructor(e){this._cache=new Map,this._cacheTTL=6e4,this._teamCache=new Map,e&&(this._cacheTTL=e)}async getGameData(e,o,t,r,a){return"ha_sensor"===o?this.getFromHASensor(e,t):this.getFromESPN(r,a)}async getFromHASensor(e,o){if(!o||!(null==e?void 0:e.states))return null;const t=e.states[o];return t?this.normalizeHASensorData(t):(console.warn(`Sports module: Sensor ${o} not found`),null)}normalizeHASensorData(e){var o,t,r,a;const i=e.attributes||{},s={PRE:"scheduled",IN:"in_progress",POST:"final",NOT_FOUND:"scheduled",BYE:"scheduled",HALF:"halftime"}[e.state]||"scheduled";let n="nfl";if(i.league){const e=i.league.toLowerCase();e.includes("nfl")?n="nfl":e.includes("nba")?n="nba":e.includes("mlb")?n="mlb":e.includes("nhl")?n="nhl":e.includes("mls")?n="mls":e.includes("ncaaf")||e.includes("college football")?n="ncaaf":e.includes("ncaab")||e.includes("college basketball")?n="ncaab":e.includes("premier")&&(n="premier_league")}const l=e=>{if(null==e||""===e)return null;const o=parseInt(e,10);return isNaN(o)?null:o};return{gameId:i.event_id||`${i.team_abbr}_${Date.now()}`,league:n,homeTeam:{id:"home"===i.team_homeaway?i.team_id||"":i.opponent_id||"",name:"home"===i.team_homeaway?i.team_name||"":i.opponent_name||"",abbreviation:"home"===i.team_homeaway?i.team_abbr||"":i.opponent_abbr||"",logo:"home"===i.team_homeaway?i.team_logo||"":i.opponent_logo||"",score:"home"===i.team_homeaway?l(i.team_score):l(i.opponent_score),record:"home"===i.team_homeaway?i.team_record:i.opponent_record,color:"home"===i.team_homeaway?null===(o=i.team_colors)||void 0===o?void 0:o[0]:null===(t=i.opponent_colors)||void 0===t?void 0:t[0]},awayTeam:{id:"away"===i.team_homeaway?i.team_id||"":i.opponent_id||"",name:"away"===i.team_homeaway?i.team_name||"":i.opponent_name||"",abbreviation:"away"===i.team_homeaway?i.team_abbr||"":i.opponent_abbr||"",logo:"away"===i.team_homeaway?i.team_logo||"":i.opponent_logo||"",score:"away"===i.team_homeaway?l(i.team_score):l(i.opponent_score),record:"away"===i.team_homeaway?i.team_record:i.opponent_record,color:"away"===i.team_homeaway?null===(r=i.team_colors)||void 0===r?void 0:r[0]:null===(a=i.opponent_colors)||void 0===a?void 0:a[0]},status:s,statusDetail:i.quarter||i.period||i.inning,clock:i.clock,period:i.quarter||i.period,gameTime:i.date?new Date(i.date):null,venue:i.venue||i.location,broadcast:i.broadcast||i.tv_network,odds:i.odds?{spread:i.odds,overUnder:i.overunder}:void 0,lastUpdated:new Date}}async getFromESPN(e,o){if(!e||!o)return null;const t=`espn_${e}_${o}`,r=this._cache.get(t);if(r&&Date.now()-r.timestamp<this._cacheTTL)return r.data;try{if(!d[e])return console.warn(`[Sports Service] Unknown league ${e}`),null;let r=await this.findTeamGameInScoreboard(e,o);return r||(r=await this.fetchTeamSchedule(e,o)),r&&this._cache.set(t,{data:r,timestamp:Date.now()}),r}catch(e){return console.error("[Sports Service] ESPN API fetch error:",e),null}}async findTeamGameInScoreboard(e,o){var t;try{const r=`${l}/${d[e]}/scoreboard`;n.v&&console.debug(`Sports module: Fetching scoreboard from ${r}`);const a=await fetch(r);if(!a.ok)return n.v&&console.debug(`Sports module: Scoreboard request failed with status ${a.status}`),null;const i=await a.json(),s=(null==i?void 0:i.events)||[];n.v&&console.debug(`Sports module: Found ${s.length} events in scoreboard`);for(const r of s){const a=null===(t=r.competitions)||void 0===t?void 0:t[0];if(!a)continue;const i=(a.competitors||[]).some(e=>{var t,r;return(null===(t=e.team)||void 0===t?void 0:t.id)===o||String(null===(r=e.team)||void 0===r?void 0:r.id)===String(o)});if(i){n.v&&console.debug(`Sports module: Found team ${o} in scoreboard game`);const t=this.normalizeESPNEvent(r,e);return n.v&&console.debug("Sports module: Normalized game data:",t),t}}return n.v&&console.debug(`Sports module: Team ${o} not found in today's scoreboard`),null}catch(e){return n.v&&console.debug("Sports module: Scoreboard fetch failed:",e),null}}async fetchTeamSchedule(e,o){var t,r,a,i;try{const s=d[e],n=`${l}/${s}/teams/${o}`,c=await fetch(n);if(c.ok){const o=await c.json(),r=(null===(t=null==o?void 0:o.team)||void 0===t?void 0:t.nextEvent)||[];if(r.length>0){const o=this.normalizeESPNEvent(r[0],e);if(o)return o}}const m=`${l}/${s}/teams/${o}/schedule`,p=await fetch(m);if(!p.ok)return null;const g=await p.json(),u=(null==g?void 0:g.events)||[];if(!u.length)return null;const h=new Date;let _=null,v=null,y=new Date(0);for(const e of u){const o=null===(r=e.competitions)||void 0===r?void 0:r[0];if(!o)continue;const t=(null===(i=null===(a=o.status)||void 0===a?void 0:a.type)||void 0===i?void 0:i.name)||"",s=new Date(e.date);if(t.includes("IN_PROGRESS")||t.includes("HALFTIME")){_=e;break}s>h&&(!_||s<new Date(_.date))&&(_=e),t.includes("FINAL")&&s>y&&(v=e,y=s)}return!_&&v&&(_=v),_?this.normalizeESPNEvent(_,e):null}catch(e){return n.v&&console.debug("Sports module: Team schedule fetch failed:",e),null}}async getScoreboard(e){const o=`espn_scoreboard_${e}`,t=this._cache.get(o);if(t&&Date.now()-t.timestamp<this._cacheTTL)return t.data;try{const t=d[e];if(!t)return[];const r=`${l}/${t}/scoreboard`,a=await fetch(r);if(!a.ok)return[];const i=await a.json(),s=this.parseESPNScoreboardResponse(i,e);return this._cache.set(o,{data:s,timestamp:Date.now()}),s}catch(e){return console.error("Sports module: ESPN scoreboard fetch error:",e),[]}}parseESPNScoreboardResponse(e,o){return((null==e?void 0:e.events)||[]).map(e=>this.normalizeESPNEvent(e,o)).filter(Boolean)}normalizeESPNEvent(e,o){var t,r,a,i,s,l,d,c,m,p,g,u,h,_,v,y,f,b,x,w,$,k,S,T;const z=null===(t=e.competitions)||void 0===t?void 0:t[0];if(!z)return null;const D=z.competitors||[],q=D.find(e=>"home"===e.homeAway),L=D.find(e=>"away"===e.homeAway);if(!q||!L)return null;const P=(null===(a=null===(r=z.status)||void 0===r?void 0:r.type)||void 0===a?void 0:a.name)||"";let N,I="scheduled";if(P.includes("IN_PROGRESS")?I="in_progress":P.includes("HALFTIME")?I="halftime":P.includes("FINAL")||P.includes("END")?I="final":P.includes("DELAYED")?I="delayed":P.includes("POSTPONED")?I="postponed":P.includes("CANCELLED")&&(I="cancelled"),((null===(s=null===(i=z.broadcasts)||void 0===i?void 0:i[0])||void 0===s?void 0:s.names)||[]).join(", "),z.odds&&z.odds.length>0){const e=z.odds[0];N={spread:e.details,overUnder:e.overUnder?`O/U ${e.overUnder}`:void 0}}const E=e=>{if(null==e||""===e)return null;const o=parseInt(e,10);return isNaN(o)?null:o},F=e=>{var o;const t=null==e?void 0:e.team;if(!t)return n.v&&console.debug("Sports module: No team data for logo extraction"),"";if(t.logo)return n.v&&console.debug(`Sports module: Found direct logo: ${t.logo}`),t.logo;if(t.logos&&t.logos.length>0){const e=t.logos.find(e=>{var o,t;return(null===(o=e.rel)||void 0===o?void 0:o.includes("default"))||(null===(t=e.rel)||void 0===t?void 0:t.includes("full"))}),r=(null==e?void 0:e.href)||(null===(o=t.logos[0])||void 0===o?void 0:o.href)||"";return n.v&&console.debug(`Sports module: Found logo from array: ${r}`),r}return n.v&&console.debug(`Sports module: No logo found for team ${t.abbreviation||t.name}`),""},C=e=>{var o,t;if(e.records&&e.records.length>0){const t=e.records.find(e=>"total"===e.type||"overall"===e.type||"overall"===e.name);if(null==t?void 0:t.summary)return t.summary;if(null===(o=e.records[0])||void 0===o?void 0:o.summary)return e.records[0].summary}if(e.form)return e.form;const r=e.statistics||(null===(t=e.team)||void 0===t?void 0:t.statistics);if(r&&r.length>0){const e=r.find(e=>"points"===e.name||"PTS"===e.abbreviation),o=r.find(e=>"gamesPlayed"===e.name||"GP"===e.abbreviation);if(e&&o)return`${o.value}GP, ${e.value}Pts`}};return{gameId:e.id||`${null===(l=q.team)||void 0===l?void 0:l.id}_${null===(d=L.team)||void 0===d?void 0:d.id}_${e.date}`,league:o,homeTeam:{id:(null===(c=q.team)||void 0===c?void 0:c.id)||"",name:(null===(m=q.team)||void 0===m?void 0:m.displayName)||(null===(p=q.team)||void 0===p?void 0:p.name)||"",abbreviation:(null===(g=q.team)||void 0===g?void 0:g.abbreviation)||"",logo:F(q),score:E(q.score),record:C(q),color:(null===(u=q.team)||void 0===u?void 0:u.color)?`#${q.team.color}`:void 0},awayTeam:{id:(null===(h=L.team)||void 0===h?void 0:h.id)||"",name:(null===(_=L.team)||void 0===_?void 0:_.displayName)||(null===(v=L.team)||void 0===v?void 0:v.name)||"",abbreviation:(null===(y=L.team)||void 0===y?void 0:y.abbreviation)||"",logo:F(L),score:E(L.score),record:C(L),color:(null===(f=L.team)||void 0===f?void 0:f.color)?`#${L.team.color}`:void 0},status:I,statusDetail:(null===(x=null===(b=z.status)||void 0===b?void 0:b.type)||void 0===x?void 0:x.shortDetail)||(null===($=null===(w=z.status)||void 0===w?void 0:w.type)||void 0===$?void 0:$.description),clock:null===(k=z.status)||void 0===k?void 0:k.displayClock,period:null===(S=z.status)||void 0===S?void 0:S.period,gameTime:e.date?new Date(e.date):null,venue:null===(T=z.venue)||void 0===T?void 0:T.fullName,broadcast:(()=>{var e;if(z.broadcasts&&z.broadcasts.length>0){const o=[];for(const t of z.broadcasts)t.names&&t.names.length>0?o.push(...t.names):t.market&&(null===(e=t.media)||void 0===e?void 0:e.shortName)&&o.push(t.media.shortName);if(o.length>0)return o.join(", ")}if(z.geoBroadcasts&&z.geoBroadcasts.length>0){const e=z.geoBroadcasts.filter(e=>{var o;return null===(o=e.media)||void 0===o?void 0:o.shortName}).map(e=>e.media.shortName);if(e.length>0)return[...new Set(e)].join(", ")}return""})(),odds:N,lastUpdated:new Date}}async getTeams(e){const o=`teams_${e}`,t=this._teamCache.get(o);if(t)return t;try{const t=d[e];if(!t)return[];const r=`${l}/${t}/teams?limit=100`,a=await fetch(r);if(!a.ok)return[];const i=await a.json(),s=this.parseESPNTeamsResponse(i,e);return this._teamCache.set(o,s),s}catch(e){return console.error("Sports module: ESPN teams fetch error:",e),[]}}parseESPNTeamsResponse(e,o){var t,r,a,i,s,n;const l=[],d=(null===(i=null===(a=null===(r=null===(t=null==e?void 0:e.sports)||void 0===t?void 0:t[0])||void 0===r?void 0:r.leagues)||void 0===a?void 0:a[0])||void 0===i?void 0:i.teams)||[];for(const e of d){const t=e.team;t&&l.push({id:t.id||"",name:t.displayName||t.name||"",abbreviation:t.abbreviation||"",logo:(null===(n=null===(s=t.logos)||void 0===s?void 0:s[0])||void 0===n?void 0:n.href)||t.logo||"",league:o,color:t.color?`#${t.color}`:void 0})}return l.sort((e,o)=>e.name.localeCompare(o.name)),l}async searchTeams(e,o){const t=await this.getTeams(e),r=o.toLowerCase();return t.filter(e=>e.name.toLowerCase().includes(r)||e.abbreviation.toLowerCase().includes(r))}getSupportedLeagues(){return Object.entries(c).map(([e,o])=>({value:e,label:o}))}static formatGameTime(e,o=!1){if(!e)return"TBD";const t=new Date,r=new Date(t.getFullYear(),t.getMonth(),t.getDate()),a=new Date(r);a.setDate(a.getDate()+1);const i=new Date(e.getFullYear(),e.getMonth(),e.getDate()),s={hour:"numeric",minute:"2-digit",hour12:!o},n=e.toLocaleTimeString(void 0,s);if(i.getTime()===r.getTime())return`Today ${n}`;if(i.getTime()===a.getTime())return`Tomorrow ${n}`;{const o={weekday:"short",month:"short",day:"numeric"};return`${e.toLocaleDateString(void 0,o)} ${n}`}}static formatScore(e,o){return null===e||null===o?"vs":`${o} - ${e}`}static getStatusText(e,o){switch(e){case"in_progress":return o||"LIVE";case"halftime":return"HALFTIME";case"final":return o||"FINAL";case"delayed":return"DELAYED";case"postponed":return"POSTPONED";case"cancelled":return"CANCELLED";default:return o||""}}static isLive(e){return"in_progress"===e||"halftime"===e}clearCache(){this._cache.clear()}setCacheTTL(e){this._cacheTTL=e}}const p=new m;var g=t(935),u=t(585),h=t(7907);t(3534),t(8716);const _=e=>"inherit"===e?e:`color-mix(in srgb, ${e} 60%, var(--primary-text-color))`;class v extends a.m{constructor(){super(...arguments),this.metadata={type:"sports_score",title:"Sports Score",description:"Display live sports scores, upcoming games, and team info for your favorite teams",author:"WJD Designs",version:"1.0.0",icon:"mdi:scoreboard",category:"data",tags:["sports","scores","nfl","nba","mlb","nhl","soccer","football","pro"]},this._stateByConfig=new Map,this._refreshIntervals=new Map,this._teams=new Map,this._activeIntervalKey="",this._currentGameData=null,this._currentError=null,this._currentLoading=!1}_getState(e){return this._stateByConfig.has(e)||this._stateByConfig.set(e,{gameData:null,loading:!1,error:null,lastFetch:0,fetchInProgress:!1}),this._stateByConfig.get(e)}_setupAutoRefresh(e,o,t){const r=e.refresh_interval||5,a=t?Math.max(1,Math.min(r,5)):Math.max(r,10),i=60*a*1e3,s=`${o}_${i}_${t}`;if(this._activeIntervalKey===s&&this._refreshIntervals.has(o))return;if(this._refreshIntervals.size>0){for(const[e,o]of this._refreshIntervals.entries())clearInterval(o);this._refreshIntervals.clear()}if("espn_api"!==e.data_source)return void(this._activeIntervalKey="");if(!e.team_id)return void(this._activeIntervalKey="");const n=setInterval(()=>{this._getState(o).lastFetch=0,this.triggerPreviewUpdate(!0)},i);this._refreshIntervals.set(o,n),this._activeIntervalKey=s,console.debug(`[Sports Module] Auto-refresh set up for ${o}: every ${a} min (live: ${t})`)}cleanup(){for(const[e,o]of this._refreshIntervals.entries())clearInterval(o);this._refreshIntervals.clear(),this._stateByConfig.clear(),console.debug("[Sports Module] Cleaned up all refresh intervals")}_cleanupConfigInterval(e){const o=this._refreshIntervals.get(e);o&&(clearInterval(o),this._refreshIntervals.delete(e))}createDefault(e,o){return{id:e||this.generateId("sports_score"),type:"sports_score",data_source:"espn_api",sensor_entity:"",league:"nfl",team_id:"",team_name:"",display_style:"scorecard",refresh_interval:5,show_team_logos:!0,show_team_names:!0,show_team_records:!0,show_game_time:!0,show_venue:!1,show_broadcast:!1,show_score:!0,show_odds:!1,show_status_detail:!0,use_team_colors:!0,win_color:"#4caf50",loss_color:"#f44336",in_progress_color:"#ff9800",scheduled_color:"var(--primary-text-color)",text_color:"",team_name_font_size:"16px",score_font_size:"32px",detail_font_size:"12px",logo_size:"48px",compact_mode:!1,show_logo_background:!0,logo_background_size:"80px",logo_background_opacity:8,tap_action:{action:"nothing"},hold_action:{action:"nothing"},double_tap_action:{action:"nothing"},enable_hover_effect:!1,hover_background_color:"",display_mode:"always",display_conditions:[]}}renderActionsTab(e,o,t,r){return i.A.render(e,o,e=>r(e))}renderGeneralTab(e,o,t,a){var i,n,l;const d=e,c=(null===(i=null==o?void 0:o.locale)||void 0===i?void 0:i.language)||"en",m=s.xd.checkIntegrationAuth(o);return"pro"===(null===(n=null==m?void 0:m.subscription)||void 0===n?void 0:n.tier)&&"active"===(null===(l=null==m?void 0:m.subscription)||void 0===l?void 0:l.status)?r.qy`
      ${this.injectUcFormStyles()}
      <style>
        ${this.getEditorStyles()}
      </style>

      <!-- Data Source Section -->
      ${this.renderDataSourceSection(d,o,a,c)}

      <!-- Display Settings Section -->
      ${this.renderDisplaySettingsSection(d,o,a,c)}

      <!-- Element Visibility Section -->
      ${this.renderElementVisibilitySection(d,o,a,c)}

      <!-- Styling Section -->
      ${this.renderStylingSection(d,o,a,c)}
    `:this.renderProLockUI(c)}renderProLockUI(e){return r.qy`
      <div class="pro-lock-container" data-uc-role="pane" style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 32px;
        text-align: center;
        background: var(--uc-pane-bg, var(--secondary-background-color));
        border-radius: var(--uc-r-12, 12px);
        margin: 16px;
      ">
        <ha-icon
          icon="mdi:lock"
          style="color: var(--uc-primary-ink, var(--primary-color)); --mdi-icon-size: 48px; margin-bottom: 16px;"
        ></ha-icon>
        <div style="font-size: 20px; font-weight: 700; margin-bottom: 8px;">
          ${(0,g.kg)("editor.pro.feature_locked",e,"Pro Feature")}
        </div>
        <div style="font-size: 14px; color: var(--secondary-text-color); margin-bottom: 16px; max-width: 300px;">
          ${(0,g.kg)("editor.pro.sports_description",e,"Sports Score module requires an Ultra Card Pro subscription to display live sports scores and team information.")}
        </div>
        <a
          href="https://ultracard.io/pro"
          target="_blank"
          style="
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 12px 24px;
            background: var(--primary-color);
            color: var(--text-primary-color, white);
            border-radius: var(--uc-r-8, 8px);
            text-decoration: none;
            font-weight: 600;
          "
        >
          <ha-icon icon="mdi:crown" style="--mdi-icon-size: 20px;"></ha-icon>
          ${(0,g.kg)("editor.pro.upgrade_button",e,"Upgrade to Pro")}
        </a>
      </div>
    `}renderDataSourceSection(e,o,t,a){const i=p.getSupportedLeagues();return r.qy`
      <div class="settings-section" style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 16px;">
        <div class="section-title" style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 16px;">
          ${(0,g.kg)("editor.sports.data_source",a,"DATA SOURCE")}
        </div>
        <div class="section-description" style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px;">
          ${(0,g.kg)("editor.sports.data_source_desc",a,"Choose how to get sports data. Use an existing Home Assistant sensor (like Team Tracker) or fetch directly from ESPN.")}
        </div>

        <!-- Data Source Toggle -->
        ${this.renderFieldSection((0,g.kg)("editor.sports.source_type",a,"Source Type"),(0,g.kg)("editor.sports.source_type_desc",a,"Select the data source for sports information"),o,{data_source:e.data_source||"espn_api"},[this.selectField("data_source",[{value:"espn_api",label:"ESPN API (No Setup Required)"},{value:"ha_sensor",label:"Home Assistant Sensor"}])],e=>{t({data_source:e.detail.value.data_source}),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

        ${"ha_sensor"===e.data_source?r.qy`
              <div style="margin-top: 16px;">
                ${this.renderConditionalFieldsGroup((0,g.kg)("editor.sports.ha_sensor_config",a,"Home Assistant Sensor"),r.qy`
                    ${this.renderEntityPickerWithVariables(o,void 0,"sensor_entity",e.sensor_entity||"",e=>{t({sensor_entity:e}),setTimeout(()=>this.triggerPreviewUpdate(),50)},["sensor"],(0,g.kg)("editor.sports.sensor_entity",a,"Sensor Entity"))}
                    <div class="field-description" style="font-size: 13px !important; font-weight: 400 !important; margin-top: 4px; color: var(--secondary-text-color);">
                      ${(0,g.kg)("editor.sports.sensor_entity_desc",a,"Select a sensor entity that provides the sports score data as JSON attributes.")}
                    </div>

                    ${e.sensor_entity&&o.states[e.sensor_entity]?r.qy`
                          <div style="margin-top: 16px; padding: 12px; background: rgba(var(--rgb-primary-color), 0.1); border-radius: var(--uc-r-6, 6px);">
                            <div style="font-size: 14px; font-weight: 600; margin-bottom: 8px;">
                              ${(0,g.kg)("editor.sports.sensor_status",a,"Sensor Status")}:
                            </div>
                            <div style="font-size: 13px; color: var(--secondary-text-color);">
                              State: <strong>${o.states[e.sensor_entity].state}</strong>
                            </div>
                          </div>
                        `:""}
                  `)}
              </div>
            `:r.qy`
              <div style="margin-top: 16px;">
                ${this.renderConditionalFieldsGroup((0,g.kg)("editor.sports.espn_config",a,"ESPN Configuration"),r.qy`
                    <!-- League Selection -->
                    ${this.renderFieldSection((0,g.kg)("editor.sports.league",a,"League"),(0,g.kg)("editor.sports.league_desc",a,"Select the sports league"),o,{league:e.league||"nfl"},[this.selectField("league",i.map(e=>({value:e.value,label:e.label})))],e=>{t({league:e.detail.value.league,team_id:"",team_name:""}),this._loadTeamsForLeague(e.detail.value.league),this.triggerPreviewUpdate(!0)})}

                    <!-- Team Selection -->
                    ${this.renderTeamSelector(e,o,t,a)}
                  `)}
              </div>
            `}
      </div>
    `}renderTeamSelector(e,o,t,a){var i,s;const n=e.league||"nfl",l=this._teams.get(n)||[];0===l.length&&this._loadTeamsForLeague(n);const d=l.map(e=>({value:e.id,label:e.name}));return e.team_id&&e.team_name&&!d.find(o=>o.value===e.team_id)&&d.unshift({value:e.team_id,label:e.team_name}),r.qy`
      <div style="margin-top: 16px;">
        ${this.renderFieldSection((0,g.kg)("editor.sports.team",a,"Team"),(0,g.kg)("editor.sports.team_desc",a,"Select your favorite team"),o,{team_id:e.team_id||""},[this.selectField("team_id",d.length>0?d:[{value:"",label:"Loading teams..."}])],e=>{const o=e.detail.value.team_id,r=l.find(e=>e.id===o);t({team_id:o,team_name:(null==r?void 0:r.name)||""}),this.triggerPreviewUpdate(!0)})}

        ${e.team_id&&e.team_name?r.qy`
              <div style="margin-top: 12px; padding: 12px; background: rgba(var(--rgb-primary-color), 0.1); border-radius: var(--uc-r-6, 6px); display: flex; align-items: center; gap: 12px;">
                ${(null===(i=l.find(o=>o.id===e.team_id))||void 0===i?void 0:i.logo)?r.qy`<img src="${null===(s=l.find(o=>o.id===e.team_id))||void 0===s?void 0:s.logo}" style="width: 32px; height: 32px; object-fit: contain;" />`:""}
                <div style="font-weight: 600;">${e.team_name}</div>
              </div>
            `:""}
      </div>
    `}async _loadTeamsForLeague(e){if(!this._teams.has(e))try{const o=await p.getTeams(e);this._teams.set(e,o.map(e=>({id:e.id,name:e.name,logo:e.logo}))),this.triggerPreviewUpdate()}catch(e){console.error("Sports module: Error loading teams:",e)}}renderDisplaySettingsSection(e,o,t,a){return r.qy`
      <div class="settings-section" style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 16px;">
        <div class="section-title" style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 16px;">
          ${(0,g.kg)("editor.sports.display_settings",a,"DISPLAY SETTINGS")}
        </div>

        <!-- Display Style -->
        ${this.renderFieldSection((0,g.kg)("editor.sports.display_style",a,"Display Style"),(0,g.kg)("editor.sports.display_style_desc",a,"Choose how to display the game information"),o,{display_style:e.display_style||"scorecard"},[this.selectField("display_style",[{value:"scorecard",label:"Scorecard - Classic score display"},{value:"upcoming",label:"Upcoming - Next game info"},{value:"compact",label:"Compact - Single line ticker"},{value:"detailed",label:"Detailed - Full game info"},{value:"mini",label:"Mini - Small logo & score"},{value:"logo_bg",label:"Logo BG - Half-card with logo background"}])],e=>{t({display_style:e.detail.value.display_style}),setTimeout(()=>this.triggerPreviewUpdate(),50)})}

        <!-- Refresh Interval -->
        ${this.renderSliderField((0,g.kg)("editor.sports.refresh_interval",a,"Refresh Interval (minutes)"),(0,g.kg)("editor.sports.refresh_interval_desc",a,"How often to refresh the data (1-60 minutes)"),e.refresh_interval||5,5,1,60,1,e=>t({refresh_interval:e}),"min")}
      </div>
    `}renderElementVisibilitySection(e,o,t,a){const i=e.display_style||"scorecard",s={scorecard:["logos","names","records","score","time","venue","broadcast","status"],upcoming:["logos","names","time","venue","broadcast"],compact:["logos","names","score","status"],detailed:["logos","names","records","score","time","venue","broadcast","status","odds"],mini:["logos","score","time","status"],logo_bg:["logos","names","score","time","status"]},n=s[i]||s.scorecard,l=[{key:"logos",field:"show_team_logos",titleKey:"editor.sports.show_team_logos",title:"Team Logos",descKey:"editor.sports.show_team_logos_desc",desc:"Display team logos"},{key:"names",field:"show_team_names",titleKey:"editor.sports.show_team_names",title:"Team Names",descKey:"editor.sports.show_team_names_desc",desc:"Display team names"},{key:"records",field:"show_team_records",titleKey:"editor.sports.show_team_records",title:"Team Records",descKey:"editor.sports.show_team_records_desc",desc:"Display win-loss records"},{key:"score",field:"show_score",titleKey:"editor.sports.show_score",title:"Score",descKey:"editor.sports.show_score_desc",desc:"Display the game score"},{key:"time",field:"show_game_time",titleKey:"editor.sports.show_game_time",title:"Game Time",descKey:"editor.sports.show_game_time_desc",desc:"Display game date and time"},{key:"venue",field:"show_venue",titleKey:"editor.sports.show_venue",title:"Venue",descKey:"editor.sports.show_venue_desc",desc:"Display game venue/stadium"},{key:"broadcast",field:"show_broadcast",titleKey:"editor.sports.show_broadcast",title:"Broadcast Info",descKey:"editor.sports.show_broadcast_desc",desc:"Display TV/streaming channel"},{key:"status",field:"show_status_detail",titleKey:"editor.sports.show_status_detail",title:"Status Details",descKey:"editor.sports.show_status_detail_desc",desc:"Display quarter/period/inning info"},{key:"odds",field:"show_odds",titleKey:"editor.sports.show_odds",title:"Betting Odds",descKey:"editor.sports.show_odds_desc",desc:"Display spread and over/under"}].filter(e=>n.includes(e.key));return r.qy`
      <div class="settings-section" style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 16px;">
        <div class="section-title" style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 16px;">
          ${(0,g.kg)("editor.sports.element_visibility",a,"ELEMENT VISIBILITY")}
        </div>
        <div class="section-description" style="font-size: 13px; color: var(--secondary-text-color); margin-bottom: 16px;">
          ${(0,g.kg)("editor.sports.element_visibility_desc",a,"Choose which elements to show in the display")}
          <span style="display: block; margin-top: 4px; font-style: italic; opacity: 0.8;">
            Showing options for: <strong>${i.charAt(0).toUpperCase()+i.slice(1)}</strong> style
          </span>
        </div>
        
        <!-- Data availability note -->
        <div style="background: rgba(var(--rgb-primary-color), 0.1); border-left: 3px solid var(--primary-color); padding: 8px 12px; margin-bottom: 16px; border-radius: 0 var(--uc-r-4, 4px) var(--uc-r-4, 4px) 0; font-size: 12px; color: var(--secondary-text-color);">
          <ha-icon icon="mdi:information-outline" style="--mdi-icon-size: 14px; margin-right: 4px; vertical-align: middle;"></ha-icon>
          <span style="vertical-align: middle;">Some data (records, broadcast, odds) may not be available for all leagues or games depending on the data source.</span>
        </div>

        ${this.renderSettingsSection("","",l.map(r=>({title:(0,g.kg)(r.titleKey,a,r.title),description:(0,g.kg)(r.descKey,a,r.desc),hass:o,data:{[r.field]:e[r.field]},schema:[this.booleanField(r.field)],onChange:e=>{t({[r.field]:e.detail.value[r.field]}),setTimeout(()=>this.triggerPreviewUpdate(),50)}})))}
      </div>
    `}renderStylingSection(e,o,t,a){const i=e.display_style||"scorecard",s={scorecard:["logo","score","name","detail"],upcoming:["logo","name","detail"],compact:["logo","score","name"],detailed:["logo","score","name","detail"],mini:["logo","score"],logo_bg:["logo","score","name"]},n=s[i]||s.scorecard,l=n.includes("score"),d=n.includes("name"),c=n.includes("detail");return r.qy`
      <div class="settings-section" style="background: var(--secondary-background-color); border-radius: var(--uc-r-8, 8px); padding: 16px; margin-bottom: 16px;">
        <div class="section-title" style="font-size: 18px; font-weight: 700; text-transform: uppercase; color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color)); margin-bottom: 16px;">
          ${(0,g.kg)("editor.sports.styling",a,"STYLING")}
        </div>

        <!-- Use Team Colors -->
        ${this.renderSettingsSection("","",[{title:(0,g.kg)("editor.sports.use_team_colors",a,"Use Team Colors"),description:(0,g.kg)("editor.sports.use_team_colors_desc",a,"Automatically apply team brand colors"),hass:o,data:{use_team_colors:e.use_team_colors},schema:[this.booleanField("use_team_colors")],onChange:e=>{t({use_team_colors:e.detail.value.use_team_colors}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}])}

        <!-- Text Color Override -->
        <div style="margin-top: 16px;">
          <div class="field-title" style="font-size: 14px; font-weight: 600; margin-bottom: 4px;">
            ${(0,g.kg)("editor.sports.text_color",a,"Text Color")}
          </div>
          <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 8px;">
            ${(0,g.kg)("editor.sports.text_color_desc",a,"Override the default text color for better readability")}
          </div>
          <ultra-color-picker
            .value=${e.text_color||""}
            .defaultValue=${""}
            .hass=${o}
            @value-changed=${e=>{t({text_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
          ></ultra-color-picker>
        </div>

        <!-- Status Colors -->
        <div style="margin-top: 16px;">
          <div class="field-title" style="font-size: 14px; font-weight: 600; margin-bottom: 12px;">
            ${(0,g.kg)("editor.sports.status_colors",a,"Status Colors")}
          </div>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px;">
            <div>
              <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px;">
                ${(0,g.kg)("editor.sports.in_progress_color",a,"Live/In Progress")}
              </div>
              <ultra-color-picker
                .value=${e.in_progress_color||"#ff9800"}
                .defaultValue=${"#ff9800"}
                .hass=${o}
                @value-changed=${e=>{t({in_progress_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
              ></ultra-color-picker>
            </div>
            <div>
              <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px;">
                ${(0,g.kg)("editor.sports.scheduled_color",a,"Scheduled")}
              </div>
              <ultra-color-picker
                .value=${e.scheduled_color||"var(--primary-text-color)"}
                .defaultValue=${"var(--primary-text-color)"}
                .hass=${o}
                @value-changed=${e=>{t({scheduled_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
              ></ultra-color-picker>
            </div>
            <div>
              <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px;">
                ${(0,g.kg)("editor.sports.win_color",a,"Win")}
              </div>
              <ultra-color-picker
                .value=${e.win_color||"#4caf50"}
                .defaultValue=${"#4caf50"}
                .hass=${o}
                @value-changed=${e=>{t({win_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
              ></ultra-color-picker>
            </div>
            <div>
              <div style="font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px;">
                ${(0,g.kg)("editor.sports.loss_color",a,"Loss")}
              </div>
              <ultra-color-picker
                .value=${e.loss_color||"#f44336"}
                .defaultValue=${"#f44336"}
                .hass=${o}
                @value-changed=${e=>{t({loss_color:e.detail.value}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}
              ></ultra-color-picker>
            </div>
          </div>
        </div>

        <!-- Size Controls - Conditional per style -->
        <div style="margin-top: 24px;">
          <div class="section-title" style="font-size: 16px; margin-bottom: 16px;">
            ${(0,g.kg)("editor.sports.size_controls",a,"SIZE CONTROLS")}
            <span style="font-weight: 400; font-size: 12px; color: var(--secondary-text-color); margin-left: 8px;">
              (${i.charAt(0).toUpperCase()+i.slice(1)} style)
            </span>
          </div>
          
          <!-- Logo Size - Always available -->
          ${this.renderSliderField((0,g.kg)("editor.sports.logo_size",a,"Logo Size"),(0,g.kg)("editor.sports.logo_size_desc",a,"Size of team logos in pixels"),(()=>{const o=e.logo_size;return"string"==typeof o?parseInt(o)||("mini"===i?32:"compact"===i?20:"detailed"===i?56:48):"number"==typeof o?o:"mini"===i?32:"compact"===i?20:"detailed"===i?56:48})(),"mini"===i?32:"compact"===i?20:"detailed"===i?56:48,16,96,1,e=>{t({logo_size:`${e}px`}),this.triggerPreviewUpdate()},"px")}

          <!-- Score Font Size - Conditional -->
          ${l?this.renderSliderField((0,g.kg)("editor.sports.score_font_size",a,"Score Font Size"),(0,g.kg)("editor.sports.score_font_size_desc",a,"Size of score text in pixels"),(()=>{const o=e.score_font_size,t="mini"===i?16:"compact"===i?14:"detailed"===i?36:32;return"string"==typeof o?parseInt(o)||t:"number"==typeof o?o:t})(),"mini"===i?16:"compact"===i?14:"detailed"===i?36:32,12,64,1,e=>{t({score_font_size:`${e}px`}),this.triggerPreviewUpdate()},"px"):""}

          <!-- Team Name Font Size - Conditional -->
          ${d?this.renderSliderField((0,g.kg)("editor.sports.team_name_font_size",a,"Team Name Font Size"),(0,g.kg)("editor.sports.team_name_font_size_desc",a,"Size of team name text in pixels"),(()=>{const o=e.team_name_font_size,t="detailed"===i?15:"compact"===i?14:16;return"string"==typeof o?parseInt(o)||t:"number"==typeof o?o:t})(),"detailed"===i?15:"compact"===i?14:16,10,32,1,e=>{t({team_name_font_size:`${e}px`}),this.triggerPreviewUpdate()},"px"):""}

          <!-- Detail Font Size - Conditional -->
          ${c?this.renderSliderField((0,g.kg)("editor.sports.detail_font_size",a,"Detail Font Size"),(0,g.kg)("editor.sports.detail_font_size_desc",a,"Size of detail text (records, venue, etc.) in pixels"),(()=>{const o=e.detail_font_size;return"string"==typeof o?parseInt(o)||12:"number"==typeof o?o:12})(),12,8,20,1,e=>{t({detail_font_size:`${e}px`}),this.triggerPreviewUpdate()},"px"):""}
        </div>

        <!-- Logo BG Style Options - Only shown for logo_bg style -->
        ${"logo_bg"===i?r.qy`
              <div style="margin-top: 24px;">
                <div class="section-title" style="font-size: 16px; margin-bottom: 16px;">
                  ${(0,g.kg)("editor.sports.logo_bg_options",a,"BACKGROUND LOGO OPTIONS")}
                </div>
                
                <!-- Show Logo Background Toggle -->
                ${this.renderSettingsSection("","",[{title:(0,g.kg)("editor.sports.show_logo_background",a,"Show Background Logos"),description:(0,g.kg)("editor.sports.show_logo_background_desc",a,"Display subtle watermark logos in the background"),hass:o,data:{show_logo_background:!1!==e.show_logo_background},schema:[this.booleanField("show_logo_background")],onChange:e=>{t({show_logo_background:e.detail.value.show_logo_background}),setTimeout(()=>this.triggerPreviewUpdate(),50)}}])}

                ${!1!==e.show_logo_background?r.qy`
                      <div style="margin-top: 16px;">
                        ${this.renderSliderField((0,g.kg)("editor.sports.logo_background_size",a,"Background Logo Size"),(0,g.kg)("editor.sports.logo_background_size_desc",a,"Size of the watermark logos in the background"),(()=>{const o=e.logo_background_size;return"string"==typeof o?parseInt(o)||80:"number"==typeof o?o:80})(),80,40,150,1,e=>{t({logo_background_size:`${e}px`}),this.triggerPreviewUpdate()},"px")}
                      </div>
                      <div style="margin-top: 16px;">
                        ${this.renderSliderField((0,g.kg)("editor.sports.logo_background_opacity",a,"Background Logo Opacity"),(0,g.kg)("editor.sports.logo_background_opacity_desc",a,"Transparency of the watermark logos (1-20%)"),e.logo_background_opacity||8,8,1,20,1,e=>{t({logo_background_opacity:e}),this.triggerPreviewUpdate()},"%")}
                      </div>
                    `:""}
              </div>
            `:""}
      </div>
    `}getEditorStyles(){return"\n      .settings-section {\n        margin-bottom: 16px;\n      }\n      .section-title {\n        font-size: 18px;\n        font-weight: 700;\n        text-transform: uppercase;\n        color: var(--uc-primary-ink, var(--primary-color));\n        color: color-mix(in srgb, var(--primary-color) 60%, var(--primary-text-color));\n        margin-bottom: 16px;\n      }\n      .section-description {\n        font-size: 13px;\n        color: var(--secondary-text-color);\n        margin-bottom: 16px;\n      }\n      .field-title {\n        font-size: 14px;\n        font-weight: 600;\n        margin-bottom: 4px;\n      }\n      .field-description {\n        font-size: 12px;\n        color: var(--secondary-text-color);\n        margin-bottom: 8px;\n      }\n      .conditional-fields-group {\n        margin-top: 16px;\n        border-left: 4px solid var(--primary-color);\n        background: rgba(var(--rgb-primary-color), 0.08);\n        border-radius: 0 var(--uc-r-8, 8px) var(--uc-r-8, 8px) 0;\n        padding: 16px;\n      }\n      /* Slider control styles */\n      .gap-control-container {\n        display: flex;\n        align-items: center;\n        gap: 12px;\n      }\n      .gap-slider {\n        flex: 1;\n        height: 6px;\n        background: var(--divider-color);\n        border-radius: var(--uc-r-3, 3px);\n        outline: none;\n        appearance: none;\n        -webkit-appearance: none;\n        cursor: pointer;\n        transition: all 0.2s ease;\n      }\n      .gap-slider:focus-visible {\n        outline: 2px solid var(--primary-color);\n        outline-offset: 2px;\n      }\n      .gap-slider::-webkit-slider-thumb {\n        appearance: none;\n        -webkit-appearance: none;\n        width: 20px;\n        height: 20px;\n        background: var(--primary-color);\n        border-radius: 50%;\n        cursor: pointer;\n        transition: all 0.2s ease;\n        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n      }\n      .gap-slider::-moz-range-thumb {\n        width: 20px;\n        height: 20px;\n        background: var(--primary-color);\n        border-radius: 50%;\n        cursor: pointer;\n        border: none;\n        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);\n      }\n      .gap-slider:hover {\n        background: var(--primary-color);\n        opacity: 0.7;\n      }\n      .gap-slider:hover::-webkit-slider-thumb {\n        transform: scale(1.1);\n      }\n      .gap-slider:hover::-moz-range-thumb {\n        transform: scale(1.1);\n      }\n      .gap-input {\n        width: 56px !important;\n        max-width: 56px !important;\n        min-width: 56px !important;\n        padding: 4px 6px !important;\n        border: 1px solid var(--divider-color);\n        border-radius: var(--uc-r-4, 4px);\n        background: var(--secondary-background-color);\n        color: var(--primary-text-color);\n        font-size: 13px;\n        text-align: center;\n        transition: all 0.2s ease;\n        flex-shrink: 0;\n        box-sizing: border-box;\n      }\n      .gap-input:focus {\n        outline: none;\n        border-color: var(--primary-color);\n        box-shadow: 0 0 0 2px rgba(var(--rgb-primary-color), 0.2);\n      }\n      .reset-btn {\n        width: 36px;\n        height: 36px;\n        padding: 0;\n        border: 1px solid var(--divider-color);\n        border-radius: var(--uc-r-4, 4px);\n        background: var(--secondary-background-color);\n        color: var(--primary-text-color);\n        cursor: pointer;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        transition: all 0.2s ease;\n        flex-shrink: 0;\n      }\n      .reset-btn:hover {\n        background: var(--primary-color);\n        color: var(--text-primary-color);\n        border-color: var(--primary-color);\n      }\n      .reset-btn ha-icon {\n        font-size: 16px;\n      }\n    "}renderPreview(e,o,t,a){var i,n;const l=e,d=l,c=l.design||{},p=s.xd.checkIntegrationAuth(o);if("pro"!==(null===(i=null==p?void 0:p.subscription)||void 0===i?void 0:i.tier)||"active"!==(null===(n=null==p?void 0:p.subscription)||void 0===n?void 0:n.status))return this.renderLockedPreview();const g=`${l.data_source}_${l.league}_${l.team_id}_${l.sensor_entity}`,u=this._getState(g);if(this._fetchDataIfNeeded(l,o,g),u.loading)return this.renderLoadingState();if(this._currentGameData=u.gameData,this._currentError=u.error,this._currentLoading=u.loading,u.gameData&&!u.loading){const e=m.isLive(u.gameData.status);this._setupAutoRefresh(l,g,e)}else u.loading||u.fetchInProgress||!l.team_id||this._setupAutoRefresh(l,g,!1);const h={background_color:d.background_color||c.background_color,background_image:d.background_image||c.background_image,background_image_type:d.background_image_type||c.background_image_type,background_image_entity:d.background_image_entity||c.background_image_entity,background_image_upload:d.background_image_upload||c.background_image_upload,background_image_url:d.background_image_url||c.background_image_url,background_size:d.background_size||c.background_size,background_position:d.background_position||c.background_position,background_repeat:d.background_repeat||c.background_repeat,padding_top:void 0!==c.padding_top?c.padding_top:d.padding_top,padding_bottom:void 0!==c.padding_bottom?c.padding_bottom:d.padding_bottom,padding_left:void 0!==c.padding_left?c.padding_left:d.padding_left,padding_right:void 0!==c.padding_right?c.padding_right:d.padding_right,margin_top:void 0!==c.margin_top?c.margin_top:d.margin_top,margin_bottom:void 0!==c.margin_bottom?c.margin_bottom:d.margin_bottom,margin_left:void 0!==c.margin_left?c.margin_left:d.margin_left,margin_right:void 0!==c.margin_right?c.margin_right:d.margin_right,border_style:d.border_style||c.border_style,border_width:d.border_width||c.border_width,border_color:d.border_color||c.border_color,border_radius:d.border_radius||c.border_radius,box_shadow_h:d.box_shadow_h||c.box_shadow_h,box_shadow_v:d.box_shadow_v||c.box_shadow_v,box_shadow_blur:d.box_shadow_blur||c.box_shadow_blur,box_shadow_spread:d.box_shadow_spread||c.box_shadow_spread,box_shadow_color:d.box_shadow_color||c.box_shadow_color,width:d.width||c.width,height:d.height||c.height,min_width:d.min_width||c.min_width,min_height:d.min_height||c.min_height,max_width:d.max_width||c.max_width,max_height:d.max_height||c.max_height,overflow:d.overflow||c.overflow,backdrop_filter:d.backdrop_filter||c.backdrop_filter,background_filter:d.background_filter||c.background_filter},_=h.background_filter&&"none"!==h.background_filter,v=this.getBackgroundImageCSS(h,o),y={padding:h.padding_top||h.padding_bottom||h.padding_left||h.padding_right?`${this.addPixelUnit(h.padding_top)||"0px"} ${this.addPixelUnit(h.padding_right)||"0px"} ${this.addPixelUnit(h.padding_bottom)||"0px"} ${this.addPixelUnit(h.padding_left)||"0px"}`:"0",margin:h.margin_top||h.margin_bottom||h.margin_left||h.margin_right?`${this.addPixelUnit(h.margin_top)||"0px"} ${this.addPixelUnit(h.margin_right)||"0px"} ${this.addPixelUnit(h.margin_bottom)||"0px"} ${this.addPixelUnit(h.margin_left)||"0px"}`:"0",background:_?"transparent":h.background_color||"var(--uc-pane-bg, var(--card-background-color, var(--ha-card-background)))",backgroundImage:_?"none":v,backgroundSize:_?"auto":h.background_size||"cover",backgroundPosition:_?"center":h.background_position||"center",backgroundRepeat:_?"repeat":h.background_repeat||"no-repeat",backdropFilter:h.backdrop_filter||"none",border:h.border_style&&"none"!==h.border_style?`${this.addPixelUnit(h.border_width)||"1px"} ${h.border_style} ${h.border_color||"var(--divider-color)"}`:"none",borderRadius:this.addPixelUnit(h.border_radius)||"8px",boxShadow:h.box_shadow_h||h.box_shadow_v||h.box_shadow_blur?`${h.box_shadow_h||"0px"} ${h.box_shadow_v||"0px"} ${h.box_shadow_blur||"0px"} ${h.box_shadow_spread||"0px"} ${h.box_shadow_color||"rgba(0,0,0,0.2)"}`:"none",width:h.width||"auto",height:h.height||"auto",minWidth:h.min_width||"auto",minHeight:h.min_height||"auto",maxWidth:h.max_width||"none",maxHeight:h.max_height||"none",overflow:_?"hidden":h.overflow||"visible"};let f;switch(_&&(y["--bg-image"]=v,y["--bg-color"]=h.background_color||"var(--uc-pane-bg, var(--card-background-color, var(--ha-card-background)))",y["--bg-size"]=h.background_size||"cover",y["--bg-position"]=h.background_position||"center",y["--bg-repeat"]=h.background_repeat||"no-repeat",y["--bg-filter"]=h.background_filter,y.position="relative",y.isolation="isolate"),l.display_style){case"upcoming":f=this.renderUpcomingStyle(l,o);break;case"compact":f=this.renderCompactStyle(l,o);break;case"detailed":f=this.renderDetailedStyle(l,o);break;case"mini":f=this.renderMiniStyle(l,o);break;case"logo_bg":f=this.renderLogoBgStyle(l,o);break;default:f=this.renderScorecardStyle(l,o)}const b=this.getHoverEffectClass(e),x=this.buildStyleString(this.buildDesignStyles(e,o)),w=_?"has-background-filter":"";return this.wrapWithAnimation(r.qy`
      <style>
        /* Background filter support - use pseudo-element to avoid blurring content */
        .sports-module-container.has-background-filter {
          position: relative;
          isolation: isolate;
        }
        .sports-module-container.has-background-filter::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-color);
          background-image: var(--bg-image);
          background-size: var(--bg-size);
          background-position: var(--bg-position);
          background-repeat: var(--bg-repeat);
          filter: var(--bg-filter);
          border-radius: inherit;
          z-index: -1;
          pointer-events: none;
        }
      </style>
      <div class="sports-module-container ${w} ${b}" style="${x}">
        ${f}
      </div>
    `,e,o)}getBackgroundImageCSS(e,o){var t;const r=e.background_image_type,a=e.background_image,i=e.background_image_entity,s=e.background_image_upload,n=e.background_image_url;if(!r||"none"===r)return"none";switch(r){case"upload":{const e=s||a;if(e)return`url("${(0,h.VG)(o,e)}")`;break}case"url":{const e=n||a;if(e)return`url("${e}")`;break}case"entity":if(i&&o.states[i]){const e=o.states[i],r=(null===(t=e.attributes)||void 0===t?void 0:t.entity_picture)||e.state;if(r&&"unknown"!==r&&"unavailable"!==r)return`url("${r}")`}}return"none"}styleObjectToCssSkippingDefaults(e){return Object.entries(e).filter(([e,o])=>{if(null==o)return!1;if(!e.startsWith("--")){if("padding"===e&&"0"===o)return!1;if("margin"===e&&"0"===o)return!1;if("border"===e&&"none"===o)return!1;if("boxShadow"===e&&"none"===o)return!1;if("backgroundImage"===e&&"none"===o)return!1;if("backdropFilter"===e&&"none"===o)return!1}return!0}).map(([e,o])=>e.startsWith("--")?`${e}: ${o}`:`${e.replace(/([A-Z])/g,"-$1").toLowerCase()}: ${o}`).join("; ")}renderLockedPreview(){return r.qy`
      <div data-uc-role="pane" style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: var(--uc-pane-bg, var(--secondary-background-color));
        border-radius: var(--uc-r-8, 8px);
        text-align: center;
      ">
        <ha-icon icon="mdi:lock" style="color: var(--uc-primary-ink, var(--primary-color)); --mdi-icon-size: 32px; margin-bottom: 8px;"></ha-icon>
        <div style="font-size: 14px; font-weight: 600;">Pro Feature</div>
        <div style="font-size: 12px; color: var(--secondary-text-color);">Upgrade to view sports scores</div>
      </div>
    `}async _fetchDataIfNeeded(e,o,t){const r=60*(e.refresh_interval||5)*1e3,a=Date.now(),i=this._getState(t);if(!(i.lastFetch>0&&a-i.lastFetch<r||i.fetchInProgress)){i.fetchInProgress=!0,i.loading=!0,i.error=null;try{const t=await p.getGameData(o,e.data_source,e.sensor_entity,e.league,e.team_id);i.gameData=t,i.lastFetch=Date.now(),i.loading=!1,i.fetchInProgress=!1,this.triggerPreviewUpdate(!0)}catch(e){i.error=e.message||"Failed to fetch data",i.lastFetch=Date.now(),i.loading=!1,i.fetchInProgress=!1,this.triggerPreviewUpdate(!0)}}}renderScorecardStyle(e,o){const t=this._currentGameData,a=e.logo_size||"48px",i=e.score_font_size||"32px",s=e.team_name_font_size||"16px",n=e.text_color||"var(--secondary-text-color)";if(this._currentLoading)return this.renderLoadingState();if(this._currentError||!t)return this.renderNoDataState(e);const l=m.isLive(t.status),d=l?e.in_progress_color||"#ff9800":"final"===t.status?n:e.scheduled_color||"var(--primary-text-color)",c=e.use_team_colors&&t.homeTeam.color?t.homeTeam.color:"inherit",p=e.use_team_colors&&t.awayTeam.color?t.awayTeam.color:"inherit";return r.qy`
      <style>
        .sports-scorecard {
          padding: 16px;
          border-radius: inherit;
          background: transparent;
        }
        .sports-scorecard .teams-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        .sports-scorecard .team {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
        }
        .sports-scorecard .team-logo {
          width: ${a};
          height: ${a};
          object-fit: contain;
          margin-bottom: 8px;
        }
        .sports-scorecard .team-name {
          font-size: ${s};
          font-weight: 600;
          margin-bottom: 4px;
        }
        .sports-scorecard .team-record {
          font-size: 12px;
          color: ${n};
        }
        .sports-scorecard .score-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 16px;
        }
        .sports-scorecard .score {
          font-size: ${i};
          font-weight: 700;
        }
        .sports-scorecard .status {
          font-size: 12px;
          font-weight: 600;
          margin-top: 4px;
          text-transform: uppercase;
        }
        .sports-scorecard .game-info {
          text-align: center;
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid var(--divider-color);
          font-size: 12px;
          color: ${n};
        }
        .live-indicator {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .live-dot {
          width: 8px;
          height: 8px;
          background: ${e.in_progress_color||"#ff9800"};
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      </style>

      <div class="sports-scorecard" data-uc-role="pane">
        <div class="teams-container">
          <!-- Away Team -->
          <div class="team">
            ${e.show_team_logos&&t.awayTeam.logo?r.qy`<img class="team-logo" src="${t.awayTeam.logo}" alt="${t.awayTeam.name}" />`:""}
            ${e.show_team_names?r.qy`<div class="team-name" style="color: ${_(p)}">${t.awayTeam.abbreviation||t.awayTeam.name}</div>`:""}
            ${e.show_team_records&&t.awayTeam.record?r.qy`<div class="team-record">${t.awayTeam.record}</div>`:""}
          </div>

          <!-- Score -->
          <div class="score-container">
            ${e.show_score&&this._hasValidScore(t.awayTeam.score,t.homeTeam.score)?r.qy`<div class="score">${this._formatScore(t.awayTeam.score)} - ${this._formatScore(t.homeTeam.score)}</div>`:r.qy`<div class="score" style="font-size: 16px;">vs</div>`}
            ${e.show_status_detail?r.qy`
                  <div class="status" style="color: ${(0,u.Pw)(d)}">
                    ${l?r.qy`<span class="live-indicator"><span class="live-dot"></span> ${m.getStatusText(t.status,t.statusDetail)}</span>`:m.getStatusText(t.status,t.statusDetail)}
                  </div>
                `:""}
          </div>

          <!-- Home Team -->
          <div class="team">
            ${e.show_team_logos&&t.homeTeam.logo?r.qy`<img class="team-logo" src="${t.homeTeam.logo}" alt="${t.homeTeam.name}" />`:""}
            ${e.show_team_names?r.qy`<div class="team-name" style="color: ${_(c)}">${t.homeTeam.abbreviation||t.homeTeam.name}</div>`:""}
            ${e.show_team_records&&t.homeTeam.record?r.qy`<div class="team-record">${t.homeTeam.record}</div>`:""}
          </div>
        </div>

        ${e.show_game_time||e.show_venue||e.show_broadcast?r.qy`
              <div class="game-info">
                ${e.show_game_time&&t.gameTime?r.qy`<div>${m.formatGameTime(t.gameTime)}</div>`:""}
                ${e.show_venue&&t.venue?r.qy`<div>${t.venue}</div>`:""}
                ${e.show_broadcast&&t.broadcast?r.qy`<div>📺 ${t.broadcast}</div>`:""}
              </div>
            `:""}
      </div>
    `}renderUpcomingStyle(e,o){const t=this._currentGameData,a=e.logo_size||"48px",i=e.team_name_font_size||"16px",s=e.detail_font_size||"12px",n=e.text_color||"var(--secondary-text-color)";return this._currentLoading?this.renderLoadingState():this._currentError||!t?this.renderNoDataState(e):r.qy`
      <style>
        .sports-upcoming {
          padding: 16px;
          border-radius: inherit;
          background: transparent;
        }
        .sports-upcoming .matchup {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-bottom: 12px;
        }
        .sports-upcoming .team-logo {
          width: ${a};
          height: ${a};
          object-fit: contain;
        }
        .sports-upcoming .vs {
          font-size: calc(${i} * 1.25);
          font-weight: 700;
          color: ${n};
        }
        .sports-upcoming .game-time {
          text-align: center;
          font-size: calc(${i} * 1.125);
          font-weight: 600;
          color: ${e.scheduled_color||"var(--primary-color)"};
          margin-bottom: 8px;
        }
        .sports-upcoming .details {
          text-align: center;
          font-size: ${s};
          color: ${n};
        }
        .sports-upcoming .team-name-abbr {
          font-size: ${i};
          font-weight: 600;
          color: ${n};
        }
      </style>

      <div class="sports-upcoming">
        <div class="matchup">
          ${e.show_team_logos&&t.awayTeam.logo?r.qy`<img class="team-logo" src="${t.awayTeam.logo}" alt="${t.awayTeam.name}" />`:e.show_team_names?r.qy`<span class="team-name-abbr">${t.awayTeam.abbreviation}</span>`:""}
          <span class="vs">@</span>
          ${e.show_team_logos&&t.homeTeam.logo?r.qy`<img class="team-logo" src="${t.homeTeam.logo}" alt="${t.homeTeam.name}" />`:e.show_team_names?r.qy`<span class="team-name-abbr">${t.homeTeam.abbreviation}</span>`:""}
        </div>

        ${e.show_game_time&&t.gameTime?r.qy`<div class="game-time">${m.formatGameTime(t.gameTime)}</div>`:""}

        <div class="details">
          ${e.show_team_names?r.qy`<div>${t.awayTeam.name} at ${t.homeTeam.name}</div>`:""}
          ${e.show_venue&&t.venue?r.qy`<div>${t.venue}</div>`:""}
          ${e.show_broadcast&&t.broadcast?r.qy`<div>📺 ${t.broadcast}</div>`:""}
        </div>
      </div>
    `}renderCompactStyle(e,o){const t=this._currentGameData,a=e.logo_size||"20px",i=e.score_font_size||"14px",s=e.team_name_font_size||"14px",n=e.text_color||"var(--secondary-text-color)";if(this._currentLoading)return r.qy`<div style="padding: 8px; text-align: center; font-size: 12px;">Loading...</div>`;if(this._currentError||!t)return r.qy`<div style="padding: 8px; text-align: center; font-size: 12px; color: ${n};">No game data</div>`;const l=m.isLive(t.status),d=l?e.in_progress_color||"#ff9800":n;return r.qy`
      <style>
        .sports-compact {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 8px 12px;
          font-size: ${s};
        }
        .sports-compact .team-logo {
          width: ${a};
          height: ${a};
          object-fit: contain;
        }
        .sports-compact .score {
          font-size: ${i};
          font-weight: 700;
        }
        .sports-compact .status {
          font-size: 10px;
          text-transform: uppercase;
        }
      </style>

      <div class="sports-compact">
        ${e.show_team_logos&&t.awayTeam.logo?r.qy`<img class="team-logo" src="${t.awayTeam.logo}" />`:r.qy`<span>${t.awayTeam.abbreviation}</span>`}
        
        ${e.show_score&&this._hasValidScore(t.awayTeam.score,t.homeTeam.score)?r.qy`<span class="score">${this._formatScore(t.awayTeam.score)} - ${this._formatScore(t.homeTeam.score)}</span>`:r.qy`<span>vs</span>`}
        
        ${e.show_team_logos&&t.homeTeam.logo?r.qy`<img class="team-logo" src="${t.homeTeam.logo}" />`:r.qy`<span>${t.homeTeam.abbreviation}</span>`}
        
        ${l?r.qy`<span class="status" style="color: ${(0,u.Pw)(d)};">● LIVE</span>`:""}
      </div>
    `}renderDetailedStyle(e,o){var t,a;const i=this._currentGameData,s=e.logo_size||"56px",n=e.score_font_size||"36px",l=e.team_name_font_size||"15px",d=e.detail_font_size||"12px",p=e.text_color||"var(--secondary-text-color)";if(this._currentLoading)return this.renderLoadingState();if(this._currentError||!i)return this.renderNoDataState(e);const g=m.isLive(i.status),h="scheduled"===i.status,_="final"===i.status,v=this._hasValidScore(i.awayTeam.score,i.homeTeam.score);let y="var(--secondary-background-color)",f="var(--primary-text-color)",b="";if(g)y=e.in_progress_color||"#ff9800",f="white",b=`● ${i.statusDetail||"LIVE"}`;else if(_)y="var(--secondary-background-color)",f="var(--secondary-text-color)",b="FINAL";else if(h&&i.gameTime){const e=i.gameTime,o={month:"numeric",day:"numeric"},t={hour:"numeric",minute:"2-digit"};b=`${e.toLocaleDateString(void 0,o)} - ${e.toLocaleTimeString(void 0,t)}`}return r.qy`
      <style>
        .sports-detailed {
          padding: 20px;
          border-radius: inherit;
          background: transparent;
        }
        .sports-detailed .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--divider-color);
        }
        .sports-detailed .league-info {
          font-size: ${d};
          font-weight: 600;
          color: ${p};
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .sports-detailed .status-badge {
          padding: 6px 12px;
          border-radius: var(--uc-r-6, 6px);
          font-size: ${d};
          font-weight: 600;
        }
        .sports-detailed .matchup {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          margin-bottom: 20px;
        }
        .sports-detailed .team-block {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
          max-width: 140px;
        }
        .sports-detailed .team-logo {
          width: ${s};
          height: ${s};
          object-fit: contain;
          margin-bottom: 8px;
        }
        .sports-detailed .team-name {
          font-size: ${l};
          font-weight: 700;
          line-height: 1.2;
          margin-bottom: 4px;
        }
        .sports-detailed .team-record {
          font-size: ${d};
          color: ${p};
        }
        .sports-detailed .score-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-width: 100px;
        }
        .sports-detailed .score-display {
          font-size: ${n};
          font-weight: 700;
          letter-spacing: 2px;
        }
        .sports-detailed .score-vs {
          font-size: calc(${n} * 0.67);
          font-weight: 600;
          color: ${p};
        }
        .sports-detailed .live-indicator {
          font-size: ${d};
          font-weight: 600;
          color: ${(0,u.Pw)(e.in_progress_color||"#ff9800")};
          margin-top: 4px;
          animation: pulse 1.5s infinite;
        }
        .sports-detailed .game-info {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
          padding: 12px 16px;
          background: var(--secondary-background-color);
          border-radius: var(--uc-r-8, 8px);
          font-size: ${d};
        }
        .sports-detailed .info-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--primary-text-color);
        }
        .sports-detailed .info-item ha-icon {
          color: ${p};
          --mdi-icon-size: 16px;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      </style>

      <div class="sports-detailed">
        <div class="header">
          <span class="league-info">${c[i.league]||i.league.toUpperCase()}</span>
          ${b?r.qy`
            <span class="status-badge" style="background: ${y}; color: ${f};">
              ${b}
            </span>
          `:""}
        </div>

        <div class="matchup">
          <!-- Away Team -->
          <div class="team-block">
            ${e.show_team_logos&&i.awayTeam.logo?r.qy`<img class="team-logo" src="${i.awayTeam.logo}" alt="${i.awayTeam.name}" />`:""}
            ${e.show_team_names?r.qy`<div class="team-name">${i.awayTeam.name}</div>`:""}
            ${e.show_team_records&&i.awayTeam.record?r.qy`<div class="team-record">${i.awayTeam.record}</div>`:""}
          </div>

          <!-- Score / VS -->
          <div class="score-center">
            ${e.show_score&&v?r.qy`<div class="score-display">${this._formatScore(i.awayTeam.score)} - ${this._formatScore(i.homeTeam.score)}</div>`:r.qy`<div class="score-vs">VS</div>`}
            ${g&&i.clock?r.qy`<div class="live-indicator">● ${i.clock}</div>`:""}
          </div>

          <!-- Home Team -->
          <div class="team-block">
            ${e.show_team_logos&&i.homeTeam.logo?r.qy`<img class="team-logo" src="${i.homeTeam.logo}" alt="${i.homeTeam.name}" />`:""}
            ${e.show_team_names?r.qy`<div class="team-name">${i.homeTeam.name}</div>`:""}
            ${e.show_team_records&&i.homeTeam.record?r.qy`<div class="team-record">${i.homeTeam.record}</div>`:""}
          </div>
        </div>

        ${e.show_game_time&&i.gameTime&&!g&&!_||e.show_venue&&i.venue||e.show_broadcast&&i.broadcast||e.show_odds&&(null===(t=i.odds)||void 0===t?void 0:t.spread)?r.qy`
            <div class="game-info">
              ${e.show_game_time&&i.gameTime&&!g&&!_?r.qy`<div class="info-item"><ha-icon icon="mdi:calendar-clock"></ha-icon> ${m.formatGameTime(i.gameTime)}</div>`:""}
              ${e.show_venue&&i.venue?r.qy`<div class="info-item"><ha-icon icon="mdi:stadium"></ha-icon> ${i.venue}</div>`:""}
              ${e.show_broadcast&&i.broadcast?r.qy`<div class="info-item"><ha-icon icon="mdi:television"></ha-icon> ${i.broadcast}</div>`:""}
              ${e.show_odds&&(null===(a=i.odds)||void 0===a?void 0:a.spread)?r.qy`<div class="info-item"><ha-icon icon="mdi:chart-line"></ha-icon> ${i.odds.spread} ${i.odds.overUnder||""}</div>`:""}
            </div>
          `:""}
      </div>
    `}renderMiniStyle(e,o){const t=this._currentGameData,a=e.logo_size||"32px",i=e.score_font_size||"16px",s=e.text_color||"var(--secondary-text-color)";if(this._currentLoading)return r.qy`<div style="width: 80px; height: 80px; display: flex; align-items: center; justify-content: center;"><uc-spinner size="small"></uc-spinner></div>`;if(this._currentError||!t)return r.qy`<div style="width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; font-size: 10px; color: ${s};">No data</div>`;const n=m.isLive(t.status);return r.qy`
      <style>
        .sports-mini {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 8px;
          min-width: 80px;
          border-radius: inherit;
          background: transparent;
        }
        .sports-mini .logos {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 4px;
        }
        .sports-mini .team-logo {
          width: ${a};
          height: ${a};
          object-fit: contain;
        }
        .sports-mini .score {
          font-size: ${i};
          font-weight: 700;
        }
        .sports-mini .live-dot {
          width: 6px;
          height: 6px;
          background: ${e.in_progress_color||"#ff9800"};
          border-radius: 50%;
          margin-top: 4px;
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      </style>

      <div class="sports-mini">
        <div class="logos">
          ${t.awayTeam.logo?r.qy`<img class="team-logo" src="${t.awayTeam.logo}" />`:r.qy`<span style="font-size: 10px;">${t.awayTeam.abbreviation}</span>`}
          ${t.homeTeam.logo?r.qy`<img class="team-logo" src="${t.homeTeam.logo}" />`:r.qy`<span style="font-size: 10px;">${t.homeTeam.abbreviation}</span>`}
        </div>
        ${e.show_score&&this._hasValidScore(t.awayTeam.score,t.homeTeam.score)?r.qy`<div class="score">${this._formatScore(t.awayTeam.score)}-${this._formatScore(t.homeTeam.score)}</div>`:r.qy`<div style="font-size: 10px;">${m.formatGameTime(t.gameTime)}</div>`}
        ${n?r.qy`<div class="live-dot"></div>`:""}
      </div>
    `}renderLogoBgStyle(e,o){const t=this._currentGameData,a=e.logo_size||"40px",i=e.score_font_size||"18px",s=e.team_name_font_size||"11px",n=e.text_color||"var(--secondary-text-color)",l=!1!==e.show_logo_background,d=e.logo_background_size||"80px",c=(e.logo_background_opacity||8)/100;if(this._currentLoading)return r.qy`<div style="height: 80px; display: flex; align-items: center; justify-content: center;"><uc-spinner size="small"></uc-spinner></div>`;if(this._currentError||!t)return r.qy`
        <div style="height: 80px; display: flex; align-items: center; justify-content: center; font-size: 11px; color: var(--secondary-text-color);">
          ${e.team_id?"No game data":"Select a team"}
        </div>
      `;const p=m.isLive(t.status),g=this._hasValidScore(t.awayTeam.score,t.homeTeam.score),h=p?e.in_progress_color||"#ff9800":e.scheduled_color||"var(--primary-text-color)",v=e.use_team_colors&&t.homeTeam.color?t.homeTeam.color:"var(--primary-color)",y=e.use_team_colors&&t.awayTeam.color?t.awayTeam.color:"var(--primary-color)";return r.qy`
      <style>
        .sports-logo-bg {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          min-height: 60px;
          border-radius: inherit;
          background: transparent;
          overflow: hidden;
        }
        .sports-logo-bg .bg-logo {
          position: absolute;
          width: ${d};
          height: ${d};
          object-fit: contain;
          opacity: ${c};
          pointer-events: none;
          filter: grayscale(30%);
        }
        .sports-logo-bg .bg-logo-away {
          left: -10px;
          top: 50%;
          transform: translateY(-50%);
        }
        .sports-logo-bg .bg-logo-home {
          right: -10px;
          top: 50%;
          transform: translateY(-50%);
        }
        .sports-logo-bg .team-side {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          flex: 1;
          min-width: 0;
        }
        .sports-logo-bg .team-logo {
          width: ${a};
          height: ${a};
          object-fit: contain;
          margin-bottom: 4px;
          filter: drop-shadow(0 1px 2px rgba(0,0,0,0.15));
        }
        .sports-logo-bg .team-abbr {
          font-size: ${s};
          font-weight: 700;
          letter-spacing: 0.5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 100%;
        }
        .sports-logo-bg .center-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0 8px;
          min-width: 70px;
        }
        .sports-logo-bg .score-display {
          font-size: ${i};
          font-weight: 800;
          letter-spacing: 1px;
          line-height: 1.1;
        }
        .sports-logo-bg .vs-display {
          font-size: calc(${i} * 0.7);
          font-weight: 600;
          color: ${n};
        }
        .sports-logo-bg .status-line {
          font-size: 9px;
          font-weight: 600;
          text-transform: uppercase;
          margin-top: 2px;
          white-space: nowrap;
        }
        .sports-logo-bg .live-indicator {
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }
        .sports-logo-bg .live-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          animation: pulse-logo-bg 1.5s infinite;
        }
        .sports-logo-bg .game-time-line {
          font-size: 9px;
          color: ${n};
          margin-top: 2px;
          white-space: nowrap;
        }
        @keyframes pulse-logo-bg {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      </style>

      <div class="sports-logo-bg">
        <!-- Background logos for visual effect (conditional) -->
        ${l&&t.awayTeam.logo?r.qy`<img class="bg-logo bg-logo-away" src="${t.awayTeam.logo}" alt="" />`:""}
        ${l&&t.homeTeam.logo?r.qy`<img class="bg-logo bg-logo-home" src="${t.homeTeam.logo}" alt="" />`:""}

        <!-- Away Team -->
        <div class="team-side">
          ${e.show_team_logos&&t.awayTeam.logo?r.qy`<img class="team-logo" src="${t.awayTeam.logo}" alt="${t.awayTeam.name}" />`:""}
          ${e.show_team_names?r.qy`<div class="team-abbr" style="color: ${e.use_team_colors&&y?_(y):"inherit"}">${t.awayTeam.abbreviation||t.awayTeam.name.substring(0,3).toUpperCase()}</div>`:""}
        </div>

        <!-- Center: Score or VS + Status -->
        <div class="center-content">
          ${e.show_score&&g?r.qy`<div class="score-display">${this._formatScore(t.awayTeam.score)} - ${this._formatScore(t.homeTeam.score)}</div>`:r.qy`<div class="vs-display">VS</div>`}
          
          ${e.show_status_detail?p?r.qy`
                  <div class="status-line" style="color: ${(0,u.Pw)(h)}">
                    <span class="live-indicator">
                      <span class="live-dot" style="background: ${h}"></span>
                      ${t.statusDetail||"LIVE"}
                    </span>
                  </div>
                `:"final"===t.status?r.qy`<div class="status-line" style="color: var(--secondary-text-color)">FINAL</div>`:e.show_game_time&&t.gameTime?r.qy`<div class="game-time-line">${m.formatGameTime(t.gameTime)}</div>`:"":e.show_game_time&&t.gameTime&&"scheduled"===t.status?r.qy`<div class="game-time-line">${m.formatGameTime(t.gameTime)}</div>`:""}
        </div>

        <!-- Home Team -->
        <div class="team-side">
          ${e.show_team_logos&&t.homeTeam.logo?r.qy`<img class="team-logo" src="${t.homeTeam.logo}" alt="${t.homeTeam.name}" />`:""}
          ${e.show_team_names?r.qy`<div class="team-abbr" style="color: ${e.use_team_colors&&v?_(v):"inherit"}">${t.homeTeam.abbreviation||t.homeTeam.name.substring(0,3).toUpperCase()}</div>`:""}
        </div>
      </div>
    `}renderLoadingState(){return r.qy`
      <div style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 32px;
        gap: 12px;
      ">
        <uc-spinner></uc-spinner>
        <div style="font-size: 12px; color: var(--secondary-text-color);">Loading sports data...</div>
      </div>
    `}renderNoDataState(e){const o="ha_sensor"!==e.data_source||e.sensor_entity?"espn_api"!==e.data_source||e.team_id?this._currentError||"No game data available":"Select a team":"Select a sensor entity";return r.qy`
      <div data-uc-role="pane" style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 24px;
        text-align: center;
        background: var(--uc-pane-bg, var(--secondary-background-color));
        border-radius: var(--uc-r-8, 8px);
      ">
        <ha-icon icon="mdi:scoreboard-outline" style="--mdi-icon-size: 32px; color: var(--secondary-text-color); margin-bottom: 8px;"></ha-icon>
        <div style="font-size: 14px; color: var(--secondary-text-color);">${o}</div>
      </div>
    `}_hasValidScore(e,o){const t=e=>null!=e&&!isNaN(e);return t(e)||t(o)}_formatScore(e,o="0"){return null==e||isNaN(e)?o:String(e)}validate(e){return super.validate(e)}getStyles(){return`\n      ${a.m.getSliderStyles()}\n      .sports-module-container {\n        width: 100%;\n      }\n    `}}},585(e,o,t){t.d(o,{KW:()=>_,MM:()=>a,Pw:()=>g,Rs:()=>m,Sw:()=>f,UF:()=>s,Z_:()=>d,c1:()=>l,c5:()=>n,e3:()=>y,ei:()=>v,gK:()=>x,nj:()=>u,pU:()=>i,s1:()=>b,tf:()=>h,uF:()=>c,uq:()=>p});var r=t(935);function a(e){return(null==e?void 0:e.entities)||{}}function i(e,o){var t;return(null===(t=a(e)[o])||void 0===t?void 0:t.platform)||""}function s(e,o){var t;if(!e||!o)return[];const r=a(e),i=null===(t=r[o])||void 0===t?void 0:t.device_id;return i?Object.keys(r).filter(t=>{var a,s;return t!==o&&(null===(a=r[t])||void 0===a?void 0:a.device_id)===i&&!!(null===(s=e.states)||void 0===s?void 0:s[t])}):[]}function n(e,o,t,r,i=[]){if(!e)return;const n=s(e,o).filter(e=>t.includes(e.split(".")[0]||"")),l=a(e);for(const e of r){const o=n.find(o=>{var t;const r=(null===(t=l[o])||void 0===t?void 0:t.translation_key)||"";return o.toLowerCase().includes(e)||r.toLowerCase().includes(e)});if(o)return o}if(i.length){const o=n.find(o=>{var t,r;return i.includes(String((null===(r=null===(t=e.states[o])||void 0===t?void 0:t.attributes)||void 0===r?void 0:r.device_class)||""))});if(o)return o}}function l(e,o){var t;if(!e||!o)return null;const r=null===(t=e.states)||void 0===t?void 0:t[o];return r&&"unavailable"!==r.state&&"unknown"!==r.state?r.state:null}function d(e,o){const t=l(e,o);if(null===t)return null;const r=Number(String(t).replace(",","."));return Number.isFinite(r)?r:null}function c(e,o){var t,r,a;return e&&o?String((null===(a=null===(r=null===(t=e.states)||void 0===t?void 0:t[o])||void 0===r?void 0:r.attributes)||void 0===a?void 0:a.unit_of_measurement)||""):""}function m(e,o){var t,r,a;const i=null===(a=null===(r=null===(t=null==e?void 0:e.states)||void 0===t?void 0:t[o])||void 0===r?void 0:r.attributes)||void 0===a?void 0:a.friendly_name;return"string"==typeof i&&i.trim()?i.trim():(o.split(".").pop()||o).replace(/_/g," ").replace(/\b\w/g,e=>e.toUpperCase())}function p(e,o=14){return e?/^#[0-9a-f]{6}$/i.test(e)?`${e}${Math.round(o/100*255).toString(16).padStart(2,"0")}`:`color-mix(in srgb, ${e} ${o}%, transparent)`:"transparent"}function g(e){return e?`color-mix(in srgb, ${e} calc(100% - var(--uc-ink-shade, 0%)), #000)`:e}function u(e,o){var t,r;if(null===e)return"var(--secondary-text-color)";const a=null!==(t=o.battery_threshold_low)&&void 0!==t?t:20,i=null!==(r=o.battery_threshold_medium)&&void 0!==r?r:50;return e<=a?o.battery_color_low||"#F44336":e<=i?o.battery_color_medium||"#FF9800":o.battery_color_high||"#4CAF50"}function h(e,o=!1){if(null===e)return"mdi:battery-unknown";const t=Math.max(10,Math.min(100,10*Math.round(e/10)));return o?t>=100?"mdi:battery-charging-100":`mdi:battery-charging-${t}`:t>=100?"mdi:battery":`mdi:battery-${t}`}function _(e,o,t=Date.now()){const a=Math.max(0,t-e),i=Math.floor(a/6e4);if(i<1)return(0,r.kg)("editor.uc_kit.just_now",o,"just now");if(i<60)return(0,r.kg)("editor.uc_kit.min_ago",o,"{n} min ago").replace("{n}",String(i));const s=Math.floor(i/60);if(s<24)return(0,r.kg)("editor.uc_kit.hours_ago",o,"{n} h ago").replace("{n}",String(s));const n=Math.floor(s/24);return(0,r.kg)("editor.uc_kit.days_ago",o,"{n} days ago").replace("{n}",String(n))}function v(e,o){var t,r;const a=String((null===(t=null==o?void 0:o.locale)||void 0===t?void 0:t.time_format)||"language"),i=(null===(r=null==o?void 0:o.locale)||void 0===r?void 0:r.language)||"en",s={hour:"numeric",minute:"2-digit"};"12"===a&&(s.hour12=!0),"24"===a&&(s.hour12=!1);try{return e.toLocaleTimeString(i,s)}catch(o){return e.toLocaleTimeString(void 0,s)}}function y(e){return`${e}_${Math.random().toString(36).slice(2,9)}`}function f(e,o){if(!o)return;const t=new CustomEvent("hass-more-info",{detail:{entityId:o},bubbles:!0,composed:!0});(e||window).dispatchEvent(t)}function b(e){return{accent:e.active_color||"var(--primary-color)",text:e.text_color||"var(--primary-text-color)",secondary:e.secondary_text_color||"var(--secondary-text-color)",bg:e.card_background_color||"var(--uc-pane-bg, var(--card-background-color))"}}function x(e,o="light"){const t=new CustomEvent("haptic",{detail:o,bubbles:!0,composed:!0});(e||window).dispatchEvent(t)}}};