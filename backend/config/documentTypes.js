const DOCUMENT_TYPE_DEFINITIONS = Object.freeze([
  { value: 'consumer_complaint', label: 'Consumer Complaint' },
  { value: 'legal_notice', label: 'Legal Notice' },
  { value: 'rti_application', label: 'RTI Application' },
  { value: 'fir_draft', label: 'FIR Draft' },
  { value: 'general_affidavit', label: 'General Affidavit' },
  { value: 'rental_agreement', label: 'Rental Agreement' },
  { value: 'employment_complaint', label: 'Employment Complaint' }
]);

const aliases = new Map([
  ['consumer_complaint', 'consumer_complaint'],
  ['complaint', 'consumer_complaint'],
  ['legal_notice', 'legal_notice'],
  ['rti_application', 'rti_application'],
  ['rti', 'rti_application'],
  ['fir_draft', 'fir_draft'],
  ['fir', 'fir_draft'],
  ['general_affidavit', 'general_affidavit'],
  ['affidavit', 'general_affidavit'],
  ['rental_agreement', 'rental_agreement'],
  ['employment_complaint', 'employment_complaint']
]);

for (const { value, label } of DOCUMENT_TYPE_DEFINITIONS) {
  aliases.set(label.toLowerCase().replace(/[^a-z0-9]+/g, '_'), value);
}

function normalizeDocumentType(value) {
  if (typeof value !== 'string' || !value.trim()) return null;

  const normalized = value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_');
  return aliases.get(normalized) || null;
}

function getDocumentTypeLabel(value) {
  const canonicalType = normalizeDocumentType(value);
  return DOCUMENT_TYPE_DEFINITIONS.find(({ value: type }) => type === canonicalType)?.label || value;
}

module.exports = {
  DOCUMENT_TYPE_DEFINITIONS,
  normalizeDocumentType,
  getDocumentTypeLabel
};
