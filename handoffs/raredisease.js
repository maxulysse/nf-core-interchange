HANDOFFS.push(
  {
    f: "raredisease",
    t: "bamtofastq",
    checked: "2026-11-25",
    st: "conversion",
    via: "alignment/*_sorted_md.bam into sample_id, mapped, index, file_type",
    note: "raredisease writes no sheet for it; file_type is bam (cram with --save_all_mapped_as_cram). Only needed to realign: raredisease reads its own duplicate-marked BAMs back as they are.",
  },
  {
    f: "raredisease",
    t: "createpanelrefs",
    checked: "2026-11-25",
    st: "conversion",
    via: "alignment/*_sorted_md.bam into sample, bam, bai",
    note: "Published as BAM by default, CRAM with --save_all_mapped_as_cram. raredisease writes no sheet for it. Use one run per sex for the Gens panels (see the Gens handoff).",
  },
);
