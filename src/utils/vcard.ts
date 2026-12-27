import { EXECUTIVE_PROFILE } from '../data/companyData';

export function getVCardString(): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Fareed;Muhammad;;;',
    `FN:${EXECUTIVE_PROFILE.fullName}`,
    `ORG:${EXECUTIVE_PROFILE.companyName}`,
    `TITLE:${EXECUTIVE_PROFILE.title}`,
    `TEL;TYPE=CELL,VOICE:${EXECUTIVE_PROFILE.mobile}`,
    `TEL;TYPE=WORK,VOICE:${EXECUTIVE_PROFILE.tel}`,
    `TEL;TYPE=WORK,FAX:${EXECUTIVE_PROFILE.fax}`,
    `EMAIL;TYPE=PREF,INTERNET:${EXECUTIVE_PROFILE.email}`,
    `URL:${EXECUTIVE_PROFILE.website}`,
    `ADR;TYPE=WORK:;;2833-165 Sakasai;Bando-shi;Ibaraki;306-0501;Japan`,
    'NOTE:Global Vehicle Shipping, RORO, Container Packing, Bonded Yard & Licensed Customs Clearance in Japan.',
    'END:VCARD',
  ];
  return lines.join('\r\n');
}

export function downloadVCard(): void {
  const vcard = getVCardString();
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Muhammad_Fareed_Yokohama_Trading_Logistics.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getFormattedContactText(): string {
  return [
    EXECUTIVE_PROFILE.companyName,
    `${EXECUTIVE_PROFILE.fullName} — ${EXECUTIVE_PROFILE.title}`,
    `Mobile: ${EXECUTIVE_PROFILE.mobile}`,
    `Tel: ${EXECUTIVE_PROFILE.tel}`,
    `Fax: ${EXECUTIVE_PROFILE.fax}`,
    `Email: ${EXECUTIVE_PROFILE.email}`,
    `Website: ${EXECUTIVE_PROFILE.websiteDisplay}`,
    `Address: ${EXECUTIVE_PROFILE.postalCode} ${EXECUTIVE_PROFILE.address}`,
  ].join('\n');
}
