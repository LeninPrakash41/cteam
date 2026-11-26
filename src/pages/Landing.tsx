import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  PhoneCall,
  Mail,
  Users,
  Gavel,
  Mic,
  Target,
  Building2,
  Check,
  X,
  Sparkles,
  UserRound,
  Workflow,
  ShieldCheck,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { useCSuite } from '../store';
import { signIn, signUp, type AuthUser } from '../db';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5 },
};

const BOARD_SEATS = [
  { role: 'Chief Executive', short: 'CEO', line: 'Chairs the room and routes every question to the right seat.' },
  { role: 'Chief Operating', short: 'COO', line: 'Turns the decision into a task list with owners and dates.' },
  { role: 'Chief Marketing', short: 'CMO', line: 'Builds the pipeline, then actually picks up the phone.' },
  { role: 'Chief Financial', short: 'CFO', line: 'Guards the runway and prices what you sell.' },
  { role: 'Chief Technology', short: 'CTO', line: 'Keeps what you build honest about what it costs.' },
  { role: 'Your seat', short: 'YOU', line: 'Nothing leaves the room without you saying yes.', you: true },
];

const HUMAN_REACH = [
  {
    icon: PhoneCall,
    title: 'Real calls to real people',
    body: 'Your CMO dials a lead on a live phone line, holds the conversation, and brings the summary back to the board.',
  },
  {
    icon: Mail,
    title: 'Real email from your address',
    body: 'Follow-ups go out over your own mailbox — written, designed and sent, not drafted and forgotten.',
  },
  {
    icon: Building2,
    title: 'Straight into your CRM',
    body: 'Leads, notes and sales tasks land in HubSpot where your human team already works.',
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Tell us about the business',
    body: 'Name, industry, what you sell, what is stuck. Three fields and a paragraph.',
  },
  {
    n: '02',
    title: 'Your board assembles',
    body: 'Five to six executives, each written for your market — named, briefed and seated in about a minute.',
  },
  {
    n: '03',
    title: 'Meet, decide, execute',
    body: 'Talk it through by voice or text. Walk out with goals, owners, a minuted resolution and calls already placed.',
  },
];

type AuthMode = 'signin' | 'signup';

