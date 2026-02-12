import { Optimization, PCSpecs, OptimizationLevel } from '@/types/pc-specs';

export const optimizations: Optimization[] = [
  // ============================================
  // GENERAL WINDOWS OPTIMIZATIONS
  // ============================================
  {
    id: 'windows-update',
    title: 'Mise à jour Windows et pilotes',
    description: 'Assurez-vous que Windows et vos pilotes sont à jour pour bénéficier des dernières optimisations.',
    level: 'basic',
    category: 'system',
    steps: [
      'Ouvrir Paramètres > Windows Update',
      'Cliquer sur "Rechercher des mises à jour"',
      'Installer toutes les mises à jour disponibles',
      'Dans Options avancées > Mises à jour facultatives, installer les pilotes recommandés'
    ],
    applicable: () => true
  },
  {
    id: 'power-mode',
    title: 'Mode d\'alimentation Performance',
    description: 'Maximisez les performances de votre CPU, GPU et disque en activant le mode haute performance.',
    level: 'basic',
    category: 'system',
    steps: [
      'Ouvrir Paramètres > Système > Alimentation et batterie',
      'Sous "Mode d\'alimentation", sélectionner "Performance optimale" ou "Haute performance"'
    ],
    applicable: () => true
  },
  {
    id: 'visual-effects',
    title: 'Désactiver les effets visuels',
    description: 'Réduisez l\'utilisation CPU/GPU en désactivant les effets d\'interface Windows.',
    level: 'basic',
    category: 'system',
    steps: [
      'Appuyer sur Win + R, taper "sysdm.cpl" puis Entrée',
      'Aller dans l\'onglet "Avancé"',
      'Cliquer sur "Paramètres" dans la section Performances',
      'Choisir "Ajuster pour obtenir les meilleures performances"'
    ],
    applicable: () => true
  },
  {
    id: 'startup-programs',
    title: 'Gestion des programmes au démarrage',
    description: 'Limitez les processus inutiles qui consomment CPU et RAM au démarrage.',
    level: 'basic',
    category: 'system',
    steps: [
      'Ouvrir le Gestionnaire des tâches (Ctrl + Shift + Esc)',
      'Aller dans l\'onglet "Démarrage"',
      'Désactiver les applications non nécessaires en cliquant droit > Désactiver'
    ],
    applicable: () => true
  },
  {
    id: 'disk-cleanup',
    title: 'Nettoyage de disque',
    description: 'Libérez de l\'espace disque et améliorez les performances en supprimant les fichiers temporaires.',
    level: 'basic',
    category: 'maintenance',
    steps: [
      'Rechercher "Nettoyage de disque" dans le menu Démarrer',
      'Sélectionner le disque principal (généralement C:)',
      'Cocher les fichiers temporaires, cache, etc.',
      'Cliquer sur "OK" puis "Supprimer les fichiers"'
    ],
    applicable: () => true
  },
  {
    id: 'game-mode',
    title: 'Mode Jeu Windows',
    description: 'Activez le Mode Jeu pour prioriser les ressources système vers vos jeux.',
    level: 'basic',
    category: 'gaming',
    steps: [
      'Ouvrir Paramètres > Jeux > Mode Jeu',
      'Activer "Mode Jeu"',
      'Cela réduit les notifications et priorise les ressources GPU/CPU pour les jeux'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'gaming'
  },
  {
    id: 'disable-game-bar',
    title: 'Désactiver Xbox Game Bar',
    description: 'Réduisez l\'overhead système en désactivant la Game Bar si vous ne l\'utilisez pas.',
    level: 'basic',
    category: 'gaming',
    steps: [
      'Ouvrir Paramètres > Jeux > Xbox Game Bar',
      'Désactiver "Activer Xbox Game Bar"',
      'Aller dans Captures et désactiver "Enregistrer en arrière-plan"'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'gaming'
  },
  {
    id: 'hags-hardware-scheduling',
    title: 'Planification GPU accélérée par le matériel (HAGS)',
    description: 'Activez HAGS pour réduire la latence et améliorer les performances GPU.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir Paramètres > Système > Affichage',
      'Cliquer sur "Paramètres graphiques"',
      'Activer "Planification GPU accélérée par le matériel"',
      'Redémarrer le PC pour appliquer les changements'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType !== 'integrated'
  },

  // ============================================
  // NVIDIA GPU OPTIMIZATIONS
  // ============================================
  {
    id: 'nvidia-control-panel',
    title: 'Panneau de configuration NVIDIA - Performance',
    description: 'Optimisez les paramètres 3D pour maximiser les performances en jeu.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Clic droit sur le Bureau > Panneau de configuration NVIDIA',
      'Aller dans "Gérer les paramètres 3D"',
      'Mode de gestion de l\'alimentation → Préférer Performances maximales',
      'Anti-aliasing → Désactivé (pour plus de FPS)',
      'Filtrage anisotrope → Performance',
      'Synchronisation verticale → Désactivé (si pas de tearing)',
      'Qualité du filtrage de texture → Haute performance',
      'Cliquer sur Appliquer'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia'
  },
  {
    id: 'nvidia-low-latency',
    title: 'NVIDIA Low Latency Mode',
    description: 'Réduisez la latence d\'entrée pour une meilleure réactivité en jeu.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir le Panneau de configuration NVIDIA',
      'Gérer les paramètres 3D > Mode Low Latency',
      'Régler sur "Ultra" pour la latence minimale',
      'Ou "Activé" pour un bon compromis',
      'Appliquer les changements'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'gaming'
  },
  {
    id: 'nvidia-reflex',
    title: 'NVIDIA Reflex',
    description: 'Activez Reflex dans les jeux compatibles pour une latence ultra-basse.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Dans les paramètres du jeu, chercher l\'option NVIDIA Reflex',
      'Activer "Reflex Low Latency" ou "On + Boost"',
      'Le mode Boost maintient le GPU à haute fréquence même en charge légère',
      'Jeux compatibles: Valorant, Fortnite, Apex Legends, Warzone, etc.'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'gaming'
  },
  {
    id: 'nvidia-image-scaling',
    title: 'NVIDIA Image Scaling (NIS)',
    description: 'Upscaling intelligent pour gagner des FPS tout en gardant une bonne qualité d\'image.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir le Panneau de configuration NVIDIA',
      'Aller dans "Gérer les paramètres 3D"',
      'Activer "Image Scaling"',
      'Choisir le pourcentage de sharpening (50-70% recommandé)',
      'Dans le jeu, réduire la résolution pour plus de FPS'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'gaming'
  },
  {
    id: 'nvidia-dlss',
    title: 'NVIDIA DLSS',
    description: 'Utilisez DLSS dans les jeux compatibles pour doubler vos FPS avec l\'IA.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Vérifier que votre GPU est RTX (2000, 3000, 4000 series)',
      'Dans les paramètres graphiques du jeu, chercher "DLSS"',
      'Activer DLSS en mode "Quality" pour un bon compromis',
      'Ou "Performance" pour plus de FPS',
      'DLSS 3 (RTX 4000) inclut le Frame Generation pour encore plus de FPS'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'gaming'
  },
  {
    id: 'nvidia-driver-clean',
    title: 'Installation propre pilotes NVIDIA',
    description: 'Réinstallez proprement vos pilotes NVIDIA pour corriger les problèmes de performance.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Télécharger DDU (Display Driver Uninstaller)',
      'Redémarrer en Mode Sans Échec',
      'Lancer DDU et sélectionner "Clean and restart"',
      'Télécharger les derniers pilotes NVIDIA depuis le site officiel',
      'Installer les nouveaux pilotes avec "Installation propre" cochée'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia'
  },
  {
    id: 'nvidia-overclock',
    title: 'Overclocking GPU NVIDIA (MSI Afterburner)',
    description: 'Augmentez les performances de votre carte graphique NVIDIA.',
    level: 'expert',
    category: 'gpu',
    warning: 'L\'overclocking peut endommager votre matériel si mal configuré. Surveillez les températures.',
    steps: [
      'Télécharger et installer MSI Afterburner',
      'Augmenter le Power Limit à 100-110%',
      'Augmenter le Core Clock par petits incréments (+15-30 MHz)',
      'Augmenter le Memory Clock par incréments similaires (+100-200 MHz)',
      'Exécuter un benchmark (FurMark/3DMark) pour vérifier la stabilité',
      'Si crash ou artefacts, réduire les valeurs'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia'
  },
  {
    id: 'nvidia-undervolt',
    title: 'Undervolting GPU NVIDIA',
    description: 'Réduisez les températures et le bruit tout en maintenant les performances.',
    level: 'expert',
    category: 'gpu',
    steps: [
      'Ouvrir MSI Afterburner',
      'Ouvrir le Curve Editor (Ctrl + F)',
      'Trouver la fréquence maximale stable de votre GPU',
      'Réduire la tension de 50-100mV tout en maintenant cette fréquence',
      'Appliquer et tester la stabilité dans un jeu',
      'Vérifier les températures pendant le test'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia'
  },
  {
    id: 'nvidia-fan-curve',
    title: 'Courbe de ventilation personnalisée NVIDIA',
    description: 'Optimisez le refroidissement de votre GPU pour de meilleures performances.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir MSI Afterburner',
      'Aller dans les paramètres (icône engrenage)',
      'Onglet "Ventilateur" > Activer "Contrôle utilisateur du ventilateur"',
      'Créer une courbe plus agressive: 50% à 50°C, 80% à 70°C, 100% à 80°C',
      'Cela maintient le GPU plus frais pour des performances constantes'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia'
  },
  {
    id: 'nvenc-encoding',
    title: 'Encodage NVENC (Streaming)',
    description: 'Utilisez l\'encodeur matériel NVIDIA pour un streaming sans impact sur les FPS.',
    level: 'advanced',
    category: 'streaming',
    steps: [
      'Dans OBS Studio, aller dans Paramètres > Sortie',
      'Mode de sortie: Avancé',
      'Onglet Streaming > Encodeur: "NVIDIA NVENC H.264" ou "NVENC HEVC"',
      'Contrôle du débit: CBR à 6000-8000 Kbps pour Twitch',
      'Préréglage: "Quality" ou "Max Quality"',
      'Profile: "High"',
      'Look-ahead et Psycho Visual Tuning: Activés'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'streaming'
  },
  {
    id: 'nvidia-broadcast',
    title: 'NVIDIA Broadcast',
    description: 'Utilisez l\'IA NVIDIA pour améliorer votre audio/vidéo en streaming.',
    level: 'advanced',
    category: 'streaming',
    steps: [
      'Télécharger NVIDIA Broadcast (GPU RTX requis)',
      'Activer "Noise Removal" pour supprimer le bruit de fond',
      'Activer "Room Echo Removal" pour enlever l\'écho',
      'Utiliser "Virtual Background" ou "Background Blur"',
      'Dans OBS, sélectionner "NVIDIA Broadcast" comme source audio/vidéo'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'streaming'
  },
  {
    id: 'nvidia-shadowplay',
    title: 'ShadowPlay pour l\'enregistrement',
    description: 'Enregistrez vos sessions de jeu avec un impact minimal sur les performances.',
    level: 'basic',
    category: 'streaming',
    steps: [
      'Ouvrir GeForce Experience',
      'Activer l\'overlay en jeu (Alt + Z)',
      'Configurer ShadowPlay pour enregistrement instantané',
      'Réglez la qualité sur "Élevé" et le débit à 50-100 Mbps',
      'Utilisez "Instant Replay" pour sauvegarder les dernières minutes'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'streaming'
  },
  {
    id: 'nvidia-studio-drivers',
    title: 'NVIDIA Studio Drivers',
    description: 'Installez les pilotes Studio pour une stabilité optimale en création de contenu.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir GeForce Experience',
      'Aller dans Paramètres > Pilotes',
      'Sélectionner "Studio Driver" au lieu de "Game Ready"',
      'Télécharger et installer le pilote',
      'Ces pilotes sont optimisés pour Adobe, DaVinci Resolve, Blender, etc.'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'work'
  },
  {
    id: 'nvidia-cuda-optimization',
    title: 'Optimisation CUDA pour le travail',
    description: 'Configurez CUDA pour accélérer les applications professionnelles.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Installer CUDA Toolkit depuis le site NVIDIA',
      'Vérifier que vos applications utilisent CUDA (Premiere Pro, After Effects, etc.)',
      'Dans Premiere Pro: Projet > Paramètres > Rendu: "CUDA"',
      'Dans Blender: Préférences > Système > Périphérique de rendu: "CUDA" ou "OptiX"',
      'Dans DaVinci Resolve: Préférences > Mémoire et GPU > GPU: votre carte NVIDIA'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'work'
  },

  // ============================================
  // AMD GPU OPTIMIZATIONS
  // ============================================
  {
    id: 'amd-radeon-software',
    title: 'AMD Radeon Software - Performance',
    description: 'Optimisez les performances de votre carte graphique AMD.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir AMD Radeon Software (clic droit bureau)',
      'Aller dans Performance > Tuning',
      'Activer "GPU Tuning" et choisir "Manual"',
      'Augmenter GPU Clock et Memory Clock légèrement',
      'Augmenter Power Limit de 10-15%',
      'Tester la stabilité dans un jeu'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd'
  },
  {
    id: 'amd-anti-lag',
    title: 'AMD Radeon Anti-Lag',
    description: 'Réduisez la latence d\'entrée pour une meilleure réactivité en jeu.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir AMD Radeon Software',
      'Aller dans Gaming > Graphics',
      'Activer "Radeon Anti-Lag"',
      'Pour les GPU RDNA3, activer "Anti-Lag+" pour encore moins de latence',
      'Appliquer les changements'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'gaming'
  },
  {
    id: 'amd-boost',
    title: 'AMD Radeon Boost',
    description: 'Augmentez dynamiquement les FPS pendant les mouvements rapides.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir AMD Radeon Software',
      'Aller dans Gaming > Graphics',
      'Activer "Radeon Boost"',
      'Définir la résolution minimum (60-90% recommandé)',
      'La résolution baisse dynamiquement pendant les mouvements pour plus de FPS'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'gaming'
  },
  {
    id: 'amd-fsr',
    title: 'AMD FidelityFX Super Resolution (FSR)',
    description: 'Utilisez FSR pour gagner des FPS tout en gardant une bonne qualité d\'image.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Dans les paramètres graphiques du jeu, chercher "FSR" ou "AMD FidelityFX"',
      'Activer FSR en mode "Quality" pour un bon compromis',
      'Ou "Balanced" pour plus de FPS',
      'FSR 2.0+ offre une meilleure qualité que FSR 1.0',
      'FSR fonctionne aussi sur les GPU NVIDIA!'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'gaming'
  },
  {
    id: 'amd-rsr',
    title: 'AMD Radeon Super Resolution (RSR)',
    description: 'Upscaling au niveau pilote pour tous les jeux.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir AMD Radeon Software',
      'Aller dans Gaming > Graphics',
      'Activer "Radeon Super Resolution"',
      'Dans le jeu, réduire la résolution (1080p au lieu de 1440p par exemple)',
      'Jouer en mode Plein écran exclusif (obligatoire)',
      'RSR appliquera l\'upscaling automatiquement'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'gaming'
  },
  {
    id: 'amd-image-sharpening',
    title: 'AMD Radeon Image Sharpening',
    description: 'Améliorez la netteté d\'image, surtout utile avec l\'upscaling.',
    level: 'basic',
    category: 'gpu',
    steps: [
      'Ouvrir AMD Radeon Software',
      'Aller dans Gaming > Graphics',
      'Activer "Radeon Image Sharpening"',
      'Régler l\'intensité à 50-80%',
      'Particulièrement efficace combiné avec FSR ou RSR'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'gaming'
  },
  {
    id: 'amd-driver-clean',
    title: 'Installation propre pilotes AMD',
    description: 'Réinstallez proprement vos pilotes AMD pour corriger les problèmes de performance.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Télécharger DDU (Display Driver Uninstaller)',
      'Redémarrer en Mode Sans Échec',
      'Lancer DDU et sélectionner AMD, puis "Clean and restart"',
      'Télécharger les derniers pilotes AMD depuis amd.com',
      'Installer avec l\'option "Factory Reset" cochée'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd'
  },
  {
    id: 'amd-gpu-undervolt',
    title: 'Undervolting GPU AMD',
    description: 'Réduisez la consommation et les températures de votre GPU AMD.',
    level: 'expert',
    category: 'gpu',
    steps: [
      'Dans AMD Radeon Software, aller dans Performance > Tuning',
      'Activer GPU Tuning en mode Manuel',
      'Réduire la tension (Voltage) de 50-100mV',
      'Garder les mêmes fréquences ou les augmenter légèrement',
      'Tester dans un jeu pour vérifier la stabilité',
      'Surveiller les températures pendant le test'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd'
  },
  {
    id: 'amd-fan-curve',
    title: 'Courbe de ventilation personnalisée AMD',
    description: 'Optimisez le refroidissement de votre GPU AMD.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir AMD Radeon Software',
      'Aller dans Performance > Tuning',
      'Section Fan Tuning > Activer "Advanced Control"',
      'Créer une courbe personnalisée plus agressive',
      'Exemple: 40% à 40°C, 60% à 60°C, 90% à 80°C',
      'Augmenter la vitesse minimum si nécessaire'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd'
  },
  {
    id: 'amd-amf-encoding',
    title: 'Encodage AMF (Streaming)',
    description: 'Utilisez l\'encodeur matériel AMD pour un streaming optimisé.',
    level: 'advanced',
    category: 'streaming',
    steps: [
      'Dans OBS Studio, aller dans Paramètres > Sortie',
      'Mode de sortie: Avancé',
      'Onglet Streaming > Encodeur: "AMD HW H.264" ou "AMD HW H.265"',
      'Contrôle du débit: CBR à 6000-8000 Kbps pour Twitch',
      'Préréglage: "Quality"',
      'Profile: "High"'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'streaming'
  },
  {
    id: 'amd-relive',
    title: 'AMD ReLive pour l\'enregistrement',
    description: 'Enregistrez vos sessions de jeu avec AMD ReLive.',
    level: 'basic',
    category: 'streaming',
    steps: [
      'Ouvrir AMD Radeon Software',
      'Aller dans la section Recording & Streaming',
      'Activer "ReLive"',
      'Configurer le raccourci (Ctrl + Shift + R par défaut)',
      'Régler la qualité sur 50-100 Mbps pour les enregistrements',
      'Activer "Instant Replay" pour sauvegarder les dernières minutes'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'streaming'
  },
  {
    id: 'amd-pro-drivers',
    title: 'AMD Pro Drivers pour le travail',
    description: 'Installez les pilotes Pro pour une meilleure stabilité en applications professionnelles.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Aller sur amd.com/support',
      'Télécharger "Pro Edition" au lieu de "Recommended"',
      'Ces pilotes sont certifiés pour les applications CAO, rendu 3D, etc.',
      'Offrent une meilleure stabilité mais performances gaming légèrement inférieures'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'work'
  },
  {
    id: 'amd-opencl-optimization',
    title: 'Optimisation OpenCL pour le travail',
    description: 'Configurez OpenCL pour accélérer les applications professionnelles AMD.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Vérifier que OpenCL est activé dans AMD Radeon Software',
      'Dans Premiere Pro: Projet > Paramètres > Rendu: "OpenCL"',
      'Dans Blender: Préférences > Système > Périphérique de rendu: "OpenCL" ou "HIP"',
      'Dans DaVinci Resolve: Préférences > Mémoire et GPU > GPU: votre carte AMD',
      'HIP offre de meilleures performances que OpenCL sur les GPU récents'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'amd' && specs.profile === 'work'
  },

  // ============================================
  // INTEL GPU OPTIMIZATIONS
  // ============================================
  {
    id: 'intel-igpu-settings',
    title: 'Intel Graphics Command Center',
    description: 'Optimisez les performances graphiques intégrées Intel.',
    level: 'basic',
    category: 'gpu',
    steps: [
      'Installer Intel Graphics Command Center depuis le Microsoft Store',
      'Ouvrir l\'application',
      'Aller dans Système > Power',
      'Sélectionner "Maximum Performance"',
      'Dans Gaming, activer "Game Mode" si disponible'
    ],
    applicable: (specs: PCSpecs) => specs.cpuBrand === 'intel' && specs.gpuType === 'integrated'
  },
  {
    id: 'intel-arc-control',
    title: 'Intel Arc Control (GPU Arc)',
    description: 'Optimisez votre GPU Intel Arc pour le gaming.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Télécharger Intel Arc Control depuis le Microsoft Store',
      'Aller dans Performance > Tuning',
      'Activer "GPU Overclock" pour plus de performance',
      'Augmenter Power Limit de 10-20%',
      'Activer "Hyper Encode" pour le streaming',
      'Activer XeSS dans les jeux compatibles pour l\'upscaling IA'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'intel'
  },
  {
    id: 'intel-xess',
    title: 'Intel XeSS (Upscaling IA)',
    description: 'Utilisez XeSS pour gagner des FPS avec l\'upscaling IA Intel.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Dans les jeux compatibles, chercher l\'option "XeSS" ou "Intel XeSS"',
      'Activer en mode "Quality" pour un bon compromis',
      'Ou "Balanced" pour plus de FPS',
      'XeSS fonctionne aussi sur les GPU NVIDIA et AMD!'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'gaming'
  },
  {
    id: 'intel-igpu-overclock',
    title: 'Overclocking iGPU Intel (limité)',
    description: 'Augmentez légèrement les performances de votre GPU intégré.',
    level: 'expert',
    category: 'gpu',
    warning: 'L\'overclocking peut causer de l\'instabilité. Procédez avec prudence.',
    steps: [
      'Ouvrir Intel Arc Control ou Intel XTU',
      'Aller dans "Performance Tuning" ou "GPU Overclocking"',
      'Augmenter légèrement le GPU Power Limit',
      'Tester la stabilité avec un benchmark ou un jeu',
      'Dans le BIOS, augmenter la mémoire dédiée (DVMT) à 512MB ou plus'
    ],
    applicable: (specs: PCSpecs) => specs.cpuBrand === 'intel' && specs.gpuType === 'integrated'
  },
  {
    id: 'intel-quicksync',
    title: 'Intel Quick Sync (Encodage vidéo)',
    description: 'Utilisez Quick Sync pour l\'encodage vidéo hardware Intel.',
    level: 'advanced',
    category: 'streaming',
    steps: [
      'Dans OBS Studio, aller dans Paramètres > Sortie',
      'Mode de sortie: Avancé',
      'Encodeur: "QuickSync H.264" ou "QuickSync HEVC"',
      'Cela utilise l\'iGPU Intel pour encoder, libérant le GPU dédié',
      'Particulièrement utile si vous avez un CPU Intel + GPU dédié'
    ],
    applicable: (specs: PCSpecs) => specs.cpuBrand === 'intel' && specs.profile === 'streaming'
  },

  // ============================================
  // AMD APU OPTIMIZATIONS
  // ============================================
  {
    id: 'amd-apu-settings',
    title: 'Optimisation APU AMD',
    description: 'Améliorez les performances graphiques de votre APU AMD.',
    level: 'advanced',
    category: 'gpu',
    steps: [
      'Ouvrir AMD Adrenalin Software',
      'Activer Performance Tuning',
      'Augmenter GPU Clock par petits incréments (+50-100 MHz)',
      'Dans le BIOS, augmenter la mémoire dédiée (UMA/DVMT) à 4-8GB',
      'Activer XMP/EXPO pour la RAM (la vitesse RAM affecte beaucoup les APU)'
    ],
    applicable: (specs: PCSpecs) => specs.cpuBrand === 'amd' && specs.gpuType === 'integrated'
  },
  {
    id: 'amd-apu-ram-speed',
    title: 'Optimisation RAM pour APU AMD',
    description: 'Les APU AMD bénéficient énormément d\'une RAM rapide.',
    level: 'advanced',
    category: 'ram',
    steps: [
      'Dans le BIOS, activer XMP/EXPO/DOCP',
      'Si possible, utiliser de la RAM DDR4-3200+ ou DDR5-5600+',
      'Activer le Dual Channel (2 barrettes minimum)',
      'Réduire les timings si votre RAM le permet',
      'La bande passante mémoire est critique pour les APU'
    ],
    applicable: (specs: PCSpecs) => specs.cpuBrand === 'amd' && specs.gpuType === 'integrated'
  },

  // ============================================
  // RAM OPTIMIZATIONS
  // ============================================
  {
    id: 'xmp-profile',
    title: 'Activer XMP/EXPO/DOCP',
    description: 'Activez le profil mémoire optimisé pour atteindre les fréquences nominales de votre RAM.',
    level: 'advanced',
    category: 'ram',
    warning: 'Nécessite un redémarrage. En cas d\'instabilité, réinitialisez le BIOS.',
    steps: [
      'Redémarrer et entrer dans le BIOS (généralement F2, Del ou F12)',
      'Chercher l\'option XMP (Intel) ou EXPO/DOCP (AMD)',
      'Activer le profil XMP/EXPO Profile 1',
      'Sauvegarder et quitter le BIOS',
      'Vérifier la fréquence RAM dans le Gestionnaire des tâches > Performance > Mémoire'
    ],
    applicable: (specs: PCSpecs) => specs.ramAmount >= 8
  },
  {
    id: 'ram-dual-channel',
    title: 'Vérifier le Dual Channel',
    description: 'Assurez-vous que votre RAM fonctionne en Dual Channel pour doubler la bande passante.',
    level: 'basic',
    category: 'ram',
    steps: [
      'Ouvrir CPU-Z ou HWiNFO',
      'Vérifier l\'onglet Memory > Channel: "Dual"',
      'Si "Single", réorganisez vos barrettes sur les bons slots',
      'Généralement: slots 2 et 4 (A2 et B2) pour 2 barrettes',
      'Consultez le manuel de votre carte mère'
    ],
    applicable: (specs: PCSpecs) => specs.ramAmount >= 8
  },

  // ============================================
  // CPU OPTIMIZATIONS
  // ============================================
  {
    id: 'amd-ryzen-master',
    title: 'AMD Ryzen Master - PBO',
    description: 'Activez Precision Boost Overdrive pour des performances CPU automatiquement optimisées.',
    level: 'advanced',
    category: 'cpu',
    steps: [
      'Télécharger et installer AMD Ryzen Master',
      'Activer Precision Boost Overdrive (PBO)',
      'Optionnel: Ajuster Curve Optimizer pour un undervolt CPU (-15 à -30)',
      'Tester la stabilité avec Cinebench ou OCCT',
      'PBO permet au CPU de boost plus haut automatiquement'
    ],
    applicable: (specs: PCSpecs) => specs.cpuBrand === 'amd'
  },
  {
    id: 'intel-xtu',
    title: 'Intel XTU - Overclocking',
    description: 'Optimisez les performances de votre CPU Intel avec Intel XTU.',
    level: 'expert',
    category: 'cpu',
    warning: 'L\'overclocking nécessite un CPU déverrouillé (suffixe K) et un bon refroidissement.',
    steps: [
      'Télécharger Intel Extreme Tuning Utility (XTU)',
      'Augmenter le Power Limit (PL1/PL2) pour éviter le throttling',
      'Augmenter le All-Core Ratio par incréments de 1',
      'Tester la stabilité avec Cinebench ou Prime95',
      'Surveiller les températures (max 90°C recommandé)'
    ],
    applicable: (specs: PCSpecs) => specs.cpuBrand === 'intel'
  },
  {
    id: 'cpu-affinity-gaming',
    title: 'Affinité CPU pour les jeux',
    description: 'Assignez les cœurs CPU optimaux à vos jeux pour de meilleures performances.',
    level: 'expert',
    category: 'cpu',
    steps: [
      'Lancer le jeu et ouvrir le Gestionnaire des tâches',
      'Onglet Détails, clic droit sur le jeu > Définir l\'affinité',
      'Pour les jeux: utiliser les P-cores (Intel) ou CCD0 (AMD)',
      'Éviter les E-cores sur Intel pour certains jeux',
      'Outil recommandé: Process Lasso pour automatiser'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'gaming'
  },

  // ============================================
  // BIOS OPTIMIZATIONS
  // ============================================
  {
    id: 'resizable-bar',
    title: 'Smart Access Memory / Resizable BAR',
    description: 'Améliorez la communication CPU-GPU pour de meilleures performances en jeu.',
    level: 'advanced',
    category: 'bios',
    steps: [
      'Entrer dans le BIOS',
      'Chercher l\'option "Resizable BAR" ou "Smart Access Memory"',
      'Activer l\'option (peut nécessiter d\'activer "Above 4G Decoding")',
      'Sauvegarder et redémarrer',
      'Vérifier l\'activation dans le logiciel GPU (NVIDIA/AMD/Intel)'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType !== 'integrated'
  },

  // ============================================
  // STREAMING OPTIMIZATIONS
  // ============================================
  {
    id: 'obs-optimization',
    title: 'Optimisation OBS Studio',
    description: 'Configurez OBS pour un streaming optimal sans lag.',
    level: 'advanced',
    category: 'streaming',
    steps: [
      'Paramètres > Sortie > Mode de sortie: Avancé',
      'Utiliser l\'encodeur matériel (NVENC/AMF/QuickSync)',
      'Paramètres > Vidéo: Résolution de base = moniteur, sortie = 1080p',
      'FPS: 60 pour le gaming, 30 pour le contenu statique',
      'Paramètres > Avancé: Priorité du processus: Haute',
      'Activer "Nouvelle technologie de source de capture de jeu"'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'streaming'
  },
  {
    id: 'network-streaming',
    title: 'Optimisation réseau pour le streaming',
    description: 'Configurez votre réseau pour un streaming stable.',
    level: 'advanced',
    category: 'streaming',
    steps: [
      'Utiliser une connexion Ethernet filaire si possible',
      'Désactiver "Nagle\'s Algorithm" dans le registre',
      'Configurer QoS sur votre routeur pour prioriser le streaming',
      'Vérifier votre débit upload (minimum 6-8 Mbps pour 1080p60)',
      'Fermer les applications gourmandes en bande passante'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'streaming'
  },
  {
    id: 'dual-pc-streaming',
    title: 'Configuration Dual PC Streaming',
    description: 'Utilisez un second PC pour encoder le stream (configuration avancée).',
    level: 'expert',
    category: 'streaming',
    steps: [
      'PC Gaming: installer NDI Tools ou capture card',
      'PC Streaming: recevoir le flux via NDI ou capture card',
      'Le PC Gaming garde 100% de sa puissance pour le jeu',
      'Le PC Streaming encode avec CPU (x264) pour la meilleure qualité',
      'Connexion: Ethernet direct ou switch réseau 1Gbps minimum'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'streaming'
  },

  // ============================================
  // WORK/PRODUCTIVITY OPTIMIZATIONS
  // ============================================
  {
    id: 'virtual-memory',
    title: 'Configuration mémoire virtuelle',
    description: 'Optimisez le fichier d\'échange pour le travail intensif.',
    level: 'advanced',
    category: 'work',
    steps: [
      'Win + R > sysdm.cpl > Avancé > Paramètres (Performance)',
      'Onglet Avancé > Modifier (Mémoire virtuelle)',
      'Décocher "Gestion automatique"',
      'Taille personnalisée: 1.5x - 2x votre RAM',
      'Placer sur le SSD le plus rapide',
      'Redémarrer pour appliquer'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'work'
  },
  {
    id: 'gpu-render-priority',
    title: 'Priorité GPU pour le rendu',
    description: 'Configurez Windows pour prioriser le GPU dans les applications de rendu.',
    level: 'advanced',
    category: 'work',
    steps: [
      'Paramètres > Système > Affichage > Paramètres graphiques',
      'Ajouter vos applications de rendu (Blender, Premiere, etc.)',
      'Définir sur "Haute performance"',
      'Cela force l\'utilisation du GPU dédié',
      'Particulièrement utile sur les laptops avec GPU hybride'
    ],
    applicable: (specs: PCSpecs) => specs.profile === 'work' && specs.gpuType !== 'integrated'
  },
  {
    id: 'gpu-compute-mode',
    title: 'Mode Compute GPU (NVIDIA)',
    description: 'Optimisez votre GPU NVIDIA pour les calculs plutôt que le gaming.',
    level: 'advanced',
    category: 'work',
    steps: [
      'Panneau de configuration NVIDIA',
      'Gérer les paramètres 3D > CUDA - GPUs',
      'Sélectionner votre GPU principal',
      'Mode de gestion: "Compute" ou "Auto"',
      'Optimise les performances pour le rendu 3D et le calcul'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType === 'nvidia' && specs.profile === 'work'
  },

  // ============================================
  // MAINTENANCE
  // ============================================
  {
    id: 'thermal-paste',
    title: 'Remplacement pâte thermique',
    description: 'Améliorez le refroidissement de votre CPU/GPU en remplaçant la pâte thermique.',
    level: 'expert',
    category: 'maintenance',
    warning: 'Opération délicate. Suivez un tutoriel vidéo et procédez avec précaution.',
    steps: [
      'Éteindre le PC et le débrancher',
      'Retirer le ventirad du CPU',
      'Nettoyer l\'ancienne pâte avec de l\'alcool isopropylique',
      'Appliquer une petite quantité de nouvelle pâte thermique',
      'Remonter le ventirad',
      'Vérifier les températures après remontage'
    ],
    applicable: () => true
  },
  {
    id: 'dust-cleaning',
    title: 'Nettoyage poussière',
    description: 'Améliorez le flux d\'air et réduisez les températures en nettoyant votre PC.',
    level: 'basic',
    category: 'maintenance',
    steps: [
      'Éteindre le PC et le débrancher',
      'Ouvrir le boîtier',
      'Utiliser de l\'air comprimé pour nettoyer les ventilateurs et radiateurs',
      'Nettoyer les filtres à poussière si présents',
      'Réorganiser les câbles pour un meilleur flux d\'air'
    ],
    applicable: () => true
  },
  {
    id: 'gpu-thermal-pads',
    title: 'Remplacement thermal pads GPU',
    description: 'Améliorez le refroidissement de la VRAM de votre GPU.',
    level: 'expert',
    category: 'maintenance',
    warning: 'Ouvrir votre GPU annule la garantie. Procédez avec précaution.',
    steps: [
      'Rechercher l\'épaisseur des thermal pads pour votre modèle de GPU',
      'Acheter des thermal pads de qualité (Gelid, Thermalright, etc.)',
      'Démonter le backplate et le système de refroidissement',
      'Remplacer les pads sur les modules VRAM et VRM',
      'Remonter et vérifier les températures'
    ],
    applicable: (specs: PCSpecs) => specs.gpuType !== 'integrated'
  }
];

export const getOptimizationsForSpecs = (specs: PCSpecs): Optimization[] => {
  return optimizations.filter(opt => opt.applicable(specs));
};

export const getOptimizationsByLevel = (opts: Optimization[], level: OptimizationLevel): Optimization[] => {
  return opts.filter(opt => opt.level === level);
};

export const getOptimizationsByCategory = (opts: Optimization[], category: string): Optimization[] => {
  return opts.filter(opt => opt.category === category);
};
