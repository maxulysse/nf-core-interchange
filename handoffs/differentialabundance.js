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
  f: "chipseq",
  t: "differentialabundance",
  checked: "2026-11-30",
  st: "conversion",
  untried: true,
  via: "<aligner>/merged_library/macs3/<peak_type>/consensus/<antibody>/*.featureCounts.txt into --matrix, with --features_id_col Geneid and no GTF",
  note: "chipseq only runs DESeq2 for QC (PCA and clustering); differentialabundance tests the contrasts. Drop featureCounts' comment line and Chr to Length columns, and rename the BAM columns to the sample ids. Write --input and --contrasts by hand, and pass no --genome: it sets --gtf. One antibody per run.",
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
