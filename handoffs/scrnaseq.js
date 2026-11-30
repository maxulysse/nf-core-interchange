HANDOFFS.push({
  f: "AWS iGenomes",
  t: "scrnaseq",
  checked: "2026-11-27",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base",
  note: "Gives the FASTA, GTF and a STAR index, which scrnaseq adapts to its newer STAR. scrnaseq's docs advise building fresh indices from current FASTA and GTF for real runs: iGenomes annotations are old.",
});
HANDOFFS.push({
  f: "references",
  t: "scrnaseq",
  checked: "2026-11-27",
  res: true,
  st: "conversion",
  via: "--fasta, --gtf, --transcript_fasta, --star_index",
  note: "scrnaseq 4.2.0 reads no references datasheet. references builds its STAR index with STAR 2.7.11b, whose index format STARsolo (2.7.10b) reads. scrnaseq builds its own simpleaf, kallisto and Cell Ranger indices from the FASTA and GTF.",
});
