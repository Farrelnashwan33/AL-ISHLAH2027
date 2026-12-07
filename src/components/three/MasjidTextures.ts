import * as THREE from "three";

export interface MasjidPbrTextures {
  graniteMap: THREE.CanvasTexture;
  graniteBump: THREE.CanvasTexture;
  rosterMap: THREE.CanvasTexture;
  rosterBump: THREE.CanvasTexture;
  courtyardMap: THREE.CanvasTexture;
  portalSignMap: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Generates high-DPI procedural PBR textures tailored specifically to the
 * real Masjid Al-Ishlah Soreang Indah building materials:
 * - Veined grey polished marble/granite facade tiles with grout lines
 * - Perforated white GRC geometric Islamic 8-pointed star roster lattice + depth bump
 * - Paved Soreang neighborhood courtyard concrete blocks
 * - Metallic entrance fascia signage ("مسجد الاصلاح / MASJID AL-ISHLAH / SOREANG INDAH")
 */
export function createMasjidPbrTextures(): MasjidPbrTextures {
  // 1. Polished Grey Veined Granite (Albedo + Bump)
  const gCanvas = document.createElement("canvas");
  gCanvas.width = 512;
  gCanvas.height = 512;
  const gCtx = gCanvas.getContext("2d")!;

  const gbCanvas = document.createElement("canvas");
  gbCanvas.width = 512;
  gbCanvas.height = 512;
  const gbCtx = gbCanvas.getContext("2d")!;

  gCtx.fillStyle = "#5b6266";
  gCtx.fillRect(0, 0, 512, 512);
  gbCtx.fillStyle = "#888888";
  gbCtx.fillRect(0, 0, 512, 512);

  // Subtle tile-to-tile tonal variation (4x4 large architectural granite slabs)
  const slabSize = 128;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const shade = 86 + ((row * 7 + col * 11) % 14);
      gCtx.fillStyle = `rgb(${shade}, ${shade + 5}, ${shade + 9})`;
      gCtx.fillRect(col * slabSize, row * slabSize, slabSize, slabSize);
    }
  }

  // Organic diagonal marble/granite mineral veining (matching photo corner pier)
  for (let i = 0; i < 95; i++) {
    const x0 = ((i * 89) % 512);
    const y0 = ((i * 151) % 512);
    const len = 45 + (i % 90);
    const angle = -0.65 + ((i % 7) - 3) * 0.08;
    const isLight = i % 3 !== 0;

    gCtx.strokeStyle = isLight
      ? "rgba(225, 232, 230, 0.14)"
      : "rgba(22, 28, 26, 0.22)";
    gCtx.lineWidth = isLight ? 1.4 : 2.2;
    gCtx.beginPath();
    gCtx.moveTo(x0, y0);
    gCtx.quadraticCurveTo(
      x0 + Math.cos(angle) * len * 0.5 + ((i % 9) - 4) * 3,
      y0 + Math.sin(angle) * len * 0.5 + ((i % 5) - 2) * 3,
      x0 + Math.cos(angle) * len,
      y0 + Math.sin(angle) * len
    );
    gCtx.stroke();

    gbCtx.strokeStyle = isLight
      ? "rgba(210, 210, 210, 0.25)"
      : "rgba(50, 50, 50, 0.28)";
    gbCtx.lineWidth = 1.6;
    gbCtx.beginPath();
    gbCtx.moveTo(x0, y0);
    gbCtx.lineTo(x0 + Math.cos(angle) * len, y0 + Math.sin(angle) * len);
    gbCtx.stroke();
  }

  // Crisp granite slab grout seams
  gCtx.strokeStyle = "rgba(24, 30, 28, 0.48)";
  gCtx.lineWidth = 2;
  gbCtx.strokeStyle = "#181818";
  gbCtx.lineWidth = 3;
  for (let s = 0; s <= 512; s += slabSize) {
    gCtx.beginPath();
    gCtx.moveTo(s, 0);
    gCtx.lineTo(s, 512);
    gCtx.moveTo(0, s);
    gCtx.lineTo(512, s);
    gCtx.stroke();

    gbCtx.beginPath();
    gbCtx.moveTo(s, 0);
    gbCtx.lineTo(s, 512);
    gbCtx.moveTo(0, s);
    gbCtx.lineTo(512, s);
    gbCtx.stroke();
  }

  const graniteMap = new THREE.CanvasTexture(gCanvas);
  graniteMap.colorSpace = THREE.SRGBColorSpace;
  graniteMap.wrapS = THREE.RepeatWrapping;
  graniteMap.wrapT = THREE.RepeatWrapping;
  graniteMap.repeat.set(1.5, 2.5);
  graniteMap.anisotropy = 8;

  const graniteBump = new THREE.CanvasTexture(gbCanvas);
  graniteBump.wrapS = THREE.RepeatWrapping;
  graniteBump.wrapT = THREE.RepeatWrapping;
  graniteBump.repeat.set(1.5, 2.5);

  // 2. White Perforated Islamic Geometric GRC Roster Panel (Albedo + Deep Bump)
  const rCanvas = document.createElement("canvas");
  rCanvas.width = 1024;
  rCanvas.height = 1024;
  const rCtx = rCanvas.getContext("2d")!;

  const rbCanvas = document.createElement("canvas");
  rbCanvas.width = 1024;
  rbCanvas.height = 1024;
  const rbCtx = rbCanvas.getContext("2d")!;

  rCtx.fillStyle = "#ebeef0";
  rCtx.fillRect(0, 0, 1024, 1024);
  rbCtx.fillStyle = "#ffffff";
  rbCtx.fillRect(0, 0, 1024, 1024);

  const grid = 8;
  const cell = 1024 / grid;

  for (let gx = 0; gx < grid; gx++) {
    for (let gy = 0; gy < grid; gy++) {
      const cx = gx * cell + cell / 2;
      const cy = gy * cell + cell / 2;
      const rad = cell * 0.39;

      // Subtle architectural precast tile joint
      rCtx.strokeStyle = "#cfd6d4";
      rCtx.lineWidth = 2;
      rCtx.strokeRect(gx * cell, gy * cell, cell, cell);

      rbCtx.strokeStyle = "#a0a0a0";
      rbCtx.lineWidth = 3;
      rbCtx.strokeRect(gx * cell, gy * cell, cell, cell);

      // Draw crisp Islamic 8-pointed star & octagonal lattice apertures
      const drawMotif = (
        ctx: CanvasRenderingContext2D,
        apertureColor: string,
        ribColor: string,
        deepColor: string
      ) => {
        ctx.save();
        ctx.translate(cx, cy);

        // Outer octagon recess
        ctx.fillStyle = apertureColor;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const a = (k * Math.PI) / 4 + Math.PI / 8;
          const px = Math.cos(a) * rad;
          const py = Math.sin(a) * rad;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        // Interlocking 8-pointed Rub el Hizb stone web
        ctx.strokeStyle = ribColor;
        ctx.lineWidth = cell * 0.085;
        for (let rot = 0; rot < 2; rot++) {
          ctx.save();
          ctx.rotate((rot * Math.PI) / 4);
          const s = rad * 0.62;
          ctx.strokeRect(-s, -s, s * 2, s * 2);
          ctx.restore();
        }

        // Corner diamond connectors to neighboring tiles
        ctx.fillStyle = apertureColor;
        for (let d = 0; d < 4; d++) {
          const a = (d * Math.PI) / 2;
          ctx.save();
          ctx.translate(Math.cos(a) * (cell * 0.46), Math.sin(a) * (cell * 0.46));
          ctx.rotate(Math.PI / 4);
          ctx.fillRect(-cell * 0.085, -cell * 0.085, cell * 0.17, cell * 0.17);
          ctx.restore();
        }

        // Central floral star aperture
        ctx.fillStyle = deepColor;
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.27, 0, Math.PI * 2);
        ctx.fill();

        // Crisp inner bevel ring
        ctx.strokeStyle = ribColor;
        ctx.lineWidth = cell * 0.04;
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.34, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
      };

      drawMotif(rCtx, "#28322f", "#eef2ef", "#161d1b");
      drawMotif(rbCtx, "#1c1c1c", "#ffffff", "#050505");
    }
  }

  const rosterMap = new THREE.CanvasTexture(rCanvas);
  rosterMap.colorSpace = THREE.SRGBColorSpace;
  rosterMap.wrapS = THREE.RepeatWrapping;
  rosterMap.wrapT = THREE.RepeatWrapping;
  rosterMap.repeat.set(1.2, 2.2);
  rosterMap.anisotropy = 8;

  const rosterBump = new THREE.CanvasTexture(rbCanvas);
  rosterBump.wrapS = THREE.RepeatWrapping;
  rosterBump.wrapT = THREE.RepeatWrapping;
  rosterBump.repeat.set(1.2, 2.2);

  // 3. Courtyard Architectural Stone Paving Texture
  const cCanvas = document.createElement("canvas");
  cCanvas.width = 512;
  cCanvas.height = 512;
  const cCtx = cCanvas.getContext("2d")!;
  cCtx.fillStyle = "#26312d";
  cCtx.fillRect(0, 0, 512, 512);

  const pSize = 64;
  for (let x = 0; x < 512; x += pSize) {
    for (let y = 0; y < 512; y += pSize) {
      const v = 34 + (((x / pSize) * 5 + (y / pSize) * 3) % 9);
      cCtx.fillStyle = `rgb(${v}, ${v + 10}, ${v + 7})`;
      cCtx.fillRect(x + 1, y + 1, pSize - 2, pSize - 2);
    }
  }
  const courtyardMap = new THREE.CanvasTexture(cCanvas);
  courtyardMap.colorSpace = THREE.SRGBColorSpace;
  courtyardMap.wrapS = THREE.RepeatWrapping;
  courtyardMap.wrapT = THREE.RepeatWrapping;
  courtyardMap.repeat.set(14, 14);
  courtyardMap.anisotropy = 4;

  // 4. Main Entrance Granite Fascia Signage ("MASJID AL-ISHLAH / SOREANG INDAH")
  const sCanvas = document.createElement("canvas");
  sCanvas.width = 1024;
  sCanvas.height = 512;
  const sCtx = sCanvas.getContext("2d")!;
  sCtx.clearRect(0, 0, 1024, 512);

  // Thin metallic gold border frame
  sCtx.strokeStyle = "rgba(216, 190, 134, 0.72)";
  sCtx.lineWidth = 4;
  sCtx.strokeRect(24, 24, 976, 464);

  // Arabic calligraphy header
  sCtx.fillStyle = "#e8d29d";
  sCtx.font = "700 84px Georgia, serif";
  sCtx.textAlign = "center";
  sCtx.textBaseline = "middle";
  sCtx.fillText("مسجد الاصلاح", 512, 165);

  // Metallic silver-white main Latin lettering
  sCtx.fillStyle = "#f4f7f5";
  sCtx.font = "800 72px system-ui, -apple-system, sans-serif";
  sCtx.fillText("MASJID AL-ISHLAH", 512, 295);

  // Subtitle
  sCtx.fillStyle = "#c8a96b";
  sCtx.font = "600 36px system-ui, -apple-system, sans-serif";
  sCtx.fillText("SOREANG INDAH • BLOK J1", 512, 382);

  const portalSignMap = new THREE.CanvasTexture(sCanvas);
  portalSignMap.colorSpace = THREE.SRGBColorSpace;
  portalSignMap.anisotropy = 8;

  return {
    graniteMap,
    graniteBump,
    rosterMap,
    rosterBump,
    courtyardMap,
    portalSignMap,
    dispose: () => {
      graniteMap.dispose();
      graniteBump.dispose();
      rosterMap.dispose();
      rosterBump.dispose();
      courtyardMap.dispose();
      portalSignMap.dispose();
    },
  };
}
