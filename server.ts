import express from 'express';
import http from 'http';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { TONTON_SYSTEM_PROMPT } from './server/tontonPrompt.ts';

const app = express();
const port = 3000;

app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Route API officielle Tonton Génie (Guide solo, Arbitre, Juge de Légendo, Conteur, Répétiteur)
app.post('/api/tonton/ask', async (req, res) => {
  const { message, history = [], context = {}, mode = 'chat' } = req.body || {};

  if (!ai) {
    return res.status(503).json({
      error: "Service Tonton Génie non configuré (clé GEMINI_API_KEY manquante dans Settings > Secrets).",
    });
  }

  const playerName = (context.playerName || 'Petit Génie').toString().trim();
  const age = Number(context.age) || 8;
  const collection = (context.collection || 'S2 Cal Culo').toString().trim();
  const langCode = context.language === 'en' ? 'English' : 'français';
  const cardName = (context.cardName || '').toString().trim();

  let userMessageWithContext = '';
  if (mode === 'raconte') {
    userMessageWithContext = `[RACONTE] collection=${collection}; carte=${cardName || 'au choix'}; age=${age}; langue=${langCode}`;
    if (message && typeof message === 'string' && message.trim()) {
      userMessageWithContext += `\n${message.trim()}`;
    }
  } else {
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Message manquant pour Tonton Génie.' });
    }
    const cardSuffix = cardName ? `; carte=${cardName}` : '';
    userMessageWithContext = `[Contexte app: prénom=${playerName}; âge=${age}; collection=${collection}; langue de réponse=${langCode}${cardSuffix}]\n${String(message).trim()}`;
  }

  try {
    const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

    if (Array.isArray(history)) {
      for (const turn of history.slice(-12)) {
        if (turn && typeof turn.text === 'string' && turn.text.trim()) {
          contents.push({
            role: turn.role === 'model' ? 'model' : 'user',
            parts: [{ text: turn.text.trim() }],
          });
        }
      }
    }

    contents.push({
      role: 'user',
      parts: [{ text: userMessageWithContext }],
    });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction: TONTON_SYSTEM_PROMPT,
      },
    });

    const rawReply = (response.text ?? '').trim();
    if (!rawReply) {
      return res.status(502).json({ error: 'Réponse vide reçue du service IA.' });
    }

    const voixMatch = rawReply.match(/<voix>([\s\S]*?)<\/voix>/i);
    const speechText = voixMatch ? voixMatch[1].trim() : '';
    let displayReply = rawReply
      .replace(/<voix>[\s\S]*?<\/voix>/gi, '')
      .replace(/<voix>[\s\S]*$/gi, '')
      .replace(/<\/voix>/gi, '')
      .trim();

    if (!displayReply && speechText) {
      displayReply = speechText.replace(/<\/?(en|fr)>/gi, '').trim();
    }

    return res.json({
      reply: displayReply,
      speech: speechText || displayReply,
    });
  } catch (err: any) {
    console.error('Erreur /api/tonton/ask:', err);
    const status = typeof err?.status === 'number' ? err.status : 500;
    return res.status(status).json({
      error: err?.message || 'Erreur lors de la communication avec Tonton Génie.',
    });
  }
});

