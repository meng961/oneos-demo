/* OneOS — Desktop Companion Agent */

const SCENARIOS = {
  travel: {
    id: 'travel',
    icon: '✈',
    title: 'Travel Planning',
    userMessage: 'Plan a 4-day Chengdu trip with a budget of ¥3000.',
    agentAck: 'Understood. I will:',
    planItems: ['Research travel guides', 'Optimize routes', 'Compare hotels', 'Compare flights', 'Stay within budget'],
    outputTitle: 'Itinerary',
    tools: [
      { id: 'xiaohongshu', name: 'Xiaohongshu', icon: '📕', cls: 'tool-xiaohongshu' },
      { id: 'amap', name: 'Amap', icon: '🗺', cls: 'tool-amap' },
      { id: 'booking', name: 'Booking', icon: '🏨', cls: 'tool-booking' },
      { id: 'agoda', name: 'Agoda', icon: '🌐', cls: 'tool-agoda' },
      { id: 'tripcom', name: 'Trip.com', icon: '✈', cls: 'tool-tripcom' },
      { id: 'fliggy', name: 'Fliggy', icon: '🎫', cls: 'tool-fliggy' },
    ],
    steps: [
      { tool: 'xiaohongshu', timeline: 'Searching travel guides…', activity: 'Reading 236 travel posts…', message: 'Found top destinations from travel communities — pandas, hotpot, historic alleys.', duration: 2000 },
      { tool: 'amap', timeline: 'Optimizing routes…', activity: 'Calculating routes…', message: 'Routes optimized — travel time reduced by 28%, backtracking eliminated.', duration: 2200, partial: 'routes' },
      { tools: ['booking', 'tripcom', 'agoda'], timeline: 'Comparing hotels…', activity: 'Comparing 48 hotels…', message: 'Agoda wins — best price and closest to planned attractions.', duration: 2400, partial: 'hotels' },
      { tools: ['fliggy', 'tripcom'], timeline: 'Comparing flights…', activity: 'Scanning 12 flight options…', message: 'Morning direct flight locked in at ¥680.', duration: 2000, partial: 'flights' },
    ],
    reasoning: [
      { q: 'Why this hotel?', a: ['Lowest price at ¥430/night', 'Highest rating — 4.8', 'Closest to Chunxi Road'] },
      { q: 'Why this route?', a: ['Reduced travel time by 28%', 'Avoided backtracking', 'Grouped food spots near evening plans'] },
      { q: 'Why this flight?', a: ['Morning arrival maximizes Day 1', 'Fits ¥3,000 budget', 'Direct, no layovers'] },
    ],
    renderOutput() {
      const routes = [
        { day: 'Day 1', preview: 'Panda Base → Chunxi Road → Taikoo Li', stops: [
          { icon: '🐼', label: 'Panda Base', time: '08:30' }, { icon: '🍜', label: 'Chen Mapo Tofu', time: '12:00' },
          { icon: '🛍', label: 'Chunxi Road', time: '14:00' }, { icon: '✨', label: 'Taikoo Li', time: '17:30' },
        ]},
        { day: 'Day 2', preview: 'Wuhou Shrine → Jinli Alley → Hotpot', stops: [
          { icon: '🏛', label: 'Wuhou Shrine', time: '09:00' }, { icon: '🏮', label: 'Jinli Alley', time: '12:00' },
          { icon: '🔥', label: 'Shujiuxiang Hotpot', time: '18:00' },
        ]},
        { day: 'Day 3', preview: 'Dujiangyan → Qingcheng Mountain', stops: [
          { icon: '💧', label: 'Dujiangyan', time: '08:00' }, { icon: '⛰', label: 'Mount Qingcheng', time: '13:30' },
        ]},
        { day: 'Day 4', preview: 'People\'s Park → Kuanzhai → Departure', stops: [
          { icon: '🍵', label: 'People\'s Park', time: '09:00' }, { icon: '🏘', label: 'Kuanzhai Alley', time: '11:30' },
          { icon: '✈', label: 'Airport transfer', time: '15:00' },
        ]},
      ];
      return `
        <div class="plan-summary">
          <div class="stat-card"><div class="stat-value">4</div><div class="stat-label">Days</div></div>
          <div class="stat-card"><div class="stat-value">¥2,880</div><div class="stat-label">Total</div></div>
          <div class="stat-card"><div class="stat-value">¥120</div><div class="stat-label">Buffer</div></div>
          <div class="stat-card"><div class="stat-value">6</div><div class="stat-label">Tools Used</div></div>
        </div>
        <div class="route-cards">${routes.map((r, i) => `
          <div class="route-card${i === 0 ? ' expanded' : ''}">
            <div class="route-header"><div><div class="route-day">${r.day}</div><div class="route-preview">${r.preview}</div></div><div class="route-chevron">▾</div></div>
            <div class="route-stops"><div class="route-stop-list">${r.stops.map((s, j) => `${j > 0 ? '<div class="stop-arrow">↓</div>' : ''}<div class="route-stop"><div class="stop-icon">${s.icon}</div><div>${s.label} <span style="color:var(--text-muted);font-size:0.75rem">${s.time}</span></div></div>`).join('')}</div></div>
          </div>`).join('')}</div>
        <div class="comparison-blocks">
          <div class="comparison-block expanded">
            <div class="comparison-header"><span class="comparison-title">🏨 Hotels</span><span class="route-chevron">▾</span></div>
            <div class="comparison-body"><table class="comparison-table"><thead><tr><th>Platform</th><th>Price</th><th>Rating</th></tr></thead>
              <tbody><tr><td>Booking</td><td>¥480</td><td>4.6</td></tr><tr><td>Trip.com</td><td>¥450</td><td>4.7</td></tr><tr class="best"><td>Agoda</td><td>¥430</td><td>4.8</td></tr></tbody></table></div>
          </div>
          <div class="comparison-block">
            <div class="comparison-header"><span class="comparison-title">✈ Flight</span><span class="route-chevron">▾</span></div>
            <div class="comparison-body"><div class="flight-rec"><div><div class="flight-time">08:15 → 10:40</div><div class="flight-detail">PVG → CTU · China Eastern</div></div><div class="flight-price">¥680</div></div></div>
          </div>
        </div>`;
    },
  },

  food: {
    id: 'food',
    icon: '🍜',
    title: 'Food Ordering',
    userMessage: 'I want fried chicken delivered within 30 minutes.',
    agentAck: 'Understood. I will:',
    planItems: ['Search nearby restaurants', 'Compare prices', 'Compare delivery times', 'Place the best order'],
    outputTitle: 'Recommendation',
    tools: [
      { id: 'meituan', name: 'Meituan', icon: '🟡', cls: 'tool-meituan' },
      { id: 'taobao', name: 'Taobao Flash', icon: '🟠', cls: 'tool-taobao' },
      { id: 'jd', name: 'JD Delivery', icon: '🔴', cls: 'tool-jd' },
    ],
    steps: [
      { tool: 'meituan', timeline: 'Searching restaurants…', activity: 'Scanning 84 nearby options…', message: 'Found 12 fried chicken vendors within 3 km.', duration: 1800 },
      { tools: ['meituan', 'taobao', 'jd'], timeline: 'Comparing prices…', activity: 'Comparing prices across platforms…', message: 'Price scan complete across all delivery apps.', duration: 2200, partial: 'compare' },
      { tools: ['meituan', 'taobao', 'jd'], timeline: 'Comparing delivery ETA…', activity: 'Estimating delivery windows…', message: 'Taobao Flash wins — fastest and cheapest.', duration: 2000, partial: 'result' },
    ],
    reasoning: [
      { q: 'Why Taobao Flash?', a: ['Lowest price — ¥35', 'Fastest delivery — 22 min', 'Highest rated vendor (4.9★)'] },
      { q: 'Why not Meituan?', a: ['¥3 more expensive', 'ETA 31 min — exceeds your 30 min limit'] },
    ],
    renderOutput() {
      return `
        <div class="result-hero success">
          <div class="result-hero-icon">🍗</div>
          <div><div class="result-hero-title">Taobao Flash — Lao Beijing Fried Chicken</div><div class="result-hero-sub">Arriving in ~22 minutes</div></div>
          <div class="result-hero-badge">¥35</div>
        </div>
        <div class="comparison-blocks">
          <div class="comparison-block expanded">
            <div class="comparison-header"><span class="comparison-title">Delivery Comparison</span><span class="route-chevron">▾</span></div>
            <div class="comparison-body"><table class="comparison-table"><thead><tr><th>Platform</th><th>Price</th><th>ETA</th></tr></thead>
              <tbody><tr><td>Meituan</td><td>¥38</td><td>31 min</td></tr><tr class="best"><td>Taobao Flash</td><td>¥35</td><td>22 min</td></tr><tr><td>JD Delivery</td><td>¥42</td><td>28 min</td></tr></tbody></table></div>
          </div>
        </div>
        <div class="result-checklist">
          <div class="check-item done"><span>✓</span> Order placed on Taobao Flash</div>
          <div class="check-item done"><span>✓</span> Payment processed</div>
          <div class="check-item active"><span>◎</span> Rider assigned — en route</div>
        </div>`;
    },
  },

  meeting: {
    id: 'meeting',
    icon: '📅',
    title: 'Meeting Scheduling',
    userMessage: 'Schedule a meeting with Adam.',
    agentAck: 'Understood. I will:',
    planItems: ['Check your calendar', 'Check Adam\'s availability', 'Find common free time', 'Create Zoom meeting', 'Send invitation'],
    outputTitle: 'Meeting Scheduled',
    tools: [
      { id: 'gcal', name: 'Google Calendar', icon: '📅', cls: 'tool-gcal' },
      { id: 'zoom', name: 'Zoom', icon: '📹', cls: 'tool-zoom' },
      { id: 'gmail', name: 'Gmail', icon: '✉', cls: 'tool-gmail' },
    ],
    steps: [
      { tool: 'gcal', timeline: 'Checking your calendar…', activity: 'Checking availability…', message: 'Your calendar is clear Tuesday 2–4 PM and Wednesday 10–11 AM.', duration: 1800 },
      { tool: 'gcal', timeline: 'Checking Adam\'s calendar…', activity: 'Reading shared availability…', message: 'Adam is free Tuesday 2–3 PM — overlap found.', duration: 2000 },
      { tool: 'zoom', timeline: 'Creating Zoom meeting…', activity: 'Creating meeting…', message: 'Zoom room created with waiting room enabled.', duration: 1800, partial: 'zoom' },
      { tool: 'gmail', timeline: 'Sending invitation…', activity: 'Composing invitation email…', message: 'Invitation sent to Adam with calendar attachment.', duration: 1600, partial: 'done' },
    ],
    reasoning: [
      { q: 'Why Tuesday 2 PM?', a: ['Only mutual free slot this week', 'Fits both time zones', 'No conflicts with recurring meetings'] },
      { q: 'Why Zoom?', a: ['Adam\'s org standard for external calls', 'Calendar integration auto-attaches link'] },
    ],
    renderOutput() {
      return `
        <div class="result-hero success">
          <div class="result-hero-icon">📅</div>
          <div><div class="result-hero-title">Tuesday, 2:00 – 3:00 PM</div><div class="result-hero-sub">Meeting with Adam · Zoom</div></div>
        </div>
        <div class="result-checklist">
          <div class="check-item done"><span>✓</span> Calendar event created</div>
          <div class="check-item done"><span>✓</span> Zoom link generated</div>
          <div class="check-item done"><span>✓</span> Invitation sent via Gmail</div>
        </div>
        <div class="meeting-card">
          <div class="meeting-row"><span>Zoom Link</span><code>zoom.us/j/4829103847</code></div>
          <div class="meeting-row"><span>Attendees</span><span>You, Adam Chen</span></div>
          <div class="meeting-row"><span>Reminder</span><span>15 min before</span></div>
        </div>`;
    },
  },

  shopping: {
    id: 'shopping',
    icon: '🛒',
    title: 'Shopping Assistant',
    userMessage: 'Find the best ergonomic chair under $300.',
    agentAck: 'Understood. I will:',
    planItems: ['Search product catalogs', 'Compare prices', 'Analyze reviews', 'Check shipping', 'Recommend best option'],
    outputTitle: 'Recommendation',
    tools: [
      { id: 'amazon', name: 'Amazon', icon: '📦', cls: 'tool-amazon' },
      { id: 'costco', name: 'Costco', icon: '🏪', cls: 'tool-costco' },
      { id: 'walmart', name: 'Walmart', icon: '🛒', cls: 'tool-walmart' },
    ],
    steps: [
      { tools: ['amazon', 'costco', 'walmart'], timeline: 'Searching catalogs…', activity: 'Scanning 156 ergonomic chairs…', message: 'Found 23 chairs under $300 across three retailers.', duration: 2000 },
      { tools: ['amazon', 'costco', 'walmart'], timeline: 'Comparing prices…', activity: 'Comparing prices…', message: 'Price range: $189 – $299. Filtering by review score.', duration: 2200, partial: 'prices' },
      { tools: ['amazon', 'costco', 'walmart'], timeline: 'Analyzing reviews & shipping…', activity: 'Reading 1,240 reviews…', message: 'Steelcase Series 1 leads on ergonomics and value.', duration: 2400, partial: 'result' },
    ],
    reasoning: [
      { q: 'Why Steelcase Series 1?', a: ['Best ergonomics rating (4.7★)', '$289 — under $300 budget', 'Free 2-day shipping on Amazon'] },
      { q: 'Why not Herman Miller?', a: ['$349 — over budget', 'Similar ergonomics but 18% more expensive'] },
    ],
    renderOutput() {
      return `
        <div class="result-hero success">
          <div class="result-hero-icon">🪑</div>
          <div><div class="result-hero-title">Steelcase Series 1</div><div class="result-hero-sub">Amazon · 4.7★ · Free 2-day shipping</div></div>
          <div class="result-hero-badge">$289</div>
        </div>
        <div class="comparison-blocks">
          <div class="comparison-block expanded">
            <div class="comparison-header"><span class="comparison-title">Chair Comparison</span><span class="route-chevron">▾</span></div>
            <div class="comparison-body"><table class="comparison-table"><thead><tr><th>Retailer</th><th>Product</th><th>Price</th><th>Rating</th></tr></thead>
              <tbody><tr class="best"><td>Amazon</td><td>Steelcase Series 1</td><td>$289</td><td>4.7</td></tr><tr><td>Costco</td><td>ErgoMax Pro</td><td>$279</td><td>4.3</td></tr><tr><td>Walmart</td><td>FlexFit Elite</td><td>$249</td><td>4.1</td></tr></tbody></table></div>
          </div>
        </div>`;
    },
  },

  content: {
    id: 'content',
    icon: '🎬',
    title: 'Content Creation',
    userMessage: 'Create a CES product marketing video.',
    agentAck: 'Understood. I will:',
    planItems: ['Research competitors', 'Analyze top videos', 'Write script', 'Generate voiceover', 'Create storyboard'],
    outputTitle: 'Generated Assets',
    tools: [
      { id: 'gsearch', name: 'Google Search', icon: '🔍', cls: 'tool-gsearch' },
      { id: 'youtube', name: 'YouTube', icon: '▶', cls: 'tool-youtube' },
      { id: 'research', name: 'Competitor Research', icon: '📊', cls: 'tool-research' },
      { id: 'script', name: 'Script Generator', icon: '📝', cls: 'tool-script' },
      { id: 'voice', name: 'Voice Generator', icon: '🎙', cls: 'tool-voice' },
      { id: 'storyboard', name: 'Storyboard Generator', icon: '🎨', cls: 'tool-storyboard' },
    ],
    steps: [
      { tool: 'gsearch', timeline: 'Researching CES landscape…', activity: 'Searching competitor launches…', message: 'Identified 8 key competitors launching at CES 2026.', duration: 1800 },
      { tools: ['youtube', 'research'], timeline: 'Analyzing top videos…', activity: 'Analyzing 42 competitor videos…', message: 'Top performers use 60s format with product-first hooks.', duration: 2200 },
      { tool: 'script', timeline: 'Writing script…', activity: 'Generating script…', message: 'Script drafted — 58 seconds, 3-act structure.', duration: 2400, partial: 'script' },
      { tool: 'voice', timeline: 'Generating voiceover…', activity: 'Synthesizing voiceover…', message: 'Voice track rendered — confident, tech-forward tone.', duration: 2000, partial: 'voice' },
      { tool: 'storyboard', timeline: 'Creating storyboard…', activity: 'Rendering storyboard frames…', message: '12-frame storyboard ready for production.', duration: 2200, partial: 'done' },
    ],
    reasoning: [
      { q: 'Why 60-second format?', a: ['Top CES videos average 58s', 'Highest engagement in first 8 seconds', 'Fits social + event screen loops'] },
      { q: 'Why product-first hook?', a: ['73% of top performers open on product', 'Avoids generic "introducing" clichés'] },
    ],
    renderOutput() {
      return `
        <div class="asset-grid">
          <div class="asset-card"><div class="asset-icon">📝</div><div class="asset-name">Script</div><div class="asset-meta">58s · 3 acts</div><div class="asset-preview">"The future isn't coming. It's here — and it fits in your pocket."</div></div>
          <div class="asset-card"><div class="asset-icon">🎙</div><div class="asset-name">Voiceover</div><div class="asset-meta">0:58 · EN</div><div class="asset-wave"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div></div>
          <div class="asset-card wide"><div class="asset-icon">🎨</div><div class="asset-name">Storyboard</div><div class="asset-meta">12 frames</div>
            <div class="storyboard-strip">
              <div class="sb-frame"><span>1</span><small>Product reveal</small></div>
              <div class="sb-frame"><span>2</span><small>Feature demo</small></div>
              <div class="sb-frame"><span>3</span><small>Use case</small></div>
              <div class="sb-frame"><span>4</span><small>CTA</small></div>
            </div>
          </div>
        </div>
        <div class="result-checklist">
          <div class="check-item done"><span>✓</span> Competitor analysis complete</div>
          <div class="check-item done"><span>✓</span> Script, voice, and storyboard generated</div>
          <div class="check-item done"><span>✓</span> Ready for video production</div>
        </div>`;
    },
  },
};

