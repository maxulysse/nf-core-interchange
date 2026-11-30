HANDOFFS.push({
  f: "readsimulator",
  t: "seqinspector",
  checked: "2026-11-30",
  st: "conversion",
  via: "<mode>/*{1,2}.f*q.gz (art_illumina, capsim_illumina, insilicoseq or wgsim) into sample, fastq_1, fastq_2",
  note: "Checks the simulated reads look like a real run before benchmarking with them. readsimulator's samplesheet/*.csv columns are not documented, so build the sheet by hand. Not yet run.",
});
