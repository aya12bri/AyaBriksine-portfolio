/* =========================================================
   OTELO 1 – the real robot in photos (otelo1-photos.html)
   Each photo gets numbered markers placed in % of the picture;
   hovering or clicking a marker or a list item highlights both.
   ========================================================= */
const lang = () => (document.documentElement.lang === 'fr' ? 'fr' : 'en');

const PHOTOS = [
    {
        src: 'otelo1-photo-front.jpg',
        title: { en: 'The whole robot, held by its handles', fr: 'Le robot entier, tenu par ses poignées' },
        text: {
            en: 'This is how the assistant holds OTELO 1 on the patient: one hand on each rod, the white ring resting on the skin. Everything that moves is under the green housing.',
            fr: 'C’est ainsi que l’assistant tient OTELO 1 sur le patient : une main sur chaque tige, l’anneau blanc posé sur la peau. Tout ce qui bouge est sous le boîtier vert.'
        },
        spots: [
            { x: 55, y: 37, en: ['Housing', 'Pale green box that contains the two slides P1 and P2 (positioning module), close to the base to reduce inertia.'], fr: ['Boîtier', 'Boîte vert pâle qui contient les deux glissières P1 et P2 (module de positionnement), près de la base pour réduire l’inertie.'] },
            { x: 71, y: 29, en: ['Cable gland', 'Metal gland where the single cable enters: power for the six motors and all the sensor signals.'], fr: ['Presse-étoupe', 'Presse-étoupe métallique où entre le câble unique : alimentation des six moteurs et tous les signaux capteurs.'] },
            { x: 22, y: 30, en: ['Braided cable', 'The thick black cable goes to the control cabinet; the robot itself stays light.'], fr: ['Câble tressé', 'Le gros câble noir va vers l’armoire de commande ; le robot lui-même reste léger.'] },
            { x: 46, y: 47, en: ['R1 motor', 'Pink anodised motor under the housing: turns the whole wrist about the vertical axis (q₃).'], fr: ['Moteur R1', 'Moteur anodisé rose sous le boîtier : fait tourner tout le poignet autour de l’axe vertical (q₃).'] },
            { x: 51, y: 53, en: ['L-bracket', 'Rigid link of the R1 body; it holds the R2 motor at the angle α from the vertical.'], fr: ['Équerre', 'Corps rigide de R1 ; il tient le moteur R2 à l’angle α de la verticale.'] },
            { x: 60, y: 60, en: ['R2 motor', 'The big cylinder. Its axis points at the contact point; it sets the tilt of the probe (q₄).'], fr: ['Moteur R2', 'Le gros cylindre. Son axe vise le point de contact ; il règle l’inclinaison de la sonde (q₄).'] },
            { x: 61, y: 72, en: ['Harmonic Drive motor', 'Small motor with a blue label, parallel to the probe axis, next to the holder.'], fr: ['Moteur Harmonic Drive', 'Petit moteur à étiquette bleue, parallèle à l’axe de la sonde, à côté du support.'] },
            { x: 67, y: 79, en: ['Brass probe holder', 'The ultrasound probe slides into this brass cup; it turns about the probe axis (R3) and moves along it (P3).'], fr: ['Support de sonde en laiton', 'La sonde d’échographie se glisse dans ce godet en laiton ; il tourne autour de l’axe de la sonde (R3) et se déplace le long (P3).'] },
            { x: 41, y: 87, en: ['White ring', 'Plastic ring placed on the skin around the contact point; the three rods and struts hold the robot on it.'], fr: ['Anneau blanc', 'Anneau en plastique posé sur la peau autour du point de contact ; les trois tiges et entretoises y tiennent le robot.'] },
            { x: 8, y: 40, en: ['Handle rods', 'Three vertical rods: the non-specialist assistant holds the robot by them.'], fr: ['Tiges-poignées', 'Trois tiges verticales : l’assistant non spécialiste tient le robot par elles.'] }
        ]
    },
    {
        src: 'otelo1-photo-side.jpg',
        title: { en: 'Side view on the lab table', fr: 'Vue de côté sur la table du labo' },
        text: {
            en: 'Seen from the side, the spherical wrist is easy to read: R1 vertical under the housing, R2 tilted, and the probe holder pointing down to the centre of the white ring, where all three axes meet.',
            fr: 'Vu de côté, le poignet sphérique se lit facilement : R1 vertical sous le boîtier, R2 incliné, et le support de sonde qui vise le centre de l’anneau blanc, où les trois axes se rejoignent.'
        },
        spots: [
            { x: 61, y: 28, en: ['Label', '“ROBOT • OTELO Robot with its cable”: the original lab label.'], fr: ['Étiquette', '« ROBOT • OTELO Robot with its cable » : l’étiquette d’origine du labo.'] },
            { x: 62, y: 18, en: ['Cable gland', 'The cable leaves from the top of the housing.'], fr: ['Presse-étoupe', 'Le câble sort par le dessus du boîtier.'] },
            { x: 43, y: 64, en: ['Probe holder and wrist', 'Brass cup tilted by R2: the probe would sit inside and point at the ring centre.'], fr: ['Support et poignet', 'Godet en laiton incliné par R2 : la sonde s’y loge et vise le centre de l’anneau.'] },
            { x: 51, y: 74, en: ['Contact point (RCM)', 'Centre of the ring, on the skin: the remote centre of motion.'], fr: ['Point de contact (RCM)', 'Centre de l’anneau, sur la peau : le centre de rotation déporté.'] },
            { x: 57, y: 79, en: ['Connector', 'Round multi-pin connector between the robot cable and the extension.'], fr: ['Connecteur', 'Connecteur rond multibroche entre le câble du robot et la rallonge.'] },
            { x: 75, y: 42, en: ['Rod and strut', 'Each rod ends in an angled strut fixed to the ring.'], fr: ['Tige et entretoise', 'Chaque tige se termine par une entretoise inclinée fixée à l’anneau.'] }
        ]
    },
    {
        src: 'otelo1-photo-inside.jpg',
        title: { en: 'Inside the housing (cover removed)', fr: 'Dans le boîtier (capot retiré)' },
        text: {
            en: 'With the housing turned over, you see the positioning module: guide shafts, a lead screw, a linear position sensor and the wiring. These are the prismatic joints P1 and P2.',
            fr: 'Boîtier retourné, on voit le module de positionnement : arbres de guidage, vis, capteur de position linéaire et câblage. Ce sont les articulations prismatiques P1 et P2.'
        },
        spots: [
            { x: 24, y: 35, en: ['Position sensor', 'Cylindrical Sensorex sensor along a slide: it measures the position of the carriage.'], fr: ['Capteur de position', 'Capteur cylindrique Sensorex le long d’une glissière : il mesure la position du chariot.'] },
            { x: 21, y: 42, en: ['Lead screw', 'Threaded rod turned by a stepper motor: it converts rotation into the translation of the slide.'], fr: ['Vis', 'Tige filetée entraînée par un moteur pas à pas : elle transforme la rotation en translation de la glissière.'] },
            { x: 58, y: 22, en: ['Guide shaft', 'Polished steel shaft (“Made in France”) that guides the carriage.'], fr: ['Arbre de guidage', 'Arbre en acier poli (« Made in France ») qui guide le chariot.'] },
            { x: 65, y: 52, en: ['Carriage frame', 'Pink anodised frame of the second slide, perpendicular to the first one.'], fr: ['Cadre du chariot', 'Cadre anodisé rose de la seconde glissière, perpendiculaire à la première.'] },
            { x: 13, y: 59, en: ['Connections', 'Terminal block and wires for the motors and sensors.'], fr: ['Connexions', 'Bornier et fils des moteurs et des capteurs.'] },
            { x: 55, y: 69, en: ['Cable sleeve', 'Grey braided sleeve carrying the wires down to the wrist motors.'], fr: ['Gaine', 'Gaine tressée grise qui descend les fils vers les moteurs du poignet.'] }
        ]
    },
    {
        src: 'otelo1-photo-motor.jpg',
        title: { en: 'Close-up of the wrist', fr: 'Gros plan sur le poignet' },
        text: {
            en: 'Under the big R2 cylinder, a Harmonic Drive Systems motor (made in Japan) is mounted parallel to the probe axis. Harmonic gearing gives almost no backlash, which matters for precise probe orientation.',
            fr: 'Sous le gros cylindre R2, un moteur Harmonic Drive Systems (fabriqué au Japon) est monté parallèlement à l’axe de la sonde. Un réducteur harmonique n’a presque pas de jeu, ce qui compte pour orienter précisément la sonde.'
        },
        spots: [
            { x: 47, y: 24, en: ['R2 motor', 'The large brushed-aluminium cylinder.'], fr: ['Moteur R2', 'Le grand cylindre en aluminium brossé.'] },
            { x: 56, y: 58, en: ['Harmonic Drive motor', 'Blue label “Harmonic Drive … 5502-E050AL”.'], fr: ['Moteur Harmonic Drive', 'Étiquette bleue « Harmonic Drive … 5502-E050AL ».'] },
            { x: 18, y: 66, en: ['R3 housing', 'Rounded pink housing around the probe axis.'], fr: ['Carter R3', 'Carter rose arrondi autour de l’axe de la sonde.'] },
            { x: 58, y: 89, en: ['Strut', 'Aluminium strut of the support, going down to the ring.'], fr: ['Entretoise', 'Entretoise en aluminium du support, qui descend vers l’anneau.'] }
        ]
    },
    {
        src: 'otelo1-photo-label.jpg',
        title: { en: 'Top of the housing', fr: 'Dessus du boîtier' },
        text: {
            en: 'The cable gland, the original label and the wires running from the base plate to the motors.',
            fr: 'Le presse-étoupe, l’étiquette d’origine et les fils qui vont de la plaque de base aux moteurs.'
        },
        spots: [
            { x: 48, y: 43, en: ['Label', 'Original label of the lab.'], fr: ['Étiquette', 'Étiquette d’origine du labo.'] },
            { x: 60, y: 31, en: ['Cable gland', 'Threaded metal gland.'], fr: ['Presse-étoupe', 'Presse-étoupe métallique fileté.'] },
            { x: 45, y: 62, en: ['Motor wires', 'White wires going down to the R1 and R2 motors.'], fr: ['Fils moteurs', 'Fils blancs qui descendent vers les moteurs R1 et R2.'] },
            { x: 71, y: 62, en: ['Handle rod', 'One of the three rods held by the assistant.'], fr: ['Tige-poignée', 'Une des trois tiges tenues par l’assistant.'] }
        ]
    }
];

