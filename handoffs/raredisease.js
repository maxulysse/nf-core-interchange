HANDOFFS.push(
  {
    f: "bamtofastq",
    t: "raredisease",
    checked: "2026-11-25",
    st: "conversion",
    via: "reads/*_{1,2}.merged.fastq.gz into sample, lane, fastq_1, fastq_2",
    note: "The pedigree columns (sex, phenotype, case_id, parents) come from you. Paired-end only: raredisease takes no single-end Illumina data.",
  },
  {
    f: "createpanelrefs",
    t: "raredisease",
    checked: "2026-11-26",
    st: "conversion",
    via: "germlinecnvcaller/determinecontigploidy/cohort-model into --ploidy_model, the <name>-model shards listed in a TSV (header: models) into --gcnvcaller_model; gens/createreadcountpanelofnormals/<name>.hdf5 into --gens_pon_female, --gens_pon_male",
    note: "raredisease's docs point to createpanelrefs for both. The GATK gCNV models also need --readcount_intervals, which createpanelrefs does not publish: rebuild them with GATK PreprocessIntervals and the same --gcnv_bin_length and --gcnv_padding. The Gens panels go in as they are: one run on female and one on male normals, with --tools gens and the same --gens_interval_list raredisease gets.",
  },
);
