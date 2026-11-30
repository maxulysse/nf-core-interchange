HANDOFFS.push(
  {
    f: "detaxizer",
    t: "metatdenovo",
    checked: "2026-11-26",
    st: "conversion",
    via: "filtered FASTQ into sample, fastq_1, fastq_2",
    note: '--generate_pipeline_samplesheets has no metatdenovo option. <a href="https://github.com/vagkaratzas/meta-omics-sig/blob/main/scripts/converters/detaxizer_to_reads_samplesheet.py" target="_blank" rel="noopener">detaxizer_to_reads_samplesheet.py</a> builds the sheet. Both mates are filtered with the same read list, so pairs stay in sync.',
    src: "sig",
  },
  {
    f: "fetchngs",
    t: "metatdenovo",
    checked: "2026-11-26",
    st: "native",
    via: "--nf_core_pipeline metatdenovo: samplesheet/samplesheet.csv into --input",
    note: "Needs no extra columns.",
    src: "sig",
  },
);
