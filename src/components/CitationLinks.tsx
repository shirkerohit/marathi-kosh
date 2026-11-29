import React from "react";

export type CitationSource = {
  url: string;
  label: string;
};

type CitationLinkProps = {
  source: CitationSource;
  number: number;
  label: string;
  lang?: string;
  className?: string;
};

export const CitationLink: React.FC<CitationLinkProps> = ({ source, number, label, lang, className = "" }) => (
  <a
    className={`citation-link${className ? ` ${className}` : ""}`}
    href={source.url}
    target="_blank"
    rel="noopener noreferrer"
    title={source.label}
    lang={lang}
    aria-label={`${label} ${number}: ${source.label}`}
  >
    <span aria-hidden="true">[{number}]</span>
  </a>
);

type CitationLinksProps = {
  sources: CitationSource[];
  label: string;
  visibleLabel?: string;
  lang?: string;
  className?: string;
};

const CitationLinks: React.FC<CitationLinksProps> = ({
  sources,
  label,
  visibleLabel,
  lang,
  className = "",
}) => (
  <span
    className={`citation-links${className ? ` ${className}` : ""}`}
    role="group"
    aria-label={visibleLabel ?? label}
    lang={lang}
  >
    {visibleLabel && (
      <span className="citation-links__label" aria-hidden="true">
        {visibleLabel}
      </span>
    )}
    {sources.map((source, index) => (
      <CitationLink
        key={`${source.url}-${index}`}
        source={source}
        number={index + 1}
        label={label}
        lang={lang}
      />
    ))}
  </span>
);

export default CitationLinks;
