import { WaitlistForm } from "@/components/waitlist-form";

function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 15.5 12 3l8 12.5-8 5.5-8-5.5Z" fill="#fff" opacity="0.92" />
      <path d="M12 3 4 15.5 12 21V3Z" fill="#fff" opacity="0.55" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* ============================ NAV ============================ */}
      <div className="nav-outer">
        <div className="wrap">
          <nav className="nav" aria-label="Primary">
            <a className="brand" href="#top" style={{ textDecoration: "none" }}>
              <span className="mark">
                <BrandMark />
              </span>
              Whetstone
            </a>
            <div className="links">
              <a href="#how">How it works</a>
              <a href="#different">Why it&apos;s different</a>
              <a href="#story">The story</a>
            </div>
            <a
              href="#waitlist"
              className="btn btn--primary"
              style={{ padding: "11px 22px" }}
            >
              Join the waitlist
            </a>
          </nav>
        </div>
      </div>

      {/* ============================ HERO ============================ */}
      <header className="hero" id="top">
        <div className="hero-bg">
          <div className="blob3" />
        </div>
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <span className="dot" />
                AI-graded interview prep
              </span>
              <h1 className="h-display" style={{ marginTop: "var(--s-5)" }}>
                You know the answer. But would it actually{" "}
                <em>pass the interview?</em>
              </h1>
              <p className="lede">
                Whetstone grades your interview answers with AI — so you practice
                saying them out loud, get told exactly what you missed, and walk
                in knowing your answers hold up.
              </p>
              <div className="cta-row">
                <a href="#waitlist" className="btn btn--primary btn--lg">
                  Join the waitlist <span className="arr">→</span>
                </a>
                <a href="#how" className="btn btn--outline btn--lg">
                  See how it works
                </a>
              </div>
              <div className="reassure">
                <span className="avatar-stack">
                  <span style={{ background: "var(--c-lav-deep)" }}>D</span>
                  <span style={{ background: "var(--c-peach-deep)" }}>S</span>
                  <span style={{ background: "var(--c-sage-deep)" }}>K</span>
                  <span style={{ background: "var(--c-sky-deep)" }}>M</span>
                </span>
                Built for developers prepping for the real thing. No credit card,
                just early access.
              </div>
            </div>

            {/* product mockup — supporting visual */}
            <div
              className="mockup"
              aria-label="Example of AI feedback on a practice answer"
            >
              <div className="window">
                <div className="bar">
                  <i style={{ background: "#F5A9A4" }} />
                  <i style={{ background: "#FBD089" }} />
                  <i style={{ background: "#A8C39B" }} />
                  <span className="url">
                    whetstone.app / session · system-design
                  </span>
                </div>
                <div className="screen">
                  <div className="fb-card">
                    <div className="fb-q">
                      <div>
                        <div className="qlabel">{"// Behavioral · Q4"}</div>
                        <h4>Design a URL shortener. Walk me through it.</h4>
                      </div>
                      <span
                        className="eyebrow sage"
                        style={{ fontSize: "11px", padding: "6px 11px" }}
                      >
                        <span className="dot" />
                        Graded
                      </span>
                    </div>

                    <div className="score-pod">
                      <div className="ring">
                        <div className="score">
                          <b>7</b>
                          <span>/10</span>
                        </div>
                      </div>
                      <div className="verdict">
                        <div className="v-t">Solid — almost there.</div>
                        <div className="v-s">
                          Strong core design. One scaling gap kept it from a
                          pass.
                        </div>
                      </div>
                    </div>

                    <div className="fb-list">
                      <div className="fb-block covered">
                        <div className="fb-h">
                          <span
                            className="pin"
                            style={{ background: "var(--c-sage-soft)" }}
                          >
                            <svg
                              className="icon-tick"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                d="m5 12 5 5L20 6"
                                stroke="#6E9A5E"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          What you covered
                        </div>
                        <div className="fb-item">
                          <span className="tick">
                            <svg
                              className="icon-tick"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                d="m5 12 5 5L20 6"
                                stroke="#fff"
                                strokeWidth="3.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          Hashing scheme &amp; collision handling
                        </div>
                        <div className="fb-item">
                          <span className="tick">
                            <svg
                              className="icon-tick"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                d="m5 12 5 5L20 6"
                                stroke="#fff"
                                strokeWidth="3.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          Read-heavy traffic &amp; cache layer
                        </div>
                      </div>

                      <div className="fb-block missed">
                        <div className="fb-h">
                          <span
                            className="pin"
                            style={{ background: "var(--c-peach-soft)" }}
                          >
                            <svg
                              className="icon-tick"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                d="M12 7v6M12 17h.01"
                                stroke="#E89254"
                                strokeWidth="2.6"
                                strokeLinecap="round"
                              />
                            </svg>
                          </span>
                          What you missed
                        </div>
                        <div className="fb-item">
                          <span className="tick">
                            <svg
                              className="icon-tick"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <path
                                d="M12 7v6M12 16h.01"
                                stroke="#fff"
                                strokeWidth="2.8"
                                strokeLinecap="round"
                              />
                            </svg>
                          </span>
                          How the key space scales — you didn&apos;t address
                          running out of short codes at volume.
                        </div>
                      </div>
                    </div>

                    <div className="fb-foot">
                      <span className="fb-next">
                        Suggested next <span className="arr">→</span> Try again
                        with this in mind
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ============================ PROBLEM ============================ */}
      <section className="section">
        <div className="wrap">
          <div className="problem">
            <div className="pad">
              <span
                className="eyebrow"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "#D9D6E4",
                }}
              >
                <span
                  className="dot"
                  style={{ background: "var(--c-peach)" }}
                />
                The problem
              </span>
              <h2 className="h2" style={{ marginTop: "var(--s-5)" }}>
                Re-reading flashcards isn&apos;t practice.
              </h2>
              <p className="big">
                You can recognize the right answer when you see it — and still{" "}
                <strong>
                  freeze when you have to produce it cold, out loud, under
                  pressure.
                </strong>{" "}
                Most prep tools test your memory. None of them tell you whether
                what you&apos;d actually say would survive an interviewer.
              </p>
              <div className="chips">
                <span className="chip strike">Re-reading notes</span>
                <span className="chip strike">Nodding at model answers</span>
                <span className="chip strike">&quot;I basically know this&quot;</span>
                <span className="chip win">
                  → Saying it out loud &amp; getting graded
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ HOW IT WORKS ============================ */}
      <section className="section" id="how">
        <div className="wrap">
          <div style={{ maxWidth: "640px" }}>
            <span className="eyebrow sky">
              <span className="dot" />
              How it works
            </span>
            <h2 className="h2" style={{ marginTop: "var(--s-5)" }}>
              Three steps. Real practice.
            </h2>
            <p className="lede" style={{ marginTop: "var(--s-4)" }}>
              No passive review. You produce the answer first — then the AI tells
              you how it actually held up.
            </p>
          </div>

          <div className="steps">
            <div className="step step--lav">
              <div className="glow" style={{ background: "var(--c-lav)" }} />
              <div className="num">STEP 01</div>
              <div className="ic">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 20h16M5 16l9.5-9.5a2 2 0 0 1 2.8 0l1.2 1.2a2 2 0 0 1 0 2.8L9 20H5v-4Z"
                    stroke="#6B5BD6"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Write your answer first.</h3>
              <p>
                Before you see the model answer, you type your own — the way
                you&apos;d say it in the room.
              </p>
            </div>

            <div className="step step--sky">
              <div className="glow" style={{ background: "var(--c-sky)" }} />
              <div className="num">STEP 02</div>
              <div className="ic">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 3v3M12 18v3M3 12h3M18 12h3"
                    stroke="#4E92BD"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                  <rect
                    x="6.5"
                    y="6.5"
                    width="11"
                    height="11"
                    rx="3"
                    stroke="#4E92BD"
                    strokeWidth="1.9"
                  />
                  <path
                    d="M10 11h4M10 14h2.5"
                    stroke="#4E92BD"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>Get graded by AI.</h3>
              <p>
                An AI scores your answer against a reference, point by point:
                what you covered, what you missed, what was weak.
              </p>
            </div>

            <div className="step step--sage">
              <div className="glow" style={{ background: "var(--c-sage)" }} />
              <div className="num">STEP 03</div>
              <div className="ic">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M3 17l5-5 3 3 4-6 6 8"
                    stroke="#6E9A5E"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="8" cy="12" r="1.4" fill="#6E9A5E" />
                  <circle cx="11" cy="15" r="1.4" fill="#6E9A5E" />
                </svg>
              </div>
              <h3>Know exactly what to fix.</h3>
              <p>
                No vague &quot;good job.&quot; Specific, actionable feedback on
                the gap between what you said and what a strong answer needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ WHY DIFFERENT ============================ */}
      <section className="section" id="different">
        <div className="wrap">
          <div className="why-grid">
            <div className="why-copy">
              <span className="eyebrow peach">
                <span className="dot" />
                Why it&apos;s different
              </span>
              <h2 className="h2" style={{ marginTop: "var(--s-5)" }}>
                Built around what actually keeps you going.
              </h2>
              <p className="lede">
                Two things most prep tools miss: honest feedback and visible
                progress. Whetstone&apos;s AI grades your answers like an
                interviewer would — no vague &quot;good job.&quot; And your
                progress is mapped as you practice, so you always see which
                topics you&apos;ve mastered and which need work.
              </p>
              <div className="points">
                <div className="why-point">
                  <span
                    className="ic"
                    style={{ background: "var(--c-lav-soft)" }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 3a9 9 0 1 0 9 9"
                        stroke="#6B5BD6"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="m8 12 2.5 2.5L21 4"
                        stroke="#6B5BD6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="pt-t">
                      Honest, interviewer-grade feedback
                    </div>
                    <div className="pt-s">
                      Scored point-by-point against a reference — the gaps named,
                      not glossed over.
                    </div>
                  </div>
                </div>
                <div className="why-point">
                  <span
                    className="ic"
                    style={{ background: "var(--c-sage-soft)" }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M4 19V5M4 19h16M8 16v-4M12 16V8M16 16v-6"
                        stroke="#6E9A5E"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <div className="pt-t">Visible progress, mapped as you go</div>
                    <div className="pt-s">
                      Seeing progress isn&apos;t just satisfying — it&apos;s one
                      of the most reliable ways to stay motivated through long
                      prep.
                    </div>
                  </div>
                </div>
              </div>
              <p className="why-foot">
                It&apos;s the difference between{" "}
                <span className="hi">feeling ready</span> and{" "}
                <span className="hi">knowing you are.</span>
              </p>
            </div>

            {/* mastery map visual */}
            <div className="mastery" aria-label="Topic mastery map">
              <div className="m-head">
                <div className="m-t">Your mastery map</div>
                <span className="eyebrow">
                  <span className="dot" />
                  Live
                </span>
              </div>
              <div className="mastery-grid">
                <div className="cell l3">DS</div>
                <div className="cell l2">Algo</div>
                <div className="cell l3">SQL</div>
                <div className="cell l1">API</div>
                <div className="cell l2">OOP</div>
                <div className="cell l3">Sys</div>
                <div className="cell l1">Net</div>
                <div className="cell l0">DB</div>
                <div className="cell l2">Caching</div>
                <div className="cell l0">Sec</div>
                <div className="cell l1">Async</div>
                <div className="cell l3">Behav</div>
              </div>
              <div className="bars">
                <div className="mbar-row">
                  <span className="mb-l">Data structures</span>
                  <div className="mbar">
                    <i style={{ width: "88%", background: "var(--c-lav-deep)" }} />
                  </div>
                  <span className="mb-v">88%</span>
                </div>
                <div className="mbar-row">
                  <span className="mb-l">System design</span>
                  <div className="mbar">
                    <i style={{ width: "64%", background: "var(--c-lav)" }} />
                  </div>
                  <span className="mb-v">64%</span>
                </div>
                <div className="mbar-row">
                  <span className="mb-l">Databases</span>
                  <div className="mbar">
                    <i
                      style={{ width: "22%", background: "var(--c-peach-deep)" }}
                    />
                  </div>
                  <span className="mb-v">22%</span>
                </div>
              </div>
              <div className="legend">
                <span className="sw" style={{ background: "var(--c-line)" }} />{" "}
                New
                <span
                  className="sw"
                  style={{ background: "var(--c-lav-soft)", marginLeft: "8px" }}
                />{" "}
                Learning
                <span
                  className="sw"
                  style={{ background: "var(--c-lav)", marginLeft: "8px" }}
                />{" "}
                Strong
                <span
                  className="sw"
                  style={{ background: "var(--c-lav-deep)", marginLeft: "8px" }}
                />{" "}
                Mastered
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ THE SCIENCE ============================ */}
      <section className="section science-band" id="science">
        <div className="wrap">
          <div className="why-grid">
            <div className="sci-copy">
              <span className="eyebrow sky">
                <span className="dot" />
                The science
              </span>
              <h2 className="h2" style={{ marginTop: "var(--s-5)" }}>
                Why writing your answer beats re-reading it
              </h2>
              <p className="lede">
                Producing an answer from memory — writing it, saying it — builds
                far stronger memory than reviewing it. It&apos;s called the{" "}
                <strong>testing effect</strong>, and it&apos;s one of the most
                replicated findings in learning science.
              </p>
              <p className="foot">
                Whetstone is built on the two techniques researchers rate
                highest-utility —{" "}
                <span className="hi">
                  retrieval practice and spaced repetition.
                </span>{" "}
                Most prep tools rely on the ones rated lowest: re-reading and
                highlighting. That&apos;s the difference.
              </p>
            </div>

            {/* stat comparison · focal point */}
            <div
              className="stat-card"
              aria-label="Recall after one week: retrieval practice 80% versus re-reading 34%"
            >
              <div className="sc-head">
                <span className="sc-t">Recall, one week later</span>
                <span className="eyebrow">
                  <span className="dot" />
                  Delayed test
                </span>
              </div>
              <div className="stat-bars">
                <div className="stat-col win">
                  <div className="stat-track">
                    <div className="num" style={{ bottom: "80%" }}>
                      <b>80</b>
                      <span>%</span>
                    </div>
                    <div className="stat-fill" style={{ height: "80%" }} />
                  </div>
                  <div className="lbl">Practiced retrieval</div>
                  <div className="sub">Wrote the answer from memory</div>
                </div>
                <div className="stat-col dim">
                  <div className="stat-track">
                    <div className="num" style={{ bottom: "34%" }}>
                      <b>34</b>
                      <span>%</span>
                    </div>
                    <div className="stat-fill" style={{ height: "34%" }} />
                  </div>
                  <div className="lbl">Re-read notes</div>
                  <div className="sub">Studied it again, passively</div>
                </div>
              </div>
              <div className="stat-baseline" />
              <p className="stat-caption">
                In a landmark study, learners who recalled material retained{" "}
                <strong>80%</strong> a week later. Those who just re-read it:{" "}
                <strong>34%</strong>. Same material.{" "}
                <span className="hi">More than double the retention.</span>
              </p>
              <div className="stat-source">
                <span className="ic">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 8h.01M11 12h1v4h1"
                      stroke="#4E92BD"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="#4E92BD"
                      strokeWidth="2"
                    />
                  </svg>
                </span>
                Roediger &amp; Karpicke, 2006 · Dunlosky et al., 2013
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ FOUNDER / STORY ============================ */}
      <section className="section" id="story">
        <div className="wrap">
          <div className="founder">
            <div className="card">
              <div className="quote-mark">&ldquo;</div>
              <p className="story">
                I&apos;m a visual person. When I study, I need to{" "}
                <span className="hi">see where I&apos;m improving</span> and where
                I&apos;m still weak — otherwise I lose motivation fast. Turns out
                that&apos;s not just me: it&apos;s called the{" "}
                <span className="hi">progress principle</span> — visible progress
                is one of the most reliable motivators in learning, because seeing
                how far you&apos;ve come keeps you going when willpower runs out.
                Most interview prep tools ignore this. So I built Whetstone around
                it: your mastery mapped out as you practice, and AI that tells you
                honestly whether your answers actually land.{" "}
                <strong>I built the tool I needed.</strong>
              </p>
              <div className="sign">
                <div className="ava">T</div>
                <div className="who">
                  <div className="n">Tina</div>
                  <div className="r">Building in public</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ FINAL CTA + FORM ============================ */}
      <section className="section" id="waitlist">
        <div className="wrap">
          <div className="final-card">
            <div className="glaze" />
            <div className="final-inner">
              <div className="final">
                <span className="eyebrow">
                  <span className="dot" />
                  Early access
                </span>
                <h2 className="h2" style={{ marginTop: "var(--s-5)" }}>
                  Be the first to know when it launches.
                </h2>
                <p className="lede">
                  Join the waitlist and help shape what gets built first. One
                  quick question — it genuinely guides the roadmap.
                </p>
                <p
                  className="lede"
                  style={{ marginTop: "var(--s-6)", color: "var(--c-ink-2)" }}
                >
                  Be one of the first in.
                </p>
              </div>

              <WaitlistForm />
            </div>
          </div>
        </div>
      </section>

      {/* ============================ FOOTER ============================ */}
      <footer className="foot">
        <div className="wrap">
          <div className="row">
            <span className="brand">
              <span
                className="mark"
                style={{ width: "28px", height: "28px", borderRadius: "9px" }}
              >
                <BrandMark />
              </span>
              Whetstone
            </span>
            <span>Sharpen your answers before it counts. · © 2026</span>
          </div>
        </div>
      </footer>
    </>
  );
}
