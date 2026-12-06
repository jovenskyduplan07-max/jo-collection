(function(){
  "use strict";
  /* © JO Collection. Tous droits réservés. Reproduction interdite sans autorisation écrite. */

  /* ============ CONFIG : à modifier ============ */
  var CONFIG = {
    whatsapp: "50940963583",          // numéro avec indicatif pays, sans + ni espaces (509 pour Haïti)
    instagram: "ur_sky_y",            // nom d'utilisateur Instagram, sans @
    email: "duplanjovensky07@gmail.com",
    telephone: "+509 40 96 35 83",
    ville: "Port-au-Prince, Haïti",
    devise: "HTG",
    saisons: true,          // décor automatique selon les fêtes ; mettez false pour le désactiver

    // --- Base de données Supabase : les produits sont lus dans la table « products » ---
    supabaseUrl: "https://ohomrjxkqtkgvrgidusy.supabase.co",
    supabaseCle: "sb_publishable_bqEtoH1L2VPiu9JjRJP7RA_1Vl2hm7L",   // clé PUBLIQUE uniquement (jamais la clé secrète)

    // --- Service client (à compléter quand vous êtes prête ; vide = non affiché) ---
    paiements: ["NatCash", "Espèces"],   // modes de paiement acceptés (MonCash retiré). Modifiez cette liste selon la réalité.
    zonesLivraison: [],                  // ex: ["Delmas", "Pétion-Ville", "Tabarre"] ; vide = « écrivez-nous votre adresse »
    delaiReponse: "",                    // ex: "dans l'heure" ; vide = non affiché
    retours: "Une fois le produit livré, aucun retour n'est possible.",   // votre politique de retour ; vide = non affiché
    temoignages: [],                     // ex: [{nom:"Marie", texte:"Un cadeau magnifique !"}] ; vide = section masquée
    apropos: "JO Collection compose des coffrets cadeaux et sélectionne des accessoires pour toutes et tous, sans exception. Chaque création est préparée avec soin pour transmettre une attention, un souvenir ou un merci, quelle que soit la personne ou l’occasion."
  };

  /* ============ PRODUITS : à modifier ============
     nouveau : true pour l'afficher aussi dans l'onglet Nouveautés (retirez-le quand le produit n'est plus nouveau) ; type : coffret (dans l'onglet Coffrets) ou article (dans l'onglet Articles à l'unité) ; prixAvant : ancien prix (s'il est supérieur à prix, le produit apparaît dans l'onglet Promotions avec le % de rabais) ; occasions : liste (ex: ["Anniversaire","Fête des mères"]) ; details et dimensions : textes facultatifs affichés dans la fiche produit ; contenu : texte en français (fr) ; cat : beaute, accessoires ou prestige
     image : chemin ou lien de la photo (ex: "photos/coffret1.jpg"). Laissez "" pour afficher le monogramme.
     stock : true = disponible, false = épuisé                                                          */
  var PRODUITS = [
    /* ---- Coffrets ---- */
    { id:"c1", type:"coffret", nom:"Coffret Éclat", cat:"beaute", prix:2500, image:"", stock:true, occasions:["Anniversaire"],
      contenu:{ fr:"Sérum, masque visage, bougie parfumée." } },
    { id:"c2", type:"coffret", nom:"Coffret Douceur", cat:"beaute", prix:3000, prixAvant:3500, image:"", stock:true, occasions:["Fête des mères","Anniversaire"],
      contenu:{ fr:"Gommage corps, huile hydratante, gant doux." } },
    { id:"c3", type:"coffret", nom:"Coffret Soirée", cat:"accessoires", prix:4200, image:"", stock:true, nouveau:true, occasions:["Saint-Valentin"],
      contenu:{ fr:"Pochette, bijou fantaisie, parfum de sac." } },
    { id:"c4", type:"coffret", nom:"Coffret Signature", cat:"prestige", prix:6500, image:"", stock:false, occasions:["Saint-Valentin","Anniversaire"],
      contenu:{ fr:"Sélection beauté + accessoire, emballage premium." } },
    /* ---- Articles à l'unité ---- */
    { id:"a1", type:"article", nom:"Sérum visage", cat:"beaute", prix:1400, image:"", stock:true,
      contenu:{ fr:"Sérum hydratant, flacon 30 ml." } },
    { id:"a2", type:"article", nom:"Bougie parfumée", cat:"beaute", prix:900, prixAvant:1200, image:"", stock:true,
      contenu:{ fr:"Bougie à la vanille, cire végétale." } },
    { id:"a3", type:"article", nom:"Pochette satin", cat:"accessoires", prix:1500, image:"", stock:true,
      contenu:{ fr:"Pochette de soirée, fermeture aimantée." } },
    { id:"a4", type:"article", nom:"Bracelet doré", cat:"accessoires", prix:1200, image:"", stock:true, nouveau:true,
      contenu:{ fr:"Bracelet fin, finition dorée." } }
  ];
  /* =============================================== */


  /* ============ TEXTES (FR / KR) ============ */
  var T = {
    fr:{
      titre:"JO Collection | Coffrets cadeaux et accessoires en Haïti",
      nav_produits:"Boutique", nav_contact:"Contact", nav_commande:"Mon panier",
      panier_titre:"Mon panier", panier_vide:"Votre panier est vide.", voir_prod:"Voir les produits", passer:"Passer la commande", continuer:"Continuer mes achats", retirer:"Retirer", vider:"Vider le panier", aria_retirer_prod:"Retirer {n} du panier",
      hero_titre:"Offrir, avec élégance.",
      hero_texte:"Des coffrets et des accessoires choisis avec soin, pour faire plaisir à la personne qui compte pour vous.",
      hero_cta1:"Voir la boutique", hero_cta2:"Nous contacter",
      prod_titre:"Nos produits",
      prod_lead:"Choisissez un coffret ou des articles à l'unité, ajoutez-les à votre commande, puis envoyez-la en quelques secondes.",
      filtre_label:"Filtrer par catégorie", volets_label:"Type de produit", v_tous:"Tous les produits", v_nouveautes:"Nouveautés", v_promos:"Promotions", v_coffrets:"Coffrets", v_articles:"Articles à l'unité", tout:"Tout",
      cat:{ beaute:"Beauté", accessoires:"Accessoires", prestige:"Prestige" },
      aucun:"Aucun produit dans cette catégorie pour le moment.",
      ajouter:"Ajouter", ajoute:"Ajouté", epuise:"Épuisé",
      aria_ajouter_prod:"Ajouter {n} à ma commande", aria_moins:"Retirer un {n}", aria_plus:"Ajouter un {n}",
      cmd_titre:"Passer commande",
      cmd_lead:"Vérifiez votre sélection, remplissez vos informations, puis envoyez la commande. Nous confirmons le paiement et la livraison avec vous.",
      cmd_selection:"Votre sélection",
      cmd_vide:"Votre commande est vide. Ajoutez un produit depuis la section Nos produits.",
      total:"Total",
      f_nom:"Nom complet", f_tel:"Téléphone (WhatsApp de préférence)", f_mode:"Mode de réception",
      f_livraison:"Livraison", f_retrait:"Retrait sur place", f_adresse:"Adresse de livraison",
      f_message:"Message ou carte à joindre (facultatif)", f_hp:"Ne pas remplir",
      f_envoyer:"Envoyer ma commande sur WhatsApp",
      f_note:"Aucun paiement n'est demandé sur ce site et vos informations ne sont pas enregistrées : elles servent uniquement à préparer le message WhatsApp.",
      e_vide:"Ajoutez au moins un produit à votre commande.",
      e_nom:"Entrez votre nom complet.", e_tel:"Entrez un numéro de téléphone valide.", e_adresse:"Entrez l'adresse de livraison.",
      ct_titre:"Contact",
      ct_lead:"Une question, une commande personnalisée, un cadeau pour une occasion précise ? Écrivez-nous.",
      ct_email:"E-mail", ct_ou:"Où nous trouver",
      pied:"Une petite boîte, beaucoup de sens", droits:"Tous droits réservés. Le logo, les photos, les textes et le contenu de ce site ne peuvent être copiés ni réutilisés sans l'autorisation écrite de JO Collection.", slogan:"Une petite boîte, beaucoup de sens",
      wa_intro:"JO Collection",
      wa_total:"Total", wa_nom:"Nom", wa_tel:"Téléphone", wa_mode:"Réception",
      wa_livraison:"Livraison", wa_retrait:"Retrait sur place", wa_adresse:"Adresse", wa_msg:"Message / carte"
    }
  };
  var lang = "fr";
  function t(k){ return T[lang][k]; }
  function tf(k, n){ return t(k).replace("{n}", n); }

  var panier = {};   // id -> quantité
  var categorie = "all";
  var volet = "tous";
  var occasion = "all";
  var modeFavoris = false;
  var favoris = [];
  var CLE_FAVORIS = "jo_favoris_v1";
  try { var favorisStockes = JSON.parse(localStorage.getItem(CLE_FAVORIS) || "[]"); if(Array.isArray(favorisStockes)) favoris = favorisStockes.filter(function(x){return typeof x==="string";}); } catch(e) {}

  function $(id){ return document.getElementById(id); }
  function fmt(n){ return n.toLocaleString("fr-FR") + " " + CONFIG.devise; }
  function el(tag, cls, text){
    var e = document.createElement(tag);
    if(cls) e.className = cls;
    if(text !== undefined) e.textContent = text;
    return e;
  }
  function trouver(id){ for(var i=0;i<PRODUITS.length;i++){ if(PRODUITS[i].id===id) return PRODUITS[i]; } return null; }
  function nettoyer(s){ return String(s||"").replace(/[\u0000-\u001f\u007f<>]/g," ").replace(/\s+/g," ").trim(); }

  /* ---- produits depuis Supabase (table « products ») : lecture directe, sans bibliothèque externe ---- */
  var etatProduits = "ok";
  function supabaseActif(){ return !!(CONFIG.supabaseUrl && CONFIG.supabaseCle); }
  function texteCourt(v, max){ return (typeof v === "string") ? v.slice(0, max) : ""; }
  function urlHttps(v){ v = texteCourt(v, 600); return /^https:\/\//.test(v) ? v : ""; }
  function chargerProduitsDistants(){
    var base = CONFIG.supabaseUrl.replace(/\/+$/, "");
    var url = base + "/rest/v1/products?select=*&order=created_at.desc";
    return fetch(url, { headers: { "apikey": CONFIG.supabaseCle, "Accept": "application/json" } })
      .then(function(r){ if(!r.ok){ throw new Error("HTTP " + r.status); } return r.json(); })
      .then(function(rows){
        if(!Array.isArray(rows)){ throw new Error("format"); }
        return rows.map(function(r){
          var prix = Math.round(Number(r.price)); if(isNaN(prix) || prix < 0){ prix = 0; }
          var avant = Math.round(Number(r.old_price));
          var images = Array.isArray(r.images) ? r.images.map(urlHttps).filter(Boolean).slice(0, 10) : [];
          var principale = urlHttps(r.image_url) || images[0] || "";
          return {
            id: texteCourt(String(r.id), 60),
            nom: texteCourt(r.name, 100),
            type: r.product_type === "coffret" ? "coffret" : "article",
            cat: texteCourt(r.category, 40) || "beaute",
            prix: prix,
            prixAvant: (r.old_price != null && !isNaN(avant) && avant > prix) ? avant : undefined,
            contenu: { fr: texteCourt(r.description, 700) },
            image: principale,
            images: images,
            stock: r.stock === true,
            quantite: (isFinite(Number(r.stock_quantity)) && Number(r.stock_quantity) > 0) ? Math.floor(Number(r.stock_quantity)) : 0,   // 0 = quantité inconnue (pas de limite)
            nouveau: r.is_new === true,
            selection: r.is_featured === true,
            occasions: Array.isArray(r.occasions) ? r.occasions.map(function(o){ return texteCourt(String(o), 40); }).filter(Boolean) : []
          };
        }).filter(function(p){ return p.id && p.nom; });
      });
  }

  /* ---- liens WhatsApp / Instagram : ouverture directe ---- */
  var MOBILE = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
  function lienExterne(a){
    if(MOBILE){ a.removeAttribute("target"); a.removeAttribute("rel"); }   // même onglet : le téléphone ouvre l'application directement
    else { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  }
  function ouvrirExterne(url){
    if(MOBILE){ window.location.href = url; } else { window.open(url, "_blank", "noopener,noreferrer"); }
  }
  function urlInstagram(){
    return (MOBILE ? "https://www.instagram.com/_u/" : "https://www.instagram.com/") + encodeURIComponent(CONFIG.instagram);
  }

  /* ---- panier mémorisé sur l'appareil (produits et quantités seulement, jamais les infos personnelles) ---- */
  var CLE_PANIER = "jo_panier_v1";
  var panierPret = false;   // on ne sauvegarde qu'après avoir relu le panier mémorisé (sinon on l'efface)
  function sauverPanier(){ if(!panierPret){ return; } try{ localStorage.setItem(CLE_PANIER, JSON.stringify(panier)); }catch(e){} }
  function chargerPanier(){
    var out = {};
    try{
      var r = JSON.parse(localStorage.getItem(CLE_PANIER) || "{}");
      Object.keys(r).forEach(function(id){
        var p = trouver(id), q = parseInt(r[id], 10);
        if(p && p.stock && q > 0){ out[id] = Math.min(q, maxQte(p)); }
      });
    }catch(e){}
    return out;
  }

  /* ---- boîtes de dialogue ---- */
  function ouvrirDlg(id){
    var d = $(id);
    if(d.showModal){ d.showModal(); document.body.style.overflow = "hidden"; } else { d.setAttribute("open",""); }
  }
  function initDialogues(){
    var ds = document.querySelectorAll("dialog");
    for(var i=0;i<ds.length;i++){
      (function(d){
        d.addEventListener("close", function(){ document.body.style.overflow = ""; });
        d.addEventListener("click", function(e){ if(e.target === d && d.id !== "dlgCommande"){ d.close(); } });
      })(ds[i]);
    }
    var bs = document.querySelectorAll("[data-fermer]");
    for(var j=0;j<bs.length;j++){
      bs[j].addEventListener("click", function(){ this.closest("dialog").close(); });
    }
  }

  /* ---- détail d'un produit ---- */
  function ouvrirProduit(p){
    var ph = $("dlgPhoto"); ph.textContent = "";
    var miniatures = $("dlgMiniatures"); miniatures.textContent = "";
    var photos = Array.isArray(p.images) ? p.images.filter(function(u){ return typeof u === "string" && u.trim(); }) : [];
    if(p.image && photos.indexOf(p.image) < 0){ photos.unshift(p.image); }
    function afficher(src){
      ph.textContent = "";
      if(src){ photoFiligrane(src, p.nom, ph); } else { ph.appendChild(el("span","vide","JO")); }
      ajouterBadge(ph, p);
      Array.prototype.forEach.call(miniatures.querySelectorAll("button"), function(b){ b.setAttribute("aria-pressed", String(b.getAttribute("data-photo") === src)); });
    }
    if(photos.length > 1){
      photos.forEach(function(src, k){
        var b = document.createElement("button"); b.type = "button";
        b.setAttribute("data-photo", src); b.setAttribute("aria-label", "Voir la photo " + (k+1)); b.setAttribute("aria-pressed", String(k === 0));
        photoFiligrane(src, p.nom + " – photo " + (k+1), b);
        b.addEventListener("click", function(){ afficher(src); });
        miniatures.appendChild(b);
      });
    }
    afficher(photos[0] || "");
    $("dlgNom").textContent = p.nom;
    remplirPrix($("dlgPrix"), p);
    $("dlgContenu").textContent = p.contenu[lang];
    var det = $("dlgDetails"); det.textContent = "";
    if(p.details){ det.appendChild(el("p","",p.details)); }
    if(p.dimensions){ det.appendChild(el("p","","Dimensions : " + p.dimensions)); }
    if(stockBas(p)){ det.appendChild(el("p","stock-bas","Plus que " + p.quantite + " en stock")); }
    var b = $("dlgAjouter");
    b.disabled = !p.stock;
    produitDlg = p;
    majBoutonDlg(p);
    b.onclick = function(){
      var ok = ajouterSiPossible(p);
      majBoutonDlg(p, ok ? "ajoute" : "max", true);
      setTimeout(function(){ majBoutonDlg(p); }, 1400);
    };
    ouvrirDlg("dlgProduit");
  }

  /* ---- indicateur « ×N » sur les boutons Ajouter : combien de fois le produit est déjà dans le panier ---- */
  function majBoutonAjouter(b, p, etat, animer){
    var q = panier[p.id] || 0;
    b.textContent = "";
    b.appendChild(el("span","", etat === "ajoute" ? t("ajoute") : (etat === "max" ? "Stock maximum" : t("ajouter"))));
    if(q > 0){
      var pa = el("span","pastille","×" + q); pa.setAttribute("aria-hidden","true");
      if(animer){ pa.classList.add("pop"); }
      b.appendChild(pa);
    }
    b.setAttribute("aria-label", tf("aria_ajouter_prod", p.nom) + (q > 0 ? " — déjà " + q + " dans le panier" : ""));
  }
  var produitDlg = null;
  function majBoutonDlg(p, etat, animer){
    var b = $("dlgAjouter"), q = panier[p.id] || 0;
    b.textContent = "";
    if(!p.stock){ b.textContent = "Épuisé"; return; }
    b.appendChild(el("span","", etat === "ajoute" ? "Ajouté au panier" : (etat === "max" ? "Stock maximum atteint" : "Ajouter au panier")));
    if(q > 0){
      var pa = el("span","pastille","×" + q); pa.setAttribute("aria-hidden","true");
      if(animer){ pa.classList.add("pop"); }
      b.appendChild(pa);
    }
    b.setAttribute("aria-label", "Ajouter au panier" + (q > 0 ? " — déjà " + q + " dans le panier" : ""));
  }
  function majPastilles(){
    var bs = document.querySelectorAll(".ajouter[data-pid]");
    for(var i=0;i<bs.length;i++){ var p = trouver(bs[i].getAttribute("data-pid")); if(p){ majBoutonAjouter(bs[i], p); } }
    if(produitDlg && $("dlgProduit").open){ majBoutonDlg(produitDlg); }
  }

  /* ---- confirmation après l'envoi de la commande ---- */
  var derniereCommande = "";
  function copierTexte(texte, bouton){
    function ok(){ bouton.textContent = "Message copié"; setTimeout(function(){ bouton.textContent = "Copier le message"; }, 1800); }
    function secours(){
      var ta = document.createElement("textarea");
      ta.value = texte; ta.setAttribute("readonly",""); ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); ok(); }catch(e){}
      document.body.removeChild(ta);
    }
    if(navigator.clipboard && window.isSecureContext){ navigator.clipboard.writeText(texte).then(ok, secours); } else { secours(); }
  }
  function confirmerCommande(texte){
    var urlWa = "https://wa.me/" + encodeURIComponent(CONFIG.whatsapp) + "?text=" + encodeURIComponent(texte);
    derniereCommande = texte;
    $("confWa").href = urlWa; lienExterne($("confWa"));
    $("confMail").href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Commande JO Collection") + "&body=" + encodeURIComponent(texte);
    $("confCopier").textContent = "Copier le message";
    ouvrirDlg("dlgConfirm");
    ouvrirExterne(urlWa);       // ouverture directe de WhatsApp, sans page intermédiaire
  }

  /* ---- sections d'information : livraison, paiement, FAQ, à propos, avis ---- */
  function dessinerInfosSite(){
    var z = $("infosLivraison"); z.textContent = "";
    function carte(titre, paras){
      var d = el("div","info"); d.appendChild(el("h3","",titre));
      paras.forEach(function(x){ d.appendChild(el("p","",x)); });
      z.appendChild(d);
    }
    var pay = CONFIG.paiements || [];
    var zones = CONFIG.zonesLivraison || [];
    carte("Paiement", [
      pay.length ? "Modes de paiement : " + pay.join(", ") + "." : "Les modes de paiement vous sont communiqués sur WhatsApp.",
      "Le montant et le paiement sont confirmés avec vous sur WhatsApp."
    ]);
    carte("Livraison et retrait", [
      "Livraison ou retrait sur place, au choix au moment de la commande.",
      zones.length ? "Zones desservies : " + zones.join(", ") + "." : "Écrivez-nous votre adresse sur WhatsApp : nous vous confirmons si nous livrons chez vous et à quel coût."
    ]);
    if(CONFIG.retours){ carte("Retours", [CONFIG.retours]); }
    carte("Après votre commande", [
      "Une fois votre message envoyé sur WhatsApp, nous vous répondons pour confirmer la commande, le montant final et le délai de livraison ou de retrait."
    ]);

    var q = [
      ["Comment passer commande ?", "Ajoutez vos produits au panier, ouvrez votre panier puis « Passer la commande ». Renseignez vos informations, vérifiez vos produits et confirmez : WhatsApp s'ouvre avec votre message déjà écrit, il vous reste à appuyer sur Envoyer."],
      ["Comment puis-je payer ?", pay.length ? "Modes de paiement : " + pay.join(", ") + ". Nous confirmons avec vous le montant et le mode de paiement sur WhatsApp." : "Nous vous indiquons les modes de paiement sur WhatsApp après votre commande."],
      ["Livrez-vous chez moi ?", zones.length ? "Nous livrons dans : " + zones.join(", ") + ". Pour toute autre adresse, écrivez-nous sur WhatsApp." : "Écrivez-nous votre adresse sur WhatsApp : nous vous confirmons si nous livrons chez vous et à quel coût. Vous pouvez aussi choisir le retrait sur place."],
      ["Puis-je demander un coffret sur mesure ?", "Oui. Écrivez-nous sur WhatsApp pour composer un coffret selon la personne, l'occasion et votre budget."],
      ["Mes informations sont-elles conservées ?", "Non. Votre nom, votre téléphone et votre adresse servent uniquement à écrire le message de commande ; ce site ne les enregistre pas. Seul le contenu de votre panier est mémorisé sur votre appareil pour ne pas le perdre."]
    ];
    if(CONFIG.retours){ q.push(["Puis-je retourner un produit après la livraison ?", CONFIG.retours]); }
    var f = $("faq"); f.textContent = "";
    q.forEach(function(x){
      var d = document.createElement("details");
      d.appendChild(el("summary","",x[0])); d.appendChild(el("p","",x[1]));
      f.appendChild(d);
    });

    var nr = $("noteRetour"); nr.textContent = CONFIG.retours || ""; nr.hidden = !CONFIG.retours;
    $("aproposTexte").textContent = CONFIG.apropos;

    var av = CONFIG.temoignages || [];
    $("temoignages").hidden = false;
    var za = $("avis"); za.textContent = "";
    av.forEach(function(a){
      var b = document.createElement("blockquote");
      b.appendChild(el("p","","« " + a.texte + " »")); b.appendChild(el("cite","","— " + a.nom));
      za.appendChild(b);
    });
    if(!av.length){
      var invitation=el("p","avis-invitation","Vous avez déjà commandé chez JO Collection ? Votre avis nous aide à nous améliorer et à inspirer d'autres clients. ");
      var lienAvis=el("a","","Partagez votre expérience sur WhatsApp");
      lienAvis.href="https://wa.me/"+encodeURIComponent(CONFIG.whatsapp)+"?text="+encodeURIComponent("Bonjour JO Collection, je souhaite partager mon avis sur ma commande : ");
      lienExterne(lienAvis); invitation.appendChild(lienAvis); za.appendChild(invitation);
    }

    var dl = $("delaiRep");
    if(CONFIG.delaiReponse){ dl.textContent = "Nous répondons en général " + CONFIG.delaiReponse + "."; dl.hidden = false; } else { dl.hidden = true; }

    var msgSurMesure = ["Bonjour JO Collection, je souhaite un coffret sur mesure.", "Pour qui :", "Occasion :", "Budget :"].join("\n");
    $("surMesure").href = "https://wa.me/" + encodeURIComponent(CONFIG.whatsapp) + "?text=" + encodeURIComponent(msgSurMesure);
    lienExterne($("surMesure"));
  }

  /* Photo produit avec filigrane « JO Collection » dessiné dans l'image elle-même */
  function photoFiligrane(src, nom, ph){
    var W = 800, H = 1000;
    var cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    cv.setAttribute("role","img"); cv.setAttribute("aria-label", nom);
    cv.style.cssText = "width:100%;height:100%;display:block;object-fit:cover";
    var im = new Image(); im.referrerPolicy = "no-referrer";
    im.onload = function(){
      var c = cv.getContext("2d");
      var r = Math.max(W/im.naturalWidth, H/im.naturalHeight);
      var w = im.naturalWidth*r, h = im.naturalHeight*r;
      c.drawImage(im, (W-w)/2, (H-h)/2, w, h);
      c.save(); c.globalAlpha = .13; c.fillStyle = "#fff"; c.font = "italic 320px Georgia, serif";
      c.textAlign = "center"; c.textBaseline = "middle"; c.translate(W/2, H/2); c.rotate(-0.3); c.fillText("JO", 0, 0); c.restore();
      c.save(); c.font = "italic 38px Georgia, serif"; c.textAlign = "left"; c.fillStyle = "rgba(255,255,255,.93)";
      c.shadowColor = "rgba(0,0,0,.6)"; c.shadowBlur = 8; c.fillText("JO Collection", 32, H-36); c.restore();   /* en bas à gauche : le coin bas-droit de la carte est arrondi */
    };
    im.onerror = function(){ ph.textContent = ""; ph.appendChild(el("span","vide","JO")); };
    im.src = src;
    ph.appendChild(cv);
  }

  function enPromo(p){ return typeof p.prixAvant === "number" && p.prixAvant > p.prix; }
  function pctRabais(p){ return Math.round((1 - p.prix / p.prixAvant) * 100); }
  function remplirPrix(span, p){
    span.textContent = "";
    if(enPromo(p)){ span.appendChild(el("s","ancien",fmt(p.prixAvant))); }
    span.appendChild(document.createTextNode(fmt(p.prix)));
  }
  function ajouterBadge(ph, p){
    var anc = ph.querySelector(".badge-promo"); if(anc){ ph.removeChild(anc); }
    if(enPromo(p)){ ph.appendChild(el("span","badge-promo","-" + pctRabais(p) + " %")); }
  }

  /* volets (onglets) */
  function dansVolet(p, v){
    if(v==="tous") return true;
    if(v==="nouveautes") return p.nouveau === true;
    if(v==="promos") return enPromo(p);
    if(v==="coffrets") return p.type==="coffret";
    return p.type==="article";
  }
  function enVolet(p){ return dansVolet(p, volet); }
  function dessinerVolets(){
    var zone = $("volets"); zone.textContent = "";
    zone.setAttribute("aria-label", t("volets_label"));
    [["tous","v_tous"],["nouveautes","v_nouveautes"],["promos","v_promos"],["coffrets","v_coffrets"],["articles","v_articles"]].forEach(function(v){
      var n = PRODUITS.filter(function(p){ return dansVolet(p, v[0]); }).length;
      var b = el("button","",t(v[1])); b.type="button"; b.setAttribute("role","tab");
      b.setAttribute("aria-selected", String(v[0]===volet));
      b.appendChild(el("span","nb","("+n+")"));
      b.addEventListener("click", function(){ modeFavoris=false; majCompteurFavoris(); volet=v[0]; categorie="all"; occasion="all"; dessinerVolets(); dessinerFiltres(); dessinerGrille(); });
      zone.appendChild(b);
    });
  }

  /* filtres */
  function dessinerFiltres(){
    var zone = $("filtres"); zone.textContent = "";
    zone.setAttribute("aria-label", t("filtre_label"));
    var cats = ["all"];
    PRODUITS.filter(enVolet).forEach(function(p){ if(cats.indexOf(p.cat)<0) cats.push(p.cat); });
    cats.forEach(function(c){
      var b = el("button", "", c==="all" ? t("tout") : (t("cat")[c] || c)); b.type="button";
      b.setAttribute("aria-pressed", String(c===categorie));
      b.addEventListener("click", function(){ modeFavoris=false; majCompteurFavoris(); categorie=c; dessinerFiltres(); dessinerGrille(); });
      zone.appendChild(b);
    });
    /* filtre par occasion (affiché seulement si des produits ont des occasions) */
    var zo = $("occasions"); zo.textContent = "";
    var occs = [];
    PRODUITS.filter(enVolet).forEach(function(p){ (p.occasions||[]).forEach(function(o){ if(occs.indexOf(o)<0) occs.push(o); }); });
    zo.hidden = occs.length === 0;
    if(occs.length){
      ["all"].concat(occs).forEach(function(o){
        var b = el("button","", o==="all" ? "Toutes les occasions" : o); b.type="button";
        b.setAttribute("aria-pressed", String(o===occasion));
        b.addEventListener("click", function(){ modeFavoris=false; majCompteurFavoris(); occasion=o; dessinerFiltres(); dessinerGrille(); });
        zo.appendChild(b);
      });
    }
  }

  /* favoris : conservés uniquement sur l'appareil du visiteur */
  function estFavori(id){ return favoris.indexOf(id) >= 0; }
  function sauverFavoris(){ try{ localStorage.setItem(CLE_FAVORIS,JSON.stringify(favoris)); }catch(e){} }
  function basculerFavori(id){
    var i=favoris.indexOf(id);
    if(i>=0) favoris.splice(i,1); else favoris.push(id);
    sauverFavoris(); majCompteurFavoris(); dessinerGrille();
  }
  function majCompteurFavoris(){
    $("nbFavoris").textContent=String(favoris.length);
    $("voirFavoris").setAttribute("aria-pressed",modeFavoris?"true":"false");
    $("voirFavoris").innerHTML=(modeFavoris?"♥":"♡")+" Mes favoris <span id=\"nbFavoris\">"+favoris.length+"</span>";
  }

  /* produits */
  function dessinerGrille(){
    var g = $("grille"); g.textContent = "";
    var liste = PRODUITS.filter(function(p){ return (modeFavoris ? estFavori(p.id) : enVolet(p)) && (modeFavoris || ((categorie==="all" || p.cat===categorie) && (occasion==="all" || (p.occasions||[]).indexOf(occasion)>=0))); });
    if(!liste.length){ g.appendChild(el("p","vide-msg", etatProduits==="chargement" ? "Chargement des produits…" : (etatProduits==="erreur" ? "Impossible de charger les produits pour le moment. Rafraîchissez la page ou écrivez-nous sur WhatsApp." : t("aucun")))); return; }
    liste.forEach(function(p){
      var art = el("article","produit");
      var fav = el("button","favori-btn",estFavori(p.id)?"♥":"♡"); fav.type="button"; fav.setAttribute("aria-pressed",estFavori(p.id)?"true":"false"); fav.setAttribute("aria-label",estFavori(p.id)?"Retirer "+p.nom+" des favoris":"Ajouter "+p.nom+" aux favoris");
      fav.addEventListener("click",function(){basculerFavori(p.id);});
      art.appendChild(fav);
      var ph = el("button","photo photo-btn"); ph.type="button"; ph.setAttribute("aria-label","Voir le détail : "+p.nom);
      ph.addEventListener("click", function(){ ouvrirProduit(p); });
      if(p.image){ photoFiligrane(p.image, p.nom, ph); }
      else { ph.appendChild(el("span","vide","JO")); }
      ajouterBadge(ph, p);
      art.appendChild(ph);
      var h3 = el("h3"); var hb = el("button","titre-btn",p.nom); hb.type="button";
      hb.addEventListener("click", function(){ ouvrirProduit(p); });
      h3.appendChild(hb); art.appendChild(h3);
      art.appendChild(el("p","contenu",p.contenu[lang]));
      if(stockBas(p)){ art.appendChild(el("p","stock-bas","Plus que " + p.quantite + " en stock")); }
      var l = el("div","ligne");
      var droite = el("span","prix"); remplirPrix(droite, p);
      l.appendChild(droite);
      if(p.stock){
        var b = el("button","ajouter"); b.type="button"; b.setAttribute("data-pid", p.id);
        majBoutonAjouter(b, p);
        b.addEventListener("click", function(){
          var ok = ajouterSiPossible(p);
          majBoutonAjouter(b, p, ok ? "ajoute" : "max", true);
          setTimeout(function(){ majBoutonAjouter(b, p); }, 1400);
        });
        l.appendChild(b);
      } else { l.appendChild(el("span","stock-off",t("epuise"))); }
      art.appendChild(l);
      g.appendChild(art);
    });
  }

  /* panier */
  function maxQte(p){ return (p && p.quantite > 0) ? Math.min(20, p.quantite) : 20; }
  function ajouter(id){ panier[id] = Math.min((panier[id]||0)+1, maxQte(trouver(id))); majPanier(); }
  function ajouterSiPossible(p){
    if((panier[p.id]||0) >= maxQte(p)){ return false; }
    ajouter(p.id); return true;
  }
  function stockBas(p){ return p.stock && p.quantite > 0 && p.quantite <= 5; }
  function changer(id, d){
    panier[id] = (panier[id]||0)+d;
    if(panier[id] <= 0) delete panier[id];
    if(panier[id] > maxQte(trouver(id))) panier[id] = maxQte(trouver(id));
    majPanier();
  }
  function retirer(id){ delete panier[id]; majPanier(); }
  function vider(){ panier = {}; majPanier(); }
  function totalPanier(){
    var t=0; Object.keys(panier).forEach(function(id){ var p=trouver(id); if(p) t += p.prix*panier[id]; }); return t;
  }
  function ligneProduit(id){
    var p = trouver(id), q = panier[id];
    var li = el("li","lp");
    var mini = el("div","mini");
    if(p.image){ photoFiligrane(p.image, p.nom, mini); } else { mini.appendChild(el("span","","JO")); }
    var nom = el("div","nom"); nom.appendChild(document.createTextNode(p.nom)); nom.appendChild(el("small","",fmt(p.prix)));
    var montant = el("div","montant",fmt(p.prix*q));
    var act = el("div","actions");
    var qd = el("div","qte");
    var moins = el("button","","\u2212"); moins.type="button"; moins.setAttribute("aria-label",tf("aria_moins",p.nom)); moins.setAttribute("data-k",id+":moins");
    var plus = el("button","","+"); plus.type="button"; plus.setAttribute("aria-label",tf("aria_plus",p.nom)); plus.setAttribute("data-k",id+":plus");
    moins.addEventListener("click", function(){ changer(id,-1); });
    plus.addEventListener("click", function(){ changer(id,1); });
    if(q >= maxQte(p)){ plus.disabled = true; if(p.quantite > 0){ nom.appendChild(el("small","","Maximum disponible")); } }
    qd.appendChild(moins); qd.appendChild(el("span","",String(q))); qd.appendChild(plus);
    var rt = el("button","retirer",t("retirer")); rt.type="button"; rt.setAttribute("aria-label",tf("aria_retirer_prod",p.nom)); rt.setAttribute("data-k",id+":rm");
    rt.addEventListener("click", function(){ retirer(id); });
    act.appendChild(qd); act.appendChild(rt);
    li.appendChild(mini); li.appendChild(nom); li.appendChild(montant); li.appendChild(act);
    return li;
  }
  function majPanier(){
    var ae = document.activeElement, k = (ae && ae.getAttribute) ? ae.getAttribute("data-k") : null, zone = null;
    if(k){ zone = ae.closest("#tiroir") ? "tiroir" : (ae.closest("#commande") ? "commande" : null); }
    var ids = Object.keys(panier).filter(function(id){ return trouver(id); });
    var n = 0; ids.forEach(function(id){ n += panier[id]; });
    ["tiroirListe"].forEach(function(lid){
      var ul = $(lid); ul.textContent = "";
      ids.forEach(function(id){ ul.appendChild(ligneProduit(id)); });
    });
    $("compteur").textContent = String(n);
    $("ouvrirPanier").setAttribute("aria-label", t("nav_commande")+" ("+n+")");
    $("tiroirVide").hidden = ids.length > 0;
    $("tiroirPied").hidden = ids.length === 0;
    $("tiroirTotal").textContent = fmt(totalPanier());
    sauverPanier();
    majPastilles();
    if(zone){
      var nv = document.querySelector("#"+zone+' [data-k="'+k+'"]');
      if(nv){ nv.focus(); } else if(zone==="tiroir"){ $("fermerPanier").focus(); }
    }
  }

  /* tiroir du panier */
  var ouvreur = null;
  function tiroirOuvert(){ return $("tiroir").classList.contains("ouvert"); }
  function ouvrirTiroir(){
    ouvreur = document.activeElement;
    $("tiroirFond").classList.add("ouvert"); $("tiroir").classList.add("ouvert");
    $("tiroir").setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    $("fermerPanier").focus();
  }
  function fermerTiroir(retour){
    $("tiroirFond").classList.remove("ouvert"); $("tiroir").classList.remove("ouvert");
    $("tiroir").setAttribute("aria-hidden","true");
    document.body.style.overflow = "";
    if(retour !== false && ouvreur && ouvreur.focus){ ouvreur.focus(); }
  }
  function allerA(id){ fermerTiroir(false); $(id).scrollIntoView({behavior:"smooth"}); }

  /* galerie : utilise les photos déjà publiées dans la boutique, sans inventer de contenu Instagram */
  function dessinerGalerieInstagram(){
    var zone=$("galeriePhotos"); zone.textContent="";
    var photos=PRODUITS.filter(function(p){return !!p.image;}).slice(0,8);
    if(!photos.length){
      zone.appendChild(el("p","galerie-vide","Les photos de nos créations apparaîtront ici au fur et à mesure de leur publication dans la boutique."));
    } else {
      photos.forEach(function(p){
        var a=el("a","galerie-item"); a.href="#produits"; a.setAttribute("aria-label","Découvrir "+p.nom);
        photoFiligrane(p.image, p.nom, a);
        a.addEventListener("click",function(){modeFavoris=false;majCompteurFavoris();dessinerGrille();});
        zone.appendChild(a);
      });
    }
    var insta=$("voirInstagram"); insta.href=urlInstagram(); lienExterne(insta);
  }

  /* contact */
  function dessinerContacts(){
    var z = $("contacts"); z.textContent = "";
    function bloc(titre, texte, href){
      var d = el("div","contact-item"); d.appendChild(el("h3","",titre));
      if(href){ var a = el("a","",texte); a.href = href; if(/^https?:/.test(href)){ lienExterne(a); } d.appendChild(a); }
      else d.appendChild(el("p","",texte));
      z.appendChild(d);
    }
    bloc("WhatsApp", CONFIG.telephone, "https://wa.me/"+encodeURIComponent(CONFIG.whatsapp));
    bloc("Instagram", "@"+CONFIG.instagram, urlInstagram());
    bloc(t("ct_email"), CONFIG.email, "mailto:"+encodeURIComponent(CONFIG.email).replace("%40","@"));
    bloc(t("ct_ou"), CONFIG.ville);
  }

  /* ---- re-vérification du stock et des prix juste avant la commande ---- */
  function verifierStock(){
    if(!supabaseActif()){ return Promise.resolve([]); }
    return chargerProduitsDistants().then(function(liste){
      var frais = {}; liste.forEach(function(p){ frais[p.id] = p; });
      var msgs = [];
      Object.keys(panier).forEach(function(id){
        var ancien = trouver(id), p = frais[id];
        if(!p || !p.stock){ msgs.push((ancien ? ancien.nom : "Un produit") + " n'est plus disponible : il a été retiré de votre panier."); delete panier[id]; return; }
        var max = maxQte(p);
        if(p.quantite > 0 && panier[id] > max){ msgs.push(p.nom + " : seulement " + max + " disponible(s), la quantité a été ajustée."); panier[id] = max; }
        if(ancien && ancien.prix !== p.prix){ msgs.push(p.nom + " : le prix a changé (" + fmt(ancien.prix) + " → " + fmt(p.prix) + ")."); }
      });
      PRODUITS = liste; etatProduits = "ok";
      dessinerVolets(); dessinerFiltres(); dessinerGrille(); majPanier();
      return msgs;
    }); // En cas d'erreur réseau, la commande reste bloquée.
  }
  function afficherAvis(msgs){
    var z = $("avisStock"); z.textContent = "";
    msgs.forEach(function(m){ z.appendChild(el("div","",m)); });
    z.hidden = msgs.length === 0;
  }

  /* ---- commande en 2 étapes dans une fenêtre dédiée : 1) informations  2) confirmation des produits ---- */
  var donneesCmd = null;
  function afficherEtape(n){
    $("etape1").hidden = n !== 1; $("etape2").hidden = n !== 2;
    $("etapeLabel").textContent = "Étape " + n + " sur 2";
    $("dlgCommande").scrollTop = 0;
  }
  function ouvrirCommande(){
    var ids = Object.keys(panier).filter(function(id){ return trouver(id); });
    if(!ids.length){ return; }
    $("erreur").textContent = "";
    afficherEtape(1);
    ouvrirDlg("dlgCommande");
  }
  function remplirRecap(){
    var ul = $("recapListe"); ul.textContent = "";
    Object.keys(panier).filter(function(id){ return trouver(id); }).forEach(function(id){
      var p = trouver(id), li = el("li","recap-ligne");
      li.appendChild(el("span","recap-nom", panier[id] + " × " + p.nom));
      li.appendChild(el("span","recap-prix", fmt(p.prix*panier[id])));
      ul.appendChild(li);
    });
    $("recapTotal").textContent = fmt(totalPanier());
    $("fraisInfo").textContent = donneesCmd.retrait ? "Retrait sur place : pas de frais de livraison." : "Frais de livraison éventuels non inclus : nous les confirmons avec vous sur WhatsApp.";
    var dl = $("recapInfos"); dl.textContent = "";
    function info(k, v){ dl.appendChild(el("dt","",k)); dl.appendChild(el("dd","",v)); }
    info("Nom", donneesCmd.nom); info("Téléphone", donneesCmd.tel); info("Réception", donneesCmd.mode);
    if(!donneesCmd.retrait){ info("Adresse", donneesCmd.adresse); }
    if(donneesCmd.msg){ info("Message / carte", donneesCmd.msg); }
  }
  $("formCmd").addEventListener("submit", function(e){
    e.preventDefault();
    var err = $("erreur"); err.textContent = "";
    if($("site").value){ return; }                       // champ piège anti-robot
    var ids = Object.keys(panier).filter(function(id){ return trouver(id); });
    if(!ids.length){ err.textContent = t("e_vide"); return; }
    var nom = nettoyer($("nom").value), tel = nettoyer($("tel").value);
    var retrait = $("modeReception").value === "Retrait";
    var mode = retrait ? t("wa_retrait") : t("wa_livraison");
    var adresse = nettoyer($("adresse").value), msg = nettoyer($("message").value);
    if(nom.length < 2){ err.textContent = t("e_nom"); $("nom").focus(); return; }
    if(!/^[+0-9 ().-]{8,20}$/.test(tel)){ err.textContent = t("e_tel"); $("tel").focus(); return; }
    if(!retrait && adresse.length < 5){ err.textContent = t("e_adresse"); $("adresse").focus(); return; }
    donneesCmd = { nom: nom, tel: tel, retrait: retrait, mode: mode, adresse: adresse, msg: msg };
    var bouton = e.submitter || document.querySelector('#formCmd button[type="submit"]');
    var texteBouton = bouton.textContent; bouton.disabled = true; bouton.textContent = "Vérification du stock…";
    verifierStock().then(function(msgs){
      bouton.disabled = false; bouton.textContent = texteBouton;
      if(!Object.keys(panier).length){ err.textContent = "Ces produits ne sont plus disponibles. Retournez au panier."; return; }
      remplirRecap(); afficherAvis(msgs); afficherEtape(2);
    }).catch(function(){
      bouton.disabled = false; bouton.textContent = texteBouton;
      err.textContent = "Impossible de vérifier le stock pour le moment. Vérifiez votre connexion puis réessayez. Votre commande n'a pas été envoyée.";
    });
  });
  $("confirmerAchat").addEventListener("click", function(){
    if(!donneesCmd){ return; }
    var btn = this, texteBtn = btn.textContent; btn.disabled = true; btn.textContent = "Vérification du stock…";
    verifierStock().then(function(msgs){
      btn.disabled = false; btn.textContent = texteBtn;
      var ids = Object.keys(panier).filter(function(id){ return trouver(id); });
      if(!ids.length){ $("dlgCommande").close(); ouvrirTiroir(); return; }
      if(msgs.length){ remplirRecap(); afficherAvis(msgs); $("dlgCommande").scrollTop = 0; return; }   // quelque chose a changé : le client revoit et reconfirme
      var d = donneesCmd;
      var heureLocale = new Date().getHours();
      var salutation = (heureLocale >= 5 && heureLocale < 18) ? "Bonjour" : "Bonsoir";
      var lignes = [salutation+" JO Collection, je souhaite passer une commande de :",""];
      ids.forEach(function(id){ var p=trouver(id); lignes.push("♡ "+panier[id]+" × "+p.nom+" — "+fmt(p.prix*panier[id])); });
      lignes.push("", t("wa_total")+" : "+fmt(totalPanier())+(d.retrait ? "" : " (hors frais de livraison)"), "", t("wa_nom")+" : "+d.nom, t("wa_tel")+" : "+d.tel, t("wa_mode")+" : "+d.mode);
      if(!d.retrait) lignes.push(t("wa_adresse")+" : "+d.adresse);
      if(d.msg) lignes.push(t("wa_msg")+" : "+d.msg);
      $("dlgCommande").close();
      confirmerCommande(lignes.join("\n"));
    }).catch(function(){
      btn.disabled = false; btn.textContent = texteBtn;
      afficherAvis(["Impossible de vérifier le stock. Votre commande n'a pas été envoyée. Réessayez lorsque la connexion sera rétablie."]);
    });
  });
  $("modifierInfos").addEventListener("click", function(){ afficherEtape(1); });
  function retourAuPanier(){ $("dlgCommande").close(); ouvrirTiroir(); }
  $("modifierPanier").addEventListener("click", retourAuPanier);
  $("retourPanier").addEventListener("click", retourAuPanier);

  $("modeReception").addEventListener("change", function(){
    $("adresse").disabled = this.value === "Retrait";
  });
  $("voirFavoris").addEventListener("click",function(){
    modeFavoris=!modeFavoris;
    if(modeFavoris){categorie="all";occasion="all";volet="tous";dessinerVolets();dessinerFiltres();}
    majCompteurFavoris();dessinerGrille();
    $("grille").scrollIntoView({behavior:"smooth",block:"start"});
  });
  $("ouvrirPanier").addEventListener("click", ouvrirTiroir);
  var menuToggle = $("menuToggle"), menuPrincipal = $("menuPrincipal");
  /* quand le menu est ouvert, le logo mobile se range dans l'en-tête (il ne passe plus sur les options du menu) */
  new MutationObserver(function(){ document.documentElement.classList.toggle("menu-actif", menuPrincipal.classList.contains("menu-ouvert")); }).observe(menuPrincipal, {attributes:true, attributeFilter:["class"]});
  menuToggle.addEventListener("click", function(){
    var ouvert = menuPrincipal.classList.toggle("menu-ouvert");
    menuToggle.setAttribute("aria-expanded", ouvert ? "true" : "false");
    menuToggle.querySelector(".menu-icone").textContent = ouvert ? "✕" : "☰";
  });
  menuPrincipal.addEventListener("click", function(e){
    if(e.target.closest("a")){
      menuPrincipal.classList.remove("menu-ouvert");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.querySelector(".menu-icone").textContent = "☰";
    }
  });
  document.addEventListener("click", function(e){
    if(window.matchMedia && window.matchMedia("(max-width: 699px)").matches &&
       !menuPrincipal.contains(e.target) && !menuToggle.contains(e.target)){
      menuPrincipal.classList.remove("menu-ouvert");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.querySelector(".menu-icone").textContent = "☰";
    }
  });
  $("ouvrirConf").addEventListener("click", function(){ ouvrirDlg("dlgConf"); });
  $("confCopier").addEventListener("click", function(){ copierTexte(derniereCommande, this); });
  $("confTerminer").addEventListener("click", function(){ vider(); $("formCmd").reset(); $("dlgConfirm").close(); });
  $("fermerPanier").addEventListener("click", function(){ fermerTiroir(); });
  $("tiroirFond").addEventListener("click", function(){ fermerTiroir(); });
  $("continuer").addEventListener("click", function(){ fermerTiroir(); });
  $("viderPanier").addEventListener("click", vider);
  $("passerCmd").addEventListener("click", function(){ fermerTiroir(false); ouvrirCommande(); });
  $("voirProduits").addEventListener("click", function(){ allerA("produits"); });
  document.addEventListener("keydown", function(e){
    if(!tiroirOuvert()) return;
    if(e.key === "Escape"){ fermerTiroir(); return; }
    if(e.key === "Tab"){
      var f = $("tiroir").querySelectorAll("button:not([disabled])");
      var vis = []; for(var i=0;i<f.length;i++){ if(f[i].offsetParent !== null) vis.push(f[i]); }
      if(!vis.length) return;
      var premier = vis[0], dernier = vis[vis.length-1];
      if(e.shiftKey && document.activeElement === premier){ e.preventDefault(); dernier.focus(); }
      else if(!e.shiftKey && document.activeElement === dernier){ e.preventDefault(); premier.focus(); }
    }
  });


  function appliquerLangue(l){
    lang = l;
    document.documentElement.lang = "fr";
    document.title = t("titre");
    var nodes = document.querySelectorAll("[data-i18n]");
    for(var i=0;i<nodes.length;i++){ var k = nodes[i].getAttribute("data-i18n"); if(T[lang][k]!==undefined) nodes[i].textContent = T[lang][k]; }
    $("erreur").textContent = "";
    dessinerVolets(); dessinerFiltres(); dessinerGrille(); dessinerContacts(); dessinerInfosSite(); majPanier(); majCompteurFavoris(); dessinerGalerieInstagram();
  }

  /* Slogan bilingue : alternance douce entre le français et le créole. */
  (function(){
    var slogan = document.querySelector(".hero .slogan");
    if(!slogan) return;
    var textes = ["Une petite boîte, beaucoup de sens", "Yon ti bwat, anpil siyifikasyon."];
    var index = 0;
    slogan.textContent = textes[index];
    if(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.setInterval(function(){
      if(document.hidden) return;
      slogan.classList.add("slogan-sortant");
      window.setTimeout(function(){
        index = (index + 1) % textes.length;
        slogan.textContent = textes[index];
        slogan.classList.remove("slogan-sortant");
      }, 460);
    }, 3500);
  })();

  /* ---- saisons et fêtes : bandeau + décor qui changent tout seuls selon la date ----
     Pour prévisualiser : ajoutez ?saison=noel, nouvelan, valentin, femmes, carnaval, paques,
     meres, drapeau, peres, rentree, halloween, blackfriday ou cybermonday.
     Vous pouvez aussi tester une date avec ?date=2027-11-26. */
  var ICONES = {
    sapin:'<svg viewBox="0 0 48 64"><defs><linearGradient id="isa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fa86d"/><stop offset="1" stop-color="#0c3f29"/></linearGradient><radialGradient id="isb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".5" stop-color="#d4202f"/><stop offset="1" stop-color="#7d0f1b"/></radialGradient><radialGradient id="isc" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#a87414"/></radialGradient></defs><rect x="21" y="52" width="6" height="9" rx="1" fill="#6b4423"/><path d="M24 20C28 28 33 34 37 40C32 39 28 40 24 42C20 40 16 39 11 40C15 34 20 28 24 20Z" fill="url(#isa)"/><path d="M24 8C28 16 32 22 35 28C31 27 28 28 24 30C20 28 17 27 13 28C16 22 20 16 24 8Z" fill="url(#isa)"/><path d="M24 33C30 41 36 47 42 54C35 52 30 54 24 57C18 54 13 52 6 54C12 47 18 41 24 33Z" fill="url(#isa)"/><path d="M13 28C17 27 20 28 24 30M11 40C16 39 20 40 24 42M6 54C13 52 18 54 24 57" stroke="#0a3322" stroke-width="1.2" fill="none" opacity=".6"/><path d="M12 40Q24 47 36 38M8 52Q24 60 40 51" stroke="#f2c14e" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="15" cy="46" r="2.6" fill="url(#isb)"/><circle cx="31" cy="44" r="2.6" fill="url(#isc)"/><circle cx="24" cy="51" r="2.8" fill="url(#isb)"/><circle cx="36" cy="52" r="2.4" fill="url(#isc)"/><circle cx="24" cy="36" r="2.4" fill="url(#isb)"/><circle cx="19" cy="26" r="2" fill="url(#isc)"/><circle cx="30" cy="24" r="2" fill="url(#isb)"/><g style="filter:drop-shadow(0 0 3px #ffd86b)"><circle cx="20" cy="34" r="1.5" fill="#fff3b0"/><circle cx="29" cy="31" r="1.5" fill="#fff3b0"/><circle cx="13" cy="50" r="1.5" fill="#fff3b0"/><circle cx="33" cy="48" r="1.5" fill="#fff3b0"/></g><polygon points="24,0 26.2,5.2 31.8,5.6 27.5,9.2 29,14.6 24,11.6 19,14.6 20.5,9.2 16.2,5.6 21.8,5.2" fill="url(#isc)" style="filter:drop-shadow(0 0 4px #ffd86b)"/></svg>',
    cadeau:'<svg viewBox="0 0 64 56"><defs><linearGradient id="iga" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0606d"/><stop offset="1" stop-color="#b3182a"/></linearGradient><linearGradient id="igb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3ea06b"/><stop offset="1" stop-color="#14583a"/></linearGradient><linearGradient id="igc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#b98a1c"/></linearGradient></defs><ellipse cx="32" cy="54" rx="29" ry="2.6" fill="#000" opacity=".25"/><rect x="36" y="30" width="24" height="23" rx="2" fill="url(#igb)"/><rect x="34" y="26" width="28" height="8" rx="2" fill="#1d7a4f"/><rect x="45" y="26" width="6" height="27" fill="#e0283b"/><path d="M48 26C44 18 38 21 42 26M48 26C52 18 58 21 54 26" fill="none" stroke="#e0283b" stroke-width="2.6" stroke-linecap="round"/><rect x="4" y="22" width="34" height="31" rx="2" fill="url(#iga)"/><rect x="2" y="16" width="38" height="10" rx="2.5" fill="#e8505f"/><rect x="17" y="16" width="8" height="37" fill="url(#igc)"/><path d="M21 16C14 3 4 8 12 16M21 16C28 3 38 8 30 16" fill="url(#igc)" stroke="#b98a1c" stroke-width="1"/><circle cx="21" cy="16" r="3.4" fill="#f2c14e"/><path d="M5 20h12" stroke="#fff" stroke-width="1.4" opacity=".35" stroke-linecap="round"/></svg>',
    coeur:'<svg viewBox="0 0 48 44"><defs><radialGradient id="ica" cx=".32" cy=".28" r=".85"><stop offset="0" stop-color="#ffb3c4"/><stop offset=".45" stop-color="#ee3d6c"/><stop offset="1" stop-color="#8f1238"/></radialGradient></defs><path d="M24 41C6 28 2 15 9 8c5-5 12-3 15 4 3-7 10-9 15-4 7 7 3 20-15 33z" fill="url(#ica)"/><path d="M12 12c2-3 5-3 7-1" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".75"/></svg>',
    fleur:'<svg viewBox="0 0 48 48"><defs><radialGradient id="ifa" cx=".5" cy=".6" r=".7"><stop offset="0" stop-color="#ff7aa8"/><stop offset="1" stop-color="#ffd0e3"/></radialGradient></defs><g transform="translate(24 24)"><g fill="url(#ifa)" stroke="#e0679a" stroke-width=".6"><ellipse cy="-12" rx="7.5" ry="11"/><ellipse cy="-12" rx="7.5" ry="11" transform="rotate(60)"/><ellipse cy="-12" rx="7.5" ry="11" transform="rotate(120)"/><ellipse cy="-12" rx="7.5" ry="11" transform="rotate(180)"/><ellipse cy="-12" rx="7.5" ry="11" transform="rotate(240)"/><ellipse cy="-12" rx="7.5" ry="11" transform="rotate(300)"/></g><circle r="6" fill="#f7b731"/><circle r="6" fill="none" stroke="#c98a10" stroke-width="1"/><circle cx="-1.5" cy="-1.5" r="1.4" fill="#fff" opacity=".7"/></g></svg>',
    etoile:'<svg viewBox="0 0 48 48"><defs><linearGradient id="iea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#b57d12"/></linearGradient></defs><polygon points="24,3 29.5,17 44.5,17.8 32.8,27.3 36.8,42 24,33.6 11.2,42 15.2,27.3 3.5,17.8 18.5,17" fill="url(#iea)" style="filter:drop-shadow(0 0 4px #ffd86b)"/></svg>',
    drapeau:'<svg viewBox="0 0 48 48"><rect x="6" y="4" width="3" height="42" rx="1.5" fill="#d9d9e4"/><path d="M9 6C17 2 25 10 33 6C38 4 42 6 44 7V27C42 26 38 24 33 26C25 30 17 22 9 26Z" fill="#00209f"/><path d="M9 26C17 22 25 30 33 26C38 24 42 26 44 27V40C42 39 38 37 33 39C25 43 17 35 9 39Z" fill="#d21034"/><rect x="21" y="16" width="10" height="9" rx="1" fill="#fff" opacity=".92"/><path d="M9 6C17 2 25 10 33 6" stroke="#fff" stroke-width="1" fill="none" opacity=".25"/></svg>'
  };
  var SAISONS = {
    noel:{ fond:"linear-gradient(180deg,#0a2419 0%,#17402f 100%)", fg:"#fff", trait:"rgba(242,193,78,.7)", btn:"#f2c14e", btnfg:"#2b1c05", msg:"Joyeux Noël ! Offrez une petite boîte, beaucoup de sens.", cta:"Idées cadeaux de Noël", occasion:"Noël", icones:["sapin","cadeau"], etoile:"#f2c14e", guirlande:"pin", sol:"neige", particules:"neige" },
    nouvelan:{ fond:"linear-gradient(180deg,#150f38 0%,#2c2352 100%)", fg:"#fff", trait:"rgba(242,193,78,.7)", btn:"#f2c14e", btnfg:"#2b1c05", msg:"Bonne année ! Commencez-la avec une jolie attention.", cta:"Voir les cadeaux", occasion:"Nouvel An", icones:["etoile","cadeau"], etoile:"#f2c14e", guirlande:"dore", particules:"confettis", couleurs:["#f2c14e","#ffffff","#d9b3ff","#ffd9a0"] },
    valentin:{ fond:"linear-gradient(180deg,#52142f 0%,#8c2d52 100%)", fg:"#fff", trait:"rgba(255,208,220,.6)", btn:"#ffd0dc", btnfg:"#52142f", msg:"Saint-Valentin : dites-le avec un cadeau.", cta:"Idées Saint-Valentin", occasion:"Saint-Valentin", icones:["coeur","cadeau"], etoile:"#ff9eb5", guirlande:"coeurs", particules:"coeurs", couleurs:["#ff6b8a","#ff9eb5","#ffd0dc"] },
    femmes:{ fond:"linear-gradient(180deg,#3f2a66 0%,#6a4aa0 100%)", fg:"#fff", trait:"rgba(233,216,255,.6)", btn:"#e9d8ff", btnfg:"#2d1b52", msg:"Journée des femmes : faites plaisir à celles qui comptent.", cta:"Voir les idées", occasion:"Journée des femmes", icones:["fleur","coeur"], etoile:"#d9b3ff", guirlande:"fleurs", particules:"petales", couleurs:["#d9b3ff","#ff9ec4","#ffd0e8"] },
    carnaval:{ fond:"linear-gradient(180deg,#3d1a63 0%,#6d2fa0 100%)", fg:"#fff", trait:"rgba(242,193,78,.7)", btn:"#f2c14e", btnfg:"#2b1c05", msg:"Carnaval : de la couleur et de la joie dans une boîte !", cta:"Voir les cadeaux", occasion:"Carnaval", icones:["etoile","cadeau"], etoile:"#f2c14e", guirlande:"fanions", flags:["#ff4d5e","#f2c14e","#2fbf71","#3d9bff","#d96bff"], particules:"confettis", couleurs:["#ff4d5e","#f2c14e","#4cd08a","#4da3ff","#d96bff"] },
    paques:{ fond:"linear-gradient(180deg,#1f4439 0%,#3a7a67 100%)", fg:"#fff", trait:"rgba(255,226,138,.6)", btn:"#ffe28a", btnfg:"#233a2a", msg:"Joyeuses Pâques ! Une petite attention fait toujours plaisir.", cta:"Voir les cadeaux", occasion:"Pâques", icones:["fleur","cadeau"], etoile:"#ffe28a", guirlande:"fleurs", particules:"petales", couleurs:["#ffe28a","#bfe8c9","#ffc2dd"] },
    meres:{ fond:"linear-gradient(180deg,#6d2346 0%,#b0527c 100%)", fg:"#fff", trait:"rgba(255,217,232,.6)", btn:"#ffd9e8", btnfg:"#5a1a38", msg:"Fête des mères : une attention pour celle qui compte le plus.", cta:"Idées Fête des mères", occasion:"Fête des mères", icones:["fleur","coeur"], etoile:"#ff9ec4", guirlande:"fleurs", particules:"petales", couleurs:["#ff9ec4","#ffd0e8","#ffffff"] },
    drapeau:{ fond:"linear-gradient(180deg,#0a2aa8 0%,#00209f 100%)", fg:"#fff", rayure:true, btn:"#ffffff", btnfg:"#00209f", msg:"Bonne Fête du Drapeau ! Fiers d'être Haïtiens.", cta:"Voir les cadeaux", occasion:"Fête du Drapeau", icones:["drapeau"], etoile:"#6f8cff", guirlande:"fanions", flags:["#00209f","#d21034","#ffffff"] }
  };

  // Les événements additionnels sont définis dans js/seasonal-events.js pour faciliter leur maintenance.
  if(window.JO_SEASONAL_EXTRA && window.JO_SEASONAL_EXTRA.saisons){
    Object.keys(window.JO_SEASONAL_EXTRA.saisons).forEach(function(id){ SAISONS[id] = window.JO_SEASONAL_EXTRA.saisons[id]; });
  }

  /* --- dessin des guirlandes (SVG généré selon la largeur de l'écran) --- */
  function prng(graine){ return function(){ graine |= 0; graine = graine + 0x6D2B79F5 | 0; var t = Math.imul(graine ^ graine >>> 15, 1 | graine); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ptCourbe(P0,C,P1,t){ var u = 1-t; return { x:u*u*P0.x+2*u*t*C.x+t*t*P1.x, y:u*u*P0.y+2*u*t*C.y+t*t*P1.y }; }
  function angCourbe(P0,C,P1,t){ var u = 1-t; return Math.atan2(2*u*(C.y-P0.y)+2*t*(P1.y-C.y), 2*u*(C.x-P0.x)+2*t*(P1.x-C.x)); }
  function f1(n){ return n.toFixed(1); }
  var DEFS_G = '<defs>'
    + '<radialGradient id="gbr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffa0a0"/><stop offset=".5" stop-color="#d4202f"/><stop offset="1" stop-color="#7d0f1b"/></radialGradient>'
    + '<radialGradient id="gbo" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#a87414"/></radialGradient>'
    + '<radialGradient id="gbv" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9be3b8"/><stop offset=".5" stop-color="#1f9d5b"/><stop offset="1" stop-color="#0b4a2b"/></radialGradient>'
    + '<radialGradient id="gbw" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e5e1f2"/><stop offset="1" stop-color="#9a93b8"/></radialGradient>'
    + '<radialGradient id="gbp" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffc2d6"/><stop offset=".5" stop-color="#ee3d6c"/><stop offset="1" stop-color="#8f1238"/></radialGradient>'
    + '<linearGradient id="gru" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef4457"/><stop offset="1" stop-color="#a50f20"/></linearGradient>'
    + '<radialGradient id="gpe" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ff7aa8"/><stop offset="1" stop-color="#ffd8e8"/></radialGradient>'
    + '<linearGradient id="gst" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#b57d12"/></linearGradient>'
    + '<linearGradient id="gbl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a6a10"/><stop offset=".3" stop-color="#ffe9a0"/><stop offset=".62" stop-color="#f2c14e"/><stop offset="1" stop-color="#8a5a0c"/></linearGradient>'
    + '<linearGradient id="gho" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3fa86d"/><stop offset="1" stop-color="#0c4a2c"/></linearGradient>'
    + '</defs>';
  function gBoule(x,y,len,r,grad,delai){
    return '<g transform="translate('+f1(x)+' '+f1(y)+')"><g class="pend" style="--d:'+delai+'s"><line x1="0" y1="0" x2="0" y2="'+len+'" stroke="#e8c15a" stroke-width="1"/><rect x="-2.6" y="'+len+'" width="5.2" height="4" rx="1" fill="#d9a93a"/><circle cx="0" cy="'+f1(len+4+r)+'" r="'+r+'" fill="url(#'+grad+')"/><ellipse cx="'+f1(-r*.35)+'" cy="'+f1(len+4+r*.55)+'" rx="'+f1(r*.3)+'" ry="'+f1(r*.18)+'" fill="#fff" opacity=".7"/></g></g>';
  }
  function gCoeur(x,y,len,r,delai){
    var cy = len + 3 + r;
    return '<g transform="translate('+f1(x)+' '+f1(y)+')"><g class="pend" style="--d:'+delai+'s"><line x1="0" y1="0" x2="0" y2="'+len+'" stroke="#f0c4cf" stroke-width="1"/><path transform="translate(0 '+f1(cy)+') scale('+f1(r/10)+')" d="M0 11C-14 1 -15 -9 -7 -11C-3 -12 0 -9 0 -6C0 -9 3 -12 7 -11C15 -9 14 1 0 11Z" fill="url(#gbp)"/><path transform="translate('+f1(-r*.4)+' '+f1(cy-r*.4)+') scale('+f1(r/10)+')" d="M-3 -2C-2 -5 1 -5 2 -3" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".75"/></g></g>';
  }
  function gEtoile(x,y,len,r,delai){
    var cy = len + r, pts = [];
    for(var i=0;i<10;i++){ var a = -Math.PI/2 + i*Math.PI/5, rr = (i%2===0) ? r : r*.46; pts.push(f1(Math.cos(a)*rr)+','+f1(Math.sin(a)*rr)); }
    return '<g transform="translate('+f1(x)+' '+f1(y)+')"><g class="pend" style="--d:'+delai+'s"><line x1="0" y1="0" x2="0" y2="'+len+'" stroke="#e8c15a" stroke-width="1"/><polygon transform="translate(0 '+f1(cy)+')" points="'+pts.join(' ')+'" fill="url(#gst)" style="filter:drop-shadow(0 0 3px #ffd86b)"/></g></g>';
  }
  function gNoeud(x,y){
    return '<g transform="translate('+f1(x)+' '+f1(y)+')"><path d="M-2 3L-9 17L-4 15L-1 19Z" fill="#a50f20"/><path d="M2 3L9 17L4 15L1 19Z" fill="#a50f20"/><path d="M0 0C-5 -10 -18 -9 -16 0C-14 7 -5 6 0 0Z" fill="url(#gru)"/><path d="M0 0C5 -10 18 -9 16 0C14 7 5 6 0 0Z" fill="url(#gru)"/><path d="M-12 -3C-9 -6 -5 -5 -3 -1" stroke="#ffb0b8" stroke-width="1" fill="none" opacity=".8"/><path d="M12 -3C9 -6 5 -5 3 -1" stroke="#ffb0b8" stroke-width="1" fill="none" opacity=".8"/><circle r="3.8" fill="#d51f33"/><circle cx="-1" cy="-1" r="1.2" fill="#ff9aa5" opacity=".8"/></g>';
  }
  function gFleur(x,y,echelle,R){
    var pet = '', a;
    for(a=0;a<360;a+=60){ pet += '<ellipse cy="-5.5" rx="3.6" ry="5.4" transform="rotate('+(a+Math.round(R()*12))+')" fill="url(#gpe)" stroke="#e0679a" stroke-width=".35"/>'; }
    return '<g transform="translate('+f1(x)+' '+f1(y)+') scale('+echelle+')">'+pet+'<circle r="2.7" fill="#f7b731"/><circle cx="-.7" cy="-.7" r=".8" fill="#fff" opacity=".7"/></g>';
  }
  function gFanion(x,y,couleur){
    return '<path d="M'+f1(x-6.5)+' '+f1(y)+'L'+f1(x+6.5)+' '+f1(y)+'L'+f1(x)+' '+f1(y+17)+'Z" fill="'+couleur+'" stroke="rgba(0,0,0,.25)" stroke-width=".6"/><path d="M'+f1(x-6.5)+' '+f1(y)+'L'+f1(x)+' '+f1(y)+'L'+f1(x-2)+' '+f1(y+10)+'Z" fill="#fff" opacity=".16"/>';
  }
  function construireGuirlande(type, w, S){
    var R = prng(20261), n = Math.max(2, Math.round(w / (w < 600 ? 130 : 150))), aw = w / n;
    var sag = Math.min(30, aw * .24), y0 = 6, H = y0 + 2*sag*.5 + 92, svg = '', i, k, t, p;
    var teintes = ['#0f4a2e','#1d6b43','#2a8656','#0a3622','#3a9d68'];
    var lumC = ['#ffd36b','#ff6b6b','#8be8b0','#fff4cf'];
    for(i=0;i<n;i++){
      var P0 = { x:i*aw, y:y0 }, P1 = { x:(i+1)*aw, y:y0 }, C = { x:i*aw+aw/2, y:y0+2*sag };
      var d = 'M'+f1(P0.x)+' '+f1(P0.y)+'Q'+f1(C.x)+' '+f1(C.y)+' '+f1(P1.x)+' '+f1(P1.y);
      var pm = ptCourbe(P0,C,P1,.5);
      if(type === 'pin'){
        svg += '<path d="'+d+'" stroke="#0a3622" stroke-width="5.5" fill="none" stroke-linecap="round"/>';
        var tr = {}; teintes.forEach(function(c){ tr[c] = ''; });
        var cl = '';
        for(k=0;k<=22;k++){
          t = k/22; p = ptCourbe(P0,C,P1,t); var th = angCourbe(P0,C,P1,t);
          for(var cote=-1;cote<=1;cote+=2){
            for(var j=0;j<3;j++){
              var ang = th + cote*(.7 + j*.34 + (R()-.5)*.28), len = 9 + R()*8, col = teintes[(R()*teintes.length)|0];
              tr[col] += 'M'+f1(p.x)+' '+f1(p.y)+'L'+f1(p.x+Math.cos(ang)*len)+' '+f1(p.y+Math.sin(ang)*len);
            }
            var angH = th + cote*(.55 + (R()-.5)*.3), lenH = 6 + R()*5;
            if(Math.sin(angH) < .15){ cl += 'M'+f1(p.x)+' '+f1(p.y)+'L'+f1(p.x+Math.cos(angH)*lenH)+' '+f1(p.y+Math.sin(angH)*lenH); }
          }
        }
        teintes.forEach(function(c){ svg += '<path d="'+tr[c]+'" stroke="'+c+'" stroke-width="2.3" stroke-linecap="round" fill="none"/>'; });
        svg += '<path d="'+cl+'" stroke="#79d6a2" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".6"/>';
        [.2,.8].forEach(function(tt,idx){ var q = ptCourbe(P0,C,P1,tt); svg += '<circle cx="'+f1(q.x)+'" cy="'+f1(q.y+3)+'" r="4.6" fill="url(#'+(idx?'gbo':'gbr')+')"/><ellipse cx="'+f1(q.x-1.5)+'" cy="'+f1(q.y+1.5)+'" rx="1.5" ry="1" fill="#fff" opacity=".7"/>'; });
        [.32,.68].forEach(function(tt){ var q = ptCourbe(P0,C,P1,tt); svg += '<g fill="url(#gbr)"><circle cx="'+f1(q.x-3)+'" cy="'+f1(q.y+4)+'" r="2.5"/><circle cx="'+f1(q.x+2)+'" cy="'+f1(q.y+5)+'" r="2.5"/><circle cx="'+f1(q.x)+'" cy="'+f1(q.y+8)+'" r="2.5"/></g>'; });
        var lum = '<g class="lums">';
        [.12,.28,.4,.6,.72,.88].forEach(function(tt,idx){ var q = ptCourbe(P0,C,P1,tt); lum += '<circle class="lum" cx="'+f1(q.x)+'" cy="'+f1(q.y+9)+'" r="3.3" fill="'+lumC[(i+idx)%lumC.length]+'" style="color:'+lumC[(i+idx)%lumC.length]+'"/>'; });
        svg += lum + '</g>';
        svg += gBoule(pm.x, pm.y+3, 9 + (i%3)*5, 10, ['gbr','gbo','gbv','gbw'][i%4], (-(i*1.1)).toFixed(1));
        if(i%2===1){ var qc = ptCourbe(P0,C,P1,.16); svg += gCanne(qc.x, qc.y+3, (-(i*.7)).toFixed(1)); }
      } else {
        // cordon fin et brillant pour les autres décors
        var cordon = (type === 'fleurs') ? '#3f8f5c' : (type === 'coeurs' ? '#f0c4cf' : '#e8c15a');
        svg += '<path d="'+d+'" stroke="'+cordon+'" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
        if(type === 'fleurs'){
          for(k=0;k<=16;k++){ t = k/16; p = ptCourbe(P0,C,P1,t); var tt2 = angCourbe(P0,C,P1,t) + (k%2?1.2:-1.2); svg += '<ellipse cx="'+f1(p.x)+'" cy="'+f1(p.y)+'" rx="2.6" ry="6.5" transform="rotate('+f1(tt2*180/Math.PI+90)+' '+f1(p.x)+' '+f1(p.y)+')" fill="'+(k%3?'#4aa36f':'#2f8456')+'"/>'; }
          [.18,.5,.82].forEach(function(tt,idx){ var q = ptCourbe(P0,C,P1,tt); svg += gFleur(q.x, q.y+2, idx===1 ? 1.5 : 1.15, R); });
        } else if(type === 'coeurs'){
          [.2,.5,.8].forEach(function(tt,idx){ var q = ptCourbe(P0,C,P1,tt); svg += gCoeur(q.x, q.y, 6 + idx%2*10 + (i%2)*4, idx===1 ? 11 : 8, (-(i*.9+idx*1.3)).toFixed(1)); });
          svg += '<g class="lums">'; [.1,.35,.65,.9].forEach(function(tt,idx){ var q = ptCourbe(P0,C,P1,tt); svg += '<circle class="lum" cx="'+f1(q.x)+'" cy="'+f1(q.y+3)+'" r="2.6" fill="#ffd0dc" style="color:#ff9eb5"/>'; }); svg += '</g>';
        } else if(type === 'dore'){
          [.22,.5,.78].forEach(function(tt,idx){ var q = ptCourbe(P0,C,P1,tt); svg += (idx===1) ? gEtoile(q.x, q.y, 12 + (i%2)*6, 9, (-(i*1.2)).toFixed(1)) : gBoule(q.x, q.y, 6 + (i%2)*8, 7, idx ? 'gbw' : 'gbo', (-(i*.8+idx)).toFixed(1)); });
          svg += '<g class="lums">'; [.1,.36,.64,.9].forEach(function(tt,idx){ var q = ptCourbe(P0,C,P1,tt); svg += '<circle class="lum" cx="'+f1(q.x)+'" cy="'+f1(q.y+3)+'" r="2.6" fill="#fff4cf" style="color:#ffd36b"/>'; }); svg += '</g>';
        } else if(type === 'fanions'){
          var coul = S.flags || ['#ff4d5e','#f2c14e','#2fbf71'];
          for(k=1;k<=10;k++){ t = k/11; p = ptCourbe(P0,C,P1,t); svg += gFanion(p.x, p.y, coul[(i*5+k) % coul.length]); }
        }
      }
      if(type === 'pin' || type === 'dore'){ if(type==='pin'){ svg += gNoeud(P1.x, P1.y+1); } }
    }
    if(type === 'pin'){ svg += gNoeud(0, y0+1); svg += gGrelots(Math.min(52, w*.12), y0+8, 0) + gGrelots(w - Math.min(52, w*.12), y0+8, -1.3); }
    return '<svg class="g-svg" width="'+Math.round(w)+'" height="'+Math.round(H)+'" viewBox="0 0 '+Math.round(w)+' '+Math.round(H)+'" aria-hidden="true">'+DEFS_G+svg+'</svg>';
  }
  function gCloche(x,y,angle){      // une cloche dorée (grelot)
    return '<g transform="translate('+f1(x)+' '+f1(y)+') rotate('+angle+')"><path d="M-4.2 -8C-4.2 -12 4.2 -12 4.2 -8C4.2 -2 8.5 3 9.8 9L-9.8 9C-8.5 3 -4.2 -2 -4.2 -8Z" fill="url(#gbl)" stroke="#8a5a0c" stroke-width=".6"/><ellipse cx="0" cy="9" rx="9.8" ry="2.3" fill="#7a4f0c"/><ellipse cx="0" cy="8.6" rx="8.4" ry="1.4" fill="#d9a93a"/><circle cx="0" cy="11.6" r="2.4" fill="url(#gbl)" stroke="#8a5a0c" stroke-width=".5"/><path d="M-3 -5C-4 0 -6.5 4 -7.5 7" stroke="#fff" stroke-width="1.2" fill="none" opacity=".6" stroke-linecap="round"/><circle cx="0" cy="-10.8" r="1.5" fill="#8a5a0c"/></g>';
  }
  function gGrelots(x,y,delai){     // deux grelots avec nœud rouge et houx
    return '<g transform="translate('+f1(x)+' '+f1(y)+') scale(1.45)"><g class="sonne" style="--d:'+delai+'s">'
      + '<line x1="0" y1="0" x2="0" y2="9" stroke="#e8c15a" stroke-width="1"/>'
      + gCloche(-9,24,6) + gCloche(9,24,-6)
      + '<path d="M-14 8C-8 4 -2 8 -1 12C-6 13 -11 12 -14 8Z" fill="url(#gho)"/><path d="M14 8C8 4 2 8 1 12C6 13 11 12 14 8Z" fill="url(#gho)"/><path d="M-10 9C-7 8 -4 9 -2 11" stroke="#8fe0b0" stroke-width=".8" fill="none" opacity=".7"/>'
      + '<circle cx="-2" cy="12" r="2.6" fill="url(#gbr)"/><circle cx="2.2" cy="12.6" r="2.6" fill="url(#gbr)"/><circle cx="0" cy="15" r="2.6" fill="url(#gbr)"/><circle cx="-2.6" cy="11" r=".8" fill="#fff" opacity=".7"/>'
      + '</g></g>';
  }
  function gCanne(x,y,delai){       // canne de bonbon suspendue
    var d = 'M0 0L0 20C0 29 11 29 11 20';
    return '<g transform="translate('+f1(x)+' '+f1(y)+')"><g class="pend" style="--d:'+delai+'s"><path d="'+d+'" stroke="#fff" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="'+d+'" stroke="#d4202f" stroke-width="5.4" fill="none" stroke-dasharray="3.4 3.6" stroke-linecap="butt"/><path d="M-1.6 2L-1.6 18" stroke="#fff" stroke-width="1" opacity=".55" stroke-linecap="round"/></g></g>';
  }
  var BONHOMME = '<svg viewBox="-4 -8 48 74"><defs><radialGradient id="ssn" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#e6ebf7"/><stop offset="1" stop-color="#b4bfd8"/></radialGradient></defs><ellipse cx="20" cy="62.5" rx="18" ry="2.6" fill="#000" opacity=".18"/><circle cx="20" cy="46" r="15.5" fill="url(#ssn)"/><circle cx="20" cy="26" r="11.5" fill="url(#ssn)"/><circle cx="20" cy="10" r="8.6" fill="url(#ssn)"/><path d="M6 36L-3 29M6 35L-2 38M34 36L43 29M34 35L42 38" stroke="#6b4423" stroke-width="1.7" stroke-linecap="round"/><rect x="11.5" y="1.4" width="17" height="3" rx="1.3" fill="#1b1b24"/><rect x="14.5" y="-6" width="11" height="8" rx="1.6" fill="#262633"/><rect x="14.5" y="-1.2" width="11" height="2.2" fill="#d4202f"/><circle cx="16.8" cy="9" r="1.1" fill="#1b1b24"/><circle cx="23.2" cy="9" r="1.1" fill="#1b1b24"/><path d="M20 10.8L27.5 12.4L20 13.4Z" fill="#f08a24"/><path d="M12.4 17.6Q20 22.5 27.6 17.6L28.2 21.2Q20 26 11.8 21.2Z" fill="#d4202f"/><path d="M24.2 21.4L27.4 32L23.2 32L21.2 23.4Z" fill="#b01a28"/><circle cx="20" cy="31" r="1.3" fill="#1b1b24"/><circle cx="20" cy="38" r="1.3" fill="#1b1b24"/><circle cx="20" cy="45" r="1.3" fill="#1b1b24"/></svg>';
  function placer(svgIcone, x, y, larg, haut){
    return svgIcone.replace(/^<svg /, '<svg x="'+f1(x)+'" y="'+f1(y)+'" width="'+f1(larg)+'" height="'+f1(haut)+'" ');
  }
  function construireDecorSol(w){   // petits sapins, cadeaux et bonhomme de neige posés sur la neige
    var mob = w < 700, H = mob ? 118 : 168, k = mob ? .82 : 1.38, svg = '';
    var tw = 62*k, th = 84*k, gw = 58*k, gh = 50*k, bw = 40*k, bh = 66*k, t2w = 46*k, t2h = 62*k;
    var marge = mob ? 8 : 26, margeD = mob ? 66 : 120;
    function monticule(cx, rx){ return '<ellipse cx="'+f1(cx)+'" cy="'+(H-3)+'" rx="'+f1(rx)+'" ry="5" fill="#fff" opacity=".92"/><ellipse cx="'+f1(cx)+'" cy="'+(H-5)+'" rx="'+f1(rx*.8)+'" ry="3.2" fill="#fff"/>'; }
    svg += monticule(marge + tw*.5, tw*.55) + placer(ICONES.sapin, marge, H-th-3, tw, th);
    svg += monticule(marge + tw + gw*.4, gw*.5) + placer(ICONES.cadeau, marge + tw - 6*k, H-gh-3, gw, gh);
    var xr = w - margeD;
    svg += monticule(xr - bw*.5, bw*.65) + placer(BONHOMME, xr - bw - 2, H-bh-3, bw, bh);
    svg += monticule(xr - bw - t2w*.55 - 4, t2w*.55) + placer(ICONES.sapin, xr - bw - t2w - 6, H-t2h-3, t2w, t2h);
    return '<svg width="'+Math.round(w)+'" height="'+H+'" viewBox="0 0 '+Math.round(w)+' '+H+'" aria-hidden="true">'+svg+'</svg>';
  }
  function construireNeigeSol(w){
    var h = 50, R = prng(77), d = 'M0 '+h, x;
    for(x=0;x<=w+12;x+=Math.max(8, w/140)){ var y = 22 + Math.sin(x/95)*7 + Math.sin(x/34+1.3)*2 + R()*.5; d += ' L'+f1(x)+' '+f1(y); }
    d += ' L'+f1(w+12)+' '+h+' Z';
    return '<svg width="'+Math.round(w)+'" height="'+h+'" viewBox="0 0 '+Math.round(w)+' '+h+'" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gns" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f6f2ee"/></linearGradient><linearGradient id="gno" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d3f2" stop-opacity=".3"/><stop offset="1" stop-color="#b9c7ee" stop-opacity="0"/></linearGradient></defs><path d="'+d+'" fill="url(#gno)" transform="translate(0 -3)"/><path d="'+d+'" fill="url(#gns)"/></svg>';
  }

  function plusJours(d, n){ return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function paques(an){            // calcul de la date de Pâques (méthode de Meeus/Jones/Butcher)
    var a=an%19,b=Math.floor(an/100),c=an%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
    var mois=Math.floor((h+l-7*m+114)/31), jour=((h+l-7*m+114)%31)+1;
    return new Date(an, mois-1, jour);
  }
  function dernierDimancheMai(an){ var d = new Date(an, 4, 31); return plusJours(d, -d.getDay()); }   // Haïti : fête des mères le dernier dimanche de mai
  function fenetres(an){
    var p = paques(an), dm = dernierDimancheMai(an);
    var fenetresBase = [
      { id:"noel",     debut:new Date(an,11,1),  fin:new Date(an,11,26) },
      { id:"nouvelan", debut:new Date(an,11,27), fin:new Date(an+1,0,7) },
      { id:"valentin", debut:new Date(an,1,1),   fin:new Date(an,1,14) },
      { id:"femmes",   debut:new Date(an,2,1),   fin:new Date(an,2,8) },
      { id:"carnaval", debut:plusJours(p,-56),   fin:plusJours(p,-47) },   // dimanche au mardi gras, avec une semaine d'avance
      { id:"paques",   debut:plusJours(p,-7),    fin:plusJours(p,1) },
      { id:"meres",    debut:plusJours(dm,-14),  fin:dm },
      { id:"drapeau",  debut:new Date(an,4,10),  fin:new Date(an,4,18) }
    ];
    if(window.JO_SEASONAL_EXTRA && typeof window.JO_SEASONAL_EXTRA.fenetres === "function"){
      fenetresBase = fenetresBase.concat(window.JO_SEASONAL_EXTRA.fenetres(an, p, dm, plusJours));
    }
    return fenetresBase;
  }
  function dateDuJour(){
    var m = /[?&]date=(\d{4})-(\d{2})-(\d{2})/.exec(location.search);
    if(m){ return new Date(+m[1], +m[2]-1, +m[3]); }
    var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function saisonActive(auj){
    var forcee = /[?&]saison=([a-z]+)/.exec(location.search);
    if(forcee){ return SAISONS[forcee[1]] ? forcee[1] : null; }
    var meilleur = null, delai = Infinity;
    [auj.getFullYear()-1, auj.getFullYear()].forEach(function(an){
      fenetres(an).forEach(function(w){
        if(auj >= w.debut && auj <= w.fin && (w.fin - auj) < delai){ delai = w.fin - auj; meilleur = w.id; }   // la fête la plus proche gagne
      });
    });
    return meilleur;
  }
  function normaliser(x){ return String(x||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim(); }
  function ouvrirSaison(nomOccasion){
    var cible = normaliser(nomOccasion), trouve = null;
    PRODUITS.forEach(function(p){ (p.occasions||[]).forEach(function(o){ if(normaliser(o) === cible){ trouve = o; } }); });
    volet = "tous"; categorie = "all"; occasion = trouve || "all";
    dessinerVolets(); dessinerFiltres(); dessinerGrille();
    $("produits").scrollIntoView({behavior:"smooth"});
  }
  function creerParticules(type, couleurs){
    var hero = document.querySelector(".hero"); if(!hero){ return; }
    var ancien = hero.querySelector(".particules"); if(ancien){ hero.removeChild(ancien); }
    var conteneur = document.createElement("div"); conteneur.className = "particules"; conteneur.setAttribute("aria-hidden","true");
    var h = hero.offsetHeight + 40, n = window.innerWidth < 700 ? (type === "neige" ? 11 : 8) : (type === "neige" ? 22 : 15);
    var alea = prng((new Date().getFullYear()*1000) + (type.length*97) + hero.clientWidth);
    var classe = { neige:"p-neige", confettis:"p-confetti", petales:"p-petale", coeurs:"p-coeur" }[type];
    for(var i=0;i<n;i++){
      var p = document.createElement("span"); p.className = "particule " + classe;
      var taille = type === "coeurs" ? 12 + alea()*14 : (type === "neige" ? 3 + Math.pow(alea(),2)*9 : 6 + alea()*6);
      var col = couleurs ? couleurs[Math.floor(alea()*couleurs.length)] : "#ffffff";
      var vitesse = type === "neige" ? (14 - taille*.7 + alea()*5) : (10 + alea()*9);     // les gros flocons tombent plus vite
      p.style.cssText = "--x:" + (alea()*100).toFixed(1) + "%;--s:" + taille.toFixed(1) + "px;--d:" + vitesse.toFixed(1) + "s;--w:-" + (alea()*14).toFixed(1) + "s;--dx:" + ((alea()*80)-40).toFixed(0) + "px;--bal:" + ((alea()*30)-15).toFixed(0) + "px;--r:" + ((alea()*540)-270).toFixed(0) + "deg;--h:" + h + "px;--o:" + (0.38 + alea()*0.48).toFixed(2) + ";--c:" + col;
      if(type === "coeurs"){ p.textContent = "♥"; p.style.fontSize = taille + "px"; p.style.color = col; }
      conteneur.appendChild(p);
    }
    hero.insertBefore(conteneur, hero.firstChild);
  }
  function appliquerSaison(){
    if(CONFIG.saisons === false){ return; }
    var auj = dateDuJour(), id = saisonActive(auj); if(!id){ return; }
    var S = SAISONS[id], root = document.documentElement;
    root.setAttribute("data-saison", id); root.style.setProperty("--etoile", S.etoile);
    var reduit = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var cle = "jo_saison_ferme_v2_" + id + "_" + auj.getFullYear(), ferme = false;     // le bandeau fermé revient à la prochaine visite ; le décor, lui, reste toujours
    try{ ferme = sessionStorage.getItem(cle) === "1"; }catch(e){}
    var b = $("saison"), hero = document.querySelector(".hero");

    function dessinerDecor(){
      var frise = $("saisonFrise"); frise.textContent = "";
      if(S.guirlande){ frise.insertAdjacentHTML("beforeend", construireGuirlande(S.guirlande, frise.clientWidth || window.innerWidth, S)); }
      if(hero){
        var sol = hero.querySelector(".neige-sol"); if(sol){ hero.removeChild(sol); }
        var ds = hero.querySelector(".decor-sol"); if(ds){ hero.removeChild(ds); }
        if(S.sol === "neige"){
          var d = document.createElement("div"); d.className = "neige-sol"; d.innerHTML = construireNeigeSol(hero.clientWidth || window.innerWidth); hero.appendChild(d);
          var e2 = document.createElement("div"); e2.className = "decor-sol"; e2.innerHTML = construireDecorSol(hero.clientWidth || window.innerWidth); hero.appendChild(e2);
        }
      }
    }
    if(!ferme){
      b.style.setProperty("--s-fond", S.fond); b.style.setProperty("--s-fg", S.fg);
      if(S.trait){ b.style.setProperty("--s-trait", S.trait); }
      b.style.setProperty("--s-btn", S.btn); b.style.setProperty("--s-btn-fg", S.btnfg);
      if(S.rayure){ b.classList.add("a-rayure"); }
      b.textContent = "";
      var icone = function(nom){ var w = el("span","s-icone"); w.setAttribute("aria-hidden","true"); w.innerHTML = ICONES[nom]; return w; };
      b.appendChild(icone(S.icones[0]));
      b.appendChild(el("span","s-texte",S.msg));
      var cta = el("button","s-cta",S.cta); cta.type = "button"; cta.addEventListener("click", function(){ ouvrirSaison(S.occasion); });
      b.appendChild(cta);
      if(S.icones[1]){ b.appendChild(icone(S.icones[1])); }
      var x = el("button","s-fermer","×"); x.type = "button"; x.setAttribute("aria-label","Fermer le bandeau");
      x.addEventListener("click", function(){ b.hidden = true; try{ sessionStorage.setItem(cle,"1"); }catch(e){} window.dispatchEvent(new Event("resize")); });
      b.appendChild(x);
      b.hidden = false;
    }
    if(S.guirlande){ root.classList.add("garnie"); }
    dessinerDecor();
    if(!reduit && S.particules){ creerParticules(S.particules, S.couleurs); }
    var largeur = window.innerWidth, minuterie = null;
    if(window.__joSaisonResize){ window.removeEventListener("resize", window.__joSaisonResize); }
    window.__joSaisonResize = function(){          // on redessine si la largeur change vraiment (rotation du téléphone…)
      clearTimeout(minuterie);
      minuterie = setTimeout(function(){ if(Math.abs(window.innerWidth - largeur) > 30){ largeur = window.innerWidth; dessinerDecor(); if(!reduit && S.particules){ creerParticules(S.particules, S.couleurs); } } }, 220);
    };
    window.addEventListener("resize", window.__joSaisonResize, {passive:true});
  }
  appliquerSaison();

  /* Logo : le grand logo du hero se réduit et glisse jusqu'à l'en-tête quand on fait défiler */
  (function(){
    var hero = document.querySelector(".hero-logo img"), cible = $("logoEntete"), vol = $("logoVol");
    var ico = document.querySelector('link[rel="icon"]');
    if(ico) cible.src = ico.href;
    var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduit || !hero){ return; }                    // sans animation : logo du hero + petit logo fixe dans l'en-tête
    var g = {};
    function lerp(a,b,p){ return a+(b-a)*p; }
    function mesurer(){
      var r = hero.getBoundingClientRect(), c = cible.getBoundingClientRect();
      g.x0 = r.left; g.y0 = r.top + window.pageYOffset; g.w0 = r.width;
      g.xt = c.left; g.yt = c.top; g.wt = c.width;
      g.D = Math.max(260, g.y0 - g.yt + 100);        // distance de défilement de l'animation
    }
    function facilite(p){ return p < .5 ? 2*p*p : 1 - Math.pow(-2*p + 2, 2) / 2; }
    function dessiner(){
      var y = window.pageYOffset, p = Math.min(1, Math.max(0, y / g.D));
      /* Garder le logo animé visible après son arrivée dans l'en-tête.
         Il reste posé exactement sur l'emplacement du petit logo, sans disparition brusque.
         En remontant, la même animation repart naturellement vers le hero. */
      document.documentElement.classList.add("vol");
      var e = facilite(p);                              // progression verticale
      var ex = facilite(Math.min(1, p * 1.8));          // la taille et la position horizontale arrivent plus vite
      var w = lerp(g.w0, g.wt, ex);
      var x = lerp(g.x0, g.xt, ex);
      var top = lerp(g.y0 - y, g.yt, e);
      /* ne jamais passer sur le menu (liens + bouton « Mon panier ») : on réduit le logo en entrant dans la zone de l'en-tête */
      var mt = $("menuToggle"), occupe = (mt && mt.offsetParent !== null) ? mt : document.querySelector("header.top nav");
      var nav = occupe.getBoundingClientRect();
      var zone = nav.bottom + 6;
      var f = Math.min(1, Math.max(0, (zone + 70 - top) / 70));
      var maxW = Math.max(g.wt, nav.left - 12 - x);
      if(w > maxW){ w = w - f * (w - maxW); }
      vol.style.width = w + "px"; vol.style.height = w + "px";
      vol.style.left = x + "px"; vol.style.top = top + "px";
      var pt = lerp(10, 8, ex), pb = Math.min(w / 2, lerp(g.w0 * 0.2727, 8, ex));
      vol.style.borderRadius = pt + "px " + pt + "px " + pb + "px " + pt + "px";
      vol.style.boxShadow = "0 0 0 1px #3a2c45, 0 " + (30*(1-e)) + "px " + (60*(1-e)) + "px rgba(0,0,0," + (.45*(1-e)) + ")";
    }
    var attente = false;
    function auDefilement(){ if(!attente){ attente = true; requestAnimationFrame(function(){ attente = false; dessiner(); }); } }
    vol.src = hero.src;
    mesurer(); dessiner();
    document.documentElement.classList.add("vol");
    window.addEventListener("scroll", auDefilement, {passive:true});
    window.addEventListener("resize", function(){ mesurer(); dessiner(); });
    window.addEventListener("load", function(){ mesurer(); dessiner(); });
  })();
  $("annee").textContent = String(new Date().getFullYear());
  initDialogues();
  if(supabaseActif()){
    PRODUITS = []; etatProduits = "chargement";      // on n'affiche jamais de faux produits d'exemple
    appliquerLangue("fr");
    chargerProduitsDistants().then(function(liste){
      PRODUITS = liste; etatProduits = "ok"; panier = chargerPanier(); panierPret = true;
      dessinerVolets(); dessinerFiltres(); dessinerGrille(); majPanier(); majCompteurFavoris(); dessinerGalerieInstagram();
    }, function(){ etatProduits = "erreur"; dessinerGrille(); });
  } else {
    panier = chargerPanier(); panierPret = true;
    appliquerLangue("fr");
  }
  /* le bouton Panier flottant s'efface pendant le défilement pour ne pas cacher les produits */
  (function(){
    var btn = $("ouvrirPanier"), minuterie = null;
    window.addEventListener("scroll", function(){
      btn.classList.add("defile"); clearTimeout(minuterie);
      minuterie = setTimeout(function(){ btn.classList.remove("defile"); }, 450);
    }, {passive:true});
  })();
})();