let state = { running: false, scenario: null, abort: false };

const $ = (s) => document.querySelector(s);
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

function init() {
  renderCapabilityBubbles();
  bindEvents();
  
  // Animate bubbles in with stagger
  setTimeout(() => {
    document.querySelectorAll('.capability-bubble').forEach((bubble, i) => {
      setTimeout(() => bubble.classList.add('visible'), i * 150);
    });
  }, 500);
}

function renderCapabilityBubbles() {
  const container = $('#capabilityBubbles');
  container.innerHTML = Object.values(SCENARIOS).map((s) => `
    <div class="capability-bubble" data-scenario="${s.id}">
      <span class="capability-icon">${s.icon}</span>
      <span class="capability-name">${s.title}</span>
    </div>
  `).join('');
}

function setAgentState(mode, label, desc) {
  $('#agentOrb').className = 'agent-orb-wrap' + (mode ? ` ${mode}` : '');
  $('#agentStateLabel').textContent = label;
  $('#agentStateDesc').textContent = desc;
}

function setSystemStatus(text, cls) {
  const chip = $('#systemStatus');
  chip.className = 'status-chip' + (cls ? ` ${cls}` : '');
  chip.innerHTML = `<span class="status-dot"></span>${text}`;
}

function addTimelineItem(idx, toolIds, text, status, scenario) {
  const timeline = $('#timeline');
  const names = toolIds.map((id) => scenario.tools.find((t) => t.id === id)?.name).join(' · ');
  let item = timeline.querySelector(`[data-step="${idx}"]`);
  if (!item) {
    item = document.createElement('div');
    item.dataset.step = idx;
    item.innerHTML = `<div class="timeline-dot">${idx + 1}</div><div class="timeline-content"><div class="timeline-tool">${names}</div><div class="timeline-text"></div></div>`;
    timeline.appendChild(item);
  }
  item.className = `timeline-item ${status}`;
  item.querySelector('.timeline-text').textContent = text;
  item.querySelector('.timeline-dot').textContent = status === 'done' ? '✓' : idx + 1;
}

