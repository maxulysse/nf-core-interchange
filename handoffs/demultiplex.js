HANDOFFS.push(
  {
    f: "createtaxdb",
    t: "demultiplex",
    checked: "2026-11-26",
    res: true,
    st: "native",
    via: "kraken2/<db_name>/ into --kraken_db",
    note: "Needs --build_kraken2 in createtaxdb. demultiplex uses it for its Kraken2 contamination screen.",
  },
  {
    f: "sequencing run",
    t: "demultiplex",
    checked: "2026-11-26",
    st: "native",
    via: "--input: id, samplesheet, lane, flowcell (the run folder or a tar.gz)",
    note: "bcl-convert by default; --demultiplexer picks bases2fastq, bcl2fastq, fqtk, sgdemux, mkfastq or mgikit for other sequencers.",
  },
);
