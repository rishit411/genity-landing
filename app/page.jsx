"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiShield,
  FiHeart,
  FiUser,
  FiActivity,
} from "react-icons/fi";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

export default function Page() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#F3F6FB] text-slate-900">
      {/* Background accents */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F7FAFF] via-[#F3F6FB] to-[#E9EFFA]" />
        <div className="absolute -top-20 -right-16 h-56 w-56 rounded-full bg-[#004C97]/10 blur-3xl" />
        <div className="absolute bottom-[-3rem] left-[-2rem] h-64 w-64 rounded-full bg-[#00A6A0]/16 blur-3xl" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#004C97] text-sm font-bold text-white shadow-sm shadow-[#004C97]/40">
              G
            </div>
            <div className="leading-tight">
              <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-slate-500">
                Genity x Narayana Health
              </div>
              <div className="font-heading text-sm font-semibold text-slate-900">
                AI post-discharge recovery
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-700 md:flex">
            <button onClick={() => scrollTo("problem")} className="hover:text-slate-900">
              Problem
            </button>
            <button onClick={() => scrollTo("solution")} className="hover:text-slate-900">
              Solution
            </button>
            <button onClick={() => scrollTo("switch")} className="hover:text-slate-900">
              Before / After
            </button>
            <button onClick={() => scrollTo("india")} className="hover:text-slate-900">
              India
            </button>
            <button onClick={() => scrollTo("cta")} className="hover:text-slate-900">
              Pilot
            </button>
            <button
              onClick={() => scrollTo("cta")}
              className="rounded-full bg-[#00A6A0] px-4 py-2 text-xs font-bold text-white shadow-sm shadow-[#00A6A0]/50 transition-colors hover:bg-[#00beb8]"
            >
              Join Narayana Pilot
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN */}
      <main className="mx-auto max-w-6xl px-4 pb-10 pt-3 md:px-6 md:pb-12 md:pt-4">
        {/* HERO */}
                {/* HERO */}
        {/* HERO */}
<motion.section
  variants={fadeUp}
  initial="hidden"
  animate="show"
  transition={{ duration: 0.45 }}
  className="relative grid gap-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1.1fr)] md:items-start md:pb-8"
>
  {/* Left: text */}
  <div>
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
      Co-designed with Narayana Health
    </div>

    <h1 className="font-heading mt-3 text-balance text-[1.9rem] font-extrabold leading-snug text-slate-900 sm:text-[2.1rem] lg:text-[2.3rem]">
      Hospitals save lives. Recovery happens at home.
      <span className="block text-[#004C97]">Genity connects the two.</span>
    </h1>

    <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-slate-700 sm:text-[14px]">
      AI recovery plans for Narayana Health patients give clear, day by day guidance
      from the first day after discharge. Simple steps. Fewer surprises.
    </p>

    <div className="mt-4 flex flex-wrap items-center gap-3">
      <PrimaryCTA onClick={() => scrollTo("cta")}>
        Join the Narayana Pilot
      </PrimaryCTA>
      <SecondaryCTA onClick={() => scrollTo("solution")}>
        See an AI Recovery Plan
      </SecondaryCTA>
    </div>

    <div className="mt-3 flex flex-wrap gap-2 text-[11px] sm:text-xs">
      <Pill>Designed with NH clinicians</Pill>
      <Pill>Runs on WhatsApp</Pill>
      <Pill>Focus on post-discharge risk</Pill>
    </div>

    {/* Hero stats row */}
    <div className="mt-4 grid max-w-md grid-cols-3 gap-2">
      <HeroStat label="Readmission risk" value="↓ 30%" />
      <HeroStat label="Medication adherence" value="↑ 40%" />
      <HeroStat label="Nurse workload" value="↓ 50%" />
    </div>
  </div>

  {/* Right: single dashboard image (no WhatsApp card) */}
  <motion.div
    variants={fadeIn}
    transition={{ delay: 0.05, duration: 0.45 }}
    className="relative flex justify-center md:justify-end pt-2 pb-2"
  >
    <div className="absolute -top-5 -right-4 h-24 w-24 rounded-full bg-[#004C97]/16 blur-3xl" />
    <div className="absolute bottom-0 left-0 h-20 w-20 rounded-full bg-[#00A6A0]/18 blur-2xl" />

    <div className="relative overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-lg shadow-slate-300/40 max-w-md">
      <Image
        src="/images/recovery-dashboard.png"
        alt="Genity recovery dashboard"
        width={640}
        height={360}
        className="h-auto w-full object-cover"
        priority
      />
    </div>
  </motion.div>
