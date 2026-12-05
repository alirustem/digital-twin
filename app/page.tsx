import { Footer, Header, Out, Section } from "@/components/Chrome";
import { PingForm } from "@/components/PingForm";
import {
  ambition,
  certificateRoute,
  education,
  fiveG,
  hops,
  ipCatalog,
  languages,
  nokiaLogo,
  profile,
  protocolGroups,
  toolbox,
  sra,
  sraGates,
  type ExamLink,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-phosphor focus:px-3 focus:py-2 focus:text-chassis">
        Skip to content
      </a>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Expertise />
        <Ambition />
        <Journey />
        <Academic />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto grid min-w-0 max-w-6xl items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0">
          <p className="font-mono text-sm text-phosphor">
            ali@kanata-lab:~$ whoami
            <span className="cursor" />
          </p>
          <p className="mt-6 font-mono text-xs tracking-[0.18em] text-amber">
            {profile.headline} · NOKIA OTTAWA
          </p>
          <h1 className="font-display mt-2 text-6xl leading-[0.9] text-paper md:text-8xl">
            Ali Rustem
          </h1>
          <div className="mt-3 h-1.5 w-40 bg-shirt" />
          <p className="mt-6 max-w-xl text-2xl leading-snug text-paper">
            Plumber in the AI stack: when the network leaks, I&apos;m the one they call.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-dim">
            Father first. Engineer by profession. Builder by instinct. Years of
            service-provider troubleshooting, carried into automation, applied AI,
            and product leadership.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#journey" className="bg-phosphor px-4 py-2 font-mono text-sm text-chassis">
              Trace the career
            </a>
            <a href="#ambition" className="border border-amber px-4 py-2 font-mono text-sm text-amber">
              Where this is going
            </a>
          </div>
          <div className="ping mt-8 max-w-lg border border-paper/15 bg-black/50 p-4 font-mono text-sm leading-6">
            <p className="text-phosphor">$ ping ambition</p>
            <p className="text-paper">64 bytes from ottawa: ttl=64 time=8.8 ms</p>
            <p className="text-amber">HOP DOWN is a hobby, not a lifestyle.</p>
            <p className="text-dim">0% packet loss. Still forwarding.</p>
          </div>
        </div>
        <figure className="bezel mx-auto w-full min-w-0 max-w-md">
          <span className="screw tl" aria-hidden />
          <span className="screw tr" aria-hidden />
          <span className="screw bl" aria-hidden />
          <span className="screw br" aria-hidden />
          <img
            src={profile.portrait}
            alt="Cartoon of Ali Rustem in a network lab, cap backwards, Ethernet cable in hand, I love MPLS mug on the bench."
          />
          <span className="scanlines" aria-hidden />
          <figcaption className="asset-tag">ASSET ALI-01 · DO NOT POWER CYCLE</figcaption>
          <span className="sticker mug" aria-hidden>
            I <span className="text-shirt">♥</span> MPLS
          </span>
          <span className="sticker err" aria-hidden>
            404
          </span>
        </figure>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" index="01  /  ABOUT" title="The human behind the terminal." aside="Yes, the mug says I love MPLS. No follow-up questions.">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,40rem)_minmax(17rem,1fr)] lg:gap-x-12">
        <div className="min-w-0 max-w-2xl space-y-5 text-base leading-relaxed text-paper/95 md:text-lg">
          <div className="space-y-3">
            <p>
              Engineer, problem-solver, and builder. I believe in doing difficult
              things well, learning relentlessly, and making sure the people who
              matter most never have to compete with a routing table for my attention.
            </p>
            <p>
              Professionally, I&apos;ve spent years in service-provider networks:
              IP/MPLS, routing architecture, and troubleshooting after the
              straightforward answers are gone. I&apos;m a Senior TEC Engineer at
              Nokia. TEC is a third-line technical engineering function: reproduce
              complex customer-reported problems in the lab, investigate the
              underlying cause, and collaborate with support and development on
              the resolution.
            </p>
          </div>
          <div className="space-y-3">
            <p>
              I also build things. Python automation, network tooling, and increasingly,
              AI-powered systems that can analyze, troubleshoot, and make infrastructure
              engineering less dependent on manual effort.
              I&apos;m not particularly interested in AI as a buzzword. I want it to do
              actual work. Preferably without hallucinating a new BGP attribute.
            </p>
            <p>
              I don&apos;t intend to spend my entire career looking at routing tables.
              I also don&apos;t intend to forget what happens when someone types{" "}
              <code className="font-mono text-[0.92em] text-phosphor">commit</code>.
            </p>
          </div>
          <p className="border-l border-paper/20 pl-4">
            I&apos;m a husband and father. That&apos;s the part of my life where the
            stakes are highest, the SLA is non-negotiable, and the smallest stakeholder
            somehow has the most authority.
          </p>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          <aside className="border border-paper/15 bg-panel p-5">
            <p className="font-mono text-xs text-amber">IDENTITY FILE</p>
            <dl className="mt-4 grid grid-cols-[6ch_1fr] gap-x-3 gap-y-1.5 font-mono text-sm leading-snug text-paper [&_dd]:m-0 [&_dt]:m-0 [&_dt]:font-normal">
              <dt className="text-dim">role</dt>
              <dd className="min-w-0">Father. Engineer. Builder.</dd>
              <dt className="text-dim">title</dt>
              <dd className="min-w-0">Senior Network Engineer</dd>
              <dt className="text-dim">loc</dt>
              <dd className="min-w-0">Ottawa, Canada</dd>
              <dt className="text-dim">org</dt>
              <dd className="min-w-0"><Out href="https://nokia.com/">Nokia</Out></dd>
              <dt className="text-dim">core</dt>
              <dd className="min-w-0">IP/MPLS, SR, VPN, IPsec</dd>
              <dt className="text-dim">tools</dt>
              <dd className="min-w-0">Python, RAG, AI agents</dd>
              <dt className="text-dim">next</dt>
              <dd className="min-w-0">Product line leadership</dd>
            </dl>
          </aside>
          <ul className="flex flex-wrap gap-2" aria-hidden>
            <li className="-rotate-2 border-2 border-chassis bg-paper px-2 py-1 font-mono text-xs font-bold text-chassis shadow-[3px_3px_0_#000]">
              I <span className="text-shirt">♥</span> MPLS
            </li>
            <li className="rotate-2 bg-shirt px-2 py-1 font-mono text-xs font-bold text-paper shadow-[3px_3px_0_#000]">
              404
            </li>
            <li className="-rotate-1 bg-amber px-2 py-1 font-mono text-xs font-bold text-chassis shadow-[3px_3px_0_#000]">
              HOP DOWN
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
      <div className="border border-paper/15 bg-black/50 p-4 font-mono text-sm leading-6">
        <p className="text-phosphor">$ uptime</p>
        <p className="text-paper">38 years. Aleppo, Amman, Istanbul, Ottawa.</p>
        <p>
          <span className="text-dim">Primary process: </span>
          <span className="text-phosphor">dad</span>
        </p>
        <p className="text-dim">Background processes: engineering, AI, ambition</p>
      </div>
      <div className="border border-paper/15 bg-black/50 p-4 font-mono text-sm leading-6">
        <p className="text-phosphor">$ locale</p>
        {languages.map((language) => (
          <p key={language.code}>
            <span className="text-phosphor">{language.code}</span>
            <span className="text-paper"> {language.name}</span>
            <span className="text-dim"> — {language.level}</span>
          </p>
        ))}
      </div>
      </div>
    </Section>
  );
}

