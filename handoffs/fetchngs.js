HANDOFFS.push({
  f: "ENA / SRA",
  t: "fetchngs",
  checked: "2026-12-16",
  st: "native",
  via: "--input: SRA, ENA, DDBJ or GEO ids, one per line",
  note: "Downloads over FTP by default; --download_method switches to aspera, aws, fastq-dl or sratools. Protected dbGaP data needs --dbgap_key.",
});
