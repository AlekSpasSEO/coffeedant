import type { MachineReviewData } from './reviews';
import { applyReviewRefresh } from './review-refreshes';
import { applyPriorityReviewUpgrade } from './reviews/priority-review-upgrades';
import { applyRancilioBuyingAudit } from './reviews/rancilio-buying-audit';
import { applyAscasoBuyingAudit } from './reviews/ascaso-buying-audit';
import { applyGaggiaAutomaticDecember } from './reviews/gaggia-automatic-december';
import { applyBoschEvoDecember } from './reviews/bosch-evo-december';
import { applyManualDecember } from './reviews/manual-december';
import { applyGaggia08 } from './reviews/december-gaggia-08';
import { applyHx08 } from './reviews/december-hx-08';
import { applyArte08 } from './reviews/december-arte-08';
import { applyBreville09 } from './reviews/december-breville-09';
import { applyAuto09 } from './reviews/december-auto-09';
import { applySpecialty09 } from './reviews/december-specialty-09';
import { applyBreville11 } from './reviews/december-breville-11';
import { applyAuto11 } from './reviews/december-auto-11';
import { applyManual11 } from './reviews/december-manual-11';
import { applySilvia11 } from './reviews/december-silvia-11';
import { applyBreville12 } from './reviews/december-breville-12';
import { applySpecialty12 } from './reviews/december-specialty-12';
import { applyLever13 } from './reviews/december-lever-13';
import { applyAuto13 } from './reviews/december-auto-13';
import { applyAutos14 } from './reviews/december-autos-14';
import { applyRegional14 } from './reviews/december-regional-14';
import { applyDelonghi14 } from './reviews/december-delonghi-14';
import { applyPair14 } from './reviews/december-pair-14';
import { applyLegato08 } from './reviews/december-legato-08';
import { applyRiveliaEXAM44055B } from './reviews/rivelia-exam44055b';
import { applyNinjaES601ES701 } from './reviews/ninja-es601-es701';
import { applyNinjaES301 } from './reviews/ninja-es301';
import { applyJuraE6Z10 } from './reviews/jura-e6-z10';
import manifest from './review-batch-manifest.json';
import { automaticReviews } from './reviews/automatics';
import { brevilleCoreReviews } from './reviews/breville-core';
import { delonghiReviews } from './reviews/delonghi';
import { prosumerReviews } from './reviews/prosumers';
import { remainingReviews } from './reviews/remaining';
import { upgradeGrinderReviews } from './reviews/upgrade-grinders';
import { ascasoUpgradeReviews } from './reviews/upgrade-ascaso';
import { bezzeraUpgradeAReviews } from './reviews/upgrade-bezzera-a';
import { upgradeBezzeraBReviews } from './reviews/upgrade-bezzera-b';
import { upgradeBezzeraCReviews } from './reviews/upgrade-bezzera-c';
import { upgradeNextTenReviews } from './reviews/upgrade-next-ten';
import { upgradeThirdTenReviews } from './reviews/upgrade-third-ten';
import { upgradeFourthTenReviews } from './reviews/upgrade-fourth-ten';
import { upgradeFlairGaggiaReviews } from './reviews/upgrade-flair-gaggia';
import { upgradeGaggiaAReviews } from './reviews/upgrade-gaggia-a';
import { upgradeGaggiaClassicReviews } from './reviews/upgrade-gaggia-classic';
import { upgradeGaggiaJuraReviews } from './reviews/upgrade-gaggia-jura';
import { upgradeKeurigReviews } from './reviews/upgrade-keurig';
import { upgradeKrupsArabicaDigitalReviews } from './reviews/upgrade-krups-arabica-digital';
import { upgradeKrupsArabicaManualReviews } from './reviews/upgrade-krups-arabica-manual';
import { upgradeKrupsEvidenceEcoDesignReviews } from './reviews/upgrade-krups-evidence-eco-design';
import { upgradeKrupsEvidenceMilkReviews } from './reviews/upgrade-krups-evidence-milk';
import { upgradeKrupsEvidenceOneReviews } from './reviews/upgrade-krups-evidence-one';
import { upgradeKrupsIntuitionEssentialReviews } from './reviews/upgrade-krups-intuition-essential';
import { upgradeKrupsIntuitionExperienceReviews } from './reviews/upgrade-krups-intuition-experience';
import { upgradeKrupsIntuitionPreferenceReviews } from './reviews/upgrade-krups-intuition-preference';
import { upgradeKrupsOpioReviews } from './reviews/upgrade-krups-opio';
import { upgradeKrupsSensationReviews } from './reviews/upgrade-krups-sensation';
import { upgradeKrupsVirtuosoReviews } from './reviews/upgrade-krups-virtuoso';
import { upgradeLaPavoniCelliniClassicReviews } from './reviews/upgrade-la-pavoni-cellini-classic';
import { upgradeLaPavoniEuropiccolaReviews } from './reviews/upgrade-la-pavoni-europiccola';
import { upgradeLaPavoniMiniCelliniReviews } from './reviews/upgrade-la-pavoni-mini-cellini';
import { upgradeLaPavoniNewDomusBarReviews } from './reviews/upgrade-la-pavoni-new-domus-bar';
import { upgradeLelitAnnaReviews } from './reviews/upgrade-lelit-anna';
import { upgradeLelitGlendaReviews } from './reviews/upgrade-lelit-glenda';
import { upgradeLelitGraceReviews } from './reviews/upgrade-lelit-grace';
import { upgradeLelitMaraXReviews } from './reviews/upgrade-lelit-mara-x';
import { upgradeLelitVictoriaReviews } from './reviews/upgrade-lelit-victoria';
import { upgradeLondiniumR24Reviews } from './reviews/upgrade-londinium-r24';
import { upgradeMelittaBaristaTSSmartReviews } from './reviews/upgrade-melitta-barista-ts-smart';
import { upgradeMelittaCafinaCT8Reviews } from './reviews/upgrade-melitta-cafina-ct8';
import { upgradeMelittaCafinaXT6Reviews } from './reviews/upgrade-melitta-cafina-xt6-bes870';
import { upgradeMelittaCafinaXT7Reviews } from './reviews/upgrade-melitta-cafina-xt7';
import { upgradeMelittaPassioneReviews } from './reviews/upgrade-melitta-passione';
import { upgradeMieleCM6360Reviews } from './reviews/upgrade-miele-cm6360';
import { upgradeMieleCM7750Reviews } from './reviews/upgrade-miele-cm7750';
import { upgradeNivonaCafeRomatica6xxReviews } from './reviews/upgrade-nivona-caferomatica-6xx';
import { upgradeNivonaCafeRomatica8xxReviews } from './reviews/upgrade-nivona-caferomatica-8xx';
import { upgradeNuovaSimonelliMusicaReviews } from './reviews/upgrade-nuova-simonelli-musica';
import { upgradeNuovaSimonelliOscarIIReviews } from './reviews/upgrade-nuova-simonelli-oscar-ii';
import { upgradePhilips2200LatteGoReviews } from './reviews/upgrade-philips-2200-lattego';
import { upgradePhilips4300LatteGoReviews } from './reviews/upgrade-philips-4300-lattego';
import { upgradePhilips5400LatteGoReviews } from './reviews/upgrade-philips-5400-lattego';
import { upgradeProfitecGoReviews } from './reviews/upgrade-profitec-go';
import { upgradeProfitecPro400Reviews } from './reviews/upgrade-profitec-pro-400';
import { upgradeProfitecPro500PIDReviews } from './reviews/upgrade-profitec-pro-500-pid';
import { upgradeProfitecPro600Reviews } from './reviews/upgrade-profitec-pro-600';
import { upgradeProfitecPro700Reviews } from './reviews/upgrade-profitec-pro-700';
import { upgradeProfitecPro800Reviews } from './reviews/upgrade-profitec-pro-800';
import { upgradeQuickMillAlexiaEvoFlowReviews } from './reviews/upgrade-quick-mill-alexia-evo-flow';
import { upgradeQuickMillAndrejaPremiumEvoReviews } from './reviews/upgrade-quick-mill-andreja-premium-evo';
import { upgradeQuickMillCarolaEvoReviews } from './reviews/upgrade-quick-mill-carola-evo';
import { upgradeQuickMillOrione3000Reviews } from './reviews/upgrade-quick-mill-orione-3000';
import { upgradeQuickMillPippa4100Reviews } from './reviews/upgrade-quick-mill-pippa-4100';
import { upgradeQuickMillQM67EvoReviews } from './reviews/upgrade-quick-mill-qm67-evo';
import { upgradeQuickMillRubinoReviews } from './reviews/upgrade-quick-mill-rubino';
import { upgradeQuickMillSilvanoEvoReviews } from './reviews/upgrade-quick-mill-silvano-evo';
import { upgradeQuickMillVetrano2BEvoReviews } from './reviews/upgrade-quick-mill-vetrano-2b-evo';
import { upgradeRancilioSilviaProXReviews } from './reviews/upgrade-rancilio-silvia-pro-x';
import { upgradeRocketGiottoCronometroRReviews } from './reviews/upgrade-rocket-giotto-cronometro-r';
import { upgradeRocketMozzafiatoCronometroRReviews } from './reviews/upgrade-rocket-mozzafiato-cronometro-r';
import { upgradeRocketRNineOneReviews } from './reviews/upgrade-rocket-r-nine-one';
import { upgradeRokEspressoGCReviews } from './reviews/upgrade-rok-espresso-gc';
import { upgradeSaecoXelsisReviews } from './reviews/upgrade-saeco-xelsis';
import { upgradeSiemensEQ700IntegralReviews } from './reviews/upgrade-siemens-eq700-integral';
import { upgradeSiemensEQ9PlusS700Reviews } from './reviews/upgrade-siemens-eq9-plus-s700';
import { upgradeSlayerSingleGroupReviews } from './reviews/upgrade-slayer-single-group';
import { upgradeTimemoreSculptorReviews } from './reviews/upgrade-timemore-sculptor';
import { weekdayBaratzaEspProReviews } from './reviews/weekday-baratza-encore-esp-pro';
import { weekdayBaratzaVarioWPlusReviews } from './reviews/weekday-baratza-vario-w-plus';
import { weekdayBaratzaSette270WiReviews } from './reviews/weekday-baratza-sette-270wi';
import { weekdayEcmEstetikaReviews } from './reviews/weekday-ecm-estetika';
import { weekdayNinjaEs601Reviews } from './reviews/weekday-ninja-luxe-cafe-premier-es601';
import { weekdayNinjaEs301Reviews } from './reviews/weekday-ninja-luxe-cafe-mini-es301';
import { weekdayNinjaEs701Reviews } from './reviews/weekday-ninja-luxe-cafe-pro-es701';
import { weekdayNinjaAutobaristaProAe1051Reviews } from './reviews/weekday-ninja-autobarista-pro-ae1051';
import { weekdayJuraC915739Reviews } from './reviews/weekday-jura-c9-15739';
import { weekdayFellowSeries1Reviews } from './reviews/weekday-fellow-espresso-series-1';
import { weekdayFellowOpus2Reviews } from './reviews/weekday-fellow-opus-2';
import { weekdayBrevilleOracleDualBoilerBes995Reviews } from './reviews/weekday-breville-oracle-dual-boiler-bes995';
import { weekdayDelonghiRiveliaReviews } from './reviews/weekday-delonghi-rivelia';
import { weekdayEurekaZero65ApReviews } from './reviews/weekday-eureka-zero-65-ap';
import { weekdayProfitecJumpReviews } from './reviews/weekday-profitec-jump';
import { weekdayProfitecMoveReviews } from './reviews/weekday-profitec-move';
import { weekdayProfitecDriveReviews } from './reviews/weekday-profitec-drive';
import { weekdayProfitecGo2Reviews } from './reviews/weekday-profitec-go-2';
import { weekdayEurekaSpecialita55Reviews } from './reviews/weekday-eureka-specialita-55';
import { weekdayMazzerPhilosReviews } from './reviews/weekday-mazzer-philos';
import { weekdayTurinLegatoV2Reviews } from './reviews/weekday-turin-legato-v2';
import { upgradeVbmDomobarSingleBoilerDigitalReviews } from './reviews/upgrade-vbm-domobar-single-boiler-digital';
import { upgradeVbmDomobarSuperHxReviews } from './reviews/upgrade-vbm-domobar-super-hx';
import {
  getReviewRouteDefinition,
  hasValidReviewProductId,
  type ReviewRouteFamily,
} from './review-routes';