function Journey() {
  return (
    <Section id="journey" index="04  /  JOURNEY" title="Every hop, newest first." aside="Ottawa, back through Istanbul and Amman, to Aleppo. Packets have taken worse paths.">
      <ol className="relative ml-3 border-l-2 border-cable/80">
        {hops.map((hop) => (
          <li key={hop.n} className="relative mb-8 ml-10 last:mb-0">
            <span className="absolute -left-12 top-6 flex h-7 w-9 items-center justify-center bg-chassis font-mono text-[10px] text-phosphor ring-2 ring-cable">
              {hop.n}
            </span>
            <article className="border border-paper/12 bg-panel/90 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-xs text-amber">{hop.when}</p>
                <p className="font-mono text-xs text-dim">{hop.place}</p>
              </div>
              <h3 className="font-display mt-2 text-2xl">{hop.role}</h3>
              <p className="mt-1 text-lg">
                {hop.href ? <Out href={hop.href}>{hop.org}</Out> : hop.org}
              </p>
              <ul className="mt-3 space-y-2 text-paper/90">
                {hop.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              {hop.note ? <p className="mt-3 font-mono text-sm text-cable">{hop.note}</p> : null}
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Expertise() {
  const tones = {
    phosphor: "border-l-phosphor",
    amber: "border-l-amber",
    cable: "border-l-cable",
    shirt: "border-l-shirt",
  } as const;
  return (
    <Section id="expertise" index="02  /  CRAFT" title="What the bench is covered in." aside="Two stacks: the one packets run on, and the one I build with.">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="border border-paper/15 bg-black/50 p-4 font-mono text-sm leading-6">
          <p className="text-phosphor">$ show protocols</p>
          <p className="text-paper">Protocols I speak fluently</p>
          <dl className="mt-3 space-y-3 [&_dd]:m-0">
            {protocolGroups.map((group) => (
              <div key={group.name}>
                <dt className="text-dim">{group.name}</dt>
                <dd>
                  <ul className="mt-1 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className={`border border-paper/20 border-l-4 bg-panel px-3 py-1 text-paper ${tones[group.tone]}`}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="border border-paper/15 bg-black/50 p-4 font-mono text-sm leading-6">
          <p className="text-phosphor">$ ls ~/toolbox</p>
          <p className="text-paper">Toolbox</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {toolbox.map((item) => (
              <li key={item} className="border border-paper/20 border-l-4 border-l-phosphor bg-panel px-3 py-1 text-paper">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Ambition() {
  return (
    <Section id="ambition" index="03  /  AMBITION" title="Networking in. AI on top. Leadership ahead." aside="Same craft. A wider seat.">
      <div className="max-w-3xl space-y-4 text-lg leading-relaxed">
        <p className="text-xl leading-snug text-paper">
          I understand how complex technology behaves, why a customer needs it, and I want to help shape what gets built next.
        </p>
        <p className="text-paper/85">
          The engineering is IP/MPLS: protocols, failure modes, and lab work when a network and its design disagree. The customer side started in pre-sales at V-Count, translating what the product could do into the problem a buyer was trying to solve, and continued at Nokia with service providers on outages, performance, and the requirement behind the ticket.
        </p>
        <p className="text-paper/85">
          I&apos;m also putting that knowledge into automation and applied AI, so the same troubleshooting does not have to start from zero every time.
        </p>
        <p className="text-paper/85">
          The longer aim is product line management: technical product leadership grown from this work. Deep system knowledge, a clear view of the customer problem, and judgment about what is worth building.
        </p>
        <p className="border-l-2 border-phosphor py-0.5 pl-4 text-paper">
          I&apos;m not leaving engineering behind. I&apos;m taking it with me into product and technology leadership.
        </p>
        <p className="text-paper/85">
          The person in that seat should be able to hold a customer requirement and a routing adjacency in the same conversation.
        </p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {ambition.map((item) => (
          <article key={item.k} className="border border-paper/15 bg-panel p-5">
            <p className="font-mono text-xs text-phosphor">{item.k}</p>
            <h3 className="font-display mt-2 text-2xl">{item.title}</h3>
            <p className="mt-3 text-paper/90">{item.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Academic() {
  return (
    <Section id="academic" index="05  /  ACADEMIC" title="Before the lab, the lecture hall." aside="Three schools, two dissertations, one paper that shipped.">
      <div className="space-y-4">
        {education.map((item) => (
          <article
            key={item.title}
            className={`border bg-panel p-6 ${item.dissertation ? "border-amber/50" : "border-paper/15"}`}
          >
            <p className="font-mono text-xs text-amber">{item.when}</p>
            <h3 className="font-display mt-2 text-3xl leading-tight">{item.title}</h3>
            <p className="mt-2">{item.org}</p>
            <p className="font-mono text-sm text-dim">{item.place}</p>

            {item.dissertation && (
              <div className="mt-5 border-l-2 border-phosphor pl-4">
                <p className="font-mono text-xs text-phosphor">DISSERTATION · {item.dissertation.when}</p>
                <p className="mt-1 text-lg leading-snug text-paper">{item.dissertation.title}</p>
                <p className="mt-1 font-mono text-sm text-dim">Tools: {item.dissertation.tools}</p>
              </div>
            )}

            {item.publication && (
              <div className="mt-5 border-l-2 border-amber pl-4">
                <p className="font-mono text-xs text-amber">PUBLICATION · {item.publication.when}</p>
                <p className="mt-1 text-lg leading-snug">
                  <Out href={item.publication.href}>{item.publication.title}</Out>
                </p>
                <p className="mt-1 text-paper/90">{item.publication.venue}</p>
                <p className="mt-1 font-mono text-sm text-dim">ISBN {item.publication.isbn}</p>
              </div>
            )}

            {item.projects && (
              <details className="mt-5 border border-paper/15 bg-black/30 p-5">
                <summary className="cursor-pointer font-mono text-sm text-phosphor">
                  Research projects ({item.projects.items.length})
                </summary>
                <ul className="mt-4 space-y-2 text-paper/90">
                  {item.projects.items.map((project) => (
                    <li key={project}>{project}</li>
                  ))}
                </ul>
                <p className="mt-3 font-mono text-sm text-dim">Tools: {item.projects.tools}</p>
              </details>
            )}
          </article>
        ))}
      </div>

    </Section>
  );
}

function ExamChips({ exams }: { exams: ExamLink[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {exams.map((exam) => (
        <li key={exam.name}>
          <Out
            href={exam.href}
            className={`inline-block border bg-chassis px-3 py-1.5 font-mono text-xs text-phosphor no-underline hover:border-amber hover:text-amber ${
              exam.highlight ? "border-phosphor" : "border-paper/20"
            }`}
          >
            {exam.name}
            {exam.note ? <span className="text-dim"> · {exam.note}</span> : null}
          </Out>
        </li>
      ))}
    </ul>
  );
}

function NokiaMark({ featured = false }: { featured?: boolean }) {
  return (
    <img
      src={nokiaLogo}
      alt="Nokia"
      className={
        featured
          ? "h-20 w-20 shrink-0 object-contain sm:h-28 sm:w-28"
          : "h-16 w-16 shrink-0 object-contain sm:h-24 sm:w-24"
      }
    />
  );
}

function Credentials() {
  return (
    <Section
      id="credentials"
      index="06  /  CERTIFICATES"
      title="Collected the hard way."
      aside="The lab exam does not care about your feelings."
    >
      <article className="border border-phosphor bg-panel p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 sm:gap-8">
          <div className="min-w-0">
            <p className="font-mono text-xs tracking-wide text-amber">
              ID {sra.id} · VALID THROUGH {sra.validThrough}
            </p>
            <h3 className="font-display mt-2 text-4xl leading-none md:text-5xl">
              <Out href={sra.href} className="text-paper no-underline hover:text-phosphor">
                {sra.short}
              </Out>
            </h3>
            <p className="mt-2 text-lg text-paper">{sra.name}</p>
          </div>
          <NokiaMark featured />
        </div>
        <div className="mt-3 h-1.5 w-24 bg-shirt" />
        <p className="mt-4 max-w-2xl text-paper/90">{sra.line}</p>
        <p className="mt-4 font-mono text-sm">
          <Out href={sra.labHref}>SRA Lab Exam</Out>
          <span className="text-amber"> · {sra.labNote}</span>
        </p>
      </article>

      <ol className="relative mt-8 ml-3 border-l-2 border-cable/80">
        {certificateRoute.map((rank) => (
          <li key={rank.n} className="relative mb-8 ml-10">
            <span className="absolute -left-12 top-6 flex h-7 w-9 items-center justify-center bg-chassis font-mono text-[10px] text-phosphor ring-2 ring-cable">
              {rank.n}
            </span>
            <article className="border border-paper/12 bg-panel/90 p-5">
              <div className="flex items-start justify-between gap-4 sm:gap-6">
                <div className="min-w-0">
                  <p className="font-mono text-xs text-amber">
                    ID {rank.id}
                    {rank.validThrough ? ` · VALID THROUGH ${rank.validThrough}` : ""}
                  </p>
                  <h3 className="font-display mt-2 text-2xl">
                    <Out href={rank.href}>{rank.short}</Out>
                  </h3>
                  <p className="text-paper/90">{rank.name}</p>
                </div>
                <NokiaMark />
              </div>
              <ExamChips exams={rank.gates} />
              {rank.lab ? (
                <p className="mt-3 font-mono text-sm">
                  <Out href={rank.lab.href}>{rank.lab.name}</Out>
                  <span className="text-amber"> · {rank.lab.note}</span>
                </p>
              ) : null}
            </article>
          </li>
        ))}
        <li className="relative ml-10">
          <span className="absolute -left-12 top-6 flex h-7 w-9 items-center justify-center bg-chassis font-mono text-[10px] text-phosphor ring-2 ring-cable">
            03
          </span>
          <article className="border border-paper/12 bg-panel/90 p-5">
            <p className="font-mono text-xs text-amber">OPENS THE PLATE ABOVE</p>
            <h3 className="font-display mt-2 text-2xl">Written gates</h3>
            <ExamChips exams={sraGates} />
          </article>
        </li>
      </ol>

      <div className="mt-8 border border-amber/40 bg-black/30 p-5">
        <p className="max-w-2xl text-paper">
          Segment Routing, EVPN, and multicast. The advanced end of the shelf. EVPN is what a modern data center is built on.
        </p>
        <ExamChips exams={ipCatalog} />
      </div>

      <article className="relative mt-6 w-full max-w-md border border-dashed border-paper/25 bg-panel p-5 pr-28 opacity-80">
        <p className="stamp" aria-hidden>
          EXPIRED
        </p>
        <p className="font-mono text-xs text-dim">ID {fiveG.id}</p>
        <h3 className="mt-2 max-w-[14rem] text-lg">
          <Out href={fiveG.href}>{fiveG.name}</Out>
        </h3>
      </article>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" index="07  /  PING" title="The lab picks up." aside="Ottawa. The one with the routers.">
      <p className="max-w-2xl text-lg leading-relaxed text-paper/90">
        Found a bug in my thinking? Have an interesting opportunity? Or just want to argue about BGP? My inbox is open.
      </p>
      <PingForm />
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Out href={`mailto:${profile.email}`} className="border border-phosphor/50 bg-panel p-5 no-underline hover:border-amber">
          <span className="font-mono text-xs text-phosphor">EMAIL</span>
          <span className="mt-2 block break-all text-lg text-paper">{profile.email}</span>
        </Out>
        <Out href={profile.linkedin} className="border border-paper/15 bg-panel p-5 no-underline hover:border-amber">
          <span className="font-mono text-xs text-cable">LINKEDIN</span>
          <span className="mt-2 block text-lg text-paper">alirustem</span>
        </Out>
        <Out href={profile.github} className="border border-paper/15 bg-panel p-5 no-underline hover:border-amber">
          <span className="font-mono text-xs text-shirt">GITHUB</span>
          <span className="mt-2 block text-lg text-paper">alirustem</span>
        </Out>
        <a href={profile.resume} className="border border-paper/15 bg-panel p-5 no-underline hover:border-amber">
          <span className="font-mono text-xs text-amber">RESUME</span>
          <span className="mt-2 block text-lg text-paper">Download the PDF</span>
        </a>
      </div>
      <p className="mt-6 font-mono text-sm text-phosphor">$ ping -c 1 kanata-lab</p>
      <p className="mt-1 font-mono text-sm text-dim">
        64 bytes from {profile.location}. 0% packet loss. The phone number stays in the PDF.
      </p>
    </Section>
  );
}