function renderReasoning(items) {
  $('#reasoningGrid').innerHTML = items.map((r) => `
    <div class="reasoning-card"><div class="reasoning-q">${r.q}</div><ul class="reasoning-a">${r.a.map((a) => `<li>${a}</li>`).join('')}</ul></div>
  `).join('');
}

function bindExpandables() {
  document.querySelectorAll('.route-header, .comparison-header').forEach((h) => {
    h.onclick = () => h.closest('.route-card, .comparison-block')?.classList.toggle('expanded');
  });
}

function resetWorkspace() {
  state.abort = true;
  $('#timeline').innerHTML = '';
  $('#timelineSection').hidden = false;
  $('#reasoningSection').hidden = true;
  $('#outputSection').hidden = true;
  $('#glassWindow').classList.add('hidden');
  $('#resultCard').hidden = true;
  setAgentState('', 'Standing by', 'Click a capability to begin');
  setSystemStatus('Agent Ready', '');
  
  document.querySelectorAll('.capability-bubble').forEach((b) => {
    b.classList.remove('active');
  });
}

async function runScenario(scenarioId) {
  if (state.running) {
    state.abort = true;
    await delay(100);
  }

  const scenario = SCENARIOS[scenarioId];
  if (!scenario) return;

  state.running = true;
  state.abort = false;
  state.scenario = scenario;

  resetWorkspace();
  state.abort = false;

  document.querySelectorAll('.capability-bubble').forEach((b) => {
    b.classList.toggle('active', b.dataset.scenario === scenarioId);
  });

  $('#glassWindow').classList.remove('hidden');
  $('#glassWindowTitle').textContent = scenario.title;

  setAgentState('thinking', 'Parsing intent…', 'Understanding what you need.');
  setSystemStatus('Agent Thinking', 'active');
  await delay(900);
  if (state.abort) return finish();

  setAgentState('working', 'Orchestrating tools…', 'Apps are running on your behalf.');
  setSystemStatus('Tools Active', 'active');

  for (let i = 0; i < scenario.steps.length; i++) {
    if (state.abort) return finish();
    const step = scenario.steps[i];
    const toolIds = step.tools || [step.tool];

    addTimelineItem(i, toolIds, step.timeline, 'active', scenario);
    await delay(step.duration);
    if (state.abort) return finish();

    addTimelineItem(i, toolIds, step.timeline, 'done', scenario);

    if (step.partial) {
      $('#outputSection').hidden = false;
      $('#outputContent').innerHTML = scenario.renderOutput();
      bindExpandables();
    }
    await delay(300);
  }

  if (state.abort) return finish();

  $('#reasoningSection').hidden = false;
  renderReasoning(scenario.reasoning);
  $('#outputSection').hidden = false;
  $('#outputContent').innerHTML = scenario.renderOutput();
  bindExpandables();

  setAgentState('complete', 'Task complete', `${scenario.tools.length} tools used — you used zero apps.`);
  setSystemStatus('Task Complete', 'complete');

  await delay(1500);
  
  // Show result card
  $('#glassWindow').classList.add('hidden');
  $('#resultCard').style.display = 'flex';
  $('#resultCardContent').innerHTML = scenario.renderOutput();
  bindExpandables();

  finish();
}

