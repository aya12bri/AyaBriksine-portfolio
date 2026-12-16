/* =========================================================
   MY PROJECTS
   ---------------------------------------------------------
   Every project on the website comes from this list.
   The cards on the home page AND each project's own page
   (project.html?id=...) are built from it automatically.

   ➜ TO ADD A PROJECT
     1. Copy one whole block from {  to  },
     2. paste it at the top of the list,
     3. change the text. That's it.

   Fields:
     id          short name with no spaces, used in the page link
     category    one of: "robotics", "control", "automation", "signal", "iot", "programming", "digital", "electrotechnique"
     icon        a Boxicons name (https://boxicons.com), e.g. "bx-bot"
     year        e.g. "2026"
     context     where / with whom (school, company, club…)
     github      link to the GitHub repository, or "" if not online yet
     code        true if the project has code to put on GitHub (shows a "Coming soon"
                 button until the link is added). Leave it out for projects with no
                 code: then no GitHub button is shown.
     pdf         optional PDF file to download from the project page, e.g. "report.pdf"
     slides      optional presentation shown in a "Slides" tab: { dir: "my-slides", count: 12, pdf: "...", pptx: "...", titles: [ "...", ... ] }
                 (the folder holds slide-01.jpg … and thumb-01.jpg …)
     downloads   optional list of files to download: [ { file: "script.m", icon: "bx-code-alt", label: { en: "...", fr: "..." } } ]
     demo        optional link to a video or live demo, or ""
     demoLabel   optional text for the demo button: { en: "...", fr: "..." } (default: Watch the demo)
     video       optional video file shown in a player on the project page, e.g. "robot.mp4"
                 (use "image" for its picture on the card)
     image       optional picture file for the card, e.g. "robot.jpg", or ""
     tags        tools and skills used
     title, summary, context:  { en: "...", fr: "..." }  – English and French text
     highlights  { en: [ "...", "..." ], fr: [ "...", "..." ] } – "What I did" list

   Optional extras for the project's page (leave them out if you don't need them):
     brief       overview with bilingual objective and role. Can include an intro,
                 a short outcome, and phases with bilingual titles and descriptions.
     results     { en: "...", fr: "..." }  – a short paragraph about the results
     gallery     [ "photo1.jpg", { src: "fig.png", caption: { en: "...", fr: "..." } } ] – pictures shown on the project page
                 (a plain file name or a picture with a caption)
     art         optional line-art cover when there is no photo: arm, cobot, rover, drone, chip, head, gear,
                 lidar, delta, loop, motor, tank, grafcet, dashboard, network
     illustration  true when "image" is a generic picture and not the real lab equipment (a small "Illustration" tag is shown)
     imageFit    "contain" to show the card/page picture whole on white (for figures and diagrams)
   ========================================================= */

const projectCategories = {
    robotics:    { en: 'Robotics', fr: 'Robotique', icon: 'bx-bot' },
    control:     { en: 'Automatic Control', fr: 'Automatique', icon: 'bx-slider-alt' },
    automation:  { en: 'Industrial Automation', fr: 'Automatisme', icon: 'bx-git-merge' },
    signal:      { en: 'Signal Processing', fr: 'Traitement du signal', icon: 'bx-pulse' },
    iot:         { en: 'IoT', fr: 'IoT', icon: 'bx-chip' },
    programming: { en: 'Programming', fr: 'Programmation', icon: 'bx-code-alt' },
    digital:     { en: 'Digital Transformation', fr: 'Transformation digitale', icon: 'bx-line-chart' },
    electrotechnique: { en: 'Electrical Engineering', fr: 'Électrotechnique', icon: 'bx-bolt-circle' }
};

