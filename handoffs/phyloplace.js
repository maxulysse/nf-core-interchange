HANDOFFS.push({
  f: "mag",
  t: "phyloplace",
  checked: "2026-11-26",
  st: "conversion",
  untried: true,
  via: "contig FASTA into queryseqfile",
  note: "The reference alignment, tree and model come from elsewhere.",
  src: "sig",
});
HANDOFFS.push({
  f: "viralmetagenome",
  t: "phyloplace",
  checked: "2026-11-26",
  st: "conversion",
  via: "contigs into queryseqfile",
  note: "Each row also needs refseqfile, refphylogeny and model. No pipeline here makes them, and they depend on the clade.",
  src: "sig",
});
HANDOFFS.push({
  f: "viralrecon",
  t: "phyloplace",
  checked: "2026-11-30",
  st: "conversion",
  untried: true,
  via: "variants/<caller>/consensus/<consensus_caller>/*.consensus.fa (or artic_minion/*.consensus.fasta), together, into queryseqfile",
  note: "For placing consensus genomes on your own reference alignment and tree, beyond the Pangolin and Nextclade calls viralrecon makes for SARS-CoV-2. You supply refseqfile, refphylogeny and model.",
});
