import { Section } from "@/components/Chrome";
import { AskMe, Cards, ProjectHero, Prose, Terminal } from "@/components/Project";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("/projects/rag/", "RAG: Ask My Knowledge Base", "A question-answering assistant over a company knowledge base, built with LangChain and in plain Python.");

export default function RagPage() {
  return (
    <>
      <ProjectHero kicker={"PROJECT · LEARNING BUILD"} title={"RAG: Ask My Knowledge Base"} lead={"A question-answering assistant over a company knowledge base, built with LangChain and again, further, in plain Python."}>
        <p>{"Started as course work. The company, Insurellm, is fictional: 76 documents covering staff, products and contracts."}</p>
      </ProjectHero>
      <Section id="rag-1" index={"01  /  PROBLEM"} title={"The model has never met your company"} aside={"It is very confident anyway."}>
<Prose>
<p>{"Imagine your company has years of know-how, such as networking procedures, design notes and past fixes, and you want an AI model to use it when you ask a question."}</p>
<p>{"The model has never seen any of it, and it is far too much to paste into every question. So you retrieve smartly: cut the documents into chunks, store them in a vector database by meaning, and hand the model only the few pieces that matter."}</p>
<p>{"I built and tested that on the documents of a fictional company. The approach is the same."}</p>
</Prose>
      </Section>
      <Section id="rag-2" index={"02  /  TWO PIPELINES"} title={"Same problem, two approaches"} aside={"Because once was apparently not enough."}>
<Cards
 items={[
["LangChain baseline", "Loads Markdown files, splits them into 1,000-character chunks with overlap, embeds them, stores them in ChromaDB and answers from the top 10 matches."],
["Advanced, without LangChain", "An LLM does the chunking and adds a headline and summary. The question is also rewritten, both searches are merged, then reranked down to the best 10."],
]}
/>
<Terminal>{"question ──► "}<span className="text-amber">{"rewrite"}</span>{" ──► search both (ChromaDB) ──► merge ──► "}<span className="text-amber">{"rerank"}</span>{" ──► "}<span className="text-phosphor">{"answer with sources"}</span></Terminal>
      </Section>
      <Section id="rag-3" index={"03  /  MEASURED"} title={"150 test questions, not a gut feeling"} aside={"My gut was consulted. It scored poorly."}>
<Cards
 items={[
["Retrieval", "Mean Reciprocal Rank, nDCG and keyword coverage, run on the advanced pipeline."],
["Answers", "An LLM judge compares each answer with a reference and scores accuracy, completeness and relevance."],
["Interface", "A chat screen showing the retrieved sources beside each answer, and an evaluation dashboard."],
]}
/>
      </Section>
      <Section id="rag-4" index={"04  /  UNDERSTOOD"} title={"Notes from my own code"} aside={"Some files are more comment than code. No regrets."}>
<Prose>
<p>{"I comment code until it teaches the idea."}</p>
</Prose>
<Terminal><span className="text-dim">{"# We must use the exact same embedding model to ensure the search queries match the stored vectors."}</span>{"\n\n"}<span className="text-dim">{"# Tenacity retries a function automatically when it fails (e.g. API timeout/overload)."}</span>{"\n"}<span className="text-dim">{"# By default it retries forever — add stop=stop_after_attempt(n) to limit retries."}</span></Terminal>
      </Section>
      <Section id="rag-5" index={"05  /  STACK"} title={"What I used, and what for"} aside={"Every library earned its seat. Mostly."}>
<dl className="divide-y divide-paper/10">
{[
["LangChain", "to load the Markdown files, split them and connect the retriever to the model"],
["ChromaDB", "to store the chunks and search them by meaning"],
["OpenAI text-embedding-3-large", "to turn chunks and questions into vectors"],
["Hugging Face all-MiniLM-L6-v2", "to try local embeddings in the notebooks"],
["OpenAI GPT-4o mini, GPT-4.1 nano", "to write answers, chunk documents, rerank and judge"],
["LiteLLM", "to call the model through one common interface"],
["Pydantic", "to force structured output and validate it"],
["Tenacity", "to retry failed API calls with exponential backoff"],
["Multiprocessing and tqdm", "to chunk documents in parallel and show progress"],
["tiktoken", "to count tokens to size the knowledge base"],
["scikit-learn (t-SNE) and Plotly", "to plot the vectors in 2D and 3D to check they cluster"],
["Gradio and Pandas", "to build the chat screen and the evaluation dashboard"],
["Python, Jupyter and uv", "to write it, explore it and manage the environment"],
].map(([tool, use]) => (
<div key={tool} className="grid gap-1 py-3 md:grid-cols-[20rem_1fr] md:gap-4">
<dt className="font-mono text-sm text-phosphor">{tool}</dt>
<dd>{use}</dd>
</div>
))}
</dl>
      </Section>
      <AskMe question={"Interested? Want to see it run?"} />
    </>
  );
}
