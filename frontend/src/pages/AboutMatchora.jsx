import {
  Sparkles,
  ArrowRight,
  Brain,
  FileText,
  Search,
  ShieldCheck,
  CheckCircle2,
  Briefcase,
  Building2,
  Target,
  BookOpen,
  ListChecks,
  TrendingUp,
  GraduationCap,
  Compass,
} from "lucide-react";

import { Link } from "react-router-dom";

const currentFeatures = [
  {
    icon: FileText,
    title: "Resume Analysis",
    description:
      "Upload your resume to extract relevant details and understand your skills, education, and experience.",
  },
  {
    icon: Target,
    title: "Match Analysis",
    description:
      "Review how your resume aligns with a job opportunity, including relevant skills and areas to improve.",
  },
  {
    icon: Search,
    title: "Job Discovery",
    description:
      "Discover software and technology opportunities based on your profile and job-search preferences.",
  },
  {
    icon: Briefcase,
    title: "Application Tracking",
    description:
      "Keep your job applications organized and follow their progress from one dashboard.",
  },
  {
    icon: BookOpen,
    title: "Learning Roadmap",
    description:
      "Use a structured learning roadmap with curated playlists and resources to work on skill gaps.",
  },
  {
    icon: ListChecks,
    title: "Learning Progress",
    description:
      "Mark learning resources as completed and keep your progress saved as you continue learning.",
  },
];

const workflowSteps = [
  "Create your account",
  "Upload your resume",
  "Review your resume analysis",
  "Explore relevant job opportunities",
  "Check your Match Analysis",
  "Track applications and learning progress",
];

const audiences = [
  "Students",
  "Fresh Graduates",
  "Software Engineers",
  "Frontend Developers",
  "Backend Developers",
  "Full Stack Developers",
  "Internship Seekers",
  "Career Switchers",
];

const technologies = [
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "Google OAuth",
  "Tailwind CSS",
];

const faqs = [
  {
    q: "What is Matchora?",
    a: "Matchora is a job-search platform for technology candidates. It brings resume analysis, job discovery, Match Analysis, application tracking, and a learning roadmap together.",
  },
  {
    q: "What does Match Analysis show?",
    a: "Match Analysis helps you review how your resume aligns with a job opportunity and highlights relevant skills and areas you may want to improve.",
  },
  {
    q: "What is the Learning Roadmap?",
    a: "The Learning Roadmap organizes learning playlists and resources. You can mark resources as completed and keep track of your progress.",
  },
  {
    q: "Which job opportunities does Matchora support?",
    a: "Matchora currently focuses on technology and software engineering opportunities. Available sources and listings may vary.",
  },
  {
    q: "Is Matchora free to use?",
    a: "Matchora is currently free to use. Features and availability may change as the platform develops.",
  },
  {
    q: "Who is Matchora built for?",
    a: "Matchora is designed for students, fresh graduates, software engineers, and others building careers in technology.",
  },
];

