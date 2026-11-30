HANDOFFS.push({
  f: "AWS iGenomes",
  t: "nanoseq",
  checked: "2026-11-27",
  res: true,
  st: "native",
  via: "an iGenomes key (GRCh38, mm10, ...) in the samplesheet's fasta column, --igenomes_base",
  note: "Each row picks its own genome: nanoseq resolves the key to the FASTA and GTF, and builds its minimap2 or GraphMap2 index from them.",
});