function finish() {
  state.running = false;
  state.abort = false;
}

function bindEvents() {
  $('#capabilityBubbles').addEventListener('click', (e) => {
    const bubble = e.target.closest('.capability-bubble');
    if (bubble) runScenario(bubble.dataset.scenario);
  });

  $('#glassWindowClose').addEventListener('click', () => {
    $('#glassWindow').classList.add('hidden');
    resetWorkspace();
  });

  $('#resultCardClose').addEventListener('click', (e) => {
    e.stopPropagation();
    closeResultCard();
  });

  // Click outside result card to close it
  $('#resultCard').addEventListener('click', (e) => {
    e.stopPropagation();
  });

  document.addEventListener('click', (e) => {
    const resultCard = $('#resultCard');
    if (!resultCard.hidden && !resultCard.contains(e.target)) {
      closeResultCard();
    }
  });
  initVoiceAgent();
}

function closeResultCard() {
  $('#resultCard').style.display = 'none';
  resetWorkspace();
}

function initVoiceAgent(){

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if(!SpeechRecognition){

    console.log("Speech API not supported");
    return;
  }

  const recognition =
    new SpeechRecognition();

  recognition.lang = "en-US";
  recognition.continuous = false;
  recognition.interimResults = false;

  const orb =
    document.getElementById("agentOrb");

  orb.addEventListener(
    "click",
    ()=>{
      startListening();
    }
  );

  function startListening(){

    setAgentState(
      "thinking",
      "Listening...",
      "Speak your request"
    );

    recognition.start();
  }

  recognition.onresult = (event)=>{

    const text =
      event.results[0][0].transcript;

    console.log(
      "Voice:",
      text
    );

    handleVoiceIntent(text);
  };

  recognition.onerror = ()=>{

    setAgentState(
      "",
      "Standing by",
      "Click a capability to begin"
    );
  };

  recognition.onend = ()=>{

    if(!state.running){

      setAgentState(
        "",
        "Standing by",
        "Click a capability to begin"
      );
    }
  };
}
function handleVoiceIntent(text){

  const t =
    text.toLowerCase();

  if(
    t.includes("travel")
    ||
    t.includes("trip")
    ||
    t.includes("chengdu")
  ){
    runScenario("travel");
    return;
  }

  if(
    t.includes("food")
    ||
    t.includes("chicken")
    ||
    t.includes("order")
  ){
    runScenario("food");
    return;
  }

  if(
    t.includes("meeting")
    ||
    t.includes("calendar")
    ||
    t.includes("schedule")
  ){
    runScenario("meeting");
    return;
  }

  if(
    t.includes("chair")
    ||
    t.includes("shopping")
    ||
    t.includes("buy")
  ){
    runScenario("shopping");
    return;
  }

  if(
    t.includes("video")
    ||
    t.includes("content")
    ||
    t.includes("marketing")
  ){
    runScenario("content");
    return;
  }

  alert(
    "Sorry, I didn't understand: " +
    text
  );
}
init();

const demo = new URLSearchParams(location.search).get('demo');
if (demo && SCENARIOS[demo]) setTimeout(() => runScenario(demo), 1500);
else if (demo === '1') setTimeout(() => runScenario('travel'), 1500);
