// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — edit this file to change content.
//  Files referenced here live in /assets (see assets/README.md).
// ─────────────────────────────────────────────────────────────
window.SITE = {
  email: 'angelicalternative@gmail.com',

  substackUrl: 'https://angelicalternative.substack.com/',
  location: 'Miami Beach, FL',
  role: 'Creative Director & Graphic Designer',
  studio: 'Founder, Angelo Studio',

  instagramUrl: 'https://www.instagram.com/angelic_alternative/',

  // Music player, in play order. Each song is either:
  //   a file:       { title, artist, src: 'assets/music/song.mp3', cover: 'assets/covers/song.jpg' }
  //   SoundCloud:   { soundcloud: 'https://soundcloud.com/artist/song' }  (title/artist/cover fill in automatically)
  //
  // `disc` is the little pixel CD shown while the song plays — colours taken from
  // each song's album cover. `bg` tints the box behind it.
  // Every song shows a copyright line (© artist) in the mini player and the playlist window, and the
  // playlist window has a "Play on Spotify" button (track.spotify, or a Spotify search for it).
  // spotifyOnly: true switches to links only: nothing plays on the site, play opens Spotify.
  spotifyOnly: false,
  tracks: [
    // Curated to flow: bright and quick → peak energy → slow down → the long goodbye.
    // Rule: the same artist is never twice in a row. New songs get placed where they blend.
    { title: 'Pain', artist: 'PinkPantheress', year: 2021, label: 'Parlophone Records / Elektra Records', src: 'assets/music/pinkpantheress-pain.mp3',
      lcd: { fill: '#B9A2EE', gloss: '#D6C8F7', dark: '#3A2470', track: '#A890E6', off: '#9479DA', on: '#3A2470', ink: '#1E0F3A' },
      disc: { rim: '#1E0F3A', face: '#6B3FA8', ring: '#4E2C85', hub: '#E8E2C8', shine: '#C9B6F2', bg: '#E6DCF7' } },   // purple haunted-house night
    { title: 'Detour', artist: 'Kim Petras', year: 2026, label: 'Amigo / BunHead Records', src: 'assets/music/kim-petras-detour-v2.mp3',
      lcd: { fill: '#EDB08E', gloss: '#FBEDE4', dark: '#1F2A55', sub: '#7A2E3A', track: '#EBB4AA', off: '#D7979A', on: '#1F2A55', ink: '#1F2A55',
             bands: ['#F6E4D8', '#F4CFBE', '#F0B9A8', '#E9A2A6', '#D597B1', '#B79CC6'], bandSteps: 18,
             halftone: { color: '#FFF3EA', opacity: 0.6, cell: 6 } }, // the cover's sky, top to horizon, in 18 thin bands
      disc: { type: 'detour', bg: '#FBE8DA' } },   // pixel sunset bands from the cover's sky (not adore's candy pink), navy star outfit, the pink DETOUR sign
    { title: 'Lovefield', artist: 'underscores', year: 2026, label: 'Mom+Pop / Corporate Rockmusic', src: 'assets/music/underscores-lovefield.mp3',
      lcd: { fill: '#EDEDE8', gloss: '#FFFFFF', dark: '#1E1E1E', track: '#DCDCD4', off: '#C4C4BB', on: '#1E1E1E', ink: '#1E1E1E' },
      disc: { rim: '#1E1E1E', face: '#F2F2EE', ring: '#CFCFC8', hub: '#4E78B8', shine: '#FFFFFF', bg: '#F4F4EE' } },   // ink sketch, blue hat
    { title: 'Maybe', artist: 'KAROL G', year: 2026, label: 'Bichota Records / Interscope Records', src: 'assets/music/karol-g-maybe.mp3',
      lcd: { fill: '#C9D2F0', gloss: '#E4E9FA', dark: '#1A1F3D', track: '#B7C2EA', off: '#A2AFE0', on: '#1A1F3D', ink: '#1A1F3D' },
      disc: { rim: '#1A1F3D', face: '#C9D2F0', ring: '#A9C6E8', hub: '#307090', shine: '#FFFFFF', bg: '#E4E9FA' } },   // powder blue
    { title: 'I’d Rather Be Alone', artist: 'Tinashe', year: 2026, label: 'Nice Life Recording Co. / Atlantic Records', src: 'assets/music/tinashe-id-rather-be-alone.mp3',
      lcd: { fill: '#2A2226', gloss: '#3A2F34', dark: '#0F0B0D', sub: '#C9A090', track: '#352B30', off: '#4C3E44', on: '#F0B090', ink: '#F6DCCB' },
      disc: { rim: '#0F0B0D', face: '#2A2226', ring: '#3D3236', hub: '#F0B090', shine: '#E7C9D6', bg: '#E9DDE2' } },   // Popstar: night-black, peach, blush
    { title: 'did i tell u that i miss u', artist: 'adore', year: 2024, label: 'broke', src: 'assets/music/adore-did-i-tell-u-that-i-miss-u.mp3',
      lcd: { fill: '#F7C4D2', gloss: '#FDE6EE', dark: '#8E4A5E', track: '#F0B0C2', off: '#E69CB1', on: '#8E4A5E', ink: '#5A2233' },
      disc: { rim: '#C77F95', face: '#F7C4D2', ring: '#F2A9BE', hub: '#90B0D0', shine: '#FFFFFF', stickers: '#E8506E', bg: '#FDE6EE' } }, // stickered pink CD
    { title: 'No More Hiding', artist: 'SZA', year: 2024, label: 'Top Dawg Entertainment / RCA Records', src: 'assets/music/sza-no-more-hiding.mp3',
      lcd: { fill: '#A8CB93', gloss: '#C8E0B9', dark: '#10302A', track: '#96BD80', off: '#83AD6D', on: '#10302A', ink: '#10302A' },
      disc: { rim: '#10302A', face: '#2F5A34', ring: '#46703A', hub: '#E0A030', shine: '#9FC48A', bg: '#D6E6CC' } },   // night grass, gold
    { title: 'Golden Age', artist: 'Ethel Cain', year: 2019, label: '', src: 'assets/music/ethel-cain-golden-age.mp3',
      lcd: { fill: '#D8CFC0', gloss: '#ECE6DA', dark: '#3A2A18', sub: '#6B4526', track: '#CCC2B1', off: '#BCB09C', on: '#201303', ink: '#201303' },
      disc: { rim: '#201303', face: '#31293D', ring: '#463A55', hub: '#F4F0E6', shine: '#D2CED2', bg: '#ECE6DA' } },   // weathered white wall, blackletter, navy floral dress, window light
    { title: 'Fishtail', artist: 'Lana Del Rey', year: 2023, label: 'Interscope Records / Polydor Records', src: 'assets/music/lana-del-rey-fishtail.mp3',
      lcd: { fill: '#C4C4CA', gloss: '#DEDEE2', dark: '#3E3E48', track: '#B3B3BA', off: '#A0A0A9', on: '#3E3E48', ink: '#2A2A33' },
      disc: { rim: '#3E3E48', face: '#8A8A93', ring: '#A9A9B0', hub: '#D9D2C3', shine: '#E8E8E8', bg: '#E6E3DC' } },   // vintage grey photo
    { title: 'Sun Bleached Flies', artist: 'Ethel Cain', year: 2022, label: 'Daughters of Cain Records', src: 'assets/music/ethel-cain-sun-bleached-flies.mp3',
      lcd: { fill: '#FFD21F', gloss: '#FFE97A', dark: '#5A3210', track: '#F2C200', off: '#DEAF00', on: '#5A3210', ink: '#3B1F08' },
      disc: { type: 'sunflower', bg: '#FFF1B3' } },
  ],

  // Photo gallery, in order (newest first). Put images in assets/photos.
  // Add location: 'Country' to show a little location tag under the caption.
  // Photos: add hq: 'assets/photos/hq/NAME.jpg' (the original) to a photo and it sharpens with a loading line.
  photos: [
    { src: 'assets/photos/cooking.png', caption: 'Cooking', location: 'Thailand', es: { caption: 'Cocinando' } },
    { src: 'assets/photos/music.png', caption: 'Music', location: 'Indonesia', es: { caption: 'Música' } },
    { src: 'assets/photos/player-select.png', caption: 'Video games', location: 'Singapore', es: { caption: 'Videojuegos' } },
    { src: 'assets/photos/ultraviolence.png', caption: 'Ultraviolence', location: 'Singapore' },
    { src: 'assets/photos/honey.png', caption: 'Slow Boat', location: 'Singapore' },
    { src: 'assets/photos/club-street.png', caption: 'The City', location: 'Singapore', es: { caption: 'La ciudad' } },
    { src: 'assets/photos/meerkats.png', caption: 'Meerkats', location: 'Thailand', es: { caption: 'Suricatas' } },
    { src: 'assets/photos/australia.png', caption: 'Harbour', location: 'Australia', es: { caption: 'Puerto' } },
    { src: 'assets/photos/face-a.png', caption: 'FACE A', location: 'Colombia' },
    { src: 'assets/photos/sunset.png', caption: 'Sunset', location: 'France', es: { caption: 'Atardecer' } },
  ],

  // Junk folder: creative odds and ends, just for fun. Put files in assets/junk.
  // Images/GIFs open full size, .mp4/.webm/.mov play, .txt/.md open as notes.
  junk: [
    { src: 'assets/junk/lux.png', name: 'lux.png', hq: 'assets/junk/hq/lux.jpg' }, // hq = the original, for the viewer's download button
    { src: 'assets/junk/skatepark.png', name: 'skatepark.png' },
    { src: 'assets/junk/vision-demo.mp3', name: 'VISION.als', note: 'Ableton project · playing the demo bounce', es: { note: 'Proyecto de Ableton · sonando el demo' } },
    { src: 'assets/junk/emi.m4a', name: 'EMI.aif' },
    { src: 'assets/junk/monkey.png', name: 'monkey.png' },
    { src: 'assets/junk/taronga-zoo.png', name: 'taronga_zoo.png' },
    { src: 'assets/junk/vinyl.png', name: 'vinyl.png' },
  ],

  // Notepad (Start menu → Notepad): short writings and behind-the-scenes notes, newest first.
  // Each note is a .txt "file": { name, date, text, es: { text } }. Line breaks are kept.
  notes: [
    { name: 'readme.txt', date: 'DEC 2026',
      text: 'ANGELos v1.0\n\nWelcome to my computer. Make yourself at home.\n\nThings to try:\n  - Drag any window by its title bar.\n  - Open My Work to flip through every issue of Angelo.\n  - The Globe Tracker counts every country I’ve been to.\n  - In Minesweeper, hold Ctrl to switch flag mode.\n  - Leave me alone for a minute. Something happens.\n  - When you’re done, Start → Shut Down.\n\nMore notes coming soon.\n\n- Angelo',
      es: { text: 'ANGELos v1.0\n\nBienvenido a mi computador. Siéntete en casa.\n\nCosas para probar:\n  - Arrastra cualquier ventana desde su barra de título.\n  - Abre Mi Trabajo para ver cada edición de Angelo.\n  - El Globe Tracker cuenta cada país que he visitado.\n  - En Buscaminas, mantén Ctrl para cambiar el modo bandera.\n  - Déjame quieto un minuto. Algo pasa.\n  - Cuando termines, Inicio → Apagar.\n\nMás notas pronto.\n\n- Angelo' } },
  ],

  // Globe tracker: every country you've been to (these count toward the 195).
  // Use a plain name, or { name, places: [...] } to list cities/states under it.
  // territory: true adds a small “(territory)” note under the name.
  countries: [
    // Americas
    'Argentina', 'Aruba', 'Bahamas', 'Barbados',
    { name: 'Brazil', places: ['Rio de Janeiro', 'São Paulo'] },
    { name: 'Cayman Islands', territory: true }, 'Chile', 'Colombia', 'Dominican Republic', 'Ecuador', 'Jamaica', 'Mexico', 'Panama', 'Paraguay', 'Peru', { name: 'Turks and Caicos Islands', territory: true },
    { name: 'United States', places: ['Alaska', 'Arizona', 'California', 'Colorado', 'Florida', 'Georgia', 'Hawaii', 'Maine',
      'Massachusetts', 'Nevada', 'New Jersey', 'New York', 'North Carolina', 'Pennsylvania', 'South Carolina', 'Tennessee',
      'Texas', 'Virginia', 'Washington', 'West Virginia', 'Wyoming'] },
    'Uruguay',
    // Asia
    { name: 'China', places: ['Hong Kong'] }, 'Indonesia', 'Israel', 'Japan', 'Malaysia', 'Palestine', 'Singapore', 'South Korea', 'Thailand', 'Turkey',
    // Europe
    'Albania', 'Austria', 'Bosnia and Herzegovina', 'Croatia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Hungary',
    'Iceland', 'Italy', 'Monaco', 'Montenegro', 'Netherlands', 'Norway', 'Portugal', 'Serbia', 'Spain', 'Sweden',
    { name: 'United Kingdom', places: ['England'] },
    // Oceania
    { name: 'Australia', places: ['New South Wales'] },
    'New Zealand',
  ],

  // Places that belong to another country — listed, but not counted toward the 195.
  // (Aruba, Cayman Islands, Turks and Caicos and Hong Kong are counted as countries above.)
  territories: [],

  // My Work (work.html), oldest first (oldest = innermost band).
  // Put each project's files in assets/work/<id>/ and list them here:
  //   favicon — optional tab icon (.svg) shown while the project is open
  //   cover + edition — show the cover with a “See full edition” button that opens the PDF
  //   pdf     — or: a PDF shown in the in-page flip viewer ('' = placeholder)
  //   images  — [{ src, caption }] behind-the-scenes gallery ([] = placeholders)
  //   promo   — [{ src, caption, focus }] Instagram & promo posts, shown as a 4:5 grid ([] = placeholders);
  //             `focus` picks which part shows in the grid tile, e.g. '88% 50%' = right side
  //   video   — optional .mp4 for a recap
  //   credits — [[role, name], ...]     links — [{ label, url }]
  projects: [
    { id: 'pedro', title: 'Pedro Contra Pedro', date: 'MAR 2026', color: '#0c07a7', ink: '#ffffff',
      tag: 'EDICIÓN INAUGURAL · ANGELO BY ANGELO STUDIO', role: 'Founder · Creative & art director · Layout designer · Photo editor', format: 'Free print magazine · 20 pages',
      summary: 'The inaugural edition of Angelo by Angelo Studio, the independent Spanish-language magazine I founded. Cover star Pedro Restrepo Botero, the face of the Libertad Guarceña party, sits down with Guadalupe Campuzano and me in a neon-lit back room as organisers prepare the CMJ youth council election, and we try to find the person behind the campaign.',
      favicon: 'assets/icons/folder.svg',
      cover: 'assets/work/pedro/cover.jpg', edition: 'assets/work/pedro/pedro-contra-pedro-full-edition.pdf',
      es: {
        role: 'Fundador · Director creativo y de arte · Diagramador · Editor de fotografía', format: 'Revista impresa gratuita · 20 páginas',
        summary: 'La edición inaugural de Angelo by Angelo Studio, la revista independiente en español que fundé. El protagonista de portada, Pedro Restrepo Botero, la cara del partido Libertad Guarceña, se sienta con Guadalupe Campuzano y conmigo en un cuarto con luz de neón mientras los organizadores preparan la elección del CMJ, y tratamos de encontrar a la persona detrás de la campaña.',
        credits: ['Dirección creativa y de arte', 'Diagramación editorial y diseño de overlays gráficos, selección tipográfica, edición fotográfica y corrección de textos', 'Lanzamiento en redes sociales', 'Producción literaria', 'Modelo de portada', 'Producción editorial', 'Fotografía', 'Iluminación', 'Ilustración y maquillaje', 'Asistencia visual'],
      },
      credits: [
        ['Creative & art direction', 'Angelo Gibbs'],
        ['Editorial layout & graphic overlay design, type selection, photo editing & copy editing', 'Angelo Gibbs'],
        ['Social media rollout', 'Angelo Gibbs'],
        ['Literary production', 'Angelo Gibbs & Guadalupe Campuzano'],
        ['Cover star', 'Pedro Restrepo Botero'],
        ['Editorial production', 'Guadalupe Campuzano'],
        ['Photography', 'Libni Ospina'],
        ['Lighting', 'Jhohan González'],
        ['Illustration & makeup', 'Sara Zuluaga Posada'],
        ['Visual assistance', 'Gaia Gibbs'],
      ],
      pdf: '', images: [
        { src: 'assets/work/pedro/pedro-01.jpg' },
        { src: 'assets/work/pedro/pedro-02.jpg' },
        { src: 'assets/work/pedro/pedro-03.jpg' },
        { src: 'assets/work/pedro/pedro-04.jpg' },
        { src: 'assets/work/pedro/pedro-05.jpg' },
        { src: 'assets/work/pedro/pedro-06.jpg' },
        { src: 'assets/work/pedro/pedro-07.jpg' },
        { src: 'assets/work/pedro/pedro-08.jpg' },
      ], promoRatio: 'auto', promoCols: 4, promo: [
        { src: 'assets/work/pedro/promo-01.jpg', caption: 'Story teaser' },
        { src: 'assets/work/pedro/promo-02.jpg', caption: 'Story teaser' },
        { src: 'assets/work/pedro/promo-03.jpg', caption: 'Edición inaugural' },
        { src: 'assets/work/pedro/promo-04.jpg', caption: 'Copias físicas: Casa del Ángel, 18 Almas, Jark' },
      ], video: '', links: [] },
    { id: 'dama', title: 'Dama De La Primavera', date: 'MAY 2026', color: '#ecbf65', ink: '#2a1e0c', // masthead gold, a touch more saturated (still pastel)
      tag: '2ND EDITION · ANGELO BY ANGELO STUDIO', role: 'Editor-in-chief · Creative & art director · Layout designer · Photo editor', format: 'Free print magazine · 24 pages',
      summary: 'The second edition of Angelo by Angelo Studio, and the debut of our “Damas de las Temporadas” series. Spring has always been at the heart of Antioquia, “the land of eternal spring,” and this issue follows it through cover star Guadalupe Campuzano Toro, alongside stories on the region’s new subcultures and the lie of looksmaxxing.',
      es: {
        tag: 'SEGUNDA EDICIÓN · ANGELO BY ANGELO STUDIO', role: 'Editor en jefe · Director creativo y de arte · Diagramador · Editor de fotografía', format: 'Revista impresa gratuita · 24 páginas',
        summary: 'La segunda edición de Angelo by Angelo Studio y el debut de nuestra serie “Damas de las Temporadas”. La primavera siempre ha estado en el corazón de Antioquia, “la tierra de la eterna primavera”, y esta edición la sigue a través de la protagonista de portada, Guadalupe Campuzano Toro, junto a historias sobre las nuevas subculturas de la región y la mentira del looksmaxxing.',
        credits: ['Editor en jefe, dirección creativa y de arte', 'Diagramación editorial y diseño de overlays gráficos, selección tipográfica, edición fotográfica y corrección de textos', 'Lanzamiento en redes sociales', 'Portada', 'Producción editorial y contenido literario', 'Director audiovisual', 'Fotografía', 'Maquillaje y utilería', 'Ilustración', 'Director de audio', 'Composición'],
      },
      credits: [
        ['Editor-in-chief, creative & art direction', 'Angelo Gibbs'],
        ['Editorial layout & graphic overlay design, type selection, photo editing & copy editing', 'Angelo Gibbs'],
        ['Social media rollout', 'Angelo Gibbs'],
        ['Cover', 'Guadalupe Campuzano Toro'],
        ['Editorial production & literary content', 'Guadalupe Campuzano Toro'],
        ['Audiovisual director', 'Jhohan González'],
        ['Photography', 'Libni Ospina'],
        ['Makeup & props', 'Gaia Gibbs Villegas'],
        ['Illustration', 'Jerónimo Montoya Arango'],
        ['Audio director', 'Martin Botero Alvarez'],
        ['Composition', 'Juan Sebastian Bravo Ramirez'],
      ],
      favicon: 'assets/icons/umbrella.svg',                              // tab icon while this project is open
      cover: 'assets/work/dama/cover.jpg',                               // shown on the page
      edition: 'assets/work/dama/dama-de-la-primavera-full-edition.pdf', // opens from “See full edition”
      pdf: '',
      images: [
        { src: 'assets/work/dama/dama-01.jpg', caption: '' },
        { src: 'assets/work/dama/dama-02.jpg', caption: '' },
        { src: 'assets/work/dama/dama-03.jpg', caption: 'Guadalupe Campuzano with her Doberman, Athos', es: { caption: 'Guadalupe Campuzano con su dóberman, Athos' } },
        { src: 'assets/work/dama/dama-04.jpg', caption: '' },
        { src: 'assets/work/dama/dama-05.jpg', caption: '' },
        { src: 'assets/work/dama/dama-06.jpg', caption: '' },
        { src: 'assets/work/dama/dama-07.jpg', caption: '' },
        { src: 'assets/work/dama/dama-08.jpg', caption: '' },
        { src: 'assets/work/dama/dama-09.jpg', caption: '' },
        { src: 'assets/work/dama/dama-10.jpg', caption: '' },
        { src: 'assets/work/dama/dama-11.jpg', caption: '' },
      ],
      promo: [
        { src: 'assets/work/dama/promo-01.jpg', caption: '', focus: '100% 50%' }, // right edge, so the whole logo shows in the grid
        { src: 'assets/work/dama/promo-02.jpg', caption: '' },
      ], video: '', links: [] },
    { id: 'face-a', title: 'FACE A: Record Night', date: 'JUL 2026', color: '#ff8de2', ink: '#000000',
      tag: 'LIVE EVENT · NOCHE DE VINILO', role: 'Creator · Co-chair · Co-director · Website UI designer', format: 'Vinyl-culture live event', kind: 'event',
      favicon: 'assets/icons/face-a-mascot.png',
      cover: 'assets/work/face-a/poster.jpg',
      summary: 'An invite-only vinyl night I conceived and co-chaired with Samantha Zuluaga Cuartas for Angelo by Angelo Studio, held on July 17 at Casa del Ángel in El Retiro, Antioquia, our main sponsor. The ticket was a record: every guest brought a playable vinyl, and the DJs could pull any of them into the set, so the crowd built the night\'s music together. I oversaw production, sponsorships and on-site direction. The marketing ran on a code game: we hid clues across our Instagram, and the invitation website had a secret code field. Whoever cracked the code before the event won a spot at FACE A and a one-of-one custom vinyl pressed by Angelo Studio just for them.',
      es: {
        tag: 'EVENTO EN VIVO · NOCHE DE VINILO', role: 'Creador · Codirector general · Diseñador UI de las páginas web', format: 'Evento en vivo de cultura vinilo',
        summary: 'Una noche de vinilo solo con invitación que ideé y codirigí con Samantha Zuluaga Cuartas para Angelo by Angelo Studio, el 17 de julio en Casa del Ángel en El Retiro, Antioquia, nuestro patrocinador principal. La entrada era un disco: cada invitado traía un vinilo que sonara, y los DJs podían ponerlo en el set, así que el público armó la música de la noche. Estuve a cargo de la producción, los patrocinios y la dirección en el lugar. El marketing fue un juego de códigos: escondimos pistas en nuestro Instagram y la web de invitación tenía un campo para un código secreto. Quien lo descifrara antes del evento ganaba un cupo en FACE A y un vinilo personalizado de Angelo Studio, una sola copia prensada solo para esa persona.',
        credits: ['Creador y codirector general', 'Dirección creativa y diseño UI de las páginas web (Figma)', 'Codirectora general y jefa de logística', 'Vendedor principal', 'Promo / audiovisual', 'Equipo de sonido', 'Coordinadora de producción', 'Seguridad / control de entrada', 'Asistentes de operaciones', 'Patrocinio principal'],
      },
      credits: [
        ['Creator, co-chair & co-director', 'Angelo Gibbs'],
        ['Creative direction & website UI design (Figma)', 'Angelo Gibbs'],
        ['Co-chair, co-director & head of logistics', 'Samantha Zuluaga Cuartas'],
        ['Lead sales', 'Simón Pulgarín'],
        ['Promo & audiovisual', 'Jhohan González & Libni Ospina'],
        ['Sound', 'Juan Sebastián Bravo & Martín Botero'],
        ['Production coordinator', 'Luciana Raigosa'],
        ['Security & door', 'Jose Orozco'],
        ['Operations assistants', 'Sara Zuluaga Posada & Guadalupe Campuzano Toro'],
        ['Main sponsor', 'Casa del Ángel'],
      ],
      pdf: '', images: [
        { src: 'assets/work/face-a/face-a-01.jpg' },
        { src: 'assets/work/face-a/face-a-02.jpg' },
        { src: 'assets/work/face-a/face-a-03.jpg' },
        // A text box that sits in the photo collage, in the pixel font.
        { note: "When creating the concept for FACE A, I kept thinking about what made me feel so distant from the modern party. My mission for Angelo Studio's first main event was to mix my adoration for shine, sparkle and party attire with my profound love for vinyl records and Angelo Studio's everlasting dedication to physical media. I wanted to create a space where guests felt celebrated for going all out, and where the record each of them brought helped set the feel of the night.",
          es: { note: 'Al crear el concepto de FACE A, no dejaba de pensar en qué me hacía sentir tan lejos de la fiesta moderna. Mi misión para el primer gran evento de Angelo Studio fue mezclar mi adoración por el brillo, la lentejuela y la ropa de fiesta con mi profundo amor por los discos de vinilo y la dedicación eterna de Angelo Studio a los formatos físicos. Quería crear un espacio donde los invitados se sintieran celebrados por darlo todo, y donde el disco que cada uno traía ayudara a darle el ambiente a la noche.' } },
        { src: 'assets/work/face-a/face-a-05.jpg' },
        { src: 'assets/work/face-a/face-a-07.jpg', caption: 'Samantha Zuluaga (my co-director) and I',
          es: { caption: 'Samantha Zuluaga (mi codirectora) y yo' } },
        { src: 'assets/work/face-a/face-a-08.jpg' },
        { src: 'assets/work/face-a/face-a-09.jpg' },
        { src: 'assets/work/face-a/face-a-10.jpg' },
        { src: 'assets/work/face-a/face-a-11.jpg' },
        { src: 'assets/work/face-a/face-a-12.jpg' },
        { src: 'assets/work/face-a/face-a-13.jpg' },
        { src: 'assets/work/face-a/face-a-14.jpg' },
      ], promoRatio: '1 / 1', promo: [
        { src: 'assets/work/face-a/promo-01.jpg', caption: 'Los discos favoritos del equipo Angelo Studio' },
        { src: 'assets/work/face-a/promo-03.jpg', caption: 'Angelo: Titanic Rising, Weyes Blood' },
        { src: 'assets/work/face-a/promo-02.jpg', caption: 'Jhohan: Sweet Boy, Malcom Todd' },
        { src: 'assets/work/face-a/promo-04.jpg', caption: 'Más discos favoritos del equipo Angelo Studio' },
        { src: 'assets/work/face-a/promo-05.jpg', caption: 'Guadalupe: Elephunk, Black Eyed Peas' },
        { src: 'assets/work/face-a/promo-06.jpg', caption: 'Sara: This Is What ___ Feels Like, JVKE' },
        { src: 'assets/work/face-a/promo-07.jpg', caption: 'Juan: Debí Tirar Más Fotos, Bad Bunny' },
        { src: 'assets/work/face-a/promo-08.jpg', caption: 'Gaia: Closer to Closure, Lexi Jayde' },
        { src: 'assets/work/face-a/promo-09.jpg', caption: 'Libni: 111xpantia, Fuerza Regida' },
      ],
      // Screenshots of the two FACE A websites: facea.lat (public) and faceainvite.lat (invite portal).
      site: [
        { src: 'assets/work/face-a/web-01.jpg', caption: "facea.lat, the public event page: tickets and the night's concept.",
          es: { caption: 'facea.lat, la página pública del evento: boletas y el concepto de la noche.' } },
        { src: 'assets/work/face-a/web-02.jpg', caption: 'The concept: a night where the record runs the show.',
          es: { caption: 'El concepto: una noche donde el disco manda.' } },
        { src: 'assets/work/face-a/web-03.jpg', caption: 'Two tickets: bring a vinyl and pay less, or come standard.',
          es: { caption: 'Dos boletas: trae un vinilo y pagas menos, o entra con la estándar.' } },
        { src: 'assets/work/face-a/web-04.jpg', caption: 'The details, including the vinyl trivia and the raffle.',
          es: { caption: 'Los detalles, con la trivia de vinilo y la rifa.' } },
        { src: 'assets/work/face-a/web-05b.jpg', caption: 'The code entry on faceainvite.lat: the password field, the hint button with its three clues, and a password typed in.',
          es: { caption: 'La entrada del código en faceainvite.lat: el campo de contraseña, el botón de pista con sus tres claves, y una contraseña escrita.' } },
        { src: 'assets/work/face-a/web-06.jpg', caption: 'faceainvite.lat, the private invitation. Guests got in with a password, and a hint button gave clues to the secret code.',
          es: { caption: 'faceainvite.lat, la invitación privada. Los invitados entraban con una contraseña, y un botón de pista daba claves del código secreto.' } },
        { src: 'assets/work/face-a/web-07.jpg', caption: 'The rules: your vinyl is your ticket.',
          es: { caption: 'Las reglas: tu vinilo es tu entrada.' } },
        { src: 'assets/work/face-a/web-08.jpg', caption: 'The dress code, with Pinterest boards for inspiration.',
          es: { caption: 'La vestimenta, con tableros de Pinterest como inspiración.' } },
        { src: 'assets/work/face-a/web-09.jpg', caption: 'The prize for cracking the code: a spot at FACE A and a one-of-one custom vinyl.',
          es: { caption: 'El premio por descifrar el código: un cupo en FACE A y un vinilo personalizado único.' } },
        { src: 'assets/work/face-a/web-10b.jpg', caption: 'The winner page: cracking the code opened a hidden check-in screen.',
          es: { caption: 'La página del ganador: descifrar el código abría una pantalla secreta de registro.' } },
      ], video: '', links: [
        { label: 'facea.lat', url: 'https://facea.lat/' },
        { label: 'faceainvite.lat (password: sulco)', url: 'https://faceainvite.lat/' },
      ] },
    { id: 'unbound', title: 'UNBOUND', date: 'OCT 2026', color: '#44d95f', ink: '#000000',
      tag: 'EDITION 03 · ANGELO BY ANGELO STUDIO', role: 'Editor-in-chief · Creative & art director · Layout designer · Photo editor', format: 'Print magazine',
      summary: 'The third edition of Angelo by Angelo Studio asks what it means to be unbound. Cover star Eider Enamorado, a skater who never touches the brakes, spends an afternoon at the skatepark falling and getting back up until the trick finally lands on the sixteenth try, and explains why, for him, freedom means choosing your own rules.',
      favicon: 'assets/icons/tv.svg',
      cover: 'assets/work/unbound/cover.jpg?v=gratuita', edition: 'assets/work/unbound/unbound-full-edition.pdf',
      es: {
        tag: 'TERCERA EDICIÓN · ANGELO BY ANGELO STUDIO', role: 'Editor en jefe · Director creativo y de arte · Diagramador · Editor de fotografía', format: 'Revista impresa',
        summary: 'La tercera edición de Angelo by Angelo Studio se pregunta qué significa ser unbound. El protagonista de portada, Eider Enamorado, un skater que no conoce el freno, pasa una tarde en el skatepark cayéndose y levantándose hasta que el truco por fin sale en el intento dieciséis, y explica por qué, para él, la libertad es elegir tus propias reglas.',
        credits: ['Editor en jefe, dirección creativa y de arte', 'Diagramación editorial y diseño de overlays gráficos, selección tipográfica, edición fotográfica y corrección de textos', 'Lanzamiento en redes sociales', 'Directora de contenido literario', 'Producción editorial', 'Director audiovisual y utilería', 'Fotografía', 'Maquillaje', 'Director de audio y composición', 'Modelo de portada'],
      },
      credits: [
        ['Editor-in-chief, creative & art direction', 'Angelo Gibbs'],
        ['Editorial layout & graphic overlay design, type selection, photo editing & copy editing', 'Angelo Gibbs'],
        ['Social media rollout', 'Angelo Gibbs'],
        ['Literary content director', 'Guadalupe Campuzano Toro'],
        ['Editorial production', 'Samantha Zuluaga Cuartas'],
        ['Audiovisual director & props', 'Jhohan González'],
        ['Photography', 'Libni Ospina'],
        ['Makeup', 'Salomé Velásquez Sánchez & Sara Zuluaga Posada'],
        ['Audio director & composition', 'Martín Botero Álvarez'],
        ['Cover star', 'Eider Enamorado'],
      ],
      pdf: '', images: [
        { src: 'assets/work/unbound/unbound-01.jpg' },
        { src: 'assets/work/unbound/unbound-02.jpg' },
        { src: 'assets/work/unbound/unbound-03.jpg' },
        { src: 'assets/work/unbound/unbound-04.jpg' },
        { src: 'assets/work/unbound/unbound-05.jpg' },
        { src: 'assets/work/unbound/unbound-06.jpg' },
        { src: 'assets/work/unbound/unbound-07.jpg' },
        { src: 'assets/work/unbound/unbound-08.jpg' },
        { src: 'assets/work/unbound/unbound-09.jpg' },
        { src: 'assets/work/unbound/unbound-10.jpg' },
      ], promo: [], video: '', links: [] },
    { id: 'tote', title: "Your Favorite's Favorite", date: 'NOV 2026', color: '#f4ead2', ink: '#14140f', kind: 'merch', more: true, // under "See more projects", not a band
      tag: 'MERCH · ANGELO STUDIO TOTE BAG', role: 'Designer · Creative director · Product site UI designer', format: 'Canvas tote bag · Merch',
      favicon: 'assets/icons/briefcase.png',
      cover: 'assets/work/tote/cover.jpg',
      summary: "Angelo Studio's first piece of merch: a natural canvas tote printed with the studio's name under the line \u201cYour favorite's favorite.\u201d I designed the bag and planned the photoshoots, styling it for everyday life around town (feeding pigeons in the plaza, carrying books, bringing home groceries) so it would read as something you'd actually reach for every day, not just a logo. The tote was sold as Angelo Studio merch.",
      es: {
        tag: 'MERCH · TOTE BAG DE ANGELO STUDIO', role: 'Diseñador · Director creativo · Diseñador UI de la página del producto', format: 'Tote bag de lona · Merch',
        summary: 'La primera pieza de merch de Angelo Studio: una tote bag de lona natural con el nombre del estudio bajo la frase \u201cYour favorite\u2019s favorite.\u201d Diseñé la bolsa y planeé las sesiones de fotos, mostrándola en la vida diaria por el pueblo (dándole de comer a las palomas en la plaza, cargando libros, trayendo el mercado) para que se viera como algo que de verdad usarías todos los días, no solo un logo. La tote se vendió como merch de Angelo Studio.',
        credits: ['Diseño, dirección creativa y planeación de las sesiones', 'Diseño UI de la página del producto (Figma)', 'Fotografía', 'Modelos'],
      },
      credits: [
        ['Design, creative direction & photoshoot planning', 'Angelo Gibbs'],
        ['Product site UI design (Figma)', 'Angelo Gibbs'],
        ['Photography', 'Libni Ospina'],
        ['Models', 'Salomé, Joe & Samantha'],
      ],
      pdf: '', images: [
        { src: 'assets/work/tote/tote-01.jpg' },
        { src: 'assets/work/tote/tote-02.jpg' },
        { src: 'assets/work/tote/tote-03.jpg' },
        { src: 'assets/work/tote/tote-04.jpg' },
        { src: 'assets/work/tote/tote-05.jpg' },
        { src: 'assets/work/tote/tote-06.jpg' },
        { src: 'assets/work/tote/tote-07.jpg' },
      ], promoRatio: '4 / 5', promoCols: 2, promo: [
        { src: 'assets/work/tote/cover.jpg', caption: 'Launch post', es: { caption: 'Post de lanzamiento' } },
        { src: 'assets/work/tote/tote-preventa.jpg', caption: 'Pre-sale announcement · 28.11', es: { caption: 'Anuncio de preventa · 28.11' } },
      ], video: '', links: [
        { label: 'tote.angelostudio.art', url: 'https://tote.angelostudio.art/' },
        { label: 'angelostudio.art', url: 'https://angelostudio.art/' },
      ] },
  ],
};