</motion.section>


        {/* PROBLEM */}
        <Section id="problem" tone="alt">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="flex items-start justify-between gap-3">
              <SectionHeader
                title="The two weeks no one really owns."
                subtitle="Right after discharge is when patients and families feel alone, but the system is quiet."
              />
              <HeartWaveSvg className="hidden h-10 w-24 text-[#00A6A0]/40 md:block" />
            </div>
            <div className="mt-4 grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
              <div className="space-y-2.5 text-sm text-slate-800">
                <Bullet>Patients go home with a file. What they need is a plan.</Bullet>
                <Bullet>There is no daily monitoring. Teams are already at full capacity.</Bullet>
                <Bullet>
                  Early symptoms get missed and beds fill again with preventable readmissions.
                </Bullet>
                <p className="mt-2.5 max-w-md font-heading text-[15px] font-semibold text-[#C53030]">
                  The real blind spot is not intensive care. It is ordinary recovery at home.
                </p>
              </div>
              <div className="relative overflow-hidden rounded-[18px] border border-slate-200 bg-slate-50/70 p-3.5">
                <CornerGridSvg className="pointer-events-none absolute -right-2 -top-2 h-16 w-16 text-[#004C97]/10" />
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#004C97]/10 text-[#004C97]">
                    <FiHeart />
                  </div>
                  <div className="font-heading text-sm font-semibold text-slate-900">
                    What teams describe today
                  </div>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-[11px] text-slate-700">
                  <li>Discharge is rushed and instructions vary person to person.</li>
                  <li>Families call only when they are already scared or confused.</li>
                  <li>Follow up depends on memory, not a predictable system.</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </Section>

        {/* PERSONA */}
        <Section id="persona">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <SectionHeader
              title="We start with one clear patient story."
              subtitle="Designing around one real scenario keeps the product honest."
            />
            <div className="mt-3.5 rounded-[22px] border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/80">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#00A6A0]/10 text-[#00A6A0]">
                  <FiUser />
                </div>
                <div>
                  <div className="font-heading text-sm font-semibold text-slate-900">
                    Rajesh, 52, post cardiac surgery
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-700">
                    He missed a few doses, ignored a low grade fever and waited. Ten days
                    after discharge, he was back in the ward with an infection.
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-emerald-700">
                    Genity turns those ten days into simple steps, reminders and early
                    warnings that are hard to miss.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </Section>

        {/* SOLUTION */}
        <Section id="solution" tone="alt">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <SectionHeader
              title="Discharge file in, 14 day plan out."
              subtitle="No new portal for patients. No extra screens for doctors."
            />
            <div className="mt-4 grid gap-3.5 md:grid-cols-3">
              <StepCard
                title="AI reads the discharge"
                icon={<FiActivity />}
                text="Discharge summary, medication chart and vitals are converted into structured data."
              />
              <StepCard
                title="Plan and risk score"
                icon={<FiHeart />}
                text="A day by day plan and Preventive Risk Score are created for the next 14 days."
              />
              <StepCard
                title="WhatsApp nudges"
                icon={<FiShield />}
                text="Patients and families receive short, clear messages on WhatsApp. Nurses see only alerts."
              />
            </div>
          </motion.div>
        </Section>

        {/* BEFORE / AFTER */}
        <Section id="switch">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <SectionHeader
              title="What actually changes when you switch."
              subtitle="Same team, same beds, but a very different recovery experience."
            />
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <CompareCard heading="Before">
                <CompareBullet>
                  Paper discharge and verbal advice that is easy to forget.
                </CompareBullet>
                <CompareBullet>
                  Families confused about what to do on day 3 or day 7.
                </CompareBullet>
                <CompareBullet>
                  No early signals for nurses until things are clearly bad.
                </CompareBullet>
                <CompareBullet>
                  Beds taken up by patients who could have stayed home.
                </CompareBullet>
              </CompareCard>
              <CompareCard heading="After Genity" highlight>
                <CompareBullet>
                  Clear daily steps in the channel people already use.
                </CompareBullet>
                <CompareBullet>
                  Simple nudges for patients and caregivers together.
                </CompareBullet>
                <CompareBullet>
                  Nurses see a ranked list of who is drifting off track.
                </CompareBullet>
                <CompareBullet>
                  Readmissions drop and time is spent where it matters most.
                </CompareBullet>
              </CompareCard>
            </div>

            <div className="mt-3.5 flex flex-wrap gap-3 text-xs text-slate-800">
              <Metric label="Estimated readmission shift" value="Down by around 30%" />
              <Metric label="Medication adherence" value="Up by around 40%" />
              <Metric
                label="Routine follow up workload"
                value="Down by around 50%"
              />
            </div>
          </motion.div>
        </Section>

        {/* INDIA */}
        <Section id="india" tone="alt">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-center">
              <div>
                <SectionHeader
                  title="Built for Indian families, not just devices."
                  subtitle="If it only works for tech savvy people in cities, it does not solve the problem."
                />
                <div className="mt-4 grid gap-3.5 md:grid-cols-3">
                  <ReasonCard title="Runs on WhatsApp">
                    No app store, no login. Most families already rely on WhatsApp for
                    health communication.
                  </ReasonCard>
                  <ReasonCard title="Written for caregivers">
                    Messages talk to the person at home who is actually watching the
                    patient.
                  </ReasonCard>
                  <ReasonCard title="Comfortable at Narayana scale">
                    High volume units can onboard pilots without changing core hospital
                    systems.
                  </ReasonCard>
                </div>
                <p className="mt-2 text-[13px] font-semibold text-emerald-700">
                  Designed for India. Zero extra friction for patients.
                </p>
              </div>

              <div className="relative mt-3 md:mt-0">
                <div className="absolute -top-4 -left-4 h-16 w-16 rounded-full bg-[#004C97]/10 blur-2xl" />
                <div className="absolute -bottom-4 -right-4 h-16 w-16 rounded-full bg-[#00A6A0]/14 blur-2xl" />
                <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-md shadow-slate-300/50">
                  <Image
                    src="/images/india-family-care.png"
                    alt="Indian family supporting recovery at home"
                    width={420}
                    height={280}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </Section>

        {/* WORKFLOW */}
        <Section id="workflow">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <SectionHeader
              title="Lightweight for teams that are already stretched."
              subtitle="Doctors keep control. Nurses get clarity. No one gets another inbox."
            />
            <div className="mt-4 grid gap-3.5 md:grid-cols-4 text-xs">
              <WorkflowStep title="Doctor approves">
                Protocols and templates are agreed once for each pathway.
              </WorkflowStep>
              <WorkflowStep title="Plan generated at discharge">
                Eligible patients get a plan as part of routine discharge, not as a separate
                step.
              </WorkflowStep>
              <WorkflowStep title="Nurse views one simple list">
                Patients are sorted by risk and attention needed today.
              </WorkflowStep>
              <WorkflowStep title="High risk alerts escalate">
                Only patients that move into higher risk bands trigger alerts for doctors.
              </WorkflowStep>
            </div>
          </motion.div>
        </Section>

        {/* TRUST */}
        <Section id="trust" tone="alt">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <SectionHeader
              title="Recovery is not a side project."
              subtitle="Data, consent and clinical safety sit at the center of the product."
            />
            <div className="mt-4 grid gap-3.5 md:grid-cols-4 text-xs">
              <TrustCard title="Data encrypted">
                Patient data is encrypted in transit and at rest, on infrastructure that
                follows health grade security practices.
              </TrustCard>
              <TrustCard title="Aligned with NABH and HIPAA">
                Controls and flows are designed to sit well with NABH and HIPAA
                expectations from day one.
              </TrustCard>
              <TrustCard title="Consent by default">
                Plans and nudges start only after clear, recorded consent from the patient.
              </TrustCard>
              <TrustCard title="Shaped with NH teams">
                Product decisions are made with direct input from Narayana clinicians.
              </TrustCard>
            </div>
          </motion.div>
        </Section>

        {/* TESTIMONIALS */}
        <Section id="testimonials">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <SectionHeader
              title="What it feels like on the ground."
              subtitle="Short, honest feedback from the people who would actually use this."
            />
            <div className="mt-4 grid gap-3.5 md:grid-cols-3 text-xs">
              <QuoteCard role="Clinician">
                With this in place, I know which three patients out of thirty need a call
                today. It helps me focus on the right cases.
              </QuoteCard>
              <QuoteCard role="Patient">
                I did not have to guess what to do every morning. I just followed the
                steps that came on my phone.
              </QuoteCard>
              <QuoteCard role="Caregiver">
                Instead of searching online at night, we could check the message for the
                day and know what was normal and what was not.
              </QuoteCard>
            </div>
          </motion.div>
        </Section>

        {/* CTA */}
        <Section id="cta" tone="highlight">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="relative overflow-hidden rounded-[22px] border border-[#004C97]/30 bg-gradient-to-r from-[#E3EEFF] via-[#E6F7F5] to-[#EEF4FF] p-5 shadow-lg shadow-slate-300/60">
              <DotPatternSvg className="pointer-events-none absolute -right-6 -top-4 hidden h-32 w-32 text-[#004C97]/18 md:block" />
              <div className="grid gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] md:items-start">
                <div>
                  <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#004C97]">
                    Narayana pilot cohort
                  </div>
                  <h2 className="font-heading mt-1.5 text-[1.25rem] font-extrabold text-slate-900">
                    Start recovery in a different way.
                  </h2>
                  <p className="mt-1 text-[13px] text-slate-700 max-w-md">
                    The pilot focuses on cardiac and other high risk surgeries at Narayana
                    Health in India. A small, well watched group to prove outcomes quickly.
                  </p>
                  <p className="mt-2 text-[11px] text-slate-600">
                    Share your details and the team will coordinate with your Narayana unit
                    if your case fits the current pilot.
                  </p>
                </div>

                <form
                  onSubmit={(e) => e.preventDefault()}
                  className="rounded-[18px] border border-slate-200 bg-white p-4 shadow-md shadow-slate-300/60 text-xs text-slate-800"
                >
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="md:col-span-2">
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                        Full name
                      </label>
                      <input
                        type="text"
                        placeholder="Rajesh Kumar"
                        className="w-full rounded-[999px] border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#004C97] focus:bg-white focus:ring-1 focus:ring-[#004C97]/40"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                        Mobile or WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-[999px] border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#004C97] focus:bg-white focus:ring-1 focus:ring-[#004C97]/40"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                        You are
                      </label>
                      <select
                        className="w-full rounded-[999px] border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#004C97] focus:bg-white focus:ring-1 focus:ring-[#004C97]/40"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select role
                        </option>
                        <option>Patient</option>
                        <option>Caregiver or family</option>
                        <option>Narayana clinician</option>
                        <option>Narayana admin or coordinator</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                        Narayana hospital and city
                      </label>
                      <input
                        type="text"
                        placeholder="Example: NH, Bengaluru"
                        className="w-full rounded-[999px] border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#004C97] focus:bg-white focus:ring-1 focus:ring-[#004C97]/40"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                        Recent procedure (optional)
                      </label>
                      <input
                        type="text"
                        placeholder="Example: CABG, angioplasty"
                        className="w-full rounded-[999px] border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 outline-none focus:border-[#004C97] focus:bg-white focus:ring-1 focus:ring-[#004C97]/40"
                      />
                    </div>
                  </div>
                  <div className="mt-3.5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00A6A0] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#00A6A0]/40 transition-transform hover:-translate-y-[1px] hover:bg-[#00beb8]"
                    >
                      Join the Narayana Pilot
                      <FiArrowRight className="text-[13px]" />
                    </button>
                    <p className="text-[11px] text-slate-600">
                      No extra cost for pilot patients. The goal is to prove impact, not
                      charge fees.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </Section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-4 text-[11px] text-slate-500 md:flex-row md:items-center md:justify-between md:px-6">
          <div className="flex items-center gap-2 font-semibold text-slate-700">
            <span className="rounded-full bg-[#004C97] px-3 py-1 text-white">
              Genity
            </span>
            <span>x Narayana Health India</span>
          </div>
          <div className="flex gap-4">
            <button className="underline-offset-2 hover:text-slate-900 hover:underline">
              Privacy
            </button>
            <button className="underline-offset-2 hover:text-slate-900 hover:underline">
              Data and consent
            </button>
          </div>
          <div className="font-semibold text-slate-700">
            Own recovery at home.
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ============== SECTION + SMALL COMPONENTS ============== */

