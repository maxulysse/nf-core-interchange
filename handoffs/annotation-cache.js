HANDOFFS.push(
  {
    f: "annotation-cache",
    t: "rnavar",
    checked: "2026-11-25",
    res: true,
    st: "native",
    via: "--vep_cache, --snpeff_cache (s3://annotation-cache by default)",
    note: "Read from the bucket by default for --tools vep or snpeff; --download_cache fetches them instead.",
  },
  {
    f: "annotation-cache",
    t: "sarek",
    checked: "2026-11-16",
    res: true,
    st: "native",
    via: "--download_cache, --vep_cache, --snpeff_cache",
    note: "Sarek pulls the matching cache for --tools vep,snpeff.",
  },
);
