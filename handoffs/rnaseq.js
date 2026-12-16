HANDOFFS.push({
  f: "AWS iGenomes",
  t: "rnaseq",
  checked: "2026-11-27",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base",
  note: "The bundle gives the FASTA, GTF, BED12 and a STAR index, which rnaseq adapts to its newer STAR. rnaseq's docs advise against it for new work: the annotations are old, and GRCh38's GTF keys genes by symbol. Pass --fasta and --gtf instead.",
});
HANDOFFS.push({
  f: "bamtofastq",
  t: "rnaseq",
  checked: "2026-11-25",
  st: "conversion",
  via: "reads/*_{1,2}.merged.fastq.gz into sample, fastq_1, fastq_2, strandedness",
  note: "Set strandedness to auto and rnaseq infers it.",
});
HANDOFFS.push({
  f: "demultiplex",
  t: "rnaseq",
  checked: "2026-11-26",
  st: "native",
  via: "samplesheet/rnaseq_samplesheet.csv into --input",
  note: "Fills strandedness from --strandedness, auto by default.",
});
HANDOFFS.push({
  f: "fetchngs",
  t: "rnaseq",
  checked: "2026-12-16",
  st: "native",
  via: "--nf_core_pipeline rnaseq: ngs/samplesheet/samplesheet.csv into --input",
  note: "Adds strandedness, auto unless --nf_core_rnaseq_strandedness says otherwise.",
});
HANDOFFS.push({
  f: "references",
  t: "rnaseq",
  checked: "2026-11-25",
  res: true,
  st: "conversion",
  via: "--fasta, --gtf, --transcript_fasta, --splicesites, --star_index, --salmon_index (and --hisat2_index, --kallisto_index, --rsem_index)",
  note: "rnaseq 3.28.0 reads no references datasheet. Every index references builds from a FASTA and GTF has a matching rnaseq param.",
});
