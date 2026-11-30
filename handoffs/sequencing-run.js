HANDOFFS.push({
  f: "sequencing run",
  t: "demultiplex",
  checked: "2026-11-26",
  st: "native",
  via: "--input: id, samplesheet, lane, flowcell (the run folder or a tar.gz)",
  note: "bcl-convert by default; --demultiplexer picks bases2fastq, bcl2fastq, fqtk, sgdemux, mkfastq or mgikit for other sequencers.",
});
