HANDOFFS.push(
  {
    f: "proteinfamilies",
    t: "proteinannotator",
    checked: "2026-11-26",
    st: "native",
    via: "--skip_proteinannotator_samplesheet false: proteinannotator/samplesheet.csv into --input",
    note: "proteinannotator 1.1.0 read it unchanged in the SIG benchmark. The fasta paths are absolute, so leave the proteinfamilies results where they are.",
    src: "sig",
  },
  {
    f: "proteinfamilies",
    t: "proteinfold",
    checked: "2026-11-26",
    st: "native",
    via: "--skip_proteinfold_samplesheet false: proteinfold/samplesheet.csv into --input",
    note: "Points at the family representatives, one multi-FASTA, so add --split_fasta. Needs proteinfold 2.0.0 or later. Not yet run.",
    src: "sig",
  },
);
