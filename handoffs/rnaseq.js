HANDOFFS.push(
  {
    f: "bamtofastq",
    t: "rnaseq",
    checked: "2026-11-25",
    st: "conversion",
    via: "reads/*_{1,2}.merged.fastq.gz into sample, fastq_1, fastq_2, strandedness",
    note: "Set strandedness to auto and rnaseq infers it.",
  },
  {
    f: "demultiplex",
    t: "rnaseq",
    checked: "2026-11-26",
    st: "native",
    via: "samplesheet/rnaseq_samplesheet.csv into --input",
    note: "Fills strandedness from --strandedness, auto by default.",
  },
  {
    f: "fetchngs",
    t: "rnaseq",
    checked: "2026-11-25",
    st: "native",
    via: "--nf_core_pipeline rnaseq: samplesheet/samplesheet.csv into --input",
    note: "Adds strandedness, auto unless --nf_core_rnaseq_strandedness says otherwise.",
  },
  {
    f: "references",
    t: "rnaseq",
    checked: "2026-11-25",
    st: "conversion",
    via: "--fasta, --gtf, --transcript_fasta, --splicesites, --star_index, --salmon_index (and --hisat2_index, --kallisto_index, --rsem_index)",
    note: "rnaseq 3.28.0 reads no references datasheet. Every index references builds from a FASTA and GTF has a matching rnaseq param.",
  },
);
