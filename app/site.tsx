"use client";
import Link from "next/link";
import { useState } from "react";
import { CHECKED, WA, WA_LABEL, copy, type Lang } from "./content";
import { Clips } from "./clips";
import { Evening } from "./evening";
import { InvestMore } from "./invest-more";
import { Photo } from "./photo";
import { Reasons, Week } from "./reasons";
import { NAME, pages, path, type PageId } from "./routes";

/** Repeating Kasena-style wall motif: triangles, net and diamond, drawn as one tile. */
function Band({ id }: { id: string }) {
  return (
    <svg className="band" aria-hidden="true">
      <defs>
        <pattern id={id} width="168" height="56" patternUnits="userSpaceOnUse">
          <rect width="168" height="56" fill="#191513" />
          <path d="M0 56 28 0l28 56z" fill="#f7f4ef" /><path d="M14 56 28 28l14 28z" fill="#93321c" />
          <path d="M56 0h56v56H56z" fill="#93321c" />
          <path d="M84 4l24 24-24 24-24-24z" fill="#191513" /><path d="M84 16l12 12-12 12-12-12z" fill="#f7f4ef" />
          <path d="M112 0l28 56 28-56z" fill="#f7f4ef" /><path d="M126 0l14 28 14-28z" fill="#191513" />
        </pattern>
      </defs>
      <rect width="100%" height="56" fill={`url(#${id})`} />
    </svg>
  );
}

const isUS = (s: string) => /\b(usa?|u\.s\.a?\.?|united states|american?|états[- ]unis|etats[- ]unis|américaine?)\b/i.test(s);

const NAV = ["ouaga", "trips", "fespaco", "invest", "visa"] as const;
const PRESELECT: Partial<Record<PageId, number[]>> = { fespaco: [0], invest: [5] };

