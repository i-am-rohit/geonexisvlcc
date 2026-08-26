// Geonexis scene registry — same journey, cinematic depth.
const scenes = [
{id:'problem', title:'The Problem', notes:'Open dark. Disconnected tools scatter before the line lands. Do you know where your field team is right now?', render:()=>`
  <div class="scene-inner">
    <div class="chaos-field" id="chaosField">
      <div class="chaos-core" style="background-image:url('${presentationAssets.executiveField}')"><span>Where is the team?</span></div>
      ${['Phone Call','WhatsApp','Excel Sheet','Attendance','GPS Shot','Sales Report','Email Thread']
        .map((t,i)=>`<div class="chaos-chip" data-i="${i}">${t}</div>`).join('')}
    </div>
    <div class="eyebrow">The Field Reality</div>
    <div class="headline">Managing a Field Workforce Shouldn't Feel<br>This <span class="accent">Disconnected.</span></div>
    <div class="subhead">Attendance. Location. Retail Visits. Sales Conversations. Performance.<br>Everything lives somewhere else.</div>
  </div>`},

{id:'intro', title:'Introducing Geonexis', notes:'Globe resolves into the wordmark. Geonexis is an intelligent field workforce and sales execution platform.', render:()=>`
  ${sceneBg('heroAtmosphere')}
  <div class="scene-inner">
    <div class="logo-line"></div>
    <div class="eyebrow">Introducing</div>
    ${cobrandHTML('lg')}
    <div class="subhead" style="font-size:18px;color:var(--text);">Your Field Workforce. Connected.</div>
    <div class="tiny-label">From Field Execution to Business Intelligence.</div>
  </div>`},

{id:'meet-amit', title:'Meet Amit', notes:'Introduce Amit Verma as a real professional — Executive 360, not a stock persona.', render:()=>`
  ${sceneBg('executiveField')}
  <div class="scene-inner">
    <div class="eyebrow">Meet the Field Executive</div>
    <div class="profile-row">
      <div class="avatar-ring" style="background-image:url('${presentationAssets.executive}');background-size:cover;background-position:center;color:transparent;">AV</div>
      <div style="text-align:left;">
        <div class="headline" style="font-size:34px;">Amit Verma</div>
        <div class="subhead" style="margin:2px 0 0;">Field Sales Executive · South Delhi</div>
        <div class="tag-row">
          <div class="tagcard"><div class="k">Territory</div><div class="v">South Delhi Business</div></div>
          <div class="tagcard"><div class="k">Manager</div><div class="v">ASM · Neha Sharma</div></div>
          <div class="tagcard"><div class="k">Today's Assignment</div><div class="v">Jasola — Beat 01</div></div>
          <div class="tagcard"><div class="k">Score</div><div class="v">95 / 100</div></div>
        </div>
      </div>
    </div>
  </div>`},

{id:'login', title:'8:55 AM — Login', notes:'Every working day begins inside Geonexis. Same device, entire journey.', render:()=>`
  ${sceneBg('executiveField')}
  <div class="scene-inner split">
    ${phoneShell(`
      <div class="tiny-label">8:55 AM</div>
      <div class="greet">Good Morning, Amit</div>
      <div class="phone-row"><span>Attendance</span><span class="tiny-label">Pending</span></div>
      <div class="phone-row"><span>Today's Beat</span><span class="tiny-label">Jasola 01</span></div>
      <div class="phone-row"><span>Planned Visits</span><span class="tiny-label">8</span></div>
      <div class="phone-row"><span>Working Hours</span><span class="tiny-label">—</span></div>
      <div class="btn-solid">SIGN IN</div>
    `)}
    <div style="text-align:left;max-width:340px;">
      <div class="eyebrow">9 : 00 AM Workflow</div>
      <div class="headline" style="font-size:32px;">Every working day<br>begins <span class="accent">inside Geonexis.</span></div>
    </div>
  </div>`},

{id:'attendance', title:'9:00 AM — Smart Attendance', notes:'Face verification, then GPS verification, then present. Professional identity — never surveillance theatre.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">Smart Attendance</div>
    <div class="headline">Check-In</div>
    <div class="face-scan" id="faceScan">
      ${[[22,28],[70,30],[48,48],[30,62],[66,64]].map(([l,t])=>`<span style="position:absolute;left:${l}%;top:${t}%;width:5px;height:5px;border-radius:50%;background:var(--cyan);box-shadow:0 0 8px var(--cyan);"></span>`).join('')}
    </div>
    <div class="scan-progress" id="scanStatus">Scanning…</div>
    <div class="gps-match" id="gpsMatch">
      <div class="gps-orb exec"></div>
      <div class="gps-orb outlet"></div>
    </div>
    <div class="tiny-label" id="gpsStatus">Executive location → registered check-in geofence</div>
    <div id="checkinDone" style="opacity:0;margin-top:8px;">
      <div class="headline" style="font-size:36px;color:var(--emerald);">FACE VERIFIED ✓</div>
      <div class="headline" style="font-size:22px;color:var(--emerald);">LOCATION VERIFIED ✓</div>
      <div class="tiny-label">9:00 AM · PRESENT</div>
    </div>
  </div>`},

{id:'location', title:'Real-Time Location', notes:'Do you know where your field team is right now? Camera settles on Jasola.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">Live Field Visibility</div>
    <div class="headline">Real-Time Field Visibility</div>
    <div class="beat-map" id="mapFrame">
      ${TERRITORY_AREAS.map(a=>`<div class="outlet-pin ${heatClass(a.score)}" style="left:${a.x}%;top:${a.y}%"><span class="pin-name">${a.name}</span></div>`).join('')}
      <div class="exec-marker" id="execLoc" style="left:34%;top:52%;"></div>
    </div>
    <div class="hud-float" style="margin-top:14px;">
      <div class="hud-chip"><div class="k">Current Location</div><div class="v">Jasola</div></div>
      <div class="hud-chip"><div class="k">Last Update</div><div class="v">12s ago</div></div>
      <div class="hud-chip"><div class="k">Distance</div><div class="v">4.2 km</div></div>
      <div class="hud-chip"><div class="k">Activity</div><div class="v">En Route</div></div>
      <div class="hud-chip"><div class="k">Beat Progress</div><div class="v">0 / 8</div></div>
    </div>
  </div>`},

{id:'territory', title:'Territory Intelligence', notes:'North India → Delhi NCR → South Delhi. Heatmap of market performance.', render:()=>`
  <div class="scene-inner">
    <div class="headline">Organize Every Market.</div>
    <div class="tiny-label" style="margin-bottom:10px;">Region → Zone → Territory → Beat → Outlet</div>
    <div class="hier">
      <div class="hier-node hl">North India</div><div class="hier-arrow">↓</div>
      <div class="hier-node hl">Delhi NCR</div><div class="hier-arrow">↓</div>
      <div class="hier-node hl">South Delhi Business Territory</div>
    </div>
    <div class="hier-row" style="margin-top:14px;">
      ${TERRITORY_AREAS.map(a=>`<div class="hier-node ${heatClass(a.score)}">${a.name} · ${a.score}</div>`).join('')}
    </div>
    <div class="hud-float" style="margin-top:16px;">
      <div class="hud-chip"><div class="k">Executives</div><div class="v">48</div></div>
      <div class="hud-chip"><div class="k">Beats</div><div class="v">26</div></div>
      <div class="hud-chip"><div class="k">Retailers</div><div class="v">438</div></div>
      <div class="hud-chip"><div class="k">Today's Coverage</div><div class="v">89%</div></div>
      <div class="hud-chip"><div class="k">Top Team</div><div class="v">Jasola</div></div>
    </div>
  </div>`},

{id:'plan', title:"9:05 AM — Today's Plan", notes:'Plan is approved; eight outlets wait on the beat.', render:()=>`
  ${sceneBg('executiveField')}
  <div class="scene-inner split">
    ${phoneShell(`
      <div class="tiny-label">Today's Plan</div>
      <div class="phone-row"><span>Region</span><span class="tiny-label">North India</span></div>
      <div class="phone-row"><span>Zone</span><span class="tiny-label">Delhi NCR</span></div>
      <div class="phone-row"><span>Territory</span><span class="tiny-label">South Delhi</span></div>
      <div class="phone-row"><span>Beat</span><span class="tiny-label">Jasola 01</span></div>
      <div class="phone-row"><span>Outlets</span><span class="tiny-label">8</span></div>
      <div class="check-pill" style="margin-top:auto;">✓ APPROVED</div>
    `)}
    <div style="text-align:left;max-width:320px;">
      <div class="eyebrow">Daily Planning</div>
      <div class="headline" style="font-size:30px;">A market journey,<br><span class="accent">planned in advance.</span></div>
    </div>
  </div>`},

{id:'beat', title:'What is a Beat?', notes:'One executive, one planned market journey — the route connects all eight outlets.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">Jasola — Beat 01</div>
    <div class="headline">One Executive.<br>One Planned <span class="accent">Market Journey.</span></div>
    <div class="beat-map" id="beatMap">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path class="route" d="M18,40 L34,24 L50,34 L64,18 L78,38 L68,58 L46,70 L26,62"/>
      </svg>
      ${BEAT_OUTLETS.map((o,i)=>`<div class="outlet-pin" style="left:${o.x}%;top:${o.y}%"><span class="pin-name">${i+1}. ${o.name}</span></div>`).join('')}
    </div>
  </div>`},

{id:'start-beat', title:'9:10 AM — Start Beat', notes:'Validation checklist runs, then the beat starts toward the first retailer.', render:()=>`
  <div class="scene-inner">
    <div class="headline">Start Beat</div>
    <div class="checklist" id="beatChecklist">
      <div class="check-item"><div class="box"></div>Attendance</div>
      <div class="check-item"><div class="box"></div>Identity</div>
      <div class="check-item"><div class="box"></div>GPS</div>
      <div class="check-item"><div class="box"></div>Plan Approved</div>
      <div class="check-item"><div class="box"></div>Beat Assigned</div>
    </div>
    <div class="headline" style="font-size:30px;color:var(--emerald);margin-top:8px;">Beat Started</div>
  </div>`},

{id:'journey', title:'Journey to Retailer', notes:'Cinematic map-follow toward Aura Beauty Store with live metrics.', render:()=>`
  ${sceneBg('storefront')}
  <div class="scene-inner">
    <div class="eyebrow">En Route</div>
    <div class="headline">Aura Beauty Store — Jasola</div>
    <div class="beat-map" style="height:220px;margin-top:6px;">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="route" d="M18,70 L50,48 L78,32"/></svg>
      <div class="outlet-pin" style="left:78%;top:32%"><span class="pin-name">Aura Beauty Store</span></div>
      <div class="exec-marker" id="travelMarker" style="left:18%;top:70%;"></div>
    </div>
    <div class="hud-float" style="margin-top:12px;">
      <div class="hud-chip"><div class="k">Current Location</div><div class="v">Jasola</div></div>
      <div class="hud-chip"><div class="k">Next Outlet</div><div class="v">Aura Beauty Store</div></div>
      <div class="hud-chip"><div class="k">Distance</div><div class="v">1.1 km</div></div>
      <div class="hud-chip"><div class="k">ETA</div><div class="v">6 min</div></div>
      <div class="hud-chip"><div class="k">Beat Progress</div><div class="v">0 / 8</div></div>
    </div>
  </div>`},

{id:'retail-visit', title:'9:30 AM — Retail Visit', notes:'Do you know which outlets were genuinely visited? Verified retail visit begins.', render:()=>`
  ${sceneBg('storefront')}
  <div class="scene-inner">
    <div class="eyebrow">Aura Beauty Store</div>
    <div class="headline">28 metres away</div>
    <div class="hud-float">
      <div class="hud-chip"><div class="k">Executive</div><div class="v">Amit Verma</div></div>
      <div class="hud-chip"><div class="k">Arrival</div><div class="v">9:30 AM</div></div>
      <div class="hud-chip"><div class="k">Location</div><div class="v">Verified</div></div>
      <div class="hud-chip"><div class="k">Distance</div><div class="v">28 m</div></div>
      <div class="hud-chip"><div class="k">Beat</div><div class="v">Jasola 01</div></div>
    </div>
    <div class="start-visit">START VISIT</div>
    <div class="headline" style="font-size:28px;color:var(--emerald);margin-top:8px;">Verified Retail Visit Started</div>
  </div>`},

{id:'min-duration', title:'Minimum Visit Duration', notes:'A genuine, timed visit — 20 minutes minimum, location verified throughout.', render:()=>`
  <div class="scene-inner">
    <div class="tiny-label">Minimum Retail Visit</div>
    <div class="timer-ring" id="timerRing"><div class="timer-inner" id="timerRead">20:00</div></div>
    <div class="hud-float" style="margin-top:10px;">
      <div class="hud-chip"><div class="k">Start Time</div><div class="v">9:32 AM</div></div>
      <div class="hud-chip"><div class="k">Required</div><div class="v">20 min</div></div>
      <div class="hud-chip"><div class="k">Location</div><div class="v">Verified</div></div>
      <div class="hud-chip"><div class="k">Geofence</div><div class="v">Active</div></div>
    </div>
  </div>`},

{id:'geofence', title:'Location-Locked Visit', notes:'Present as verification and field discipline — never as surveillance. Timer pauses outside the 100m area.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">100m VERIFIED AREA</div>
    <div class="geofence" id="geofenceRing">
      <div class="center-dot"></div>
      <div class="roam-dot" id="roamDot" style="left:50%;top:50%;"></div>
    </div>
    <div class="geo-banner" id="geoStatus">Inside verified location · Timer running</div>
    <div class="headline" style="font-size:26px;">Genuine Time. <span class="accent">Genuine Visit.</span></div>
  </div>`},

{id:'conversation', title:'The Conversation', notes:'Do you know what happened inside each sales conversation?', render:()=>`
  ${sceneBg('retailerMeeting')}
  <div class="scene-inner">
    <div class="eyebrow">Inside the Visit</div>
    <div class="waveform" id="waveform">${Array.from({length:34}).map(()=>'<span></span>').join('')}</div>
    <div class="speech-col">
      <div class="speech retailer"><div class="who">RETAILER</div>“Product A is performing very well.”</div>
      <div class="speech amit"><div class="who">AMIT</div>“We can increase your next allocation.”</div>
      <div class="speech retailer"><div class="who">RETAILER</div>“Product B needs additional support. I'll require additional Product A next week.”</div>
    </div>
  </div>`},

{id:'transcript', title:'Audio → Transcript', notes:'The waveform resolves into structured, searchable text with semantic highlights.', render:()=>`
  ${sceneBg('retailerMeeting')}
  <div class="scene-inner">
    <div class="headline">Conversation Becomes <span class="accent">Intelligence.</span></div>
    <div class="transcript" id="liveTranscript">Retailer noted that <mark>Product A</mark> is showing <mark>High Demand</mark>, while
    <mark>Product B</mark> is facing <mark>Slow Movement</mark>. Retailer requested
    <mark>Additional Stock</mark> of Product A, needed by <mark>Next Week</mark>.</div>
    <div class="ai-plane" style="margin-top:8px;">
      <div class="ai-chip"><div class="k">Product A</div><div class="v">High Demand</div></div>
      <div class="ai-chip"><div class="k">Product B</div><div class="v">Slow Movement</div></div>
      <div class="ai-chip"><div class="k">Additional Stock</div><div class="v">Required</div></div>
      <div class="ai-chip"><div class="k">Next Week</div><div class="v">Follow-Up</div></div>
    </div>
  </div>`},

{id:'ai-insights', title:'AI Insights', notes:'Structured intelligence assembles from the raw conversation — not a robot, an intelligence layer.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">AI Visit Analysis</div>
    <div class="headline" style="font-size:34px;">Intelligence, Structured.</div>
    <div class="ai-plane">
      <div class="ai-chip"><div class="k">Meeting Summary</div><div class="v">Strong demand on A; support needed on B.</div></div>
      <div class="ai-chip"><div class="k">Sentiment</div><div class="v" style="color:var(--emerald)">Positive</div></div>
      <div class="ai-chip"><div class="k">Sales Opportunity</div><div class="v badge-high">HIGH</div></div>
      <div class="ai-chip"><div class="k">Objections</div><div class="v">Product B slow movement</div></div>
      <div class="ai-chip"><div class="k">Stock Requirement</div><div class="v">Additional Product A</div></div>
      <div class="ai-chip"><div class="k">Competitor Mentions</div><div class="v">None this visit</div></div>
      <div class="ai-chip"><div class="k">Follow-Up</div><div class="v">Within 3 days</div></div>
      <div class="ai-chip"><div class="k">Next Best Action</div><div class="v">Increase A allocation</div></div>
      <div class="ai-chip"><div class="k">Conversion Probability</div><div class="v">Illustrative 78%</div></div>
      <div class="ai-chip"><div class="k">Engagement Score</div><div class="v">8.6 / 10</div></div>
      <div class="ai-chip"><div class="k">Visit Quality</div><div class="v">92</div></div>
      <div class="ai-chip"><div class="k">Retailer</div><div class="v">Aura Beauty Store</div></div>
    </div>
    <div class="confidence">Model confidence · illustrative 0.91 — configurable, not a guarantee</div>
  </div>`},

{id:'sales-intelligence', title:'Sales Intelligence', notes:'Do you know which products retailers are asking for? Opportunity plus retailer 360.', render:()=>`
  ${sceneBg('productsShelf')}
  <div class="scene-inner">
    <div class="headline">From Retail Conversations to <span class="accent">Market Intelligence.</span></div>
    <div class="split-360">
      <div class="ai-card">
        <div class="eyebrow">Sales Opportunity</div>
        <div class="headline" style="font-size:22px;">Product A · HIGH POTENTIAL</div>
        <div class="ai-row"><span class="k">Potential</span><span class="v">Increase order quantity</span></div>
        <div class="ai-row"><span class="k">Retailer</span><span class="v">Aura Beauty Store</span></div>
        <div class="ai-row"><span class="k">Next Action</span><span class="v">Follow up in 3 days</span></div>
        <div class="funnel"><span style="width:90%"></span><span style="width:70%"></span><span style="width:42%"></span></div>
      </div>
      <div class="ai-card">
        <div class="eyebrow">Retailer 360°</div>
        <div class="headline" style="font-size:22px;">Aura Beauty Store</div>
        <div class="ai-row"><span class="k">Previous Visits</span><span class="v">6</span></div>
        <div class="ai-row"><span class="k">Last Order</span><span class="v">₹42,000</span></div>
        <div class="ai-row"><span class="k">Avg Duration</span><span class="v">24 min</span></div>
        <div class="ai-row"><span class="k">Pending Follow-Ups</span><span class="v">1</span></div>
        <div class="ai-row"><span class="k">High-Potential SKUs</span><span class="v">3</span></div>
      </div>
    </div>
  </div>`},

{id:'visit-complete', title:'Verified Visit Completed', notes:'Every requirement satisfied — identity, location, duration, geofence.', render:()=>`
  <div class="scene-inner">
    <div class="headline" style="font-size:42px;">25:04</div>
    <div class="checklist" style="margin:0 auto;">
      <div class="check-item on"><div class="box">✓</div>Identity</div>
      <div class="check-item on"><div class="box">✓</div>Start Location</div>
      <div class="check-item on"><div class="box">✓</div>Minimum Duration</div>
      <div class="check-item on"><div class="box">✓</div>Geofence</div>
      <div class="check-item on"><div class="box">✓</div>Final Location</div>
    </div>
    <div class="headline" style="color:var(--emerald);font-size:32px;">Verified Visit ✓</div>
  </div>`},

{id:'beat-continues', title:'The Beat Continues', notes:'Time-lapse: morning to afternoon. Pins verify. 1/8 through 100%.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow" id="dayClock">9:55 AM → 4:30 PM</div>
    <div class="headline">The Beat Continues</div>
    <div class="beat-map" id="lapseMap">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path class="route" d="M18,40 L34,24 L50,34 L64,18 L78,38 L68,58 L46,70 L26,62"/>
      </svg>
      ${BEAT_OUTLETS.map((o,i)=>`<div class="outlet-pin lapse-pin" data-i="${i}" style="left:${o.x}%;top:${o.y}%"><span class="pin-name">${o.name}</span></div>`).join('')}
    </div>
    <div class="headline" style="font-size:40px;color:var(--cyan);" id="lapsePct">0%</div>
    <div class="tiny-label" id="lapseLabel">1 / 8 Completed</div>
  </div>`},

{id:'beat-complete', title:'4:30 PM — Beat Complete', notes:'Jasola Beat 01 at 100% — operational summary, no confetti.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">Jasola Beat 01</div>
    <div class="headline" style="color:var(--emerald);font-size:clamp(48px,8vw,84px);">100%</div>
    <div class="stat-grid">
      <div class="stat-card"><div class="num">8</div><div class="lbl">Planned</div></div>
      <div class="stat-card"><div class="num">8</div><div class="lbl">Visited</div></div>
      <div class="stat-card up"><div class="num">8</div><div class="lbl">Verified</div></div>
      <div class="stat-card"><div class="num">6</div><div class="lbl">Productive</div></div>
      <div class="stat-card"><div class="num">4</div><div class="lbl">Orders</div></div>
      <div class="stat-card"><div class="num">3</div><div class="lbl">Follow-Ups</div></div>
      <div class="stat-card"><div class="num">42 km</div><div class="lbl">Distance</div></div>
    </div>
  </div>`},

{id:'checkout', title:'6:00 PM — Check Out', notes:'Working-day tracking completed on the same device.', render:()=>`
  ${sceneBg('executiveField')}
  <div class="scene-inner split">
    ${phoneShell(`
      <div class="tiny-label">Check Out</div>
      <div class="phone-row"><span>Working Hours</span><span class="tiny-label">9h 00m</span></div>
      <div class="phone-row"><span>Beat</span><span class="tiny-label">100%</span></div>
      <div class="phone-row"><span>Verified Visits</span><span class="tiny-label">8 / 8</span></div>
      <div class="phone-row"><span>Distance</span><span class="tiny-label">42 KM</span></div>
      <div class="check-pill" style="margin-top:auto;">✓ CHECK-OUT SUCCESSFUL</div>
    `)}
    <div style="text-align:left;max-width:300px;">
      <div class="eyebrow">End of Day</div>
      <div class="headline" style="font-size:26px;">Working-Day Tracking<br><span class="accent">Completed.</span></div>
    </div>
  </div>`},

{id:'exec-score', title:"The Executive Score", notes:'Do you know which Executive deserves recognition? Raw field data becomes a transparent 95.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">Performance Engine</div>
    <div class="engine-ins">
      ${['Attendance','Location','Beat','Coverage','Duration','Visit Quality','Productivity','Sales'].map(t=>`<span>${t}</span>`).join('')}
    </div>
    <div class="score-ring-wrap" style="display:flex;align-items:center;justify-content:center;">
      <div class="timer-ring" id="scoreRing" style="background:conic-gradient(var(--cyan) 0deg, rgba(255,255,255,0.06) 0deg);">
        <div class="score-big" id="scoreNum">72</div>
      </div>
    </div>
    <div class="score-bars">
      ${[['Attendance',100],['Discipline',96],['Beat Completion',100],['Outlet Coverage',100],['Visit Compliance',95],['Visit Quality',92],['Productivity',91],['Sales Performance',88]]
        .map(([n,v])=>`<div class="score-bar-row"><span class="name">${n}</span><div class="score-bar-track"><div class="score-bar-fill" style="width:${v}%"></div></div><span class="val">${v}</span></div>`).join('')}
    </div>
    <svg class="trend" viewBox="0 0 420 90" preserveAspectRatio="none">
      <path d="M10,70 L120,58 L230,40 L410,18"/>
    </svg>
    <div class="tiny-label">May 82 · June 86 · July 91 · August 95 — Improvement becomes visible.</div>
  </div>`},

{id:'team-score', title:'One Executive → The Whole Team', notes:'Amit’s card duplicates outward into South Delhi team analytics.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">South Delhi Team</div>
    <div class="team-mosaic">
      ${[presentationAssets.executive, presentationAssets.neha, presentationAssets.rahul, presentationAssets.pooja]
        .concat(Array(16).fill('')).map((src,i)=>`<div class="mini-av" style="${src?`background-image:url('${src}')`:''}"></div>`).join('')}
    </div>
    <div class="stat-grid">
      <div class="stat-card"><div class="num">96%</div><div class="lbl">Attendance</div></div>
      <div class="stat-card"><div class="num">94%</div><div class="lbl">Beat Completion</div></div>
      <div class="stat-card"><div class="num">95%</div><div class="lbl">Outlet Coverage</div></div>
      <div class="stat-card"><div class="num">91%</div><div class="lbl">Productivity</div></div>
      <div class="stat-card"><div class="num">90%</div><div class="lbl">Sales Performance</div></div>
    </div>
    <div class="headline" style="margin-top:6px;">Team Score</div>
    <div class="score-big">93<span style="font-size:24px;color:var(--text-faint);"> / 100</span></div>
  </div>`},

{id:'leaderboard', title:'Top 5 Executives', notes:'Executive and professional — never gamified.', render:()=>`
  <div class="scene-inner">
    <div class="headline">Top 5 Executives</div>
    <div class="leaderboard">
      ${[
        ['Amit Verma',95,true,presentationAssets.executive],
        ['Neha Sharma',94,false,presentationAssets.neha],
        ['Rahul Kumar',92,false,presentationAssets.rahul],
        ['Pooja Nair',90,false,presentationAssets.pooja],
        ['Vikram Singh',89,false,presentationAssets.vikram],
      ].map(([n,s,top,img],i)=>`<div class="lb-row ${top?'top':''}"><span class="lb-rank">${i+1}</span><span class="lb-av" style="background-image:url('${img}')"></span><span class="lb-name">${n}</span><span class="lb-score">${s}</span></div>`).join('')}
    </div>
  </div>`},

{id:'top-team', title:'Team of the Month', notes:'Regional comparison, then the standout team. Do you know which territory needs attention?', render:()=>`
  <div class="scene-inner">
    <div class="leaderboard">
      ${[['South Delhi',93,true],['Gurugram',91],['Noida',89],['Central Delhi',87],['Faridabad',85]]
        .map(([n,s,top],i)=>`<div class="lb-row ${top?'top':''}"><span class="lb-rank">${i+1}</span><span class="lb-name">${n}</span><span class="lb-score">${s}</span></div>`).join('')}
    </div>
    <div class="eyebrow" style="margin-top:14px;">Team of the Month</div>
    <div class="headline">South Delhi — 93 / 100</div>
  </div>`},

{id:'jackie', title:'Jackie AI', notes:'Ask your field data. Jackie answers by lighting the actual operational picture.', render:()=>`
  <div class="scene-inner">
    <div class="eyebrow">Geonexis AI Assistant</div>
    <div class="headline" style="font-size:34px;">JACKIE</div>
    <div class="jackie-stage">
      <div class="jackie-wrap">
        <div class="chat-bubble user">Which Executives are performing best today?</div>
        <div class="chat-bubble ai">Amit Verma, Neha Sharma, Rahul Kumar — ranked by verified performance.</div>
        <div class="chat-bubble user">Which retailers showed high interest in Product A?</div>
        <div class="chat-bubble ai">24 retailers flagged high demand, led by Aura Beauty Store.</div>
        <div class="chat-bubble user">Which territory needs attention?</div>
        <div class="chat-bubble ai">Saket is the lowest coverage beat in South Delhi today.</div>
        <div class="chat-bubble user">Summarize today's retail feedback.</div>
        <div class="chat-bubble ai">Product A demand is rising. Product B needs scheme support across 12 visits.</div>
      </div>
      <div class="jackie-result" id="jackieResult">
        <div class="tiny-label">Live operational answer</div>
        <div class="lb-row top" style="margin-top:10px;"><span class="lb-rank">1</span><span class="lb-name">Amit Verma</span><span class="lb-score">95</span></div>
        <div class="hier-node heat-low" style="margin-top:10px;">Saket · coverage watch</div>
        <div class="tiny-label" style="margin-top:12px;">Ask Your Field Data.</div>
      </div>
    </div>
  </div>`},

{id:'manager-view', title:'Manager Visibility', notes:'ASM command center — Amit’s day aggregated into team visibility.', render:()=>`
  ${sceneBg('managerDashboard')}
  <div class="scene-inner">
    <div class="headline">One Dashboard.<br>Complete <span class="accent">Team Visibility.</span></div>
    <div class="cmd-grid">
      ${[
        ['Team Attendance','96%'],['Live Map','48 active'],['Beat Progress','91%'],
        ['Pending Approvals','3'],['Retail Visits','214'],['AI Insights','31'],
        ['Sales Opportunities','24'],['Executive Ranking','Amit #1'],['Team Score','93'],
      ].map(([t,v])=>`<div class="cmd-tile"><div class="k" style="font-family:var(--mono);font-size:10px;color:var(--text-faint);">${t}</div><div style="margin-top:6px;color:var(--text);font-size:16px;">${v}</div></div>`).join('')}
    </div>
  </div>`},

{id:'leadership', title:'RSM / Leadership View', notes:'Camera moves up the hierarchy: Executive → ASM → RSM → GT. Data becomes strategic.', render:()=>`
  <div class="scene-inner">
    <div class="hier-layer">
      <div class="hier-band"><span class="lvl">EXECUTIVE</span><span>Individual execution · Amit 95</span></div>
      <div class="hier-band"><span class="lvl">ASM</span><span>South Delhi team · 93</span></div>
      <div class="hier-band"><span class="lvl">RSM</span><span>Delhi NCR · heatmap · 91</span></div>
      <div class="hier-band"><span class="lvl">GT / BUSINESS HEAD</span><span>North India · pipeline + market insight</span></div>
      <div class="hier-band"><span class="lvl">SUPER ADMIN</span><span>Platform controls</span></div>
    </div>
    <div class="hud-float" style="margin-top:16px;">
      <div class="hud-chip"><div class="k">Total Executives</div><div class="v">1,240</div></div>
      <div class="hud-chip"><div class="k">Active Today</div><div class="v">1,108</div></div>
      <div class="hud-chip"><div class="k">Beat Completion</div><div class="v">92%</div></div>
      <div class="hud-chip"><div class="k">Top Region</div><div class="v">Delhi NCR</div></div>
      <div class="hud-chip"><div class="k">Opportunity Pipeline</div><div class="v">Illustrative</div></div>
    </div>
    <div class="headline" style="font-size:28px;margin-top:8px;">Geonexis Knows.</div>
  </div>`},

{id:'admin', title:'Super Admin Control Center', notes:'Complete platform control — people, geography, rules, AI, security.', render:()=>`
  <div class="scene-inner">
    <div class="headline">Complete Platform <span class="accent">Control.</span></div>
    <div class="cmd-grid">
      ${['Users','Roles','Permissions','Team Hierarchy','Regions','Zones','Territories','Beats','Outlets','Distributors','Attendance Rules','Tracking','Min. Visit Duration','Geofence Radius','AI Settings','Notifications','Documents','Security','Audit Logs','System Health','Backups','Feature Flags']
        .map(t=>`<div class="cmd-tile">${t}</div>`).join('')}
    </div>
  </div>`},

{id:'before', title:'Before Geonexis', notes:'Return to chaos. Strategic questions hang unanswered.', render:()=>`
  ${sceneBg('executiveField')}
  <div class="scene-inner">
    <div class="eyebrow">Before Geonexis</div>
    <div class="chaos-field">
      <div class="chaos-core" style="background-image:url('${presentationAssets.executive}')"><span>Where is my Executive?</span></div>
      ${['Phone Calls','WhatsApp','Excel','Reports','Attendance','GPS App','Notes','Emails']
        .map((t,i)=>`<div class="chaos-chip" data-i="${i}">${t}</div>`).join('')}
    </div>
    <div class="subhead">Which outlets were visited? What was discussed?<br>Was the visit productive? Who performed best?</div>
  </div>`},

{id:'with', title:'With Geonexis', notes:'Disconnected tools pull to the center. One connected field intelligence platform.', render:()=>`
  <div class="scene-inner">
    <div class="headline" style="font-size:28px;margin-bottom:8px;">One Connected Field Intelligence Platform.</div>
    <div class="jackie-wrap" style="align-items:center;">
      ${[['WHO?','Attendance'],['WHERE?','Real-Time Location'],['WHERE SHOULD THEY GO?','Territory + Beat'],
         ['DID THEY ACTUALLY VISIT?','Face + GPS'],['HOW LONG?','Visit Duration'],['WHAT WAS DISCUSSED?','Transcript'],
         ['WHAT DOES IT MEAN?','AI Insights'],['WHAT WAS ACHIEVED?','Sales Opportunities'],
         ['HOW DID THEY PERFORM?','Executive Score'],['WHICH TEAM IS BEST?','Team Score']]
        .map(([q,a])=>`<div class="qa-row" style="text-align:center;width:100%;"><div class="qa-q">${q}</div><div class="qa-a">${a}</div></div>`).join('')}
    </div>
  </div>`},

{id:'connected-journey', title:'The Connected Journey', notes:'The hero visual — one continuous line from login to management intelligence.', render:()=>`
  <div class="scene-inner">
    <div class="headline">The Connected Journey</div>
    <div class="journey-rail">
      ${['Login','Attendance','Location','Territory','Beat','Outlet','Verified Visit','Conversation','Transcript','AI','Sales','Performance','Management']
        .map(t=>`<div class="journey-node">${t}</div>`).join('')}
    </div>
  </div>`},

{id:'business-value', title:'Business Value', notes:'Five pillars — sales, discipline, productivity, visibility, intelligence.', render:()=>`
  <div class="scene-inner">
    <div class="headline">Business Value</div>
    <div class="pillars pillars-5">
      <div class="pillar"><h4>Sales</h4><p>Identify opportunities. Understand retailer requirements. Improve follow-ups.</p></div>
      <div class="pillar"><h4>Discipline</h4><p>Verified attendance. Verified visits. Beat compliance.</p></div>
      <div class="pillar"><h4>Productivity</h4><p>Better market coverage. Better use of working hours.</p></div>
      <div class="pillar"><h4>Visibility</h4><p>Understand field execution in real time.</p></div>
      <div class="pillar"><h4>Intelligence</h4><p>Turn conversations and activity into actionable insights.</p></div>
    </div>
  </div>`},

{id:'final-message', title:'Final Message', notes:'Slow everything down. Don’t just track. Understand. Improve. Grow.', render:()=>`
  ${sceneBg('heroAtmosphere')}
  <div class="scene-inner">
    <div class="headline" id="finalMsg" style="font-size:clamp(30px,5vw,54px);">Don't Just Track Your Field Workforce.</div>
  </div>`},

{id:'closing', title:'Geonexis', notes:'Pull back from executive to organization. End on the brand, calmly.', render:()=>`
  ${sceneBg('heroAtmosphere')}
  <div class="scene-inner">
    ${cobrandHTML('lg')}
    <div class="subhead" style="color:var(--text);font-size:18px;">Your Field Workforce. Connected.</div>
    <div class="tiny-label">From Field Execution to Business Intelligence.</div>
    <div class="tiny-label" style="color:var(--text-dim);margin-top:4px;">Sales · Discipline · Productivity · Visibility · Performance</div>
    <div class="tiny-label" style="margin-top:14px;">A product by EngineeringThing AI</div>
    <div class="tiny-label">We Engineer Things That Think.</div>
    <div class="cta-row">
      <button class="cta-btn primary">Request a Demo</button>
      <button class="cta-btn">Explore Platform</button>
      <button class="cta-btn">Sign In</button>
    </div>
  </div>`},
];
