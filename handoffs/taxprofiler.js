HANDOFFS.push({
  f: "bamtofastq",
  t: "taxprofiler",
  checked: "2026-11-25",
  st: "conversion",
  via: "reads/*_{1,2}.merged.fastq.gz into sample, run_accession, instrument_platform, fastq_1, fastq_2",
  note: "To profile what else is in a human BAM or CRAM. Turn on --perform_shortread_hostremoval so the human reads are removed again before classification.",
});
HANDOFFS.push({
  f: "createtaxdb",
  t: "taxprofiler",
  checked: "2026-11-26",
  res: true,
  st: "conversion",
  untried: true,
  via: "each database into a --databases row: tool, db_name, db_params, db_path",
  note: "createtaxdb writes no --databases sheet, so list the databases by hand.",
  src: "sig",
});
HANDOFFS.push({
  f: "demultiplex",
  t: "taxprofiler",
  checked: "2026-11-26",
  st: "conversion",
  via: "samplesheet/taxprofiler_samplesheet.csv, then add run_accession and instrument_platform",
  note: "taxprofiler requires both columns, which demultiplex does not write. It also needs a --databases sheet.",
});
HANDOFFS.push({
  f: "detaxizer",
  t: "taxprofiler",
  checked: "2026-11-26",
  st: "native",
  via: "--generate_downstream_samplesheets: downstream_samplesheets/taxprofiler.csv into --input",
  note: "taxprofiler 2.0.1 read it unchanged in the SIG benchmark. taxprofiler still needs a --databases sheet, which detaxizer does not write.",
  src: "sig",
});
HANDOFFS.push({
  f: "eager",
  t: "taxprofiler",
  checked: "2026-11-27",
  st: "conversion",
  nosheet: true,
  untried: true,
  via: "--run_bam_filtering --bam_unmapped_type fastq: samtools/filter/<library>.unmapped.fastq.gz into fastq_1, with instrument_platform ILLUMINA",
  note: "Profiles the off-target reads with several classifiers, beyond eager's own single Kraken2 or MALT screen. Merged aDNA reads are single-end: leave fastq_2 empty.",
});
HANDOFFS.push({
  f: "fetchngs",
  t: "taxprofiler",
  checked: "2026-12-16",
  st: "native",
  via: "--nf_core_pipeline taxprofiler: ngs/samplesheet/samplesheet.csv into --input",
  note: "Carries run_accession and instrument_platform from ENA, and adds an empty fasta column.",
  src: "sig",
});
HANDOFFS.push({
  f: "nanoseq",
  t: "taxprofiler",
  checked: "2026-11-27",
  st: "conversion",
  nosheet: true,
  via: "qcat/fastq/<barcode>.fastq.gz (or nanolyse/<SAMPLE>.fastq.gz) into fastq_1, instrument_platform OXFORD_NANOPORE",
  note: "Only useful when nanoseq demultiplexed the run (--input_path) or cleaned it with --run_nanolyse: otherwise give taxprofiler the original FASTQ.",
});