// Route API Répétitorat V4 : QI 180 - Programme National RDC (Questions Sans Limite par paquets de 5)
app.post('/api/repetitorat/generer-qcm', async (req, res) => {
  const { leconEnfant, sujet, langue = 'fr', regleCible, motif = 'initiale', iteration = 1 } = req.body;

  if (!leconEnfant || typeof leconEnfant !== 'string' || leconEnfant.trim().length < 8) {
    return res.status(400).json({ error: 'Leçon trop courte (minimum 8 caractères)' });
  }

  const isEn = langue === 'en';

  if (!ai) {
    return res.status(503).json({ error: 'Service IA non initialisé' });
  }

  try {
    let consigneVariation = '';
    if (motif === 'recommencer_meme_regle' && regleCible) {
      consigneVariation = isEn
        ? `The student needs more practice on this specific rule: "${regleCible}" (Attempt #${iteration}).
Generate 5 NEW, DIFFERENT questions on this SAME rule, with fresh, varied Congolese examples and new situations so the child grasps it thoroughly!`
        : `L'élève n'a pas encore validé cette règle : « ${regleCible} » (Essai n°${iteration}).
Génère 5 NOUVELLES questions DIFFÉRENTES sur cette MÊME règle, avec des exemples congolais nouveaux et variés (Kinshasa, Goma, marché, faune...) pour l'aider à bien comprendre cette fois-ci !`;
    }

    const promptQCM = isEn
      ? `You are Tonton Génie, elite tutoring master with IQ 180 following the DR Congo National Curriculum (Programme National RDC : Goma, Kinshasa, Okapi, Fleuve Congo, Nyiragongo, Lumumba).
Tonton teaches with excellence and kindness. The child never teaches Tonton.
Here is the lesson from the student's notebook:
---
"${leconEnfant}"
---
Subject / Topic: ${sujet || 'DR Congo National Curriculum Lesson'}
${consigneVariation}

Pedagogical Goal: Questions SANS LIMITE (Unlimited Questions in small batches of 5).
Provide 5 multiple-choice questions (A, B, C with 1 correct answer 0-2) for this batch.
Each question must:
- Anchor directly in the child's lesson words and context.
- Include the exact proof sentence ("phrasePreuve") from the student's notebook.
- Provide a clear teacher explanation ("explicationProf").
- Enrich with DR Congo references when relevant (Goma, Kinshasa, Okapi, Fleuve Congo, Nyiragongo, Lumumba).`
      : `Tu es Tonton Génie, grand maître répétiteur QI 180 d'Afri Génie selon le Programme National de la RDC (Goma, Kinshasa, Okapi, Fleuve Congo, Nyiragongo, Lumumba).
Tonton enseigne avec autorité bienveillante et savoir absolu. L'enfant n'enseigne jamais Tonton.
Voici la leçon issue du cahier de classe de l'élève :
---
"${leconEnfant}"
---
Sujet / Matière : ${sujet || 'Programme National RDC'}
${consigneVariation}

Objectif pédagogique : QUESTIONS SANS LIMITE par paquets de 5.
Génère pour ce paquet 5 questions à choix multiples (3 choix A, B, C, et 1 seule bonne réponse 0, 1 ou 2).
Règles impératives :
- Chaque question doit provenir de la leçon de l'élève.
- Pour chaque question, cite la phrase exacte de sa leçon qui prouve la réponse ("phrasePreuve").
- Donne une explication bienveillante de professeur d'élite ("explicationProf").
- Illustre avec les repères phares de la RDC (Goma, Kinshasa, Okapi, Fleuve Congo, Nyiragongo, Lumumba).`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: promptQCM,
      config: {
        systemInstruction: isEn
          ? "You are Tonton Génie, bilingual elite tutor for children based on DR Congo national educational standards. There is NO 5-question limit: learning continues rule by rule until the child understands."
          : "Tu es Tonton Génie, répétiteur d'élite QI 180 d'Afri Génie selon le Programme National de la RDC. Il n'y a JAMAIS de limite de 5 questions : on continue sans limite règle par règle jusqu'à compréhension totale.",
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            blocs: {
              type: Type.OBJECT,
              properties: {
                definition: { type: Type.STRING },
                regles: { type: Type.STRING },
                exemplesCongo: { type: Type.STRING },
                situationsReelles: { type: Type.STRING },
                pieges: { type: Type.STRING },
                resumeExamen: { type: Type.STRING },
              },
              required: ['definition', 'regles', 'exemplesCongo', 'situationsReelles', 'pieges'],
            },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  bloc: { type: Type.INTEGER },
                  blocNom: { type: Type.STRING },
                  question: { type: Type.STRING },
                  choix: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  bonne: { type: Type.INTEGER },
                  explicationProf: { type: Type.STRING },
                  phrasePreuve: { type: Type.STRING },
                },
                required: ['question', 'choix', 'bonne', 'phrasePreuve', 'explicationProf'],
              },
            },
          },
          required: ['blocs', 'questions'],
        },
      },
    });

    const parsed = JSON.parse(response.text ?? '{}');
    return res.json({
      blocs: parsed.blocs || null,
      questions: parsed.questions || [],
    });
  } catch (err) {
    console.warn('Erreur génération QCM Gemini server:', err);
    return res.status(500).json({ error: 'Erreur lors de la génération des QCM' });
  }
});