export function Landing() {
  const navigate = useNavigate();
  const { user, authReady, hasSession, company, companyLoading, markSignedIn } = useCSuite();
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);

  useEffect(() => {
    if (authReady && hasSession && user && !companyLoading) {
      navigate(company ? '/dashboard' : '/onboarding');
    }
  }, [user, authReady, hasSession, company, companyLoading, navigate]);

  const openAuth = (mode: AuthMode) => setAuthMode(mode);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      {/* ---------------------------------------------------------------- nav */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/80 backdrop-blur-xl">
        <nav className="flex items-center justify-between gap-6 px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-zinc-950 font-bold">
              C
            </div>
            <span className="text-lg font-bold tracking-tight">CSuite</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#board" className="hover:text-zinc-50 transition-colors">The board</a>
            <a href="#reach" className="hover:text-zinc-50 transition-colors">Human reach</a>
            <a href="#how" className="hover:text-zinc-50 transition-colors">How it works</a>
            <a href="#governance" className="hover:text-zinc-50 transition-colors">Governance</a>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={() => openAuth('signin')}
              className="text-sm font-medium text-zinc-400 hover:text-zinc-50 transition-colors"
            >
              Log in
            </button>
            <button
              onClick={() => openAuth('signup')}
              className="px-4 py-2 text-sm font-medium bg-white text-zinc-950 rounded-full hover:bg-zinc-200 transition-colors whitespace-nowrap"
            >
              Take your seat
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* ------------------------------------------------------------- hero */}
        <section className="relative px-6 pt-20 pb-24 md:pt-28">
          {/* ambient glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-60"
            style={{
              background:
                'radial-gradient(60% 55% at 30% 0%, rgba(99,102,241,0.22) 0%, transparent 70%), radial-gradient(45% 50% at 78% 12%, rgba(245,158,11,0.16) 0%, transparent 70%)',
            }}
          />

          <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-medium text-zinc-300 mb-7"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                Not AI employees. A people team.
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="text-[2.6rem] leading-[1.06] sm:text-6xl lg:text-[4.1rem] font-bold tracking-tight mb-7"
              >
                A full C-Suite for
                <br className="hidden sm:block" /> anyone running
                <br className="hidden sm:block" /> a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-violet-300 to-amber-200">
                  business.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="text-lg md:text-xl text-zinc-400 max-w-xl leading-relaxed mb-9"
              >
                CSuite is not a chatbot wearing a job title. It is a board of executives who argue
                with each other, decide with you, and then reach out to real people on your behalf —
                calls placed, emails sent, decisions minuted.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.19 }}
                className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
              >
                <button
                  onClick={() => openAuth('signup')}
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-semibold bg-white text-zinc-950 rounded-full hover:bg-zinc-200 transition-all active:scale-[0.98]"
                >
                  Assemble my board
                  <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <a
                  href="#reach"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-medium rounded-full border border-white/15 text-zinc-200 hover:bg-white/5 transition-colors"
                >
                  See what they do for you
                </a>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-6 text-sm text-zinc-500"
              >
                Five executives, seated in about a minute. No hiring, no equity, no notice period.
              </motion.p>
            </div>

            {/* hero visual: the room */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-5 sm:p-6 shadow-2xl shadow-indigo-950/40">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Boardroom · live
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500">
                    <Mic className="w-3.5 h-3.5" />
                    Voice on
                  </div>
                </div>

                {/* seats */}
                <div className="grid grid-cols-3 gap-2.5 mb-5">
                  {BOARD_SEATS.map((s) => (
                    <div
                      key={s.short}
                      className={`rounded-xl border px-2.5 py-3 text-center ${
                        s.you
                          ? 'border-amber-400/40 bg-amber-400/10'
                          : 'border-white/10 bg-white/[0.04]'
                      }`}
                    >
                      <div
                        className={`mx-auto mb-2 w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold tracking-wide ${
                          s.you ? 'bg-amber-400 text-zinc-950' : 'bg-indigo-500/20 text-indigo-200'
                        }`}
                      >
                        {s.short}
                      </div>
                      <div className="text-[11px] leading-tight text-zinc-400">{s.role}</div>
                    </div>
                  ))}
                </div>

                {/* transcript */}
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-3">
                    <p className="text-[11px] font-semibold text-amber-300 mb-1">You</p>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      We have forty leads sitting cold. What do we do this week?
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/10 px-3.5 py-3">
                    <p className="text-[11px] font-semibold text-indigo-300 mb-1">
                      Sarah Jenkins · CMO
                    </p>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      Ten are worth a call today. I'll ring the top three now and email the rest.
                    </p>
                  </div>
                </div>

                {/* live actions */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 border border-emerald-400/25 px-3 py-1.5 text-xs font-medium text-emerald-300">
                    <PhoneCall className="w-3.5 h-3.5" />
                    Calling +1 415 •••  ••87
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300">
                    <Mail className="w-3.5 h-3.5" />
                    7 emails sent
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300">
                    <Gavel className="w-3.5 h-3.5" />
                    Resolution 004 passed
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* --------------------------------------------------- not AI employees */}
        <section className="px-6 py-20 border-t border-white/5">
          <div className="max-w-5xl mx-auto">
            <motion.div {...fadeUp} className="text-center mb-14">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                The difference is who is in the room.
              </h2>
              <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
                An AI assistant answers you. A C-Suite team runs the business with you — and talks to
                the people outside it.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="grid md:grid-cols-2 gap-5">
              <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-7">
                <p className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-6">
                  A regular AI assistant
                </p>
                <ul className="space-y-4">
                  {[
                    'One voice with a job title stapled on',
                    'Generic advice, no memory of your business',
                    'Stops at the suggestion',
                    'Nobody outside the chat ever hears from it',
                    'No record of what was decided or why',
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-zinc-400">
                      <X className="w-4.5 h-4.5 mt-0.5 shrink-0 text-zinc-600" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-indigo-400/25 bg-gradient-to-b from-indigo-500/10 to-amber-500/[0.04] p-7">
                <p className="text-sm font-semibold text-indigo-200 uppercase tracking-wider mb-6">
                  Your CSuite board
                </p>
                <ul className="space-y-4">
                  {[
                    'Five to six named executives who disagree with each other',
                    'Written for your industry, your category, your problem',
                    'Picks up the phone and sends the email',
                    'Reaches real humans — leads, customers, your CRM',
                    'Every decision minuted as a formal board resolution',
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-3 text-zinc-200">
                      <Check className="w-4.5 h-4.5 mt-0.5 shrink-0 text-emerald-400" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ------------------------------------------------------------- board */}
        <section id="board" className="px-6 py-20 border-t border-white/5 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <motion.div {...fadeUp} className="max-w-2xl mb-14">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-indigo-300 mb-5">
                <Users className="w-4 h-4" />
                The board
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                Every seat filled, the day you start.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Tell us what the business does and the room assembles itself — each executive written
                for your market, with a name, a history and an opinion. A chair routes each question
                to the one or two people who should answer it, and the rest listen.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {BOARD_SEATS.map((seat) => (
                <div
                  key={seat.short}
                  className={`rounded-2xl border p-6 ${
                    seat.you
                      ? 'border-amber-400/30 bg-amber-400/[0.06]'
                      : 'border-white/10 bg-white/[0.03]'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center text-xs font-bold tracking-wide mb-5 ${
                      seat.you
                        ? 'bg-amber-400 text-zinc-950'
                        : 'bg-indigo-500/15 text-indigo-200 border border-indigo-400/20'
                    }`}
                  >
                    {seat.you ? <UserRound className="w-5 h-5" /> : seat.short}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{seat.role}</h3>
                  <p className="text-zinc-400 leading-relaxed text-[15px]">{seat.line}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ------------------------------------------------------------- reach */}
        <section id="reach" className="px-6 py-20 border-t border-white/5 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <motion.div {...fadeUp} className="max-w-2xl mb-14">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-300 mb-5">
                <Sparkles className="w-4 h-4" />
                Human connections
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                Advice is cheap. Your board makes contact.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed">
                A business is run on conversations with people. So the room does not stop at the
                recommendation — connect your phone line, your mailbox and your CRM, and the
                executives carry the decision out to the humans it concerns.
              </p>
            </motion.div>

            <motion.div {...fadeUp} className="grid md:grid-cols-3 gap-4 mb-5">
              {HUMAN_REACH.map(({ icon: Icon, title, body }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 hover:bg-white/[0.05] transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-amber-300" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2.5">{title}</h3>
                  <p className="text-zinc-400 leading-relaxed text-[15px]">{body}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              {...fadeUp}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 flex flex-col md:flex-row md:items-center gap-5"
            >
              <div className="w-11 h-11 shrink-0 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-zinc-300" />
              </div>
              <p className="text-zinc-400 leading-relaxed">
                <span className="text-zinc-100 font-medium">You hold the keys.</span> Nothing leaves
                the building until you connect it. Phone, email and CRM credentials live in your
                workspace, and every outbound call and message comes back to the board as a summary
                you can read.
              </p>
            </motion.div>
          </div>
        </section>

        {/* --------------------------------------------------------------- how */}
        <section id="how" className="px-6 py-20 border-t border-white/5 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <motion.div {...fadeUp} className="max-w-2xl mb-14">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-zinc-400 mb-5">
                <Workflow className="w-4 h-4" />
                How it works
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                From a blank page to a board meeting.
              </h2>
            </motion.div>

            <motion.div {...fadeUp} className="grid md:grid-cols-3 gap-4">
              {STEPS.map((s) => (
                <div key={s.n} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <div className="text-sm font-mono text-indigo-300 mb-5">{s.n}</div>
                  <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{s.body}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* -------------------------------------------------------- governance */}
        <section id="governance" className="px-6 py-20 border-t border-white/5 scroll-mt-20">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
            <motion.div {...fadeUp}>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-zinc-400 mb-5">
                <Gavel className="w-4 h-4" />
                Governance
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
                Run it like a real company.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                Discussion becomes the record. The board drafts formal resolutions, each member votes
                for or against with their reasoning, and what passes is numbered and filed. Goals
                come out as SMART objectives with KPIs you can tick off, and action items land with
                an owner.
              </p>
              <ul className="space-y-4">
                {[
                  { icon: Gavel, t: 'Numbered board resolutions, voted and dated' },
                  { icon: Target, t: 'SMART goals and KPIs generated from the meeting' },
                  { icon: Mic, t: 'Voice meetings you can interrupt, like a real room' },
                ].map(({ icon: Icon, t }) => (
                  <li key={t} className="flex items-start gap-3 text-zinc-300">
                    <Icon className="w-5 h-5 mt-0.5 shrink-0 text-indigo-300" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...fadeUp} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs font-mono text-zinc-500 mb-1.5">RESOLUTION 004</p>
                  <h3 className="text-lg font-semibold leading-snug">
                    Resolution to Approve Q1 Outbound Budget
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-400/10 border border-emerald-400/25 px-3 py-1 text-xs font-semibold text-emerald-300">
                  Passed
                </span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                <span className="font-mono text-zinc-500">WHEREAS</span> the board reviewed pipeline
                coverage for the coming quarter…
              </p>
              <div className="space-y-2.5">
                {[
                  ['Elena Vance', 'Chief Executive Officer', 'In Favor'],
                  ['Julianna Rossi', 'Chief Financial Officer', 'In Favor'],
                  ['Robert Thorne', 'Chief Operating Officer', 'Abstain'],
                ].map(([name, role, vote]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-zinc-200 truncate">{name}</p>
                      <p className="text-xs text-zinc-500 truncate">{role}</p>
                    </div>
                    <span
                      className={`shrink-0 text-xs font-semibold ${
                        vote === 'In Favor' ? 'text-emerald-400' : 'text-zinc-500'
                      }`}
                    >
                      {vote}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* --------------------------------------------------------------- cta */}
        <section className="px-6 py-24 border-t border-white/5">
          <motion.div
            {...fadeUp}
            className="relative max-w-4xl mx-auto text-center rounded-3xl border border-white/10 bg-gradient-to-b from-indigo-500/10 to-transparent px-6 py-16 sm:px-14"
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
              You do not need funding
              <br className="hidden sm:block" /> to have a C-Suite.
            </h2>
            <p className="text-zinc-400 text-lg max-w-xl mx-auto leading-relaxed mb-9">
              Whether it is a shop, an agency or a product with ten customers — take the chair, and
              let the rest of the room get to work.
            </p>
            <button
              onClick={() => openAuth('signup')}
              className="group inline-flex items-center gap-2 px-8 py-4 text-base font-semibold bg-white text-zinc-950 rounded-full hover:bg-zinc-200 transition-all active:scale-[0.98]"
            >
              Assemble my board
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <p className="mt-6 text-sm text-zinc-500">
              Already have a workspace?{' '}
              <button
                onClick={() => openAuth('signin')}
                className="text-zinc-300 underline underline-offset-4 hover:text-white transition-colors"
              >
                Log in
              </button>
            </p>
          </motion.div>
        </section>
      </main>

      {authMode && (
        <AuthDialog
          mode={authMode}
          onModeChange={setAuthMode}
          onClose={() => setAuthMode(null)}
          onAuthenticated={markSignedIn}
        />
      )}

      <footer className="border-t border-white/5 px-6 py-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 bg-white/90 rounded-md flex items-center justify-center text-zinc-950 text-xs font-bold">
              C
            </div>
            <span className="font-semibold text-zinc-300">CSuite</span>
          </div>
          <p>A C-Suite people team — AI minds, human reach.</p>
        </div>
      </footer>
    </div>
  );
}


interface AuthDialogProps {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onClose: () => void;
  onAuthenticated: (user: AuthUser) => void;
}

function AuthDialog({ mode, onModeChange, onClose, onAuthenticated }: AuthDialogProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const isSignup = mode === 'signup';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;

    setBusy(true);
    setError('');

    try {
      const authed = isSignup ? await signUp(email, password, name) : await signIn(email, password);
      // The page redirects as soon as the session lands in the store.
      onAuthenticated(authed);
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-zinc-950/80 backdrop-blur-sm"
        onClick={busy ? undefined : onClose}
      />

      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="relative w-full max-w-md rounded-3xl border border-white/10 bg-zinc-900 p-7 shadow-2xl"
      >
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-zinc-950 font-bold">
            C
          </div>
          <span className="text-lg font-bold tracking-tight">CSuite</span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight mb-2">
          {isSignup ? 'Take your seat' : 'Welcome back'}
        </h2>
        <p className="text-sm text-zinc-400 mb-6">
          {isSignup
            ? 'Create a workspace and your board assembles in about a minute.'
            : 'Sign in to rejoin your boardroom.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignup && (
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5" htmlFor="auth-name">
                Your name
              </label>
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-indigo-400/50 focus:bg-white/[0.06]"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5" htmlFor="auth-email">
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-indigo-400/50 focus:bg-white/[0.06]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5" htmlFor="auth-password">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={isSignup ? 8 : undefined}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignup ? 'At least 8 characters' : '••••••••'}
              className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-zinc-100 placeholder:text-zinc-600 outline-none transition-colors focus:border-indigo-400/50 focus:bg-white/[0.06]"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-400/20 bg-rose-400/10 px-3.5 py-3 text-sm text-rose-200">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 disabled:opacity-60"
          >
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            {busy
              ? isSignup
                ? 'Creating your workspace…'
                : 'Signing in…'
              : isSignup
                ? 'Create workspace'
                : 'Sign in'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-zinc-500">
          {isSignup ? 'Already have a workspace?' : 'No workspace yet?'}{' '}
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              setError('');
              onModeChange(isSignup ? 'signin' : 'signup');
            }}
            className="text-zinc-300 underline underline-offset-4 transition-colors hover:text-white disabled:opacity-60"
          >
            {isSignup ? 'Sign in' : 'Create one'}
          </button>
        </p>
      </motion.div>
    </div>
  );
}
