import { EXECUTIVE_PROFILE } from '../data/companyData';

function triggerDownload(url: string, filename: string, revokeAfter = false): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (revokeAfter) {
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}

function renderFallbackCanvasCard(): Promise<Blob | null> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 840;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(null);
      return;
    }

    // Crisp white card background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Bottom oceanic wave accent
    ctx.fillStyle = '#E0F2FE';
    ctx.beginPath();
    ctx.moveTo(0, 720);
    ctx.quadraticCurveTo(450, 650, 950, 750);
    ctx.quadraticCurveTo(1200, 790, 1400, 700);
    ctx.lineTo(1400, 840);
    ctx.lineTo(0, 840);
    ctx.closePath();
    ctx.fill();

    // Dark navy corner sweep
    ctx.fillStyle = '#0A1A35';
    ctx.beginPath();
    ctx.moveTo(780, 840);
    ctx.quadraticCurveTo(1180, 790, 1400, 650);
    ctx.lineTo(1400, 840);
    ctx.closePath();
    ctx.fill();

    // Gold trim along sweep
    ctx.strokeStyle = '#C59B43';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(780, 836);
    ctx.quadraticCurveTo(1180, 786, 1400, 646);
    ctx.stroke();

    // Company Title
    ctx.fillStyle = '#0A1A35';
    ctx.font = 'bold 64px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('YOKOHAMA', 80, 130);
    ctx.font = 'bold 34px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText('TRADING & LOGISTICS CO., LTD.', 80, 178);

    // Gold divider
    ctx.fillStyle = '#C59B43';
    ctx.fillRect(80, 200, 660, 5);

    // Executive
    ctx.fillStyle = '#0A1A35';
    ctx.font = 'bold 34px "Plus Jakarta Sans", Arial, sans-serif';
    ctx.fillText(EXECUTIVE_PROFILE.fullName, 80, 260);
    ctx.fillStyle = '#334155';
    ctx.font = '24px "DM Sans", Arial, sans-serif';
    ctx.fillText(EXECUTIVE_PROFILE.title, 80, 294);

    // Contact Details
    const rows = [
      `Mobile:  ${EXECUTIVE_PROFILE.mobile}`,
      `Tel:     ${EXECUTIVE_PROFILE.tel}`,
      `Fax:     ${EXECUTIVE_PROFILE.fax}`,
      `Email:   ${EXECUTIVE_PROFILE.email}`,
      `Web:     ${EXECUTIVE_PROFILE.websiteDisplay}`,
      `Address: ${EXECUTIVE_PROFILE.postalCode} ${EXECUTIVE_PROFILE.address}`,
    ];
    ctx.fillStyle = '#0F172A';
    ctx.font = '26px "DM Sans", Arial, sans-serif';
    rows.forEach((line, index) => {
      ctx.fillText(line, 80, 368 + index * 50);
    });

    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export async function downloadBusinessCardImage(): Promise<void> {
  const filename = 'Yokohama_Trading_Logistics_Business_Card.png';
  try {
    const response = await fetch(EXECUTIVE_PROFILE.cardImagePath);
    if (response.ok) {
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      triggerDownload(blobUrl, filename, true);
      return;
    }
  } catch {
    // Fall back to canvas-rendered PNG below
  }

  const fallbackBlob = await renderFallbackCanvasCard();
  if (fallbackBlob) {
    const blobUrl = URL.createObjectURL(fallbackBlob);
    triggerDownload(blobUrl, filename, true);
  }
}
