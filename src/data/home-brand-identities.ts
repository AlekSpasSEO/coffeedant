import { roasterIdentities } from './home-roaster-identities';
import { specialistIdentities } from './home-specialist-identities';

export type HomeBrandIdentity = {
  year: number | null;
  yearLabel?: string;
  yearSource: string;
  logo: string;
  logoSource: string;
};

// Dates describe the reviewed brand or its original workshop. Some appliance brands
// began long before their first coffee product. Each source documents that distinction.
export const homeBrandIdentities: Record<string, HomeBrandIdentity> = {
  'ascaso': {
    year: 1962,
    yearSource: 'https://ascaso.com/en/about-us/',
    logo: '/images/brand-marks/ascaso.webp',
    logoSource: 'https://ascaso.com/wp-content/themes/ascaso/assets/img/logo-header-ascaso.svg',
  },
  'baratza': {
    year: 1999,
    yearSource: 'https://brevillegroup.com/wp-content/uploads/2020/10/Breville-Group-BRG-Completes-Acquisition-of-Baratza-LLC.pdf#page=2',
    logo: '/images/brand-marks/baratza.webp',
    logoSource: 'https://www.baratza.com/favicon.ico',
  },
  'bezzera': {
    year: 1901,
    yearSource: 'https://lombardiabeniculturali.it/archivi/soggetti-produttori/ente/MIDB0018F5/',
    logo: '/images/brand-marks/bezzera.webp',
    logoSource: 'https://www.bezzera.it/Assets/img/Logo_Bezzera_Hor.png',
  },
  'bosch': {
    year: 1886,
    yearSource: 'https://www.bosch.com/company/our-history/',
    logo: '/images/brand-marks/bosch.webp',
    logoSource: 'https://www.bosch.com/company/our-history/',
  },
  'breville': {
    year: 1932,
    yearSource: 'https://www.breville.com/en-au/learn-more/about-us',
    logo: '/images/brand-marks/breville.webp',
    logoSource: 'https://brevillegroup.com/wp-content/uploads/2017/07/brev-logo.png',
  },
  'crem': {
    year: 2008,
    yearSource: 'https://www.crem.coffee/company?lang=de',
    logo: '/images/brand-marks/crem.webp',
    logoSource: 'https://crem.coffee/app/themes/crem-theme/public/build/assets/logo-brown-TU9O8R4a.svg',
  },
  'dalla-corte': {
    year: 2001,
    yearSource: 'https://www.dallacorte.com/anniversary/',
    logo: '/images/brand-marks/dalla-corte.webp',
    logoSource: 'https://www.dallacorte.com/anniversary/images/logo-dallacorte-yellow.png',
  },
  'de-longhi': {
    year: 1902,
    yearLabel: 'Workshop founded',
    yearSource: 'https://www.delonghi-cookers.co.uk/why-de-longhi/about-us/',
    logo: '/images/brand-marks/de-longhi.webp',
    logoSource: 'https://www.delonghi.com/en-us#brand-logo-default',
  },
  'ecm': {
    year: 1996,
    yearSource: 'https://www.ecm.de/en/about-us/',
    logo: '/images/brand-marks/ecm.webp',
    logoSource: 'https://www.ecm.de/wp-content/uploads/2024/12/main_logo_black.svg',
  },
  'eureka': {
    year: 1920,
    yearSource: 'https://eureka.co.it/en/news/id/252/',
    logo: '/images/brand-marks/eureka.webp',
    logoSource: 'https://www.eureka.co.it/images/homePage/logo1920.png',
  },
  'fellow': {
    year: 2013,
    yearSource: 'https://eu.fellowproducts.com/en-de/pages/about-us',
    logo: '/images/brand-marks/fellow.webp',
    logoSource: 'https://fellowproducts.com/cdn/shop/files/Fellow_Wordmark.svg?v=1770319887&width=120',
  },
  'flair': {
    year: 2016,
    yearSource: 'https://www.linkedin.com/company/flairespresso',
    logo: '/images/brand-marks/flair.webp',
    logoSource: 'https://flairespresso.com/cdn/shop/files/7c3a15_1f6a21c65be2436ab51316ed9af4e4f9mv2_d_1745_1745_s_2-2.png?v=1776871563&width=270',
  },
  'gaggia': {
    year: 1948,
    yearSource: 'https://gaggiaprofessional.evocagroup.com/en/about-gaggia',
    logo: '/images/brand-marks/gaggia.webp',
    logoSource: 'https://www.gaggia-na.com/cdn/shop/t/15/assets/logo_gaggia_white_footer_225x.png?v=88762327024069020591774979520',
  },
  'jura': {
    year: 1931,
    yearSource: 'https://www.jura.com/en/about-jura/company-portrait/95years-jura',
    logo: '/images/brand-marks/jura.webp',
    logoSource: 'https://www.jura.com/apple-touch-icon-152x152.png',
  },
  'keurig': {
    year: 1992,
    yearSource: 'https://www.sec.gov/Archives/edgar/data/909954/000090995402000010/form8k_a.htm',
    logo: '/images/brand-marks/keurig.webp',
    logoSource: 'https://www.keurigdrpepper.com/wp-content/uploads/2025/01/keurig-logo.png',
  },
  'krups': {
    year: 1846,
    yearSource: 'https://www.krups.co.uk/history-krups',
    logo: '/images/brand-marks/krups.webp',
    logoSource: 'https://www.krupsusa.com/medias/krups-logo-US?context=bWFzdGVyfHJvb3R8MzU0NnxpbWFnZS9zdmcreG1sfGFEZGlMMmhqTWk4eE16ZzBOVFV5T1RFek16QTROaTU0Yld3fGYxOTcyZjA4NDZmYTI3ZmNlZjQwYjM3YzlmMWFiMzI5ZTcwMDk2ZDY1YzY4MTg4MWViNTNkM2RiZTI0MDYzYjA',
  },
  'la-marzocco': {
    year: 1927,
    yearSource: 'https://www.lamarzocco.com/it/en/about-us/history/',
    logo: '/images/brand-marks/la-marzocco.webp',
    logoSource: 'https://www.lamarzocco.com/it/en/about-us/history/',
  },
  'la-pavoni': {
    year: 1905,
    yearSource: 'https://www.lapavoni.com/en/lapavoni-history',
    logo: '/images/brand-marks/la-pavoni.webp',
    logoSource: 'https://www.lapavoni.com/img/logo.svg',
  },
  'lelit': {
    year: 1986,
    yearSource: 'https://www.linkedin.com/company/lelititalia/',
    logo: '/images/brand-marks/lelit.webp',
    logoSource: 'https://www.lelit.com/wp-content/uploads/2024/02/lelit-favicon-150x150.png',
  },
  'mazzer': {
    year: 1948,
    yearSource: 'https://www.mazzer.com/en/careers/',
    logo: '/images/brand-marks/mazzer.webp',
    logoSource: 'https://www.mazzer.com/en/careers/',
  },
  'miele': {
    year: 1899,
    yearSource: 'https://www.miele.com/en/c/miele-history-3696.htm',
    logo: '/images/brand-marks/miele.webp',
    logoSource: 'https://www.miele.com/wmedia/wph/1.2.0/svg/page-header-navigation.svg#logo',
  },
  'nespresso': {
    year: 1986,
    yearSource: 'https://www.nespresso.com/ch/en/nespresso-swiss-brand',
    logo: '/images/brand-marks/nespresso.webp',
    logoSource: 'https://www.nespresso.com/ecom/medias/sys_master/public/29923665149982/nespresso-logo-light.svg',
  },
  'ninja': {
    year: 2009,
    yearLabel: 'Brand launched',
    yearSource: 'https://careers.sharkninja.com/about',
    logo: '/images/brand-marks/ninja.webp',
    logoSource: 'https://www.sharkninja.com/on/demandware.static/-/Library-Sites-NA-SharkNinja-SharedLibrary/default/dw0c7fcfce/footer-social-icon/ninja-logo.svg',
  },
  'nivona': {
    year: 2005,
    yearSource: 'https://nivona.com/en/brand',
    logo: '/images/brand-marks/nivona.webp',
    logoSource: 'https://nivona.com/en/brand',
  },
  'nuova-simonelli': {
    year: 1936,
    yearLabel: 'Original workshop',
    yearSource: 'https://nuovasimonelli.com/en/heritage/',
    logo: '/images/brand-marks/nuova-simonelli.webp',
    logoSource: 'https://nuovasimonelli.com/wp-content/uploads/sites/2/2025/12/logo-ns.svg',
  },
  'philips': {
    year: 1891,
    yearSource: 'https://www.philips.com/a-w/about/our-history.html',
    logo: '/images/brand-marks/philips.webp',
    logoSource: 'https://www.philips.com/c-etc/philips/clientlibs/foundation-general/clientlibs-css-rb2014/images/generic/philips-footer-logo.svg',
  },
  'profitec': {
    year: 1985,
    yearSource: 'https://www.profitec-espresso.com/ueber-uns',
    logo: '/images/brand-marks/profitec.webp',
    logoSource: 'https://www.profitec-espresso.com/media/pages/home/1a2ae56a11-1767963640/pt-machines-en.pdf#page=1',
  },
  'quick-mill': {
    year: 1945,
    yearSource: 'https://www.quickmill.it/realizzate-a-mano-in-italia/',
    logo: '/images/brand-marks/quick-mill.webp',
    logoSource: 'https://www.quickmill.it/wp-content/uploads/2025/05/logo.svg',
  },
  'rancilio': {
    year: 1926,
    yearLabel: 'Workshop founded',
    yearSource: 'https://www.ranciliogroup.com/app/uploads/2026/06/FY25_REPORT-DI-SOSTENIBILITA_EN.pdf#page=7',
    logo: '/images/brand-marks/rancilio.webp',
    logoSource: 'https://www.ranciliogroup.com/app/uploads/2019/10/RancilioGroup_Logos_Vector-rancilio.png',
  },
  'rocket-espresso': {
    year: 2007,
    yearSource: 'https://rocket-espresso.com/about/',
    logo: '/images/brand-marks/rocket-espresso.webp',
    logoSource: 'https://rocket-espresso.com/svg/rocket-black.svg',
  },
  'saeco': {
    year: 1981,
    yearSource: 'https://www.saecoprofessional.com/en/about',
    logo: '/images/brand-marks/saeco.webp',
    logoSource: 'https://saeco.com/_next/image/?url=%2Fimg%2Fsaeco-logo.png&w=256&q=75',
  },
  'siemens': {
    year: 1847,
    yearSource: 'https://www.siemens.com/en-us/company/history-heritage/history-timeline/',
    logo: '/images/brand-marks/siemens.webp',
    logoSource: 'https://www.siemens.com/_static/favicon.svg',
  },
  'slayer': {
    year: 2007,
    yearSource: 'https://slayerespresso.com/about/',
    logo: '/images/brand-marks/slayer.webp',
    logoSource: 'https://slayerespresso.com/wp-content/uploads/2021/05/slayer-logo-espresso-md.png',
  },
  'timemore': {
    year: 2012,
    yearSource: 'https://www.timemore.com/pages/ce',
    logo: '/images/brand-marks/timemore.webp',
    logoSource: 'https://www.timemore.com/cdn/shop/files/Logo1114_7cea12b4-dcd4-4b52-b54a-0a1d4292211e_180x.png?v=1734349202',
  },
  'vbm': {
    year: 1976,
    yearSource: 'https://vbmespresso.com/en/our-history/',
    logo: '/images/brand-marks/vbm.webp',
    logoSource: 'https://vbmespresso.com/wp-content/uploads/2023/07/logo.svg',
  },
  ...roasterIdentities,
  ...specialistIdentities,
};
