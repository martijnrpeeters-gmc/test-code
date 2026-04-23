import type { Normalization, SourceTag } from "@/lib/snapshot/types";

export type IndicatorDef = {
  id: string;
  label: string;
  unit: string;
  source: SourceTag;
  sourceCode: string;
  normalization: Normalization;
  anchorKey?: string;
  weight?: number;
};

export type SectorDef = {
  id: string;
  slug: string;
  name: string;
  blurb: string;
  indicators: IndicatorDef[];
};

export const SECTORS: SectorDef[] = [
  {
    id: "telecom",
    slug: "telecom",
    name: "Telecom & Connectivity",
    blurb:
      "Foundational network infrastructure and user reach: internet, mobile and broadband subscriptions, international bandwidth.",
    indicators: [
      {
        id: "wb-internet-users",
        label: "Individuals using the Internet (% of population)",
        unit: "% pop",
        source: "WORLD_BANK",
        sourceCode: "IT.NET.USER.ZS",
        normalization: "PASSTHROUGH",
        anchorKey: "WB.IT.NET.USER.ZS",
      },
      {
        id: "wb-mobile-subs",
        label: "Mobile cellular subscriptions",
        unit: "per 100 people",
        source: "WORLD_BANK",
        sourceCode: "IT.CEL.SETS.P2",
        normalization: "MIN_MAX",
        anchorKey: "WB.IT.CEL.SETS.P2",
      },
      {
        id: "wb-fixed-bb",
        label: "Fixed broadband subscriptions",
        unit: "per 100 people",
        source: "WORLD_BANK",
        sourceCode: "IT.NET.BBND.P2",
        normalization: "MIN_MAX",
        anchorKey: "WB.IT.NET.BBND.P2",
      },
      {
        id: "itu-mbb-subs",
        label: "Active mobile-broadband subscriptions",
        unit: "per 100 people",
        source: "ITU",
        sourceCode: "MBB_subs_per_100",
        normalization: "MIN_MAX",
        anchorKey: "ITU.MBB_SUBS_P100",
      },
      {
        id: "itu-int-bw",
        label: "International bandwidth per Internet user",
        unit: "kbit/s",
        source: "ITU",
        sourceCode: "Int_bw_per_user",
        normalization: "MIN_MAX_LOG10",
        anchorKey: "ITU.INT_BW_PER_USER",
      },
      {
        id: "gsma-mci-infra",
        label: "GSMA MCI — Infrastructure pillar",
        unit: "0–100",
        source: "GSMA_MCI",
        sourceCode: "MCI.INFRA",
        normalization: "PASSTHROUGH",
      },
    ],
  },
  {
    id: "government",
    slug: "government",
    name: "Government (Digital Public Services)",
    blurb:
      "Maturity of digital government services, online public service delivery, and citizen e-participation.",
    indicators: [
      {
        id: "egdi-overall",
        label: "UN E-Government Development Index (EGDI)",
        unit: "0–1",
        source: "UN_EGDI",
        sourceCode: "EGDI",
        normalization: "SCALE_X100",
      },
      {
        id: "egdi-osi",
        label: "Online Service Index (OSI)",
        unit: "0–1",
        source: "UN_EGDI",
        sourceCode: "OSI",
        normalization: "SCALE_X100",
      },
      {
        id: "egdi-tii",
        label: "Telecommunication Infrastructure Index (TII)",
        unit: "0–1",
        source: "UN_EGDI",
        sourceCode: "TII",
        normalization: "SCALE_X100",
      },
      {
        id: "egdi-hci",
        label: "Human Capital Index (HCI, EGDI sub-index)",
        unit: "0–1",
        source: "UN_EGDI",
        sourceCode: "HCI",
        normalization: "SCALE_X100",
      },
      {
        id: "egdi-epi",
        label: "E-Participation Index (EPI)",
        unit: "0–1",
        source: "UN_EGDI",
        sourceCode: "EPI",
        normalization: "SCALE_X100",
      },
    ],
  },
  {
    id: "finance",
    slug: "financial-services",
    name: "Financial Services (Digital Finance)",
    blurb:
      "Account ownership, digital payments, mobile money usage and the security infrastructure that underpins online finance.",
    indicators: [
      {
        id: "wb-findex-account",
        label: "Account ownership at FI or mobile money (15+)",
        unit: "% adults",
        source: "WORLD_BANK",
        sourceCode: "FX.OWN.TOTL.ZS",
        normalization: "PASSTHROUGH",
        anchorKey: "WB.FX.OWN.TOTL.ZS",
      },
      {
        id: "wb-findex-digipay",
        label: "Made or received digital payment (15+)",
        unit: "% adults",
        source: "WORLD_BANK",
        sourceCode: "FX.OWN.TOTL.DG.ZS",
        normalization: "PASSTHROUGH",
        anchorKey: "WB.FX.OWN.TOTL.DG.ZS",
      },
      {
        id: "wb-findex-momo",
        label: "Mobile money account (15+)",
        unit: "% adults",
        source: "WORLD_BANK",
        sourceCode: "FX.OWN.TOTL.MO.ZS",
        normalization: "PASSTHROUGH",
        anchorKey: "WB.FX.OWN.TOTL.MO.ZS",
      },
      {
        id: "bps-emoney-vol",
        label: "E-money transaction volume",
        unit: "IDR (log10 billions)",
        source: "BPS",
        sourceCode: "SP_EMONEY",
        normalization: "MIN_MAX_LOG10",
        anchorKey: "BPS.SP_EMONEY_VOL",
      },
      {
        id: "wb-secure-servers",
        label: "Secure Internet servers",
        unit: "per 1M people",
        source: "WORLD_BANK",
        sourceCode: "IT.NET.SECR.P6",
        normalization: "MIN_MAX_LOG10",
        anchorKey: "WB.IT.NET.SECR.P6",
      },
    ],
  },
  {
    id: "ecommerce",
    slug: "ecommerce",
    name: "E-commerce & Retail",
    blurb:
      "Enterprise digital adoption (internet use, web presence) and consumer-side online buying.",
    indicators: [
      {
        id: "bps-ent-internet",
        label: "Enterprises using the Internet",
        unit: "% enterprises",
        source: "BPS",
        sourceCode: "ICT_ENT_INT",
        normalization: "PASSTHROUGH",
        anchorKey: "BPS.ICT_ENT_INT",
      },
      {
        id: "bps-ent-web",
        label: "Enterprises with a web presence",
        unit: "% enterprises",
        source: "BPS",
        sourceCode: "ICT_ENT_WEB",
        normalization: "PASSTHROUGH",
        anchorKey: "BPS.ICT_ENT_WEB",
      },
      {
        id: "itu-bought-online",
        label: "Individuals who bought online (last 12mo)",
        unit: "% pop",
        source: "ITU",
        sourceCode: "Indv_bought_online",
        normalization: "PASSTHROUGH",
        anchorKey: "ITU.INDV_BOUGHT_ONLINE",
      },
      {
        id: "wb-internet-users-ecom",
        label: "Internet users (demand floor)",
        unit: "% pop",
        source: "WORLD_BANK",
        sourceCode: "IT.NET.USER.ZS",
        normalization: "PASSTHROUGH",
        anchorKey: "WB.IT.NET.USER.ZS",
      },
      {
        id: "wb-secure-servers-ecom",
        label: "Secure Internet servers",
        unit: "per 1M people",
        source: "WORLD_BANK",
        sourceCode: "IT.NET.SECR.P6",
        normalization: "MIN_MAX_LOG10",
        anchorKey: "WB.IT.NET.SECR.P6",
      },
    ],
  },
  {
    id: "education",
    slug: "education",
    name: "Education (Digital)",
    blurb:
      "School connectivity, basic ICT skills in the population and broader human-capital readiness for a digital economy.",
    indicators: [
      {
        id: "unesco-sch-internet",
        label: "Schools connected to the Internet",
        unit: "% schools",
        source: "UNESCO",
        sourceCode: "UIS.SCHBSP",
        normalization: "PASSTHROUGH",
        anchorKey: "UNESCO.SCH_INTERNET_PCT",
      },
      {
        id: "itu-ict-skills-basic",
        label: "Individuals with basic ICT skills",
        unit: "% pop",
        source: "ITU",
        sourceCode: "Indv_ict_skills_basic",
        normalization: "PASSTHROUGH",
        anchorKey: "ITU.INDV_ICT_SKILLS_BASIC",
      },
      {
        id: "wb-tertiary-enrol",
        label: "Tertiary enrollment (gross)",
        unit: "%",
        source: "WORLD_BANK",
        sourceCode: "SE.TER.ENRR",
        normalization: "PASSTHROUGH",
        anchorKey: "WB.SE.TER.ENRR",
      },
      {
        id: "egdi-hci-edu",
        label: "EGDI Human Capital sub-index",
        unit: "0–1",
        source: "UN_EGDI",
        sourceCode: "HCI",
        normalization: "SCALE_X100",
      },
    ],
  },
  {
    id: "innovation",
    slug: "innovation",
    name: "Innovation & Talent",
    blurb:
      "Cross-cutting innovation capacity: technology adoption, R&D intensity, high-tech exports and the people pillar of network readiness.",
    indicators: [
      {
        id: "nri-people",
        label: "NRI — People pillar",
        unit: "0–100",
        source: "NRI",
        sourceCode: "NRI.PEOPLE",
        normalization: "PASSTHROUGH",
      },
      {
        id: "nri-tech",
        label: "NRI — Technology pillar",
        unit: "0–100",
        source: "NRI",
        sourceCode: "NRI.TECH",
        normalization: "PASSTHROUGH",
      },
      {
        id: "nri-impact",
        label: "NRI — Impact pillar",
        unit: "0–100",
        source: "NRI",
        sourceCode: "NRI.IMPACT",
        normalization: "PASSTHROUGH",
      },
      {
        id: "wb-rd-pct-gdp",
        label: "R&D expenditure (% GDP)",
        unit: "% GDP",
        source: "WORLD_BANK",
        sourceCode: "GB.XPD.RSDV.GD.ZS",
        normalization: "MIN_MAX",
        anchorKey: "WB.GB.XPD.RSDV.GD.ZS",
      },
      {
        id: "wb-hightech-exp",
        label: "High-technology exports (% manufactured exports)",
        unit: "%",
        source: "WORLD_BANK",
        sourceCode: "TX.VAL.TECH.MF.ZS",
        normalization: "MIN_MAX",
        anchorKey: "WB.TX.VAL.TECH.MF.ZS",
      },
    ],
  },
];

export function findSectorBySlug(slug: string): SectorDef | undefined {
  return SECTORS.find((s) => s.slug === slug);
}

export function allIndicatorDefs(): IndicatorDef[] {
  return SECTORS.flatMap((s) => s.indicators);
}
