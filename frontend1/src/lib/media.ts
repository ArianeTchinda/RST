/**
 * Centralised media imports from `src/RST_images` and `src/assets`.
 *
 * NOTE: When `src/RST_images` is later renamed to `src/assets`,
 * simply replace `@/RST_images/` with `@/assets/` in this file.
 */

// ── Studio / High-res technical visuals (src/assets) ────────────────────────
import heroDarkServer from "@/assets/hero-fire-safety.jpg";
import serviceDetection from "@/assets/service-detection.jpg";
import serviceSprinkler from "@/assets/service-sprinkler.jpg";
import serviceElectric from "@/assets/service-electric.jpg";
import serviceIntrusion from "@/assets/service-intrusion.jpg";
import techAlarmPanel from "@/assets/about-team.jpg";

// ── Extinction automatique & Gaz (Extinction_auto_FM20) ─────────────────────
import fm200Room from "@/RST_images/Extinction_auto_FM20/WhatsApp Image 2026-12-17 at 03.54.43.jpeg";
import fm200Cylinders from "@/RST_images/Extinction_auto_FM20/WhatsApp Image 2026-12-17 at 03.54.42.jpeg";
import gazArgonite from "@/RST_images/Extinction_auto_FM20/WhatsApp Image 2026-12-17 at 03.54.42 (1).jpeg";
import firePanelTech from "@/RST_images/Extinction_auto_FM20/WhatsApp Image 2026-12-17 at 03.54.44.jpeg";

// ── Extincteurs & RIA (Extincteur_et_RIA) ───────────────────────────────────
import riaInstalled from "@/RST_images/Extincteur_et_RIA/WhatsApp Image 2026-12-17 at 03.55.00 (1).jpeg";
import firePumpRoom from "@/RST_images/Extincteur_et_RIA/WhatsApp Image 2026-12-17 at 03.54.59 (2).jpeg";
import extinguishersShowroom4x3 from "@/RST_images/Extincteur_et_RIA/showroom-extincteurs-4x3.jpg";
import extinguishersCheck from "@/RST_images/Extincteur_et_RIA/WhatsApp Image 2026-12-17 at 03.54.58 (1).jpeg";

// ── Contrôle d'accès (conrole_acces) ────────────────────────────────────────
import accessBiometric4x3 from "@/RST_images/conrole_acces/controle-acces-biometrique-4x3.jpg";
import accessDoorLock from "@/RST_images/conrole_acces/WhatsApp Image 2026-12-17 at 03.54.48 (2).jpeg";
import accessInstall4x3 from "@/RST_images/conrole_acces/installation-acces-4x3.jpg";

// ── Anti-intrusion (Anti_intrusion) ─────────────────────────────────────────
import intrusionInstall from "@/RST_images/Anti_intrusion/WhatsApp Image 2026-12-17 at 03.54.52.jpeg";
import intrusionWallTech from "@/RST_images/Anti_intrusion/WhatsApp Image 2026-12-17 at 03.54.53.jpeg";

// ── Cuves industrielles (cuves) ─────────────────────────────────────────────
import cuvesBlueTank from "@/RST_images/cuves/WhatsApp Image 2026-12-17 at 03.54.45.jpeg";
import cuvesTeam4x3 from "@/RST_images/cuves/cuves-equipe-4x3.jpg";
import cuvesCleaning from "@/RST_images/cuves/WhatsApp Image 2026-12-17 at 03.54.46.jpeg";

// ── Réseau Hydraulique (reseau_Hydraulique) ─────────────────────────────────
import hydrauliquePumpStation4x3 from "@/RST_images/reseau_Hydraulique/station-pompage-4x3.jpg";
import hydrauliqueElectricalBox4x3 from "@/RST_images/reseau_Hydraulique/tableau-electrique-4x3.jpg";
import hydrauliqueHydrant from "@/RST_images/reseau_Hydraulique/WhatsApp Image 2026-12-17 at 03.55.03.jpeg";

// ── Formations & CCTV (Formations) ──────────────────────────────────────────
import formationClassroom from "@/RST_images/Formations/WhatsApp Image 2026-12-17 at 03.54.38 (2).jpeg";
import formationOutdoorGroup from "@/RST_images/Formations/WhatsApp Image 2026-12-17 at 03.54.38 (1).jpeg";
import formationEvacuation from "@/RST_images/Formations/WhatsApp Image 2026-12-17 at 03.54.34 (1).jpeg";
import cctvMonitoring from "@/RST_images/Formations/WhatsApp Image 2026-12-17 at 03.54.32.jpeg";
import cctvInstall4x3 from "@/RST_images/Formations/installation-cctv-4x3.jpg";

// ── Équipe, Locaux & Terrain (Decor_Equipe) ─────────────────────────────────
import teamShowroom from "@/RST_images/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.00.jpeg";
import teamFacade from "@/RST_images/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.01.jpeg";
import formationBoardroom from "@/RST_images/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.04.jpeg";
import formationSlides from "@/RST_images/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.05.jpeg";
import trainingLiveFire4x3 from "@/RST_images/Decor_Equipe/formation-feu-reel-4x3.jpg";
import sypesicLogo from "@/RST_images/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.16.jpeg";

export const RST_MEDIA = {
  // Heroes & Brand
  heroMain: heroDarkServer,
  heroSlides: [heroDarkServer, fm200Room, firePumpRoom, techAlarmPanel],
  teamShowroom,
  teamFacade,
  techAlarmPanel,
  sypesicLogo,

  // Sécurité Incendie & Extinction (exact match & landscape 4:3)
  serviceDetection,
  serviceSprinkler,
  firePanelTech,
  fm200Room,
  fm200Cylinders,
  gazArgonite,
  riaInstalled,
  firePumpRoom,
  extinguishersShowroom: extinguishersShowroom4x3,
  extinguishersCheck,

  // Réseau Hydraulique
  hydrauliqueHydrant,
  hydrauliquePumpStation: hydrauliquePumpStation4x3,
  hydrauliqueElectricalBox: hydrauliqueElectricalBox4x3,

  // Sécurité Électronique
  cctvMonitoring,
  cctvInstall: cctvInstall4x3,
  accessBiometric: accessBiometric4x3,
  accessDoorLock,
  accessInstall: accessInstall4x3,
  serviceIntrusion,
  intrusionInstall,
  intrusionWallTech,

  // Électricité & Cuves
  serviceElectric,
  cuvesBlueTank,
  cuvesTeam: cuvesTeam4x3,
  cuvesCleaning,

  // Formations
  formationClassroom,
  formationBoardroom,
  formationSlides,
  formationOutdoorGroup,
  formationEvacuation,
  trainingLiveFire: trainingLiveFire4x3,
} as const;
