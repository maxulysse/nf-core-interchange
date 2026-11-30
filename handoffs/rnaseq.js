HANDOFFS.push(
  {
    f: "rnaseq",
    t: "bamtofastq",
    checked: "2026-11-25",
    st: "conversion",
    via: "star_salmon/<SAMPLE>.markdup.sorted.bam into sample_id, mapped, index, file_type",
    note: "For a rerun with another aligner or genome. With the same setup, rnaseq reads its own BAMs back through genome_bam and transcriptome_bam, no conversion needed.",
  },
  {
    f: "rnaseq",
    t: "rnavar",
    checked: "2026-11-25",
    st: "conversion",
    via: "star_salmon/<SAMPLE>.markdup.sorted.bam{,.bai} into sample, bam, bai",
    note: "rnavar starts BAM input at SplitNCigarReads, after duplicate marking, which is where rnaseq's STAR BAMs leave off. rnaseq writes no sheet for it; use the same FASTA in both.",
  },
);