function Section({ id, children, tone }) {
  let inner = children;
  if (tone === "alt") {
    inner = (
      <div className="rounded-[20px] border border-slate-200/80 bg-white/85 px-3.5 py-5 shadow-sm shadow-slate-200/70 md:px-5">
        {children}
      </div>
    );
  }
  if (tone === "highlight") {
    return (
      <section id={id} className="mt-6 md:mt-7">
        {children}
      </section>
    );
  }
  return (
    <section id={id} className="mt-6 md:mt-7">
      {inner}
    </section>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div>
      <h2 className="font-heading text-[1.3rem] font-extrabold text-slate-900 sm:text-[1.45rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1.5 max-w-xl text-[13px] text-slate-700">{subtitle}</p>
      )}
    </div>
  );
}

function PrimaryCTA({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full bg-[#00A6A0] px-5 py-2.5 text-[13px] font-bold text-white shadow-md shadow-[#00A6A0]/40 transition-transform hover:-translate-y-[1px] hover:bg-[#00beb8]"
    >
      {children}
      <FiArrowRight />
    </button>
  );
}

function SecondaryCTA({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-[13px] font-semibold text-slate-800 shadow-sm transition-transform hover:-translate-y-[1px] hover:bg-slate-50"
    >
      {children}
    </button>
  );
}

function Pill({ children }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm">
      {children}
    </span>
  );
}

