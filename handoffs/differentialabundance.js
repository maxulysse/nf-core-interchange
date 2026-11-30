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
  f: "atacseq",
  t: "differentialabundance",
  checked: "2026-11-30",
  st: "conversion",
  untried: true,
  via: "<aligner>/merged_library/macs2/<peak_type>/consensus/consensus_peaks.mLb.clN.featureCounts.txt into --matrix, with --features_id_col Geneid and no GTF",
  note: "atacseq only runs DESeq2 for QC (PCA and clustering); differentialabundance tests the contrasts. Drop featureCounts' comment line and Chr to Length columns, and rename the BAM columns to the sample ids. Write --input and --contrasts by hand.",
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
  f: "nanoseq",
  t: "differentialabundance",
  checked: "2026-11-30",
  st: "conversion",
  untried: true,
  via: "bambu/counts_gene.txt (or stringtie2/featureCounts/counts_gene.txt) into --matrix, with --input, --contrasts and --gtf",
  note: "nanoseq already runs DESeq2 and DEXSeq; differentialabundance adds limma, gene set enrichment and a report. bambu's table goes in once renamed to .tsv, since --matrix rejects .txt, and its columns match the sample ids; featureCounts' needs its comment line and annotation columns cut. Use bambu/extended_annotations.gtf for --gtf.",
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
