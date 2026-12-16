HANDOFFS.push({
  f: "fetchngs",
  t: "viralrecon",
  checked: "2026-12-16",
  st: "native",
  via: "--nf_core_pipeline viralrecon: ngs/samplesheet/samplesheet.csv into --input",
  note: "For Illumina runs. Nanopore runs go into viralrecon as barcode folders, not FASTQ rows.",
});
HANDOFFS.push({
  f: "viralrecon genomes",
  t: "viralrecon",
  checked: "2026-11-30",
  res: true,
  st: "native",
  via: "--genome MN908947.3 with --primer_set and --primer_set_version",
  note: "viralrecon loads this config from nf-core/configs at run time: reference FASTA and GFF for the genomes it lists, and ARTIC, NEB VarSkip and ATOPlex primer BEDs for SARS-CoV-2 (MN908947.3) only. Pass --fasta, --gff and --primer_bed for any other virus or primer set.",
});
