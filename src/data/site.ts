export const company = {
  name: 'SO Infra Oy',
  slogan: 'Vahvaa osaamista. Vankkaa tekemistä.',
  founder: 'Sauli Ohtamaa',
  role: 'Yrittäjä',
  location: 'Taivalkoski',
  phone: '[puhelinnumero]',
  email: '[sähköpostiosoite]',
  businessId: '[Y-tunnus]',
  website: 'https://soinfra.fi',
} as const

export const navItems = [
  { to: '/', label: 'Etusivu' },
  { to: '/palvelut', label: 'Palvelut' },
  { to: '/kalusto', label: 'Kalusto' },
  { to: '/yritys', label: 'Yritys' },
  { to: '/referenssit', label: 'Referenssit' },
  { to: '/yhteystiedot', label: 'Yhteystiedot' },
] as const

function publicAsset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}

export const photos = [
  {
    id: 'volvo',
    src: publicAsset('photos/01-volvo-ecr235dl-kaapeliauraus.jpg'),
    filename: '01-volvo-ecr235dl-kaapeliauraus.jpg',
    caption: 'Volvo ECR235DL kaapeliauraustöissä',
  },
  {
    id: 'scania',
    src: publicAsset('photos/02-scania-p420-goldhofer.jpg'),
    filename: '02-scania-p420-goldhofer.jpg',
    caption: 'Scania P420 ja Goldhofer-lavetti',
  },
  {
    id: 'cabling',
    src: publicAsset('photos/03-kaapelointityomaa.jpg'),
    filename: '03-kaapelointityomaa.jpg',
    caption: 'Kaapelointityömaa',
  },
  {
    id: 'finished',
    src: publicAsset('photos/04-valmis-maanrakennuskohde.jpg'),
    filename: '04-valmis-maanrakennuskohde.jpg',
    caption: 'Valmis maanrakennuskohde',
  },
  {
    id: 'terrain',
    src: publicAsset('photos/05-haastavat-maasto-olosuhteet.jpg'),
    filename: '05-haastavat-maasto-olosuhteet.jpg',
    caption: 'Työskentelyä haastavissa maasto-olosuhteissa',
  },
] as const

export const services = [
  {
    id: 'sahkoverkostorakentaminen',
    title: 'Sähköverkostorakentaminen',
    summary:
      'Tarjoamme sähköverkostorakentamisen maanrakennustöitä niin uudisrakentamiseen kuin olemassa olevien sähköverkkojen saneeraukseen.',
    bullets: [
      '20 kV ja 0,4 kV sähköverkkojen maanrakennustyöt',
      'Maakaapelointi',
      'Kaapelien auraus ja esiauraus',
      'Kaapeliojien kaivaminen',
      'Kaapelireittien rakentaminen',
      'Työmaiden viimeistely ja ennallistaminen',
    ],
    extra:
      'Käytössämme on sähköverkostorakentamiseen soveltuva kalusto, jolla pystymme työskentelemään myös haastavissa maasto-olosuhteissa.',
  },
  {
    id: 'maanrakennus',
    title: 'Maanrakennus',
    summary:
      'Toteutamme monipuolisia maanrakennustöitä vankalla kokemuksella ja nykyaikaisella kalustolla.',
    bullets: [
      'Kaivuutyöt',
      'Pohjarakentaminen',
      'Maa-alueiden muotoilu',
      'Ojitus- ja kuivatustyöt',
      'Täyttö- ja tasaustyöt',
      'Erilaiset infra-alan aliurakointityöt',
    ],
  },
  {
    id: 'tierakentaminen',
    title: 'Tierakentaminen ja kunnossapito',
    summary:
      'Tarjoamme teiden rakentamiseen, kunnostamiseen ja kuivatukseen liittyviä maanrakennuspalveluita.',
    bullets: [
      'Yksityis- ja metsäteiden rakentaminen',
      'Teiden perusparannukset',
      'Tienvarsiojien kaivaminen',
      'Rumpujen asentaminen ja uusiminen',
      'Tiealueiden viimeistely',
    ],
  },
  {
    id: 'aliurakointi',
    title: 'Aliurakointi',
    summary:
      'Toimimme joustavana yhteistyökumppanina infra-alan yrityksille ja pääurakoitsijoille.',
    extra:
      'Oma kalusto, pitkä kokemus ja itsenäinen työskentely mahdollistavat tehokkaan toiminnan osana suurempiakin urakkakokonaisuuksia.',
  },
] as const

export const equipment = [
  {
    title: 'Volvo ECR235DL -telakaivinkone',
    items: [
      'Leica 3D -koneohjaus',
      'Rototilt-kauhanpyörittäjä',
      'Monipuoliset työvälineet',
      'Sähköverkostorakentamiseen soveltuva varustus',
    ],
  },
  {
    title: 'Scania P420 6×2',
    items: [
      'Palfinger-kuormausnosturi',
      'Kippilava',
      'Talvikunnossapitovarustus',
    ],
  },
  {
    title: 'Goldhofer 4-akselinen lavetti',
    items: ['Oman työkonekaluston siirrot', 'Hydrauliset ajosillat'],
  },
  {
    title: 'Kaapelointikalusto',
    items: [
      'Kaapeliaura',
      'Esiaura',
      'Sähköverkostorakentamisen erikoistyövälineet',
    ],
  },
] as const

export const strengths = [
  'Lähes 40 vuoden kokemus infra-alalta',
  'Oma monipuolinen kalusto',
  'Luotettava ja joustava yhteistyökumppani',
  'Toiminta-alueena Pohjois-Suomi',
] as const

export const cornerstones = [
  'Ammattitaito',
  'Luotettavuus',
  'Työturvallisuus',
  'Tehokkuus',
  'Pitkäjänteinen yhteistyö',
] as const

export const quoteServices = [
  'Sähköverkostorakentaminen',
  'Maanrakennus',
  'Tierakentaminen ja kunnossapito',
  'Aliurakointi',
  'Muu',
] as const
