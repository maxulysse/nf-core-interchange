HANDOFFS.push(
  {
    f: "mag",
    t: "phyloplace",
    checked: "2026-11-26",
    st: "conversion",
    untried: true,
    via: "contig FASTA into queryseqfile",
    note: "The reference alignment, tree and model come from elsewhere.",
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
