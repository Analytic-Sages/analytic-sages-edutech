"use client";

import Image from "next/image";
import { ArrowRight, Check, Code2, Layers3, Workflow } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const modules = [
  {
    number: "01",
    title: "AI Automation Foundations & Prompt Engineering",
    summary: "Understand the landscape, set up your toolkit, and write prompts that produce reliable structured outputs.",
    tools: ["ChatGPT", "Claude", "Gemini", "n8n", "Google Docs"],
    sessions: [
      { title: "AI vs Traditional Automation", subtitle: "Why AI changes what automation can do", objectives: ["Explain what rule-based automation can and cannot do", "Describe how AI changes the possibilities for automation", "Identify three examples where AI automation is more effective than fixed rules"] },
      { title: "The AI Automation Landscape", subtitle: "LLMs, workflow tools, agent frameworks", objectives: ["Map the three main categories of AI automation tools", "Explain the capabilities and limitations of each category", "Choose the right category for a given problem"] },
      { title: "Setting Up Your Automation Environment", subtitle: "Accounts, n8n install, first workflow", objectives: ["Create the core LLM accounts used in the programme", "Install and run n8n locally or on a server", "Understand the anatomy of a basic workflow"] },
      { title: "Zero-Shot, Few-Shot & Role Prompting", subtitle: "Three techniques that cover 90% of prompting needs", objectives: ["Write a zero-shot prompt for a defined task", "Use examples to steer the format and quality of an output", "Apply role prompting to establish context and expectations"] },
      { title: "Chain-of-Thought & Structured Outputs", subtitle: "Get reliable JSON and step-by-step reasoning", objectives: ["Use step-by-step prompting for complex tasks", "Extract clean, structured JSON from an LLM", "Build a reusable prompt template with variables"] },
      { title: "Prompt Iteration & Debugging", subtitle: "Why prompts fail and a 3-step fix loop", objectives: ["Identify five common prompt failure modes", "Apply a repeatable three-step prompt improvement loop", "Test a prompt against three different cases"] },
    ],
    project: "Build a reusable prompt template for invoice extraction, meeting summaries, or sales reports. Run it five times and document inconsistencies.",
  },
  {
    number: "02",
    title: "Workflow Automation: No-Code to Low-Code",
    summary: "Build real automations in Zapier, Make and n8n that connect apps, APIs and AI — and keep them reliable when things break.",
    tools: ["Zapier", "Make", "Gmail", "Airtable", "Slack", "n8n", "OpenAI", "Claude", "Telegram", "Google Sheets"],
    sessions: [
      { title: "Triggers, Actions & Conditions", subtitle: "Build a multi-step flow that runs itself", objectives: ["Explain triggers, actions and conditions", "Build a multi-step workflow that runs without manual input", "Add a filter or condition to control workflow execution"] },
      { title: "Integrating AI Into Your Workflows", subtitle: "Add ChatGPT or Claude steps; pass dynamic data", objectives: ["Add a ChatGPT or Claude step in Zapier or Make", "Pass dynamic data into an AI prompt", "Use AI output as an input to a downstream action"] },
      { title: "Build Lab: Automate Your Own Workflow", subtitle: "Connect three apps you actually use", objectives: ["Choose a repetitive task from your own work", "Map the trigger → AI → action sequence", "Build and share an automation connecting three apps"] },
      { title: "n8n Architecture & Core Nodes", subtitle: "Canvas, credentials, HTTP Request, IF, Code nodes", objectives: ["Navigate the n8n canvas and execution history", "Use HTTP Request, Set, IF, Code, Schedule and Webhook nodes", "Store credentials securely"] },
      { title: "Calling AI APIs from n8n", subtitle: "Direct API calls to OpenAI & Claude, parse JSON", objectives: ["Configure OpenAI and Claude API credentials", "Call an AI API with an HTTP Request node and parse its JSON response", "Pass structured AI output to another workflow step"] },
      { title: "Error Handling & Reliability", subtitle: "Error branches, retries, fallbacks, monitoring", objectives: ["Create error branches and retry logic", "Add fallbacks for failed workflow steps", "Send a Telegram alert when a workflow fails"] },
    ],
    project: "Build an automated content pipeline with three automations using at least two apps (email, Slack, Sheets, Airtable or Telegram), including error handling and alerts.",
  },
  {
    number: "03",
    title: "AI Agents & RAG",
    summary: "Move from fixed workflows to agents that reason, use tools, remember context, and answer from your own documents.",
    tools: ["Flowise", "ChatGPT", "Claude", "Supabase", "Google Sheets"],
    sessions: [
      { title: "Agents vs Workflows vs LLMs", subtitle: "What makes something an agent?", objectives: ["Define an AI agent and distinguish it from a workflow or a single LLM call", "Explain the Reason → Act → Observe → Repeat loop", "Choose when to use a workflow and when to use an agent"] },
      { title: "Building Your First Agent with Flowise", subtitle: "Agent, tool and LLM nodes; add web search", objectives: ["Set up Flowise and build an agent using LLM and tool nodes", "Add web search as an agent tool", "Define the agent's role with a system prompt"] },
      { title: "Tool Calling & Agent Memory", subtitle: "Connect to email, calendar, sheets; memory types", objectives: ["Connect tools such as email, calendar and Google Sheets", "Explain short-term and long-term memory", "Test agent behaviour with and without memory"] },
      { title: "What RAG Is and Why It Matters", subtitle: "Embeddings, hallucination, the RAG pipeline", objectives: ["Explain retrieval-augmented generation (RAG)", "Describe what embeddings do", "Map the stages of a RAG pipeline"] },
      { title: "Vector Stores & Document Ingestion", subtitle: "Set up Supabase, chunk & embed your docs", objectives: ["Set up Supabase with pgvector", "Upload a document in Flowise and configure chunking", "Verify that document embeddings are stored in Supabase"] },
      { title: "Building & Testing a Document Q&A Bot", subtitle: "Retrieval chain, citations, accuracy testing", objectives: ["Build a document retrieval chain", "Include source citations in answers", "Test ten questions and score answer accuracy"] },
    ],
    project: "Build a customer FAQ agent for a fictional small business. It must answer from a Google Docs knowledge base and log unanswered questions to Google Sheets.",
  },
  {
    number: "04",
    title: "Business Automation & Multi-Agent Systems",
    summary: "Apply your stack to finance, sales and customer service, then orchestrate multiple agents working as a team.",
    tools: ["n8n", "Google Sheets", "Airtable", "Gmail", "Slack", "WhatsApp Business API", "Twilio", "CrewAI", "Flowise"],
    sessions: [
      { title: "Invoice & Expense Automation", subtitle: "AI extraction from PDFs, routing, tracker updates", objectives: ["Extract structured data from a PDF invoice", "Route invoices by amount, vendor or category", "Update a Google Sheets expense tracker"] },
      { title: "Report Generation Automation", subtitle: "Pull data, generate AI narrative, deliver on schedule", objectives: ["Pull business data on a schedule", "Use AI to turn numerical data into a business narrative", "Deliver the report by email or Slack"] },
      { title: "AI Lead Qualification & CRM Updates", subtitle: "Score leads from forms or WhatsApp, update Airtable", objectives: ["Use a prompt to score leads from 1–10 with reasoning", "Capture leads from a form or WhatsApp", "Update Airtable and notify the sales team"] },
      { title: "WhatsApp & Customer Service Automation", subtitle: "WhatsApp Business API, webhooks, human fallback", objectives: ["Connect WhatsApp Business API to n8n using a webhook", "Handle three common customer query types", "Provide a human handoff when automation cannot resolve a query"] },
      { title: "Orchestrator & Sub-Agent Patterns", subtitle: "When one agent is not enough; planners and specialists", objectives: ["Explain when a single agent is insufficient", "Design an orchestrator-and-worker architecture", "Map how information moves between agents"] },
      { title: "Intro to CrewAI", subtitle: "Agents, tasks, crews and tools; run your first crew", objectives: ["Define CrewAI Agents, Tasks, Crews and Tools", "Build a three-agent crew that researches, writes and formats a report", "Run the crew and interpret its output"] },
    ],
    project: "Choose a business build: an expense reporting flow for a five-person team, a daily business briefing from two or more sources, or a CRM enrichment flow (form → AI score → Airtable + Slack alert).",
  },
  {
    number: "05",
    title: "Blockchain AI Automation & Capstone",
    summary: "Query on-chain data, build AI-powered crypto monitoring tools, and deliver an end-to-end capstone packaged as a sellable service.",
    tools: ["Etherscan", "Dune", "CoinGecko", "Moralis", "Alchemy", "n8n", "Telegram", "Flowise", "CrewAI", "Supabase"],
    sessions: [
      { title: "Blockchain Fundamentals for Builders", subtitle: "Wallets, transactions, smart contracts, DeFi explained", objectives: ["Explain wallets, transactions, blocks and smart contracts", "Distinguish DeFi from CeFi", "Read a real transaction on Etherscan"] },
      { title: "Querying On-Chain Data", subtitle: "Dune SQL + CoinGecko, Moralis, Alchemy into n8n", objectives: ["Write a Dune SQL query for on-chain metrics", "Call CoinGecko, Moralis and Alchemy APIs from n8n", "Pipe on-chain data into an AI workflow"] },
      { title: "AI + Crypto Automation Projects", subtitle: "Price alert bots, daily on-chain AI digests via Telegram", objectives: ["Build a BTC price alert for a move greater than 3% in one hour", "Generate a daily on-chain digest", "Package an automation as a client-facing deliverable"] },
      { title: "Capstone Architecture Clinic", subtitle: "Pick your track, map the system, pressure-test the design", objectives: ["Choose a capstone track: DeFi Monitor, Whale Tracker or Token Risk Screener", "Map data → automation → AI → delivery", "Pressure-test the design for API failure and missing data"] },
      { title: "Build & Integration Lab", subtitle: "Connect all layers; add error handling; fix production issues", objectives: ["Connect data ingestion to AI analysis", "Add error handling and failure alerts", "Run the system and resolve issues found during testing"] },
      { title: "Demo Day & Service Packaging", subtitle: "Live demo to the cohort + define your niche and pricing", objectives: ["Present a live capstone demo in 3–5 minutes", "Write a one-page service offer", "Define a niche, three potential first clients and pricing"] },
    ],
    project: "Build a Crypto Monitoring Suite: a five-token price alert bot with AI commentary plus a daily on-chain digest for three DeFi protocols. Run it for five consecutive days and submit workflow screenshots, a run log and a reflection.",
  },
];

