HANDOFFS.push({
  f: "fetchngs",
  t: "viralmetagenome",
  checked: "2026-12-16",
  st: "native",
  untried: true,
  via: "--nf_core_pipeline viralmetagenome: ngs/samplesheet/samplesheet.csv into --input",
  note: "One row per run, with the experiment as group: add --merge_reads to viralmetagenome to merge the runs of each group. It expects Illumina reads, so remove Nanopore and PacBio runs first.",
});
