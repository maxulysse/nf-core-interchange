HANDOFFS.push(
  {
    f: "viralmetagenome",
    t: "phageannotator",
    checked: "2026-11-26",
    st: "conversion",
    via: "per-assembler contigs (gzipped) and their reads into sample, group, fastq_1, fasta",
    note: "The reads come from upstream and group from you. The combined contigs are not gzipped, and phageannotator rejects them. phageannotator has no release yet.",
    src: "sig",
  },
  {
    f: "viralmetagenome",
    t: "phyloplace",
    checked: "2026-11-26",
    st: "conversion",
    via: "contigs into queryseqfile",
    note: "Each row also needs refseqfile, refphylogeny and model. No pipeline here makes them, and they depend on the clade.",
    src: "sig",
  },
);
