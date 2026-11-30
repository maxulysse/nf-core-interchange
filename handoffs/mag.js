HANDOFFS.push(
  {
    f: "detaxizer",
    t: "mag",
    checked: "2026-11-26",
    st: "native",
    via: "--generate_downstream_samplesheets: downstream_samplesheets/mag-pe.csv into --input",
    note: "detaxizer 1.4.0 writes the group and short_reads_platform columns that 1.3.0 left out (nf-core/detaxizer#100). Not yet run with a 1.4.0 sheet.",
    src: "sig",
  },
  {
    f: "fetchngs",
    t: "mag",
    checked: "2026-11-26",
    st: "conversion",
    via: "--nf_core_pipeline mag, then rename fastq_1, fastq_2 to short_reads_1, short_reads_2 and fill group",
    note: 'fetchngs 1.13.0 still writes fastq_1 and fastq_2, while mag 5.5.0 reads short_reads_1 and short_reads_2. It sets short_reads_platform but leaves group, which mag requires, empty (nf-core/fetchngs#401). <a href="https://github.com/vagkaratzas/meta-omics-sig/blob/main/scripts/converters/fetchngs_to_reads_samplesheet.py" target="_blank" rel="noopener">fetchngs_to_reads_samplesheet.py</a> --target mag does the conversion.',
    src: "sig",
  },
);
