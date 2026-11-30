HANDOFFS.push({
  f: "ampliseq",
  t: "differentialabundance",
  checked: "2026-11-26",
  st: "conversion",
  untried: true,
  via: "abundance table into --matrix, with --input and --contrasts",
  note: "ampliseq writes QIIME2 and BIOM tables; differentialabundance wants a plain feature-by-sample matrix.",
  src: "sig",
});
HANDOFFS.push({
  f: "magmap",
  t: "differentialabundance",
  checked: "2026-11-26",
  st: "conversion",
  untried: true,
  via: "counts per gene or genome into --matrix, with --input and --contrasts",
  src: "sig",
});
HANDOFFS.push({
  f: "taxprofiler",
  t: "differentialabundance",
  checked: "2026-11-26",
  st: "conversion",
  untried: true,
  via: "taxpasta merged profiles into --matrix, with --input and --contrasts",
  note: "The observations sheet and contrasts file come from you.",
  src: "sig",
});
