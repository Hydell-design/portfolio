# Design System — Portfolio Case Study (Travel Agent Platform)

Ce document est la source unique de vérité pour le style visuel des deux écrans (dashboard + table de résultats). Claude Code doit s'y référer plutôt que d'inventer des valeurs.

## 1. Couleurs

### Palette primaire (bleu)
| Token | Hex |
|---|---|
| blue-50 | #DEE8FF |
| blue-100 | #C8D9FF |
| blue-200 | #97B7FF |
| blue-300 | #769AEB |
| blue-400 | #5E8AEB |
| blue-500 | #477AEB |
| blue-600 | #2563EB |
| blue-700 | #295CCC |
| blue-800 | #2450B2 |
| blue-900 | #1A3980 |

### Neutres (gris)
| Token | Hex |
|---|---|
| gray-50 | #EFF5FF |
| gray-100 | #DAE4F2 |
| gray-200 | #C3D1E5 |
| gray-300 | #98ADCC |
| gray-400 | #8598B2 |
| gray-500 | #8592A6 |
| gray-600 | #64748B |
| gray-700 | #707680 |
| gray-800 | #5A5F66 |
| gray-900 | #303133 |

### Rouge (erreur / urgence)
| Token | Hex |
|---|---|
| red-100 | #FFBFB2 |
| red-500 | #E56248 |
| red-900 | #802513 |

### Ambre (alerte / badge)
| Token | Hex |
|---|---|
| amber-100 | #FFE3B2 |
| amber-500 | #FFBB46 |
| amber-900 | #B27100 |

### Vert (succès / prix)
| Token | Hex |
|---|---|
| green-100 | #CFF29D |
| green-500 | #80D941 |
| green-900 | #3C661F |

### Mapping sémantique (usage)
- **blue-600** : actions primaires (boutons "Réserver", liens actifs, éléments sélectionnés/filtres actifs)
- **blue-50/100** : fonds de sélection, hover léger, badges neutres
- **green-600 (dérivé de green-500, légèrement assombri si besoin de contraste texte)** : prix, total, indicateurs de succès/disponibilité
- **red-500** : erreurs, indisponibilité, actions destructives
- **amber-500** : badges d'attention (ex. "réservé il y a 18 minutes", alertes de stock faible) — pas des erreurs, juste de l'urgence douce
- **gray-900** : texte principal
- **gray-600/700** : texte secondaire, labels, méta-info
- **gray-50/100** : fonds de carte, séparateurs, zones de filtre
- Le blanc reste le fond principal de page ; le bleu marine actuel de la sidebar est remplacé par **gray-900** ou **blue-900** (à trancher à la construction, l'un ou l'autre fonctionne avec cette palette)

## 2. Typographie

**Police : Inter** (via Google Fonts / CDN), sans-serif géométrique.

| Usage | Taille | Poids | Line-height |
|---|---|---|---|
| H1 (titre de page) | 28px | 700 | 1.2 |
| H2 (titre de section/carte) | 20px | 600 | 1.3 |
| H3 (sous-titre, nom d'hôtel) | 16px | 600 | 1.4 |
| Body (texte courant) | 14px | 400 | 1.5 |
| Small / meta (labels, dates, icônes) | 12px | 400-500 | 1.4 |
| Prix / total (emphase) | 18-22px | 700 | 1.2 |

## 3. Espacement (scale en px, base 4)
`4, 8, 12, 16, 24, 32, 48, 64`

- Padding interne des cartes : 16-24px
- Espace entre cartes de résultats : 16px
- Espace entre sections de la sidebar de filtres : 24px
- Densité générale : **dense mais hiérarchisé** — pas de grand vide façon landing page, mais du padding cohérent qui sépare clairement chaque bloc d'info (contrairement à l'original où tout est collé)

## 6. Implémentation Tailwind

Stack confirmée : **Tailwind CSS** + **Lucide React** (déjà installés, VS Code + Claude Code). Claude Code doit étendre le thème Tailwind avec ces tokens plutôt que d'utiliser des couleurs Tailwind par défaut (blue-500, gray-500, etc. de la palette stock).

