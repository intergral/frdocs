---
hide:
  - navigation
  - toc
---

<!-- Homepage layout: "Concept C" (Dec 2026). Styles live in stylesheets/fr-style.css (classes start with frh-);
     the stack + goal picker is javascripts/fr-home.js. To change where the picker sends people, edit the PATHS list in that file. -->

<div class="frh">

<section class="frh-hero" aria-labelledby="frh-title">
  <h1 id="frh-title">What are you working on today?</h1>
  <p class="frh-lead">Tell us your stack and your goal. We'll take you straight to the right guide.</p>

  <div class="frh-pickers">
    <fieldset class="frh-picker" data-frh-group="stack">
      <legend>Step 1 · My stack</legend>
      <div class="frh-options">
        <button type="button" class="frh-option" data-frh-value="cf" aria-pressed="true">Adobe ColdFusion</button>
        <button type="button" class="frh-option" data-frh-value="lucee" aria-pressed="false">Lucee</button>
        <button type="button" class="frh-option" data-frh-value="java" aria-pressed="false">Java (Tomcat, JBoss…)</button>
        <button type="button" class="frh-option" data-frh-value="docker" aria-pressed="false">Docker</button>
      </div>
    </fieldset>
    <fieldset class="frh-picker" data-frh-group="goal">
      <legend>Step 2 · I want to</legend>
      <div class="frh-options">
        <button type="button" class="frh-option" data-frh-value="install" aria-pressed="true">Install FusionReactor</button>
        <button type="button" class="frh-option" data-frh-value="slow" aria-pressed="false">Find a slowdown</button>
        <button type="button" class="frh-option" data-frh-value="alerts" aria-pressed="false">Set up alerts</button>
        <button type="button" class="frh-option" data-frh-value="license" aria-pressed="false">Manage my license</button>
      </div>
    </fieldset>
  </div>

  <div class="frh-path" aria-live="polite">
    <span class="frh-path-label">YOUR GUIDE</span>
    <span class="frh-path-text" id="frh-path-text">Install FusionReactor on Adobe ColdFusion: ColdFusion &amp; databases</span>
    <a class="frh-cta" id="frh-path-link" href="/Best-Practices/Installation/CF-guide/">Open the guide →</a>
  </div>
</section>

<section class="frh-section" aria-labelledby="frh-start">
  <div class="frh-section-head">
    <div>
      <h2 id="frh-start">New here? Start in 3 steps</h2>
      <p>From sign-up to your first look at your app.</p>
    </div>
  </div>
  <div class="frh-grid-3">
    <a class="frh-card" href="https://app.fusionreactor.io/auth/login">
      <span class="frh-num">1</span>
      <span class="frh-card-title">Create your account</span>
      <span class="frh-card-text">Signing up is easy and only takes a few minutes.</span>
    </a>
    <a class="frh-card" href="/Getting-started/install-fr/">
      <span class="frh-num">2</span>
      <span class="frh-card-title">Install FusionReactor</span>
      <span class="frh-card-text">Configure FusionReactor to monitor your stack.</span>
    </a>
    <a class="frh-card" href="/Getting-started/intro-to-fr/">
      <span class="frh-num">3</span>
      <span class="frh-card-title">Start your FR journey</span>
      <span class="frh-card-text">Familiarize yourself with our monitoring platform.</span>
    </a>
  </div>
</section>

