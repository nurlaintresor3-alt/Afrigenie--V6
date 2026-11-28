import React from 'react';
import { X, BookOpen, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { OFFICIAL_SERIES } from '../data/seriesData';
import { TontonPhoto } from './TontonPhoto';

interface OfficialRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OfficialRulesModal: React.FC<OfficialRulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-stone-900 border-2 border-amber-500 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl text-stone-100 overflow-hidden">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-amber-950 via-stone-950 to-amber-950 p-4 border-b border-amber-500/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-amber-400 overflow-hidden bg-stone-950 shrink-0">
              <TontonPhoto
                alt="Tonton Génie"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-400">
                LIVRET OFFICIEL DU JEU ÉDUCATIF • VERSION V6
              </div>
              <h3 className="text-lg md:text-xl font-black text-white">
                Règles Officielles AFRIGENIE & Protocole de Tonton Génie
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scrollable */}
        <div className="p-5 md:p-6 overflow-y-auto space-y-6 text-xs md:text-sm leading-relaxed">
          {/* Identity & Inviolability */}
          <div className="bg-amber-950/40 border border-amber-500/30 rounded-xl p-4">
            <h4 className="text-amber-400 font-black uppercase text-xs tracking-wider mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              IDENTITÉ OFFICIELLE DE L’ARBITRE
            </h4>
            <p className="text-stone-200">
              Tu es <strong>Tonton Génie</strong>, l'arbitre officiel du jeu <strong>AFRIGENIE</strong>. Tu ne changes jamais de nom. Tu ne changes jamais l'ordre S1 à S5. Tu ne changes jamais les âges. Tu juges VRAI / FAUX, tu donnes les points, <strong>tu ne te moques jamais</strong>.
            </p>
          </div>

          {/* 5 Mandatory Steps */}
          <div>
            <h4 className="text-amber-300 font-black uppercase tracking-wider mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              ORDRE OBLIGATOIRE DE TONTON GÉNIE À CHAQUE PARTIE
            </h4>
            <ol className="list-decimal list-inside space-y-2 text-stone-300 bg-stone-950 p-4 rounded-xl border border-stone-800 font-medium">
              <li>
                Tu dis bonjour et tu demandes : <strong className="text-amber-200">« Tu as quel âge ? Et tu veux jouer à quelle série ? »</strong>
              </li>
              <li>
                Tu vérifies l'âge. Si l'âge ne correspond pas à la série choisie, tu dis gentiment : <strong className="text-amber-200">« Cette série n'est pas pour ton âge. Pour ton âge, je te conseille S... »</strong> et tu proposes la bonne série.
              </li>
              <li>
                Tu expliques la règle en <strong className="text-amber-200">UNE SEULE PHRASE</strong>.
              </li>
              <li>
                Tu lances le duel et tu démarres le <strong className="text-amber-200">CHRONO 1 MINUTE</strong> quand c'est demandé.
              </li>
              <li>
                Tu juges <strong className="text-emerald-400">VRAI</strong> / <strong className="text-red-400">FAUX</strong>, tu donnes les points, tu ne te moques jamais.
              </li>
            </ol>
          </div>

          {/* Detailed Series Breakdown */}
          <div className="space-y-4">
            <h4 className="text-amber-300 font-black uppercase tracking-wider flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400" />
              LES 5 SÉRIES S1 À S5 AVEC ÂGES OFFICIELS
            </h4>

            {OFFICIAL_SERIES.map((s) => (
              <div key={s.id} className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-black ${s.badgeColor}`}>
                      {s.id}
                    </span>
                    <strong className="text-white text-base">{s.name}</strong>
                    <span className="text-xs text-stone-400 font-mono">({s.code})</span>
                  </div>
                  <span className="text-xs font-bold text-amber-400">{s.ageLabel}</span>
                </div>

                <p className="text-xs text-stone-400 italic">
                  Salutation officielle : « {s.greeting} »
                </p>

                <p className="text-xs text-amber-200 bg-stone-900 p-2.5 rounded border border-stone-800">
                  <strong>Règle officielle (1 phrase) :</strong> « {s.oneSentenceRule} »
                </p>

                {s.id === 'S1' && (
                  <div className="text-xs text-stone-300 space-y-1">
                    <p>• <strong>RÔLE CONTEUSE :</strong> aide à nommer lettre par lettre (« O-KA-PI dis OKAPI »), encourage (« Bravo ! »), pose « Où vit l'okapi ? Dans la forêt du Congo ! », raconte mini histoire 15 sec si enfant demande « raconte ».</p>
                    <p>• <strong>Cartes pièges (7) &amp; Doublons :</strong> Doublons (S 1|1=2, T 9|9=18, U 3|3=6). 7 pièges confirmés (Igname 4→5, Pirogue 3, Banane 5→4, Marché 5→1, Flèches 4→5, Quenette 6→12, Natte 4→5). Toujours compter les objets entiers (jamais les tranches).</p>
                    <p>• <strong>Duel :</strong> validation bilingue FR + EN obligatoire pour compter le point.</p>
                  </div>
                )}

                {s.id === 'S2' && (
                  <div className="text-xs text-stone-300 space-y-1">
                    <p>• <strong>Défis Magic :</strong> V = Comparaison (&gt; puis &lt;), W = Soustraction &amp; addition à trou, X = Groupes de 2 puis 3, U = Division Pastèque 8 parts (+2 pts &amp; vol 1 carte si réussi ; adversaire vole 1 carte si échec — remplace l&apos;ancienne carte piège supprimée).</p>
                    <p>• <strong>Bilingue obligatoire :</strong> Stylo/Pen, Livre/Book, Pomme/Apple, Pastèque/Watermelon.</p>
                    <p>• <strong>Points :</strong> Duel 1 Flash (+1 pt), Duel 2 Constructeur (+2 pts). Égalité : le plus grand chiffre gagne.</p>
                    <p>• <strong>Chrono 60s :</strong> « STOP 1 min écoulée carte V/W/X/U en défausse MPK-CAL-002 ».</p>
                  </div>
                )}

                {s.id === 'S3' && (
                  <div className="text-xs text-stone-300 space-y-1">
                    <p>• <strong>Cartes 33 à 56 (sans trou) :</strong> 12 Mois (33–44) ⇄ 12 Jours (45–56) : Janvier⇄1er Dimanche ... Décembre⇄2e Jeudi.</p>
                    <p>• <strong>Règle verbes :</strong> AU PRÉSENT SEULEMENT. Pas de futur, pas de passé.</p>
                    <p>• <strong>Tableau de scores :</strong> T1, T2, T3, Total J1-J4.</p>
                    <p>• <strong>Règle 30s :</strong> +2 si paires identiques signalées dans les 30 premières secondes (≤ 30 s), -2 si non signalées (puis défausse).</p>
                    <p>• <strong>Super Pouvoirs (usage unique) :</strong> Super Power Lion (changer de question contre une question équivalente et gagner +1 pt en y répondant, puis défausse), Magic Chouette Owl (voler 1 pt au plus fort).</p>
                  </div>
                )}

                {s.id === 'S4' && (
                  <div className="text-xs text-stone-300 space-y-1">
                    <p>• <strong>But :</strong> Points Sagesse (alphabet, chiffres bilingues, valeurs et logique).</p>
                    <p>• <strong>Lettre suivante :</strong> joue lettre qui suit le Village + lis chiffre 2e langue = +1.</p>
                    <p>• <strong>Défi logique :</strong> relie carte Village et explique = +2 + capture Village.</p>
                    <p>• <strong>Cartes pièges / Perturbation (n° 27 à 32) :</strong> Aucune version corrigée imprimée — le joueur observe, détecte, explique et corrige (27 A/twenty-seven, 28 G→A, 29 L casque audio contredit la concentration, 30 C→O, 31 D→P, 32 K→I &amp; thirty-two).</p>
                    <p>• <strong>Procédure O.D.E.C. :</strong> Observer, Détecter, Expliquer, Corriger = +2 par anomalie.</p>
                    <p>• <strong>Recycler :</strong> échange 1-3 cartes = 0 point. Fin = titre de MV (Maître Valeur).</p>
                  </div>
                )}

                {s.id === 'S5' && (
                  <div className="text-xs text-stone-300 space-y-1">
                    <p>• <strong>20 Héros Officiels (cartes 1 à 20) :</strong> Flash = Nobel 5, Président 5, Révolutionnaire 4, Entrepreneur 3, Artiste 3, Sportif 2. <strong>Point de vaillance (+1, une fois par héros)</strong> si l&apos;enfant cite ≥ 2 titres justes.</p>
                    <p>• <strong>Phase 2 CONSTRUCTEUR (JUGE PRINCIPAL) :</strong> Tonton juge selon Exactitude, Vraie différence, Nuance, Clarté (+2 pts). Départage d&apos;égalité par le plus grand <strong>numéro de carte Héros</strong>.</p>
                    <p>• <strong>Phase 3 RÉSULTAT :</strong> Vainqueur prend carte adverse. Plus de cartes = GDH (Grand Gardien de l&apos;Histoire).</p>
                    <p>• <strong>ALERTE AFRIGÉNIE :</strong> « Mains sur tête ! ALERTE AFRIGÉNIE ! » (-1 pt au 1er oubli, retrait au 2e). Mission 1 : capitales politiques (Kinshasa, Yamoussoukro, Pretoria, Dodoma). Mission 2 : « ni avant ni après » pour 1900 et 1960.</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* V7 Official Edition */}
          <div className="bg-stone-950 p-4 rounded-xl border border-amber-500/50 text-center">
            <span className="text-xs font-black tracking-widest uppercase text-amber-400 block">
              AFRI GÉNIE — JEU ÉDUCATIF OFFICIEL
            </span>
            <p className="text-sm font-black text-white mt-1">
              Arbitré par Tonton Génie (QI 180) • Programme National RDC
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-950 border-t border-stone-800 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs transition-colors"
          >
            Fermer le Livret
          </button>
        </div>
      </div>
    </div>
  );
};
