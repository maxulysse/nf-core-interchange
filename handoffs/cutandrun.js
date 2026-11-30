HANDOFFS.push({
  f: "AWS iGenomes",
  t: "cutandrun",
  checked: "2026-11-30",
  res: true,
  st: "native",
  via: "--genome, --igenomes_base; --spikein_genome (K12-MG1655 by default)",
  note: "Gives the FASTA, GTF, gene BED and Bowtie2 index, plus the bundled blacklist for the main builds. The default spike-in normalisation also pulls the E. coli genome from iGenomes: pass --spikein_fasta to use your own.",
});
HANDOFFS.push({
  f: "references",
  t: "cutandrun",
  checked: "2026-11-30",
  res: true,
  st: "conversion",
  via: "--fasta, --gtf, --bowtie2",
  note: "cutandrun reads no references datasheet. Pass --blacklist yourself. The default spike-in still comes from iGenomes (--spikein_genome K12-MG1655): pass --spikein_fasta to use your own.",
});
