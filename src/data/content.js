/* Everything the page says and links to lives here. Edit this file to add a playlist. */

/** Path to a file in /public, correct for any deploy folder */
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const playlists = [
  {
    no: 'A1',
    title: 'Main',
    cover: 'assets/img/femboy_main.webp',
    url: 'https://youtube.com/playlist?list=PL0belo9KN1NPNUkUQRbYesmtRuFCojPLm&si=bxzvO65YViCO83Rn',
  },
  {
    no: 'A2',
    title: 'Orchestral',
    cover: 'assets/img/femboy_orch.webp',
    url: 'https://youtube.com/playlist?list=PL0belo9KN1NMLVsSl37BbrdsBPURjBfQU&si=AIh7k6uIGCfasJHD',
  },
  {
    no: 'A3',
    title: 'EDM',
    cover: 'assets/img/femboy_edm.webp',
    url: 'https://youtube.com/playlist?list=PL0belo9KN1NM6iHfCprzNkVUYDw44cOIq&si=QvJsk1cNRFu1BNwn',
  },
  {
    no: 'A4',
    title: 'Slaughter',
    cover: 'assets/img/femboy_slaugh.webp',
    url: 'https://youtube.com/playlist?list=PL0belo9KN1NP9I_DaAlEwNVIY6EjfIB5l&si=jF6tUS47ReKyWvVW',
  },
  {
    no: 'A5',
    title: 'Relax',
    cover: 'assets/img/femboy_relax.webp',
    url: 'https://youtube.com/playlist?list=PL0belo9KN1NPKO1m_kNscejU3Qo72IyxQ&si=fONRKmgnnIozCn6_',
  },
];

export const links = {
  shop: 'https://www.instagram.com/thewalkingswarm/',
  shopHandle: '@thewalkingswarm',
  letterboxd: 'https://boxd.it/lCsap',
};

export const copy = {
  EN: {
    tagline: 'Playlists I keep, a shop, and my film diary',
    sideA: 'Side A',
    playlists: 'Playlists',
    onYoutube: (n) => `${n} on YouTube`,
    sideB: 'Side B',
    elsewhere: 'Elsewhere',
    shop: 'Shop',
    filmDiary: 'Film diary',
    mute: 'Mute sound',
    unmute: 'Turn sound on',
    language: 'Language',
  },
  IT: {
    tagline: 'Le playlist che curo, un negozio e il mio diario di film',
    sideA: 'Lato A',
    playlists: 'Playlist',
    onYoutube: (n) => `${n} su YouTube`,
    sideB: 'Lato B',
    elsewhere: 'Altrove',
    shop: 'Negozio',
    filmDiary: 'Diario di film',
    mute: 'Disattiva audio',
    unmute: 'Attiva audio',
    language: 'Lingua',
  },
};
