// Reference upper anchors for min-max normalization to 0..100.
// Chosen as ~ASEAN-6 leader value (Singapore for most digital indicators)
// or a sensible policy aspiration. Updating these shifts every relative score —
// keep them stable across releases unless the methodology page is also updated.
//
// Format: { lower, upper } in the indicator's native units. Values outside the
// range are clamped after normalization.

export type Anchor = { lower: number; upper: number };

export const ANCHORS: Record<string, Anchor> = {
  // World Bank
  "WB.IT.NET.USER.ZS": { lower: 0, upper: 100 },
  "WB.IT.CEL.SETS.P2": { lower: 0, upper: 160 },
  "WB.IT.NET.BBND.P2": { lower: 0, upper: 50 },
  "WB.IT.NET.SECR.P6": { lower: 0, upper: 6 }, // log10 anchor — values are log10(per 1M)
  "WB.SE.TER.ENRR": { lower: 0, upper: 100 },
  "WB.GB.XPD.RSDV.GD.ZS": { lower: 0, upper: 5 },
  "WB.TX.VAL.TECH.MF.ZS": { lower: 0, upper: 50 },
  "WB.FX.OWN.TOTL.ZS": { lower: 0, upper: 100 },
  "WB.FX.OWN.TOTL.MO.ZS": { lower: 0, upper: 100 },
  "WB.FX.OWN.TOTL.DG.ZS": { lower: 0, upper: 100 },

  // ITU
  "ITU.MBB_SUBS_P100": { lower: 0, upper: 160 },
  "ITU.INT_BW_PER_USER": { lower: 0, upper: 6 }, // log10 of kbit/s per user
  "ITU.INDV_BOUGHT_ONLINE": { lower: 0, upper: 100 },
  "ITU.INDV_ICT_SKILLS_BASIC": { lower: 0, upper: 100 },

  // BPS Indonesia
  "BPS.SP_EMONEY_VOL": { lower: 0, upper: 12 }, // log10 IDR billions
  "BPS.ICT_ENT_INT": { lower: 0, upper: 100 },
  "BPS.ICT_ENT_WEB": { lower: 0, upper: 100 },

  // UNESCO via WB
  "UNESCO.SCH_INTERNET_PCT": { lower: 0, upper: 100 },

  // Composite indices already 0..1 or 0..100 — handled per-indicator
};
