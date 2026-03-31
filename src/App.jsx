import { useState } from 'react'

export default function App() {
  const demoVideoSrc = `${import.meta.env.BASE_URL}demo-phase1.mp4`
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitState, setSubmitState] = useState({ type: '', message: '' })

  const pillars = [
    {
      title: 'Agency-Ready Automation',
      desc: 'Built for video agencies that need faster turnaround without hiring more coordinators, editors, and asset wranglers for every account.',
    },
    {
      title: 'Production Software Layer',
      desc: 'Works around real post-production tools, with Premiere Pro and After Effects in the current pipeline and more software support expanding from there.',
    },
    {
      title: 'Human-Controlled Output',
      desc: 'Restez removes repetitive production work while keeping timing, visual taste, client notes, and creative direction in human hands.',
    },
  ]

  const modules = [
    {
      name: 'Core Orchestration',
      items: [
        'Central pipeline control for jobs, retries, and recovery',
        'Timeline assembly hooks for professional editing workflows',
        'State memory for multi-step, resume-safe processing',
      ],
    },
    {
      name: 'Media Intelligence',
      items: [
        'Script-driven scene interpretation and search logic',
        'Vision-language verification for clip relevance',
        'Transcription and timing alignment for edits',
      ],
    },
    {
      name: 'Production Systems',
      items: [
        'Asset retrieval, trimming, and format normalization',
        'Text-overlay planning and template-aware rendering',
        'Delivery-ready video prep for publishing workflows',
      ],
    },
    {
      name: 'Expansion Layer',
      items: [
        'Custom After Effects and motion template support',
        'Cloud generation modules for heavier creative workloads',
        'Future animation-oriented pipeline modules',
      ],
    },
  ]

  const roadmap = [
    {
      phase: 'Phase 1',
      title: 'Video agency automation',
      desc: 'A usable workflow layer for agencies producing repeatable content at speed with professional software still in the loop.',
    },
    {
      phase: 'Phase 2',
      title: 'Template-driven motion systems',
      desc: 'Reusable scene logic, template expansion, and more automated assembly for recurring client formats and series content.',
    },
    {
      phase: 'Phase 3',
      title: 'Animation and cloud-heavy pipelines',
      desc: 'Deeper automation for advanced 2D and mixed-media production systems that need more than a basic video editor stack.',
    },
  ]

  const software = ['Premiere Pro', 'After Effects', 'Scene Planning', 'Asset Retrieval', 'Cloud Pipeline']

  const workflow = [
    {
      step: '01',
      title: 'Input script',
      desc: 'Start with a client script, voiceover, or approved outline. The system reads structure, hooks, pacing, and scene intent.',
    },
    {
      step: '02',
      title: 'System processes scenes + assets',
      desc: 'Restez pulls relevant media, verifies fit, plans overlays, aligns timing, and prepares the sequence logic around your workflow.',
    },
    {
      step: '03',
      title: 'Output ready-to-publish video',
      desc: 'Editors receive a structured production output that is faster to polish, approve, and deliver across recurring content jobs.',
    },
  ]

  const proofStats = [
    { label: 'Input', value: '120-word script' },
    { label: 'Output', value: '45-sec edited video' },
    { label: 'Time', value: '3 min pipeline pass' },
    { label: 'Manual work saved', value: '80%' },
  ]

  const pricing = [
    {
      title: 'System setup',
      desc: 'One-time onboarding and workflow mapping for your content pipeline, software stack, and recurring formats.',
    },
    {
      title: 'Monthly platform fee',
      desc: 'Recurring access for agencies running the orchestration layer across clients, editors, and production jobs.',
    },
    {
      title: 'Usage expansion',
      desc: 'Higher-volume teams unlock more processing, more templates, and more automation modules as output grows.',
    },
  ]

  async function handleEarlyAccessSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    setIsSubmitting(true)
    setSubmitState({ type: '', message: '' })

    try {
      const response = await fetch('https://formsubmit.co/ajax/saksham44Swami@gmail.com', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      const data = await response.json()

      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'Submission failed')
      }

      form.reset()
      setSubmitState({
        type: 'success',
        message: 'Request received. We will reach out by email after reviewing your workflow.',
      })
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: 'Submission failed. Please try again in a moment or email saksham44Swami@gmail.com directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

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
                <div className="brand-tag">AI production system for video agencies</div>
              </div>
            </div>
            <div className="nav-links">
              <a href="#how-it-works">How it works</a>
              <a href="#demo">Demo</a>
              <a href="#roi">ROI</a>
              <a href="#pricing">Business model</a>
            </div>
          </nav>

          <div className="hero-grid">
            <div>
              <div className="eyebrow">Built for agencies running repeatable video production</div>
              <h1>
                Turn scripts into <span>production-ready videos</span> in minutes
              </h1>
              <p className="hero-copy">
                Turn scripts into production-ready videos in minutes using a modular AI pipeline. Restez.ai is focused on
                video agencies that need faster turnaround, lower manual coordination, and a system that already fits real
                editing workflows.
              </p>
              <div className="cta-row">
                <a href="#early-access" className="btn btn-primary">Get Early Access</a>
                <a href="#demo" className="btn btn-secondary">Watch live demo</a>
              </div>
              <div className="chip-row">
                {software.map((item) => (
                  <span key={item} className="chip">{item}</span>
                ))}
              </div>
              <div className="proof-strip">
                {proofStats.map((item) => (
                  <div key={item.label} className="proof-pill">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-inner">
                <div className="panel-head">
                  <div>
                    <div className="tiny-label">Live Workflow Graph</div>
                    <div className="panel-title">Agency Content Pipeline</div>
                  </div>
                  <div className="status-pill">Usable now</div>
                </div>
                <div className="stack-grid">
                  {[
                    ['Script + Brief', 'Scene Logic', 'Asset Retrieval'],
                    ['Clip Verification', 'Overlay Planning', 'Timeline Build'],
                    ['Template Output', 'Editor Review', 'Publish Prep'],
                  ].map((row, i) => (
                    <div className="stack-row" key={i}>
                      {row.map((cell) => (
                        <div className="stack-box" key={cell}>
                          <div className="stack-title">{cell}</div>
                          <div className="stack-copy">Each block removes repetitive production work without flattening creative control.</div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section">
          <div className="section-copy narrow">
            <div className="section-kicker">How it works</div>
            <h2>From script to delivery in a clear three-step production flow</h2>
            <p>
              The point is not to show a concept. The point is to show a usable system that removes the slowest production
              work between brief approval and final edit delivery.
            </p>
          </div>
          <div className="workflow-grid">
            {workflow.map((item) => (
              <div key={item.step} className="workflow-card">
                <div className="phase">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="demo" className="section section-demo">
          <div className="section-copy">
            <div className="section-kicker">Proof in motion</div>
            <h2>See the working pipeline, not just the idea</h2>
            <p>
              This demo shows the system turning production inputs into structured output for a real agency workflow. It clarifies
              what goes in, what the pipeline does, and what comes out ready for editors to finalize.
            </p>
            <div className="demo-proof">
              <div className="demo-proof-item">
                <span>Before</span>
                <strong>Manual searching, clip checking, timing, overlays, and assembly</strong>
              </div>
              <div className="demo-proof-item">
                <span>After</span>
                <strong>A structured first-pass edit pipeline that compresses hours into minutes</strong>
              </div>
            </div>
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

        <section id="roi" className="section impact-section">
          <div className="impact-wrap">
            <div>
              <div className="section-kicker cyan">ROI snapshot</div>
              <h2>Why agencies pay for this instead of adding more manual production overhead</h2>
            </div>
            <div className="impact-grid">
              {[
                'Handle more client output without scaling headcount linearly',
                'Cut the repetitive pre-edit workload that slows delivery and margin',
                'Standardize quality across recurring formats, editors, and client accounts',
                'Turn automation into a workflow advantage instead of a toy feature',
              ].map((point) => (
                <div key={point} className="impact-box">{point}</div>
              ))}
            </div>
          </div>
        </section>

        <section id="modules" className="section">
          <div className="section-copy narrow">
            <div className="section-kicker">System modules</div>
            <h2>Purpose-built components for real production environments</h2>
            <p>
              Every agency runs a little differently. Restez is structured as a modular production layer so the system can fit
              recurring content pipelines instead of forcing teams into a rigid app.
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

        <section id="early-access" className="section">
          <div className="lead-wrap">
            <div className="section-copy">
              <div className="section-kicker">Early access</div>
              <h2>Request a pipeline setup review</h2>
              <p>
                Tell us who you are, what kind of content you produce, and where your production bottlenecks are. Your request
                will be emailed directly for follow-up.
              </p>
            </div>
            <form className="lead-form" onSubmit={handleEarlyAccessSubmit}>
              <input type="hidden" name="_subject" value="Restez Early Access Request" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="_honey" className="honey-field" tabIndex="-1" autoComplete="off" />

              <label className="field">
                <span>Name</span>
                <input type="text" name="name" placeholder="Your full name" required />
              </label>

              <label className="field">
                <span>Email</span>
                <input type="email" name="email" placeholder="you@company.com" required />
              </label>

              <label className="field">
                <span>Company</span>
                <input type="text" name="company" placeholder="Agency or studio name" required />
              </label>

              <label className="field">
                <span>Monthly video volume</span>
                <input type="text" name="video_volume" placeholder="e.g. 40 client videos per month" required />
              </label>

              <label className="field field-full">
                <span>Workflow pain point</span>
                <textarea
                  name="workflow_pain"
                  rows="4"
                  placeholder="What takes the most time right now: sourcing, verification, timeline prep, templates, revisions, or delivery?"
                  required
                />
              </label>

              <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Get Early Access'}
              </button>

              {submitState.message ? (
                <p className={`form-status form-status-${submitState.type}`}>{submitState.message}</p>
              ) : null}
            </form>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="section-copy narrow">
            <div className="section-kicker">Business model</div>
            <h2>Clear path to revenue from setup, software access, and scale</h2>
            <p>
              The monetization is not vague. Agencies pay to get the system configured, then continue paying to run and expand
              the automation layer across production volume.
            </p>
          </div>
          <div className="workflow-grid pricing-grid">
            {pricing.map((item) => (
              <div key={item.title} className="workflow-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="roadmap" className="section">
          <div className="section-copy narrow">
            <div className="section-kicker">Roadmap</div>
            <h2>Start with agencies, then widen the production stack</h2>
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
              <div className="section-kicker soft">Next step</div>
              <h2>Want this installed into your agency workflow?</h2>
              <p>
                Get early access to the pipeline, discuss your recurring content format, and see how Restez can remove the slowest
                manual production steps from your team.
              </p>
            </div>
            <a href="#early-access" className="btn btn-primary">Get Early Access</a>
          </div>
        </section>
      </main>
    </div>
  )
}
