// Immutable historical reconstruction from the pre-November-25 selector on main.
// These IDs reproduce the original code's output; deployment and completed-run attribution
// have not been independently verified. Never edit a played date or its question bank entries.
(function(root){
'use strict';
const assignments={
 '2026-11-20':['timed-v4-descent-one-piece','timed-v4-descent-demon-slayer','timed-v4-descent-gundam','timed-v4-descent-gen1-pokemon','timed-v4-descent-jjk','timed-v4-descent-jojo-stands','timed-v4-descent-spy-family'],
 '2026-11-21':['timed-v4-descent-naruto','timed-v4-descent-my-hero-academia','timed-v4-descent-dragon-ball-titles','timed-v4-descent-ghibli-characters','timed-v4-descent-aot','timed-v4-descent-zanpakuto','timed-v4-descent-magical-girls'],
 '2026-11-22':['timed-v4-descent-protagonists','timed-v4-descent-dragon-ball','timed-v4-descent-devil-fruits','timed-v4-descent-chainsaw-man','timed-v4-descent-hxh','timed-v4-descent-pokemon-moves','timed-v4-descent-villains'],
 '2026-11-23':['timed-v4-descent-swordsmen','timed-v4-descent-demon-slayer-demons','timed-v4-descent-mha-quirks','timed-v4-descent-bleach','timed-v4-descent-rivals','timed-v4-descent-naruto-jutsu','timed-v4-descent-pokemon-anime'],
 '2026-11-24':['timed-v4-descent-one-piece','timed-v4-descent-demon-slayer','timed-v4-descent-gundam','timed-v4-descent-gen1-pokemon','timed-v4-descent-jjk','timed-v4-descent-jojo-stands','timed-v4-descent-spy-family'],
 '2026-11-25':['timed-v4-descent-masked-characters','timed-v4-descent-white-hair','timed-v4-descent-sports-anime','timed-v4-descent-fire-users','timed-v4-descent-assassins','timed-v4-descent-anime-films','timed-v4-descent-chefs'],
 '2026-11-26':['timed-v4-descent-fma-characters','timed-v4-descent-death-note-characters','timed-v4-descent-manhwa-anime','timed-v4-descent-one-punch-man-characters','timed-v4-descent-fairy-tail-characters','timed-v4-descent-shojo-anime','timed-v4-descent-tokyo-ghoul-characters'],
 "2026-11-27":["timed-v4-descent-8-headband","timed-v4-descent-8-sibling","timed-v4-descent-8-school","timed-v4-descent-8-wings","timed-v4-descent-8-fly","timed-v4-descent-8-games","timed-v4-descent-8-parent"],
 "2026-11-28":["timed-v4-descent-9-hats","timed-v4-descent-9-martial-arts","timed-v4-descent-9-fantasy-world","timed-v4-descent-9-medical-professionals","timed-v4-descent-9-superhuman-strength","timed-v4-descent-9-time-travel","timed-v4-descent-9-robots-androids"],
 "2026-11-29":["timed-v4-descent-10-elderly","timed-v4-descent-10-young-child","timed-v4-descent-10-europe","timed-v4-descent-10-secret-identity","timed-v4-descent-10-beard-mustache","timed-v4-descent-10-japan-before-1945","timed-v4-descent-10-servants"],
 "2026-11-30":["timed-v4-descent-11-orphans","timed-v4-descent-11-super-speed","timed-v4-descent-11-virtual-worlds","timed-v4-descent-11-hybrids","timed-v4-descent-11-mecha","timed-v4-descent-11-originals","timed-v4-descent-11-shadow-powers"],
 "2026-12-01":["timed-v4-descent-12-deities","timed-v4-descent-12-bounty-hunters","timed-v4-descent-12-colour-titles","timed-v4-descent-12-mind-control","timed-v4-descent-12-foods","timed-v4-descent-12-school-clubs","timed-v4-descent-12-demon-hunters"],
 "2026-12-02":["timed-v4-descent-13-dual-swords","timed-v4-descent-13-undead","timed-v4-descent-13-one-word-titles","timed-v4-descent-13-blood-powers","timed-v4-descent-13-worlds","timed-v4-descent-13-superheroes","timed-v4-descent-13-sound-powers"],
 "2026-12-03":["timed-v4-descent-14-plant-powers","timed-v4-descent-14-spiky-hair","timed-v4-descent-14-comedy","timed-v4-descent-14-student-council","timed-v4-descent-14-magic-items","timed-v4-descent-14-at-sea","timed-v4-descent-14-staffs-wands"],
 "2026-12-04":["timed-v4-descent-15-immortals","timed-v4-descent-15-mind-readers","timed-v4-descent-15-racing","timed-v4-descent-15-wolves","timed-v4-descent-15-companies","timed-v4-descent-15-crime","timed-v4-descent-15-kimono"],
 "2026-12-05":["timed-v4-descent-16-big-eaters","timed-v4-descent-16-geniuses","timed-v4-descent-16-seinen","timed-v4-descent-16-merfolk","timed-v4-descent-16-kingdoms","timed-v4-descent-16-magic-schools","timed-v4-descent-16-split-personality"],
 "2026-12-06":["timed-v4-descent-17-gloves","timed-v4-descent-17-twin-tails","timed-v4-descent-17-adult-cast","timed-v4-descent-17-shields","timed-v4-descent-17-merchants","timed-v4-descent-17-question-mark","timed-v4-descent-17-tails"],
 "2026-12-07":["timed-v4-descent-18-yandere","timed-v4-descent-18-sweet-tooth","timed-v4-descent-18-alchemists","timed-v4-descent-18-trigger","timed-v4-descent-18-shops","timed-v4-descent-18-japan-cities","timed-v4-descent-18-copy-powers"],
 "2026-12-08":["timed-v4-descent-19-foxes","timed-v4-descent-19-powerless","timed-v4-descent-19-ufotable","timed-v4-descent-19-directors","timed-v4-descent-19-countryside","timed-v4-descent-19-card-players","timed-v4-descent-19-history"],
 "2026-12-09":["timed-v4-descent-20-composers","timed-v4-descent-20-wars","timed-v4-descent-20-deserts","timed-v4-descent-20-part-time","timed-v4-descent-20-name-in-title","timed-v4-descent-20-wit","timed-v4-descent-20-family"],
 "2026-12-10":["timed-v4-descent-21-freckles","timed-v4-descent-21-university","timed-v4-descent-21-flower-names","timed-v4-descent-21-fighting","timed-v4-descent-21-production-ig","timed-v4-descent-21-shaft","timed-v4-descent-21-pokemon-trainers"],
 "2026-12-11":["timed-v4-descent-22-cloverworks","timed-v4-descent-22-raised-by-animals","timed-v4-descent-22-martial-arts","timed-v4-descent-22-baseball","timed-v4-descent-22-lazy","timed-v4-descent-22-bandages","timed-v4-descent-22-non-japanese"],
 "2026-12-12":["timed-v4-descent-23-tokyo","timed-v4-descent-23-money","timed-v4-descent-23-talking-animals","timed-v4-descent-23-teachers","timed-v4-descent-23-delinquents","timed-v4-descent-23-remakes","timed-v4-descent-23-villain-lead"],
 "2026-12-13":["timed-v4-descent-24-basketball","timed-v4-descent-24-samurai","timed-v4-descent-24-demons","timed-v4-descent-24-dragons","timed-v4-descent-24-crushes","timed-v4-descent-24-cowards","timed-v4-descent-24-reincarnated"],
 "2026-12-14":["timed-v4-descent-25-rezero-characters","timed-v4-descent-25-sao-characters","timed-v4-descent-25-jojo-characters","timed-v4-descent-25-earrings","timed-v4-descent-25-kuudere","timed-v4-descent-25-death-dead-title","timed-v4-descent-25-clamp"],
 "2026-12-15":["timed-v4-descent-26-sailor-moon-characters","timed-v4-descent-26-clones","timed-v4-descent-26-explosions","timed-v4-descent-26-hells-paradise-characters","timed-v4-descent-26-dr-stone-characters","timed-v4-descent-26-soccer","timed-v4-descent-26-tezuka"],
 "2026-12-16":["timed-v4-descent-27-espada-arrancar","timed-v4-descent-27-pro-heroes","timed-v4-descent-27-revenge","timed-v4-descent-27-fate-servants","timed-v4-descent-27-tokyo-revengers-characters","timed-v4-descent-27-gainax","timed-v4-descent-27-racket-sports"],
 "2026-12-17":["timed-v4-descent-28-dragon-ball-villains","timed-v4-descent-28-breathing-styles","timed-v4-descent-28-akatsuki","timed-v4-descent-28-digimon","timed-v4-descent-28-class-3e","timed-v4-descent-28-hero-title","timed-v4-descent-28-kaiju"],
 "2026-12-18":["timed-v4-descent-29-white-fox","timed-v4-descent-29-one-piece-emperors-admirals-warlords","timed-v4-descent-29-blind-or-blindfolded","timed-v4-descent-29-yugioh-monsters","timed-v4-descent-29-oshi-no-ko-characters","timed-v4-descent-29-mob-psycho-characters","timed-v4-descent-29-rumiko-takahashi"],
 "2026-12-19":["timed-v4-descent-30-seven-deadly-sins-characters","timed-v4-descent-30-overlord-characters","timed-v4-descent-30-evangelion-characters","timed-v4-descent-30-frieren-characters","timed-v4-descent-30-tensura-characters","timed-v4-descent-30-tms-entertainment","timed-v4-descent-30-david-production"],
 "2026-12-20":["timed-v4-descent-31-solo-leveling-characters","timed-v4-descent-31-vinland-saga-characters","timed-v4-descent-31-kaguya-sama-characters","timed-v4-descent-31-mushoku-tensei-characters","timed-v4-descent-31-fruits-basket-characters","timed-v4-descent-31-pa-works","timed-v4-descent-31-outdoors"]
};
const reuse={}; // Future date -> question ID -> {approvedBy, reviewedAt, runs, acceptedRate, topRate, evidence}
const policy={minRuns:30,maxAcceptedRate:0.60,maxTopRate:0.30};
const api={assignments,reuse,policy};
if(typeof module!=='undefined')module.exports=api;else root.PowerLevelDescentAssignments=api;
})(globalThis);