export default function AboutMatchora() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 via-white to-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 shadow-lg">
              <Sparkles className="text-white" size={22} />
            </div>

            <div>
              <h2 className="text-2xl font-black">
                Match<span className="text-violet-600">ora</span>
              </h2>
              <p className="text-xs text-neutral-500">
                AI-powered tech job search
              </p>
            </div>
          </Link>

          <Link
            to="/"
            className="rounded-2xl border border-neutral-200 px-4 py-3 font-semibold transition hover:bg-neutral-50 sm:px-6"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-5 py-2 font-semibold text-violet-700">
            <Sparkles size={16} />
            About Matchora
          </span>

          <h1 className="mt-8 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            A clearer path to your
            <span className="text-violet-600"> next tech opportunity.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-600">
            Matchora brings resume analysis, job discovery, Match Analysis,
            application tracking, and a guided Learning Roadmap into one
            platform—so technology candidates can organize their search and
            keep moving forward.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-700"
            >
              Start Matching
              <ArrowRight size={18} />
            </Link>

            <a
              href="#story"
              className="rounded-2xl border border-neutral-200 px-7 py-4 font-semibold transition hover:bg-neutral-50"
            >
              Our Story
            </a>
          </div>
        </div>

        {/* PRODUCT PREVIEW */}
        <div className="relative">
          <div className="rounded-[32px] border border-neutral-200 bg-white p-6 shadow-2xl sm:rounded-[40px] sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-neutral-500">Your job search</p>
                <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                  One organized workspace
                </h2>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100">
                <Sparkles className="text-violet-600" />
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 rounded-2xl bg-violet-50 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
                  <FileText className="text-violet-600" />
                </div>
                <div>
                  <h3 className="font-bold">Resume Analysis</h3>
                  <p className="mt-1 text-sm text-neutral-500">
                    Review your profile and skills
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-blue-50 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
                  <Target className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold">Match Analysis</h3>
                  <p className="mt-1 text-sm text-neutral-500">
                    Understand job-to-resume alignment
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-emerald-50 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white">
                  <BookOpen className="text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-bold">Learning Roadmap</h3>
                  <p className="mt-1 text-sm text-neutral-500">
                    Follow resources and track completion
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-neutral-100 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100">
                  <Briefcase className="text-orange-600" />
                </div>
                <div>
                  <h3 className="font-bold">Application Tracker</h3>
                  <p className="text-sm text-neutral-500">
                    Keep applications organized
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -right-3 hidden rounded-2xl border border-neutral-100 bg-white p-4 shadow-xl sm:block lg:-right-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
                <TrendingUp className="text-violet-600" />
              </div>
              <div>
                <p className="font-bold">Keep making progress</p>
                <p className="text-xs text-neutral-500">
                  Jobs, skills, and learning
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section id="story" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-24">
        <div className="text-center">
          <span className="font-semibold uppercase tracking-widest text-violet-600">
            Our Story
          </span>

          <h2 className="mt-5 text-3xl font-black sm:text-5xl">
            Why Matchora Exists
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-neutral-600">
            Job searching can involve switching between job listings, resumes,
            application notes, and learning resources. It can be difficult to
            keep the whole process organized while also preparing for the next
            opportunity.
            <br />
            <br />
            Matchora is built to bring these parts of the technology job search
            into one workspace—helping candidates understand their profile,
            explore opportunities, track applications, and follow a learning
            plan.
          </p>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="bg-neutral-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center">
            <span className="font-semibold uppercase tracking-widest text-violet-600">
              The Challenge
            </span>
            <h2 className="mt-5 text-3xl font-black sm:text-5xl">
              A job search has many moving parts
            </h2>
          </div>

          <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-2">
            <div className="rounded-[30px] border border-red-100 bg-white p-7 sm:rounded-[36px] sm:p-10">
              <h3 className="text-2xl font-bold sm:text-3xl">
                Without one workspace
              </h3>

              <div className="mt-8 space-y-5">
                {[
                  "Search across job listings",
                  "Review role requirements manually",
                  "Keep resume versions and notes",
                  "Remember where you applied",
                  "Find resources for missing skills",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold text-red-600">
                      ×
                    </span>
                    <p className="text-base sm:text-lg">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[30px] border border-emerald-100 bg-white p-7 sm:rounded-[36px] sm:p-10">
              <h3 className="text-2xl font-bold sm:text-3xl">
                With Matchora
              </h3>

              <div className="mt-8 space-y-5">
                {[
                  "Analyze your resume",
                  "Explore relevant opportunities",
                  "Review Match Analysis",
                  "Track job applications",
                  "Follow a Learning Roadmap",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                      <CheckCircle2 className="text-emerald-600" size={20} />
                    </span>
                    <p className="text-base sm:text-lg">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-24">
        <div className="text-center">
          <span className="font-semibold uppercase tracking-widest text-violet-600">
            Core Features
          </span>
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">
            Tools for your tech job search
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
            From understanding your resume to organizing applications and
            learning, Matchora helps bring your job-search workflow together.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {currentFeatures.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-[28px] border border-neutral-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100">
                <Icon className="text-violet-600" size={28} />
              </div>

              <h3 className="mt-6 text-xl font-bold sm:text-2xl">{title}</h3>
              <p className="mt-4 leading-7 text-neutral-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MATCH ANALYSIS */}
      <section className="bg-violet-50 py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="font-semibold uppercase tracking-widest text-violet-600">
              Match Analysis
            </span>
            <h2 className="mt-5 text-3xl font-black sm:text-5xl">
              Understand how your profile fits a role
            </h2>
            <p className="mt-7 text-lg leading-8 text-neutral-600">
              A job title alone does not tell the full story. Match Analysis
              helps you review the connection between your resume and a job's
              requirements, so you can make a more informed decision about
              where to apply and what to work on.
            </p>
          </div>

          <div className="rounded-[30px] border border-violet-100 bg-white p-7 shadow-sm sm:rounded-[36px] sm:p-10">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100">
                <Target className="text-violet-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Job-to-resume review</h3>
                <p className="mt-1 text-sm text-neutral-500">
                  Explore the alignment with a role
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {[
                "Review relevant skills",
                "Identify potential skill gaps",
                "Use the findings to guide your next steps",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 shrink-0 text-emerald-600"
                    size={20}
                  />
                  <p className="text-neutral-700">{item}</p>
                </div>
              ))}
            </div>

            <p className="mt-7 rounded-2xl bg-neutral-50 p-4 text-sm leading-6 text-neutral-500">
              Match Analysis is a decision-support feature. It does not
              guarantee interviews, shortlisting, or job offers.
            </p>
          </div>
        </div>
      </section>

      {/* LEARNING ROADMAP */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 rounded-[30px] border border-neutral-200 bg-white p-7 shadow-sm sm:rounded-[36px] sm:p-10 lg:order-1">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100">
                <GraduationCap className="text-emerald-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Learning Roadmap</h3>
                <p className="mt-1 text-sm text-neutral-500">
                  Learn with a structured resource list
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              {[
                "Explore learning playlists",
                "Open recommended learning resources",
                "Mark resources as completed",
                "Continue from your saved progress",
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-2xl bg-neutral-50 p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white font-bold text-violet-600">
                    {index + 1}
                  </span>
                  <p className="text-sm font-medium text-neutral-700 sm:text-base">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="font-semibold uppercase tracking-widest text-emerald-700">
              Learning Roadmap
            </span>
            <h2 className="mt-5 text-3xl font-black sm:text-5xl">
              Turn skill gaps into a learning plan
            </h2>
            <p className="mt-7 text-lg leading-8 text-neutral-600">
              Finding a gap is only one part of career growth. Matchora's
              Learning Roadmap brings playlists and learning resources
              together, so you can work through them step by step.
            </p>
            <p className="mt-5 text-lg leading-8 text-neutral-600">
              Mark resources as completed and keep your progress saved. You
              can return to your roadmap and continue learning alongside your
              job search.
            </p>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="bg-neutral-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center">
            <span className="font-semibold uppercase tracking-widest text-violet-600">
              How It Works
            </span>
            <h2 className="mt-5 text-3xl font-black sm:text-5xl">
              Your job search, step by step
            </h2>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {workflowSteps.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-4 rounded-2xl border border-neutral-100 bg-white p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 font-bold text-violet-700">
                  {index + 1}
                </span>
                <p className="font-semibold text-neutral-800">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT IS FOR */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-24">
        <div className="text-center">
          <span className="font-semibold uppercase tracking-widest text-violet-600">
            Who It Is For
          </span>
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">
            Built for technology careers
          </h2>
          <p className="mt-5 text-lg text-neutral-600">
            For people exploring, starting, or growing a career in tech.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {audiences.map((item) => (
            <div
              key={item}
              className="rounded-[24px] border border-neutral-100 bg-white p-7 text-center shadow-sm transition hover:shadow-lg"
            >
              <Briefcase className="mx-auto text-violet-600" size={32} />
              <h3 className="mt-5 font-bold">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="bg-neutral-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center">
            <span className="font-semibold uppercase tracking-widest text-violet-600">
              Technology
            </span>
            <h2 className="mt-5 text-3xl font-black sm:text-5xl">
              Built with modern web technologies
            </h2>
            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
              Matchora uses a full-stack JavaScript architecture to support
              its web experience and product features.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:mt-16 lg:grid-cols-6">
            {technologies.map((tech) => (
              <div
                key={tech}
                className="rounded-2xl border border-neutral-100 bg-white p-5 text-center shadow-sm sm:p-7"
              >
                <h3 className="font-bold">{tech}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVACY & SECURITY */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:py-24">
        <div className="text-center">
          <span className="font-semibold uppercase tracking-widest text-violet-600">
            Privacy & Security
          </span>
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">
            Your data matters
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
            Matchora uses Google authentication and handles resume and account
            data to provide its features. Review the Privacy Policy for the
            current details about data handling.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16">
          <div className="rounded-[28px] border border-neutral-100 bg-white p-7 shadow-sm sm:p-9">
            <ShieldCheck className="text-violet-600" size={38} />
            <h3 className="mt-6 text-xl font-bold">Google Sign-in</h3>
            <p className="mt-4 leading-7 text-neutral-600">
              Sign in using Google authentication to access your Matchora
              account.
            </p>
          </div>

          <div className="rounded-[28px] border border-neutral-100 bg-white p-7 shadow-sm sm:p-9">
            <FileText className="text-emerald-600" size={38} />
            <h3 className="mt-6 text-xl font-bold">Resume Data</h3>
            <p className="mt-4 leading-7 text-neutral-600">
              Resume information is used to support resume analysis and
              personalized job-search features.
            </p>
          </div>

          <div className="rounded-[28px] border border-neutral-100 bg-white p-7 shadow-sm sm:p-9">
            <Compass className="text-blue-600" size={38} />
            <h3 className="mt-6 text-xl font-bold">User Control</h3>
            <p className="mt-4 leading-7 text-neutral-600">
              Check Matchora's Privacy Policy for information about your data
              and available account controls.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-6 py-20 sm:px-8 lg:py-24">
        <div className="text-center">
          <span className="font-semibold uppercase tracking-widest text-violet-600">
            FAQ
          </span>
          <h2 className="mt-5 text-3xl font-black sm:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-12 space-y-5 lg:mt-16">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-3xl border border-neutral-100 bg-white p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-lg font-bold sm:text-xl">{faq.q}</h3>
              <p className="mt-4 leading-7 text-neutral-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20 sm:px-8 lg:pb-24">
        <div className="rounded-[30px] bg-gradient-to-r from-violet-600 to-indigo-600 p-8 text-center text-white sm:rounded-[40px] sm:p-12 lg:p-16">
          <h2 className="text-3xl font-black leading-tight sm:text-5xl">
            Make your next tech job search more organized.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-violet-100">
            Explore opportunities, understand your profile, track applications,
            and keep learning with Matchora.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-7 py-4 font-semibold text-violet-700 transition hover:scale-105"
          >
            Start Matching
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-center lg:flex-row lg:px-8 lg:text-left">
          <div>
            <h2 className="text-2xl font-black">
              Match<span className="text-violet-600">ora</span>
            </h2>
            <p className="mt-2 text-neutral-500">
              A workspace for your technology job search.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link to="/" className="transition hover:text-violet-600">
              Home
            </Link>
            <Link to="/privacy" className="transition hover:text-violet-600">
              Privacy
            </Link>
            <Link to="/terms" className="transition hover:text-violet-600">
              Terms
            </Link>
          </div>

          <p className="text-sm text-neutral-400">
            © {new Date().getFullYear()} Matchora. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