const minimumReviewCount = 20;
const reservedProductSlugs: Partial<Record<ReviewRouteFamily, Set<string>>> = {
  'espresso-machine': new Set([
    'beginners', 'breville-bambino', 'built-in-grinder', 'cheap-budget-under-500',
    'prosumer-under-1000', 'single-boiler', 'small', 'superautomatic', 'without-grinder',
  ]),
};

if (manifest.length < minimumReviewCount) {
  throw new Error(`Review manifest must preserve at least ${minimumReviewCount} pages; received ${manifest.length}.`);
}
if (new Set(manifest.map((item) => item.slug)).size !== manifest.length) {
  throw new Error('Review manifest contains duplicate slugs.');
}
if (new Set(manifest.map((item) => item.productId)).size !== manifest.length) {
  throw new Error('Review manifest contains duplicate product IDs.');
}
for (const item of manifest) {
  const route = getReviewRouteDefinition(item.slug);
  if (!route) {
    throw new Error(`${item.slug} is not a canonical modern review route.`);
  }
  const routeSegment = item.slug.split('/').filter(Boolean).at(-1);
  if (routeSegment && reservedProductSlugs[route.family]?.has(routeSegment)) {
    throw new Error(`${item.slug} collides with an explicit ${route.family} route.`);
  }
  if (!hasValidReviewProductId(item.slug, item.productId)) {
    throw new Error(`${item.slug} has a malformed product ID: ${item.productId}.`);
  }
}

