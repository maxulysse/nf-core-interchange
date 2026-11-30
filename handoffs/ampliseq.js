HANDOFFS.push(
  {
    f: "detaxizer",
    t: "ampliseq",
    checked: "2026-11-26",
    st: "conversion",
    via: "filtered FASTQ into sample, fastq_1, fastq_2",
    note: "--generate_pipeline_samplesheets only takes taxprofiler and mag, so build this sheet by hand.",
    src: "sig",
  },
  {
    f: "fetchngs",
    t: "ampliseq",
    checked: "2026-11-26",
    st: "native",
    via: "--nf_core_pipeline ampliseq: samplesheet/samplesheet.csv into --input",
    note: "Adds an empty run column; fill it when the samples come from several sequencing runs.",
    src: "sig",
  },
);
