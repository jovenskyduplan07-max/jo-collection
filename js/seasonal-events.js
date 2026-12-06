/* JO Collection — calendrier des événements et thèmes saisonniers.
   Les dates sont calculées automatiquement. Les périodes peuvent être ajustées ici. */
(function(){
  "use strict";
  function dernierDimanche(an, mois){
    var d = new Date(an, mois + 1, 0);
    return new Date(an, mois, d.getDate() - d.getDay());
  }
  function quatriemeJeudiNovembre(an){
    var premier = new Date(an, 10, 1);
    var premierJeudi = 1 + ((4 - premier.getDay() + 7) % 7);
    return new Date(an, 10, premierJeudi + 21);
  }
  function plus(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  var saisons = {
    peres:{ fond:"linear-gradient(180deg,#173b50 0%,#32647a 100%)", fg:"#fff", trait:"rgba(220,239,247,.65)", btn:"#e1f1f5", btnfg:"#173b50", msg:"Fête des pères : une attention pour lui faire plaisir.", cta:"Idées cadeaux", occasion:"Fête des pères", icones:["cadeau","etoile"], etoile:"#c6e5ef", guirlande:"dore", particules:"confettis", couleurs:["#e1f1f5","#d5b36a","#8db9c8"] },
    rentree:{ fond:"linear-gradient(180deg,#253c67 0%,#47658f 100%)", fg:"#fff", trait:"rgba(255,226,138,.65)", btn:"#ffe28a", btnfg:"#253c67", msg:"La rentrée approche : préparez une petite attention.", cta:"Voir les idées", occasion:"Rentrée scolaire", icones:["etoile","cadeau"], etoile:"#ffe28a", guirlande:"fanions", flags:["#f2c14e","#e96b73","#6bb5a5","#ffffff"], particules:"confettis", couleurs:["#f2c14e","#e96b73","#6bb5a5","#ffffff"] },
    halloween:{ fond:"linear-gradient(180deg,#24162e 0%,#4a2853 100%)", fg:"#fff", trait:"rgba(255,157,74,.7)", btn:"#ffad66", btnfg:"#2b1934", msg:"Halloween : une touche de surprise pour vos cadeaux.", cta:"Découvrir", occasion:"Halloween", icones:["etoile","cadeau"], etoile:"#ffad66", guirlande:"fanions", flags:["#f47b32","#8e55a5","#24202b","#f4c45e"], particules:"confettis", couleurs:["#f47b32","#8e55a5","#f4c45e"] },
    blackfriday:{ fond:"linear-gradient(180deg,#111116 0%,#29252b 100%)", fg:"#fff", trait:"rgba(225,190,112,.8)", btn:"#e5c477", btnfg:"#17151a", msg:"Black Friday : découvrez nos offres spéciales.", cta:"Voir les offres", occasion:"Black Friday", icones:["etoile","cadeau"], etoile:"#e5c477", guirlande:"dore", particules:"confettis", couleurs:["#e5c477","#ffffff","#a8a3a0"] },
    cybermonday:{ fond:"linear-gradient(180deg,#101b3b 0%,#203e70 100%)", fg:"#fff", trait:"rgba(105,194,255,.7)", btn:"#9bdcff", btnfg:"#102448", msg:"Cyber Monday : profitez de nos sélections en ligne.", cta:"Explorer", occasion:"Cyber Monday", icones:["etoile","cadeau"], etoile:"#9bdcff", guirlande:"dore", particules:"confettis", couleurs:["#9bdcff","#ffffff","#d9b3ff"] }
  };
  function fenetres(an, paques, feteMeres, plusJours){
    var thanksgiving = quatriemeJeudiNovembre(an);
    var blackFriday = plus(thanksgiving, 1);
    var cyberMonday = plus(blackFriday, 3);
    var fetePeres = dernierDimanche(an, 5); // Haïti : dernier dimanche de juin
    return [
      { id:"rentree", debut:new Date(an,7,15), fin:new Date(an,8,30) },
      { id:"peres", debut:plus(fetePeres,-14), fin:fetePeres },
      { id:"halloween", debut:new Date(an,9,24), fin:new Date(an,9,31) },
      { id:"blackfriday", debut:plus(blackFriday,-6), fin:blackFriday },
      { id:"cybermonday", debut:cyberMonday, fin:cyberMonday }
    ];
  }
  window.JO_SEASONAL_EXTRA = { saisons:saisons, fenetres:fenetres };
})();