<section class="frh-section" aria-labelledby="frh-symptoms">
  <div class="frh-section-head">
    <div>
      <h2 id="frh-symptoms">Troubleshoot by symptom</h2>
      <p>Start from what you're seeing, not from the feature name.</p>
    </div>
    <a href="/Getting-started/Tutorials/Overview/">All tutorials →</a>
  </div>
  <div class="frh-grid-4">
    <a class="frh-card" href="/Getting-started/Troubleshooting/identify-slow-requests/">
      <svg viewBox="0 0 200 52" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,44 30,42 60,43 90,38 120,40 140,12 160,9 200,7" fill="none" stroke="#2599CC" stroke-width="3"/></svg>
      <span class="frh-card-title">Pages got slow</span>
      <span class="frh-card-text">Find the real cause of slow requests.</span>
    </a>
    <a class="frh-card" href="/Getting-started/Tutorials/memory-leaks/">
      <svg viewBox="0 0 200 52" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,48 40,42 80,34 120,26 160,16 200,6" fill="none" stroke="#2599CC" stroke-width="3"/><line x1="0" y1="7" x2="200" y2="7" stroke="#FE7A26" stroke-width="2" stroke-dasharray="6 6"/></svg>
      <span class="frh-card-title">Memory keeps rising</span>
      <span class="frh-card-text">Detect and analyse memory leaks.</span>
    </a>
    <a class="frh-card" href="/Getting-started/Tutorials/resolve-slow-queries/">
      <svg viewBox="0 0 200 52" aria-hidden="true"><rect x="0" y="6" width="40" height="10" rx="3" fill="#BFE6F7"/><rect x="44" y="21" width="130" height="10" rx="3" fill="#FE7A26"/><rect x="178" y="36" width="22" height="10" rx="3" fill="#BFE6F7"/></svg>
      <span class="frh-card-title">A query is holding things up</span>
      <span class="frh-card-text">Resolve slow database queries.</span>
    </a>
    <a class="frh-card" href="/Data-insights/Features/CPU-Sampler/CPU-Sampler/">
      <svg viewBox="0 0 200 52" preserveAspectRatio="none" aria-hidden="true"><rect x="0" y="6" width="200" height="40" rx="6" fill="#BFE6F7"/><rect x="0" y="6" width="186" height="40" rx="6" fill="#2599CC"/></svg>
      <span class="frh-card-title">CPU is maxed out</span>
      <span class="frh-card-text">See which threads and methods use the CPU.</span>
    </a>
  </div>
</section>

<section class="frh-section" aria-labelledby="frh-learn">
  <div class="frh-section-head">
    <div>
      <h2 id="frh-learn">Keep learning</h2>
      <p>Guides for when you're up and running.</p>
    </div>
  </div>
  <div class="frh-grid-3">
    <a class="frh-card frh-soft" href="/Getting-started/Tutorials/know-the-ui/">
      <span class="frh-tag">Application observability</span>
      <span class="frh-card-title">Get to know the UI</span>
      <span class="frh-card-text">A tour of the main views and where to find things.</span>
    </a>
    <a class="frh-card frh-soft" href="/Getting-started/Tutorials/crash-troubleshoot-onprem/">
      <span class="frh-tag">Performance analysis</span>
      <span class="frh-card-title">Post-crash troubleshooting</span>
      <span class="frh-card-text">Work out what happened after a server crash.</span>
    </a>
    <a class="frh-card frh-soft" href="/Getting-started/Tutorials/otel-shipping/">
      <span class="frh-tag">OpenTelemetry</span>
      <span class="frh-card-title">OTel shipping with FusionReactor</span>
      <span class="frh-card-text">Send your telemetry on with OpenTelemetry.</span>
    </a>
  </div>
</section>

<section class="frh-section frh-bottom">
  <div class="frh-opspilot">
    <span class="frh-tag">Need cloud observability?</span>
    <h2>Want full-stack observability?</h2>
    <p>OTel, cloud dashboards, alerting, log monitoring, and AI-powered insights. Try OpsPilot, our cloud-native platform.</p>
    <a class="frh-cta" href="https://app.opspilot.com">Explore OpsPilot</a>
  </div>
  <div class="frh-help">
    <h2>What's new</h2>
    <p>The latest features and fixes in the FusionReactor Agent.</p>
    <a class="frh-btn frh-btn--solid" href="/Latest-updates/WhatsNew/">What's new</a>
    <a class="frh-btn frh-btn--line" href="/Latest-updates/release-notes/">Release notes</a>
  </div>
</section>

<section class="frh-about" aria-labelledby="frh-what">
  <h2 id="frh-what">What is FusionReactor?</h2>
  <p>FusionReactor is an <strong>on-premise application performance monitoring (APM)</strong> agent for Java and ColdFusion applications. It installs directly on your server and gives you real-time visibility into requests, transactions, JDBC queries, memory, CPU, threads, and more, all without sending data to the cloud. The <strong>FusionReactor Agent</strong> is the core component; everything runs locally on your infrastructure, giving you full control over your data.</p>
  <p>For full-stack observability including OpenTelemetry, cloud dashboards, alerting, log monitoring, and AI-powered insights, check out <a href="https://docs.opspilot.com">OpsPilot</a>, our cloud-native observability platform.</p>
</section>

</div>
