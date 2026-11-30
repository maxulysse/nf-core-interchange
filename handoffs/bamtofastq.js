HANDOFFS.push({
  f: "AWS iGenomes",
  t: "bamtofastq",
  checked: "2026-11-25",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base",
  note: "Gives the FASTA and fai, which only CRAM input needs, and only when the reference in the CRAM header is out of reach. BAM converts without a reference.",
});
HANDOFFS.push({
  f: "raredisease",
  t: "bamtofastq",
  checked: "2026-11-25",
  st: "conversion",
  nosheet: true,
  via: "alignment/*_sorted_md.bam into sample_id, mapped, index, file_type",
  note: "Set file_type to bam (cram with --save_all_mapped_as_cram). Only needed to realign: raredisease reads its own duplicate-marked BAMs back as they are.",
});
HANDOFFS.push({
  f: "references",
  t: "bamtofastq",
  checked: "2026-11-25",
  res: true,
  st: "conversion",
  via: "--fasta, --fasta_fai",
  note: "bamtofastq 2.2.1 reads no references datasheet. Only CRAM input needs a reference: point the two params at the files references builds.",
});
HANDOFFS.push({
  f: "rnaseq",
  t: "bamtofastq",
  checked: "2026-11-25",
  st: "conversion",
  via: "star_salmon/<SAMPLE>.markdup.sorted.bam into sample_id, mapped, index, file_type",
  note: "For a rerun with another aligner or genome. With the same setup, rnaseq reads its own BAMs back through genome_bam and transcriptome_bam, no conversion needed.",
});
HANDOFFS.push({
  f: "sarek",
  t: "bamtofastq",
  checked: "2026-11-25",
  st: "conversion",
  via: "preprocessing/csv/*.csv into sample_id, mapped, index, file_type",
  note: "Map sample to sample_id, cram and crai to mapped and index, and set file_type to cram. Gives FASTQ back from sarek's CRAMs.",
});