// ============================================
// ROUTE API HISTOIRE VRAIE PAR GEMINI (QI 180)
// Histoires VRAIES : Héros, Animaux, Objets de la RDC
// ============================================
function genererHistoireVraieSecours(sujet: string, categorie: string, isEn: boolean) {
  const s = sujet.toLowerCase();
  
  if (s.includes('lumumba')) {
    return {
      titre: isEn ? "Patrice Lumumba, Hero of Independence" : "Patrice Lumumba, Héros de l'Indépendance",
      estVraie: true,
      sujet,
      categorie: 'heros',
      histoire: isEn
        ? "Patrice Emery Lumumba was born on July 2, 1925 at Onalua in Congo. He fought with immense courage for the freedom and dignity of the Congolese people. On June 30, 1960, he became the very first Prime Minister of independent DR Congo. He delivered a historic speech in Kinshasa demanding total justice for all Africans. His courage continues to inspire champions all around the world today."
        : "Patrice Emery Lumumba est né le 2 juillet 1925 à Onalua au Congo. Il a lutté avec un courage immense pour la liberté et la dignité du peuple congolais. Le 30 juin 1960, il est devenu le tout premier Premier ministre de la RDC indépendante. Il a prononcé à Kinshasa un discours historique pour réclamer la justice pour tous les Africains. Son courage inspire encore aujourd'hui tous les petits génies du monde entier.",
      fait1: isEn ? "Born on July 2, 1925 in Onalua (Sankuru)." : "Né le 2 juillet 1925 à Onalua dans le Sankuru.",
      fait2: isEn ? "First Prime Minister of DR Congo on June 30, 1960." : "Premier ministre de la RDC le 30 juin 1960.",
      fait3: isEn ? "National Hero recognized for his defense of dignity and freedom." : "Héros national célébré pour sa défense de la dignité et de la paix.",
      moral: isEn ? "Truth and freedom are worth standing up for with love and courage." : "Le courage et la dignité permettent de construire un pays libre et fort.",
      questions: [
        {
          q: isEn ? "When was DR Congo's independence proclaimed?" : "À quelle date historique l'indépendance de la RDC a-t-elle été proclamée ?",
          choix: [
            isEn ? "June 30, 1960" : "Le 30 juin 1960",
            isEn ? "January 1, 1980" : "Le 1er janvier 1980",
            isEn ? "December 25, 1955" : "Le 25 décembre 1955",
          ],
          bonne: 0,
          explication: isEn ? "DR Congo independence was officially proclaimed on June 30, 1960." : "L'indépendance de la RDC a été proclamée le 30 juin 1960 avec Patrice Lumumba comme Premier ministre.",
        },
        {
          q: isEn ? "What role did Patrice Lumumba hold on June 30, 1960?" : "Quel poste Patrice Lumumba occupait-il lors de l'indépendance du 30 juin 1960 ?",
          choix: [
            isEn ? "Prime Minister" : "Premier ministre",
            isEn ? "Ambassador in Paris" : "Ambassadeur à Paris",
            isEn ? "School Director" : "Directeur d'école",
          ],
          bonne: 0,
          explication: isEn ? "Patrice Lumumba was the first Prime Minister of the young Republic." : "Patrice Lumumba a été le premier Premier ministre du gouvernement congolais.",
        },
      ],
    };
  }

  if (s.includes('okapi')) {
    return {
      titre: isEn ? "The Okapi, Mysterious Sovereign of the Ituri Forest" : "L'Okapi, Majestueux Animal de la Forêt de l'Ituri",
      estVraie: true,
      sujet,
      categorie: 'animal',
      histoire: isEn
        ? "The Okapi is a unique animal that lives only in the rainforests of DR Congo, especially in the Ituri reserve. Even though its legs bear zebra-like stripes, it actually belongs to the giraffe family! It is a gentle, quiet herbivore that eats leaves and shoots from over 100 forest plant species. It has a long dark blue tongue of over 30 cm that it even uses to clean its eyelids. Because it only lives in the wild in DR Congo, our country protects it like a precious national treasure."
        : "L'Okapi est un animal extraordinaire qui ne vit que dans les forêts de la RDC, principalement dans la réserve de l'Ituri. Même si ses pattes portent de superbes rayures de zèbre, il fait partie de la famille de la girafe ! C'est un herbivore très timide et calme qui mange les feuilles de plus de 100 espèces de plantes. Sa longue langue bleu-noir mesure plus de 30 cm et lui permet de nettoyer ses yeux et ses oreilles. Comme il ne vit nulle part ailleurs dans le monde à l'état sauvage, le Congo le protège comme un trésor national.",
      fait1: isEn ? "Endemic exclusively to DR Congo (Ituri rainforest)." : "Ne vit à l'état sauvage que dans la forêt de l'Ituri en RDC.",
      fait2: isEn ? "Cousin of the giraffe with a 30 cm long grooming tongue." : "Cousin de la girafe avec une langue préhensile de plus de 30 cm.",
      fait3: isEn ? "Eats leaves, fruits and fungi in dense tropical canopy." : "Mange des feuilles, fruits et plantes de la grande forêt équatoriale.",
      moral: isEn ? "Protecting nature and our unique wildlife preserves our national heritage." : "Protéger la forêt et les animaux rares fait la richesse de notre pays.",
      questions: [
        {
          q: isEn ? "In which Congolese forest does the Okapi live naturally?" : "Dans quelle forêt de la RDC l'Okapi vit-il à l'état sauvage ?",
          choix: [
            isEn ? "In the Ituri forest reserve" : "Dans la réserve de la forêt d'Ituri",
            isEn ? "In the Sahara desert" : "Dans le désert du Sahara",
            isEn ? "In European snow mountains" : "Sur les montagnes d'Europe",
          ],
          bonne: 0,
          explication: isEn ? "The Okapi lives exclusively in the dense rainforest of Ituri in northeastern DR Congo." : "L'Okapi est un trésor endémique qui vit dans la forêt tropicale de l'Ituri.",
        },
        {
          q: isEn ? "To which animal family does the Okapi truly belong?" : "À quelle famille d'animaux l'Okapi appartient-il biologiquement ?",
          choix: [
            isEn ? "Giraffe family (Giraffidae)" : "Famille de la girafe",
            isEn ? "Tiger family" : "Famille du tigre",
            isEn ? "Dolphin family" : "Famille du dauphin",
          ],
          bonne: 0,
          explication: isEn ? "Despite zebra stripes on legs, the Okapi is the only living cousin of the giraffe." : "Malgré ses rayures aux pattes, l'Okapi est le cousin direct de la girafe.",
        },
      ],
    };
  }

  if (s.includes('nyiragongo') || s.includes('goma') || s.includes('volcan')) {
    return {
      titre: isEn ? "Mount Nyiragongo, the Fiery Giant of Goma" : "Le Volcan Nyiragongo, le Géant de Lave de Goma",
      estVraie: true,
      sujet,
      categorie: 'objet',
      histoire: isEn
        ? "Mount Nyiragongo is a huge active stratovolcano rising to 3,470 meters near Goma, beside Lake Kivu in North Kivu. At its summit crater, it houses one of the most famous and active molten lava lakes on Earth. Its lava is exceptionally fluid, which makes it flow very fast during volcanic events. Major historical eruptions occurred in 2002 and in May 2021, showing the power of Earth. The Goma Volcanological Observatory watches over the volcano day and night to protect the population."
        : "Le mont Nyiragongo est un grand volcan actif qui culmine à 3 470 mètres près de la ville de Goma, au bord du lac Kivu. Dans son immense cratère, il abrite le plus célèbre lac de lave en fusion du monde entier ! Sa lave est particulièrement fluide et coule très vite lorsqu'il entre en éruption. Le Nyiragongo est entré en éruption majeure en 2002 et en mai 2021. Les scientifiques de l'Observatoire Volcanologique de Goma surveillent la montagne nuit et jour pour protéger la population.",
      fait1: isEn ? "Rises to 3,470 meters near Goma in North Kivu." : "Culmine à 3 470 mètres au Nord-Kivu tout près de Goma.",
      fait2: isEn ? "Possesses a permanent molten lava lake in its summit crater." : "Possède un lac de lave en fusion au fond de son cratère sommital.",
      fait3: isEn ? "Monitored 24/7 by the Goma Volcanological Observatory (OVG)." : "Surveillé en permanence par l'Observatoire Volcanologique de Goma.",
      moral: isEn ? "Science, solidarity and preparation help communities live safely with nature." : "La science, la vigilance et la solidarité protègent nos familles.",
      questions: [
        {
          q: isEn ? "Near which city is Mount Nyiragongo located?" : "Près de quelle grande ville congolaise se trouve le volcan Nyiragongo ?",
          choix: [
            isEn ? "Goma (North Kivu)" : "Goma au Nord-Kivu",
            isEn ? "Matadi" : "Matadi",
            isEn ? "Boma" : "Boma",
          ],
          bonne: 0,
          explication: isEn ? "Mount Nyiragongo towers right above the city of Goma on Lake Kivu." : "Le mont Nyiragongo se dresse juste au nord de la ville de Goma près du lac Kivu.",
        },
      ],
    };
  }

  if (s.includes('fleuve') || s.includes('congo') || s.includes('inga')) {
    return {
      titre: isEn ? "The Mighty Congo River, Heart of Africa" : "Le Fleuve Congo, Poumon Aquatique de l'Afrique",
      estVraie: true,
      sujet,
      categorie: 'objet',
      histoire: isEn
        ? "The Congo River is 4,700 kilometers long, making it the second longest river in Africa and the second most powerful river on Earth after the Amazon. It is also the deepest river in the world, with depths exceeding 220 meters! It forms a gigantic crescent flowing through Kisangani, Mbandaka, Kinshasa and Brazzaville. It powers the colossal Inga dams in Kongo Central, providing clean electricity. For centuries, boats and pirogues have transported people and fresh food on its mighty waters."
        : "Le fleuve Congo s'étend sur 4 700 kilomètres de longueur, ce qui en fait le deuxième fleuve le plus long d'Afrique après le Nil. C'est aussi le fleuve le plus profond du monde entier, avec des fosses de plus de 220 mètres de profondeur ! Il forme un grand arc majestueux en traversant Kisangani, Mbandaka, Kinshasa et Brazzaville. Ses eaux puissantes alimentent le barrage d'Inga dans le Kongo Central pour produire de l'électricité. Les bateaux et pirogues y transportent chaque jour des passagers et les récoltes des pêcheurs.",
      fait1: isEn ? "Measures 4,700 km and is the deepest river on Earth (> 220 m)." : "Mesure 4 700 km et est le fleuve le plus profond du monde (> 220 m).",
      fait2: isEn ? "Waters Kinshasa, Kisangani and feeds the Inga hydro dam." : "Baigne Kinshasa et Kisangani, et alimente les barrages d'Inga.",
      fait3: isEn ? "Crucial economic trade route for millions of Congolese." : "Voie de transport fluviale vitale pour le commerce et l'agriculture.",
      moral: isEn ? "Water is life and unity: the river brings communities together across the continent." : "L'eau du fleuve unit toutes les provinces du Congo dans la paix.",
      questions: [
        {
          q: isEn ? "What world record does the Congo River hold regarding its waters?" : "Quel record mondial le fleuve Congo détient-il pour ses eaux ?",
          choix: [
            isEn ? "Deepest river in the world (over 220 meters deep)" : "Le fleuve le plus profond du monde (plus de 220 mètres)",
            isEn ? "The saltiest water in the world" : "L'eau la plus salée du monde",
            isEn ? "The frozen river of the poles" : "Le fleuve gelé des pôles",
          ],
          bonne: 0,
          explication: isEn ? "The Congo River has underwater gorges descending over 220 meters deep." : "Avec ses gouffres de plus de 220 mètres, le fleuve Congo est le plus profond du globe.",
        },
      ],
    };
  }

  // Generic true Congolese educational story
  return {
    titre: isEn ? `True Story of ${sujet}` : `Histoire Vraie : ${sujet}`,
    estVraie: true,
    sujet,
    categorie: categorie || 'decouverte',
    histoire: isEn
      ? `${sujet} is part of the authentic natural and cultural heritage of DR Congo. Observed by students and teachers throughout our provinces from Kinshasa to Goma, it holds a real place in our daily lives. Scientists and historians have carefully studied its properties and significance. It teaches children to appreciate real knowledge rooted in the soil of Africa. Learning its true facts helps our champions excel at school.`
      : `${sujet} fait partie du patrimoine authentique de la République Démocratique du Congo. Étudié par les élèves et les maîtres dans nos écoles de Kinshasa à Goma, il occupe une vraie place dans notre culture. Les scientifiques et les historiens ont documenté ses caractéristiques véritables. Il apprend à chaque enfant à observer la réalité sans rien inventer. Connaître cette vérité aide nos champions à briller en classe.`,
    fait1: isEn ? `Studied in DR Congo schools with real facts.` : `Enseigné dans le Programme National de la RDC avec des faits prouvés.`,
    fait2: isEn ? `Witness of Congolese biodiversity and heritage.` : `Témoin de la richesse culturelle et naturelle du Congo.`,
    fait3: isEn ? `Observed from Kinshasa, Goma to Lubumbashi.` : `Observé et transmis à travers toutes nos provinces.`,
    moral: isEn ? "Knowledge of true facts builds strong minds and honest citizens." : "La connaissance des faits réels bâtit l'intelligence et la vérité.",
    questions: [
      {
        q: isEn ? `Why is ${sujet} important in DR Congo?` : `Pourquoi ${sujet} est-il important dans le programme du Congo ?`,
        choix: [
          isEn ? "Because it represents real facts of Congolese heritage" : "Parce qu'il repose sur des faits réels de notre patrimoine",
          isEn ? "Because it is an imaginary cartoon" : "Parce que c'est un dessin animé imaginaire",
          isEn ? "Because it comes from the moon" : "Parce qu'il vient de la lune",
        ],
        bonne: 0,
        explication: isEn ? "True education is based on real proven facts of our country." : "L'éducation d'excellence repose sur des faits vrais et vérifiables de notre pays.",
      },
    ],
  };
}