export default function Site({ lang, page }: { lang: Lang; page: PageId }) {
  const [f, setF] = useState({ name: "", passport: "", from: "", when: "", people: "", sector: "", notes: "" });
  const [picked, setPicked] = useState<number[]>(PRESELECT[page] ?? []);
  const [error, setError] = useState(false);
  const c = copy[lang];
  const to = (id: PageId) => path(lang, id);
  const lead = { home: "", ouaga: c.ouaga.lead, trips: c.places.lead, fespaco: c.care.lead, invest: c.invest.lead, visa: c.ready.lead }[page];

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); setError(false); };

  function send() {
    if (!f.name.trim() || !f.passport.trim()) { setError(true); document.getElementById(f.name.trim() ? "f-passport" : "f-name")?.focus(); return; }
    const rows: [string, string][] = [[c.form.name, f.name], [c.form.passport, f.passport], [c.form.from, f.from], [c.form.when, f.when], [c.form.people, f.people], [c.form.interests, picked.map((i) => c.form.options[i]).join(", ")], [c.form.sector, picked.includes(5) ? f.sector : ""], [c.form.notes, f.notes]];
    const text = `${NAME}\n${rows.filter(([, v]) => v.trim()).map(([k, v]) => `• ${k}: ${v}`).join("\n")}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  const nav = NAV.map((id) => <Link key={id} href={to(id)} aria-current={id === page ? "page" : undefined}>{c.nav[id]}</Link>);

  const body: Record<PageId, React.ReactNode> = {
    home: <>
        <section style={{ background: "var(--laterite)", color: "#fff" }}>
          <div className="wrap" style={{ paddingBlock: "clamp(56px,8.5vw,104px)" }}>
            <h1 style={{ maxWidth: "16ch" }}>{c.hero.title}</h1>
            <p className="lead text-lg sm:text-xl mt-7">{c.hero.lead}</p>
            <div className="flex flex-wrap gap-3 mt-9">
              <a href="#plan" className="btn btn-millet">{c.hero.cta}</a>
              <Link href={to("invest")} className="btn btn-line">{c.hero.invest}</Link>
            </div>
            <Link href={to("visa")} className="inline-block mt-6 py-2 font-bold underline underline-offset-4">{c.hero.second}</Link>
          </div>
          <Band id="b1" />
        </section>

        <Reasons lang={lang} />
        <Week lang={lang} home />

        <section id="care" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
          <div className="wrap sec">
            <h2>{c.care.title}</h2>
            <p className="lead text-lg mt-4">{c.care.lead}</p>
            <div className="mt-10">
              {c.care.stages.map((s) => (
                <div key={s.when} className="grid lg:grid-cols-4 gap-x-10 gap-y-5 py-8" style={{ borderTop: "2px solid var(--black)" }}>
                  <h3 className="text-2xl" style={{ color: "var(--laterite)" }}>{s.when}</h3>
                  <dl className="lg:col-span-3 grid sm:grid-cols-2 gap-x-10 gap-y-6">
                    {s.items.map((p) => (<div key={p.name}><dt className="font-bold text-lg">{p.name}</dt><dd className="mt-1" style={{ color: "var(--muted)" }}>{p.text}</dd></div>))}
                  </dl>
                </div>
              ))}
            </div>
            <a href="#plan" className="btn btn-dark mt-6">{c.hero.cta}</a>
          </div>
        </section>

        <section style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
          <div className="wrap sec">
            <h2 className="max-w-[18ch]">{c.ouaga.title}</h2>
            <p className="lead text-lg mt-4">{c.ouaga.lead}</p>
            <div className="mt-10"><Photo id="cathedrale" lang={lang} ratio="2 / 1" sizes="(min-width: 1140px) 1080px, 100vw" /></div>
            <div className="mt-12 p-6 sm:p-9" style={{ background: "var(--laterite)", color: "#fff" }}>
              <h3 className="text-2xl">{c.ouaga.dayTitle}</h3>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 mt-6">
                {c.ouaga.day.map((d) => (<li key={d.name} className="flex gap-4"><span className="font-bold text-lg shrink-0 w-14" style={{ color: "var(--millet)" }}>{d.name}</span><span>{d.text}</span></li>))}
              </ol>
            </div>
            <Link href={to("ouaga")} className="btn btn-dark mt-8">{c.more.ouaga}</Link>
          </div>
        </section>
        <Evening lang={lang} />
        <Clips lang={lang} />
        <section id="fespaco" style={{ background: "var(--black)", color: "#fff" }}>
          <div className="wrap sec grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <p className="text-2xl font-bold" style={{ color: "var(--millet)" }}>{c.fespaco.date}</p>
              <h2 className="mt-3">{c.fespaco.title}</h2>
              <p className="lead mt-5">{c.fespaco.body}</p>
              <div className="mt-8"><Photo id="fespaco" lang={lang} ratio="16 / 9" sizes="(min-width: 1024px) 640px, 100vw" dark /></div>
            </div>
            <div className="lg:col-span-2 lg:pt-10">
              <ul className="list-disc pl-5 space-y-3">{c.fespaco.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <Link href={to("fespaco")} className="btn btn-millet mt-8">{c.more.fespaco}</Link>
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <h2>{c.invest.title}</h2>
          <p className="lead text-lg mt-4">{c.invest.lead}</p>
          <Link href={to("invest")} className="btn btn-dark mt-7">{c.more.invest}</Link>
        </section>
        <section id="ready" className="wrap pb-[clamp(56px,9vw,104px)]">
          <h2>{c.ready.title}</h2>
          <p className="lead mt-4">{c.ready.lead} <strong>{c.ready.checked} {CHECKED[lang]}.</strong></p>
          <div className="grid md:grid-cols-2 gap-x-14 gap-y-9 mt-11">
            {c.ready.items.slice(0, 4).map((i) => (
              <div key={i.q}><h3>{i.q}</h3><p className="mt-2">{i.a}</p>
                {i.link && <a className="inline-block mt-2 font-bold underline underline-offset-4" style={{ color: "var(--laterite)" }} href={i.link.href} target="_blank" rel="noopener noreferrer">{i.link.label}</a>}
              </div>
            ))}
          </div>
          <Link href={to("visa")} className="btn btn-line mt-10">{c.more.visa}</Link>
        </section>

        <section style={{ background: "#fff", borderBlock: "1px solid var(--line)" }}>
          <div className="wrap sec grid lg:grid-cols-5 gap-14">
            <div className="lg:col-span-3"><h2>{c.how.title}</h2>
              <ol className="mt-8 space-y-6">{c.how.steps.map((s, n) => (
                <li key={s.name} className="flex gap-5"><span className="text-3xl font-bold w-8 shrink-0" style={{ color: "var(--laterite)", lineHeight: 1.1 }}>{n + 1}</span><div><h3>{s.name}</h3><p className="mt-1">{s.text}</p></div></li>
              ))}</ol>
            </div>
            <div className="lg:col-span-2"><h2>{c.about.title}</h2>{c.about.body.map((b) => <p key={b} className="mt-5">{b}</p>)}</div>
          </div>
        </section>

    </>,
    ouaga: <>
        <section id="ouaga" style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
          <div className="wrap sec">
            <div><Photo id="cathedrale" lang={lang} ratio="2 / 1" sizes="(min-width: 1140px) 1080px, 100vw" /></div>
            <div className="mt-12 p-6 sm:p-9" style={{ background: "var(--laterite)", color: "#fff" }}>
              <h3 className="text-2xl">{c.ouaga.dayTitle}</h3>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-6 mt-6">
                {c.ouaga.day.map((d) => (<li key={d.name} className="flex gap-4"><span className="font-bold text-lg shrink-0 w-14" style={{ color: "var(--millet)" }}>{d.name}</span><span>{d.text}</span></li>))}
              </ol>
            </div>
            <div className="grid sm:grid-cols-2 gap-6 mt-12">
              <Photo id="memorial" lang={lang} ratio="4 / 3" sizes="(min-width: 640px) 530px, 100vw" />
              <Photo id="cineastes" lang={lang} ratio="4 / 3" sizes="(min-width: 640px) 530px, 100vw" />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 mt-14">
              {c.ouaga.groups.map((g) => (
                <div key={g.name}>
                  <h3 className="text-2xl pb-3" style={{ borderBottom: "2px solid var(--black)" }}>{g.name}</h3>
                  <dl className="mt-4 space-y-4">{g.items.map((p) => (<div key={p.name}><dt className="font-bold">{p.name}</dt><dd style={{ color: "var(--muted)" }}>{p.text}</dd></div>))}</dl>
                </div>
              ))}
            </div>
            <h3 className="text-2xl mt-16">{c.ouaga.calTitle}</h3>
            <p className="lead mt-2">{c.ouaga.calNote}</p>
            <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 mt-5">
              {c.ouaga.cal.map((p) => (<div key={p.name} className="py-5" style={{ borderTop: "2px solid var(--black)" }}><dt className="font-bold text-lg">{p.name}</dt><dd className="mt-1" style={{ color: "var(--muted)" }}>{p.text}</dd></div>))}
            </dl>
            <a href="#plan" className="btn btn-dark mt-6">{c.ouaga.cta}</a>
          </div>
        </section>
        <Evening lang={lang} />

    </>,
    trips: <>
        <Week lang={lang} />
        <section id="places" className="wrap sec">
          <h2 className="text-2xl">{c.places.near}</h2>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 mt-4">
            {c.places.nearList.map((p) => (
              <div key={p.name} className="py-5" style={{ borderTop: "2px solid var(--black)" }}>
                <dt className="font-bold text-lg">{p.name}</dt><dd className="mt-1" style={{ color: "var(--muted)" }}>{p.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 max-w-[720px]"><Photo id="laongo" lang={lang} ratio="3 / 2" sizes="(min-width: 760px) 720px, 100vw" /></div>
          <h3 className="mt-12 text-2xl">{c.places.doTitle}</h3>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 mt-4">
            {c.places.doList.map((p) => (
              <div key={p.name} className="py-5" style={{ borderTop: "2px solid var(--black)" }}>
                <dt className="font-bold text-lg">{p.name}</dt><dd className="mt-1" style={{ color: "var(--muted)" }}>{p.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 p-6 sm:p-9" style={{ background: "#fff", border: "1px solid var(--line)" }}>
            <h3 className="text-2xl">{c.places.out}</h3>
            <p className="mt-3 font-bold" style={{ color: "var(--laterite)" }}>{c.places.outNote}</p>
            <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-7 mt-7">
              {c.places.outList.map((p) => (<div key={p.name}><dt className="font-bold text-lg">{p.name}</dt><dd className="mt-1" style={{ color: "var(--muted)" }}>{p.text}</dd></div>))}
            </dl>
          </div>
          <h3 className="mt-16 text-2xl">{c.places.tripsTitle}</h3>
          <p className="lead mt-3">{c.places.tripsLead}</p>
          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            {c.places.trips.map((t) => (
              <div key={t.name} className="p-6" style={{ background: "#fff", border: "1px solid var(--line)" }}>
                <h4 className="font-bold text-lg">{t.name}</h4>
                <ul className="mt-3 space-y-2">{t.days.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            ))}
          </div>
          <a href="#plan" className="btn btn-dark mt-8">{c.places.tripsCta}</a>
        </section>

    </>,
    fespaco: <>
        <section id="fespaco" style={{ background: "var(--black)", color: "#fff" }}>
          <div className="wrap sec grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <p className="text-2xl font-bold" style={{ color: "var(--millet)" }}>{c.fespaco.date}</p>
              <h2 className="mt-3">{c.fespaco.title}</h2>
              <p className="lead mt-5">{c.fespaco.body}</p>
              <div className="mt-8"><Photo id="fespaco" lang={lang} ratio="16 / 9" sizes="(min-width: 1024px) 640px, 100vw" dark /></div>
            </div>
            <div className="lg:col-span-2 lg:pt-10">
              <ul className="list-disc pl-5 space-y-3">{c.fespaco.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <a href="#plan" className="btn btn-millet mt-8">{c.fespaco.cta}</a>
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <h2>{c.care.title}</h2>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 mt-8">
            {[...c.care.stages[0].items, ...c.care.stages[1].items, ...c.care.stages[2].items].slice(0, 9).map((p) => (<div key={p.name} className="py-5" style={{ borderTop: "2px solid var(--black)" }}><dt className="font-bold text-lg">{p.name}</dt><dd className="mt-1" style={{ color: "var(--muted)" }}>{p.text}</dd></div>))}
          </dl>
          <div className="flex flex-wrap gap-3 mt-6"><Link href={to("ouaga")} className="btn btn-dark">{c.more.ouaga}</Link><Link href={to("visa")} className="btn btn-line">{c.more.visa}</Link></div>
        </section>
    </>,
    invest: <>
        <section id="invest" className="wrap sec">
          <div className="grid lg:grid-cols-5 gap-x-14 gap-y-10">
            <dl className="lg:col-span-3 grid sm:grid-cols-2 gap-x-10">
              {c.invest.items.map((p) => (<div key={p.name} className="py-5" style={{ borderTop: "2px solid var(--black)" }}><dt className="font-bold text-lg">{p.name}</dt><dd className="mt-1" style={{ color: "var(--muted)" }}>{p.text}</dd></div>))}
            </dl>
            <div className="lg:col-span-2 p-6 sm:p-8" style={{ background: "#fff", border: "1px solid var(--line)" }}>
              <h2 className="text-2xl">{c.invest.factsTitle}</h2>
              <ul className="list-disc pl-5 mt-3 space-y-3">{c.invest.facts.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <p className="lead mt-8">{c.invest.limit}</p>
          <a href="#plan" className="btn btn-dark mt-6">{c.invest.cta}</a>
        </section>
        <InvestMore lang={lang} />

    </>,
    visa: <>
        <section id="ready" className="wrap sec">
          <p className="lead"><strong>{c.ready.checked} {CHECKED[lang]}.</strong></p>
          <div className="grid md:grid-cols-2 gap-x-14 gap-y-9 mt-11">
            {c.ready.items.map((i) => (
              <div key={i.q}><h2 className="text-2xl">{i.q}</h2><p className="mt-2">{i.a}</p>
                {i.link && <a className="inline-block mt-2 font-bold underline underline-offset-4" style={{ color: "var(--laterite)" }} href={i.link.href} target="_blank" rel="noopener noreferrer">{i.link.label}</a>}
              </div>
            ))}
          </div>
        </section>

    </>,
  };

  return (
    <>
      <header className="top">
        <div className="wrap flex items-center gap-5 py-3">
          <Link href={to("home")} className="font-bold text-xl whitespace-nowrap" style={{ fontFamily: "Bricolage Grotesque" }}>{NAME}</Link>
          <nav className="hidden xl:flex gap-6 ml-auto whitespace-nowrap" aria-label={c.nav.label}>{nav}</nav>
          <div className="ml-auto xl:ml-2 flex" role="group" aria-label="Language / Langue">
            {(["en", "fr"] as Lang[]).map((l) => (
              <a key={l} href={path(l, page)} hrefLang={l} aria-current={lang === l ? "true" : undefined} className="min-w-11 min-h-11 flex items-center justify-center" style={{ fontWeight: 700, color: lang === l ? "var(--millet)" : "#fff" }}>{l.toUpperCase()}</a>
            ))}
          </div>
          <a href="#plan" className="btn btn-millet top-cta whitespace-nowrap">{c.nav.plan}</a>
        </div>
        <nav className="subnav xl:hidden" aria-label={c.nav.label}>{nav}</nav>
      </header>

      <main id="top">
        {page !== "home" && (
          <section style={{ background: "var(--laterite)", color: "#fff" }}>
            <div className="wrap py-14 sm:py-20">
              <h1 className="page-h1">{pages[lang][page].h1}</h1>
              <p className="lead text-lg sm:text-xl mt-5">{lead}</p>
            </div>
            <Band id="b1" />
          </section>
        )}
        {body[page]}
        <section id="plan" className="wrap sec">
          <h2>{c.form.title}</h2>
          <p className="lead mt-4">{c.form.lead}</p>
          <form className="mt-9 grid sm:grid-cols-2 gap-6 max-w-3xl" onSubmit={(e) => { e.preventDefault(); send(); }} noValidate>
            <label className="field"><span>{c.form.name} *</span><input id="f-name" autoComplete="name" value={f.name} onChange={set("name")} aria-invalid={error && !f.name.trim()} /></label>
            <label className="field"><span>{c.form.passport} *</span><input id="f-passport" placeholder={c.form.passportHint} value={f.passport} onChange={set("passport")} aria-invalid={error && !f.passport.trim()} /></label>
            {isUS(f.passport) && <p role="status" className="sm:col-span-2 p-4 font-bold" style={{ background: "#fbe7bd" }}>{c.form.usWarn}</p>}
            <label className="field"><span>{c.form.from}</span><input autoComplete="country-name" value={f.from} onChange={set("from")} /></label>
            <label className="field"><span>{c.form.when}</span><input value={f.when} onChange={set("when")} /></label>
            <label className="field"><span>{c.form.people}</span><input inputMode="numeric" value={f.people} onChange={set("people")} /></label>
            <fieldset className="sm:col-span-2"><legend className="font-bold mb-3">{c.form.interests}</legend>
              <div className="flex flex-wrap gap-2">{c.form.options.map((o, i) => (
                <label key={o} className="chip"><input type="checkbox" checked={picked.includes(i)} onChange={() => setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i])} /><span>{o}</span></label>
              ))}</div>
            </fieldset>
            {picked.includes(5) && <label className="field sm:col-span-2"><span>{c.form.sector}</span><input id="f-sector" placeholder={c.form.sectorHint} value={f.sector} onChange={set("sector")} /></label>}
            <label className="field sm:col-span-2"><span>{c.form.notes}</span><textarea rows={4} value={f.notes} onChange={set("notes")} /></label>
            {error && <p role="alert" className="sm:col-span-2 font-bold" style={{ color: "var(--laterite)" }}>{c.form.required}</p>}
            <div className="sm:col-span-2 flex flex-wrap gap-3">
              <button type="submit" className="btn btn-dark">{c.form.whatsapp}</button>
            </div>
          </form>
        </section>
      </main>

      <footer style={{ background: "var(--black)", color: "#fff" }}>
        <Band id="b2" />
        <div className="wrap py-10 flex flex-wrap gap-x-10 gap-y-3 justify-between">
          <div><strong>{NAME}</strong><br />{c.footer}</div>
          <div><a href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer">WhatsApp {WA_LABEL}</a></div>
        </div>
      </footer>
    </>
  );
}
