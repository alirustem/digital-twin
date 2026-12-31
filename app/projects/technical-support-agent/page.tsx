import { Section } from "@/components/Chrome";
import { AskMe, Cards, ProjectHero, Prose, Terminal } from "@/components/Project";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/projects/technical-support-agent/", "Technical Support Agent", "Human-in-the-loop agentic network troubleshooting system.");

export default function TechnicalSupportAgentPage() {
  return (
    <>
      <ProjectHero kicker={"PROJECT · PERSONAL BUILD"} title={"Technical Support Agent"} lead={"Human-in-the-loop agentic network troubleshooting system."}>
        <p>{"An assistant that helps me find the root cause of router problems in router technical support files. I lead, and I make every decision."}</p>
      </ProjectHero>
      <Section id="tsa-1" index={"01  /  PROBLEM"} title={"One file, hundreds of commands"} aside={"Nobody reads it cover to cover. I have checked. With my own eyes."}>
<Prose>
<p>{"When a router misbehaves, the evidence arrives as a technical support file: one huge text file with the output of hundreds of commands, plus logs. There is often more than one file, and sometimes more than one router."}</p>
<p>{"The answer may be a few lines in all of that. Finding them means knowing which command to read first, what looks wrong and how the events line up in time. That takes hours and years of experience."}</p>
<p>{"Handing the whole file to an AI model does not work either. It is too big, and the few lines that matter drown in the rest."}</p>
</Prose>
      </Section>
      <Section id="tsa-2" index={"02  /  THE IDEA"} title={"A coding agent that is not here to code"} aside={"It was hired to write software. I had other plans."}>
<Prose>
<p>{"I use a coding agent as an investigator. It never loads a whole file into its context. It asks for exactly the output it needs, reasons over that and reports back. I decide what happens next."}</p>
</Prose>
      </Section>
      <Section id="tsa-3" index={"03  /  HOW IT WORKS"} title={"Retrieve exactly, then reason"} aside={"The model gets a page, not the phone book."}>
<Terminal>{"support file ──► "}<span className="text-phosphor">{"index"}</span>{" (Python) ──► "}<span className="text-phosphor">{"fetch one command"}</span>{" ──► "}<span className="text-amber">{"agent reads it"}</span>{" ──► "}<span className="text-phosphor">{"report"}</span>{"\n                                              ▲                    │\n                                              └── "}<span className="text-amber">{"engineer decides"}</span>{" ◄──┘"}</Terminal>
<Cards
 items={[
["Exact retrieval", "Every command is indexed. A miss lists the closest matches and never guesses. No embeddings needed."],
["Evidence only", "Each fact cites the router, file and timestamp. Facts and hypotheses stay separate."],
["Offline console", "A router-like command line over the files, for when I want to look myself."],
]}
/>
      </Section>
      <Section id="tsa-4" index={"04  /  UNDER THE HOOD"} title={"Skills, hooks, commands and memory"} aside={"The agent has rules. It was not consulted."}>
<Cards
 items={[
["Agent skills", "A troubleshooting skill with task files for ports and hardware: what to check first and what to look for. My judgment, written down."],
["Hooks", "One saves the notes. Another stops the agent's file editing tool from changing anything but the case summary."],
["Slash commands", "One command turns a long case history into an executive summary."],
["Notes and memory", "Every request and final answer is saved. Next session, the agent reads them first and we continue where we stopped."],
["Context engineering", "An instruction file per case tells the agent what counts as evidence and what is only someone's opinion."],
["Guardrails", "Original files are never modified, and the engineer approves the direction."],
]}
/>
      </Section>
      <Section id="tsa-5" index={"05  /  WORKFLOW"} title={"One command, one menu"} aside={"Arrow keys. The peak of user experience."}>
<Prose>
<p>{"A command-line app. Look up a case, import it with its attachments, keep its history current, then open it and start investigating."}</p>
</Prose>
<Terminal><span className="text-dim">{"╭──────────────────────────────────────────────────────────╮\n│ "}</span><b>{"Technical Support Agent"}</b>{"\n"}<span className="text-dim">{"│ "}</span>{"Human-in-the-loop agentic network troubleshooting system\n"}<span className="text-dim">{"╰──────────────────────────────────────────────────────────╯"}</span>{"\n\n  "}<b>{"What would you like to do?"}</b>{"\n\n"}<span className="text-cable">{"  › Look up a case        "}</span><span className="text-dim">{"Read the summary of any case, without importing it"}</span>{"\n    Import new case       "}<span className="text-dim">{"Download a new case from the ticket system"}</span>{"\n    Add new attachments   "}<span className="text-dim">{"Get more files for a case you have"}</span>{"\n    Update case(s)        "}<span className="text-dim">{"Refresh the history and summary"}</span>{"\n    Case brief            "}<span className="text-dim">{"One summary of all your cases"}</span>{"\n    Open a case           "}<span className="text-dim">{"Get a case ready to work on with the agent"}</span>{"\n    Update the app        "}<span className="text-dim">{"Get the latest version of this app"}</span>{"\n\n  "}<span className="text-dim">{"Up/Down to move, Enter to select, Esc to cancel"}</span></Terminal>
      </Section>
      <Section id="tsa-6" index={"06  /  EXAMPLE"} title={"From question to report"} aside={"No routers were harmed. They do not exist."}>
<Prose>
<p>{"An invented case."}</p>
</Prose>
<Terminal>{"Case 00000001: Uplink flapping on edge router\nProblem: an uplink port keeps going down and up.\n\nTS files\n└── edge-r1 (access router)\n    └── 2026-03-10 09:15  edge-r1_snapshot_01\n\nSupporting files\n└── topology.txt: edge-r1 uplink to core-r1"}</Terminal>
<Terminal><span className="text-phosphor">{"engineer>"}</span>{" Check port 1/1/3. Why is it flapping?"}</Terminal>
<Terminal>{"Summary: port 1/1/3 flapped 3 times in 12 minutes and was up when the\n  snapshot was taken. Bottom line: low received light is the lead.\nIssues: 1/1/3, up, receive power close to the low alarm threshold.\nLog pattern: link down/up, 3 times, 02:11 to 02:23.\nConfig: nothing on the port explains it.\nHypothesis: marginal optical path (fibre, connector or far-end optic).\n  Supports: low receive power. Disproves: normal power during a flap.\nNot checked: far-end router (no snapshot from it).\nNext step: compare optical readings in a second snapshot of edge-r1.\nSources:\n  edge-r1\n  └── 2026-03-10 09:15  edge-r1_snapshot_01\n      ├── show port 1/1/3   2026-03-10 09:15\n      └── event log         2026-03-10 09:15"}</Terminal>
<Prose>
<p>{"When asked, it builds a timeline with the log lines as proof."}</p>
</Prose>
<Terminal>{"[02:11:04 2026-03-10 UTC] Port 1/1/3 went down and came back.\n  port 1/1/3: link down\n  port 1/1/3: link up\n\n[02:17:40 2026-03-10 UTC] Port 1/1/3 went down and came back again.\n  port 1/1/3: link down\n  port 1/1/3: link up\n\n[02:23:12 2026-03-10 UTC] Third flap. The port recovered.\n  port 1/1/3: link down\n  port 1/1/3: link up"}</Terminal>
      </Section>
      <Section id="tsa-7" index={"07  /  NEXT"} title={"Where it goes"} aside={"BGP is next. It has been warned."}>
<ol className="max-w-3xl list-decimal space-y-2 pl-6 text-lg">
<li>{"More task files, such as BGP and IPsec."}</li>
<li>{"Replay solved cases and measure how often it finds the real cause."}</li>
<li>{"Explore subagents for parallel log analysis."}</li>
</ol>
<ul className="mt-6 flex flex-wrap gap-2">
{["Agentic AI", "LLM coding agents", "Agent skills", "Hooks", "Slash commands", "Context engineering", "Human-in-the-loop", "Guardrails", "Agent memory", "Python", "uv", "PowerShell", "CLI tools"].map((item) => (
<li key={item} className="border border-paper/20 bg-panel px-3 py-1 font-mono text-xs">
{item}
</li>
))}
</ul>
      </Section>
      <AskMe question={"Want to see it run?"} />
    </>
  );
}