function Bullet({ children }) {
  return (
    <div className="flex gap-2 text-[13px]">
      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-[#00A6A0]" />
      <span>{children}</span>
    </div>
  );
}

function StepCard({ title, icon, text }) {
  return (
    <div className="rounded-[20px] border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#004C97]/10 text-[#004C97]">
          {icon}
        </div>
        <div className="font-heading text-[13px] font-semibold text-slate-900">
          {title}
        </div>
      </div>
      <p className="mt-2.5 text-[11px] text-slate-700">{text}</p>
    </div>
  );
}

function CompareCard({ heading, highlight, children }) {
  return (
    <div
      className={`rounded-[20px] border p-4 shadow-sm ${
        highlight
          ? "border-[#00A6A0]/60 bg-[#E6F7F5]"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="font-heading text-[13px] font-semibold text-slate-900">
        {heading}
      </div>
      <div className="mt-2.5 space-y-2 text-[11px] text-slate-800">
        {children}
      </div>
    </div>
  );
}

function CompareBullet({ children }) {
  return (
    <div className="flex gap-2">
      <FiCheck className="mt-[2px] text-[#00A6A0]" />
      <span>{children}</span>
    </div>
  );
}

function HeroStat({ label, value }) {
  return (
    <div className="rounded-[14px] border border-slate-200 bg-white/90 px-3 py-2 shadow-sm shadow-slate-200">
      <div className="text-[10px] text-slate-500">{label}</div>
      <div className="mt-0.5 font-heading text-[13px] font-extrabold text-emerald-700">
        {value}
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="inline-flex flex-col rounded-[14px] border border-slate-200 bg-white px-3 py-2 shadow-sm shadow-slate-200">
      <span className="text-[10px] text-slate-500">{label}</span>
      <span className="mt-0.5 font-heading text-[13px] font-extrabold text-emerald-700">
        {value}
      </span>
    </div>
  );
}

function ReasonCard({ title, children }) {
  return (
    <div className="rounded-[20px] border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200">
      <div className="font-heading text-[13px] font-semibold text-slate-900">
        {title}
      </div>
      <p className="mt-2 text-[11px] text-slate-700">{children}</p>
    </div>
  );
}

function WorkflowStep({ title, children }) {
  return (
    <div className="rounded-[20px] border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200">
      <div className="font-heading text-[11px] font-semibold text-slate-900">
        {title}
      </div>
      <p className="mt-2 text-[11px] text-slate-700">{children}</p>
    </div>
  );
}

function TrustCard({ title, children }) {
  return (
    <div className="rounded-[20px] border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200">
      <div className="flex items-center gap-2">
        <FiShield className="text-[#004C97]" />
        <div className="font-heading text-[11px] font-semibold text-slate-900">
          {title}
        </div>
      </div>
      <p className="mt-2 text-[11px] text-slate-700">{children}</p>
    </div>
  );
}

function QuoteCard({ role, children }) {
  return (
    <div className="rounded-[20px] border border-slate-200 bg-white p-3.5 shadow-sm shadow-slate-200">
      <div className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#004C97]">
        {role}
      </div>
      <p className="mt-2.5 text-[11px] text-slate-800">“{children}”</p>
    </div>
  );
}

/* ============== SVG COMPONENTS ============== */

function HeartWaveSvg({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 30"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2 20 C15 8 25 8 38 20 L40 22 L42 20 C55 8 65 8 78 20 L80 22 L82 20 C95 8 105 8 118 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M58 10 L61 17 L64 13 L67 20 L70 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CornerGridSvg({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="0.5"
        y="0.5"
        width="39"
        height="39"
        rx="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
      <circle cx="18" cy="8" r="2" fill="currentColor" />
      <circle cx="28" cy="8" r="2" fill="currentColor" />
    </svg>
  );
}

function DotPatternSvg({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="dot-pattern"
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1.5" cy="1.5" r="1.5" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="120" height="120" fill="url(#dot-pattern)" />
    </svg>
  );
}