```js
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#DEE8FF', 100: '#C8D9FF', 200: '#97B7FF', 300: '#769AEB',
          400: '#5E8AEB', 500: '#477AEB', 600: '#2563EB', 700: '#295CCC',
          800: '#2450B2', 900: '#1A3980',
        },
        neutral: {
          50: '#EFF5FF', 100: '#DAE4F2', 200: '#C3D1E5', 300: '#98ADCC',
          400: '#8598B2', 500: '#8592A6', 600: '#64748B', 700: '#707680',
          800: '#5A5F66', 900: '#303133',
        },
        danger: { 100: '#FFBFB2', 500: '#E56248', 900: '#802513' },
        warning: { 100: '#FFE3B2', 500: '#FFBB46', 900: '#B27100' },
        success: { 100: '#CFF29D', 500: '#80D941', 900: '#3C661F' },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        DEFAULT: '6px',
        lg: '8px',
      },
    },
  },
}
```

Utiliser ces tokens partout (`bg-brand-600`, `text-neutral-900`, `border-neutral-200`, etc.) — ne pas utiliser `blue-*`, `gray-*`, `red-*`, `green-*`, `amber-*` de la palette Tailwind stock, pour rester cohérent avec les valeurs exactes de la charte.

L'échelle d'espacement du point 3 correspond déjà à l'échelle Tailwind par défaut (`p-1`=4px, `p-2`=8px, `p-3`=12px, `p-4`=16px, `p-6`=24px, `p-8`=32px, etc.) — pas besoin de config custom, utiliser directement ces classes.

## 7. Icônes — Lucide React

Remplacer les icônes non labellisées de l'original par ces composants Lucide, chacun avec un `title`/`aria-label` explicite :

| Aménité (original) | Icône Lucide | Nom du composant |
|---|---|---|
| Famille / family-friendly | Personnages | `Users` |
| Wifi | Wifi | `Wifi` |
| Adults-only 18+ | Interdiction / 18+ | `BadgeMinus` ou `UserX` (sinon badge texte "18+" simple) |
| LGBT-friendly | Cœur / drapeau | `Heart` (ou icône dédiée si le set en propose une) |
| Accès plage | Parasol / vague | `Umbrella` ou `Waves` |
| Éco-certifié / green | Feuille | `Leaf` |
| Bagage inclus | Valise | `Luggage` |
| Vol / horaires | Avion | `Plane` |
| Note / avis | Étoile | `Star` |
| Localisation | Épingle | `MapPin` |
| Réservé récemment (badge) | Horloge | `Clock` |

Taille standard : `16px` (`size={16}`) dans les badges/listes de commodités, `20px` dans les headers de carte. Couleur héritée du texte parent sauf indication contraire (pas de couleurs d'icônes arbitraires).

## 8. Composants clés

**Boutons**
- Primaire : fond blue-600, texte blanc, radius 6px, hover blue-700
- Secondaire : fond blanc, bordure gray-300, texte gray-900, hover gray-50

**Badges** (rating, ranking, "réservé il y a X", tags d'aménités)
- Radius complet (pill) ou 4px selon le badge, fond de couleur pâle (ex. blue-50, amber-100), texte de la teinte foncée correspondante (blue-700, amber-900)

**Cartes** (résultat hôtel)
- Fond blanc, bordure gray-200 1px, radius 8px, ombre légère au hover uniquement (pas d'ombre permanente pour rester dense)

**Tableaux** (sous-table des chambres)
- Header : fond gray-50, texte gray-700, 12px semi-bold
- Lignes : séparateur gray-100, hover fond gray-50
- Prix/Total : toujours en gray-900 ou green-700, poids 700, pour ressortir de la ligne

**Inputs / filtres**
- Bordure gray-300, radius 6px, focus ring blue-200/blue-500

**Coins (radius) global**
- 6-8px pour la plupart des éléments (boutons, inputs, cartes) — ni trop carré (froid) ni trop arrondi (trop "consumer") — cohérent avec l'esprit "dense mais clair"

## 5. Icônes
- Style outline (traits fins), cohérent avec Inter — pas d'icônes filled/emoji
- Toujours accompagnées d'un `title`/tooltip pour l'accessibilité et la clarté (contrairement à l'original où les icônes d'aménités n'ont aucun label)