const candidates: MachineReviewData[] = [
  ...brevilleCoreReviews,
  ...automaticReviews,
  ...delonghiReviews,
  ...prosumerReviews,
  ...remainingReviews,
  ...upgradeGrinderReviews,
  ...ascasoUpgradeReviews,
  ...bezzeraUpgradeAReviews,
  ...upgradeBezzeraBReviews,
  ...upgradeBezzeraCReviews,
  ...upgradeNextTenReviews,
  ...upgradeThirdTenReviews,
  ...upgradeFourthTenReviews,
  ...upgradeFlairGaggiaReviews,
  ...upgradeGaggiaAReviews,
  ...upgradeGaggiaClassicReviews,
  ...upgradeGaggiaJuraReviews,
  ...upgradeKeurigReviews,
  ...upgradeKrupsArabicaDigitalReviews,
  ...upgradeKrupsArabicaManualReviews,
  ...upgradeKrupsEvidenceEcoDesignReviews,
  ...upgradeKrupsEvidenceMilkReviews,
  ...upgradeKrupsEvidenceOneReviews,
  ...upgradeKrupsIntuitionEssentialReviews,
  ...upgradeKrupsIntuitionExperienceReviews,
  ...upgradeKrupsIntuitionPreferenceReviews,
  ...upgradeKrupsOpioReviews,
  ...upgradeKrupsSensationReviews,
  ...upgradeKrupsVirtuosoReviews,
  ...upgradeLaPavoniCelliniClassicReviews,
  ...upgradeLaPavoniEuropiccolaReviews,
  ...upgradeLaPavoniMiniCelliniReviews,
  ...upgradeLaPavoniNewDomusBarReviews,
  ...upgradeLelitAnnaReviews,
  ...upgradeLelitGlendaReviews,
  ...upgradeLelitGraceReviews,
  ...upgradeLelitMaraXReviews,
  ...upgradeLelitVictoriaReviews,
  ...upgradeLondiniumR24Reviews,
  ...upgradeMelittaBaristaTSSmartReviews,
  ...upgradeMelittaCafinaCT8Reviews,
  ...upgradeMelittaCafinaXT6Reviews,
  ...upgradeMelittaCafinaXT7Reviews,
  ...upgradeMelittaPassioneReviews,
  ...upgradeMieleCM6360Reviews,
  ...upgradeMieleCM7750Reviews,
  ...upgradeNivonaCafeRomatica6xxReviews,
  ...upgradeNivonaCafeRomatica8xxReviews,
  ...upgradeNuovaSimonelliMusicaReviews,
  ...upgradeNuovaSimonelliOscarIIReviews,
  ...upgradePhilips2200LatteGoReviews,
  ...upgradePhilips4300LatteGoReviews,
  ...upgradePhilips5400LatteGoReviews,
  ...upgradeProfitecGoReviews,
  ...upgradeProfitecPro400Reviews,
  ...upgradeProfitecPro500PIDReviews,
  ...upgradeProfitecPro600Reviews,
  ...upgradeProfitecPro700Reviews,
  ...upgradeProfitecPro800Reviews,
  ...upgradeQuickMillAlexiaEvoFlowReviews,
  ...upgradeQuickMillAndrejaPremiumEvoReviews,
  ...upgradeQuickMillCarolaEvoReviews,
  ...upgradeQuickMillOrione3000Reviews,
  ...upgradeQuickMillPippa4100Reviews,
  ...upgradeQuickMillQM67EvoReviews,
  ...upgradeQuickMillRubinoReviews,
  ...upgradeQuickMillSilvanoEvoReviews,
  ...upgradeQuickMillVetrano2BEvoReviews,
  ...upgradeRancilioSilviaProXReviews,
  ...upgradeRocketGiottoCronometroRReviews,
  ...upgradeRocketMozzafiatoCronometroRReviews,
  ...upgradeRocketRNineOneReviews,
  ...upgradeRokEspressoGCReviews,
  ...upgradeSaecoXelsisReviews,
  ...upgradeSiemensEQ700IntegralReviews,
  ...upgradeSiemensEQ9PlusS700Reviews,
  ...upgradeSlayerSingleGroupReviews,
  ...upgradeTimemoreSculptorReviews,
  ...weekdayBaratzaEspProReviews,
  ...weekdayBaratzaVarioWPlusReviews,
  ...weekdayBaratzaSette270WiReviews,
  ...weekdayEcmEstetikaReviews,
  ...weekdayNinjaEs601Reviews,
  ...weekdayNinjaEs301Reviews,
  ...weekdayNinjaEs701Reviews,
  ...weekdayNinjaAutobaristaProAe1051Reviews,
  ...weekdayJuraC915739Reviews,
  ...weekdayFellowSeries1Reviews,
  ...weekdayFellowOpus2Reviews,
  ...weekdayBrevilleOracleDualBoilerBes995Reviews,
  ...weekdayDelonghiRiveliaReviews,
  ...weekdayEurekaZero65ApReviews,
  ...weekdayProfitecJumpReviews,
  ...weekdayProfitecMoveReviews,
  ...weekdayProfitecDriveReviews,
  ...weekdayProfitecGo2Reviews,
  ...weekdayEurekaSpecialita55Reviews,
  ...weekdayMazzerPhilosReviews,
  ...weekdayTurinLegatoV2Reviews,
  ...upgradeVbmDomobarSingleBoilerDigitalReviews,
  ...upgradeVbmDomobarSuperHxReviews,
];
const bySlug = new Map(candidates.map((review) => [review.slug, review]));