const projects = [
    {
        id: 'idle-speed-control',
        brief: {
            objective: {
                en: "Hold a petrol engine at a steady idle speed (about 900 rpm) when loads such as the air conditioning switch on, using the air bypass section and the ignition advance.",
                fr: "Maintenir le régime de ralenti d’un moteur essence (environ 900 tr/min) malgré les charges, comme la climatisation, en agissant sur la section d’air de bypass et sur l’avance à l’allumage."
            },
            role: {
                en: "In a pair, I built and validated the engine model block by block in Simulink, identified its transfer functions, designed the two controllers and tested them on the real engine model.",
                fr: "En binôme, j’ai construit et validé le modèle du moteur bloc par bloc sous Simulink, identifié ses fonctions de transfert, réglé les deux correcteurs et les ai testés sur le modèle réel du moteur."
            },
            phases: [
                {
                    title: { en: 'Engine model, block by block', fr: 'Modèle du moteur, bloc par bloc' },
                    description: {
                        en: 'Filled in the empty Simulink blocks from the physical laws: air flow through the valve (Barré de Saint-Venant), intake manifold (ideal gas), air drawn by the engine (speed density), indicated torque, friction and rotation dynamics. Each block passed its unit test against the reference model.',
                        fr: 'Remplissage des blocs Simulink vides à partir des lois physiques : débit d’air dans la vanne (Barré de Saint-Venant), collecteur d’admission (gaz parfaits), débit aspiré (speed density), couple indiqué, frottements et dynamique de rotation. Chaque bloc a passé son test unitaire face au modèle de référence.'
                    }
                },
                {
                    title: { en: 'Full model validated', fr: 'Modèle complet validé' },
                    description: {
                        en: 'Assembled all the blocks (inputs: section and advance; output: engine speed). Our model follows the reference model: about 900 rpm at rest, 990 rpm when the section rises to 14.8 mm², and ±10 rpm for advance steps.',
                        fr: 'Assemblage de tous les blocs (entrées : section et avance ; sortie : régime). Notre modèle suit le modèle de référence : environ 900 tr/min au repos, 990 tr/min quand la section passe à 14,8 mm², et ±10 tr/min pour les créneaux d’avance.'
                    }
                },
                {
                    title: { en: 'Identification: 29 transfer functions', fr: 'Identification : 29 fonctions de transfert' },
                    description: {
                        en: 'Applied five steps per input at 750, 900 and 1000 rpm and fitted second-order models. The gains and damping change with speed, so the engine is non-linear; we chose 900 rpm, the middle of the range, for the design. Superposition was checked (4 rpm gap).',
                        fr: 'Cinq échelons par entrée à 750, 900 et 1000 tr/min, approchés par des seconds ordres. Les gains et l’amortissement changent avec le régime : le moteur est non linéaire ; nous avons retenu 900 tr/min, au milieu de la plage. Superposition vérifiée (écart de 4 tr/min).'
                    }
                },
                {
                    title: { en: 'Specifications', fr: 'Cahier des charges' },
                    description: {
                        en: 'Zero steady-state error, overshoot ≤ 5 %, response time three times faster than open loop (≈ 0.4 s), rejection of 5 and 10 N·m loads, low sensitivity to measurement noise, and a minimal action on the ignition advance.',
                        fr: 'Erreur statique nulle, dépassement ≤ 5 %, temps de réponse trois fois plus court qu’en boucle ouverte (≈ 0,4 s), rejet des charges de 5 et 10 N·m, faible sensibilité au bruit de mesure et action minimale sur l’avance.'
                    }
                },
                {
                    title: { en: 'Controller design', fr: 'Synthèse des correcteurs' },
                    description: {
                        en: 'Section: PID by pole placement (ξ = 0.7; K = 0.482, Ti = 0.211 s, Td = 0.105 s) with a pre-filter that cancels its zeros. Advance: a proportional gain K2 = −0.1, chosen by frequency decoupling, with no integrator so the torque reserve stays available.',
                        fr: 'Section : PID par placement de pôles (ξ = 0,7 ; K = 0,482, Ti = 0,211 s, Td = 0,105 s) avec un préfiltre qui compense ses zéros. Avance : gain proportionnel K2 = −0,1, choisi par découplage fréquentiel, sans intégrateur pour garder la réserve de couple.'
                    }
                },
                {
                    title: { en: 'Tests on the real engine model', fr: 'Essais sur le modèle réel du moteur' },
                    description: {
                        en: 'Step 900 → 950 rpm, then 5 and 10 N·m loads and measurement noise on the non-linear model: 4.6 % overshoot, zero error, loads rejected in under a second, and the advance moves by only ±1°.',
                        fr: 'Échelon 900 → 950 tr/min, puis charges de 5 et 10 N·m et bruit de mesure sur le modèle non linéaire : dépassement de 4,6 %, erreur nulle, charges rejetées en moins d’une seconde, et l’avance ne bouge que de ±1°.'
                    }
                },
                {
                    title: { en: 'PID against Internal Model Control', fr: 'PID face à la commande par modèle interne' },
                    description: {
                        en: 'Tuned an IMC controller to the same speed (τ = 0.09 s). It follows the set point too, but rejects loads about seven times worse, because it cancels the poorly damped engine poles instead of moving them. The PID was kept.',
                        fr: 'Réglage d’une commande IMC à la même rapidité (τ = 0,09 s). Elle suit aussi la consigne mais rejette les charges environ sept fois moins bien, car elle compense les pôles peu amortis du moteur au lieu de les déplacer. Le PID est retenu.'
                    }
                }
            ]
        },
        category: 'control',
        icon: 'bx-car',
        year: '2026',
        github: '',
        code: true,
        demo: '',
        image: 'illu-ralenti-moteur.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        pdf: 'rapport-regulation-ralenti.pdf',
        slides: {
            dir: 'ralenti-slides', count: 34, pdf: 'presentation-regulation-ralenti.pdf', pptx: 'presentation-regulation-ralenti.pptx',
            titles: ['Régulation du régime de ralenti', 'Tourner le plus lentement possible… sans jamais caler', 'Deux entrées, une sortie', '01 · Modélisation du moteur', 'Cinq étapes, du modèle au moteur réel', 'La chaîne physique, de l’air au régime', 'Chaque bloc testé seul dans Simulink', 'Le modèle complet, assemblé', 'Notre modèle suit le modèle réel', '02 · Identification', 'Un échelon, une réponse du second ordre', '29 fonctions de transfert, trois régimes', 'Bode de la section : des courbes presque confondues', 'Bode de l’avance : une résonance marquée', 'Le schéma de validation des fonctions de transfert', 'G1 colle au modèle Simulink', 'Les deux entrées ensemble : la superposition tient', 'Une fonction de transfert ne vaut qu’à son point', '03 · Cahier des charges et synthèse', 'Ce que doit faire le régulateur', 'PID par placement de pôles', 'Le préfiltre F1', 'L’avance : un simple gain, K2 = −0,1', 'Les deux boucles, sur les fonctions de transfert', '04 · Essais sur le modèle réel', 'La loi de commande, sur le moteur réel', 'Le moteur réel suit la consigne', 'Les charges sont rejetées en moins d’une seconde', 'Le régime résiste au bruit, la section s’agite', 'La commande par modèle interne (IMC)', 'L’IMC implanté sur le moteur réel', 'Mêmes charges : IMC contre PID', 'Ce qu’il faut retenir', 'Merci de votre attention']
        },
        downloads: [
            { file: 'presentation-regulation-ralenti.pptx', icon: 'bxs-slideshow', label: { en: 'Presentation slides (PowerPoint, 34 slides)', fr: 'Diapositives de la présentation (PowerPoint, 34 diapositives)' } },
            { file: 'presentation-regulation-ralenti.pdf', icon: 'bxs-file-pdf', label: { en: 'Presentation slides (PDF)', fr: 'Diapositives de la présentation (PDF)' } },
            { file: 'regulation-ralenti-simulink.zip', icon: 'bx-archive', label: { en: 'MATLAB/Simulink models: engine blocks, identification and controllers (.zip)', fr: 'Modèles MATLAB/Simulink : blocs du moteur, identification et correcteurs (.zip)' } }
        ],
        tags: ['MATLAB', 'Simulink', 'Engine modelling', 'Identification', 'PID', 'Placement de pôles', 'IMC', 'Automotive'],
        title: {
            en: 'Idle Speed Control of a Petrol Engine: PID and IMC',
            fr: 'Régulation du régime de ralenti d’un moteur essence : PID et IMC'
        },
        context: {
            en: 'Polytech Orléans – Practical Control Design applied to Mobility, in pairs with Souad Elkhataby, supervised by Mr. Dominique Nelson-Gruel',
            fr: 'Polytech Orléans – Commande appliquée à la mobilité, en binôme avec Souad Elkhataby, encadré par M. Dominique Nelson-Gruel'
        },
        summary: {
            en: 'Modelling a petrol engine in Simulink block by block, identifying its transfer functions around 750, 900 and 1000 rpm, then holding its idle speed with a pole-placement PID on the air section and a small gain on the ignition advance, compared with Internal Model Control.',
            fr: 'Modélisation d’un moteur essence sous Simulink bloc par bloc, identification de ses fonctions de transfert autour de 750, 900 et 1000 tr/min, puis régulation du ralenti par un PID par placement de pôles sur la section d’air et un petit gain sur l’avance à l’allumage, comparés à la commande par modèle interne.'
        },
        highlights: {
            en: [
                'System: inputs = air bypass section (mm²) and ignition advance (°), output = engine speed (rpm), disturbances = accessory loads',
                'Built the mean-value engine model from physical laws and validated eight blocks with unit tests',
                'Identified 29 second-order transfer functions at three speeds and showed the engine is non-linear',
                'Designed a PID by pole placement with a pre-filter on the section, and a proportional gain on the advance by frequency decoupling',
                'Tested on the real non-linear model with set-point steps, 5 and 10 N·m loads and measurement noise',
                'Compared the PID with Internal Model Control: the IMC rejects loads about seven times worse'
            ],
            fr: [
                'Système : entrées = section de bypass (mm²) et avance à l’allumage (°), sortie = régime moteur (tr/min), perturbations = charges des accessoires',
                'Modèle moyen du moteur construit à partir des lois physiques et huit blocs validés par tests unitaires',
                'Identification de 29 fonctions de transfert du second ordre à trois régimes : le moteur est non linéaire',
                'PID par placement de pôles avec préfiltre sur la section, et gain proportionnel sur l’avance par découplage fréquentiel',
                'Essais sur le modèle réel non linéaire : échelons de consigne, charges de 5 et 10 N·m et bruit de mesure',
                'Comparaison du PID et de la commande par modèle interne : l’IMC rejette les charges environ sept fois moins bien'
            ]
        },
        results: {
            en: 'On the real engine model around 900 rpm, the PID on the section with K2 = −0.1 on the advance gives about 4.6 % overshoot, zero steady-state error and rejects 5 and 10 N·m loads in under a second (−5 and −10 rpm, against −37 and −68 rpm with IMC). Gains that change with engine speed would handle large set-point changes better.',
            fr: 'Sur le modèle réel autour de 900 tr/min, le PID sur la section avec K2 = −0,1 sur l’avance donne environ 4,6 % de dépassement, une erreur statique nulle et rejette les charges de 5 et 10 N·m en moins d’une seconde (−5 et −10 tr/min, contre −37 et −68 tr/min avec l’IMC). Des gains variables selon le régime traiteraient mieux les grands changements de consigne.'
        },
        gallery: [
            { src: 'ralenti-essai2-charges.png', caption: { en: 'Real engine model: step 900 → 950 rpm, then 5 and 10 N·m loads rejected', fr: 'Modèle réel : échelon 900 → 950 tr/min, puis charges de 5 et 10 N·m rejetées' } },
            { src: 'ralenti-modele-complet.png', caption: { en: 'Full Simulink engine model compared with the reference model', fr: 'Modèle Simulink complet du moteur comparé au modèle de référence' } },
            { src: 'ralenti-modele-valide.png', caption: { en: 'Open-loop validation: our model (dashed) on the reference model', fr: 'Validation en boucle ouverte : notre modèle (pointillés) sur le modèle de référence' } },
            { src: 'ralenti-bode-section.png', caption: { en: 'Bode plots, section → speed, at 750, 900 and 1000 rpm', fr: 'Bode section → régime à 750, 900 et 1000 tr/min' } },
            { src: 'ralenti-bode-avance.png', caption: { en: 'Bode plots, advance → speed: a marked resonance', fr: 'Bode avance → régime : une résonance marquée' } },
            { src: 'ralenti-non-linearite.png', caption: { en: 'Non-linearity: G₁ identified at 750 rpm applied at 900 rpm', fr: 'Non-linéarité : G₁ identifiée à 750 tr/min appliquée à 900 tr/min' } },
            { src: 'ralenti-pid-placement-poles.png', caption: { en: 'PID + pre-filter on the transfer functions at the three speeds', fr: 'PID + préfiltre sur les fonctions de transfert aux trois régimes' } },
            { src: 'ralenti-deux-boucles.png', caption: { en: 'The two loops: PID C₁ on the section, gain K₂ on the advance', fr: 'Les deux boucles : PID C₁ sur la section, gain K₂ sur l’avance' } },
            { src: 'ralenti-essai1-section.png', caption: { en: 'Test 1: section loop only, step 900 → 950 rpm', fr: 'Essai 1 : boucle de la section seule, échelon 900 → 950 tr/min' } },
            { src: 'ralenti-essai2-commandes.png', caption: { en: 'Test 2: section and advance commands under load', fr: 'Essai 2 : commandes de la section et de l’avance avec charges' } },
            { src: 'ralenti-essai3-bruit.png', caption: { en: 'Test 3: measurement noise on the engine speed', fr: 'Essai 3 : bruit de mesure sur le régime' } },
            { src: 'ralenti-imc-section.png', caption: { en: 'Test 4: IMC on the section – larger dips under load', fr: 'Essai 4 : IMC sur la section – creux plus grands sous charge' } },
            { src: 'ralenti-pid-section.png', caption: { en: 'Test 4: PID on the section in the same conditions', fr: 'Essai 4 : PID sur la section dans les mêmes conditions' } }
        ]
    },
    {
        id: 'otelo1-tele-echography',
        brief: {
            objective: {
                en: "Model OTELO 1, a 6-DOF tele-echography robot, and explain where and why it loses a movement (singularities).",
                fr: "Modéliser OTELO 1, un robot de télé-échographie à 6 DDL, et expliquer où et pourquoi il perd un mouvement (singularités)."
            },
            role: {
                en: "In a group of five, I wrote the kinematics part (Jacobian, singularities, dexterity) with its MATLAB program, then built an interactive 3D page of the robot.",
                fr: "Dans un groupe de cinq, j’ai rédigé la partie cinématique (jacobienne, singularités, dextérité) et son programme MATLAB, puis réalisé une page 3D interactive du robot."
            }
        },
        category: 'robotics',
        icon: 'bx-plus-medical',
        year: '2026',
        github: 'https://github.com/aya12bri/otelo1-tele-echography',
        code: true,
        site: 'https://otelo1.ayabriksine.com',
        demo: 'https://otelo1.ayabriksine.com',
        demoLabel: { en: 'Open the interactive 3D site', fr: 'Ouvrir le site 3D interactif' },
        image: 'video-otelo1-blue.jpg',
        video: 'video-otelo1-blue.mp4',
        pdf: 'rapport-otelo1-robot-tele-echographie.pdf',
        slides: {
            dir: 'otelo1-slides', count: 31, pdf: 'otelo1-presentation.pdf', pptx: 'otelo1-presentation.pptx',
            titles: ['OTELO 1: Robotic Tele-Echography System', 'Plan: five parts', 'The OTELO project', 'Tele-echography', 'Two families of robotic ultrasound', 'Comparison between systems', 'Two stations, one examination', 'The full chain, from hand to image', 'Patient safety', 'Latency: a long delay makes the loop unstable', 'Two channels: small commands, heavy images', 'How big is one ultrasound image?', 'Three steps to make the image lighter', 'JPEG: image quality against delay', 'Does it fit on the link?', 'A 6-DOF serial robot: PPRRRP', 'Light enough to be held by hand', 'A wrist that pivots on the skin', 'Frames and DHM table', 'Forward model: from joints to probe pose', 'Inverse model: from probe pose to joints', 'Jacobian: from joint speed to probe speed', 'Our MATLAB program', 'Two critical positions: the singularities', 'The singularity in motion', 'Motor speed near the central singularity', 'Four ways to handle the singularity', 'Since OTELO: use, cost and law', 'Conclusion: advantages and limits', 'References of the report', 'References added for this presentation']
        },
        downloads: [
            { file: 'otelo1-presentation.pptx', icon: 'bxs-slideshow', label: { en: 'Presentation slides (PowerPoint, 31 slides)', fr: 'Diapositives de la présentation (PowerPoint, 31 diapositives)' } },
            { file: 'otelo1-presentation.pdf', icon: 'bxs-file-pdf', label: { en: 'Presentation slides (PDF)', fr: 'Diapositives de la présentation (PDF)' } },
            { file: 'otelo1_jacobian.m', icon: 'bx-code-alt', label: { en: 'MATLAB function: Jacobian from the DH table (.m)', fr: 'Fonction MATLAB : jacobienne à partir de la table DH (.m)' } },
            { file: 'otelo1_kinematics.m', icon: 'bx-code-alt', label: { en: 'MATLAB script: det J, singularities, dexterity, wrist rates (.m)', fr: 'Script MATLAB : det J, singularités, dextérité, vitesses du poignet (.m)' } }
        ],
        tags: ['Medical robotics', 'Teleoperation', 'Modified DH', 'Jacobian', 'Singularities', 'MATLAB', 'Three.js', 'Group work'],
        title: {
            en: 'OTELO 1: a tele-echography robot in interactive 3D',
            fr: 'OTELO 1 : un robot de télé-échographie en 3D interactive'
        },
        context: {
            en: 'Polytech Orléans – Medical Robotics, M2 MARS / EMINENT, group of five, supervised by Prof. Pierre Vieyres',
            fr: 'Polytech Orléans – Robotique médicale, M2 MARS / EMINENT, groupe de cinq, encadré par le Pr Pierre Vieyres'
        },
        summary: {
            en: 'OTELO 1 holds an ultrasound probe on the patient while an expert guides it from far away. We modelled its spherical wrist with the modified DH convention, built its Jacobian and found its singularities; the interactive page lets anyone move the robot in 3D and see every result live.',
            fr: 'OTELO 1 tient une sonde d’échographie sur le patient pendant qu’un expert la guide à distance. Nous avons modélisé son poignet sphérique avec la convention DH modifiée, construit sa jacobienne et trouvé ses singularités ; la page interactive permet à chacun de bouger le robot en 3D et de voir chaque résultat en direct.'
        },
        highlights: {
            en: [
                'Explained the robot: 6-DOF serial P P R R R P, spherical wrist whose three axes meet on the skin (remote centre of motion), design angle α = 42.7°, maximum tilt 85.4°',
                'Used the modified DH table of the group to build the 6 × 6 Jacobian column by column (prismatic and revolute rules)',
                'Showed that J is block-triangular, so det J = sin²α · sin q₄ · (cos²α − sin²α · cos q₄); checked det J = 0.3067 numerically and with the formula, and against finite differences',
                'Found the singularities: central at q₄ = ±180° (probe perpendicular to the skin, R1 and R3 aligned) and peripheral at q₄ = 0 (maximum tilt)',
                'Measured wrist dexterity (1/κ ≥ 0.1 for tilts between 13.2° and 82.8°, against 13.7°–55.6° with α = 30°), which supports α = 42.7°',
                'Showed that the same 0.1 rad/s gesture needs 0.18 rad/s at q₄ = 90° but 11.95 rad/s at 1° from the singularity (65 times faster), and listed four ways to handle it',
                'Built an interactive Three.js page: the robot moves with the real DH model, a teleoperation pad solves the inverse model live, and the DH table, matrices, det J and dexterity curves update as you move it'
            ],
            fr: [
                'Présentation du robot : robot série P P R R R P à 6 DDL, poignet sphérique dont les trois axes se coupent sur la peau (centre de rotation déporté), angle de conception α = 42,7°, inclinaison maximale 85,4°',
                'Construction de la jacobienne 6 × 6 colonne par colonne (règles prismatique et rotoïde) à partir de la table DH modifiée du groupe',
                'J est triangulaire par blocs, donc det J = sin²α · sin q₄ · (cos²α − sin²α · cos q₄) ; vérification det J = 0,3067 en numérique et par la formule, et par différences finies',
                'Singularités trouvées : centrale en q₄ = ±180° (sonde perpendiculaire à la peau, R1 et R3 alignés) et périphérique en q₄ = 0 (inclinaison maximale)',
                'Mesure de la dextérité du poignet (1/κ ≥ 0,1 pour des inclinaisons de 13,2° à 82,8°, contre 13,7°–55,6° avec α = 30°), ce qui justifie α = 42,7°',
                'Le même geste de 0,1 rad/s demande 0,18 rad/s en q₄ = 90° mais 11,95 rad/s à 1° de la singularité (65 fois plus vite) ; quatre solutions proposées',
                'Page Three.js interactive : le robot bouge avec le vrai modèle DH, un pad de téléopération résout le modèle inverse en direct, et la table DH, les matrices, det J et les courbes de dextérité se mettent à jour'
            ]
        },
        results: {
            en: 'The DH table, the forward and inverse models and the Jacobian are consistent (the inverse model gives back the joint values, J matches finite differences to 1e-6). The central singularity lies on the most used probe position, so it must be handled on the robot side, especially with a satellite delay.',
            fr: 'La table DH, les modèles direct et inverse et la jacobienne sont cohérents (le modèle inverse redonne les valeurs articulaires, J correspond aux différences finies à 1e-6 près). La singularité centrale se trouve sur la position de sonde la plus utilisée : elle doit être gérée côté robot, surtout avec un retard satellite.'
        },
        gallery: [
            { src: 'otelo1-photo-front.jpg', caption: { en: 'The real OTELO 1, held by its handle rods above the white ring', fr: 'Le vrai OTELO 1, tenu par ses tiges au-dessus de l’anneau blanc' } },
            { src: 'otelo1-photo-side.jpg', caption: { en: 'Side view: housing, spherical wrist and brass probe holder', fr: 'Vue de côté : boîtier, poignet sphérique et support de sonde en laiton' } },
            { src: 'otelo1-photo-inside.jpg', caption: { en: 'Inside the housing: slides P1/P2, lead screw and position sensor', fr: 'Dans le boîtier : glissières P1/P2, vis et capteur de position' } },
            { src: 'otelo1-photo-motor.jpg', caption: { en: 'Wrist close-up: R2 motor and Harmonic Drive motor', fr: 'Gros plan du poignet : moteur R2 et moteur Harmonic Drive' } },
            { src: 'otelo1-wrist-axes.png', caption: { en: 'Wrist axes: regular configuration and central singularity', fr: 'Axes du poignet : configuration régulière et singularité centrale' } },
            { src: 'otelo1-detj.png', caption: { en: 'det J as a function of q₄: zeros at −180°, 0° and 180°', fr: 'det J en fonction de q₄ : zéros en −180°, 0° et 180°' } },
            { src: 'otelo1-dexterity-map.png', caption: { en: 'Probe directions seen from above, coloured by the wrist dexterity 1/κ', fr: 'Directions de la sonde vues de dessus, colorées par la dextérité du poignet 1/κ' } },
            { src: 'otelo1-wrist-rates.png', caption: { en: 'Wrist joint rate for the same gesture, near the singularity', fr: 'Vitesse du poignet pour le même geste, près de la singularité' } }
        ]
    },
    {
        id: 'robotics-atlas',
        brief: {
            objective: {
                en: "Help learners relate a robot’s geometry to the way it moves.",
                fr: "Aider à comprendre le lien entre la géométrie d’un robot et ses mouvements."
            },
            role: {
                en: "Built interactive Three.js models and wrote the accompanying kinematics lessons.",
                fr: "J’ai créé les modèles interactifs sous Three.js et rédigé les cours de cinématique."
            }
        },
        category: 'robotics',
        icon: 'bx-cube-alt',
        year: '2026',
        github: 'https://github.com/aya12bri/robotics-atlas',
        demo: 'https://roboticsatlas.ayabriksine.com',
        demoLabel: { en: 'Open the live website', fr: 'Ouvrir le site en ligne' },
        image: 'robotics-atlas.jpg',
        tags: ['Three.js', 'JavaScript', 'Kinematics', 'DH / DHM tables', 'Inverse kinematics', '3D', 'Cloudflare'],
        title: {
            en: 'Robotics Atlas: an interactive atlas of robots in 3D',
            fr: 'Robotics Atlas : un atlas interactif des robots en 3D'
        },
        context: {
            en: 'Personal project – design, 3D and code, published as a free website',
            fr: 'Projet personnel – conception, 3D et code, publié comme site web gratuit'
        },
        summary: {
            en: 'A learning website that shows every main type of robot with its kinematic diagram, its DH and DHM tables and a 3D model you move with sliders, plus short courses and 3D views that look inside each robot.',
            fr: 'Un site pour apprendre qui présente chaque grand type de robot avec son schéma cinématique, ses tableaux DH et DHM et un modèle 3D que l’on bouge avec des curseurs, avec des cours courts et des vues 3D qui montrent l’intérieur de chaque robot.'
        },
        highlights: {
            en: [
                'Interactive 3D models of a 3-axis arm, a Cartesian gantry, a SCARA, a 6-axis robot, a cobot, a Delta robot and mobile robots, built with Three.js',
                'Inverse kinematics solved live, with pick-and-place demos on the robot pages',
                'Eleven 3D anatomy views with an X-ray mode showing motors, gearboxes, controller and cables, including a quadrotor that flies and a humanoid that walks',
                'Short courses on joints, frames, DH tables, singularities, control and AI, with a roadmap to track progress',
                'English and French, light and dark themes, works on phones',
                'Hosted for free on Cloudflare, with its own address, sitemap and share previews'
            ],
            fr: [
                'Modèles 3D interactifs d’un bras 3 axes, d’un robot cartésien, d’un SCARA, d’un robot 6 axes, d’un cobot, d’un robot Delta et de robots mobiles, réalisés avec Three.js',
                'Cinématique inverse résolue en direct, avec des démonstrations de prise et dépose sur les pages des robots',
                'Onze vues 3D d’anatomie avec un mode rayons X qui montre moteurs, réducteurs, contrôleur et câbles, dont un quadrirotor qui vole et un humanoïde qui marche',
                'Cours courts sur les liaisons, les repères, les tableaux DH, les singularités, la commande et l’IA, avec un parcours pour suivre sa progression',
                'Anglais et français, thèmes clair et sombre, utilisable sur téléphone',
                'Hébergé gratuitement sur Cloudflare, avec sa propre adresse, son plan du site et ses aperçus de partage'
            ]
        }
    },
    {
        id: 'signal-processing-matlab',
        brief: {
            objective: {
                en: "Use simple experiments to see how filters and the Fourier transform change what we can observe in a signal.",
                fr: "Comprendre, par des exercices, comment les filtres et la transformée de Fourier modifient l’analyse d’un signal."
            },
            role: {
                en: "Built and compared MATLAB examples and checked the results against the theory.",
                fr: "J’ai réalisé et comparé les exercices sous MATLAB, puis confronté les résultats à la théorie."
            }
        },
        category: 'signal',
        icon: 'bx-pulse',
        year: '2026',
        github: '',
        code: true,
        demo: '',
        image: 'signaux-fig6.png',
        imageFit: 'contain',
        tags: ['MATLAB', 'Traitement du signal', 'Convolution', 'Filtrage', 'DFT', 'Travail en binôme'],
        title: {
            en: 'Signal Processing in MATLAB: Filters, Convolution and DFT',
            fr: 'Traitement du signal sous MATLAB : filtres, convolution et DFT'
        },
        context: {
            en: 'Polytech Orléans – Signal processing lab work, in pairs, supervised by Mrs. Meryem Jabloun',
            fr: 'Polytech Orléans – TP de traitement du signal, en binôme, encadré par Mme Meryem Jabloun'
        },
        summary: {
            en: 'Hands-on study of linear filters, convolution and the discrete Fourier transform in MATLAB: moving-average and sinc filters, chirp sampling, spectral translation, difference equations and the resolution of the DFT.',
            fr: 'Étude pratique des filtres linéaires, de la convolution et de la transformée de Fourier discrète sous MATLAB : filtres moyenneur et sinc, signal chirp, translation spectrale, équations aux différences et résolution de la DFT.'
        },
        highlights: {
            en: [
                'Convolution: two rectangular signals give a triangle (peak 10 over 19 samples); convolving with δ(n − n0) just delays the signal',
                'Moving-average filter on a Gaussian noise signal (mean 1, std 5, 10,000 samples): N0 = 4 smooths a little, N0 = 100 keeps only the slow variations, proving it is a low-pass filter',
                'Spectrum of a sum of two sinusoids (10 Hz and 30 Hz), then filtering with a sinc low-pass filter (fc = 20 Hz) that keeps 10 Hz and removes 30 Hz',
                'Generated and listened to a chirp to understand instantaneous frequency',
                'Frequency gain of h(n) = sinc(n/8) for N0 = 10 and 100 (ripples and the Gibbs phenomenon), and spectral translation by multiplying h(n) by exp(j2πf0n), turning a low-pass into a band-pass filter',
                'Solved the difference equation y(n) − 5/6 y(n−1) + 1/6 y(n−2) = x(n) + x(n−1) by recurrence for a unit-step input: stable system with a transient response',
                'DFT resolution: two close sinusoids (50 and 60 Hz) are barely separated with N = 100 (Δf = 10 Hz) and clearly resolved with N = 1000 (Δf = 1 Hz)',
                'Spectral masking: with an amplitude ratio of 100, the weaker 50 Hz component is hidden by the 150 Hz one'
            ],
            fr: [
                'Convolution : deux rectangles identiques donnent un triangle (pic de 10 sur 19 échantillons) ; la convolution par δ(n − n0) ne fait que décaler le signal',
                'Filtre moyenneur sur un bruit gaussien (moyenne 1, écart-type 5, 10 000 échantillons) : N0 = 4 lisse un peu, N0 = 100 ne garde que les variations lentes, ce qui confirme un filtre passe-bas',
                'Spectre d’une somme de deux sinusoïdes (10 Hz et 30 Hz), puis filtrage par un passe-bas sinc (fc = 20 Hz) qui conserve le 10 Hz et supprime le 30 Hz',
                'Génération et écoute d’un signal chirp pour comprendre la fréquence instantanée',
                'Gain fréquentiel de h(n) = sinc(n/8) pour N0 = 10 et 100 (ondulations et phénomène de Gibbs), et translation spectrale en multipliant h(n) par exp(j2πf0n), qui transforme un passe-bas en passe-bande',
                'Résolution par récurrence de l’équation aux différences y(n) − 5/6 y(n−1) + 1/6 y(n−2) = x(n) + x(n−1) pour un échelon : système stable avec un régime transitoire',
                'Résolution de la DFT : deux sinusoïdes proches (50 et 60 Hz) à peine séparées avec N = 100 (Δf = 10 Hz) et nettement distinguées avec N = 1000 (Δf = 1 Hz)',
                'Masquage spectral : avec un rapport d’amplitude de 100, la composante faible à 50 Hz est noyée par celle à 150 Hz'
            ]
        },
        results: {
            en: 'The lab confirmed that convolution models a filter, that a moving average is a low-pass filter whose smoothing grows with N0, that the DFT resolution is Δf = fe/N, and that a strong amplitude imbalance can hide a weak component.',
            fr: 'Le TP a confirmé que la convolution modélise un filtre, que le filtre moyenneur est un passe-bas dont le lissage augmente avec N0, que la résolution de la DFT vaut Δf = fe/N, et qu’un fort déséquilibre d’amplitude peut masquer une composante faible.'
        },
        gallery: [
            { src: 'signaux-fig1.png', caption: { en: 'Convolution of two rectangular signals gives a triangle', fr: 'La convolution de deux signaux rectangulaires donne un triangle' } },
            { src: 'signaux-fig2.png', caption: { en: 'Convolution with δ(n − 5): the signal is simply delayed by 5 samples', fr: 'Convolution par δ(n − 5) : le signal est simplement décalé de 5 échantillons' } },
            { src: 'signaux-fig3.png', caption: { en: 'Gaussian random signal (mean 1, standard deviation 5)', fr: 'Signal aléatoire gaussien (moyenne 1, écart-type 5)' } },
            { src: 'signaux-fig4.png', caption: { en: 'Moving-average low-pass filter: original, N0 = 4 and N0 = 100', fr: 'Filtre moyenneur passe-bas : signal original, N0 = 4 et N0 = 100' } },
            { src: 'signaux-fig5.png', caption: { en: 'Spectrum of the sum of two sinusoids (10 Hz and 30 Hz)', fr: 'Spectre de la somme de deux sinusoïdes (10 Hz et 30 Hz)' } },
            { src: 'signaux-fig6.png', caption: { en: 'Spectra of the signal, the sinc filter and the filtered signal', fr: 'Spectres du signal, du filtre sinc et du signal filtré' } },
            { src: 'signaux-fig7.png', caption: { en: 'Chirp signal: the frequency increases with time', fr: 'Signal chirp : la fréquence augmente avec le temps' } },
            { src: 'signaux-fig8.png', caption: { en: 'Frequency gain of the sinc filter for N0 = 10 and N0 = 100', fr: 'Gain fréquentiel du filtre sinc pour N0 = 10 et N0 = 100' } },
            { src: 'signaux-fig9.png', caption: { en: 'Spectral translation: a low-pass filter becomes a band-pass filter', fr: 'Translation spectrale : le passe-bas devient un passe-bande' } },
            { src: 'signaux-fig10.png', caption: { en: 'Difference equation solved by recurrence (unit-step input)', fr: 'Équation aux différences résolue par récurrence (entrée échelon)' } },
            { src: 'signaux-fig11.png', caption: { en: 'DFT of two sinusoids at 50 Hz and 150 Hz', fr: 'DFT de deux sinusoïdes à 50 Hz et 150 Hz' } },
            { src: 'signaux-fig12.png', caption: { en: 'DFT resolution for two close frequencies (50 and 60 Hz): N = 100 vs N = 1000', fr: 'Résolution de la DFT pour deux fréquences proches (50 et 60 Hz) : N = 100 et N = 1000' } },
            { src: 'signaux-fig13.png', caption: { en: 'Spectral masking: the 50 Hz component is hidden when A2/A1 = 100', fr: 'Masquage spectral : la composante à 50 Hz est cachée quand A2/A1 = 100' } }
        ]
    },
    {
        id: 'drone-modelling-control',
        brief: {
            objective: {
                en: "Keep a quadcopter stable in a vertical plane by estimating the states needed for control.",
                fr: "Stabiliser un quadricoptère dans un plan vertical en estimant les états nécessaires à sa commande."
            },
            role: {
                en: "Modelled the drone and compared observer and feedback-controller responses in MATLAB and Simulink.",
                fr: "J’ai modélisé le drone et comparé les réponses de l’observateur et de la commande sous MATLAB et Simulink."
            }
        },
        pdf: 'rapport-tp-drone.pdf',
        downloads: [
            { file: 'drone-tp-observateur-commande.m', icon: 'bx-code-alt', label: { en: 'MATLAB script (.m)', fr: 'Script MATLAB (.m)' } },
            { file: 'drone-tp-question4.slx', icon: 'bx-chip', label: { en: 'Simulink model, question 4 (.slx)', fr: 'Modèle Simulink, question 4 (.slx)' } },
            { file: 'drone-tp-question5.slx', icon: 'bx-chip', label: { en: 'Simulink model, question 5 (.slx)', fr: 'Modèle Simulink, question 5 (.slx)' } },
            { file: 'drone-tp-question5-simulink.sltx', icon: 'bx-chip', label: { en: 'Simulink template (.sltx)', fr: 'Modèle type Simulink (.sltx)' } }
        ],
        category: 'control',
        icon: 'bx-navigation',
        year: '2026',
        github: '',
        code: true,
        demo: '',
        image: 'illu-drone.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'drone',
        tags: ['MATLAB', 'Simulink', 'Linearisation', 'Observateur', 'Retour d’état', 'Commandabilité'],
        title: {
            en: 'Quadcopter Modelling, Observer and State-Feedback Control',
            fr: 'Modélisation, observateur et commande par retour d’état d’un drone quadricoptère'
        },
        context: {
            en: 'Polytech Orléans – Advanced Control lab work',
            fr: 'Polytech Orléans – TP d’Automatique Avancée'
        },
        summary: {
            en: 'Modelling a quadcopter moving in a vertical plane (an under-actuated system), then designing an observer and a state-feedback controller in MATLAB/Simulink.',
            fr: 'Modélisation d’un quadricoptère évoluant dans un plan vertical (système sous-actionné), puis conception d’un observateur et d’une commande par retour d’état sous MATLAB/Simulink.'
        },
        highlights: {
            en: [
                'Identified the state variables, inputs and outputs, and derived the simplified non-linear model',
                'Built the non-linear model in Simulink and computed its equilibrium points',
                'Tangent linearisation around θ = 0°, 10° and 20°, compared with the non-linear system (frequency responses) and analysed stability (poles)',
                'Studied controllability and observability, and chose the cheapest sensor able to reconstruct the state',
                'Designed and tested a linear observer and a non-linear observer',
                'State-feedback control to stabilise the angle, completed to get zero steady-state error'
            ],
            fr: [
                'Identification des variables d’état, entrées et sorties, et obtention du modèle non linéaire simplifié',
                'Construction du modèle non linéaire sous Simulink et calcul des points d’équilibre',
                'Linéarisé tangent autour de θ = 0°, 10° et 20°, comparaison au système non linéaire (réponses fréquentielles) et analyse de stabilité (pôles)',
                'Étude de la commandabilité et de l’observabilité, choix du capteur le moins coûteux permettant de reconstruire l’état',
                'Conception et test d’un observateur linéaire et d’un observateur non linéaire',
                'Retour d’état pour stabiliser l’angle, complété pour obtenir une erreur statique nulle'
            ]
        },
        results: {
            en: 'The linearised models match the non-linear system close to each equilibrium point, and the simulations show how the non-linear response drifts away from the linear one as the angle grows (θ = 0°, 10°, 20°).',
            fr: 'Les modèles linéarisés reproduisent bien le système non linéaire près de chaque point d’équilibre, et les simulations montrent comment la réponse non linéaire s’écarte de la réponse linéaire quand l’angle augmente (θ = 0°, 10°, 20°).'
        },
        gallery: [
            { src: 'drone-bode-comparaison.png', caption: { en: 'Frequency responses of the linearised models for θ = 0°, 10° and 20°', fr: 'Réponses fréquentielles des modèles linéarisés pour θ = 0°, 10° et 20°' } },
            { src: 'drone-simulink-theta-0.png', caption: { en: 'Simulink scopes: non-linear model (red) vs linear model (blue) around θ = 0°', fr: 'Oscilloscopes Simulink : modèle non linéaire (rouge) et modèle linéaire (bleu) autour de θ = 0°' } },
            { src: 'drone-simulink-theta-10.png', caption: { en: 'Same comparison around θ = 10°', fr: 'Même comparaison autour de θ = 10°' } },
            { src: 'drone-simulink-theta-20.png', caption: { en: 'Same comparison around θ = 20°', fr: 'Même comparaison autour de θ = 20°' } }
        ]
    },
    {
        id: 'reservoirs-s7-1200',
        brief: {
            objective: {
                en: "Automate a station that measures liquids and mixes them in a separate tank.",
                fr: "Automatiser une station qui dose les liquides et les mélange dans un réservoir séparé."
            },
            role: {
                en: "Wired the control board, translated the Grafcet into a PLC program and tested the sequence.",
                fr: "J’ai câblé la platine, traduit le Grafcet en programme automate et testé la séquence."
            }
        },
        category: 'automation',
        icon: 'bx-water',
        year: '2026',
        github: '',
        demo: '',
        image: 'illu-reservoirs.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'tank',
        tags: ['Siemens S7-1200', 'TIA Portal', 'Grafcet', 'Automates programmables', 'Câblage'],
        title: {
            en: 'Tank Mixing Process – Siemens S7-1200 PLC',
            fr: 'Automatisation d’une station de réservoirs – automate Siemens S7-1200'
        },
        context: {
            en: 'Polytech Orléans – Industrial Automation lab work',
            fr: 'Polytech Orléans – TP d’Automatisme industriel'
        },
        summary: {
            en: 'Automating a tank station (three measuring tanks and a mixing tank with an agitator) with a Siemens S7-1200 PLC: wiring, Grafcet design, programming and testing.',
            fr: 'Automatisation d’une station de réservoirs (trois réservoirs de mesure et un réservoir de mélange avec agitateur) avec un automate Siemens S7-1200 : câblage, Grafcet, programmation et tests.'
        },
        highlights: {
            en: [
                'Wired the control panel from the inputs/outputs table (level sensors, solenoid valves, pump, agitator, indicator lamps)',
                'Designed, programmed and tested the Grafcet for the filling and initialisation sequence',
                'Managed the mixing tank consumption: valves opened in turn, with 5-second anti-chatter timers',
                'Sequenced the chlorinated product pour with the agitator kept running for 10 seconds'
            ],
            fr: [
                'Câblage de la platine de contrôle à partir du tableau des entrées/sorties (capteurs de niveau, électrovannes, pompe, agitateur, voyants)',
                'Élaboration, programmation et test du Grafcet de remplissage et d’initialisation',
                'Gestion de la consommation du réservoir de mélange : ouverture alternée des électrovannes et temporisations anti-battement de 5 secondes minimum',
                'Séquencement du versement du produit chloré avec agitateur maintenu 10 secondes'
            ]
        },
        gallery: [
        ]
    },
    {
        id: 'manipulator-arm-m340',
        brief: {
            objective: {
                en: "Make a manipulator arm pick up a cup and put it down on the other side of an obstacle.",
                fr: "Faire prendre un gobelet à un bras manipulateur et le déposer de l’autre côté d’un obstacle."
            },
            role: {
                en: "Read the arm positions from potentiometers, wrote the comparison logic and the Grafcets on the Schneider M340.",
                fr: "J’ai lu les positions du bras par potentiomètres, écrit les comparaisons et les Grafcets sur l’automate Schneider M340."
            }
        },
        category: 'automation',
        icon: 'bx-git-merge',
        year: '2026',
        github: '',
        demo: '',
        image: 'illu-bras-m340.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'arm',
        tags: ['Schneider M340', 'Grafcet (SFC)', 'Entrées analogiques', 'Blocs de comparaison', 'Potentiomètres', 'Automates programmables'],
        title: {
            en: 'Manipulator Arm: Cup Pick-and-Place – Schneider M340 PLC',
            fr: 'Bras manipulateur : prise et dépose d’un gobelet – automate Schneider M340'
        },
        context: {
            en: 'Polytech Orléans – Industrial Automation lab work',
            fr: 'Polytech Orléans – TP d’Automatisme industriel'
        },
        summary: {
            en: "Programming a Schneider M340 PLC so that a manipulator arm picks up a cup and puts it down while avoiding an obstacle. The arm positions are read by potentiometers and checked with comparison blocks; a second Grafcet brings the arm back to its initial position.",
            fr: "Programmation d’un automate Schneider M340 pour qu’un bras manipulateur prenne et dépose un gobelet en évitant un obstacle. Les positions du bras sont lues par des potentiomètres et vérifiées par des blocs de comparaison ; un second Grafcet ramène le bras en position initiale."
        },
        highlights: {
            en: [
                "Arm positions (high, low, A, B, back) read by potentiometers on analog inputs and turned into position bits with comparison blocks",
                "Pick-and-place Grafcet: close the gripper (FER), go up (MON), rotate (TRI) to position B, go down (DES), open (OUV), go up and rotate back (HOR) to position A",
                "The arm goes up before rotating, so the cup passes over the obstacle",
                "Blinking indicator (CLI) while the arm carries the cup",
                "Separate Grafcet to bring the arm back to its initial position: open, up, back (REC), rotate to A, down, then “initial position OK”"
            ],
            fr: [
                "Positions du bras (haute, basse, A, B, recul) lues par potentiomètres sur des entrées analogiques et transformées en bits de position par des blocs de comparaison",
                "Grafcet de prise et dépose : fermer la pince (FER), monter (MON), tourner (TRI) jusqu’à la position B, descendre (DES), ouvrir (OUV), remonter et revenir (HOR) en position A",
                "Le bras monte avant de tourner : le gobelet passe au-dessus de l’obstacle",
                "Voyant clignotant (CLI) pendant le transport du gobelet",
                "Grafcet séparé de mise en position initiale : ouvrir, monter, reculer (REC), tourner jusqu’à A, descendre, puis « position initiale OK »"
            ]
        },
        gallery: [
        ]
    },
    {
        id: 'overhead-crane-m340',
        brief: {
            objective: {
                en: "Run a surface-treatment cycle: an overhead crane carries a part through four stations.",
                fr: "Réaliser un cycle de traitement de surface : un pont roulant transporte une pièce sur quatre postes."
            },
            role: {
                en: "Drew the cycle, counted the hoist turns and wrote the Grafcet with timers on the Schneider M340.",
                fr: "J’ai tracé le cycle, compté les tours du palan et écrit le Grafcet avec temporisations sur l’automate Schneider M340."
            }
        },
        category: 'automation',
        icon: 'bx-git-merge',
        year: '2026',
        github: '',
        demo: '',
        image: 'illu-pont-roulant.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'gear',
        tags: ['Schneider M340', 'Grafcet (SFC)', 'Compteurs', 'Temporisations', 'Électro-aimant', 'Automates programmables'],
        title: {
            en: 'Overhead Crane: Surface-Treatment Cycle – Schneider M340 PLC',
            fr: 'Pont roulant : cycle de traitement de surface – automate Schneider M340'
        },
        context: {
            en: 'Polytech Orléans – Industrial Automation lab work',
            fr: 'Polytech Orléans – TP d’Automatisme industriel'
        },
        summary: {
            en: "Automating an overhead crane with a Schneider M340 PLC: the hoist picks up a part with an electromagnet at station 1, dips it in the treatment tanks of stations 2 and 3, drops it at station 4 and comes back. Heights are measured by counting hoist turns.",
            fr: "Automatisation d’un pont roulant avec un automate Schneider M340 : le palan prend une pièce avec un électro-aimant au poste 1, la trempe dans les bacs de traitement des postes 2 et 3, la dépose au poste 4 puis revient. Les hauteurs sont mesurées en comptant les tours du palan."
        },
        highlights: {
            en: [
                "Cycle drawn first: down 9 turns, magnet on for 2 s, up 5 turns, then move right to the next station",
                "Stations 2 and 3: down 7 turns, 2 s treatment, up 7 turns",
                "Station 4: down 5 turns, magnet off, up 9 turns, then move left back to station 1",
                "Hoist turns counted with a counter (Ca) to know the height without a position sensor",
                "17-step Grafcet with the magnet (RAI) kept on while the part is carried, and the running light (VMA) on during the cycle"
            ],
            fr: [
                "Cycle tracé d’abord : descente 9 tours, aimant activé 2 s, montée 5 tours, puis déplacement à droite vers le poste suivant",
                "Postes 2 et 3 : descente 7 tours, traitement 2 s, montée 7 tours",
                "Poste 4 : descente 5 tours, aimant coupé, montée 9 tours, puis retour à gauche au poste 1",
                "Comptage des tours du palan avec un compteur (Ca) pour connaître la hauteur sans capteur de position",
                "Grafcet de 17 étapes, avec l’électro-aimant (RAI) maintenu pendant le transport et le voyant de marche (VMA) allumé pendant le cycle"
            ]
        },
        gallery: [
        ]
    },
    {
        id: 'elevator-s7-300',
        brief: {
            objective: {
                en: "Drive a three-floor elevator that answers the calls from inside the cabin and from each landing.",
                fr: "Piloter un ascenseur à trois étages qui répond aux appels de la cabine et des paliers."
            },
            role: {
                en: "Wrote the Grafcets on the Siemens S7-300, with the timed stop and the floor and cabin lights.",
                fr: "J’ai écrit les Grafcets sur l’automate Siemens S7-300, avec l’arrêt temporisé et les voyants d’étage et de cabine."
            }
        },
        category: 'automation',
        icon: 'bx-git-merge',
        year: '2026',
        github: '',
        demo: '',
        image: 'illu-ascenseur.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'grafcet',
        tags: ['Siemens S7-300', 'Grafcet (SFC)', 'Sélection de séquences', 'Temporisations', 'Automates programmables'],
        title: {
            en: 'Elevator Control – Siemens S7-300 PLC',
            fr: 'Commande d’un ascenseur – automate Siemens S7-300'
        },
        context: {
            en: 'Polytech Orléans – Industrial Automation lab work',
            fr: 'Polytech Orléans – TP d’Automatisme industriel'
        },
        summary: {
            en: "Programming a Siemens S7-300 PLC to drive a three-floor elevator: inside and outside calls, going up and down, a timed 5 s stop at the floor, floor and cabin lights.",
            fr: "Programmation d’un automate Siemens S7-300 pour piloter un ascenseur à trois étages : appels intérieurs et extérieurs, montée et descente, arrêt temporisé de 5 s à l’étage, voyants d’étage et de cabine."
        },
        highlights: {
            en: [
                "Inputs: calls from inside the cabin and from the landings, and a presence sensor at each floor",
                "Outputs: up, down, cabin lamp and floor indicator lights",
                "First Grafcet between floors 1 and 3: go up with the cabin lamp on, stop 5 s with the floor light, then go back down",
                "Second Grafcet for every call: a choice between three branches (to floor 3, to floor 2, down to floor 1) depending on where the cabin is and where the call comes from",
                "5 s timer at each stop before the next call is accepted"
            ],
            fr: [
                "Entrées : appels depuis la cabine et depuis les paliers, et un capteur de présence à chaque étage",
                "Sorties : montée, descente, lampe cabine et témoins d’étage",
                "Premier Grafcet entre les étages 1 et 3 : montée avec la lampe cabine, arrêt de 5 s avec le témoin d’étage, puis descente",
                "Second Grafcet pour tous les appels : un choix entre trois branches (vers l’étage 3, vers l’étage 2, descente vers l’étage 1) selon la position de la cabine et l’origine de l’appel",
                "Temporisation de 5 s à chaque arrêt avant d’accepter l’appel suivant"
            ]
        },
        gallery: [
        ]
    },
    {
        id: 'rotary-machining-m340',
        brief: {
            objective: {
                en: "Automate a rotary-table machining station where drilling, checking and removal happen at the same time.",
                fr: "Automatiser un poste d’usinage à plateau tournant où perçage, contrôle et évacuation se font en même temps."
            },
            role: {
                en: "Wrote the Grafcet with simultaneous sequences on the Schneider M340, the operating modes and the faulty-part handling.",
                fr: "J’ai écrit le Grafcet à séquences simultanées sur l’automate Schneider M340, les modes de marche et la gestion des pièces défectueuses."
            }
        },
        category: 'automation',
        icon: 'bx-git-merge',
        year: '2026',
        github: '',
        demo: '',
        image: 'illu-plateau-tournant.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'gear',
        tags: ['Schneider M340', 'Grafcet (SFC)', 'Séquences simultanées', 'Modes de marche', 'Temporisations', 'Automates programmables'],
        title: {
            en: 'Rotary-Table Machining Station – Schneider M340 PLC',
            fr: 'Poste d’usinage à plateau tournant – automate Schneider M340'
        },
        context: {
            en: 'Polytech Orléans – Industrial Automation lab work',
            fr: 'Polytech Orléans – TP d’Automatisme industriel'
        },
        summary: {
            en: "Programming a Schneider M340 PLC for a machining station with a rotary table: one Grafcet with three simultaneous sequences (drilling, checking, removal), automatic and cycle-by-cycle modes, and faulty parts held until the operator resets.",
            fr: "Programmation d’un automate Schneider M340 pour un poste d’usinage à plateau tournant : un Grafcet à trois séquences simultanées (perçage, contrôle, évacuation), modes automatique et cycle par cycle, et pièces défectueuses bloquées jusqu’au réarmement par l’opérateur."
        },
        highlights: {
            en: [
                "Cycle start only when every station is in its initial position, in automatic or cycle-by-cycle mode",
                "Drilling sequence: clamp the part, drill down while turning, 2 s at the bottom, drill up, unclamp",
                "Checking sequence: the probe goes down; if it reaches the bottom within 2 s the hole is good, otherwise the part is faulty",
                "A faulty part stops the cycle until the operator presses reset",
                "Removal sequence: the ejector pushes the finished part for 1 s, then goes back",
                "The three sequences start together and must all be finished before the table turns"
            ],
            fr: [
                "Départ du cycle seulement si tous les postes sont en position initiale, en mode automatique ou cycle par cycle",
                "Séquence de perçage : serrer la pièce, descendre la perceuse en rotation, 2 s en bas, remonter, desserrer",
                "Séquence de contrôle : le palpeur descend ; s’il atteint le bas en 2 s le trou est bon, sinon la pièce est défectueuse",
                "Une pièce défectueuse arrête le cycle jusqu’au réarmement par l’opérateur",
                "Séquence d’évacuation : l’éjecteur pousse la pièce finie pendant 1 s puis revient",
                "Les trois séquences démarrent ensemble et doivent toutes être finies avant la rotation du plateau"
            ]
        },
        gallery: [
        ]
    },
    {
        id: 'self-balancing-motorcycle',
        brief: {
            objective: {
                en: "Use an inertia wheel to stabilise a motorcycle around its upright position.",
                fr: "Utiliser un volant d’inertie pour stabiliser une moto autour de sa position verticale."
            },
            role: {
                en: "Modelled the dynamics, designed the PD controller and validated the state machine in simulation.",
                fr: "J’ai modélisé la dynamique, conçu le correcteur PD et validé la machine à états en simulation."
            }
        },
        category: 'control',
        icon: 'bx-cycling',
        year: '2026',
        github: '',
        code: true,
        demo: '',
        image: 'moto-photo-recadree.jpg',
        video: 'video-moto-equilibre.mp4',
        downloads: [
            { file: 'moto-equilibre-simulink.sltx', icon: 'bx-chip', label: { en: 'Simulink template of the bike (.sltx)', fr: 'Modèle type Simulink de la moto (.sltx)' } }
        ],
        tags: ['MATLAB', 'Simulink', 'Simscape', 'Stateflow', 'CAO', 'Contrôleur PD', 'IMU BNO055', 'Volant d’inertie', 'Travail en binôme'],
        title: {
            en: 'Self-Balancing Motorcycle with an Inertia Wheel',
            fr: 'Moto auto-équilibrée à volant d’inertie'
        },
        context: {
            en: 'Polytech Orléans – Advanced Control project, in pairs, supervised by Mr. Dominique Nelson-Gruel',
            fr: 'Polytech Orléans – Projet d’Automatique Avancée, en binôme, encadré par M. Dominique Nelson-Gruel'
        },
        summary: {
            en: 'Modelling, simulating and controlling a motorcycle that keeps itself upright with an inertia wheel: a naturally unstable inverted pendulum stabilised by a PD controller, validated on Simulink, Simscape and CAD models.',
            fr: 'Modélisation, simulation et commande d’une moto qui reste droite grâce à un volant d’inertie : un pendule inversé naturellement instable, stabilisé par un correcteur PD et validé sur des modèles Simulink, Simscape et CAO.'
        },
        highlights: {
            en: [
                'Modelled the bike as an inverted pendulum with an inertia wheel (state: angle, angular speed, wheel speed) and linearised it around θ = 0',
                'Built the non-linear model in Simulink: open loop, the bike falls (θ drifts to −40° in 10 s)',
                'Tuned a PD controller (Kp = 10, Kd = 0.1) that brings θ back to 0° in under 0.5 s',
                'Cross-checked the Simulink model against a Simscape multibody model (curves within 2°), then ran the same controller on a 3D CAD model',
                'Selected the hardware: BNO055 IMU (angle and angular speed), wheel encoder, DC motor with inertia wheel driven by PWM, battery monitoring',
                'Tested each sensor on the Arduino board from Simulink: BNO055 Euler angles, angular rates and calibration status; encoder counts converted to wheel speed (÷ 48 counts per turn, × 2π, filtered derivative s / (0.1 s + 1)); battery voltage read and scaled (875 → 3.71 V)',
                'Grouped the processed signals (θ, θ̇, IMU status, encoder counts, battery) into one sensor bus for the controller',
                'Designed a Stateflow state machine (fall detection, IMU calibration, battery check) tested on both simulation models',
                'Could not validate the real bike; planned next steps: in-situ gain tuning, Wi-Fi telemetry, straight-line motion and steering'
            ],
            fr: [
                'Modélisation de la moto en pendule inversé à roue d’inertie (état : angle, vitesse angulaire, vitesse de la roue) et linéarisation autour de θ = 0',
                'Modèle non linéaire sous Simulink : en boucle ouverte la moto tombe (θ dérive jusqu’à −40° en 10 s)',
                'Réglage d’un correcteur PD (Kp = 10, Kd = 0,1) qui ramène θ à 0° en moins de 0,5 s',
                'Comparaison du modèle Simulink à un modèle multi-corps Simscape (courbes à moins de 2° près), puis même contrôleur sur un modèle CAO 3D',
                'Choix du matériel : centrale inertielle BNO055 (angle et vitesse angulaire), encodeur de roue, moteur DC avec volant d’inertie piloté en PWM, surveillance de la batterie',
                'Test de chaque capteur sur la carte Arduino depuis Simulink : angles d’Euler, vitesses angulaires et état de calibration du BNO055 ; impulsions de l’encodeur converties en vitesse de roue (÷ 48 impulsions par tour, × 2π, dérivée filtrée s / (0,1 s + 1)) ; tension de batterie lue et mise à l’échelle (875 → 3,71 V)',
                'Regroupement des signaux traités (θ, θ̇, état IMU, impulsions encodeur, batterie) dans un bus capteurs pour le contrôleur',
                'Machine à états Stateflow (détection de chute, calibration IMU, batterie) testée sur les deux modèles de simulation',
                'Moto réelle non validée ; suites prévues : réglage des gains in situ, télémétrie Wi-Fi, mouvement rectiligne et direction'
            ]
        },
        results: {
            en: 'Five of the six objectives were reached: full mathematical model, working PD controller, Simulink and CAD simulations, and a state machine validated on both models. The real motorcycle could not be balanced yet.',
            fr: 'Cinq objectifs sur six atteints : modèle mathématique complet, contrôleur PD fonctionnel, simulations Simulink et CAO, et machine à états validée sur les deux modèles. La moto réelle n’a pas encore pu être équilibrée.'
        },
        gallery: [
            { src: 'moto-photo-recadree.jpg', caption: { en: 'The self-balancing motorcycle with its inertia wheel', fr: 'La moto auto-équilibrée et son volant d’inertie' } },
            'moto-schema-pendule.png',
            'moto-simulink-modele.png',
            'moto-boucle-ouverte.png',
            'moto-boucle-fermee-pd.png',
            { src: 'moto-boucle-simulink-simscape.png', caption: { en: 'Same gain loop on the Simulink model and on the Simscape model', fr: 'Même boucle de gain sur le modèle Simulink et sur le modèle Simscape' } },
            { src: 'moto-modele-simscape-multicorps.png', caption: { en: 'Simscape Multibody model: frame, two revolute joints and the torque-driven inertia wheel', fr: 'Modèle Simscape Multibody : châssis, deux liaisons pivot et volant d’inertie piloté en couple' } },
            'moto-simulink-vs-simscape.png',
            'moto-perturbation-pulse.png',
            'moto-modele-cao.png',
            'moto-arduino-moto.jpeg',
            { src: 'moto-test-imu-bno055.png', caption: { en: 'BNO055 test on the Arduino: angular rates, Euler angles and calibration status', fr: 'Test du BNO055 sur l’Arduino : vitesses angulaires, angles d’Euler et état de calibration' } },
            { src: 'moto-imu-traitement.png', caption: { en: 'IMU processing: useful axes selected, sign corrected, status checked', fr: 'Traitement IMU : axes utiles sélectionnés, signe corrigé, état vérifié' } },
            { src: 'moto-encodeur-chaine.png', caption: { en: 'Encoder chain: counts → turns → radians → filtered derivative (wheel speed)', fr: 'Chaîne encodeur : impulsions → tours → radians → dérivée filtrée (vitesse de roue)' } },
            { src: 'moto-encodeur-vitesse.png', caption: { en: 'Wheel speed measured with two filter settings', fr: 'Vitesse de roue mesurée avec deux réglages du filtre' } },
            { src: 'moto-encodeur-filtrage.png', caption: { en: 'Comparing filtered derivatives while the wheel is spun by hand', fr: 'Comparaison des dérivées filtrées en faisant tourner la roue à la main' } },
            { src: 'moto-batterie-tension.png', caption: { en: 'Battery reading scaled to volts (3.71 V)', fr: 'Lecture batterie mise à l’échelle en volts (3,71 V)' } },
            { src: 'moto-bus-capteurs.png', caption: { en: 'Sensor bus feeding the controller (θ, θ̇, IMU status, encoder, battery)', fr: 'Bus capteurs vers le contrôleur (θ, θ̇, état IMU, encodeur, batterie)' } },
            'moto-machine-etats.png',
            'moto-resultats-scope.png'
        ]
    },
    {
        id: 'turbofan-imc-pid',
        brief: {
            objective: {
                en: "Compare how different control strategies hold turbine speed when conditions change.",
                fr: "Comparer plusieurs stratégies pour maintenir la vitesse de la turbine malgré les perturbations."
            },
            role: {
                en: "Identified a model and compared open-loop, PID and IMC responses in Simulink.",
                fr: "J’ai identifié un modèle puis comparé les réponses en boucle ouverte, avec PID et avec IMC sous Simulink."
            }
        },
        category: 'control',
        icon: 'bx-wind',
        year: '2026',
        github: '',
        code: true,
        demo: '',
        image: 'illu-turbofan.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'loop',
        tags: ['MATLAB', 'Simulink', 'IMC', 'PID', 'Identification', 'Anti-windup', 'Placement de pôles'],
        title: {
            en: 'Turbofan Speed Control: PID and Internal Model Control',
            fr: 'Commande en vitesse d’un turboréacteur : PID et commande à modèle interne (IMC)'
        },
        context: {
            en: 'Polytech Orléans – Advanced Control mini-project (Internal Model Control, March 2026), in pairs, supervised by Mr. Guillaume Colin',
            fr: 'Polytech Orléans – Mini-projet d’Automatique Avancée (commande à modèle interne, mars 2026), en binôme, encadré par M. Guillaume Colin'
        },
        summary: {
            en: 'Controlling the high-pressure turbine speed (NH) of a turbofan through the kerosene fuel flow, comparing open-loop, PID and Internal Model Control (IMC) strategies on a Simulink model.',
            fr: 'Régulation de la vitesse de la turbine haute pression (NH) d’un turboréacteur par le débit de kérosène, en comparant commande en boucle ouverte, PID et commande à modèle interne (IMC) sur un modèle Simulink.'
        },
        highlights: {
            en: [
                'System: input = kerosene fuel flow (%), output = high-pressure turbine speed NH (rpm)',
                'Analysis of the problem and closed-loop block diagram (set point, disturbances, units)',
                'Open-loop simulation with fuel-flow steps and identification of a simple representative model',
                'Static input/output characteristic and open-loop control with a look-up table',
                'PID design with the Broïda method and by pole placement, with anti-reset-windup, measurement noise and a set-point pre-filter',
                'IMC design with three filter settings (λ = 1, 0.5 and 0.2), plus anti-reset-windup',
                'Compared PID and IMC on set-point changes and disturbances'
            ],
            fr: [
                'Système : entrée = débit de kérosène (%), sortie = vitesse de la turbine haute pression NH (tr/min)',
                'Analyse du problème et schéma-bloc en boucle fermée (consigne, perturbations, unités)',
                'Simulation en boucle ouverte avec échelons de débit et identification d’un modèle représentatif simple',
                'Caractéristique statique entrée/sortie et commande en boucle ouverte par table de correspondance',
                'Synthèse de PID par la méthode de Broïda et par placement de pôles, avec anti-emballement, bruit de mesure et pré-filtre de consigne',
                'Synthèse d’une commande IMC avec trois réglages de filtre (λ = 1, 0,5 et 0,2), et anti-emballement',
                'Comparaison du PID et de l’IMC face aux changements de consigne et aux perturbations'
            ]
        },
        results: {
            en: 'Internal Model Control delivered better performance and stability against disturbances, provided the filter is well chosen.',
            fr: 'La commande par modèle interne offre plus de performance et de stabilité face aux perturbations, à condition de bien choisir le filtre.'
        },
        gallery: [
            'turbofan-schema-boucle-ouverte.png',
            'turbofan-echelon-identification.png',
            'turbofan-courbe-statique.png',
            'turbofan-pid-broida.jpg',
            'turbofan-placement-poles.jpg',
            'turbofan-antiwindup-1.jpg',
            'turbofan-antiwindup-2.jpg',
            'turbofan-prefiltre.jpg',
            'turbofan-schema-imc.jpg',
            'turbofan-imc-filtre-1.jpg',
            'turbofan-imc-filtre-3.jpg',
            'turbofan-imc-windup.jpg'
        ]
    },
    {
        id: 'doosan-m0617',
        brief: {
            objective: {
                en: "Teach the robot to pick up and place parts with a suction cup.",
                fr: "Apprendre au robot à saisir puis déposer des pièces avec une ventouse."
            },
            role: {
                en: "Programmed the joint and linear moves and controlled the suction cup from the pendant.",
                fr: "J’ai programmé les déplacements articulaires et linéaires et piloté la ventouse depuis le pupitre."
            }
        },
        pdf: 'rapport-tp-doosan-m0617.pdf',
        category: 'robotics',
        icon: 'bx-bot',
        year: '2026',
        github: '',
        demo: '',
        image: 'video-doosan-m0617.jpg',
        video: 'video-doosan-m0617.mp4',
        tags: ['Doosan M0617', 'Teach pendant Doosan', 'Cobots', 'Programmation robot', 'Pick & Place', 'E/S numériques', 'Denavit-Hartenberg', 'Cinématique', 'Travail en équipe'],
        title: {
            en: 'Doosan M0617 Cobot Programming and Modelling',
            fr: 'Programmation et modélisation du cobot Doosan M0617'
        },
        context: {
            en: 'IUT de Bourges – Advanced Robotics course, lab work in pairs/groups of three',
            fr: 'IUT de Bourges – UE Robotique Avancée, travaux pratiques en binôme/trinôme'
        },
        summary: {
            en: 'Programming the Doosan M0617 6-axis cobot with its teach pendant: JOG, hand guiding, MoveJ/MoveL trajectories and a pick & place application with a suction-cup gripper driven by digital outputs.',
            fr: 'Programmation du cobot 6 axes Doosan M0617 sur son teach pendant : pilotage JOG, co-manipulation, trajectoires MoveJ/MoveL et application pick & place avec une ventouse pilotée par sorties numériques.'
        },
        highlights: {
            en: [
                'Robot: Doosan M0617 6-axis cobot with a suction-cup gripper',
                'Software and tools: Doosan teach pendant, digital I/O, manufacturer documentation',
                'Manual JOG control in joint and Cartesian mode (base frame and tool frame)',
                'Identified and physically marked out the robot frames',
                'Hand-guided the cobot to identify configurations and singularities',
                'Programmed back-and-forth trajectories with MoveJ (joint) and MoveL (linear)',
                'Programmed a pick & place application with the suction cup driven by digital outputs',
                'Kinematic diagram and modified DH parameter table (Craig convention)',
                'Wrote a technical lab report'
            ],
            fr: [
                'Robot : cobot 6 axes Doosan M0617 équipé d’une ventouse',
                'Logiciels et outils : teach pendant Doosan, E/S numériques, documentation constructeur',
                'Pilotage manuel (JOG) en mode articulaire et opérationnel (repère base et repère outil)',
                'Identification et matérialisation des repères du robot',
                'Co-manipulation : guidage à la main, identification des configurations et singularités',
                'Programmation de trajectoires : aller-retour MoveJ (articulaire) / MoveL (linéaire)',
                "Programmation d'une application pick & place avec ventouse pilotée par sorties numériques",
                'Schéma cinématique et tableau des paramètres DH modifiés (convention de Craig)',
                'Rédaction du compte rendu technique'
            ]
        },
        gallery: [
            'doosan-cellule.jpg',
            'doosan-pendant-movej.jpg',
            'doosan-pendant-movel.jpg',
            'doosan-pendant-set-sortie.jpg',
            'doosan-variateur-convoyeur.jpg'
        ]
    },
    {
        id: 'universal-robots-ur3-ur5',
        brief: {
            objective: {
                en: "Learn how to move the two cobots accurately in joint and Cartesian coordinates.",
                fr: "Apprendre à déplacer les deux cobots avec précision en coordonnées articulaires et cartésiennes."
            },
            role: {
                en: "Programmed motions in PolyScope and modelled the arms’ kinematics.",
                fr: "J’ai programmé les déplacements sous PolyScope et modélisé la cinématique des bras."
            }
        },
        pdf: 'rapport-tp-universal-robots-ur5.pdf',
        category: 'robotics',
        icon: 'bx-joystick',
        year: '2026',
        github: '',
        demo: '',
        image: 'video-ur5-cobot.jpg',
        video: 'video-ur5-cobot.mp4',
        tags: ['Universal Robots', 'UR3', 'UR5', 'PolyScope', 'Cobots', 'Programmation robot', 'Singularités', 'Denavit-Hartenberg', 'Cinématique', 'Travail en équipe'],
        title: {
            en: 'Universal Robots UR3 & UR5 Cobot Programming and Modelling',
            fr: 'Programmation et modélisation des cobots Universal Robots UR3 et UR5'
        },
        context: {
            en: 'IUT de Bourges – Advanced Robotics course, lab work in pairs/groups of three',
            fr: 'IUT de Bourges – UE Robotique Avancée, travaux pratiques en binôme/trinôme'
        },
        summary: {
            en: 'Programming the UR3 and UR5 6-axis cobots in PolyScope: joint and Cartesian JOG, hand guiding, singularities, MoveJ/MoveL trajectories, kinematic diagrams and modified DH parameters.',
            fr: 'Programmation des cobots 6 axes UR3 et UR5 sous PolyScope : pilotage JOG articulaire et cartésien, co-manipulation, singularités, trajectoires MoveJ/MoveL, schémas cinématiques et paramètres DH modifiés.'
        },
        highlights: {
            en: [
                'Robots: Universal Robots UR3 and UR5 6-axis cobots',
                'Software and tools: PolyScope (Universal Robots teach pendant), manufacturer documentation',
                'Manual JOG control in joint and Cartesian mode (base frame and tool frame)',
                'Identified and physically marked out the robot frames',
                'Hand-guided the cobots to identify configurations and singularities',
                'Programmed back-and-forth trajectories with MoveJ (joint) and MoveL (linear)',
                'Kinematic diagrams and modified DH parameter tables (Craig convention)',
                'Wrote a technical lab report'
            ],
            fr: [
                'Robots : cobots 6 axes Universal Robots UR3 et UR5',
                'Logiciels et outils : PolyScope (pupitre Universal Robots), documentation constructeur',
                'Pilotage manuel (JOG) en mode articulaire et opérationnel (repère base et repère outil)',
                'Identification et matérialisation des repères du robot',
                'Co-manipulation : guidage à la main, identification des configurations et singularités',
                'Programmation de trajectoires : aller-retour MoveJ (articulaire) / MoveL (linéaire)',
                'Schémas cinématiques et tableaux des paramètres DH modifiés (convention de Craig)',
                'Rédaction du compte rendu technique'
            ]
        }
    },
    {
        id: 'fanuc-crx-delta',
        brief: {
            objective: {
                en: "Compare the programming of a six-axis cobot with that of a Delta for pick and place.",
                fr: "Comparer la programmation d’un cobot six axes à celle d’un robot Delta de prise et de dépose."
            },
            role: {
                en: "Worked with both teach pendants to jog the robots and program their movements.",
                fr: "J’ai utilisé les deux pupitres pour piloter les robots et programmer leurs déplacements."
            }
        },
        pdf: 'rapport-tp-fanuc-crx10ia.pdf',
        category: 'robotics',
        icon: 'bx-target-lock',
        year: '2026',
        github: '',
        demo: '',
        image: 'video-fanuc-crx.jpg',
        video: 'video-fanuc-crx.mp4',
        tags: ['Fanuc', 'CRX-10iA', 'Robot Delta', 'iPendant Fanuc', 'Robotique industrielle', 'Cobots', 'Programmation robot', 'Pick & Place', 'Cinématique', 'Travail en équipe'],
        title: {
            en: 'Fanuc CRX-10iA & Delta Robot Programming and Modelling',
            fr: 'Programmation et modélisation des robots Fanuc CRX-10iA et Delta'
        },
        context: {
            en: 'IUT de Bourges – Advanced Robotics course, lab work in pairs/groups of three',
            fr: 'IUT de Bourges – UE Robotique Avancée, travaux pratiques en binôme/trinôme'
        },
        summary: {
            en: 'Programming Fanuc robots on the tablet/iPendant: the CRX-10iA 6-axis cobot (JOG, hand guiding, MoveJ/MoveL trajectories) and a Delta parallel robot built for pick & place.',
            fr: 'Programmation de robots Fanuc sur tablette/iPendant : le cobot 6 axes CRX-10iA (pilotage JOG, co-manipulation, trajectoires MoveJ/MoveL) et un robot parallèle Delta dédié au pick & place.'
        },
        highlights: {
            en: [
                'Robots: Fanuc CRX-10iA 6-axis cobot and Fanuc Delta parallel pick & place robot',
                'Software and tools: Fanuc tablet/iPendant, manufacturer documentation',
                'Manual JOG control in joint and Cartesian mode (base frame and tool frame)',
                'Identified and physically marked out the robot frames',
                'Hand-guided the CRX-10iA to identify configurations and singularities',
                'Programmed back-and-forth trajectories with MoveJ (joint) and MoveL (linear)',
                'Worked with the Delta parallel robot for pick & place',
                'Kinematic diagrams and modified DH parameters (Craig convention)',
                'Wrote a technical lab report'
            ],
            fr: [
                'Robots : cobot 6 axes Fanuc CRX-10iA et robot parallèle Fanuc Delta de pick & place',
                'Logiciels et outils : tablette/iPendant Fanuc, documentation constructeur',
                'Pilotage manuel (JOG) en mode articulaire et opérationnel (repère base et repère outil)',
                'Identification et matérialisation des repères du robot',
                'Co-manipulation du CRX-10iA : guidage à la main, identification des configurations et singularités',
                'Programmation de trajectoires : aller-retour MoveJ (articulaire) / MoveL (linéaire)',
                'Prise en main du robot parallèle Delta pour le pick & place',
                'Schémas cinématiques et paramètres DH modifiés (convention de Craig)',
                'Rédaction du compte rendu technique'
            ]
        }
    },
    {
        id: 'obstacle-avoidance-robot',
        brief: {
            objective: {
                en: "Allow a mobile robot to continue moving when an obstacle gets in its path.",
                fr: "Permettre à un robot mobile de poursuivre son déplacement lorsqu’un obstacle se trouve sur sa trajectoire."
            },
            role: {
                en: "Integrated the distance sensors, programmed avoidance and motor control, and tested the robot with the team.",
                fr: "J’ai intégré les capteurs de distance, programmé l’évitement et la commande des moteurs, puis testé le robot en équipe."
            }
        },
        pdf: 'rapport-projet-evitement-obstacles.pdf',
        category: 'robotics',
        icon: 'bx-radar',
        year: '2025 – 2026',
        github: '',
        code: true,
        demo: '',
        image: 'video-robot-evitement-obstacles.jpg',
        video: 'video-robot-evitement-obstacles.mp4',
        tags: ['Mobile robotics', 'Sensors', 'Obstacle avoidance', 'Motor control'],
        title: {
            en: 'Autonomous Obstacle-Avoidance Mobile Robot',
            fr: "Robot mobile autonome d'évitement d'obstacles"
        },
        context: {
            en: 'Polytech Orléans – M1 team project',
            fr: "Polytech Orléans – projet d'équipe M1"
        },
        summary: {
            en: 'A mobile robot that detects obstacles with its sensors and finds its way around them on its own.',
            fr: "Un robot mobile qui détecte les obstacles grâce à ses capteurs et les contourne en toute autonomie."
        },
        highlights: {
            en: [
                'Integrated the distance sensors and read their data in real time',
                'Designed and programmed the obstacle-avoidance algorithm',
                'Implemented motor control for smooth, reliable movement',
                'Tested and tuned the robot as a team'
            ],
            fr: [
                'Intégration des capteurs de distance et lecture de leurs données en temps réel',
                "Conception et programmation de l'algorithme d'évitement d'obstacles",
                'Commande des moteurs pour des déplacements fluides et fiables',
                "Tests et réglages du robot en équipe"
            ]
        }
    },
    {
        id: 'staubli-tx60',
        brief: {
            objective: {
                en: "Program a six-axis arm to follow a path and move a series of parts.",
                fr: "Programmer un bras six axes pour suivre une trajectoire et déplacer une série de pièces."
            },
            role: {
                en: "Taught and simulated the points, then wrote the VAL3 trajectory and pick-and-place programs.",
                fr: "J’ai appris et simulé les points, puis écrit les programmes VAL3 de trajectoire et de prise et dépose."
            }
        },
        pdf: 'rapport-tp-staubli-tx60l.pdf',
        category: 'robotics',
        icon: 'bx-cog',
        year: '2026',
        github: '',
        demo: '',
        image: 'staubli-tp-robot.jpg',
        imageFit: 'contain',
        art: 'arm',
        tags: ['Stäubli TX60', 'VAL3', 'Stäubli Robotics Suite', 'Pick-and-place'],
        title: {
            en: 'Stäubli TX60 Industrial Robot Programming',
            fr: 'Programmation du robot industriel Stäubli TX60'
        },
        context: {
            en: 'Polytech Orléans – Industrial robotics lab (M1)',
            fr: 'Polytech Orléans – TP de robotique industrielle (M1)'
        },
        summary: {
            en: 'Programming a 6-axis industrial robot arm in VAL3 to follow trajectories and perform pick-and-place tasks.',
            fr: 'Programmation d’un bras robotique industriel 6 axes en VAL3 pour suivre des trajectoires et réaliser des tâches de pick-and-place.'
        },
        highlights: {
            en: [
                'Programmed the Stäubli TX60 6-axis robot in VAL3',
                'Used the teach pendant and Stäubli Robotics Suite to define and simulate motions',
                'Built trajectory and pick-and-place programs',
                'Wrote a VAL3 program with two nested loops (4 × 5) that offsets the pick and place points by 50 mm on each pass, closing and opening the gripper at each point'
            ],
            fr: [
                'Programmation du robot 6 axes Stäubli TX60 en VAL3',
                'Utilisation du pupitre et de Stäubli Robotics Suite pour définir et simuler les mouvements',
                'Réalisation de programmes de trajectoires et de pick-and-place',
                'Écriture d’un programme VAL3 à deux boucles imbriquées (4 × 5) qui décale de 50 mm les points de prise et de dépose à chaque passage, avec fermeture et ouverture de la pince à chaque point'
            ]
        },
        gallery: [
            { src: 'staubli-tp-robot.jpg', caption: { en: 'The Stäubli TX60 arm with its gripper above the plates', fr: 'Le bras Stäubli TX60 et sa pince au-dessus des plaques' } },
            { src: 'staubli-tp-code-val3.jpg', caption: { en: 'VAL3 program: two nested loops and offset approach points', fr: 'Programme VAL3 : deux boucles imbriquées et points d’approche décalés' } }
        ]
    },
    {
        id: 'dc-motor-speed-control',
        brief: {
            objective: {
                en: "Hold a DC motor at a target speed using a controller validated on a real bench.",
                fr: "Maintenir un moteur à courant continu à une vitesse de consigne avec un correcteur validé sur banc."
            },
            role: {
                en: "Collected measurements, compared two identification methods and tuned a PI controller.",
                fr: "J’ai acquis les mesures, comparé deux méthodes d’identification et réglé un correcteur PI."
            }
        },
        pdf: 'rapport-tp-asservissement-vitesse-mcc.pdf',
        category: 'control',
        icon: 'bx-tachometer',
        year: '2026',
        github: '',
        code: true,
        demo: '',
        image: 'illu-moteur-cc.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'motor',
        tags: ['MATLAB', 'LabVIEW', 'NI-USB 6008', 'Identification de Broïda', 'Moindres carrés (ARX)', 'Régulateur PI', 'Placement de pôles', 'Travail en groupe'],
        title: {
            en: 'DC Motor Speed Control',
            fr: "Asservissement en vitesse d'un moteur à courant continu"
        },
        context: {
            en: 'Polytech Orléans – Master MARS (M1) robotics lab, group work',
            fr: "Polytech Orléans – Master MARS (M1), TP de robotique, en groupe"
        },
        summary: {
            en: 'Modelling a DC motor, simulating it in MATLAB, tuning a speed controller and validating it on the real system.',
            fr: 'Modélisation d’un moteur à courant continu, simulation sous MATLAB, réglage d’un correcteur de vitesse et validation sur le système réel.'
        },
        highlights: {
            en: [
                'Acquired the input and output of an Escap DC motor (tachometer generator, NI-USB 6008) in LabVIEW and MATLAB with a multi-step excitation, Te = 5 ms',
                'Wrote the physical model of the motor (electrical and mechanical equations) and its block diagram',
                'Identified a first-order model with the Broïda method: K = 1.11, τ = 62.8 ms, no significant delay',
                'Identified a second-order discrete ARX model by least squares: R² = 98.79 %, stable (a₁ + a₂ < 1)',
                'Compared the two methods (accuracy, stability, complexity, use for digital control)',
                'Designed a PI controller by pole placement (ξ = 0.85, ωn = 47.7 rad/s, Kp = 3.69, Ki = 128.9) to get less than 10 % overshoot and a closed-loop response time three times shorter'
            ],
            fr: [
                'Acquisition de l’entrée et de la sortie d’un moteur à courant continu Escap (génératrice tachymétrique, NI-USB 6008) sous LabVIEW et MATLAB avec une excitation à paliers multiples, Te = 5 ms',
                'Écriture du modèle physique du moteur (équations électrique et mécanique) et de son schéma synoptique',
                'Identification d’un modèle du premier ordre par la méthode de Broïda : K = 1,11, τ = 62,8 ms, pas de retard significatif',
                'Identification d’un modèle ARX discret d’ordre 2 par moindres carrés : R² = 98,79 %, stable (a₁ + a₂ < 1)',
                'Comparaison des deux méthodes (précision, stabilité, complexité, usage en commande numérique)',
                'Synthèse d’un régulateur PI par placement de pôles (ξ = 0,85, ωn = 47,7 rad/s, Kp = 3,69, Ki = 128,9) pour un dépassement inférieur à 10 % et un temps de réponse en boucle fermée trois fois plus court'
            ]
        },
        results: {
            en: 'Both identifications are consistent and stable; least squares fits the measurements best (R² = 98.79 %), while Broïda is quicker and easier to interpret. The PI controller was sized to meet the overshoot and response-time requirements.',
            fr: 'Les deux identifications sont cohérentes et stables ; les moindres carrés suivent le mieux les mesures (R² = 98,79 %), tandis que Broïda est plus rapide et plus simple à interpréter. Le régulateur PI a été dimensionné pour respecter le cahier des charges de dépassement et de rapidité.'
        }
    },
    {
        id: 'climax-plc-robot-arm',
        brief: {
            objective: {
                en: "Turn an industrial handling sequence into a program that runs on the CLIMAX arm.",
                fr: "Transformer un cycle industriel de manutention en programme exécutable sur le bras CLIMAX."
            },
            role: {
                en: "Mapped the PLC inputs and outputs, built the Grafcet and translated it into Ladder logic.",
                fr: "J’ai répertorié les entrées et sorties de l’automate, construit le Grafcet et l’ai traduit en Ladder."
            }
        },
        category: 'automation',
        icon: 'bx-git-merge',
        year: '2026',
        github: '',
        demo: '',
        image: 'illu-climax.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'cobot',
        imageFit: 'cover',
        tags: ['PLC', 'TSX 3705', 'PL7-Pro', 'Grafcet (SFC)', 'Ladder', 'Temporisateurs', 'Compteurs', 'Travail en équipe'],
        title: {
            en: 'Robotic Arm Control with a PLC (CLIMAX)',
            fr: 'Commande d’un bras robotique par automate (CLIMAX)'
        },
        context: {
            en: 'Polytech Orléans – Industrial automation lab (M1), group of four, supervised by Mr. Mustafa Elahres',
            fr: 'Polytech Orléans – TP d’automatisme (M1), en groupe de quatre, encadré par M. Mustafa Elahres'
        },
        summary: {
            en: 'Programming a TSX 3705 PLC with PL7-Pro to drive the CLIMAX manipulator arm (8 movements, 3 double-acting and 2 single-acting cylinders): a free 8-step Grafcet, then an industrial “french-fry factory” cycle with timers and a counter.',
            fr: 'Programmation d’un automate TSX 3705 sous PL7-Pro pour piloter le bras manipulateur CLIMAX (8 mouvements, 3 vérins double effet et 2 simple effet) : un Grafcet libre de 8 étapes, puis un cycle industriel « usine de frites » avec temporisateurs et compteur.'
        },
        highlights: {
            en: [
                'Built the I/O mnemonic tables (limit switches, start/auto/service/emergency stop inputs, cylinder outputs and indicator lamps)',
                'Part 1: designed a free 8-step Grafcet (arm out, up, in, down, rotate right, close gripper, rotate left, open gripper) starting from the initial conditions',
                'Implemented it in PL7-Pro: Grafcet chart, one Ladder page per transition (%X(n)→%X(n+1)) and a POST section linking each step bit to its physical output',
                'Part 2: “french-fry factory” cycle: grab the basket, lift, 5 s draining timer (Temp1, TON), rotate, 5 s salting timer (Temp2)',
                'Programmed the shaking loop (down + up, repeated 3 times) with an up-counter Ca (CP = 3), a COMPARE block (Ca.P < 3) and automatic reset at the start of each cycle',
                'Tested and validated the complete cycle on the real CLIMAX arm with the teacher'
            ],
            fr: [
                'Construction des tables de mnémoniques des entrées/sorties (fins de course, marche/auto/mise en service/arrêt d’urgence, vérins, voyants)',
                'Partie 1 : Grafcet libre de 8 étapes (sortie du bras, montée, rentrée, descente, rotation droite, fermeture de la pince, rotation gauche, ouverture de la pince) à partir des conditions initiales',
                'Implémentation sous PL7-Pro : chart Grafcet, une page Ladder par transition (%X(n)→%X(n+1)) et section POST associant chaque bit d’étape à sa sortie physique',
                'Partie 2 : cycle « usine de frites » : saisie du panier, montée, temporisation d’égouttage de 5 s (Temp1, TON), rotation, temporisation d’ajout du sel de 5 s (Temp2)',
                'Boucle de secouage (descente + montée, répétée 3 fois) avec un compteur ascendant Ca (CP = 3), un bloc COMPARE (Ca.P < 3) et remise à zéro automatique en début de cycle',
                'Test et validation du cycle complet sur le bras CLIMAX réel en présence de l’enseignant'
            ]
        },
        results: {
            en: 'The complete french-fry cycle was tested and validated on the real CLIMAX arm. The lab showed that Grafcet and Ladder map directly onto each other, and introduced timers and counters.',
            fr: 'Le cycle complet de l’usine de frites a été testé et validé sur le bras CLIMAX réel. Ce TP a montré la correspondance directe entre Grafcet et Ladder, et introduit les temporisateurs et les compteurs.'
        },
        gallery: [
            { src: 'climax-mnemoniques.png', caption: { en: 'I/O mnemonic tables', fr: 'Tables des mnémoniques des entrées/sorties' } },
            { src: 'climax-grafcet-partie1.png', caption: { en: 'Part 1: free 8-step Grafcet', fr: 'Partie 1 : Grafcet libre de 8 étapes' } },
            { src: 'climax-ladder-transitions.png', caption: { en: 'Ladder: the 9 transitions of part 1', fr: 'Ladder : les 9 transitions de la partie 1' } },
            { src: 'climax-temporisateur-compteur.png', caption: { en: 'Part 2: Temp1 timer (TON, 5 s) and Ca counter (CP = 3)', fr: 'Partie 2 : temporisateur Temp1 (TON, 5 s) et compteur Ca (CP = 3)' } },
            { src: 'climax-post-partie2.png', caption: { en: 'POST section of part 2 and summary of the transitions', fr: 'Section POST de la partie 2 et résumé des transitions' } }
        ]
    },
    {
        id: 'arduino-mkr-iot',
        brief: {
            objective: {
                en: "Build connected embedded systems from end to end: read sensors, drive actuators, then send the data over Wi-Fi to the cloud to follow it remotely.",
                fr: "Concevoir des systèmes embarqués connectés de bout en bout : lire des capteurs, piloter des actionneurs, puis transmettre les données en Wi-Fi vers le cloud pour les suivre à distance."
            },
            role: {
                en: "Programmed the Arduino MKR and its IoT Carrier in C/C++, built the turbocharger alert system and set up the Arduino IoT Cloud dashboard.",
                fr: "J’ai programmé l’Arduino MKR et sa carte IoT Carrier en C/C++, réalisé le système d’alerte du turbocompresseur et configuré le tableau de bord Arduino IoT Cloud."
            }
        },
        category: 'iot',
        icon: 'bx-chip',
        year: '2026',
        github: '',
        demo: '',
        image: 'iot-mkr-leds.jpg',
        imageFit: 'cover',
        art: 'chip',
        tags: ['Arduino MKR', 'MKR IoT Carrier', 'C/C++', 'I²C', 'LSM6DSOX', 'BME688', 'Wi-Fi', 'Arduino IoT Cloud'],
        title: {
            en: 'Connected Embedded Systems – Arduino MKR IoT Carrier and IoT Cloud',
            fr: 'Systèmes embarqués connectés – Arduino MKR IoT Carrier et IoT Cloud'
        },
        context: {
            en: 'Embedded systems and IoT lab work',
            fr: 'TP de systèmes embarqués et IoT'
        },
        summary: {
            en: "Reading sensors and driving actuators on an Arduino MKR with the MKR IoT Carrier, a simulated turbocharger alert system with a colour code, then sending the data over Wi-Fi to an Arduino IoT Cloud dashboard.",
            fr: "Lecture de capteurs et pilotage d’actionneurs sur Arduino MKR avec la carte MKR IoT Carrier, système d’alerte simulé d’un turbocompresseur avec code couleur, puis envoi des données en Wi-Fi vers un tableau de bord Arduino IoT Cloud."
        },
        highlights: {
            en: [
                "Sensor reading in C/C++ on the Arduino MKR and the MKR IoT Carrier: pressure and altitude calculation, gestures (APDS-9960, I²C), LSM6DSOX inertial unit with tilt-angle calculation, PIR presence detector and air quality (BME688)",
                "Actuators: 5 RGB LEDs, 2 relays and the built-in screen to show the information",
                "Alert system: simulated monitoring of a turbocharger, with a colour code based on pressure and temperature (normal / warning / alert)",
                "IoT deployment: a device configured on Arduino IoT Cloud, Wi-Fi connection, temperature and humidity sent every second, and a dashboard with live gauges and curves"
            ],
            fr: [
                "Acquisition de capteurs en C/C++ sur Arduino MKR et carte MKR IoT Carrier : pression et calcul d’altitude, gestes (APDS-9960, I²C), centrale inertielle LSM6DSOX avec calcul des angles d’inclinaison, détecteur de présence PIR et qualité de l’air (BME688)",
                "Pilotage d’actionneurs : 5 LEDs RGB, 2 relais et l’écran intégré pour afficher les informations",
                "Système d’alerte : surveillance simulée d’un turbocompresseur avec code couleur selon la pression et la température (normal / attention / alerte)",
                "Déploiement IoT : configuration d’un objet sur Arduino IoT Cloud, connexion Wi-Fi, envoi de la température et de l’humidité chaque seconde et création d’un tableau de bord (jauges et courbes en direct)"
            ]
        },
        gallery: [
            { src: 'iot-mkr-leds.jpg', caption: { en: 'Turbocharger alert: the 5 RGB LEDs change colour with the state', fr: 'Alerte turbocompresseur : les 5 LEDs RGB changent de couleur selon l’état' } },
            { src: 'iot-mkr-ecran.jpg', caption: { en: 'Built-in screen showing pressure and temperature (1.3 bar, 81 °C)', fr: 'Écran intégré : pression et température (1,3 bar, 81 °C)' } },
            { src: 'iot-cloud-dashboard.jpg', caption: { en: 'Arduino IoT Cloud dashboard: live humidity and temperature', fr: 'Tableau de bord Arduino IoT Cloud : humidité et température en direct' } }
        ]
    },
    {
        id: 'greenhouse-monitoring',
        brief: {
            objective: {
                en: "Automate greenhouse monitoring.",
                fr: "Automatiser le suivi de la serre."
            },
            role: {
                en: "Designed the prototype and its dashboard.",
                fr: "J’ai conçu le prototype et son tableau de bord."
            },
            intro: {
                en: "Track the greenhouse temperature and humidity and control its window remotely.",
                fr: "Suivre la température et l’humidité de la serre et piloter sa fenêtre à distance."
            },
            outcome: {
                en: "Validated readings every 2 seconds on the prototype.",
                fr: "Des mesures toutes les 2 s, validées sur le prototype."
            },
            phases: [
                {
                    title: {
                        en: "Analyse the requirements",
                        fr: "Analyser les besoins"
                    },
                    description: {
                        en: "Define what to measure and which equipment to control.",
                        fr: "Définir les mesures et les commandes."
                    }
                },
                {
                    title: {
                        en: "Build the prototype",
                        fr: "Construire le prototype"
                    },
                    description: {
                        en: "Connect the sensors to the microcontroller.",
                        fr: "Relier les capteurs au microcontrôleur."
                    }
                },
                {
                    title: {
                        en: "Program the dashboard",
                        fr: "Programmer la supervision"
                    },
                    description: {
                        en: "Show readings and control the window.",
                        fr: "Afficher les mesures et piloter la fenêtre."
                    }
                },
                {
                    title: {
                        en: "Test and validate",
                        fr: "Tester et valider"
                    },
                    description: {
                        en: "Check the readings and automatic opening.",
                        fr: "Vérifier les mesures et l’ouverture automatique."
                    }
                }
            ]
        },
        pdf: 'memoire-pfe-serre-solaire-iot.pdf',
        downloads: [
            { file: 'pfe-schema-synoptique.pdf', icon: 'bx-sitemap', label: { en: 'Block diagram (PDF)', fr: 'Schéma synoptique (PDF)' } },
            { file: 'pfe-circuit-prototype.pdf', icon: 'bx-chip', label: { en: 'Prototype circuit (PDF)', fr: 'Circuit du prototype (PDF)' } }
        ],
        category: 'iot',
        icon: 'bx-leaf',
        year: '2022',
        github: '',
        code: true,
        demo: '',
        image: 'green-energy-park-serre.jpg',
        video: 'video-green-energy-park.mp4',
        art: 'chip',
        tags: ['IoT', 'MQTT', 'Node-RED', 'MySQL', 'ESP8266 (NodeMCU)', 'DHT22', 'SysML', 'Web/mobile app', 'Real-time dashboard'],
        title: {
            en: 'Greenhouse Monitoring Application',
            fr: 'Application de supervision de serre'
        },
        context: {
            en: 'Green Energy Park (IRESEN / UM6P) – Final-year internship',
            fr: 'Green Energy Park (IRESEN / UM6P) – Stage de fin d’études'
        },
        summary: {
            en: 'A web and mobile app to monitor, control and log sensor data from a greenhouse used to heat sewage sludge.',
            fr: 'Une application web et mobile pour superviser, piloter et enregistrer les données des capteurs d’une serre de chauffage des boues.'
        },
        highlights: {
            en: [
                'Final-year project of the professional bachelor’s degree at Green Energy Park (IRESEN / UM6P): a web and mobile platform to monitor, control and log a solar-powered sewage-sludge drying greenhouse',
                'Functional analysis (SADT, FAST) and SysML modelling (requirement and use-case diagrams): eight requirements, from real-time monitoring to remote control of windows and fans and data storage',
                'Built a prototype greenhouse: two DHT22 sensors (inside and outside), an SG90 servomotor for the window, an LCD screen and a NodeMCU ESP8266 programmed in the Arduino IDE; the fan is simulated by an LED',
                'Chose the architecture ESP8266 → MQTT (Mosquitto broker) → Node-RED → MySQL, with a real-time dashboard on web and mobile and automatic or manual window control',
                'Validated the full chain on the prototype (measurement every 2 s, automatic window opening on humidity, data archived in MySQL), then sized the real system: two boards (greenhouse and compound parabolic collector field), industrial hardware and four supervision pages',
                'Cut manual data collection time by 70%'
            ],
            fr: [
                'Projet de fin d’études de la licence professionnelle au Green Energy Park (IRESEN / UM6P) : une plateforme web et mobile de suivi, de contrôle et d’enregistrement des données d’une serre de séchage solaire des boues d’épuration',
                'Analyse fonctionnelle (SADT, FAST) et modélisation SysML (diagrammes des exigences et des cas d’utilisation) : huit exigences, du suivi en temps réel au pilotage à distance des fenêtres et des ventilateurs et au stockage des données',
                'Réalisation d’un prototype de serre : deux capteurs DHT22 (intérieur et extérieur), un servomoteur SG90 pour la fenêtre, un écran LCD et un NodeMCU ESP8266 programmé sous Arduino IDE ; le ventilateur est simulé par une LED',
                'Choix de l’architecture ESP8266 → MQTT (courtier Mosquitto) → Node-RED → MySQL, avec un tableau de bord temps réel web et mobile et un contrôle automatique ou manuel des fenêtres',
                'Validation de toute la chaîne sur le prototype (mesure toutes les 2 s, ouverture automatique de la fenêtre selon l’humidité, données archivées dans MySQL), puis dimensionnement du système réel : deux cartes (serre et champ de capteurs paraboliques composés), matériel industriel et quatre pages de supervision',
                'Réduction de 70 % du temps de collecte manuelle'
            ]
        },
        results: {
            en: 'The sensor → ESP8266 → MQTT → Node-RED → MySQL chain was validated under real operating conditions on the prototype, and the architecture was extended to the real greenhouse and its collector field. Next steps are commissioning on site, industrial humidity sensors and a secured platform (MQTT authentication, TLS).',
            fr: 'La chaîne capteur → ESP8266 → MQTT → Node-RED → MySQL a été validée en conditions réelles de fonctionnement sur le prototype, et l’architecture a été étendue à la serre réelle et à son champ de capteurs. Les suites prévues sont la mise en service sur site, des capteurs d’humidité industriels et une plateforme sécurisée (authentification MQTT, TLS).'
        },
        gallery: [
            { src: 'green-energy-park-serre.jpg', caption: { en: 'The greenhouse model with its sensors and the live monitoring dashboard', fr: 'La maquette de serre, ses capteurs et le tableau de bord de supervision en direct' } },
            { src: 'pfe-serre-3d-perspective.png', caption: { en: '3D model: greenhouse, ducts and compound parabolic collectors', fr: 'Modèle 3D : serre, gaines et capteurs paraboliques composés' } },
            { src: 'pfe-circuit-prototype.png', caption: { en: 'Prototype wiring: NodeMCU ESP8266, two DHT22, SG90 servomotor, LCD screen and LED', fr: 'Câblage du prototype : NodeMCU ESP8266, deux DHT22, servomoteur SG90, écran LCD et LED' } },
            { src: 'pfe-serre-3d-face.png', caption: { en: '3D model of the drying greenhouse and its collector field: front view', fr: 'Modèle 3D de la serre de séchage et de son champ de capteurs : vue de face' } },
            { src: 'pfe-sysml-exigences.png', caption: { en: 'SysML requirement diagram of the intelligent greenhouse', fr: 'Diagramme des exigences SysML de la serre intelligente' } },
            { src: 'pfe-cas-utilisation.png', caption: { en: 'Use-case diagram of the monitoring and control platform', fr: 'Diagramme des cas d’utilisation de la plateforme de suivi et de contrôle' } },
            { src: 'pfe-organigramme.png', caption: { en: 'Operating flowchart: measurement, automatic or manual window opening, shutdown', fr: 'Organigramme de fonctionnement : mesure, ouverture automatique ou manuelle de la fenêtre, arrêt' } },
            { src: 'pfe-schema-synoptique.png', caption: { en: 'Block diagram of the real system: greenhouse and collector-field boards, MQTT broker, Node-RED and database', fr: 'Schéma synoptique du système réel : cartes de la serre et du champ de capteurs, courtier MQTT, Node-RED et base de données' } }
        ]
    },
    {
        id: 'point-cloud-3d',
        brief: {
            objective: {
                en: "Make point clouds easier to inspect and manipulate in 3D.",
                fr: "Faciliter l’exploration et la manipulation de nuages de points en 3D."
            },
            role: {
                en: "Developed Python examples with Open3D, PyVista and simple Tkinter interfaces.",
                fr: "J’ai développé des exemples en Python avec Open3D, PyVista et des interfaces Tkinter."
            }
        },
        category: 'programming',
        icon: 'bx-cube-alt',
        year: '2026',
        github: '',
        code: true,
        demo: '',
        image: '',
        art: 'lidar',
        tags: ['Python', 'Open3D', 'PyVista', 'Tkinter'],
        title: {
            en: 'Point Clouds & 3D Visualisation',
            fr: 'Nuages de points & visualisation 3D'
        },
        context: {
            en: 'Self-training',
            fr: 'Autoformation'
        },
        summary: {
            en: 'Exploring point clouds and 3D visualisation in Python with Open3D and PyVista, wrapped in simple Tkinter interfaces.',
            fr: 'Exploration des nuages de points et de la visualisation 3D en Python avec Open3D et PyVista, dans des interfaces Tkinter simples.'
        },
        highlights: {
            en: [
                'Loading, processing and displaying point clouds with Open3D',
                '3D visualisation with PyVista',
                'Python GUIs with Tkinter'
            ],
            fr: [
                'Chargement, traitement et affichage de nuages de points avec Open3D',
                'Visualisation 3D avec PyVista',
                'Interfaces graphiques Python avec Tkinter'
            ]
        }
    },
    {
        id: 'client-reporting',
        brief: {
            objective: {
                en: "Reduce the manual work of preparing monthly reports.",
                fr: "Réduire la préparation manuelle des rapports mensuels."
            },
            role: {
                en: "Analysed client processes and built KPI dashboards and automated Power BI reports.",
                fr: "J’ai analysé les processus clients et créé des tableaux de bord et des rapports automatisés sous Power BI."
            }
        },
        category: 'digital',
        icon: 'bx-bar-chart-alt-2',
        year: '2023 – 2024',
        github: '',
        code: true,
        demo: '',
        image: 'illu-reporting.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'dashboard',
        tags: ['Power BI', 'Google Data Studio', 'Dashboards', 'Training'],
        title: {
            en: 'Client Dashboards & Automated Reporting',
            fr: 'Tableaux de bord & reporting client automatisé'
        },
        context: {
            en: 'DB Growth – Digital Transformation Consultant',
            fr: 'DB Growth – Consultante en transformation digitale'
        },
        summary: {
            en: 'Analysing client processes and replacing manual reporting with monthly KPI dashboards and automated Power BI reports.',
            fr: 'Analyse des processus clients et remplacement du reporting manuel par des tableaux de bord KPI mensuels et des rapports Power BI automatisés.'
        },
        highlights: {
            en: [
                'Analysed client processes and selected digital solutions',
                'Designed KPI dashboards in Power BI and Google Data Studio',
                'Trained end users on the new tools'
            ],
            fr: [
                'Analyse des processus clients et choix des solutions digitales',
                'Conception de tableaux de bord KPI dans Power BI et Google Data Studio',
                'Formation des utilisateurs aux nouveaux outils'
            ]
        }
    },
    {
        id: 'crm-digitalisation',
        brief: {
            objective: {
                en: "Centralise sales activity and simplify follow-up with a CRM.",
                fr: "Centraliser l’activité commerciale et simplifier le suivi avec un CRM."
            },
            role: {
                en: "Gathered requirements, wrote specifications and coordinated rollout and follow-up.",
                fr: "J’ai recueilli les besoins, rédigé le cahier des charges et coordonné le déploiement et le suivi."
            }
        },
        category: 'digital',
        icon: 'bx-network-chart',
        year: '2022 – 2025',
        github: '',
        code: true,
        demo: '',
        image: 'illu-crm.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        art: 'network',
        tags: ['CRM / ERP', 'Specifications', 'Change management', 'SAP Ariba'],
        title: {
            en: 'CRM Rollout & Digitalisation Projects',
            fr: 'Déploiement CRM & projets de digitalisation'
        },
        context: {
            en: 'BROS-COM – Digital Transformation Project Manager',
            fr: 'BROS-COM – Cheffe de projet transformation digitale'
        },
        summary: {
            en: 'Leading digitalisation projects end to end, including a CRM rollout that increased sales productivity.',
            fr: 'Pilotage de projets de digitalisation de bout en bout, dont le déploiement d’un CRM qui a augmenté la productivité commerciale.'
        },
        highlights: {
            en: [
                'Requirements gathering, specifications, planning and follow-up',
                'Rolled out a CRM system and connected the business to SAP Ariba',
                'Coordinated technical and business teams and reported to management'
            ],
            fr: [
                'Recueil des besoins, cahier des charges, planification et suivi',
                'Déploiement d’un CRM et connexion de l’entreprise à SAP Ariba',
                'Coordination des équipes techniques et métiers, reporting à la direction'
            ]
        }
    },
    {
        id: 'dc-machine-lab',
        brief: {
            objective: {
                en: "Compare how a DC machine behaves as a generator and as a motor.",
                fr: "Comparer le comportement d’une machine à courant continu en génératrice et en moteur."
            },
            role: {
                en: "Measured and plotted the electrical and mechanical characteristics under different operating conditions.",
                fr: "J’ai relevé et tracé les caractéristiques électriques et mécaniques dans plusieurs conditions de fonctionnement."
            }
        },
        pdf: 'rapport-tp-machine-courant-continu.pdf',
        category: 'electrotechnique',
        icon: 'bx-bolt-circle',
        year: '2026',
        github: '',
        demo: '',
        image: 'electro-mcc-caracteristique-vide.png',
        imageFit: 'contain',
        tags: ['DC machine', 'Separately excited', 'Test bench', 'Characterisation', 'Électrotechnique', 'Travail en binôme'],
        title: {
            en: 'DC Machine Lab: Generator and Motor Operation',
            fr: 'TP machine à courant continu : fonctionnement génératrice et moteur'
        },
        context: {
            en: 'Polytech Orléans – Electrical engineering lab (M1), pair work, supervised by Mr. Hervé Lailheugue',
            fr: 'Polytech Orléans – TP d’électrotechnique (M1), en binôme, encadré par M. Hervé Lailheugue'
        },
        summary: {
            en: 'Experimental study of a separately excited DC machine run first as a generator, then as a motor, to record and analyse its electrical and mechanical characteristics.',
            fr: 'Étude expérimentale d’une machine à courant continu à excitation indépendante, utilisée d’abord en génératrice puis en moteur, pour relever et analyser ses caractéristiques électriques et mécaniques.'
        },
        highlights: {
            en: [
                'Generator mode: drove the machine with an induction motor and plotted the no-load curve Ea = f(Ie), showing magnetic saturation and hysteresis (rising vs. falling Ie)',
                'Loaded the generator at Ie = 0.75 A (rated Ia = 6.8 A) and plotted Ua = f(Ia): voltage drop explained by the armature resistance',
                'Plotted the regulation characteristic Ie = f(Ia) at constant Ua = 110 V',
                'Measured the armature resistance (Ra ≈ 4.11 Ω against 4.2 Ω in the datasheet) and set up the generator energy balance Pu = Pa − Pc − Pj',
                'Motor mode: power balance at 6 load points, computed Cu, Pu and efficiency from Ua·Ia − Ra·Ia² − (Pf + Pm), and plotted Cu = f(n), η = f(Pu) and Ia = f(Cu)'
            ],
            fr: [
                'Mode génératrice : entraînement par un moteur asynchrone et tracé de la caractéristique à vide Ea = f(Ie), avec mise en évidence de la saturation magnétique et de l’hystérésis (Ie croissant puis décroissant)',
                'Mise en charge de la génératrice à Ie = 0,75 A (Ia nominal = 6,8 A) et tracé de Ua = f(Ia) : chute de tension expliquée par la résistance d’induit',
                'Tracé de la caractéristique de réglage Ie = f(Ia) à Ua constante = 110 V',
                'Mesure de la résistance d’induit (Ra ≈ 4,11 Ω contre 4,2 Ω en annexe) et écriture du bilan énergétique de la génératrice Pu = Pa − Pc − Pj',
                'Mode moteur : bilan de puissance sur 6 points de charge, calcul de Cu, Pu et du rendement à partir de Ua·Ia − Ra·Ia² − (Pf + Pm), et tracé de Cu = f(n), η = f(Pu) et Ia = f(Cu)'
            ]
        },
        results: {
            en: 'The measurements matched the theory: saturation and hysteresis in the no-load curve, a decreasing Ua = f(Ia), nearly constant speed whatever the load, a linear Ia = f(Cu) and an efficiency that rises with the useful power.',
            fr: 'Les mesures sont cohérentes avec la théorie : saturation et hystérésis sur la caractéristique à vide, Ua = f(Ia) décroissante, vitesse quasi constante quelle que soit la charge, Ia = f(Cu) linéaire et rendement croissant avec la puissance utile.'
        },
        gallery: [
            { src: 'electro-mcc-caracteristique-vide.png', caption: { en: 'No-load characteristic Ea = f(Ie): saturation and hysteresis', fr: 'Caractéristique à vide Ea = f(Ie) : saturation et hystérésis' } },
            { src: 'electro-mcc-caracteristique-charge.png', caption: { en: 'Load characteristic Ua = f(Ia)', fr: 'Caractéristique en charge Ua = f(Ia)' } },
            { src: 'electro-mcc-caracteristique-reglage.png', caption: { en: 'Regulation characteristic Ie = f(Ia) at Ua = 110 V', fr: 'Caractéristique de réglage Ie = f(Ia) à Ua = 110 V' } },
            { src: 'electro-mcc-couple-vitesse.png', caption: { en: 'Motor mode: Cu = f(n)', fr: 'Mode moteur : Cu = f(n)' } },
            { src: 'electro-mcc-rendement.png', caption: { en: 'Motor mode: efficiency η = f(Pu)', fr: 'Mode moteur : rendement η = f(Pu)' } },
            { src: 'electro-mcc-courant-couple.png', caption: { en: 'Motor mode: Ia = f(Cu)', fr: 'Mode moteur : Ia = f(Cu)' } }
        ]
    },
    {
        id: 'induction-motor-lab',
        brief: {
            objective: {
                en: "Check whether the three-phase motor meets its specifications on a test bench.",
                fr: "Vérifier sur banc si le moteur triphasé respecte les caractéristiques du constructeur."
            },
            role: {
                en: "Measured speed, torque and current, and analysed efficiency and start-up behaviour.",
                fr: "J’ai relevé vitesse, couple et courant, puis analysé le rendement et le démarrage."
            }
        },
        pdf: 'rapport-tp-moteur-asynchrone.pdf',
        category: 'electrotechnique',
        icon: 'bx-bolt-circle',
        year: '2026',
        github: '',
        demo: '',
        image: 'illu-moteur-asynchrone.webp',
        illustration: true,   // generic picture, not the actual lab equipment
        imageFit: 'cover',
        tags: ['Induction motor', 'Powder brake', 'Oscilloscope', 'Efficiency', 'Électrotechnique', 'Travail en binôme'],
        title: {
            en: 'Three-Phase Induction Motor Test Bench',
            fr: 'TP moteur asynchrone triphasé sur banc d’essai'
        },
        context: {
            en: 'Polytech Orléans – Electrical engineering lab (M1), pair work, supervised by Mr. Hervé Lailheugue',
            fr: 'Polytech Orléans – TP d’électrotechnique (M1), en binôme, encadré par M. Hervé Lailheugue'
        },
        summary: {
            en: 'Checking the datasheet of a 1.5 kW induction motor on a test bench (powder brake, torque sensor, tachometer dynamo): efficiency curve and starting current.',
            fr: 'Vérification des données constructeur d’un moteur asynchrone de 1,5 kW sur banc d’essai (frein à poudre, capteur de couple, dynamo tachymétrique) : courbe de rendement et courant de démarrage.'
        },
        highlights: {
            en: [
                'Written preparation: read the LS90L-1.5 kW datasheet and checked the rated current (3.70 A computed vs 3.4 A) and torque (10.03 N·m vs 10 N·m); chose the star (Y) coupling on the 400 V network',
                'Wired the motor on the three-phase network through a starter, with a clamp meter and a series ammeter, and loaded it with a powder brake',
                'Recorded input power, current, useful power, speed, torque and efficiency at 6 load points, and verified Pu = T·Ω (1.526 kW vs 1.55 kW measured, about 1.5 % gap)',
                'Plotted the efficiency η against Pu/Pu,nom: maximum of 81.3 % around mid-load and 79.9 % at rated load, against 79.4 % announced',
                'Captured the start-up on an oscilloscope (current probe and tachometer dynamo): about 28 A inrush, 1600 rpm steady speed, start-up time of 0.5 to 0.75 s'
            ],
            fr: [
                'Préparation écrite : relevé des données du moteur LS90L-1,5 kW et vérification du courant nominal (3,70 A calculé pour 3,4 A) et du couple nominal (10,03 N·m pour 10 N·m) ; choix du couplage étoile (Y) sur le réseau 400 V',
                'Câblage du moteur sur le réseau triphasé via un démarreur, avec pince de mesure et ampèremètre en série, et mise en charge par un frein à poudre',
                'Relevé de la puissance absorbée, du courant, de la puissance utile, de la vitesse, du couple et du rendement sur 6 points de charge, et vérification de Pu = T·Ω (1,526 kW calculé contre 1,55 kW mesuré, écart d’environ 1,5 %)',
                'Tracé du rendement η en fonction de Pu/Pu,nom : maximum de 81,3 % vers la mi-charge et 79,9 % à charge nominale, pour 79,4 % annoncé',
                'Visualisation du démarrage à l’oscilloscope (sonde de courant et dynamo tachymétrique) : appel de courant d’environ 28 A, vitesse établie de 1600 tr/min, temps de démarrage de 0,5 à 0,75 s'
            ]
        },
        results: {
            en: 'The measured efficiency stays within 1 % of the manufacturer’s 79.4 % at rated load, and the start-up shows the typical inrush current of an induction motor, which falls as the back-EMF builds up with speed.',
            fr: 'Le rendement mesuré reste à moins de 1 % des 79,4 % du constructeur à charge nominale, et le démarrage met en évidence l’appel de courant typique d’un moteur asynchrone, qui diminue quand la force contre-électromotrice augmente avec la vitesse.'
        },
        gallery: [
            { src: 'electro-mas-schema-montage.png', caption: { en: 'Test bench wiring diagram (starter, clamp meter, powder brake, tachometer dynamo)', fr: 'Schéma du montage (démarreur, pince, frein à poudre, dynamo tachymétrique)' } },
            { src: 'electro-mas-plaque.jpg', caption: { en: 'Motor nameplate', fr: 'Plaque signalétique du moteur' } },
            { src: 'electro-mas-modmeca.jpg', caption: { en: 'MODMECA 3: power, speed and torque display', fr: 'MODMECA 3 : affichage de la puissance, de la vitesse et du couple' } },
            { src: 'electro-mas-rendement.png', caption: { en: 'Efficiency η as a function of Pu / Pu,nom', fr: 'Rendement η en fonction de Pu / Pu,nom' } },
            { src: 'electro-mas-schema-demarrage.png', caption: { en: 'Start-up measurement diagram (current probe, tachometer dynamo)', fr: 'Schéma de mesure du démarrage (sonde de courant, dynamo tachymétrique)' } },
            { src: 'electro-mas-oscillogramme.jpg', caption: { en: 'Start-up oscillogram: current and speed', fr: 'Oscillogramme du démarrage : courant et vitesse' } }
        ]
    },
    {
        id: 'three-phase-transformer-lab',
        brief: {
            objective: {
                en: "Use bench measurements to build an equivalent electrical model of the transformer.",
                fr: "Utiliser les mesures sur banc pour établir un modèle électrique équivalent du transformateur."
            },
            role: {
                en: "Used no-load and short-circuit tests to determine the Kapp circuit parameters.",
                fr: "J’ai exploité les essais à vide et en court-circuit pour déterminer les paramètres du schéma de Kapp."
            }
        },
        pdf: 'rapport-tp-transformateur-triphase.pdf',
        category: 'electrotechnique',
        icon: 'bx-bolt-circle',
        year: '2026',
        github: '',
        demo: '',
        image: 'electro-transfo-montage.jpg',
        imageFit: 'cover',
        tags: ['Three-phase transformer', 'Kapp equivalent circuit', 'No-load test', 'Short-circuit test', 'Power analyser', 'Électrotechnique', 'Travail en binôme'],
        title: {
            en: 'Three-Phase Transformer: Kapp Equivalent Circuit',
            fr: 'Étude d’un transformateur triphasé : schéma équivalent de Kapp'
        },
        context: {
            en: 'Polytech Orléans – Electrical engineering lab (M1), pair work, supervised by Mr. Hervé Lailheugue',
            fr: 'Polytech Orléans – TP d’électrotechnique (M1), en binôme, encadré par M. Hervé Lailheugue'
        },
        summary: {
            en: 'Identifying the parameters of the Kapp equivalent circuit of a 4 kVA three-phase transformer from a no-load test and a short-circuit test, measured with a power analyser.',
            fr: 'Détermination des paramètres du schéma équivalent de Kapp d’un transformateur triphasé de 4 kVA à partir d’un essai à vide et d’un essai en court-circuit, mesurés à l’analyseur de réseau.'
        },
        highlights: {
            en: [
                'Preliminary study: nameplate (4 kVA, 3 × 250 V / 6 × 63 V), Yy0 wiring, transformation ratio and rated currents (I1N ≈ 5.33 A, I2N ≈ 10.6 A)',
                'Explained the physical meaning of each element of the Kapp circuit, the hysteresis loop and the odd harmonics produced by magnetic saturation (Faraday and Lenz laws)',
                'No-load test: wired the transformer, measured with a Chauvin Arnoux analyser (current wound 6 turns around the clamps for accuracy), checked that the three phases are balanced, and found m ≈ 0.53, RF ≈ 476 Ω and XP ≈ 230 Ω',
                'Displayed the hysteresis cycle of the core on the analyser',
                'Short-circuit test at the rated secondary current (10.58 A): RS ≈ 1.0 Ω and XS ≈ 0.20 Ω'
            ],
            fr: [
                'Étude préliminaire : plaque signalétique (4 kVA, 3 × 250 V / 6 × 63 V), couplage Yy0, rapport de transformation et courants nominaux (I1N ≈ 5,33 A, I2N ≈ 10,6 A)',
                'Explication de la signification physique de chaque élément du schéma de Kapp, du cycle d’hystérésis et des harmoniques de rang 3 dus à la saturation magnétique (lois de Faraday et de Lenz)',
                'Essai à vide : câblage du transformateur, mesures à l’analyseur Chauvin Arnoux (courant enroulé 6 fois autour des pinces pour gagner en précision), vérification de l’équilibre des trois phases, et détermination de m ≈ 0,53, RF ≈ 476 Ω et XP ≈ 230 Ω',
                'Affichage du cycle d’hystérésis du noyau sur l’analyseur',
                'Essai en court-circuit au courant secondaire nominal (10,58 A) : RS ≈ 1,0 Ω et XS ≈ 0,20 Ω'
            ]
        },
        results: {
            en: 'Both tests gave all four elements of the Kapp circuit (RF, XP, RS, XS). The values are consistent with theory, apart from small gaps on the secondary voltages attributed to measurement inaccuracy.',
            fr: 'Les deux essais ont donné les quatre éléments du schéma de Kapp (RF, XP, RS, XS). Les valeurs sont cohérentes avec la théorie, à l’exception de petits écarts sur les tensions secondaires attribués aux imprécisions de mesure.'
        },
        gallery: [
            { src: 'electro-transfo-plaque.jpg', caption: { en: 'Transformer nameplate (4 kVA, 3 × 250 V / 6 × 63 V)', fr: 'Plaque signalétique du transformateur (4 kVA, 3 × 250 V / 6 × 63 V)' } },
            { src: 'electro-transfo-schema-couplage.png', caption: { en: 'Star-star (Yy0) connection diagram', fr: 'Schéma du couplage étoile-étoile (Yy0)' } },
            { src: 'electro-transfo-montage.jpg', caption: { en: 'No-load test setup with the power analyser', fr: 'Montage de l’essai à vide avec l’analyseur de réseau' } },
            { src: 'electro-transfo-analyseur-vide.jpg', caption: { en: 'Values recorded during the no-load test', fr: 'Valeurs relevées lors de l’essai à vide' } },
            { src: 'electro-transfo-hysteresis.jpg', caption: { en: 'Hysteresis cycle of the core on the analyser', fr: 'Cycle d’hystérésis du noyau sur l’analyseur' } },
            { src: 'electro-transfo-court-circuit.jpg', caption: { en: 'Values recorded during the short-circuit test', fr: 'Valeurs relevées lors de l’essai en court-circuit' } }
        ]
    },
    {
        id: 'square-wave-emd-vmd',
        brief: {
            objective: {
                en: "Understand which methods separate signal components when frequencies overlap or vary.",
                fr: "Comprendre quelles méthodes séparent les composantes d’un signal lorsque les fréquences se chevauchent ou varient."
            },
            role: {
                en: "Ran MATLAB experiments with spectral analysis, conventional filtering, EMD and VMD.",
                fr: "J’ai réalisé sous MATLAB des essais d’analyse spectrale, de filtrage classique, d’EMD et de VMD."
            }
        },
        pdf: 'rapport-tp-signal-carre-emd-vmd.pdf',
        category: 'signal',
        icon: 'bx-pulse',
        year: '2026',
        github: '',
        code: true,
        demo: '',
        image: 'signaux-signal-carre-filtre.png',
        imageFit: 'contain',
        tags: ['MATLAB', 'Traitement du signal', 'FFT', 'Filtrage', 'EMD', 'VMD', 'Chirp'],
        title: {
            en: 'Square Wave, Filtering and Time-Frequency Decomposition (EMD, VMD)',
            fr: 'Signal carré, filtrage et décomposition temps-fréquence (EMD, VMD)'
        },
        context: {
            en: 'Polytech Orléans – Signal processing lab work, supervised by Mr. Hervé Lailheugue',
            fr: 'Polytech Orléans – TP de traitement du signal, encadré par M. Hervé Lailheugue'
        },
        summary: {
            en: 'Spectral analysis and filtering of a square wave, then separation of spectral components with classical filtering, EMD and VMD, including a non-stationary audio signal (chirp + cosine) with and without noise.',
            fr: 'Analyse spectrale et filtrage d’un signal carré, puis séparation de composantes spectrales par filtrage classique, EMD et VMD, avec un signal audio non stationnaire (chirp + cosinus) avec et sans bruit.'
        },
        highlights: {
            en: [
                'Exercise 1: generated a ±0.5 V square wave in MATLAB (T = 1 s, fs = 1000 Hz) and showed with the FFT that only odd harmonics are present, decreasing as 1/n (fundamental 2A/π ≈ 0.318 V)',
                'Isolated the 1 Hz fundamental with an ideal band-pass filter in the frequency domain (0.5–1.5 Hz) and recovered it even when the square wave was buried in Gaussian noise (σ² = 1)',
                'Exercise 2: separated two cosines (1 Hz and 5 Hz) with low-pass and band-pass filters, then with EMD (two IMFs) and VMD (K = 2 modes), and discussed mode mixing when frequencies get close',
                'Exercise 3: analysed an audio signal made of a chirp (4 to 12 kHz, fs = 44.1 kHz) plus a 4 kHz cosine: a band-pass filter cannot isolate the cosine because the chirp crosses the same band',
                'Added Gaussian noise to the audio signal and compared the spectra and the filtering results before and after noise'
            ],
            fr: [
                'Exercice 1 : génération d’un signal carré ±0,5 V sous MATLAB (T = 1 s, fs = 1000 Hz) et mise en évidence par FFT des seules harmoniques impaires, décroissantes en 1/n (fondamentale 2A/π ≈ 0,318 V)',
                'Isolement de la fondamentale à 1 Hz par un filtre passe-bande idéal dans le domaine fréquentiel (0,5–1,5 Hz), y compris lorsque le signal carré est noyé dans un bruit gaussien (σ² = 1)',
                'Exercice 2 : séparation de deux cosinusoïdes (1 Hz et 5 Hz) par filtres passe-bas et passe-bande, puis par EMD (deux IMF) et VMD (K = 2 modes), avec discussion du mode mixing quand les fréquences se rapprochent',
                'Exercice 3 : analyse d’un signal audio composé d’un chirp (4 à 12 kHz, fs = 44,1 kHz) et d’une cosinusoïde à 4 kHz : un filtre passe-bande ne peut pas isoler la cosinusoïde car le chirp traverse la même bande',
                'Ajout d’un bruit gaussien au signal audio et comparaison des spectres et des résultats de filtrage avant et après bruit'
            ]
        },
        results: {
            en: 'Classical filtering is simple and effective for stationary signals with well-separated frequencies, even in noise, but it fails on non-stationary or overlapping components, where adaptive methods such as EMD and VMD are more appropriate.',
            fr: 'Le filtrage classique est simple et efficace pour des signaux stationnaires à fréquences bien séparées, même bruités, mais il échoue sur des composantes non stationnaires ou qui se chevauchent, où les méthodes adaptatives comme l’EMD et la VMD sont mieux adaptées.'
        },
        gallery: [
            { src: 'signaux-signal-carre.png', caption: { en: 'Square wave: T = 1 s, amplitude ±0.5 V', fr: 'Signal carré : T = 1 s, amplitude ±0,5 V' } },
            { src: 'signaux-signal-carre-spectre.png', caption: { en: 'Spectrum of the square wave: odd harmonics only', fr: 'Spectre du signal carré : harmoniques impaires uniquement' } },
            { src: 'signaux-signal-carre-filtre.png', caption: { en: 'Square wave and its filtered fundamental (pure 1 Hz sine)', fr: 'Signal carré et sa fondamentale filtrée (sinusoïde pure à 1 Hz)' } },
            { src: 'signaux-signal-carre-bruite.png', caption: { en: 'Noisy square wave (σ² = 1) and result after filtering', fr: 'Signal carré bruité (σ² = 1) et résultat après filtrage' } },
            { src: 'signaux-separation-composantes.png', caption: { en: 'Separation of the 1 Hz and 5 Hz components', fr: 'Séparation des composantes à 1 Hz et 5 Hz' } },
            { src: 'signaux-chirp-filtrage.png', caption: { en: 'Chirp + 4 kHz cosine: the band-pass filter keeps part of the chirp', fr: 'Chirp + cosinusoïde à 4 kHz : le passe-bande conserve une partie du chirp' } },
            { src: 'signaux-chirp-bruit-resultat.png', caption: { en: 'Audio signal: noisy signal and filtering results with and without noise', fr: 'Signal audio : signal bruité et résultats du filtrage sans et avec bruit' } }
        ]
    },
    {
        id: 'fsk-demodulation-matlab',
        brief: {
            objective: {
                en: "Recover the original bits from a noisy frequency-modulated signal.",
                fr: "Retrouver les bits d’origine dans un signal modulé en fréquence et bruité."
            },
            role: {
                en: "Built the MATLAB demodulation chain and compared the recovered message to the reference.",
                fr: "J’ai construit la chaîne de démodulation sous MATLAB et comparé le message récupéré à la référence."
            }
        },
        pdf: 'rapport-tp-demodulation-fsk.pdf',
        category: 'signal',
        icon: 'bx-pulse',
        year: '2025',
        github: '',
        code: true,
        demo: '',
        image: 'signaux-fsk-spectre.png',
        imageFit: 'contain',
        tags: ['MATLAB', 'Modulation FSK', 'Filtre FIR', 'Détection d’enveloppe', 'Taux d’erreur binaire', 'Traitement du signal'],
        title: {
            en: 'Recovering a Noisy Binary Signal: FSK Demodulation in MATLAB',
            fr: 'Récupération d’un signal binaire bruité : démodulation FSK sous MATLAB'
        },
        context: {
            en: 'Polytech Orléans – Signal processing lab work, supervised by Mrs. Tinhinane Mehdi',
            fr: 'Polytech Orléans – TP de traitement du signal, encadré par Mme Tinhinane Mehdi'
        },
        summary: {
            en: 'Complete FSK demodulation chain on a noisy 500-bit message: spectral analysis, FIR band-pass filtering, envelope detection and bit-by-bit decision, with a 0 % bit error rate.',
            fr: 'Chaîne complète de démodulation FSK d’un message bruité de 500 bits : analyse spectrale, filtrage passe-bande FIR, détection d’enveloppe et décision bit à bit, avec un taux d’erreur binaire nul.'
        },
        highlights: {
            en: [
                'Displayed the noisy signal (500 bits, 999,500 samples, Fs = 1999 Hz): the message is impossible to read in the time domain',
                'Located the two FSK frequencies on the power spectrum with signalAnalyzer: f0 ≈ 277 Hz and f1 ≈ 522 Hz',
                'Designed two FIR band-pass filters (fir1, order 50, ±50 Hz) around f0 and f1 and checked that the two filtered signals are complementary',
                'Detected the envelopes with the absolute value followed by a moving average over one bit (1999 samples)',
                'Decided each bit by comparing the mean envelopes and computed the bit error rate: 0 errors out of 500 bits (0.00 %); spotted and corrected an inverted encoding convention (f0 codes bit 1, f1 codes bit 0)'
            ],
            fr: [
                'Affichage du signal bruité (500 bits, 999 500 échantillons, Fs = 1999 Hz) : le message est illisible dans le domaine temporel',
                'Repérage des deux fréquences FSK sur le spectre de puissance avec signalAnalyzer : f0 ≈ 277 Hz et f1 ≈ 522 Hz',
                'Conception de deux filtres passe-bande FIR (fir1, ordre 50, ±50 Hz) autour de f0 et f1 et vérification que les deux signaux filtrés sont complémentaires',
                'Détection des enveloppes par valeur absolue puis moyenne glissante sur la durée d’un bit (1999 échantillons)',
                'Décision bit à bit par comparaison des enveloppes moyennes et calcul du taux d’erreur binaire : 0 erreur sur 500 bits (0,00 %) ; détection et correction d’une convention de codage inversée (f0 code le bit 1, f1 code le bit 0)'
            ]
        },
        results: {
            en: 'The 500-bit message was recovered without any error from a signal that looked like pure noise: the bit error rate is 0.00 %.',
            fr: 'Le message de 500 bits a été récupéré sans aucune erreur à partir d’un signal qui ressemblait à du bruit pur : le taux d’erreur binaire est de 0,00 %.'
        },
        gallery: [
            { src: 'signaux-fsk-signal-bruite.png', caption: { en: 'Noisy signal, first 2 seconds', fr: 'Signal bruité, 2 premières secondes' } },
            { src: 'signaux-fsk-spectre.png', caption: { en: 'Spectrum of the noisy signal: two peaks at f0 and f1', fr: 'Spectre du signal bruité : deux pics à f0 et f1' } },
            { src: 'signaux-fsk-filtres.png', caption: { en: 'Signals filtered around f0 and f1', fr: 'Signaux filtrés autour de f0 et f1' } },
            { src: 'signaux-fsk-enveloppes.png', caption: { en: 'Smoothed envelopes of f0 and f1', fr: 'Enveloppes lissées de f0 et f1' } },
            { src: 'signaux-fsk-message.png', caption: { en: 'Original message (red) and reconstructed message (blue)', fr: 'Message original (rouge) et message reconstruit (bleu)' } }
        ]
    },
    {
        id: 'ur3-palletizing-lab',
        brief: {
            objective: {
                en: "Teach a UR3 to palletise parts and transfer them between two robots.",
                fr: "Apprendre à un UR3 à palettiser des pièces et à les transférer entre deux robots."
            },
            role: {
                en: "Programmed motions and gripper actions in PolyScope and studied the effects of speed and acceleration.",
                fr: "J’ai programmé les déplacements et la pince sous PolyScope et étudié les effets de la vitesse et de l’accélération."
            }
        },
        pdf: 'rapport-tp-ur3.pdf',
        category: 'robotics',
        icon: 'bx-joystick',
        year: '2026',
        github: '',
        demo: '',
        image: 'video-ur3-cobot.jpg',
        video: 'video-ur3-cobot.mp4',
        tags: ['Universal Robots UR3', 'PolyScope', 'Robotiq Hand-E', 'Pick & Place', 'Palettisation', 'Cinématique', 'Denavit-Hartenberg'],
        title: {
            en: 'UR3 Collaborative Robot: Pick & Place, Speed Profiles and Palletizing',
            fr: 'Robot collaboratif UR3 : Pick & Place, lois de vitesse et palettisation'
        },
        context: {
            en: 'Master MARS – Université d’Orléans, collaborative robotics lab (Sept.–Oct. 2026)',
            fr: 'Master MARS – Université d’Orléans, TP de robotique collaborative (sept.–oct. 2026)'
        },
        summary: {
            en: 'Programming a Universal Robots UR3 with a Robotiq Hand-E gripper in PolyScope, from first jogging to a cell where two robots exchange parts through a conveyor.',
            fr: 'Programmation d’un Universal Robots UR3 équipé d’une pince Robotiq Hand-E sous PolyScope, de la prise en main jusqu’à une cellule où deux robots échangent des pièces par un tapis convoyeur.'
        },
        highlights: {
            en: [
                'Jogged the robot in joint and operational (TCP) modes, used free-drive to teach points, and found that the Function menu must be on “Base” to read real TCP coordinates',
                'Computed the flange position for θ1 = … = θ6 = 0 from the manufacturer Denavit-Hartenberg parameters (X ≈ −456.9 mm, Y ≈ −194.3 mm, Z ≈ 66.6 mm) and drew the kinematic diagram',
                'Programmed the standard Pick & Place cycle (12 in. stroke, 1 in. lift) and derived its triangular speed profile: theoretical cycle time 3.49 s, mean speed about 204 mm/s, and cycle time proportional to 1/√a',
                'Integrated the Hand-E gripper (close at 0 mm, open at 40 mm) in a program mixing linear moves (250 mm/s, 1200 mm/s²) and a joint-space transfer, and recorded the joint configurations',
                'Palletized parts from a feeding chute into the red pallet with the PolyScope pallet wizard',
                'Dropped parts on a conveyor and synchronised two robots through I/O signals, then listed ways to reduce the cycle time'
            ],
            fr: [
                'Pilotage manuel en mode articulaire et opérationnel (PCO), co-manipulation pour apprendre les points, et constat qu’il faut régler « Fonction » sur « Base » pour lire les vraies coordonnées du PCO',
                'Calcul de la position de la bride pour θ1 = … = θ6 = 0 à partir des paramètres de Denavit-Hartenberg du constructeur (X ≈ −456,9 mm, Y ≈ −194,3 mm, Z ≈ 66,6 mm) et schéma cinématique',
                'Programmation du cycle Pick & Place standard (course de 12 pouces, levée de 1 pouce) et loi de vitesse triangulaire : temps de cycle théorique 3,49 s, vitesse moyenne d’environ 204 mm/s, temps de cycle proportionnel à 1/√a',
                'Intégration de la pince Hand-E (fermeture à 0 mm, ouverture à 40 mm) dans un programme mêlant déplacements linéaires (250 mm/s, 1200 mm/s²) et transfert articulaire, avec relevé des configurations articulaires',
                'Palettisation de pièces issues d’une goulotte dans la palette rouge avec l’assistant palette de PolyScope',
                'Dépose des pièces sur un tapis convoyeur et synchronisation de deux robots par signaux d’entrées/sorties, puis pistes pour réduire le temps de cycle'
            ]
        },
        results: {
            en: 'Theory and practice agree: with short strokes the speed set-point is never reached, so only the acceleration sets the cycle time, and the lab ends with a working palletizing and two-robot transfer cell.',
            fr: 'Théorie et pratique concordent : sur de courtes distances la consigne de vitesse n’est jamais atteinte, seule l’accélération fixe le temps de cycle, et le TP aboutit à une cellule de palettisation et de transfert entre deux robots.'
        },
        gallery: [
            { src: 'ur3-tp-cellule.jpg', caption: { en: 'The UR3 cell: feeding chute, robot, red and grey pallets', fr: 'La cellule UR3 : goulotte, robot, palettes rouge et grise' } },
            { src: 'ur3-tp-robot.jpg', caption: { en: 'The UR3 collaborative robot on its aluminium table', fr: 'Le robot collaboratif UR3 sur sa table en profilés' } },
            { src: 'ur3-tp-polyscope-deplacement.jpg', caption: { en: 'PolyScope Move tab: TCP arrows and joint values', fr: 'Onglet Déplacement de PolyScope : flèches du PCO et valeurs des articulations' } },
            { src: 'ur3-tp-pince-fermeture.jpg', caption: { en: 'Gripper action: closing at 0 mm', fr: 'Action de pince : fermeture à 0 mm' } },
            { src: 'ur3-tp-pince-ouverture.jpg', caption: { en: 'Gripper action: opening at 40 mm', fr: 'Action de pince : ouverture à 40 mm' } },
            { src: 'ur3-tp-prise-piece.jpg', caption: { en: 'The robot picking a part', fr: 'Le robot en train de saisir une pièce' } },
            { src: 'ur3-tp-palettisation.jpg', caption: { en: 'Palletizing in the red pallet', fr: 'Palettisation dans la palette rouge' } }
        ]
    },
    {
        id: 'fanuc-m1ia-pick-place',
        brief: {
            objective: {
                en: "Use a Delta robot to pick up parts and deposit them in a tray.",
                fr: "Utiliser un robot Delta pour saisir des pièces et les déposer dans un plateau."
            },
            role: {
                en: "Taught six points and programmed the moves and suction-cup sequence on the teach pendant.",
                fr: "J’ai appris six points et programmé les déplacements et le cycle de la ventouse sur le pupitre."
            }
        },
        pdf: 'rapport-tp-fanuc.pdf',
        category: 'robotics',
        icon: 'bx-cog',
        year: '2026',
        github: '',
        demo: '',
        image: 'video-fanuc-tp.jpg',
        video: 'video-fanuc-tp.mp4',
        tags: ['FANUC M-1iA/0.5AL', 'Robot Delta', 'Teach Pendant', 'Pick & Place', 'Ventouse', 'Programmation robot'],
        title: {
            en: 'FANUC M-1iA/0.5AL Delta Robot: Teach Pendant and Pick & Place Cycle',
            fr: 'Robot Delta FANUC M-1iA/0.5AL : Teach Pendant et cycle Pick & Place'
        },
        context: {
            en: 'Polytech Orléans – IUT de Bourges, M2 Automatique, Robotique et Signal (2026–2027)',
            fr: 'Polytech Orléans – IUT de Bourges, M2 Automatique, Robotique et Signal (2026–2027)'
        },
        summary: {
            en: 'Programming a FANUC M-1iA/0.5AL parallel Delta robot with its Teach Pendant: teaching six points and running a suction-cup Pick & Place cycle.',
            fr: 'Programmation d’un robot parallèle Delta FANUC M-1iA/0.5AL avec son Teach Pendant : apprentissage de six points et cycle Pick & Place avec ventouse.'
        },
        highlights: {
            en: [
                'Analysed the Delta structure (three parallel arms with parallelogram forearms keep the platform horizontal) and compared it with a serial robot',
                'Learned the Teach Pendant: SHIFT and deadman switch, coordinate systems (JOINT, WORLD, TOOL, USER) and the T1 test mode limited to 250 mm/s',
                'Taught six points (P[1] to P[6]) and wrote the TESTPNS program: joint moves at 100 % FINE, suction on RO[2], a 2 s wait for the vacuum and a final linear retreat at 4000 mm/s',
                'Explained each line of the program and the choice of motion types: joint moves for speed, a linear move to lift clear of the part, FINE stops at pick and place points',
                'Ran the program step by step, then continuously, and checked that every part was picked and placed in the green tray',
                'Discussed improvements: FINE stops at pass-through points and the T1 speed limit slow the cycle down'
            ],
            fr: [
                'Analyse de la structure Delta (trois bras parallèles à avant-bras en parallélogramme qui gardent la nacelle horizontale) et comparaison avec un robot sériel',
                'Prise en main du Teach Pendant : SHIFT et interrupteur d’homme mort, systèmes de coordonnées (JOINT, WORLD, TOOL, USER) et mode de test T1 limité à 250 mm/s',
                'Apprentissage de six points (P[1] à P[6]) et écriture du programme TESTPNS : mouvements articulaires à 100 % FINE, ventouse commandée par RO[2], attente de 2 s pour le vide et dégagement linéaire final à 4000 mm/s',
                'Analyse ligne par ligne du programme et choix des types de mouvement : articulaire pour la vitesse, linéaire pour remonter sans accrocher la pièce, arrêts FINE aux points de prise et de dépose',
                'Exécution pas à pas puis en continu, avec vérification que chaque pièce est saisie et déposée dans le plateau vert',
                'Pistes d’amélioration : les arrêts FINE aux points de passage et la limite de vitesse du mode T1 ralentissent le cycle'
            ]
        },
        results: {
            en: 'The Pick & Place cycle ran correctly: every part was picked by suction and placed in a tray cell, and the platform stayed horizontal throughout, as the parallelogram structure predicts.',
            fr: 'Le cycle Pick & Place s’est déroulé correctement : chaque pièce a été saisie par ventouse et déposée dans une alvéole, et la nacelle est restée horizontale tout du long, comme le prévoit la structure en parallélogramme.'
        },
        gallery: [
            { src: 'fanuc-tp-prise.jpg', caption: { en: 'Picking the part with the suction cup', fr: 'Prise de la pièce par la ventouse' } },
            { src: 'fanuc-tp-programme.jpg', caption: { en: 'The TESTPNS program on the Teach Pendant', fr: 'Le programme TESTPNS sur le Teach Pendant' } },
            { src: 'fanuc-tp-transfert.jpg', caption: { en: 'Transfer towards the green tray', fr: 'Transfert vers le plateau vert' } },
            { src: 'fanuc-tp-depose.jpg', caption: { en: 'Placing the part in a tray cell', fr: 'Dépose de la pièce dans une alvéole' } },
            { src: 'fanuc-tp-retour.jpg', caption: { en: 'Back towards the pick area', fr: 'Retour vers la zone de prise' } }
        ]
    }
];

// Share the project catalogue with the portfolio chat Worker.
globalThis.portfolioProjects = projects;
