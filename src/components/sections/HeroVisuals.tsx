export function HomeHeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hm-glow" />
      <div className="hm-browser">
        <div className="hm-bar">
          <div className="hm-dot" style={{ background: "#ff5f57" }} />
          <div className="hm-dot" style={{ background: "#febc2e" }} />
          <div className="hm-dot" style={{ background: "#28c840" }} />
          <div className="hm-url">mybusiness.com</div>
        </div>
        <div>
          <div className="hm-site-nav">
            <div className="hm-site-nav-logo" />
            <div className="hm-site-nav-cta" />
          </div>
          <div className="hm-site-hero">
            <div className="hm-h" />
            <div className="hm-h hm-accent" />
            <div className="hm-h hm-w70" />
            <div className="hm-p" />
            <div className="hm-p hm-w80" />
            <div className="hm-p hm-w65" />
            <div className="hm-btn" />
          </div>
          <div className="hm-cards">
            <div className="hm-card" />
            <div className="hm-card" />
            <div className="hm-card" />
          </div>
        </div>
      </div>
      <div className="hm-notif-wrap">
        <div className="hm-notif">
          <span className="hm-notif-icon">📩</span>
          <div>
            <div className="hm-notif-title">New lead received</div>
            <div className="hm-notif-sub">Just now · from your website</div>
          </div>
        </div>
      </div>
      <div className="hm-badge-speed">
        <span className="hm-badge-num">98</span>
        <span className="hm-badge-lbl">Page Speed</span>
      </div>
      <div className="hm-badge-seo">
        <span className="hm-check">✓</span>
        <span className="hm-seo-lbl">SEO Optimized</span>
      </div>
    </div>
  );
}

export function StarterHeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hm-glow" />
      <div className="hm-browser">
        <div className="hm-bar">
          <div className="hm-dot" style={{ background: "#ff5f57" }} />
          <div className="hm-dot" style={{ background: "#febc2e" }} />
          <div className="hm-dot" style={{ background: "#28c840" }} />
          <div className="hm-url">yourbusiness.com · 3 custom pages</div>
        </div>
        <div>
          <div className="hm-site-nav">
            <div className="hm-site-nav-logo" />
            <div className="hm-site-nav-cta" />
          </div>
          <div className="hm-site-hero">
            <div className="hm-h" />
            <div className="hm-h hm-accent" />
            <div className="hm-h hm-w70" />
            <div className="hm-p" />
            <div className="hm-p hm-w80" />
            <div className="hm-p hm-w65" />
            <div className="hm-btn" />
          </div>
          <div className="hm-cards">
            <div className="hm-card" />
            <div className="hm-card" />
            <div className="hm-card" />
          </div>
        </div>
      </div>
      <div className="hm-notif-wrap">
        <div className="hm-notif">
          <span className="hm-notif-icon">🚀</span>
          <div>
            <div className="hm-notif-title">Delivered in 2–3 days</div>
            <div className="hm-notif-sub">SEO-ready · Mobile-first</div>
          </div>
        </div>
      </div>
      <div className="hm-badge-speed">
        <span className="hm-badge-num">$19</span>
        <span className="hm-badge-lbl">One-Time USD</span>
      </div>
      <div className="hm-badge-seo">
        <span className="hm-check">✓</span>
        <span className="hm-seo-lbl">Zero Monthly Fees</span>
      </div>
    </div>
  );
}

export function SeoHeroVisual() {
  const barHeights = ["30%", "42%", "38%", "58%", "72%", "86%", "100%"];
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hm-glow" />
      <div className="hm-browser">
        <div className="hm-bar">
          <div className="hm-dot" style={{ background: "#ff5f57" }} />
          <div className="hm-dot" style={{ background: "#febc2e" }} />
          <div className="hm-dot" style={{ background: "#28c840" }} />
          <div className="hm-url">search-console · keyword rankings</div>
        </div>
        <div className="seo-dash-header">
          <div className="seo-dash-title" />
          <div className="seo-dash-sub" />
        </div>
        <div className="seo-rows">
          <div className="seo-row">
            <div className="seo-kw" />
            <div className="seo-pos p1">#1</div>
            <div className="seo-up">▲ 14</div>
          </div>
          <div className="seo-row">
            <div className="seo-kw sm" />
            <div className="seo-pos p2">#2</div>
            <div className="seo-up">▲ 9</div>
          </div>
          <div className="seo-row">
            <div className="seo-kw" />
            <div className="seo-pos p3">#4</div>
            <div className="seo-up">▲ 6</div>
          </div>
          <div className="seo-row">
            <div className="seo-kw sm" />
            <div className="seo-pos p3">#5</div>
            <div className="seo-up">▲ 3</div>
          </div>
        </div>
        <div className="seo-chart">
          <div className="seo-chart-label">Organic traffic — last 7 weeks</div>
          <div className="seo-bars">
            {barHeights.map((h, i) => (
              <div key={i} className="seo-bar" style={{ height: h }} />
            ))}
          </div>
        </div>
      </div>
      <div className="hm-notif-wrap">
        <div className="hm-notif">
          <span className="hm-notif-icon">📈</span>
          <div>
            <div className="hm-notif-title">Traffic up 3× this month</div>
            <div className="hm-notif-sub">Organic · Google Search</div>
          </div>
        </div>
      </div>
      <div className="hm-badge-speed">
        <span className="hm-badge-num">#1</span>
        <span className="hm-badge-lbl">Google Rank</span>
      </div>
      <div className="hm-badge-seo">
        <span className="hm-check">✓</span>
        <span className="hm-seo-lbl">Page 1 Ranked</span>
      </div>
    </div>
  );
}