if (candidates.length !== manifest.length || bySlug.size !== candidates.length) {
  throw new Error(`Review registry must contain one unique candidate for each manifest page; received ${candidates.length} candidates for ${manifest.length} entries.`);
}

export const modernReviews: MachineReviewData[] = manifest.map((item) => {
  const review = bySlug.get(item.slug);
  if (!review) throw new Error(`Review registry is missing ${item.slug}.`);
  if (review.productId !== item.productId) {
    throw new Error(`${item.slug} uses ${review.productId}; expected ${item.productId}.`);
  }
  const refreshed = applyPriorityReviewUpgrade(applyReviewRefresh(review));
  const audited = applyAscasoBuyingAudit(applyRancilioBuyingAudit(refreshed));
  const december = applyManualDecember(applyBoschEvoDecember(applyGaggiaAutomaticDecember(audited)));
  return applyPair14(applyDelonghi14(applyRegional14(applyAutos14(applyAuto13(applyLever13(applySpecialty12(applyBreville12(applySilvia11(applyManual11(applyAuto11(applyBreville11(applySpecialty09(applyAuto09(applyBreville09(applyLegato08(applyArte08(applyHx08(applyGaggia08(applyRiveliaEXAM44055B(applyNinjaES601ES701(applyNinjaES301(applyJuraE6Z10(december)))))))))))))))))))))));
});

export const modernReviewSlugs = new Set(modernReviews.map((review) => review.slug));

export const getModernReviewsByRouteFamily = (family: ReviewRouteFamily) => (
  modernReviews.filter((review) => getReviewRouteDefinition(review.slug)?.family === family)
);

// Backward-compatible aliases for integrations that still use the original batch naming.
export const batchReviews = modernReviews;
export const batchReviewSlugs = modernReviewSlugs;
