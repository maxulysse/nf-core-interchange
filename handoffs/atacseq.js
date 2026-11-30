HANDOFFS.push(
  {
    f: "demultiplex",
    t: "atacseq",
    checked: "2026-11-26",
    st: "native",
    via: "samplesheet/atacseq_samplesheet.csv into --input",
    note: "Sets replicate to 1 on every row: number the real replicates, and add controls, by hand.",
  },
  {
    f: "fetchngs",
    t: "atacseq",
    checked: "2026-11-25",
    st: "native",
    via: "--nf_core_pipeline atacseq: samplesheet/samplesheet.csv into --input",
    note: "Sets replicate to 1 on every row: number the real replicates, and add controls, by hand.",
  },
);
