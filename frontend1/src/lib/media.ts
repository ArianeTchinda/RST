/** Imports centralisés des photos réelles RST, toutes stockées dans `src/assets`. */

// ── Extinction automatique & Gaz (Extinction_auto_FM20) ─────────────────────
import fm200Room from "@/assets/Extinction_auto_FM20/WhatsApp Image 2026-12-17 at 03.54.43.jpeg";
import fm200Cylinders from "@/assets/Extinction_auto_FM20/WhatsApp Image 2026-12-17 at 03.54.42.jpeg";
import gazArgonite from "@/assets/Extinction_auto_FM20/WhatsApp Image 2026-12-17 at 03.54.42 (1).jpeg";
import firePanelTech from "@/assets/Extinction_auto_FM20/WhatsApp Image 2026-12-17 at 03.54.44.jpeg";

// ── Extincteurs & RIA (Extincteur_et_RIA) ───────────────────────────────────
import riaInstalled from "@/assets/Extincteur_et_RIA/WhatsApp Image 2026-12-17 at 03.55.00 (1).jpeg";
import firePumpRoom from "@/assets/Extincteur_et_RIA/WhatsApp Image 2026-12-17 at 03.54.59 (2).jpeg";
import extinguishersShowroom4x3 from "@/assets/Extincteur_et_RIA/showroom-extincteurs-4x3.jpg";
import extinguishersCheck from "@/assets/Extincteur_et_RIA/WhatsApp Image 2026-12-17 at 03.54.58 (1).jpeg";

// ── Contrôle d'accès (conrole_acces) ────────────────────────────────────────
import accessBiometric4x3 from "@/assets/conrole_acces/controle-acces-biometrique-4x3.jpg";
import accessDoorLock from "@/assets/conrole_acces/WhatsApp Image 2026-12-17 at 03.54.48 (2).jpeg";
import accessInstall4x3 from "@/assets/conrole_acces/installation-acces-4x3.jpg";

// ── Anti-intrusion (Anti_intrusion) ─────────────────────────────────────────
import intrusionInstall from "@/assets/Anti_intrusion/WhatsApp Image 2026-12-17 at 03.54.52.jpeg";
import intrusionWallTech from "@/assets/Anti_intrusion/WhatsApp Image 2026-12-17 at 03.54.53.jpeg";

// ── Cuves industrielles (cuves) ─────────────────────────────────────────────
import cuvesBlueTank from "@/assets/cuves/WhatsApp Image 2026-12-17 at 03.54.45.jpeg";
import cuvesTeam4x3 from "@/assets/cuves/cuves-equipe-4x3.jpg";
import cuvesCleaning from "@/assets/cuves/WhatsApp Image 2026-12-17 at 03.54.46.jpeg";

// ── Réseau Hydraulique (reseau_Hydraulique) ─────────────────────────────────
import hydrauliquePumpStation4x3 from "@/assets/reseau_Hydraulique/station-pompage-4x3.jpg";
import hydrauliqueElectricalBox4x3 from "@/assets/reseau_Hydraulique/tableau-electrique-4x3.jpg";
import hydrauliqueHydrant from "@/assets/reseau_Hydraulique/WhatsApp Image 2026-12-17 at 03.55.03.jpeg";

// ── Formations & CCTV (Formations) ──────────────────────────────────────────
import formationClassroom from "@/assets/Formations/WhatsApp Image 2026-12-17 at 03.54.38 (2).jpeg";
import formationOutdoorGroup from "@/assets/Formations/WhatsApp Image 2026-12-17 at 03.54.38 (1).jpeg";
import formationEvacuation from "@/assets/Formations/WhatsApp Image 2026-12-17 at 03.54.34 (1).jpeg";
import cctvMonitoring from "@/assets/Formations/WhatsApp Image 2026-12-17 at 03.54.32.jpeg";
import cctvInstall4x3 from "@/assets/Formations/installation-cctv-4x3.jpg";

// ── Équipe, Locaux & Terrain (Decor_Equipe) ─────────────────────────────────
import teamShowroom from "@/assets/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.00.jpeg";
import teamFacade from "@/assets/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.01.jpeg";
import formationBoardroom from "@/assets/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.04.jpeg";
import formationSlides from "@/assets/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.05.jpeg";
import trainingLiveFire4x3 from "@/assets/Decor_Equipe/formation-feu-reel-4x3.jpg";
import sypesicLogo from "@/assets/Decor_Equipe/WhatsApp Image 2026-12-17 at 03.56.16.jpeg";

export const RST_MEDIA = {
  // Heroes & Brand
  heroMain: teamFacade,
  heroSlides: [teamFacade, firePanelTech, fm200Room, hydrauliquePumpStation4x3],
  teamShowroom,
  teamFacade,
  techAlarmPanel: firePanelTech,
  sypesicLogo,

  // Sécurité Incendie & Extinction — photos d'interventions et équipements RST
  serviceDetection: firePanelTech,
  serviceSprinkler: fm200Cylinders,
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
  serviceIntrusion: intrusionInstall,
  intrusionInstall,
  intrusionWallTech,

  // Électricité & Cuves
  serviceElectric: hydrauliqueElectricalBox4x3,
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
