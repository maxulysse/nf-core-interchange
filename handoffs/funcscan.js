HANDOFFS.push({
  f: "bacass",
  t: "funcscan",
  checked: "2026-11-30",
  st: "conversion",
  nosheet: true,
  untried: true,
  via: "annotation/prokka/<ID>-<type>-<assembler>/<same>.fna, .faa, .gbk and .gff into sample, fasta, protein, gbk, gff",
  note: "With protein and gbk (Prokka's, or Bakta's .faa and .gbff), funcscan screens those genes instead of annotating; otherwise pass only the assembly FASTA. Use one assembler's output per sample, and set gff_type to prodigal so dbCAN's CGC step runs.",
});
HANDOFFS.push({
  f: "mag",
  t: "funcscan",
  checked: "2026-11-26",
  st: "conversion",
  untried: true,
  via: "contig or bin FASTA into sample, fasta",
  src: "sig",
});