app.post('/api/histoire-vraie', async (req, res) => {
  const { sujet, categorie = 'heros', langue = 'fr' } = req.body;
  if (!sujet || typeof sujet !== 'string' || sujet.trim().length === 0) {
    return res.status(400).json({ error: 'Sujet manquant' });
  }

  const cleanSujet = sujet.trim();
  const isEn = langue === 'en';

  if (ai) {
    try {
      const prompt = isEn
        ? `You are Tonton Génie, storytelling master with IQ 180 for a child aged 6-12 in DR Congo.
The player requests a TRUE STORY about: "${cleanSujet}"
Category: ${categorie}

Tell a TRUE STORY, absolutely not invented.
Return ONLY in JSON:
{
  "titre": "The title of the true story",
  "estVraie": true,
  "histoire": "The true story in 5 simple sentences, with real facts. Ex: where they were born, when, what they did.",
  "fait1": "One true fact to remember",
  "fait2": "Another true fact",
  "fait3": "A third true fact",
  "moral": "What we learn from this true story",
  "questions": [
    {
      "q": "Question about the true story",
      "choix": ["Plausible correct answer", "Plausible distractor", "Plausible distractor"],
      "bonne": 0,
      "explication": "The answer with the real fact"
    }
  ]
}

RULES:
- If LUMUMBA: Speak truth: Born July 2, 1925, Prime Minister, Independence of June 30, 1960. Do not invent dates.
- If OKAPI: Speak truth: Lives in the Ituri forest in DR Congo, eats leaves, shy, only lives in DR Congo. Do not invent that it flies.
- If FLEUVE CONGO: Speak truth: 2nd longest river in Africa, crosses Kinshasa and Kisangani.
- If NYIRAGONGO: Speak truth: Volcano in Goma, erupted in 2002 and 2021.
- Use DR Congo locations: Goma, Kinshasa, Lubumbashi, Lake Kivu, Virunga.
- FORBIDDEN: Invented stories without relation ("once upon a time a lion went to Paris").
- If you do not know, state truth without inventing.`
        : `Tu es Tonton Génie, conteur QI 180, pour un enfant de 6-12 ans au Congo.
Le joueur demande une histoire VRAIE sur : "${cleanSujet}"
Catégorie : ${categorie}

Raconte une HISTOIRE VRAIE, pas inventée.
Retourne UNIQUEMENT en JSON :

{
  "titre": "Le titre de l'histoire vraie",
  "estVraie": true,
  "histoire": "L'histoire vraie en 5 phrases simples, avec des faits réels. Ex : où il est né, quand, ce qu'il a fait.",
  "fait1": "Un fait vrai à retenir",
  "fait2": "Un autre fait vrai",
  "fait3": "Un troisième fait vrai",
  "moral": "Ce qu'on apprend de cette histoire",
  "questions": [
    {
      "q": "Question sur l'histoire vraie",
      "choix": ["Bonne réponse plausible", "Piège plausible", "Piège plausible"],
      "bonne": 0,
      "explication": "La réponse avec le fait vrai"
    }
  ]
}

RÈGLES :
- Si c'est LUMUMBA : Dis la vérité : Né le 2 juillet 1925, Premier ministre, Indépendance du 30 juin 1960. N'invente pas de date.
- Si c'est OKAPI : Dis la vérité : Il vit dans la forêt de l'Ituri au Congo, il mange des feuilles, il est timide, il ne vit qu'au Congo. N'invente pas qu'il vole.
- Si c'est FLEUVE CONGO : Dis la vérité : 2ème plus long fleuve d'Afrique, il traverse Kinshasa et Kisangani.
- Si c'est NYIRAGONGO : Dis la vérité : Volcan à Goma, il a fait éruption en 2002 et 2021.
- Utilise des lieux du Congo : Goma, Kinshasa, Lubumbashi, Lac Kivu, Virunga.
- INTERDIT : "Une histoire inventée sans rapport", "Il était une fois un lion qui allait à Paris".
- Si tu ne connais pas, dis "Je ne connais pas cette histoire vraie" et ne l'invente pas.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              titre: { type: Type.STRING },
              estVraie: { type: Type.BOOLEAN },
              histoire: { type: Type.STRING },
              fait1: { type: Type.STRING },
              fait2: { type: Type.STRING },
              fait3: { type: Type.STRING },
              moral: { type: Type.STRING },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    q: { type: Type.STRING },
                    choix: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    bonne: { type: Type.INTEGER },
                    explication: { type: Type.STRING },
                  },
                  required: ['q', 'choix', 'bonne', 'explication'],
                },
              },
            },
            required: ['titre', 'estVraie', 'histoire', 'fait1', 'fait2', 'fait3', 'moral', 'questions'],
          },
        },
      });

      const parsed = JSON.parse(response.text ?? '{}');
      if (parsed.titre && parsed.histoire) {
        return res.json({
          ...parsed,
          sujet: cleanSujet,
          categorie,
        });
      }
    } catch (err) {
      console.warn('Erreur appel Gemini histoire-vraie:', err);
    }
  }

  const fallback = genererHistoireVraieSecours(cleanSujet, categorie, isEn);
  return res.json(fallback);
});


async function startServer() {
  const httpServer = http.createServer(app);
  const isHmrDisabled = process.env.DISABLE_HMR === 'true';

  const vite = await createViteServer({
    server: {
      middlewareMode: true,
      hmr: isHmrDisabled ? false : { server: httpServer },
    },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`Server AfriGenie V6 running on port ${port}`);
  });
}

startServer();