const stack = [
  { title: "AI models", tools: ["ChatGPT", "Claude", "Gemini", "OpenAI API"] },
  { title: "Workflow automation", tools: ["n8n", "Zapier", "Make"] },
  { title: "Agents & RAG", tools: ["Flowise", "CrewAI", "Supabase / pgvector"] },
  { title: "Business & messaging", tools: ["WhatsApp Business API", "Telegram", "Gmail", "Google Sheets", "Airtable", "Slack", "Twilio"] },
  { title: "Blockchain data & infrastructure", tools: ["Dune", "CoinGecko", "Etherscan", "Moralis", "Alchemy"] },
];

const outcomes = [
  "Design reusable prompts that produce reliable, structured outputs",
  "Build multi-step automations that connect apps, APIs and AI models",
  "Add error handling, retries, fallbacks and monitoring to workflows",
  "Build AI agents that use tools, memory and document retrieval (RAG)",
  "Automate business processes across finance, sales and customer service",
  "Build an AI-powered blockchain monitoring system and package it as a service",
];

const audiences = [
  "Professionals who want to automate repetitive business processes",
  "Founders and operators building AI-enabled products or services",
  "Developers and technical builders exploring AI agents and workflow systems",
  "Analysts and researchers who want to automate data gathering and reporting",
  "Web3 builders interested in on-chain intelligence and crypto monitoring",
  "Freelancers and consultants who want to deliver automation services",
];

