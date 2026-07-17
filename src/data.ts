export const newsItems = [
  {
    id: 1,
    category: 'SERIE A',
    time: '2 ore fa',
    title: 'Allegri: "Prestazione solida, ora pensiamo alla prossima"',
    excerpt: 'Il tecnico bianconero elogia la squadra: "Gruppo unito e concentrato".',
    image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop', // placeholder football manager
  },
  {
    id: 2,
    category: 'INTERVISTE',
    time: '4 ore fa',
    title: 'Vlahovic: "Dedico il gol ai tifosi, che ci spingono sempre"',
    excerpt: 'L\'attaccante serbo decisivo ancora una volta: "Continuiamo su questa strada".',
    image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?q=80&w=600&auto=format&fit=crop', // placeholder player
  },
  {
    id: 3,
    category: 'TIFOSI',
    time: '6 ore fa',
    title: 'Curva Nord: "Noi ci siamo, sempre e comunque"',
    excerpt: 'Il messaggio dei tifosi bianconeri dopo la vittoria: "Testa, cuore e...".',
    image: 'https://images.unsplash.com/photo-1614632537190-23e4146777db?q=80&w=600&auto=format&fit=crop', // placeholder stadium fans
  },
  {
    id: 4,
    category: 'GIOVANILI',
    time: '8 ore fa',
    title: 'Next Gen, vittoria importante in chiave playoff',
    excerpt: 'La squadra di Brambilla batte il Padova e resta in corsa per i playoff.',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?q=80&w=600&auto=format&fit=crop', // placeholder players
  }
];

export const marketItems = [
  {
    id: 1,
    category: 'RUMORS',
    time: '1 ora fa',
    title: 'Giuntoli su Koopmeiners: "Ci sono contatti in corso"',
    excerpt: 'Il centrocampista olandese resta un obiettivo concreto.',
    image: 'https://images.unsplash.com/photo-1551280857-2b9bbe5240f5?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 2,
    category: 'TRATTATIVE',
    time: '3 ore fa',
    title: 'Zirkzee, la Juventus monitora la situazione',
    excerpt: 'L\'attaccante olandese piace ma la concorrenza è alta.',
    image: 'https://images.unsplash.com/photo-1543351611-58f69d7c1781?q=80&w=300&auto=format&fit=crop',
  },
  {
    id: 3,
    category: 'USCITE',
    time: '5 ore fa',
    title: 'Rabiot verso l\'addio? Spunta l\'ipotesi Premier',
    excerpt: 'Il francese potrebbe lasciare a parametro zero.',
    image: 'https://images.unsplash.com/photo-1508344928928-7137b29de216?q=80&w=300&auto=format&fit=crop',
  }
];

export const standings = [
  { pos: 1, team: 'INTER', points: 89, played: 37, logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/FC_Internazionale_Milano_2021.svg/1200px-FC_Internazionale_Milano_2021.svg.png' },
  { pos: 2, team: 'JUVENTUS', points: 84, played: 37, logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Juventus_FC_2017_icon_%28black%29.svg/1200px-Juventus_FC_2017_icon_%28black%29.svg.png' },
  { pos: 3, team: 'MILAN', points: 77, played: 37, logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Logo_of_AC_Milan.svg/1200px-Logo_of_AC_Milan.svg.png' },
  { pos: 4, team: 'BOLOGNA', points: 68, played: 37, logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/5b/Bologna_F.C._1909_logo.svg/1200px-Bologna_F.C._1909_logo.svg.png' },
  { pos: 5, team: 'ATALANTA', points: 64, played: 37, logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/66/AtalantaBC.svg/1200px-AtalantaBC.svg.png' },
];

export const matches = [
  {
    id: 1,
    homeTeam: 'JUVENTUS',
    awayTeam: 'LAZIO',
    homeLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Juventus_FC_2017_icon_%28black%29.svg/1200px-Juventus_FC_2017_icon_%28black%29.svg.png',
    awayLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/c/ce/S.S._Lazio_badge.svg/1200px-S.S._Lazio_badge.svg.png',
    date: '25 MAG',
    time: '20:45'
  },
  {
    id: 2,
    homeTeam: 'BOLOGNA',
    awayTeam: 'JUVENTUS',
    homeLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/5b/Bologna_F.C._1909_logo.svg/1200px-Bologna_F.C._1909_logo.svg.png',
    awayLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Juventus_FC_2017_icon_%28black%29.svg/1200px-Juventus_FC_2017_icon_%28black%29.svg.png',
    date: '02 GIU',
    time: '18:00'
  },
  {
    id: 3,
    homeTeam: 'JUVENTUS',
    awayTeam: 'MONZA',
    homeLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Juventus_FC_2017_icon_%28black%29.svg/1200px-Juventus_FC_2017_icon_%28black%29.svg.png',
    awayLogo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/AC_Monza_logo_2021.svg/1200px-AC_Monza_logo_2021.svg.png',
    date: '09 GIU',
    time: '20:45'
  }
];
