import React, { useState } from 'react';
import { BIBLIOTHEQUE_TOTALE, trouverLecon, Lecon, melangerQuestions } from '../utils/bibliothequeTotale';
import { playDjembeBeat, playSuccessChime, faireParlerTonton } from '../utils/audio';
import { Language } from '../types';

export interface RepetitoratModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onRetourJeux?: () => void;
  currentLanguage?: Language;
  onScoreAward?: (points: number) => void;
}

export function RepetitoratModal({
  isOpen = true,
  onClose,
  onRetourJeux,
  currentLanguage = 'fr',
  onScoreAward,
}: RepetitoratModalProps) {
  if (isOpen === false) return null;

  const handleRetour = () => {
    if (onRetourJeux) onRetourJeux();
    if (onClose) onClose();
  };

  const [sujet, setSujet] = useState('');
  const [lecon, setLecon] = useState<Lecon | null>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [indexQuestion, setIndexQuestion] = useState(0);
  const [etape, setEtape] = useState<'saisie' | 'lecon' | 'questions'>('saisie');
  const [message, setMessage] = useState('');
  const [bonneReponse, setBonneReponse] = useState<boolean | null>(null);
  const [choixFait, setChoixFait] = useState<number | null>(null);

  // Suggestions rapides issues de la bibliothèque complète
  const suggestionsCategories = [
    { label: '🗣️ Conjugaison (3 Groupes)', items: ['Groupe 1 (Parler)', 'Groupe 2 (Finir)', 'Groupe 3 (Aller)'] },
    { label: '📚 Français / Maths', items: ['Accord du participe passé', 'Aller', 'Multiplication', 'Fractions', 'Périmètre'] },
    {
      label: '👑 Héros Africains (20 Héros officiels)',
      items: [
        'Patrice Lumumba',
        'Kimpa Vita',
        'Simon Kimbangu',
        'Thomas Sankara',
        'Denis Mukwege',
        'Nelson Mandela',
        'Leymah Gbowee',
        'Aliko Dangote',
        'Ahmed Sékou Touré',
        'Kwame Nkrumah',
        "Samuel Eto'o",
        'Didier Drogba',
        'Félix Tshisekedi',
        'Miriam Makeba',
        'Wangari Maathai',
        'Ousmane Sembène',
        'Yaa Asantewaa',
        'Salif Keita',
        'John Magufuli',
        'Albert Luthuli',
      ],
    },
    { label: '🇨🇩 Histoire du Congo & Royaumes', items: ['Histoire du Congo', 'Indépendance du Congo', 'Royaume Kongo', 'Royaume du Mali', 'Égypte ancienne', 'Royaume d’Axoum'] },
    { label: '🌊 Fleuves & Lacs', items: ['Fleuve Congo', 'Fleuve Nil', 'Fleuve Niger', 'Lac Kivu', 'Lac Tanganyika', 'Lac Victoria'] },
    { label: '💎 Parcs & Richesses', items: ['Parc des Virunga', 'Parc de la Garamba', 'Parc Kruger', 'Parc Serengeti', 'Richesses du Congo', 'Richesses de l’Afrique', 'Coltan', 'Cobalt'] },
    { label: '🌋 Montagnes & Animaux', items: ['Nyiragongo', 'Kilimandjaro', 'Mont Kenya', 'Okapi', 'Gorille', 'Éléphant', 'Lion', 'Bonobo'] },
  ];

  // 1. L'ENFANT ECRIT LE SUJET -> ON LIT DANS LA BIBLIOTHEQUE
  function chercher(sujetRecherche?: string) {
    const texteCherche = (sujetRecherche !== undefined ? sujetRecherche : sujet).trim();
    if (!texteCherche) {
      const msg = "Écris le sujet de ta leçon, par exemple : 'Groupe 1', 'Finir', 'Accord du participe passé' ou 'Okapi'.";
      setMessage(msg);
      faireParlerTonton(msg, currentLanguage === 'en' ? 'en-US' : 'fr-FR');
      return;
    }

    if (sujetRecherche !== undefined) {
      setSujet(sujetRecherche);
    }

    const trouvee = trouverLecon(texteCherche);
    if (!trouvee) {
      const msg = `Je ne connais pas encore "${texteCherche}". Écris "Groupe 1", "Groupe 2", "Groupe 3", "Accord du participe passé", "Okapi" ou "Patrice Lumumba". Je n'invente rien.`;
      setMessage(msg);
      faireParlerTonton(msg, currentLanguage === 'en' ? 'en-US' : 'fr-FR');
      setLecon(null);
      setQuestions([]);
      return;
    }

    setLecon(trouvee);

    // Extraction et mélange aléatoire des questions : la bonne réponse ne sera jamais toujours Option A !
    const rawQuestions = [
      ...(trouvee.regles ? trouvee.regles.flatMap((r: any) => r.questions || []) : []),
      ...(trouvee.questions || []),
      ...((trouvee as any).questions10 || []),
      ...((trouvee as any).q || []),
    ];
    const questionsMelangees = melangerQuestions(rawQuestions);
    setQuestions(questionsMelangees);

    setEtape('lecon');
    setMessage('');
    setIndexQuestion(0);
    setBonneReponse(null);
    setChoixFait(null);

    const intro = `Voici la leçon sur ${trouvee.titre || texteCherche} de la bibliothèque. Écoute bien mon champion !`;
    faireParlerTonton(intro, currentLanguage === 'en' ? 'en-US' : 'fr-FR');
  }

  // 2. TOUTES LES QUESTIONS SANS LIMITE
  const questionActuelle = questions[indexQuestion];

  function repondre(choixIndex: number) {
    if (!questionActuelle) return;
    setChoixFait(choixIndex);

    const bonneIndex =
      questionActuelle.bonne !== undefined
        ? questionActuelle.bonne
        : questionActuelle.b !== undefined
        ? questionActuelle.b
        : 0;
    const explication = questionActuelle.explication || questionActuelle.e || '';

    if (choixIndex === bonneIndex) {
      setBonneReponse(true);
      const msg = `✅ Bravo ! ${explication}`;
      setMessage(msg);
      playSuccessChime();
      faireParlerTonton(`Bravo mon champion ! ${explication}`, currentLanguage === 'en' ? 'en-US' : 'fr-FR');
      onScoreAward?.(10);
    } else {
      setBonneReponse(false);
      const msg = `❌ Pas encore. ${explication} Réessaie, tu vas y arriver.`;
      setMessage(msg);
      playDjembeBeat();
      faireParlerTonton(`Pas encore. ${explication} Réessaie, tu vas y arriver !`, currentLanguage === 'en' ? 'en-US' : 'fr-FR');
    }
  }

  function questionSuivante() {
    // SANS LIMITE : On tourne en boucle, on ne dit jamais "Examen terminé"
    setIndexQuestion((prev) => (prev + 1) % (questions.length || 1));
    setBonneReponse(null);
    setChoixFait(null);
    setMessage('');
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ background: '#111', color: '#fff', padding: 16, minHeight: '100vh' }}
    >
      <div className="max-w-3xl mx-auto">
        {/* EN-TETE AVEC BOUTON RETOUR TOUJOURS VISIBLE */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 900, color: '#FFC107', margin: 0 }}>
            RÉPÉTITORAT AFRI GÉNIE
          </h2>
          {/* BOUTON RETOUR TOUJOURS VISIBLE */}
          <button
            onClick={handleRetour}
            style={{
              background: '#FFC107',
              color: '#111',
              padding: '8px 16px',
              borderRadius: 20,
              fontWeight: 'bold',
              border: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            🏠 Retour aux Jeux
          </button>
        </div>

        {/* ETAPE 1 : SAISIE */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ marginBottom: 8 }}>
            <input
              value={sujet}
              onChange={(e) => setSujet(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') chercher();
              }}
              placeholder="Ex : Accord du participe passé"
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 12,
                color: '#000',
                background: '#fff',
                fontSize: 16,
                border: '2px solid #FFC107',
                outline: 'none',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <button
            onClick={() => chercher()}
            style={{
              background: '#FF9800',
              color: '#fff',
              width: '100%',
              padding: 12,
              marginTop: 8,
              borderRadius: 12,
              fontWeight: 'bold',
              fontSize: 16,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            2. Tonton M'enseigne
          </button>

          {/* Suggestions classées par modules */}
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {suggestionsCategories.map((cat, idx) => (
              <div key={idx} style={{ background: '#1c1c1c', padding: '8px 12px', borderRadius: 12, border: '1px solid #2d2d2d' }}>
                <span style={{ fontSize: 12, color: '#FFC107', fontWeight: 800, display: 'block', marginBottom: 6 }}>
                  {cat.label}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {cat.items.map((s) => (
                    <button
                      key={s}
                      onClick={() => chercher(s)}
                      style={{
                        background: '#2a2a2a',
                        color: '#fff',
                        border: '1px solid #444',
                        padding: '4px 10px',
                        borderRadius: 14,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MESSAGE DE TONTON (INFO, ERREUR OU EXPLICATION) */}
        {message && (
          <p
            style={{
              background: bonneReponse === true ? '#1b5e20' : bonneReponse === false ? '#b71c1c' : '#222',
              color: '#fff',
              padding: 12,
              borderRadius: 12,
              marginTop: 12,
              lineHeight: 1.5,
              borderLeft: '4px solid #FFC107',
            }}
          >
            {message}
          </p>
        )}

        {/* ETAPE 2 : LA LECON - ON AFFICHE CE QUI EST DANS LA BIBLIOTHEQUE, RIEN D'AUTRE */}
        {lecon && etape === 'lecon' && (
          <div style={{ marginTop: 16 }}>
            <h3 style={{ color: '#FFC107', marginTop: 20, fontSize: '1.2rem', fontWeight: 800 }}>
              BLOC 1 : DÉFINITION
            </h3>

            {(lecon.cat || (lecon as any).categorie) && (
              <div style={{ marginBottom: 8, marginTop: 4 }}>
                <span style={{ display: 'inline-block', background: '#9333ea', color: '#fff', padding: '3px 10px', borderRadius: 12, fontSize: 12, fontWeight: 700 }}>
                  🏷️ {lecon.cat || (lecon as any).categorie}
                </span>
              </div>
            )}

            <p style={{ background: '#1c1c1c', padding: 14, borderRadius: 12, lineHeight: 1.6, fontSize: 15 }}>
              {lecon.def || lecon.definition || lecon.explication || lecon.histoireVraie}
            </p>

            {(lecon.lieu || lecon.anneeUNESCO) && (
              <div style={{ marginTop: 8, display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 13, color: '#FFC107', fontWeight: 600 }}>
                {lecon.lieu && <span>📍 {lecon.lieu}</span>}
                {lecon.anneeUNESCO && <span>🏛️ Patrimoine Mondial UNESCO depuis {lecon.anneeUNESCO}</span>}
              </div>
            )}

            {lecon.liste && lecon.liste.length > 0 && (
              <div style={{ marginTop: 12, background: '#222', padding: 12, borderRadius: 12, border: '1px solid #333' }}>
                <b style={{ color: '#FFC107', fontSize: 14, display: 'block', marginBottom: 6 }}>
                  Liste des richesses :
                </b>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {lecon.liste.map((item, idx) => (
                    <span key={idx} style={{ background: '#333', color: '#fff', padding: '4px 10px', borderRadius: 12, fontSize: 13, fontWeight: 600 }}>
                      💎 {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {lecon.pays && (
              <div style={{ marginTop: 6 }}>
                <span style={{ display: 'inline-block', background: '#0284c7', color: '#fff', padding: '3px 10px', borderRadius: 12, fontSize: 12, fontWeight: 700 }}>
                  🌍 Pays : {lecon.pays}
                </span>
              </div>
            )}

            {lecon.faits && lecon.faits.length > 0 && (
              <div style={{ marginTop: 12, background: '#1e293b', padding: 12, borderRadius: 12, border: '1px solid #334155' }}>
                <b style={{ color: '#38bdf8', fontSize: 14, display: 'block', marginBottom: 6 }}>
                  Faits scientifiques à retenir :
                </b>
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {lecon.faits.map((f: string, idx: number) => (
                    <li key={idx} style={{ color: '#f1f5f9', fontSize: 13, marginBottom: 4 }}>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {lecon.histoire && (
              <p
                style={{
                  background: '#2E7D32',
                  color: '#fff',
                  padding: 14,
                  borderRadius: 12,
                  marginTop: 10,
                  lineHeight: 1.6,
                  fontSize: 15,
                }}
              >
                {lecon.histoire}
              </p>
            )}

            {/* VERBE EXEMPLE & STRATÉGIE DE MÉMORISATION CONJUGAISON */}
            {lecon.verbeExemple && (
              <div style={{ marginTop: 12 }}>
                <span style={{ display: 'inline-block', background: '#f59e0b', color: '#111', padding: '5px 14px', borderRadius: 14, fontSize: 13, fontWeight: 800 }}>
                  🎯 VERBE EXEMPLE : {lecon.verbeExemple}
                </span>
              </div>
            )}

            {lecon.strategie && (
              <div style={{ marginTop: 12, background: '#1e3a5f', padding: 14, borderRadius: 12, border: '1px solid #3b82f6' }}>
                <b style={{ color: '#93c5fd', fontSize: 14, display: 'block', marginBottom: 6, textTransform: 'uppercase' }}>
                  💡 {lecon.strategie.split(':')[0] || 'STRATÉGIE POUR MÉMORISER'} :
                </b>
                <p style={{ margin: 0, lineHeight: 1.6, fontSize: 14, color: '#f8fafc' }}>
                  {lecon.strategie.includes(':') ? lecon.strategie.substring(lecon.strategie.indexOf(':') + 1).trim() : lecon.strategie}
                </p>
              </div>
            )}

            {/* TABLEAU DE CONJUGAISON COMPLÈTE */}
            {lecon.conjugaisonComplete && (
              <div style={{ marginTop: 16 }}>
                <h3 style={{ color: '#FFC107', fontSize: '1.15rem', fontWeight: 800, marginBottom: 10 }}>
                  📖 CONJUGAISON COMPLÈTE ({lecon.verbeExemple || 'Verbe'}) :
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
                  {Object.entries(lecon.conjugaisonComplete).map(([temps, formes]: [string, any]) => (
                    <div
                      key={temps}
                      style={{
                        background: '#1c1c1c',
                        padding: 12,
                        borderRadius: 12,
                        border: '1px solid #333',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                      }}
                    >
                      <b style={{ color: '#FFC107', fontSize: 13, display: 'block', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        {temps}
                      </b>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        {formes.map((forme: string, fIdx: number) => (
                          <span key={fIdx} style={{ fontSize: 13, color: '#e2e8f0', fontFamily: 'monospace' }}>
                            • {forme}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Si la leçon contient des périodes historiques */}
            {lecon.periodes && lecon.periodes.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <h3 style={{ color: '#FFC107', fontSize: '1.2rem', fontWeight: 800, marginBottom: 12 }}>
                  BLOC 2 : LES GRANDES PÉRIODES HISTORIQUES
                </h3>
                {lecon.periodes.map((periode, i) => (
                  <div
                    key={i}
                    style={{
                      background: '#222',
                      padding: 14,
                      borderRadius: 12,
                      marginBottom: 12,
                      border: '1px solid #333',
                    }}
                  >
                    <b style={{ color: '#FFC107', fontSize: 16, display: 'block', marginBottom: 6 }}>
                      {periode.titre}
                    </b>
                    <p style={{ margin: 0, lineHeight: 1.5 }}>{periode.explication}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Si la leçon contient des règles pédagogiques */}
            {lecon.regles && lecon.regles.length > 0 && (
              <div style={{ marginTop: 20 }}>
                <h3 style={{ color: '#FFC107', fontSize: '1.2rem', fontWeight: 800, marginBottom: 12 }}>
                  BLOC 2 : RÈGLES & PROPRIÉTÉS ESSENTIELLES
                </h3>
                {lecon.regles.map((regle, i) => (
                  <div
                    key={i}
                    style={{
                      background: '#222',
                      padding: 14,
                      borderRadius: 12,
                      marginBottom: 12,
                      border: '1px solid #333',
                    }}
                  >
                    <b style={{ color: '#FFC107', fontSize: 16, display: 'block', marginBottom: 6 }}>
                      {regle.titre}
                    </b>
                    <p style={{ margin: '0 0 8px 0', lineHeight: 1.5 }}>{regle.explication}</p>
                    {regle.exemples && regle.exemples.length > 0 && (
                      <p style={{ margin: 0, color: '#90caf9', fontSize: 14 }}>
                        <b>Exemples :</b> {regle.exemples.join(' | ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => {
                setEtape('questions');
                setIndexQuestion(0);
                setBonneReponse(null);
                setChoixFait(null);
                setMessage('');
                faireParlerTonton(
                  "C'est parti pour les questions sans limite ! Prends ton temps et réfléchis bien.",
                  currentLanguage === 'en' ? 'en-US' : 'fr-FR'
                );
              }}
              style={{
                background: '#FF9800',
                color: '#fff',
                width: '100%',
                padding: 14,
                borderRadius: 12,
                fontWeight: 'bold',
                fontSize: 16,
                border: 'none',
                cursor: 'pointer',
                marginTop: 16,
              }}
            >
              3. Commencer les Questions Sans Limite
            </button>
          </div>
        )}

        {/* ETAPE 3 : QUESTIONS SANS LIMITE */}
        {lecon && etape === 'questions' && questionActuelle && (() => {
          const choixList: string[] = questionActuelle.choix || questionActuelle.c || [];
          const bonneIndex =
            questionActuelle.bonne !== undefined
              ? questionActuelle.bonne
              : questionActuelle.b !== undefined
              ? questionActuelle.b
              : 0;

          return (
            <div style={{ marginTop: 20 }}>
              <p style={{ color: '#aaa', fontSize: 14, marginBottom: 10 }}>
                Questions : Sans limite - On continue jusqu'à ce que tu comprennes | Question {indexQuestion + 1} /{' '}
                {questions.length}
              </p>

              <h3
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#fff',
                  background: '#222',
                  padding: 16,
                  borderRadius: 12,
                  borderLeft: '5px solid #FF9800',
                  margin: '0 0 16px 0',
                  lineHeight: 1.5,
                }}
              >
                {questionActuelle.q}
              </h3>

              {choixList.map((c: string, i: number) => {
                let btnBg = '#fff';
                let btnColor = '#000';
                let border = '2px solid transparent';

                if (choixFait !== null) {
                  if (i === bonneIndex) {
                    btnBg = '#2e7d32';
                    btnColor = '#fff';
                    border = '2px solid #4caf50';
                  } else if (i === choixFait) {
                    btnBg = '#c62828';
                    btnColor = '#fff';
                    border = '2px solid #ef5350';
                  }
                }

                return (
                  <button
                    key={i}
                    disabled={bonneReponse !== null}
                    onClick={() => repondre(i)}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: 14,
                      marginTop: 10,
                      borderRadius: 12,
                      background: btnBg,
                      color: btnColor,
                      textAlign: 'left',
                      fontSize: 15,
                      fontWeight: 600,
                      cursor: bonneReponse !== null ? 'default' : 'pointer',
                      border: border,
                      boxSizing: 'border-box',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: 26,
                        height: 26,
                        lineHeight: '26px',
                        borderRadius: '50%',
                        background: choixFait !== null ? 'rgba(255,255,255,0.2)' : '#eee',
                        color: choixFait !== null ? '#fff' : '#111',
                        textAlign: 'center',
                        fontWeight: 800,
                        marginRight: 10,
                        fontSize: 13,
                      }}
                    >
                      {String.fromCharCode(65 + i)}
                    </span>
                    {c}
                  </button>
                );
              })}

              {bonneReponse !== null && (
                <button
                  onClick={questionSuivante}
                  style={{
                    background: '#4CAF50',
                    color: '#fff',
                    width: '100%',
                    padding: 14,
                    marginTop: 16,
                    borderRadius: 12,
                    fontWeight: 'bold',
                    fontSize: 16,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Question suivante →
                </button>
              )}

              <button
                onClick={() => {
                  setEtape('lecon');
                  setMessage('');
                  setBonneReponse(null);
                  setChoixFait(null);
                }}
                style={{
                  background: '#333',
                  width: '100%',
                  padding: 12,
                  marginTop: 10,
                  borderRadius: 12,
                  color: '#fff',
                  fontSize: 15,
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                ↩ Revoir la leçon
              </button>
            </div>
          );
        })()}
      </div>
    </div>
  );
}

export default RepetitoratModal;
