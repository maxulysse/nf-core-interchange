HANDOFFS.push({
  f: "nanoseq",
  t: "longraredisease",
  checked: "2026-11-30",
  st: "conversion",
  via: "minimap2/<SAMPLE>.sorted.bam into file_path, with --input_type bam (it finds the .bai beside it)",
  note: "For --protocol DNA runs aligned to the same GRCh38 FASTA as longraredisease's --fasta_file. longraredisease then skips alignment. nanoseq's BAMs carry no modified-base tags, so leave --methyl off.",
});
