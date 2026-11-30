HANDOFFS.push(
  {
    f: "demultiplex",
    t: "methylseq",
    checked: "2026-11-26",
    st: "native",
    via: "samplesheet/methylseq_samplesheet.csv into --input",
    note: "Leaves genome empty; set --genome or --fasta for the run.",
  },
  {
    f: "references",
    t: "methylseq",
    checked: "2026-11-25",
    st: "conversion",
    via: "--fasta, --fasta_index (and --bwamem_index with --aligner bwamem)",
    note: "methylseq 4.2.0 reads no references datasheet. references 0.1 builds no Bismark or bwa-meth index, so methylseq still builds those from the FASTA.",
  },
);