const capstoneTracks = [
  { title: "DeFi Protocol Monitor", body: "Track TVL, volume and active wallets for three protocols, then deliver a daily AI-generated risk and opportunity brief to Telegram." },
  { title: "Whale & Wallet Tracker", body: "Monitor ten large wallets, flag transfers above a defined threshold, explain the activity with AI and send a Telegram alert in under five minutes." },
  { title: "Token Risk Screener", body: "Assess a token using contract data, liquidity, holder concentration and trading history, then generate an AI score from 1–10." },
];

export function AiAutomationCourseLanding() {
  return (
    <main className="bg-background pb-24 text-foreground md:pb-0">
      <section className="bg-white px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card">
          <div className="relative aspect-video overflow-hidden bg-slate-50">
            <Image
              src="/ai-automation-course-card.webp"
              alt="Analytic Sages AI Automation programme"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-cover"
            />
            <div className="absolute left-4 top-4">
              <Badge className="border-0 bg-[#101A8A] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white hover:bg-[#101A8A]">
                Paid · Coming Soon
              </Badge>
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <Badge className="border-0 bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Beginner</Badge>
              <span className="text-slate-400">·</span>
              <span className="text-slate-600">Self-paced programme</span>
            </div>
            <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#101A8A] sm:text-4xl">
              AI Automation Programme
            </h1>
            <h2 className="mt-3 text-lg font-semibold text-slate-800 sm:text-xl">
              Build intelligent workflows. Deploy real systems.
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Learn how AI models, workflow tools, agents and real-world data work together. Build automations, deploy intelligent systems and develop a capstone you can package as a service.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["AI workflows", "No-code automation", "API integrations", "AI agents", "Blockchain data"].map((tag) => (
                <span key={tag} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700">{tag}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4 border-t border-slate-200 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="font-heading text-lg font-bold text-[#101A8A]">Launching soon</p>
              <p className="mt-1 text-sm text-slate-500">5 Modules · 30 Sessions · Self-Paced</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ButtonLink href="#curriculum" className="bg-[#101A8A] text-white hover:bg-[#101A8A]/90">
                View Curriculum <ArrowRight className="ml-2 size-4" />
              </ButtonLink>
              <ButtonLink href="/courses" variant="outline" className="border-slate-200 text-slate-800 hover:bg-slate-50">
                Browse Courses
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-orange">From tools to working systems</p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">AI automation is more than connecting apps.</h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">Useful automation combines the right model, a reliable workflow, the context and tools an agent needs, and a clear way to deliver the result. This programme takes you from prompt foundations to integrated systems you can test, operate and improve.</p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Code2, title: "Understand", body: "Learn models, prompting, workflows, agents and retrieval." },
            { icon: Workflow, title: "Automate", body: "Connect apps, APIs and AI in dependable workflows." },
            { icon: Layers3, title: "Integrate", body: "Bring business processes and on-chain data into the system." },
            { icon: Check, title: "Deploy", body: "Test, monitor and package a working capstone service." },
          ].map((item) => (
            <Card key={item.title} className="border-border/70 shadow-card">
              <CardHeader className="pb-2"><item.icon className="size-6 text-brand-orange" /><CardTitle className="pt-2 text-lg">{item.title}</CardTitle></CardHeader>
              <CardContent className="text-sm leading-relaxed text-muted-foreground">{item.body}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border/60 bg-[#F7F9FC] dark:bg-transparent">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">What you will build</h2>
          <p className="mt-3 max-w-2xl text-slate-600">Each module includes practical work that moves from an individual automation to a connected system.</p>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {[
              ["Reusable AI prompt templates", "Structured prompts for extracting information, summarising meetings and generating reports."],
              ["Connected workflow automations", "Multi-step n8n, Zapier and Make workflows that move data between apps and AI models."],
              ["AI agents and document Q&A", "Agents that use tools and memory, plus RAG systems that answer from your own documents."],
              ["Business process automations", "Invoice, reporting, lead qualification and customer service workflows."],
              ["Blockchain intelligence automations", "On-chain data queries, token monitoring, wallet alerts and daily protocol digests."],
              ["A deployable capstone service", "An integrated AI automation project with live data, alerts, error handling and a service offer."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-xl border border-border/70 bg-background p-5">
                <h3 className="font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">What you will be able to do</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">{outcomes.map((item) => <li key={item} className="flex gap-3 rounded-lg border border-border/70 p-4 text-sm leading-relaxed"><Check className="mt-0.5 size-4 shrink-0 text-brand-orange" strokeWidth={2.5} />{item}</li>)}</ul>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">The connected AI automation stack</h2>
          <p className="mt-3 max-w-2xl text-white/70">Learn the role each layer plays, then connect the layers in practical builds.</p>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {stack.map((group) => (
              <div key={group.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="font-heading text-lg font-semibold text-[#101A8A]">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">{group.tools.map((tool) => <span key={tool} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700">{tool}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">Who this programme is for</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Designed for people who want to move beyond AI experimentation and build useful, connected systems.</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">{audiences.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed"><Check className="mt-0.5 size-4 shrink-0 text-brand-orange" strokeWidth={2.5} />{item}</li>)}</ul>
      </section>

      <section className="border-y border-border/60 bg-[#F7F9FC] dark:bg-transparent" id="curriculum">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-orange">Course curriculum</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">5 Modules. 30 Practical Sessions.</h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">Work through the modules at your own pace. Open a module to explore its sessions, learning objectives, tools and practical project. There is no week-by-week schedule.</p>
          <div className="mt-9 space-y-4">
            {modules.map((module) => (
              <Accordion key={module.number} className="rounded-xl border border-border/70 bg-background px-5 shadow-card">
                <AccordionItem value={module.number} className="border-0">
                  <AccordionTrigger className="py-5 text-left hover:no-underline [&>svg]:text-brand-orange">
                    <div className="flex min-w-0 items-start gap-4 pr-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-orange/10 font-heading text-sm font-bold text-brand-orange">{module.number}</span>
                      <div className="min-w-0">
                        <p className="font-heading text-lg font-semibold leading-snug">{module.title}</p>
                        <p className="mt-1 text-sm font-normal leading-relaxed text-muted-foreground">{module.summary}</p>
                        <p className="mt-2 text-xs font-medium text-brand-orange">{module.sessions.length} sessions</p>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6">
                    <div className="mb-5 flex flex-wrap gap-2">{module.tools.map((tool) => <Badge key={tool} variant="outline" className="font-normal">{tool}</Badge>)}</div>
                    <div className="space-y-3">
                      {module.sessions.map((session, index) => (
                        <div key={session.title} className="rounded-lg border border-border/70 bg-muted/20 p-4">
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-brand-navy/5 text-xs font-semibold text-brand-navy dark:bg-white/10 dark:text-white">S{(Number(module.number) - 1) * 6 + index + 1}</span>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-semibold">{session.title}</h4>
                              <p className="mt-1 text-sm text-muted-foreground">{session.subtitle}</p>
                              <ul className="mt-3 space-y-2">{session.objectives.map((objective) => <li key={objective} className="flex gap-2 text-sm leading-relaxed text-muted-foreground"><Check className="mt-0.5 size-3.5 shrink-0 text-brand-orange" />{objective}</li>)}</ul>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 rounded-lg border border-brand-orange/25 bg-brand-orange/5 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-brand-orange">Module practical project</p>
                      <p className="mt-2 text-sm leading-relaxed">{module.project}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-orange">Final capstone</p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">Build an AI-powered blockchain monitoring system.</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">Choose one capstone track and connect live data, automation, AI analysis and delivery into a working system.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{capstoneTracks.map((track) => <Card key={track.title} className="border-border/70 shadow-card"><CardHeader><CardTitle className="text-lg">{track.title}</CardTitle></CardHeader><CardContent className="text-sm leading-relaxed text-muted-foreground">{track.body}</CardContent></Card>)}</div>
        <div className="mt-6 rounded-xl border border-border/70 bg-[#F7F9FC] p-5 dark:bg-white/[0.03]">
          <h3 className="font-heading text-lg font-semibold">Minimum capstone requirements</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">{["Live data from at least two sources","An n8n scheduled or trigger-based workflow with error handling","An AI layer using structured prompts plus an agent or RAG","Alerts delivered through Telegram, Slack or email","At least five days of live run data"].map((item) => <li key={item} className="flex gap-2 text-sm text-muted-foreground"><Check className="mt-0.5 size-4 shrink-0 text-brand-orange" />{item}</li>)}</ul>
        </div>
      </section>

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center shadow-card sm:px-10 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-orange">Your next build starts here</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight sm:text-4xl">Learn the tools. Connect the systems. Build something useful.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">Explore all five modules and work through the projects at your own pace.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="#curriculum" size="lg" className="bg-brand-orange px-7 text-white hover:bg-brand-orange/90">Explore the Curriculum <ArrowRight className="ml-2 size-4" /></ButtonLink>
            <ButtonLink href="/courses" size="lg" variant="outline" className="border-slate-200 bg-white text-slate-800 hover:bg-slate-50">Browse Courses</ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
