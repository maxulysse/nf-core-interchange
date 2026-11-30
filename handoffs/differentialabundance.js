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
  f: "nanoseq",
  t: "differentialabundance",
  checked: "2026-11-30",
  st: "conversion",
  untried: true,
  via: "bambu/counts_gene.txt (or stringtie2/featureCounts/counts_gene.txt) into --matrix, with --input, --contrasts and --gtf",
  note: "nanoseq already runs DESeq2 and DEXSeq; differentialabundance adds limma, gene set enrichment and a report. bambu's table goes in once renamed to .tsv, since --matrix rejects .txt, and its columns match the sample ids; featureCounts' needs its comment line and annotation columns cut. Use bambu/extended_annotations.gtf for --gtf.",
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
