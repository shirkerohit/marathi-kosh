import React, { useMemo } from "react";
import CitationLinks, { CitationLink, type CitationSource } from "../components/CitationLinks";
import { history, languageFacts } from "../data/content";
import { useHelper } from "../hooks/useHelper";
import Legacy from "./Legacy";

const references: CitationSource[] = [
  { url: "https://www.britannica.com/topic/Marathi-language", label: "Encyclopaedia Britannica: Marathi language" },
  { url: "https://en.wikipedia.org/wiki/Marathi_language", label: "Wikipedia: Marathi language" },
  { url: "https://censusindia.gov.in/nada/index.php/catalog/42458", label: "Census of India: Language, Census of India 2011" },
  { url: "https://www.legislative.gov.in/documents/constitution-of-india", label: "Legislative Department: Constitution of India" },
  { url: "https://sahitya-akademi.gov.in/", label: "Sahitya Akademi: Marathi literature" },
  { url: "https://en.wikipedia.org/wiki/Modi_script", label: "Wikipedia: Modi script" },
  { url: "https://en.wikipedia.org/wiki/Cinema_of_Maharashtra", label: "Wikipedia: Cinema of Maharashtra" },
  { url: "https://dgipr.maharashtra.gov.in/index.php/node/12", label: "Government of Maharashtra: I Speak Marathi, I Hear Marathi" },
  { url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2182753", label: "Press Information Bureau: Classical Languages of India" },
  { url: "https://www.pib.gov.in/FeaturesDeatils.aspx?NoteId=153318&ModuleId=2&reg=3", label: "Press Information Bureau: Classical Language Status Granted to the Marathi" },
  { url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/oct/doc2024104408501.pdf", label: "Ministry of Culture: Status of Classical Language - An Explainer" },
  { url: "https://culture.gov.in/files/gazettes_notifications_documents/Notification_respect_Conferring_status_Classical_Language.pdf", label: "Ministry of Culture: Classical Language notification" },
  { url: "https://www.pmindia.gov.in/en/news_updates/cabinet-approves-conferring-status-of-classical-language-to-marathi-pali-prakrit-assamese-and-bengali-languages/", label: "Prime Minister of India: Cabinet approves Classical Language status" },
];

const History: React.FC = () => {
  const { language, t, getCopyHelper, getHistoryHelper, getFactHelper } = useHelper();

  const citationSources = useMemo<CitationSource[]>(() => {
    const byUrl = new Map(references.map((reference) => [reference.url, reference.label]));
    languageFacts.forEach((fact) => byUrl.set(fact.url, getFactHelper(fact.id).source));
    history.forEach((item) => byUrl.set(item.url, getHistoryHelper(item.id).source));
    return Array.from(byUrl, ([url, label]) => ({ url, label }));
  }, [getFactHelper, getHistoryHelper]);

  const citationNumbers = new Map(citationSources.map((source, index) => [source.url, index + 1]));
  const citationFor = (url: string, label: string) => ({
    source: { url, label },
    number: citationNumbers.get(url) ?? 1,
  });

  return (
    <div className="page history-page">
      <header className="page-header history-header">
        <div>
          <p className="eyebrow">Ancient roots, living voice</p>
          <h1>The glory of Marathi <span className="dev">मराठीचा गौरव</span></h1>
          <p className="page-lead" lang={language}>
            {getCopyHelper("history.lead")}
          </p>
        </div>
        <div className="page-badge"><strong>2000+</strong><span>years of literature</span></div>
      </header>

      <section className="facts-section" aria-labelledby="facts-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Quick glance</p>
            <h2 id="facts-heading">Marathi at a glance</h2>
          </div>
        </div>
        <div className="facts-grid">
          {languageFacts.map((fact) => {
            const helper = getFactHelper(fact.id);
            return (
              <article className="fact-card" key={fact.id}>
                <strong className="fact-value">{fact.value}</strong>
                <span className="fact-label" lang={language}>{helper.label}</span>
                <p className="fact-detail" lang={language}>{helper.detail}</p>
                <CitationLink {...citationFor(fact.url, helper.source)} label={t("source")} lang={language} />
              </article>
            );
          })}
        </div>
      </section>

      <section className="glory-banner">
        <div>
          <p className="eyebrow">Why it matters</p>
          <h2>Ancient roots. Everyday warmth.</h2>
          <p>
            Government sources trace Marathi's roots back more than 2,500 years through Maharashtri
            Prakrit. The Bhakti poets carried it into everyday speech, and in 2024 it was recognised
            as a Classical Language. Today it remains the language of a modern state, a stage
            tradition and a beloved cinema.
          </p>
        </div>
        <div className="glory-quote">
          <span className="dev">ज्ञानेश्वर</span>
          <p>"Write so that a farmer can understand, and a scholar can still admire."</p>
          <small>An idea that has kept Marathi close to its people.</small>
        </div>
      </section>

      <a className="people-link" href="#language-shapers">
        <span className="eyebrow">The people behind the language</span>
        <strong>Meet the language-shapers <span aria-hidden="true">→</span></strong>
        <span>Saints, reformers, scholars, writers and artists who carried Marathi forward, ordered by era.</span>
      </a>

      <section className="section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Timeline</p>
            <h2>Milestones worth knowing</h2>
          </div>
        </div>
        <div className="timeline">
          {history.map((item, position) => {
            const helper = getHistoryHelper(item.id);
            return (
              <article className="timeline-item" key={item.id}>
                <div className="timeline-marker" aria-hidden="true">{position + 1}</div>
                <div className="timeline-body">
                  <span className="timeline-year">{item.year}</span>
                  <h3 lang={language}>{helper.title}</h3>
                  <p lang={language}>{helper.body}</p>
                  <CitationLink {...citationFor(item.url, helper.source)} label={t("source")} lang={language} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="source-citations" data-testid="history-source-citations">
        <CitationLinks
          sources={citationSources}
          label={t("source")}
          visibleLabel={t("sources")}
          lang={language}
        />
      </div>

      <Legacy />
    </div>
  );
};

export default History;
