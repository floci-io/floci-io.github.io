/**
 * Single source of truth for the per-cloud service counts advertised on the site.
 *
 * Change the numbers HERE and nowhere else. Headlines, stat tiles, OG images,
 * JSON-LD and every "+N more" chip derive from this file.
 *
 * How to obtain the true counts from the emulator repos (see
 * .claude/skills/update-service-counts/SKILL.md for the full procedure):
 *   aws   — `tools/docs/service_inventory.py --json` in the floci-aws repo,
 *           field `counts.matrix_pages` (one page, one documented service).
 *           That repo counts twelve different things and they disagree by up to
 *           67; `matrix_pages` is the one its own docs say to quote for "how many
 *           services". Do NOT count descriptors (124 — signing endpoints),
 *           matrix rows (127 — API surfaces) or `includeInStatus` (121).
 *   azure — `EmulatorConfig.ServicesConfig` methods, minus `arm` (control plane)
 *   gcp   — one directory per service under services/
 *   oci   — `*ServiceConfig` accessors on `EmulatorConfig.ServicesConfig`
 */
export const SERVICE_COUNTS = {
  aws: 139,
  azure: 38,
  gcp: 32,
  oci: 27,
} as const;

export type Cloud = keyof typeof SERVICE_COUNTS;

export const CLOUD_LABELS: Record<Cloud, string> = {
  aws: 'AWS',
  azure: 'Azure',
  gcp: 'GCP',
  oci: 'OCI',
};

export const CLOUD_PORTS: Record<Cloud, number> = {
  aws: 4566,
  azure: 4577,
  gcp: 4588,
  oci: 4599,
};

/** One-line summary of each emulator for the home page, taken from its cloud page's hero. */
export const CLOUD_SUMMARIES: Record<Cloud, string> = {
  aws: 'Drop-in replacement for LocalStack.',
  azure: 'No Azure account required.',
  gcp: 'No GCP project, no billing account.',
  oci: 'No Oracle Cloud account required.',
};

/** Package (repo and image) name of each emulator, and its page on this site. */
export const CLOUD_PACKAGES: Record<Cloud, string> = {
  aws: 'floci',
  azure: 'floci-az',
  gcp: 'floci-gcp',
  oci: 'floci-oci',
};
export const CLOUD_PAGES: Record<Cloud, string> = {
  aws: '/aws/',
  azure: '/az/',
  gcp: '/gcp/',
  oci: '/oci/',
};

/** Service names shown on the home-page cloud cards (the first four are used). */
export const CARD_CHIPS: Record<Cloud, string[]> = {
  aws: ['S3', 'SQS', 'Lambda', 'DynamoDB', 'RDS', 'EKS'],
  azure: ['Blob', 'Queue', 'Table', 'Functions', 'Key Vault', 'Event Hubs', 'Service Bus'],
  gcp: ['GCS', 'Pub/Sub', 'Firestore', 'Datastore', 'Secret Manager', 'IAM'],
  oci: ['Object Storage', 'Queue', 'Streaming', 'KMS', 'Vault', 'Functions'],
};

/**
 * Names shown in the install-outcome line before the "+N more" tail.
 * Keep these short and equal-length across clouds — the outcome line is a
 * single row under the install block and must not wrap.
 */
const OUTCOME_PREVIEW: Record<Cloud, string[]> = {
  aws: ['S3', 'SQS', 'DynamoDB', 'Lambda', 'RDS'],
  azure: ['Blob', 'Queue', 'Table', 'Functions', 'Key Vault'],
  gcp: ['GCS', 'Pub/Sub', 'Firestore', 'Datastore', 'IAM'],
  oci: ['Object Storage', 'Queue', 'Streaming', 'KMS', 'Vault'],
};

/** "+61 more" — the remainder once `listed` names are shown. */
export function moreLabel(cloud: Cloud, listed: readonly string[]): string {
  return `+${SERVICE_COUNTS[cloud] - listed.length} more`;
}

/** The service grid on a cloud's page. */
export function servicesHref(cloud: Cloud): string {
  return `${CLOUD_PAGES[cloud]}#services`;
}

/**
 * The install-outcome line, e.g. `67 AWS services ready on :4566. S3, … and 62 more`.
 * Phones show only the first sentence (`.outcome-list` in Layout.astro), so it fits one line.
 */
export function outcomeMessage(cloud: Cloud): string {
  const port = `<span class="outcome-port">:${CLOUD_PORTS[cloud]}</span>`;
  const names = OUTCOME_PREVIEW[cloud];
  const more = moreLabel(cloud, names).slice(1); // "134 more", without the plus
  return `${SERVICE_COUNTS[cloud]} ${CLOUD_LABELS[cloud]} services ready on ${port}` +
    `<span class="outcome-list">. ${names.join(', ')} and <a class="outcome-more" href="${servicesHref(cloud)}" ` +
    `aria-label="${more} ${CLOUD_LABELS[cloud]} services">${more}</a></span>`;
}

/** Keyed by install-tab id. `cli` and `win` both show the AWS outcome. */
export const OUTCOME_MESSAGES: Record<string, string> = {
  cli: outcomeMessage('aws'),
  brew: outcomeMessage('aws'),
  win: outcomeMessage('aws'),
  aws: outcomeMessage('aws'),
  azure: outcomeMessage('azure'),
  gcp: outcomeMessage('gcp'),
  oci: outcomeMessage('oci'),
};