const root = document.getElementById('ph-list');
const lb = document.getElementById('ph-lightbox');
const lbImg = lb.querySelector('img');
const lbCap = lb.querySelector('figcaption');

function render() {
    const L = lang();
    root.innerHTML = PHOTOS.map((p, i) => `
        <article class="ph-card" id="photo-${i + 1}">
            <div class="ph-figure">
                <div class="ph-frame">
                    <img src="${p.src}" alt="${p.title[L]}" loading="${i ? 'lazy' : 'eager'}">
                    ${p.spots.map((s, k) => `<button class="ph-spot" style="left:${s.x}%;top:${s.y}%" data-k="${k}" aria-label="${k + 1}. ${s[L][0]}">${k + 1}</button>`).join('')}
                    <button class="ph-zoom" data-i="${i}" aria-label="${L === 'fr' ? 'Agrandir' : 'Enlarge'}"><i class='bx bx-expand'></i></button>
                </div>
            </div>
            <div class="ph-text">
                <p class="ot-kicker">${L === 'fr' ? 'Photo' : 'Photo'} ${i + 1} / ${PHOTOS.length}</p>
                <h2>${p.title[L]}</h2>
                <p>${p.text[L]}</p>
                <ol class="ph-items">
                    ${p.spots.map((s, k) => `<li data-k="${k}" tabindex="0"><b>${k + 1}</b><span><strong>${s[L][0]}</strong> ${s[L][1]}</span></li>`).join('')}
                </ol>
            </div>
        </article>`).join('');

    root.querySelectorAll('.ph-card').forEach(card => {
        const set = (k, on) => card.querySelectorAll(`[data-k="${k}"]`).forEach(el => el.classList.toggle('is-on', on));
        card.querySelectorAll('[data-k]').forEach(el => {
            const k = el.dataset.k;
            el.addEventListener('mouseenter', () => set(k, true));
            el.addEventListener('mouseleave', () => set(k, false));
            el.addEventListener('focus', () => set(k, true));
            el.addEventListener('blur', () => set(k, false));
            el.addEventListener('click', () => {
                const on = !el.classList.contains('is-pinned');
                card.querySelectorAll('.is-pinned').forEach(x => x.classList.remove('is-pinned', 'is-on'));
                if (on) card.querySelectorAll(`[data-k="${k}"]`).forEach(x => x.classList.add('is-pinned', 'is-on'));
            });
        });
    });
    root.querySelectorAll('.ph-zoom').forEach(b => b.addEventListener('click', () => {
        const p = PHOTOS[+b.dataset.i];
        lbImg.src = p.src; lbImg.alt = p.title[lang()];
        lbCap.textContent = p.title[lang()];
        lb.showModal();
    }));
}
lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.ph-close')) lb.close(); });

render();
document.addEventListener('langchange', render);
