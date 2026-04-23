import type { SourceTag } from "@/lib/snapshot/types";

export type SourceMeta = {
  tag: SourceTag;
  name: string;
  shortName: string;
  url: string;
  blurb: string;
  apiAuth: "NONE" | "KEY" | "MANUAL";
};

export const SOURCES: SourceMeta[] = [
  {
    tag: "WORLD_BANK",
    name: "World Bank Open Data",
    shortName: "World Bank",
    url: "https://data.worldbank.org/",
    blurb:
      "World Development Indicators, Findex and ICT series. Public REST API, no key required.",
    apiAuth: "NONE",
  },
  {
    tag: "ITU",
    name: "ITU DataHub",
    shortName: "ITU",
    url: "https://datahub.itu.int/",
    blurb:
      "International Telecommunication Union ICT statistics. Free account + API key required.",
    apiAuth: "KEY",
  },
  {
    tag: "BPS",
    name: "Badan Pusat Statistik (BPS) Indonesia",
    shortName: "BPS Indonesia",
    url: "https://webapi.bps.go.id/",
    blurb:
      "Indonesia's official statistics agency. Registered API key required for the WebAPI.",
    apiAuth: "KEY",
  },
  {
    tag: "UN_EGDI",
    name: "UN E-Government Development Index",
    shortName: "UN EGDI",
    url: "https://publicadministration.un.org/egovkb/",
    blurb:
      "UN DESA biennial index of online services, telecom infrastructure, human capital and e-participation.",
    apiAuth: "MANUAL",
  },
  {
    tag: "NRI",
    name: "Network Readiness Index",
    shortName: "NRI",
    url: "https://networkreadinessindex.org/",
    blurb:
      "Portulans Institute annual index of network readiness across Technology, People, Governance and Impact pillars.",
    apiAuth: "MANUAL",
  },
  {
    tag: "GSMA_MCI",
    name: "GSMA Mobile Connectivity Index",
    shortName: "GSMA MCI",
    url: "https://www.mobileconnectivityindex.com/",
    blurb:
      "GSMA Intelligence index covering Infrastructure, Affordability, Consumer Readiness and Content & Services.",
    apiAuth: "MANUAL",
  },
  {
    tag: "UNESCO",
    name: "UNESCO Institute for Statistics",
    shortName: "UNESCO UIS",
    url: "https://uis.unesco.org/",
    blurb:
      "Education statistics including school connectivity. Mirrored through the World Bank API where possible.",
    apiAuth: "NONE",
  },
];

export function sourceByTag(tag: SourceTag): SourceMeta {
  const m = SOURCES.find((s) => s.tag === tag);
  if (!m) throw new Error(`Unknown source tag ${tag}`);
  return m;
}
