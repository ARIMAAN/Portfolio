import { Cloud, CodeXml, Crosshair, ExternalLink, Layers3, LayoutGrid, Scale, Shield, type LucideIcon } from "lucide-react";
import { certificationCategories, type Certification, type CertificationCategory } from "../data/profile";
import { IssuerLogo } from "./IssuerLogo";

const categories = {
  "red-teaming": { label: "Red Teaming", Icon: Crosshair },
  "penetration-testing": { label: "Penetration Testing", Icon: Shield },
  "application-security": { label: "Application & API Security", Icon: CodeXml },
  governance: { label: "Governance & Compliance", Icon: Scale },
  cloud: { label: "Cloud", Icon: Cloud },
  other: { label: "Others", Icon: Layers3 },
} satisfies Record<CertificationCategory, { label: string; Icon: LucideIcon }>;

export type CertificationFilter = "all" | CertificationCategory;

const filterOptions = [
  { value: "all", label: "All", Icon: LayoutGrid },
  ...certificationCategories.map((value) => ({ value, ...categories[value] })),
] satisfies { value: CertificationFilter; label: string; Icon: LucideIcon }[];

export function CertificationFilters({ selected, onSelect }: {
  selected: CertificationFilter;
  onSelect: (category: CertificationFilter) => void;
}) {
  return (
    <div className="certification-filters" role="group" aria-label="Filter certificates by category">
      {filterOptions.map(({ value, label, Icon }) => (
        <button
          className="certification-filter"
          type="button"
          data-certificate-category={value}
          aria-controls="certification-results"
          aria-pressed={value === selected}
          key={value}
          onClick={() => onSelect(value)}
        >
          <span className="certification-filter-icon"><Icon size={18} aria-hidden="true" /></span>
          {label}
        </button>
      ))}
    </div>
  );
}

export function CertificationList({ items }: { items: Certification[] }) {
  return (
    <ul className="certification-list">
      {items.map(({ name, issuer, brand, category, year, detail, link }) => {
        const { label, Icon } = categories[category];

        return (
          <li className="certification-card" data-certificate-category={category} key={link}>
            <IssuerLogo brand={brand} />
            <div className="certification-content">
              <span className="certification-category"><Icon size={14} aria-hidden="true" /> {label}</span>
              <h3>{name}</h3>
              <p>{issuer} · <time dateTime={String(year)}>{year}</time></p>
            </div>
            <a className="certification-link" href={link} target="_blank" rel="noopener noreferrer" aria-label={`View certificate for ${name}`} title={detail ?? "View certificate"}>
              <ExternalLink size={18} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
