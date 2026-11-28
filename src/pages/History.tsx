import React from "react";
import { history } from "../data/content";

const references = [
  { title: "Marathi language", source: "Encyclopaedia Britannica", url: "https://www.britannica.com/topic/Marathi-language", text: "Origins, script and literary tradition." },
  { title: "Marathi language", source: "Wikipedia", url: "https://en.wikipedia.org/wiki/Marathi_language", text: "History, speakers, grammar and dialects." },
  { title: "Marathi literature", source: "Sahitya Akademi", url: "https://sahitya-akademi.gov.in/", text: "India's national academy of letters." },
  { title: "Modi script", source: "Wikipedia", url: "https://en.wikipedia.org/wiki/Modi_script", text: "The script used for Marathi before Devanagari." },
  { title: "Government of Maharashtra", source: "Official portal", url: "https://maharashtra.gov.in/", text: "Language policy and state information." },
  { title: "Cinema of Maharashtra", source: "Wikipedia", url: "https://en.wikipedia.org/wiki/Cinema_of_Maharashtra", text: "The story of Marathi film and theatre." },
];

const History: React.FC = () => (
  <div className="page">
    <header className="page-header history-header">
      <div>
        <p className="eyebrow">A thousand years of voice</p>
        <h1>The glory of Marathi <span className="dev">मराठीचा गौरव</span></h1>
        <p className="page-lead">
          A language that carried philosophy to the marketplace, poetry to the village square,
          and today travels by local train and smartphone alike.
        </p>
      </div>
      <div className="page-badge"><strong>1000+</strong><span>years of literature</span></div>
    </header>

    <section className="glory-banner">
      <div>
        <p className="eyebrow">Why it matters</p>
        <h2>Ancient roots. Everyday warmth.</h2>
        <p>
          Marathi grew from Maharashtri Prakrit and was shaped by the Bhakti poets, who chose
          the language of ordinary people for songs of devotion and dissent. It later became
          the language of a modern state, a stage tradition and a beloved cinema.
        </p>
      </div>
      <div className="glory-quote">
        <span className="dev">ज्ञानेश्वर</span>
        <p>"Write so that a farmer can understand, and a scholar can still admire."</p>
        <small>An idea that has kept Marathi close to its people.</small>
      </div>
    </section>

    <section className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Timeline</p>
          <h2>Milestones worth knowing</h2>
        </div>
        <p className="section-note">Each entry links to a source so you can read further.</p>
      </div>
      <div className="timeline">
        {history.map((item, position) => (
          <article className="timeline-item" key={item.id}>
            <div className="timeline-marker" aria-hidden="true">{position + 1}</div>
            <div className="timeline-body">
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.source} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Go deeper</p>
          <h2>Trusted places to continue</h2>
        </div>
      </div>
      <div className="reference-grid">
        {references.map((reference) => (
          <a className="reference-card" href={reference.url} target="_blank" rel="noopener noreferrer" key={reference.url}>
            <span className="reference-source">{reference.source}</span>
            <strong>{reference.title}</strong>
            <span className="reference-text">{reference.text}</span>
            <span className="reference-link">Read more <span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
    </section>

    <p className="history-disclaimer">
      Historical dates are approximate where traditions differ. Follow the linked sources
      for detailed, scholarly accounts.
    </p>
  </div>
);

export default History;
