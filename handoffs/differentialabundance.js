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
  f: "rnaseq",
  t: "differentialabundance",
  checked: "2026-11-27",
  st: "native",
  via: "star_salmon/salmon.merged.gene_counts.tsv into --matrix, salmon.merged.gene_lengths.tsv into --feature_length_matrix, the same GTF into --gtf",
  note: "The documented route into differentialabundance: raw counts only with the gene lengths beside them, else gene_counts_length_scaled.tsv. Add the condition columns to rnaseq's samplesheet for --input and write --contrasts. Avoid the iGenomes GRCh38 GTF, which keys genes by symbol.",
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
