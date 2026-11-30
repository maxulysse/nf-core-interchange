HANDOFFS.push({
  f: "fetchngs",
  t: "viralrecon",
  checked: "2026-11-25",
  st: "native",
  via: "--nf_core_pipeline viralrecon: samplesheet/samplesheet.csv into --input",
  note: "For Illumina runs. Nanopore runs go into viralrecon as barcode folders, not FASTQ rows.",
});
