HANDOFFS.push({
  f: "AWS iGenomes",
  t: "fastquorum",
  checked: "2026-12-16",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base",
  note: "Gives the FASTA and BWA index for every build, and the fai and dict for GRCh37 and GRCh38 only; fastquorum makes the others. It has no GATK.GRCh38: for sarek's default genome, pass --fasta, --fasta_fai, --dict and --bwa.",
});
HANDOFFS.push({
  f: "demultiplex",
  t: "fastquorum",
  checked: "2026-12-16",
  st: "conversion",
  nosheet: true,
  untried: true,
  via: "<flowcell_id>/L00<lane>/*.fastq.gz into sample, fastq_1, fastq_2, read_structure",
  note: "Write read_structure for your kit, such as 5M2S+T 5M2S+T. Only for UMIs inside R1 or R2: demultiplex 1.8.0 doesn't publish the index-read FASTQs bcl-convert makes. Keep the UMI bases in the reads, so mark no U cycles in OverrideCycles, and set --trim_fastq false for the raw reads.",
});
HANDOFFS.push({
  f: "references",
  t: "fastquorum",
  checked: "2026-12-16",
  res: true,
  st: "conversion",
  via: "--fasta, --fasta_fai, --dict, --bwa",
  note: "fastquorum 2.0.0 reads no references datasheet: pass the files one by one. It aligns with BWA-MEM only, so it needs the bwamem1 index, not bwamem2.",
});
