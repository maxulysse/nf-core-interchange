HANDOFFS.push({
  f: "funcscan",
  t: "proteinfold",
  checked: "2026-11-30",
  st: "conversion",
  untried: true,
  via: "reports/ampcombi2/<sample>/<sample>_amp.faa into sequence, fasta, with --split_fasta",
  note: "Folds the predicted antimicrobial peptides, which funcscan's docs suggest for the cluster representatives in Ampcombi_summary_cluster_representative_seq.tsv: turn those into a FASTA to fold one per cluster. ESMFold or ColabFold suit short peptides.",
});
HANDOFFS.push({
  f: "proteinfamilies",
  t: "proteinfold",
  checked: "2026-11-26",
  st: "native",
  untried: true,
  via: "--skip_proteinfold_samplesheet false: proteinfold/samplesheet.csv into --input",
  note: "Points at the family representatives, one multi-FASTA, so add --split_fasta. Needs proteinfold 2.0.0 or later.",
  src: "sig",
});
HANDOFFS.push({
  f: "proteinfold databases",
  t: "proteinfold",
  checked: "2026-11-30",
  res: true,
  st: "native",
  via: "--db <dir>, or no --db to download what --mode needs",
  note: "About 2 TB for AlphaFold2 and AlphaFold3, 1 TB for ColabFold: download once to a shared file system, in the layout proteinfold's usage docs describe, and pass --db. ESMFold needs only its weights.",
});
