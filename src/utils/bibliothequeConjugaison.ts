// ============================================
// BIBLIOTHEQUE CONJUGAISON - AFRI GENIE
// MATIERE ECRITE EN DUR. PAS DE FETCH. PAS DE GENERATION.
// Les 3 groupes du francais : 1er Groupe (-ER), 2eme Groupe (-IR), 3eme Groupe (Irreguliers)
// ============================================

export const BIBLIOTHEQUE_CONJUGAISON: Record<string, any> = {
  "groupe 1": {
    matiere: "Français - Conjugaison",
    cat: "Conjugaison",
    titre: "Verbes du 1er Groupe - Verbes en -ER",
    definition: "Les verbes du 1er groupe se terminent par -ER. Ex : Parler, Manger, Chanter, Jouer. C'est le plus grand groupe, il y a plus de 6000 verbes. Ils sont faciles.",
    strategie: "STRATEGIE POUR MEMORISER : Chante comme une chanson. 'Je -e, Tu -es, Il -e, Nous -ons, Vous -ez, Ils -ent'. Repete 3 fois en tapant des mains. Ex : Je parle, Tu parles, Il parle, Nous parlons, Vous parlez, Ils parlent.",
    verbeExemple: "PARLER",
    conjugaisonComplete: {
      "Present": ["Je parle", "Tu parles", "Il parle", "Nous parlons", "Vous parlez", "Ils parlent"],
      "Futur Simple": ["Je parlerai", "Tu parleras", "Il parlera", "Nous parlerons", "Vous parlerez", "Ils parleront"],
      "Passe Compose": ["J'ai parle", "Tu as parle", "Il a parle", "Nous avons parle", "Vous avez parle", "Ils ont parle"],
      "Imparfait": ["Je parlais", "Tu parlais", "Il parlait", "Nous parlions", "Vous parliez", "Ils parlaient"],
      "Imperatif": ["Parle !", "Parlons !", "Parlez !"],
      "Conditionnel": ["Je parlerais", "Tu parlerais", "Il parlerait", "Nous parlerions", "Vous parleriez", "Ils parleraient"],
      "Subjonctif": ["Que je parle", "Que tu parles", "Qu'il parle", "Que nous parlions", "Que vous parliez", "Qu'ils parlent"]
    },
    questions10: [
      { q: "Quel est le verbe exemple du 1er groupe ?", c: ["Parler", "Finir", "Aller"], b: 0, e: "Parler, en -ER." },
      { q: "Complete : 'Je ___ a Goma.' (Parler)", c: ["Parle", "Parles", "Parlons"], b: 0, e: "Je parle." },
      { q: "Complete : 'Tu ___ avec Tonton.' (Parler)", c: ["Parles", "Parle", "Parlent"], b: 0, e: "Tu parles, avec -s." },
      { q: "Complete : 'Nous ___ le lingala.' (Parler)", c: ["Parlons", "Parle", "Parlez"], b: 0, e: "Nous parlons, avec -ons." },
      { q: "Complete : 'Vous ___ le francais.' (Parler)", c: ["Parlez", "Parles", "Parle"], b: 0, e: "Vous parlez, avec -ez." },
      { q: "Complete : 'Ils ___ a l'ecole.' (Parler)", c: ["Parlent", "Parle", "Parlons"], b: 0, e: "Ils parlent, avec -ent." },
      { q: "Au futur : 'Je ___ demain.' (Parler)", c: ["Parlerai", "Parle", "Parlais"], b: 0, e: "Je parlerai." },
      { q: "Au passe compose : 'J'ai ___ avec maman.'", c: ["Parle", "Parler", "Parlais"], b: 0, e: "J'ai parle." },
      { q: "A l'imparfait : 'Je ___ quand tu es venu.'", c: ["Parlais", "Parle", "Parlerai"], b: 0, e: "Je parlais." },
      { q: "Quelle est la terminaison de 'Nous' au present du 1er groupe ?", c: ["-ons", "-ez", "-ent"], b: 0, e: "-ons. Nous parlons." }
    ]
  },
  "groupe 2": {
    matiere: "Français - Conjugaison",
    cat: "Conjugaison",
    titre: "Verbes du 2eme Groupe - Verbes en -IR",
    definition: "Les verbes du 2eme groupe se terminent par -IR et font -ISSONS a Nous. Ex : Finir, Choisir, Grandir, Reussir. Il y a environ 300 verbes.",
    strategie: "STRATEGIE : Souviens-toi de 'ISSONS'. Si a Nous on dit 'Nous finissons', c'est le 2eme groupe. Si on dit 'Nous partons', ce n'est PAS le 2eme groupe, c'est le 3eme. Astuce : 'Je finis, Tu finis, Il finit, Nous finissons, Vous finissez, Ils finissent.'",
    verbeExemple: "FINIR",
    conjugaisonComplete: {
      "Present": ["Je finis", "Tu finis", "Il finit", "Nous finissons", "Vous finissez", "Ils finissent"],
      "Futur Simple": ["Je finirai", "Tu finiras", "Il finira", "Nous finirons", "Vous finirez", "Ils finiront"],
      "Passe Compose": ["J'ai fini", "Tu as fini", "Il a fini", "Nous avons fini", "Vous avez fini", "Ils ont fini"],
      "Imparfait": ["Je finissais", "Tu finissais", "Il finissait", "Nous finissions", "Vous finissiez", "Ils finissaient"],
      "Imperatif": ["Finis !", "Finissons !", "Finissez !"],
      "Conditionnel": ["Je finirais", "Tu finirais", "Il finirait", "Nous finirions", "Vous finiriez", "Ils finiraient"],
      "Subjonctif": ["Que je finisse", "Que tu finisses", "Qu'il finisse", "Que nous finissions", "Que vous finissiez", "Qu'ils finissent"]
    },
    questions10: [
      { q: "Verbe exemple du 2eme groupe ?", c: ["Finir", "Parler", "Aller"], b: 0, e: "Finir, en -IR." },
      { q: "Complete : 'Je ___ mes devoirs.' (Finir)", c: ["Finis", "Finissons", "Finit"], b: 0, e: "Je finis." },
      { q: "Complete : 'Nous ___ nos devoirs.' (Finir)", c: ["Finissons", "Finis", "Finissez"], b: 0, e: "Nous finissons, avec -issons." },
      { q: "Complete : 'Ils ___ leurs devoirs.'", c: ["Finissent", "Finit", "Finissons"], b: 0, e: "Ils finissent." },
      { q: "Comment reconnaitre le 2eme groupe ?", c: ["A Nous, on dit -issons", "A Nous, on dit -ons", "A Nous, on dit -ez"], b: 0, e: "Nous finissons, avec -issons." },
      { q: "Au futur : 'Je ___ demain.'", c: ["Finirai", "Finis", "Finissais"], b: 0, e: "Je finirai." },
      { q: "Au passe compose : 'J'ai ___.'", c: ["Fini", "Finir", "Finis"], b: 0, e: "J'ai fini." },
      { q: "A l'imparfait : 'Je ___ quand tu es arrive.'", c: ["Finissais", "Finis", "Finirai"], b: 0, e: "Je finissais." },
      { q: "Complete : 'Vous ___ vite.'", c: ["Finissez", "Finis", "Finit"], b: 0, e: "Vous finissez." },
      { q: "Quel verbe n'est PAS du 2eme groupe ?", c: ["Partir", "Choisir", "Grandir"], b: 0, e: "Partir, car Nous partons, pas partissons. C'est 3eme groupe." }
    ]
  },
  "groupe 3": {
    matiere: "Français - Conjugaison",
    cat: "Conjugaison",
    titre: "Verbes du 3eme Groupe - Les Irreguliers",
    definition: "Les verbes du 3eme groupe sont irreguliers. Ils se terminent par -IR, -OIR, -RE, -ER (Aller). Ex : Aller, Venir, Prendre, Dire, Faire, Pouvoir, Voir. Il faut les apprendre par coeur, mais avec une chanson.",
    strategie: "STRATEGIE : Apprends les 5 verbes les plus utilises par coeur, comme une chanson : ETRE, AVOIR, ALLER, FAIRE, DIRE. Si tu connais ces 5, tu connais 80% des phrases. Repete chaque matin : 'Je suis, Tu es, Il est, Nous sommes, Vous etes, Ils sont.'",
    verbeExemple: "ALLER - Le verbe le plus important",
    conjugaisonComplete: {
      "Present": ["Je vais", "Tu vas", "Il va", "Nous allons", "Vous allez", "Ils vont"],
      "Futur Simple": ["J'irai", "Tu iras", "Il ira", "Nous irons", "Vous irez", "Ils iront"],
      "Passe Compose": ["Je suis alle", "Tu es alle", "Il est alle", "Nous sommes alles", "Vous etes alles", "Ils sont alles"],
      "Imparfait": ["J'allais", "Tu allais", "Il allait", "Nous allions", "Vous alliez", "Ils allaient"],
      "Imperatif": ["Va !", "Allons !", "Allez !"],
      "Conditionnel": ["J'irais", "Tu irais", "Il irait", "Nous irions", "Vous iriez", "Ils iraient"],
      "Subjonctif": ["Que j'aille", "Que tu ailles", "Qu'il aille", "Que nous allions", "Que vous alliez", "Qu'ils aillent"]
    },
    questions10: [
      { q: "Conjugue : 'Je ___ a Goma.' (Aller)", c: ["Vais", "Vas", "Va"], b: 0, e: "Je vais." },
      { q: "Conjugue : 'Tu ___ au marche.'", c: ["Vas", "Vais", "Vont"], b: 0, e: "Tu vas." },
      { q: "Conjugue : 'Il ___ a l'ecole.'", c: ["Va", "Vais", "Vont"], b: 0, e: "Il va." },
      { q: "Conjugue : 'Nous ___ a Kinshasa.'", c: ["Allons", "Vais", "Va"], b: 0, e: "Nous allons." },
      { q: "Conjugue : 'Vous ___ a Bukavu.'", c: ["Allez", "Allons", "Vont"], b: 0, e: "Vous allez." },
      { q: "Conjugue : 'Ils ___ au Lac Kivu.'", c: ["Vont", "Va", "Allons"], b: 0, e: "Ils vont." },
      { q: "Au futur : 'Je ___ demain a Goma.'", c: ["Irai", "Vais", "Allais"], b: 0, e: "J'irai." },
      { q: "Au passe compose : 'Je suis ___ a Goma.'", c: ["Alle", "Aller", "Irai"], b: 0, e: "Je suis alle." },
      { q: "A l'imparfait : 'J'___ a l'ecole quand j'etais petit.'", c: ["Allais", "Vais", "Irai"], b: 0, e: "J'allais." },
      { q: "Quel groupe est le verbe Aller ?", c: ["3eme groupe, irregulier", "1er groupe", "2eme groupe"], b: 0, e: "3eme groupe, irregulier." }
    ]
  }
};

export function trouverConjugaison(sujet: string): any | null {
  const cle = sujet.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (cle.includes("groupe 1") || cle.includes("1er groupe") || cle.includes("premier groupe") || cle.includes("parler")) {
    return { cle: "groupe 1", ...BIBLIOTHEQUE_CONJUGAISON["groupe 1"] };
  }
  if (cle.includes("groupe 2") || cle.includes("2eme groupe") || cle.includes("2e groupe") || cle.includes("deuxieme groupe") || cle.includes("finir")) {
    return { cle: "groupe 2", ...BIBLIOTHEQUE_CONJUGAISON["groupe 2"] };
  }
  if (cle.includes("groupe 3") || cle.includes("3eme groupe") || cle.includes("3e groupe") || cle.includes("troisieme groupe") || cle.includes("aller")) {
    return { cle: "groupe 3", ...BIBLIOTHEQUE_CONJUGAISON["groupe 3"] };
  }
  if (cle.includes("conjugaison") || cle.includes("verbe") || cle.includes("verbes")) {
    return { cle: "groupe 1", ...BIBLIOTHEQUE_CONJUGAISON["groupe 1"] };
  }
  return null;
}
