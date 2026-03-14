// ================================================================
//  PORTRAITS — retratos de personaje (Canvas 2D, 64×64)
//
//  Cada retrato es una función que recibe un CanvasRenderingContext2D
//  y dibuja directamente sobre él. Sin assets externos.
//
//  Para añadir un nuevo retrato:
//    1. Añade la clave y función aquí
//    2. Registra el mapeo en PORTRAIT_TITLE_MAP
// ================================================================

export const PORTRAITS = {

  char_protag: ctx => {
    // Fondo (azul uniforme)
    const gBG = ctx.createLinearGradient(0, 0, 0, 64);
    gBG.addColorStop(0, '#1e3a8a'); gBG.addColorStop(1, '#2563eb');
    ctx.fillStyle = gBG; ctx.fillRect(0, 0, 64, 64);

    // Pelo naranja (pinchos) — capa oscura primero
    ctx.fillStyle = '#c2410c';
    ctx.beginPath();
    ctx.moveTo(7,40); ctx.lineTo(12,6);  ctx.lineTo(19,22); ctx.lineTo(24,2);
    ctx.lineTo(30,18); ctx.lineTo(32,0); ctx.lineTo(34,18); ctx.lineTo(40,2);
    ctx.lineTo(45,22); ctx.lineTo(52,6); ctx.lineTo(57,40);
    ctx.fill();
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(9,40); ctx.lineTo(14,10); ctx.lineTo(20,24); ctx.lineTo(26,6);
    ctx.lineTo(30,20); ctx.lineTo(32,4); ctx.lineTo(34,20); ctx.lineTo(38,6);
    ctx.lineTo(44,24); ctx.lineTo(50,10); ctx.lineTo(55,40);
    ctx.fill();

    // Cara ovalada
    ctx.fillStyle = '#fde68a';
    ctx.beginPath(); ctx.ellipse(32, 44, 16, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.stroke();

    // Cinta en la frente
    ctx.fillStyle = '#facc15'; ctx.fillRect(16, 30, 32, 6);
    ctx.strokeStyle = '#92400e'; ctx.lineWidth = 1; ctx.strokeRect(16, 30, 32, 6);

    // Cejas inclinadas hacia dentro
    ctx.fillStyle = '#c2410c';
    ctx.beginPath(); ctx.moveTo(15,37); ctx.lineTo(27,33); ctx.lineTo(27,35); ctx.lineTo(15,39); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(49,37); ctx.lineTo(37,33); ctx.lineTo(37,35); ctx.lineTo(49,39); ctx.closePath(); ctx.fill();

    // Ojo izquierdo
    ctx.fillStyle = '#fff'; ctx.fillRect(16, 38, 13, 11);
    ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.strokeRect(16, 38, 13, 11);
    ctx.fillStyle = '#1d4ed8'; ctx.beginPath(); ctx.arc(22, 43, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';    ctx.beginPath(); ctx.arc(22, 43, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';    ctx.fillRect(20, 40, 2, 2);

    // Ojo derecho
    ctx.fillStyle = '#fff'; ctx.fillRect(35, 38, 13, 11);
    ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.strokeRect(35, 38, 13, 11);
    ctx.fillStyle = '#1d4ed8'; ctx.beginPath(); ctx.arc(41, 43, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';    ctx.beginPath(); ctx.arc(41, 43, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';    ctx.fillRect(39, 40, 2, 2);

    // Nariz
    ctx.fillStyle = '#d97706'; ctx.fillRect(30, 49, 5, 2);

    // Boca (sonrisa torcida)
    ctx.strokeStyle = '#111'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(23, 56); ctx.quadraticCurveTo(32, 60, 41, 53); ctx.stroke();

    // Uniforme en la parte inferior
    ctx.fillStyle = '#1e3a8a'; ctx.fillRect(0, 58, 64, 6);
    ctx.fillStyle = '#2563eb'; ctx.fillRect(6, 60, 52, 4);
    ctx.fillStyle = '#facc15'; ctx.fillRect(6, 62, 52, 2);
  },

  char_director: ctx => {
    // Fondo oscuro y sobrio
    const gBG = ctx.createLinearGradient(0, 0, 0, 64);
    gBG.addColorStop(0, '#0f172a'); gBG.addColorStop(1, '#1e293b');
    ctx.fillStyle = gBG; ctx.fillRect(0, 0, 64, 64);

    // Pelo plateado barrido
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.moveTo(7,38); ctx.quadraticCurveTo(5,8,20,5); ctx.lineTo(44,5); ctx.quadraticCurveTo(59,8,57,38);
    ctx.fill();
    ctx.fillStyle = '#c0cdd8';
    ctx.beginPath();
    ctx.moveTo(9,38); ctx.quadraticCurveTo(8,14,20,10); ctx.lineTo(44,10); ctx.quadraticCurveTo(56,14,55,38);
    ctx.fill();
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(11,32); ctx.quadraticCurveTo(16,14,30,11); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(53,32); ctx.quadraticCurveTo(48,14,34,11); ctx.stroke();

    // Cara (adulto)
    ctx.fillStyle = '#fde68a';
    ctx.beginPath(); ctx.ellipse(32, 42, 17, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.stroke();

    // Cejas gruesas — expresión severa
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.moveTo(13,32); ctx.lineTo(27,27); ctx.lineTo(27,30); ctx.lineTo(13,35); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(51,32); ctx.lineTo(37,27); ctx.lineTo(37,30); ctx.lineTo(51,35); ctx.closePath(); ctx.fill();

    // Ojo izquierdo
    ctx.fillStyle = '#fff'; ctx.fillRect(15, 32, 13, 9);
    ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.strokeRect(15, 32, 13, 9);
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(21, 36, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';    ctx.beginPath(); ctx.arc(21, 36, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';    ctx.fillRect(19, 33, 2, 2);

    // Ojo derecho
    ctx.fillStyle = '#fff'; ctx.fillRect(36, 32, 13, 9);
    ctx.strokeStyle = '#111'; ctx.lineWidth = 1.5; ctx.strokeRect(36, 32, 13, 9);
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(42, 36, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#111';    ctx.beginPath(); ctx.arc(42, 36, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';    ctx.fillRect(40, 33, 2, 2);

    // Nariz
    ctx.fillStyle = '#d97706'; ctx.fillRect(29, 42, 6, 3);

    // Boca seria
    ctx.strokeStyle = '#111'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(20, 51); ctx.lineTo(44, 51); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, 51); ctx.quadraticCurveTo(17, 53, 18, 55); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(44, 51); ctx.quadraticCurveTo(47, 53, 46, 55); ctx.stroke();

    // Traje oscuro + corbata
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 57, 64, 7);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath(); ctx.moveTo(22,64); ctx.lineTo(28,57); ctx.lineTo(36,57); ctx.lineTo(42,64); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath(); ctx.moveTo(30,57); ctx.lineTo(27,64); ctx.lineTo(32,61); ctx.lineTo(37,64); ctx.lineTo(34,57); ctx.closePath(); ctx.fill();
  },

  // ── Plantilla para nuevos retratos ─────────────────────────────
  // char_zabel: ctx => {
  //   // Fondo naranja
  //   ctx.fillStyle = '#7c2d12'; ctx.fillRect(0, 0, 64, 64);
  //   // ... dibujar aquí
  // },
};

// Mapeo título de diálogo → clave de retrato
// Sin modificar los datos de ningún NPC — solo añadir entradas aquí
export const PORTRAIT_TITLE_MAP = {
  'Director Steven':    'char_director',
  'Pensamiento de Luc': 'char_protag',
  'Sistema':            'char_protag',
};