HANDOFFS.push({
  f: "annotation-cache",
  t: "rnavar",
  checked: "2026-11-25",
  res: true,
  st: "native",
  via: "--vep_cache, --snpeff_cache (s3://annotation-cache by default)",
  note: "Read from the bucket by default for --tools vep or snpeff; --download_cache fetches them instead.",
});
HANDOFFS.push({
  f: "AWS iGenomes",
  t: "rnavar",
  checked: "2026-11-25",
  res: true,
  st: "native",
  via: "--genome (GRCh38 by default), --igenomes_base",
  note: "The GRCh38 bundle gives the FASTA, STAR index, GTF and BED12, and sets the VEP and snpEff versions. The fai, dict and exon BED are built from them.",
});
HANDOFFS.push({
  f: "references",
  t: "rnavar",
  checked: "2026-11-25",
  res: true,
  st: "conversion",
  via: "--fasta, --fasta_fai, --dict, --gtf, --star_index",
  note: "rnavar 1.3.0 reads no references datasheet. Point the params at the files references builds.",
});
HANDOFFS.push({
  f: "rnaseq",
  t: "rnavar",
  checked: "2026-11-25",
  st: "conversion",
  nosheet: true,
  via: "star_salmon/<SAMPLE>.markdup.sorted.bam{,.bai} into sample, bam, bai",
  note: "rnavar starts BAM input at SplitNCigarReads, after duplicate marking, which is where rnaseq's STAR BAMs leave off. Use the same FASTA in both.",
});
