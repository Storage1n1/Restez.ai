export default function App() {
  const demoVideoSrc = `${import.meta.env.BASE_URL}demo-phase1.mp4`

  const pillars = [
    {
      title: 'Cloud Orchestration',
      desc: 'A resilient pipeline brain that coordinates media workflows, handles recovery, and keeps production moving even when long jobs get interrupted.',
    },
    {
      title: 'Industry Software Support',
      desc: 'Built for professional pipelines with Adobe Premiere Pro and After Effects today, with Blender and DaVinci Resolve support on the roadmap.',
    },
    {
      title: 'Human-Led Automation',
      desc: 'Restez is not a one-click toy. It expands editors, media houses, and animation teams by automating heavy lifting while leaving direction and taste in human hands.',
    },
  ]

  const modules = [
    {
      name: 'Core Orchestration',
      items: [
        'Central orchestration engine for workflow control and recovery',
        'Premiere bridge for timeline assembly and edit actions',
        'State memory for resume-safe batch processing',
      ],
    },
    {
      name: 'Media Intelligence',
      items: [
        'Vision-language clip verification',
        'LLM-based visual query generation',
        'Audio transcription and alignment pipeline',
      ],
    },
    {
      name: 'Specialized Pipelines',
      items: [
        'Entity source finder with smart cropping',
        'Professional text-overlay planning and rendering',
        'Video prep, trimming, conversion, and asset normalization',
      ],
    },
    {
      name: 'Creative Expansion',
      items: [
        'Custom AE and software templates inside the workflow',
        'Scene-level custom direction filtering',
        'Cloud-based generation modules for adaptable production stacks',
      ],
    },
  ]

  const roadmap = [
    {
      phase: 'Phase 1',
      title: 'Professional video automation',
      desc: 'Production-grade tooling for media houses, animation studios, solo editors, and teams working inside real post-production pipelines.',
    },
    {
      phase: 'Phase 2',
      title: 'Semi-2D animation automation',
      desc: 'Smarter motion planning, reusable scene systems, and AI-assisted template expansion for stylized editorial and animated content.',
    },
    {
      phase: 'Phase 3',
      title: '90% 2D + LLM-aware 3D',
      desc: 'Deep automation for 2D animation workflows and intelligent 3D scene awareness that helps teams scale without ballooning hardware and staffing costs.',
    },
  ]

  const software = ['Premiere Pro', 'After Effects', 'Cloud Pipeline', 'Blender Soon', 'DaVinci Resolve Soon']

  return (
    <div className="page-shell">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <main className="container">
        <section className="top-wrap">
          <nav className="nav">
            <div className="brand">
              <div className="brand-mark">R</div>
              <div>
                <div className="brand-name">Restez.ai</div>
                <div className="brand-tag">Creative infrastructure for modern video teams</div>
              </div>
            </div>
            <div className="nav-links">
              <a href="#platform">Platform</a>
              <a href="#demo">Demo</a>
              <a href="#modules">Modules</a>
              <a href="#roadmap">Roadmap</a>
            </div>
          </nav>

          <div className="hero-grid">
            <div>
              <div className="eyebrow">Not a generic 1-click video maker</div>
              <h1>
                The cloud pipeline for <span>serious video automation</span>
              </h1>
              <p className="hero-copy">
                Restez.ai turns fragmented production tools into one adaptive system. Connect research, sourcing,
                transcription, vision filtering, templates, and pro editing software into a pipeline built for editors,
                media houses, and animation teams.
              </p>
              <div className="cta-row">
                <a href="#demo" className="btn btn-primary">Watch phase 1 demo</a>
                <a href="#modules" className="btn btn-secondary">Explore platform</a>
              </div>
              <div className="chip-row">
                {software.map((item) => (
                  <span key={item} className="chip">{item}</span>
                ))}
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-inner">
                <div className="panel-head">
                  <div>
                    <div className="tiny-label">Live Workflow Graph</div>
                    <div className="panel-title">Adaptive Production Stack</div>
                  </div>
                  <div className="status-pill">Pipeline active</div>
                </div>
                <div className="stack-grid">
                  {[
                    ['Script + Voiceover', 'Queries + Scene Logic', 'Asset Retrieval'],
                    ['Vision Verification', 'Timeline Planning', 'Premiere / AE Output'],
                    ['Custom Templates', 'Cloud Generation', 'Human Creative Control'],
                  ].map((row, i) => (
                    <div className="stack-row" key={i}>
                      {row.map((cell) => (
                        <div className="stack-box" key={cell}>
                          <div className="stack-title">{cell}</div>
                          <div className="stack-copy">Modular, replaceable, and fitted around your workflow.</div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="demo" className="section section-demo">
          <div className="section-copy">
            <div className="section-kicker">Phase 1 in action</div>
            <h2>See the current pipeline move</h2>
            <p>
              This demo shows the first stage of Restez.ai in action: a professional automation layer for real editing workflows,
              not a toy app. It is built to support editors and teams, then expand into larger animation and cloud-generation systems.
            </p>
          </div>
          <div className="demo-card">
            <video controls playsInline preload="metadata" className="demo-video">
              <source src={demoVideoSrc} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </section>

        <section id="platform" className="section cards-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="glass-card">
              <div className="icon-spark" />
              <h3>{pillar.title}</h3>
              <p>{pillar.desc}</p>
            </div>
          ))}
        </section>

        <section id="modules" className="section">
          <div className="section-copy narrow">
            <div className="section-kicker">Modular system</div>
            <h2>Purpose-built modules for real production environments</h2>
            <p>
              Every team runs differently. Restez is designed as a flexible architecture, not a rigid app. Add components,
              swap workers, and fit the stack into the software and editorial logic you already trust.
            </p>
          </div>
          <div className="module-grid">
            {modules.map((group) => (
              <div key={group.name} className="module-card">
                <h3>{group.name}</h3>
                <div className="module-list">
                  {group.items.map((item) => (
                    <div key={item} className="module-item">
                      <span className="dot" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section impact-section">
          <div className="impact-wrap">
            <div>
              <div className="section-kicker cyan">Why it matters</div>
              <h2>More output, less friction, zero creative flattening</h2>
            </div>
            <div className="impact-grid">
              {[
                'Reduce dependency on oversized teams for repetitive editorial tasks',
                'Break through hardware bottlenecks with cloud-based generation and processing',
                'Keep human taste, timing, and narrative direction at the center',
                'Build reusable production systems for agencies, media houses, and creators',
              ].map((point) => (
                <div key={point} className="impact-box">{point}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="roadmap" className="section">
          <div className="section-copy narrow">
            <div className="section-kicker">Roadmap</div>
            <h2>Built in stages, aimed at a much bigger creative future</h2>
          </div>
          <div className="roadmap-grid">
            {roadmap.map((item) => (
              <div key={item.phase} className="roadmap-card">
                <div className="phase">{item.phase}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section position-section">
          <div className="position-card">
            <div>
              <div className="section-kicker soft">Positioning</div>
              <h2>Not here to replace creators. Here to make elite production systems accessible.</h2>
              <p>
                Restez.ai gives smaller teams the kind of pipeline power that used to demand huge budgets, deep hardware benches,
                or large technical crews.
              </p>
            </div>
            <a href="#demo" className="btn btn-primary">Replay demo</a>
          </div>
        </section>
      </main>
    </div>
  )
}