export function MarketingHeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hm-glow" />
      <div className="hm-browser">
        <div className="hm-bar">
          <div className="hm-dot" style={{ background: "#ff5f57" }} />
          <div className="hm-dot" style={{ background: "#febc2e" }} />
          <div className="hm-dot" style={{ background: "#28c840" }} />
          <div className="hm-url">campaign-dashboard · this month</div>
        </div>
        <div className="dm-dash-header">
          <div
            className="dm-platform-dot"
            style={{ background: "linear-gradient(135deg,#405de6,#833ab4,#fd1d1d)" }}
          />
          <div className="dm-dash-titles">
            <div className="dm-dash-title" />
            <div className="dm-dash-sub" />
          </div>
        </div>
        <div className="dm-metrics">
          <div className="dm-metric">
            <div className="dm-metric-val">12.4k</div>
            <div className="dm-metric-lbl">Reach</div>
            <div className="dm-metric-up">▲ 38%</div>
          </div>
          <div className="dm-metric">
            <div className="dm-metric-val">842</div>
            <div className="dm-metric-lbl">Clicks</div>
            <div className="dm-metric-up">▲ 22%</div>
          </div>
          <div className="dm-metric">
            <div className="dm-metric-val">5.0×</div>
            <div className="dm-metric-lbl">ROAS</div>
            <div className="dm-metric-up">▲ 1.2×</div>
          </div>
        </div>
        <div className="dm-channels">
          <div className="dm-channel-row">
            <div
              className="dm-channel-icon"
              style={{ background: "linear-gradient(135deg,#1877f2,#0a5dc8)" }}
            />
            <div className="dm-channel-bar-wrap">
              <div className="dm-channel-bar" style={{ width: "82%" }} />
            </div>
            <div className="dm-channel-pct">82%</div>
          </div>
          <div className="dm-channel-row">
            <div
              className="dm-channel-icon"
              style={{ background: "linear-gradient(135deg,#405de6,#fd1d1d)" }}
            />
            <div className="dm-channel-bar-wrap">
              <div className="dm-channel-bar" style={{ width: "65%" }} />
            </div>
            <div className="dm-channel-pct">65%</div>
          </div>
          <div className="dm-channel-row">
            <div
              className="dm-channel-icon"
              style={{ background: "linear-gradient(135deg,#34a853,#0d652d)" }}
            />
            <div className="dm-channel-bar-wrap">
              <div className="dm-channel-bar" style={{ width: "51%" }} />
            </div>
            <div className="dm-channel-pct">51%</div>
          </div>
        </div>
      </div>
      <div className="hm-notif-wrap">
        <div className="hm-notif">
          <span className="hm-notif-icon">🎯</span>
          <div>
            <div className="hm-notif-title">12 new leads today</div>
            <div className="hm-notif-sub">From your ad campaigns</div>
          </div>
        </div>
      </div>
      <div className="hm-badge-speed">
        <span className="hm-badge-num">5×</span>
        <span className="hm-badge-lbl">ROAS</span>
      </div>
      <div className="hm-badge-seo">
        <span className="hm-check">✓</span>
        <span className="hm-seo-lbl">Campaigns Live</span>
      </div>
    </div>
  );
}

export function MobileHeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hm-glow" />
      <div className="phone-wrap">
        <div className="phone-frame">
          <div className="phone-notch" />
          <div className="phone-screen">
            <div className="app-header">
              <div className="app-logo" />
              <div className="app-avatar" />
            </div>
            <div className="app-hero-card">
              <div className="app-card-title" />
              <div className="app-card-sub" />
              <div className="app-cta-pill" />
            </div>
            <div className="app-tiles">
              <div className="app-tile">
                <div className="app-tile-icon" style={{ background: "rgba(201,168,76,.3)" }} />
                <div className="app-tile-label" />
                <div className="app-tile-sub" />
              </div>
              <div className="app-tile">
                <div className="app-tile-icon" style={{ background: "rgba(99,179,237,.2)" }} />
                <div className="app-tile-label" />
                <div className="app-tile-sub" />
              </div>
              <div className="app-tile">
                <div className="app-tile-icon" style={{ background: "rgba(154,230,180,.2)" }} />
                <div className="app-tile-label" />
                <div className="app-tile-sub" />
              </div>
              <div className="app-tile">
                <div className="app-tile-icon" style={{ background: "rgba(251,182,206,.2)" }} />
                <div className="app-tile-label" />
                <div className="app-tile-sub" />
              </div>
            </div>
            <div className="app-nav">
              <div className="app-nav-dot active" />
              <div className="app-nav-dot" />
              <div className="app-nav-dot" />
              <div className="app-nav-dot" />
            </div>
          </div>
        </div>
      </div>
      <div className="hm-notif-wrap">
        <div className="hm-notif">
          <span className="hm-notif-icon">⭐</span>
          <div>
            <div className="hm-notif-title">4.9 App Store Rating</div>
            <div className="hm-notif-sub">500+ reviews · iOS &amp; Android</div>
          </div>
        </div>
      </div>
      <div className="hm-badge-speed" style={{ right: 0 }}>
        <span className="hm-badge-num">50+</span>
        <span className="hm-badge-lbl">Apps Live</span>
      </div>
      <div className="hm-badge-seo">
        <span className="hm-check">✓</span>
        <span className="hm-seo-lbl">iOS &amp; Android</span>
      </div>
    </div>
  );
}
