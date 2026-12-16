HANDOFFS.push({
  f: "fetchngs",
  t: "detaxizer",
  checked: "2026-12-16",
  st: "native",
  untried: true,
  via: "--nf_core_pipeline detaxizer: ngs/samplesheet/samplesheet.csv into --input",
  note: "One row per run, named &lt;sample&gt;_&lt;run&gt;, since detaxizer doesn't merge rows that share a sample. Nanopore and PacBio runs go into long_reads_fastq_1.",
});
