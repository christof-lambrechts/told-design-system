# Versions

Chaque version a un tag Git (`vX.Y.Z`). Pour en choisir une dans un projet :
`npm install github:christof-lambrechts/told-design-system#v0.3.0`

## v0.69.1 · 08/12/2026

- Layout `background="tint"` : contour des cartes en Neutral/border/default (le filet subtle ne se voyait plus sur la teinte). Figma aligné.

## v0.69.0 · 08/12/2026

Point 85 des maquettes (Accueil H-03).
- **Layout / AppLayout** `type="page"` : `background="tint"` (fond Brand/surface/default, cartes sans ombre) et `aside` (seconde carte blanche de 380 à droite, 12 d'écart, sans ombre ; `asideWidth`). Figma : axe `background` neutral | tint sur Layout, booléen `hasAside` sur type=page.
- **ProjectSwitcher** `appearance="filled"` : sans contour, fond Brand/surface/tint, pour le fond teinté.
- **NotificationItem** : marges 12 à gauche et 16 à droite, écart 12, pastille « Non lu » centrée sur la ligne du titre.
- **TopBar** : la recherche rétrécit jusqu'à 120 dans une carte étroite ; Figma : SearchBar sur une ligne, coupé par « … ».
- Story Gabarits › Layout › page · Accueil avec colonne, fond teinté.

## v0.68.1 · 08/12/2026

- **ProjectSwitcher** `appearance="outline"` (sélecteur de projet du menu) : plus de contour, fond Ink/alpha/3 (noir 3 % en clair, blanc 3 % en sombre). Nouveaux jetons `--black-alpha-3`, `--white-alpha-3`, `--ink-alpha-3`.
- Point 84 (Figma) : l'icône des boutons reprend la couleur du libellé. Les composants Button, ButtonIcon et ButtonDropdown étaient justes ; 21 instances du fichier DS avaient perdu cette couleur, dont l'action « Nouveau Told » de TopBar. Rien à changer dans le code (les icônes suivent déjà `currentColor`).

## v0.68.0 · 02/12/2026

Point 83 des maquettes (en-tête de l'éditeur).
- **EditorHeader** : Annuler et Rétablir dans la sous-barre, avant « Enregistré » (Figma `hasUndo`, Construire seulement). Props `onUndo`, `onRedo`, `canUndo`, `canRedo`, `undoLabel`, `redoLabel` ; boutons désactivés quand il n'y a rien à annuler ou à rétablir ; info-bulle qui dit ce qui sera annulé et le raccourci. Les raccourcis clavier restent à brancher par l'app. Composant `EditorHistory` exporté.
- **Plus de badge de statut** dans l'en-tête : le point à côté de Diffuser suffit. Figma : calque et propriété `hasStatus` supprimés d'EditorHeaderTold, icône du type de contenu retirée aussi.
- Figma : Aperçu scindé au style inverse, texte et icônes en blanc ; onglet « Historique » de la sous-barre Diffuser conservé.

## v0.67.0 · 02/12/2026

Point 81 des maquettes (en-tête de l'éditeur, tiroir) et demandes de Told Record D-093, D-096, D-098.
- **SidePanel** (Figma : set `mode` overlay | split, booléen `hasNavigation`) : `mode="split"` pose le panneau dans la page, à côté du contenu, sans voile ni ombre (filet à gauche). `navigation` (`index`, `total`, `onPrevious`, `onNext`) ajoute « 12 sur 96 » et les flèches précédent / suivant dans l'en-tête.
- **FirstTimeTip** (nouveau, page Tooltip) : conseil de première fois ancré sur un élément, non modal, titre, texte, étape « 3 sur 3 », « Ne plus afficher » et « Compris ». Se ferme sur Échap.
- **ChangesPanel** (nouveau, page Headers) : détail du brouillon à ouvrir depuis `EditorChanges` (qui prend un chevron) : enregistrement, ce que voient l'équipe et les visiteurs, liste des changements, Publier ou Annuler.
- **EditorHeaderTold** (Figma) : « Partager et Aperçu » devient un Aperçu scindé (Aperçu + chevron, menu « Aperçu dans Told » / « Voir sur mon site »).
- **Modal** (D-093) : `initialFocus` (ref ou sélecteur) ; un `autoFocus` dans la fenêtre est respecté ; le focus revient à l'élément d'origine à la fermeture.
- **Icônes** (D-096, D-098) : `scissor`, `upload-04`, `volume-high`, `volume-off`, pleines et en trait.
- Story Éditeur › Aperçu, brouillon, conseil, tiroir.

## v0.66.0 · 26/11/2026

Demandes de Told Record D-089 et D-086 (page Résultat des données fictives).
- **GuidedPlayer** (Figma 8847:1765, D-089) : joue une suite d'étapes (`steps` : image, point cliqué, zoom, infobulle, durée) avec la barre de lecture (lecture, segments, ‹ n / N ›, temps, recommencer, plein écran, mention). Écrans `start` et `end` facultatifs. Piloté par l'app : `state="step"` + `index` pour afficher une étape précise (clic sur la pellicule). `onStepShown(index)` à chaque étape affichée, image chargée. Éléments posés sur l'image à une position en fraction de l'image (`step.overlays`, `renderOverlays`), qui suivent le zoom. Clavier : Espace, flèches. Aucune ressource distante ni eval (CSP stricte). Mouvements coupés avec prefers-reduced-motion.
- **AmbientBackground** exporté (Figma 8301:923, D-089) : `tone` lavender | brand, `intensity` pale | soft | medium | vivid, `dots`, `animated` (dérive lente, coupée avec prefers-reduced-motion).
- **ValueCorrection** et **ValueMarker** (D-086, R-51 et R-55) : contour sur une valeur d'une image (`tone` review en pointillés orange, blocking en rouge plein) et petite fenêtre accrochée : titre, phrase, champ « Remplaçant », « Appliquer », « Laisser tel quel », note. Échap et clic dehors ferment, le focus reste dans la fenêtre et revient au contour ; en bloquant, la fenêtre s'ouvre d'elle-même.
- **Popover** : `defaultOpen`, `trapFocus` (focus au premier champ, Tab qui boucle), `offset`.
- Story Gabarits › Lecteur Record › GuidedPlayer (départ, étapes et fin ; résultat des données fictives ; AmbientBackground).

## v0.65.0 · 26/11/2026

- **ButtonGroup + Popover / Menu** (D-075) : un bouton posé dans un Popover ou un Menu prend sa place dans le groupe (coins intérieurs droits, contour partagé, style inverse). L'ancre des calques porte `data-ds-anchor`. Story DataTable › Analyser › Tableau : « Rapport » et « Colonnes » en Popover.
- **Layout analyser pleine largeur** (D-055) : `right` (et `rightWidth`) pose une colonne à droite du tableau, qui se rétrécit (inspecteur d'un filtre, détail d'un répondant).
- **Modal** (D-074) : `trigger` (ouverture par son bouton, focus qui revient), `open` facultatif, `defaultOpen`, `onOpenChange` ; `header` libre (le `title` reste le nom accessible) ; `children` et `footer` acceptent une fonction qui reçoit `close`. Story « Ouverte par son bouton ».
- **Avatar** (D-074) : `initials` pour des initiales déjà calculées.
- Figma TopBar : action principale « Nouveau Told » avec icône add-01 par défaut ; libellés réglables sur les boutons exposés.

## v0.64.0 · 25/11/2026

- **Toldie** (nouveau, Figma Toldies 4:4993) : les 15 Toldies de couleur en carré arrondi. `toldieFor(id)` choisit toujours le même Toldie pour un même identifiant ; `randomToldie()` en tire un au hasard, à enregistrer à la création d'une équipe ou d'une organisation.
- **ProjectSwitcher** : le logo du projet est un Toldie par défaut (`toldie`, ou `toldieSeed` = id de l'équipe ou de l'organisation), remplacé par le logo importé dans les réglages (`logoUrl`). `initials` est déconseillé et ignoré : les initiales sont réservées aux personnes (Avatar).
- Story Gabarits › AppSidebar › Logo du projet.

## v0.63.1 · 25/11/2026

- Correctif couleurs : la régénération des jetons de la v0.62.0 était partie d'un export Figma ancien. Elle avait remis le canevas en gris foncé et les points en blanc, et supprimé `--neutral-border-divider` : les filets des colonnes de l'éditeur s'affichaient en noir. Elle avait aussi supprimé `--brand-surface-tint`, `--neutral-surface-code`, `--neutral-border-code` et les teintes `--presence-*`. Tout est rétabli comme en v0.61.0, et les exports `tokens/figma` sont corrigés pour que ça ne se reproduise pas.

## v0.63.0 · 25/11/2026

Lot A des demandes de Told V3 (fondations).
- **Popover** (D-071) : calque ancré à son bouton (`trigger`), placement avec retournement, fermeture au clic dehors et à Échap (le focus revient au bouton), `open` / `onOpenChange` facultatifs, `surface={false}` pour un contenu qui porte sa propre surface.
- **Menu** (D-074) : DropdownMenu `kind="menu"` ouvert par son bouton ; flèches, Début, Fin, Échap ; une entrée choisie ferme le menu.
- **TooltipTrigger** (D-065) : Tooltip au survol et au focus, délai, position, `aria-describedby`, `enabled={false}` quand le texte n'est pas coupé.
- **Accordion** + **AccordionItem** (D-072, Figma 635:66388) : titre, description, icône, chevron qui tourne ; `type` single ou multiple.
- **Toaster** + `toast()` / `dismissToast()` (D-060, D-073) : pile en bas à droite, 5 s par défaut (`duration: 0` = reste), action, fermeture, annoncée aux lecteurs d'écran.
- **SidePanel** (D-070, Figma 10009:122900) : panneau qui glisse depuis la droite, en-tête, contenu qui défile, pied ; Échap et le fond ferment.
- **ScrollArea** (D-074) : barre fine, ombre en haut et en bas quand il reste du contenu.
- Icône `archive-02` (D-061).
- **Layout** : `leftWidth` / `rightWidth` en editor (D-054) ; `right` (et largeurs) en analyser (D-055).
- **ProjectSwitcher**, **AccountCard** : `ref` et attributs transmis au bouton (D-051), utilisables en `trigger` d'un Menu.
- **SubStepItem** sélectionné : fond au bon niveau (D-050, il était dilué deux fois).
- **AddBlockModal** : recherche pilotable `query` / `onQueryChange`, état vide, textes en `labels` (D-048).
- `labels` sur **SaveReportModal** et sur les blocs d'une étape (`questionEditLabels`, textes par défaut en français).
- Story Composants › Calques › Popover, Menu, Tooltip.

## v0.62.0 · 25/11/2026

- **DataTable** (Figma page Table, validée le 25/11) : `variant` contained (contour arrondi) | full (bord à bord, Analyser › Tableau) ; colonnes figées à gauche (`pinned`, ombre au défilement), en-tête collant, tri, cases à cocher, menu de colonne (trier, filtrer, figer ou libérer, masquer), largeur des colonnes fixe, hauteur de ligne pilotée par la cellule la plus haute, `footer` (Pagination).
- **ColumnPicker** : « Colonnes affichées » (recherche, groupes Répondant / Champs cachés / Questions, glisser pour réordonner, punaise pour figer, interrupteur pour afficher, Tout afficher, Réinitialiser).
- **SaveReportModal** : enregistrer le rapport (mettre à jour, ou nouveau rapport avec nom et couleur).
- Cellules : `CellText` (avec description), `CellNumber`, `CellLanguage` (drapeau dans un carré de 16), `CellDevice`, `CellRating`, `CellChoices`, `CellLink`, `CellConsent`, `NpsScoreLabel` (catégorie + note), `TruncatedText` (texte coupé, infobulle au survol).
- **Layout** analyser : `filters` (barre de filtres en accordéon sous l'en-tête, elle pousse le contenu) ; `width="full"` = tableau bord à bord.
- **FilterBar** : marges 8 / 12, puces à 28 sur fond gris clair (survol plus foncé), `placement="block"` (bloc arrondi au-dessus d'un tableau classique).
- Icône `layout-table-01` (onglet Tableau). Jetons `chart-series-*` (séries de graphiques des rapports).
- Story Composants › Tableau › DataTable › Analyser › Tableau : en-tête (Rapport, Colonnes, Filtres ; Enregistrer et annuler ; Partager clair, Extraire bleu), filtres, tableau, enregistrement.

## v0.61.0 · 25/11/2026

- **Blocs d'une étape** (Figma page QuestionEdit, validée le 25/11), lot 1 : `Preset` (titre, description en option, bloc du type en `children`, consentement en option ; états `selected`, `dragging`, poignée au survol), `ContentBlock` (`type` title | description), `ConsentBlock` et `ConsentPreview`, `SecondaryBlock` (`type` image | text | video | button | divider ; poignée et suppression au survol), `InputLink` (bouton lien : texte + adresse).
- Stories Composants › Édition › Blocs d’une étape. Les blocs par type (NPS, échelle, liste, question ouverte…) arrivent au lot 2.

## v0.60.0 · 24/11/2026

- **TopBar** (Figma 7858:1613, D-012) : barre du haut des pages `page` et `settings` de Layout. `title` (h1), `description`, `icon`, `search` (`true` = SearchBar ⌘K), `intent` (barre IA, IntentInput compact ai), `options`, `secondaryAction`, `action`, `notifications`. Pas de sélecteur d'environnement (release 1).
- Stories Gabarits › TopBar ; les stories Layout utilisent TopBar à la place de l'en-tête provisoire.

## v0.59.0 · 24/11/2026

- **Layout** (Figma 9967:20874) : la base de toutes les pages de Told et de Told Record, `type` = `page` (Accueil, listes), `settings` (réglages), `editor` (Construire, Diffuser), `analyser` (résultats : colonne gauche facultative, colonne de 720, ou `width="full"` pour le tableau). Assemble AppLayout et EditorLayout ; les apps utilisent Layout.
- EditorLayout : `left` facultatif, `pageWidth`, colonne de lecture en pleine largeur jusqu'à sa largeur maximale.
- En-tête de l'éditeur, étape Analyser : « Partager | Extraire » à la place d'Aperçu (stories).
- Stories Gabarits › Layout (page, settings, editor, analyser).

## v0.58.2 · 24/11/2026

- Titres de groupe du menu au style choisi par Christof dans Figma : 11, Medium, casse normale (« Créer », « Analyser », « Marque »), sans espacement, gris `gray-400`.
- Menu commun : **Médias** passe dans le menu principal (groupe Marque, sous Kit de marque) et sort des réglages.

## v0.58.1 · 24/11/2026

- Titres de groupe du menu un ton plus clairs que les entrées (`content-default-placeholder`, #6c8091) et capitales espacées à 6 % : la hiérarchie se lit (les entrées sont en `content-muted`). Figma aligné.

## v0.58.0 · 24/11/2026

- **Gabarit Layout** (Figma, un seul set) : AppLayout = `type=page` et `type=settings`, EditorLayout = `editor-told`, `editor-record`, `analyser`. La version « menu avec fond » est archivée : `AppLayout menu` déconseillé, story retirée ; `AppSidebar surface` retiré (le menu est toujours transparent, menus secondaires compris).
- Titres de groupe du menu (CRÉER, ANALYSER, MARQUE…) : 11, Medium, capitales espacées, teinte `content-muted` (plus discrets que les entrées, meilleure hiérarchie). Figma aligné (style Other/Label option).
- Story Gabarits › AppSidebar › Réglages (menu secondaire) : « Retour aux projets », Organisation, Projet, Marque, IA, Mon compte, Se déconnecter.

## v0.57.0 · 24/11/2026

- **AppSidebar** (D-012, lot 1 du gabarit) : menu latéral commun à Told et Told Record, piste B validée par Christof (Accueil ; CRÉER Scénarios, Told, Told Record ; ANALYSER Résultats, Audiences ; MARQUE Kit de marque, Ressources ; en bas Réglages et Aide). Entrées passées en données (`sections`, `footer` : libellé, icône, `href`, `selected`, `tag`, action « + » `onAdd`, sous-entrées), liens branchés sur le routeur par `linkAs` (TanStack Router, Next.js). Repliable (72 de large, icônes seules, séparateurs, libellés lus), `surface` transparent | filled. `nav` nommée, `aria-current="page"`, état replié annoncé.
- Pièces : **ProjectSwitcher** (projet + organisation, `appearance` default | outline, `compact`), **AccountCard** (avatar, nom, e-mail, cloche), **NotificationBell** (pastille si non lues).
- Stories Gabarits › AppSidebar (menu commun, replié, avec fond, dans AppLayout).

## v0.56.0 · 24/11/2026

- **Réglages d'apparence Told en micro-modale** (même règle que Record) : `RadiusSettings` (4 arrondis) et `SoundSettings` (ambiances sonores + Écouter) passent en `PopoverField` + `OptionPopover`. Même API. La position du widget se pose de même côté app : `PopoverField` + `PositionPreview` + `PositionPicker`.

## v0.55.0 · 24/11/2026

- **Position libre du média** (validée par Christof) : MediaFrameSettings reçoit `mediaScale` (0,5 à 3), `onMediaScaleChange` et `onRecenter` : « Taille et place du média » (curseur) et « Recentrer ». Le cadre et la capture se glissent ensemble n'importe où dans la zone du média, ce qui dépasse est coupé. Avec `mediaScale`, `placement` (Avec marge | À droite | Dans le coin) n'est plus montré ; `placement` et `MediaCropSettings` sont déconseillés.

## v0.54.2 · 24/11/2026

- OptionPopover : largeur minimale 200 (au lieu de 220), la grille de position tient sans blanc à droite.

## v0.54.1 · 24/11/2026

- **OptionPopover** suit la largeur de son contenu (Hug, de 200 à 360) au lieu de 320 fixes : plus de blanc à droite autour d'une grille de position. `width` reste possible pour forcer une largeur.

## v0.54.0 · 24/11/2026

- **AvatarSettings** : Position et Contour (avec sa couleur) passent en `PopoverField` + micro-modale. Même API.
- **MediaFrameSettings** : Cadre en `PopoverField` avec la liste illustrée (Aucun, Mobile, Tablette, Ordinateur ; sans Ordinateur en vertical) ; Appareil et Coloris réunis dans un seul champ (« iMac · Bleu »). Position, Orientation, Ombre et zoom de la capture inchangés. Même API.

## v0.53.0 · 24/11/2026

- **PopoverField** et **OptionPopover** (Figma 9928:10883, 9928:10884) : un réglage long se résume dans un champ (aperçu + valeur + chevron, 36 de haut) qui ouvre une micro-modale de 320 à gauche du panneau. Échap, clic dehors ou Fermer la referment et rendent le focus au champ. Aperçus `PositionPreview` et `ColorPreview`.
- **Règle** : 3 choix ou moins = GroupTab ; plus de 3 choix, ou réglage long et peu modifié = PopoverField + OptionPopover, avec une liste illustrée (`FormatOptionGroup`) quand les choix se montrent mieux qu'ils ne se lisent. Le Format se change par « Changer » sur sa ligne, dans la même micro-modale.
- **Illustrations** `frame-none`, `frame-mobile`, `frame-tablet`, `frame-desktop` (cadre du média) pour ChoiceIllustration et FormatOptionGroup.
- `OptionSidebar` porte `data-option-sidebar` (repère de la micro-modale).
- Story Panneaux › OptionPopover.

## v0.52.2 · 24/11/2026

- **Chevrons au dessin standard** : en contour, `arrow-up-01`, `arrow-down-01`, `arrow-left-01` et `arrow-right-01` reprennent le dessin à branches droites des icônes `-stroke` (celui des listes déroulantes), au lieu du contour arrondi libre qui changeait d'allure selon la taille. Même correction dans Figma (variante `style=stroke` des quatre sets).

## v0.52.1 · 24/11/2026

- **Correctif macOS** : `src/components/Contrast/contrast.ts` devient `contrastMath.ts`. Sur un disque insensible à la casse (macOS, Windows), il entrait en collision avec `Contrast.tsx` : l'import `../Contrast/Contrast` tombait sur le mauvais fichier et `tsc` échouait (12 erreurs dans Record). Les noms exportés ne changent pas.
- `npm run check:case` (scripts/check-case.mjs) refuse deux fichiers d'un même dossier dont les noms ne diffèrent que par la casse ou l'extension ; le workflow Version le lance avant de publier.

## v0.52.0 · 24/11/2026

- **WidgetConsent** : sans `state`, le bloc garde lui-même la réponse : un clic sur la coche affiche « Accepté », sur la croix « Refusé » (annoncé aux lecteurs d'écran). Avec `state`, l'app reste maître, comme avant.

## v0.51.0 · 24/11/2026

- **OptionSidebar** : marges latérales de 16 (au lieu de 20 depuis la v0.47.0), sur l'en-tête, la portée, chaque OptionItem et l'en-tête contextuel. Figma OptionItem aligné (34 variantes).

## v0.50.0 · 24/11/2026

- **Réglages d'apparence** (Figma OptionCustomisation, cadre « Réglages d'apparence Told ») codés, un composant par type, à poser dans une OptionItem ouverte :
  - OverlaySettings (voile clair ou sombre, flou) ;
  - ProgressSettings (barre de progression et style) ;
  - FooterSettings (pied de page, badge Told verrouillé en offre gratuite avec la carte Marque blanche) ;
  - WidgetAvatarSettings (photo et nom) ;
  - LabelSettings (Badge | Texte) ;
  - CloseSettings (croix claire ou sombre, « Passer le tour », alerte quand il n'y a plus de sortie) ;
  - CoverSettings et WidgetLogoSettings (image à ajouter ou changer) ;
  - SoundSettings (ambiances à écouter et choisir) ;
  - RadiusSettings (4 arrondis) ;
  - NavButtonsSettings (icône et libellé des boutons droit et gauche) ;
  - ShadowSettings (intensité, opacité, couleur) ;
  - GlassSettings (ombre, lumière animée).
  Les couleurs restent ColorPicker et ToneChoice, la position PositionPicker. Story « Réglages d'apparence ».

## v0.49.0 · 24/11/2026

- **ToneChoice** reprend le style des choix du DS : c'est un OptionChoiceGroup (picto dans un carré blanc à contour, fond bleu pâle sur le choix), soleil et lune pleins. Figma ToneChoice refait avec OptionChoice.

## v0.48.0 · 24/11/2026

- **ToneChoice** (nouveau, Figma 9897:8199) : version claire ou sombre d'un élément, deux lignes avec icône encadrée, soleil (Clair) et lune (Sombre), la ligne choisie surlignée et cochée. Utilisé par ColorPicker (texte, contour glass).
- **LogoSettings** : « Version du logo » Clair | Sombre (`tone`, `onToneChange`), sous l'interrupteur et Told | Le mien ; masquée sans logo.
- Icône `moon-02` (plein et contour).

## v0.47.0 · 23/11/2026

- **OptionSidebar** plus aéré : marges latérales de 20 (au lieu de 14 à 16) sur l'en-tête, la portée, chaque OptionItem et l'en-tête contextuel. Figma OptionItem aligné (34 variantes).

## v0.46.0 · 23/11/2026

- **StartScreen / EndScreen** : `mediaSide`, le côté de l'image en style Partagé, séparé de la position du texte : à droite (par défaut) ou à gauche en slide, pour des écrans inversés ; en haut ou en bas en vertical. `textPosition` ne déplace que le texte et le logo.

## v0.45.0 · 23/11/2026

- **PositionPicker** `item="text"` : la case choisie montre deux lignes de texte de longueurs différentes, alignées à gauche, centrées ou à droite selon la colonne. Figma : `_PositionCell` item=text-left|center|right, PositionPicker item=text.
- **StartScreen / EndScreen** : `textPosition` (9 places) : le bloc texte en haut, au milieu ou en bas, aligné à gauche, au centre ou à droite (titre, description, boutons). Story « Position du texte ».

## v0.44.0 · 23/11/2026

- **SliderCapsule** : fond `Neutral/surface/muted`, le même que la piste de GroupTab (il était plus clair, en `subtle`). Figma aligné.

## v0.43.0 · 23/11/2026

- **RewardBlock** : `surface` ; en couverture slide et vertical, ses boutons (Copier, Récupérer) passent en `dark` comme ceux de ScreenActions (suite 10, point 67).

## v0.42.0 · 23/11/2026

- **InsertBar** : bouton d'ajout au contour gris et texte bleu, avec son libellé visible (« + Ajouter une slide ») entre deux traits gris, bleus au survol ; `compact` pour le « + » seul. Figma : propriétés `label` et `hasLabel`.

## v0.41.0 · 23/11/2026

- **MediaFrameSettings** : réglage **Position** (`placement`, `onPlacementChange`) : Avec marge (`inset`) | À droite, ou En bas en Annonce verticale (`edge`) | Dans le coin (`corner`). Type `MediaPlacement`.
- Figma **AnnouncementSlide** : la slide n'a plus de marge, c'est le bloc texte qui en a (40) ; nouvel axe `media` = inset | edge | corner (le média collé au bord ou dans le coin bas droit). À reprendre dans le player Record.
- Figma : **MediaCapture** (capture seule, `crop` ×1,8 sur 9 points), exposée dans MediaFrame et DeviceMockup ; MediaFrame `frame=tablet` ; `MediaHandles` publié ; ScreenActions aux libellés parlants.

## v0.40.0 · 23/11/2026

- **ColorPicker** (nouveau, Figma OptionCustomisation `type=bg-color-text-*`) : onglets Fond | Texte quand un texte est posé sur le fond (texte **Clair ou Sombre**, pas de couleur libre) ; Unie | Dégradé (deux couleurs, rotation, animation) ; zone saturation et luminosité, teinte (clavier : flèches, Maj pour aller plus vite) ; code hexa et pipette (navigateurs qui l'acceptent) ; vérification du contraste AA / AAA ; « Vos couleurs » et + ; contour glass Clair | Sombre.
- **ColorField** : la pastille ouvre le ColorPicker du DS à la place du nuancier du navigateur. Nouvelles props `swatches`, `onAddSwatch`, `textTone`, `onTextToneChange`.
- **EyebrowSettings** : avec fond, `textTone` / `onTextToneChange` (onglet Texte du sélecteur) ; `swatches`.
- **OptionItem** : une action sur la ligne (Recadrer, Déplacer, Régler) en Button `primary-outline` `xs` ; Figma `hasButton`.
- Icônes `color-picker` et `sun-03` (plein et contour).

## v0.39.0 · 23/11/2026

- **LogoSettings** simplifié, sans aperçu du logo : un interrupteur en tête. Offre gratuite : « Afficher le logo Told » toujours activé, suivi d'un i ; la carte « Marque blanche » s'ouvre en info-bulle au survol ou au focus du i, et au clic sur l'interrupteur (qui ne bouge pas ; Échap ou clic ailleurs pour fermer). Offre payante : « Afficher un logo » ; activé, Told | Le mien ; désactivé, `none`. Figma : LogoSettings, propriété `hasUpsell`.

## v0.38.0 · 23/11/2026

- **CodeInput** : à chaque nouvel `errorKey`, le message d'erreur est relu par les lecteurs d'écran (nouveau nœud `role="alert"`) et le focus revient sur la première case ; nouvelle prop `describedBy` pour relier un texte d'aide au groupe de cases.

## v0.37.0 · 23/11/2026

- **CodeInput** : code incorrect, les 6 cases passent en rouge et **secouent** légèrement (± 8 px, 400 ms, amplitude qui décroît) ; `errorKey` rejoue la secousse quand le même message revient (nouvel essai faux). Pas de secousse en mouvement réduit. Figma : CodeInput `state=error-shake`, prototype filled → error-shake → error.

## v0.36.0 · 23/11/2026

- **Écrans de début et de fin** (Figma page `🧩 Organismes / StartEndScreen ✅`), communs à tous les produits : **StartScreen**, **EndScreen** (`layout` centered | split | cover, `context` slide 960 × 540 | vertical 540 × 960 | widget 300 ; logo, média, titre, description, boutons), **ScreenActions** (1 à 3 boutons), **RewardBlock** (code promo à copier, lien cadeau, points), **Countdown** (compte à rebours), **SocialLinks** (LinkedIn, X, Facebook, Instagram, YouTube), points clés.
- **WidgetButton** `surface="dark"` : boutons lisibles sur photo ou fond sombre.
- Icônes **linkedin-01**, **new-twitter**, **facebook-01**, **instagram**, **youtube-02**, **timer-02**.

## v0.35.0 · 23/11/2026

- **CodeInput** `status="success"` + `onVerified` : animation de validation (Figma CodeInput state=success | merging | verified, CodeDigit state=success) : les cases passent au vert une par une (60 ms d'écart), glissent et se superposent au centre, puis une pastille verte avec une coche apparaît ; `onVerified` vient ~1,2 s après (0,4 s en mouvement réduit). « Code vérifié » annoncé aux lecteurs d'écran.
- Icône **gift** (plein et contour).

## v0.34.0 · 23/11/2026

- **ProUpsellCard** (Figma 9835:6785) : encart Told Pro (carte sombre, titre « Marque blanche » avec badge, phrase, ButtonGradient « Essayez Told Pro »), repris de la carte du widget Told. LogoSettings l'utilise en offre gratuite (`onUpgrade`).

## v0.33.0 · 23/11/2026

- **ChoiceField** : choix d'un réglage selon la règle des panneaux : 3 choix ou moins en texte → GroupTab, sinon ChoiceChips. Utilisé par AvatarSettings (Taille, Forme en onglets) et MediaFrameSettings (Appareil mobile, Ombre en onglets).
- **EyebrowSettings** (Figma 9832:22834) : surtitre de l'Annonce avec ou sans fond, couleur (ColorField, contraste mesuré sur le fond de la slide sans fond).
- **LogoSettings** (Figma 9832:22916) : logo en bas de la slide ; offre gratuite = logo Told imposé + encart « Voir les offres » ; offre payante = Told | Le mien (kit de marque) | Aucun.
- **OptionContextHeader** (Figma 9834:15423) : en-tête du panneau quand un élément de la slide est sélectionné.

## v0.32.0 · 23/11/2026

- **MediaFrameSettings** : `slideOrientation` (Annonce verticale : pas d'Ordinateur, tablette en portrait), `captureZoom` (zoom de la capture dans l'écran de l'appareil, ×1 à ×2), `allowedMediaFrames(orientation)`.
- Icône **tablet-01** (plein et contour).

## v0.31.0 · 23/11/2026

- **MediaFrameSettings** : cadre **Tablette** (iPad gris ou noir, Orientation Portrait | Paysage) ; iMac en 7 coloris ; réglage **Ombre** Aucune | Douce | Marquée pour les appareils photo (les photos n'ont plus d'ombre) ; rendu de l'ombre : `mediaShadows` (filtre CSS `drop-shadow` sur l'image de l'appareil).

## v0.30.0 · 23/11/2026

- **MediaFrameSettings** (Figma 9825:6304) : contenu du réglage « Cadre du média » de l'Annonce Record (OptionItem ouvert, picto `device`). Cadre Aucun | Mobile | Ordinateur (GroupTab), Appareil (Simple, Android, iPhone ; Navigateur, Portable, iMac, Écran, MacBook), Coloris pour les photos. Liste par défaut : `mediaDevices`.
- **MediaCropSettings** (Figma 9825:6305) : contenu du réglage « Cadrage du média » : Zoom ×1 à ×3 (SliderCapsule, point à ×1), Point de zoom (PositionPicker `item="media"`), lien « Réinitialiser le cadrage ».
- **PositionPicker** : `item="media"` (rectangle d'écran).

## v0.29.0 · 23/11/2026

- **PositionPicker** (Figma 9807:117400, page Options) : choix d'une position sur l'écran, générique. Places libres en points gris, la place choisie montre l'élément en plein (contour de marque), le survol le montre en pâle. `positions` 9 (3 × 3) | 5 (4 coins et bas au centre) | liste ; `item` widget | avatar ; `label` au-dessus ; groupe radio, flèches au clavier. Libellés lus : `positionLabels`.
- **AvatarSettings** (Figma 9808:3487) : contenu du réglage Avatar de l'éditeur Record (dans un `OptionItem variant="open"`) : `avatar` (emplacement pour AvatarPicker ou ChoiceChips), Position (PositionPicker 5, avatar), Taille, Forme, Contour (Aucun, Couleur, Verre clair, Verre sombre), Couleur du contour (ColorField sans contraste, visible avec « Couleur »), note « Ces réglages valent pour tous les slides. ».
- **ColorField** : libellé au style des options (Medium 11/14, Content/muted), comme Figma.

## v0.28.0 · 21/11/2026

- **Alert** (Figma 6259:87310, page Alert validée) : message dans le contenu (carte, panneau, sous un champ) : `type` brand, warning, error, success, neutral, neutral-light, neutral-dark ; `size` lg | sm ; titre, description, `actionText` + `onAction` (lien), `actions` (boutons), `onClose`. À ne pas confondre avec **Banner** (bandeau pleine largeur en haut d'une page).
- **ChannelSection `aside`** (Figma `hasBadge`) : état à droite du titre, ex. Badge « En ligne · publiée par Léa le 21 nov. » ou « Brouillon ». L'action principale de la rubrique (Publier, Mettre en pause) prend toute la largeur (`Button fullWidth`).

## v0.27.2 · 21/11/2026

- InfoCard : titre en Body/18/Semibold (comme Figma, était 16), marge gauche du texte 40 (était 24) pour équilibrer avec l'illustration, écart titre / texte 8.

## v0.27.1 · 21/11/2026

- EditorLayout : trame de points (DotGrid) de retour en Construire (`content="center"`, par défaut), fond uni en `content="page"` (Diffuser, Analyser). Décision de Christof.

## v0.27.0 · 21/11/2026

Décision de Christof : md à 36 (grille de 4, progression 28 / 36 / 44).

- **md 36** (était 34) : Button, ButtonIcon, ButtonMisc, Input, SearchBar, Select, CopyField, SocialButton, ContrastBadge.
- **GroupTab sur l'échelle** : `md` 36 (défaut, segments 28), `lg` 44 (segments 36) ; `sm` reste accepté comme ancien nom de md. Figma : variantes sm renommées md.
- ButtonTab inchangé (22 / 28 / 34) : petit élément, hors échelle.
- Story Hauteurs alignées avec GroupTab, mesurée 28 / 36 / 44.

## v0.26.0 · 21/11/2026

Demande de Christof : tous les contrôles d'une même taille à la même hauteur (essai lg 44).

- Échelle : **sm 28, md 34, lg 44** (lg était 40). Button, ButtonIcon, ButtonGradient, ButtonDropdown, Input, SearchBar, Select en lg : 44.
- Input sm et md mesuraient 30 et 36 (contour en plus) : corrigés à 28 et 34.
- CopyField : tailles `md` 34 et `lg` 44 (défaut lg ; `sm` reste accepté comme ancien nom de md). Avant : sm 32, md 40.
- Story Composants › Actions › Button › Hauteurs alignées (mesurée : 28 / 34 / 44 partout).
- Figma aligné (Button, ButtonIcon, ButtonGradient, ButtonDropdown lg 44 ; _InputBase, Input, SearchBar, Select, InputTag 28 / 34 / 44 ; CopyField md 34 / lg 44).

## v0.25.1 · 21/11/2026

- InfoCard : 680 de large au plus, 180 de haut au moins ; illustration iframe avec le smiley et le cadre jaune orangé (mustard-400, 3 px), comme Figma et la production.
- EditorLayout `content="page"` : colonne de 680 au plus (avant 760), comme Diffuser.

## v0.25.0 · 21/11/2026

Demandes de Christof.

- **InfoCard** (bandeau en tête d'un canal) : `type` link, iframe (bandeau jaune des intégrations, nouveau dans Figma), video, embed, email ; titre, description, action facultative, illustration à droite.
- **EditorLayout `content="page"`** : colonne de lecture de 760 max, en haut, écart 24 (Diffuser, réglages en cartes). Story Gabarits › EditorLayout › Diffuser (Record).
- Règle : Diffuser utilise le même gabarit que l'éditeur (menu des canaux collé à gauche, fond blanc et filet ; centre sur le canevas ; InfoCard puis Card ; pas de 3e colonne).

## v0.24.0 · 21/11/2026

Demande de Christof.

- OptionItem `control` (Figma `hasControl`) : réglage court posé directement sur la ligne (Button neutre secondary-outline md + chevron qui ouvre un DropdownMenu), sans badge de valeur ni dépliage. Ex. Durée « Auto · 3 s » : un clic de moins. Story Panneaux › OptionSidebar › Réglage sur la ligne.

## v0.23.0 · 21/11/2026

Validé par Christof le 21/11 (Diffuser de Record, options).

- Nouveaux : `Card` et `CardHeader` (ex-EditionCardHeader, en-tête commun à la plateforme), `ChannelSection` (rubrique numérotée d'une carte de canal), `OptionCard` (ex-SwitchOptionCard : fond gris fixe, picto en carré blanc, interrupteur ou contrôle à droite, contenu sous l'option active), `OptionChoiceGroup` (ex-SelectionItem : choix à picto et badge sous une option), `SelectionCardGroup` (menu à onglets avec description, canaux de Diffuser).
- Icône `download-05` (plein et contour).
- Stories : Composants › Cartes › Carte et en-tête (canal lien, canal vidéo, menu des canaux, OptionChoice).

## v0.22.1 · 21/11/2026

Décision de Christof.

- Fond à points (DotGrid) réservé aux Scénarios : `EditorLayout` n'a plus de points par défaut (`dots` déconseillée, `false`), la zone d'édition est un fond uni `--neutral-surface-canvas`.
- `--neutral-surface-pattern` passe de gray-40 à **gray-30** en clair (comme Figma).

## v0.22.0 · 21/11/2026

Validé par Christof le 21/11.

- StepList : les boutons d'ajout ne s'affichent qu'au survol de la colonne ou au clavier (`revealAdd`, `hover` par défaut, `always` pour l'ancien comportement). Concerne `StepAddThumb`, la nouvelle prop `addAfter` (barre « Ajouter une slide » après la dernière slide) et tout élément marqué `data-step-add`. Figma : StepList `state=default | hover`, StepGroup `hasAdd`.
- Story StepList alignée sur Figma : Début, slides, Fin, sans en-tête « Étapes · n » ni boutons en bas.

## v0.21.4 · 21/11/2026

Règle de Christof : sans élément de tête, même marge des deux côtés.

- ChoiceChips sans tête : 10 / 10 (avant 6 / 10).
- QuickSuggestion sans icône : 12 / 12 (avant 10 / 12).
- Tag sans icône : 12 / 12 comme dans Figma (avant 8 / 12).
- Règle ajoutée au guide développeur.

## v0.21.3 · 21/11/2026

- `FormatOptionGroup` rangé avec OptionItem (dossier OptionSidebar, story Panneaux › OptionSidebar › FormatOption), comme dans Figma (page OptionContent). Import inchangé depuis le paquet.

## v0.21.2 · 21/11/2026

Validé par Christof le 21/11.

- Tooltip : repère plein de 8 (avant 12 cerclé de blanc), 4 px d'air entre le repère et l'élément visé.

## v0.21.1 · 21/11/2026

Validé par Christof le 21/11.

- Libellé au-dessus des onglets (`GroupTab label`) : Medium 11/14, écart 4 avec les onglets (avant 12 px regular, écart 6).
- Nouvelle classe `.text-label-option` (Figma : style `Other/Label option`) pour tout libellé de réglage dans un panneau Options.

## v0.21.0 · 21/11/2026

Validé par Christof le 21/11.

- **FormatOptionGroup** (nouveau, FormatOption) : choix du format dans le panneau Options. Lignes compactes : illustration 64 × 44, titre, phrase, coche ronde ; la ligne choisie (fond bleu pâle, contour bleu) porte ses réglages (`settings`, ex. Orientation en GroupTab avec `label`). Groupe radio, flèches au clavier.
- **ChoiceIllustration** : trois illustrations des formats Told Record, `demo`, `announcement`, `inapp`.
- **StepGroup** : la pastille ne porte plus que le numéro (« 1 », lu « Slide 1 » ; `badgeLabel` pour changer le mot), le chevron passe à droite : plus de place pour le titre.

## v0.20.0 · 21/11/2026

- **AvatarGroup / PresenceAvatar** (D-026) : `id` / `personId` (teinte stable par personne, la même partout), `idle` (présent mais inactif : avatar estompé, « inactif » lu par les lecteurs d'écran).

## v0.19.0 · 21/11/2026

D-020 terminé (Figma validé le 21/11).

- **StepThumb** : `multiSelected` (sélection multiple : fond bleu pâle, contour fin, coche bleue en haut à gauche ; `selected` reste l'étape en cours), `drop="before" | "after"` (ligne de dépôt pendant un glisser), `dragging` (vignette glissée estompée).
- **StepDropLine** (nouveau, _StepDropLine) : ligne bleue verticale avec deux pastilles.
- **InsertBar** : `label` (ex. « Insérer une slide » entre deux slides) ; `dropTarget` pendant un glisser.
- Story « Sélection multiple et glisser ».

## v0.18.0 · 21/11/2026

- **GroupTab** : `label` (libellé en petit au-dessus, comme les panneaux de Figma, relié par `aria-labelledby`) et `fullWidth` (vrai par défaut avec `label`) : le contrôle prend toute la largeur du panneau. Règle des panneaux d'options (Taille, Forme…).

## v0.17.0 · 21/11/2026

- **Filtres** (page Filter ✅, 19/11) : `FilterBar` (page ou flottante, puces qui passent à la ligne, « + Filtre », Effacer en rouge, Enregistrer la vue), `FilterChip` (champ, opérateur, valeur ; texte ou avec icône ; ouverte ; incomplète en pointillés ; croix), `FilterLogic` (Et / Ou), `FilterMenu` (recherche, types par famille ou suggestions, flèches, Entrée, Échap, raccourci F affiché).

## v0.16.0 · 21/11/2026

- **Icônes pleines par défaut** (règle de Christof) : `Icon` passe en `variant="solid"` par défaut. Le contour ne reste qu'au repos dans les menus (NavButtonItem, entrées de DropdownMenu). ButtonTab, TextTab, GroupTab et FloatingToolbar sont toujours en plein. Une icône posée sans `variant` dans une app passe donc en plein. Les chevrons (`arrow-*-01`) restent en trait par défaut, comme dans Figma.

## v0.15.0 · 21/11/2026

Pièces de l'en-tête de l'éditeur (EditorHeaderRecord / EditorHeaderTold).

- **ButtonEditionMenu** (nouveau, 1018:49167) : bouton du menu de l'éditeur, logo Told mini + chevron, blanc 5 % et filet 10 %, `open`.
- **EditorSteps** (nouveau) : Construire › Diffuser › Analyser au centre de l'en-tête ; icône pleine sur l'étape en cours ; point vert (en ligne) ou rouge (brouillon) sur Diffuser ; Analyser désactivé tant que rien n'est publié.
- **ButtonTab** : `color="inverse"` (en-tête sombre : texte blanc, sélection blanc 12 %), `dot` + `dotLabel` (point d'état).
- **EditorHeader** : avec `center`, trois colonnes et centre vraiment centré ; sous-navigation de 44 (au lieu de 54). Stories « V1 · brouillon » et « V1 · en ligne » conformes à Figma.

## v0.14.0 · 20/11/2026

Demandes de Told Record D-016 à D-018, D-020 (en partie) et D-021.

- **OptionItem** (D-021) : collaboration avec `holder` (« Léa modifie ce réglage », texte bleu et point) et `conflict` (point orange, `conflictLabel` lu) ; `toggle.disabled` ; titre de section en `h3` (`headingLevel`, `false` pour aucun) ; `labelId` (id du libellé, pour `aria-labelledby` des champs) ; le chevron replie aussi au clic ; l'aide `info` devient un bouton focalisable.
- **ChoiceChips** (D-021) : `disabled` pour le groupe et par option, `title` par option (aide lue), `aria-labelledby`, flèches, Début et Fin au clavier avec un seul arrêt de tabulation.
- **Button / ButtonIcon en lien** (D-016) : tous les attributs d'ancre sont transmis (`target`, `rel`, `download`, `data-*`…) ; `rel="noopener noreferrer"` par défaut avec `target="_blank"` ; `disabled` rend le lien inactif.
- **DropdownMenu** (D-017) : `kind="menu"` pour un menu d'actions (`role="menu"`, entrées `menuitem`, flèches, Début, Fin, Échap avec `onEscape`, `autoFocus`) ; entrée désactivée focalisable avec sa raison (`title`) ; liens avec `target`, `rel`, `title`. `kind="listbox"` reste le défaut (Select).
- **SliderCapsule** (D-018) : un clic sur la piste place la valeur ; le repère de valeur par défaut est une cible de 16 joignable au clavier.
- **StepThumb / StepGroup** (D-020, en partie) : StepThumb transmet ses attributs au bouton (`draggable`, événements de glisser, `onKeyDown`, `data-*`) et accepte `preview` (vignette d'un intertitre) ; StepGroup peut être contrôlé (`expanded`, `onExpandedChange`). Sélection multiple et « + » d'insertion : à dessiner dans Figma d'abord.

## v0.13.2 · 20/11/2026

- `OptionPanel` et `OptionPanelItem` (anciens noms, déconseillés) sont exportés comme de vrais exports et plus comme alias, pour que l'outil de correspondance de Told Record (`ds:sync`) les reconnaisse.

## v0.13.1 · 20/11/2026

- **Jetons de l'avatar Told Record** (RecordAvatar, Figma) : `--component-record-avatar-frame`, `--component-record-avatar-media`, `--component-record-avatar-border`, avec les trois modes d'arrondi par `data-radius` (default = carré arrondi 24, roundy = rond, sharp = carré).
- Le lecteur public de Told Record reste dans le dépôt Record (paquet autonome) : l'Annonce et l'avatar y sont décrits par la demande D-015 (claude/V3-demandes-ds-record.md).

## v0.13.0 · 20/11/2026

- **OptionItem et OptionSidebar deviennent les vrais noms** : dossier `src/components/OptionSidebar/`, page Storybook « Panneaux/OptionSidebar », types `OptionItemProps` et `OptionSidebarProps`. `OptionPanel` et `OptionPanelItem` restent exportés comme anciens noms (déconseillés) : rien ne casse.
- Catalogue, guide développeur et NOMMAGE à jour.

## v0.12.2 · 20/11/2026

- **Noms alignés entre Figma et le code** (docs/NOMMAGE.md § 1 et 2) : Figma reprend les noms du code, plus clairs pour un développeur ou une IA. Select (ex-DropdownField), Modal (ex-ModalBase), Tag, Flag, Logo, ProgressSteps, TourStep, TourBubble, TourWelcome, LinkSurvey, NpsAnswer, ScaleAnswer ; EditorHeaderTold et EditorHeaderRecord dans Figma pour le gabarit EditorHeader. Utiliser OptionItem et OptionSidebar dans le nouveau code. Aucun changement d'API : les anciens alias restent exportés.
- Règle de nommage d'un nouveau composant précisée (mot le plus courant chez les développeurs, pas de suffixe Base, pas d'année, pas de français).
- Catalogue Figma regénéré avec les nouveaux noms.

## v0.12.1 · 20/11/2026

- **Breadcrumb** : la prop `status` revient, marquée déconseillée. Told Record s'en sert pour la lecture seule, la publication et l'état de sauvegarde ; la retirer cassait l'éditeur. Le badge reste retiré de Figma.

## v0.12.0 · 20/11/2026

Composants validés dans Figma le 20/11 et demandes de Told Record (D-00X).

- **Nouveaux** : `SliderCapsule` (D-010 : libellé, barre, valeur en case, point de valeur par défaut cliquable, plage), `ChoiceChips` (D-008 : pastilles à icône, couleur, vignette, avatar + Écouter, glyphe « Aa »), `CommentCard` (open, unread, resolved), `CommentPin`, `CommentComposer`, `Mention`, `CheckList` + `CheckRow`, `EmptyState` (D-013, illustration en emplacement), `EditorLayout` (gabarit d'éditeur), `StepAddThumb` (vignette « + »).
- **OptionItem / OptionPanelItem** (D-009) : `variant` row | collapsible | open, `onAction` (lien d'action), `toggle` (interrupteur), `info` ; icône facultative.
- **StepList** : sections `intro` (Début) et `end` (Fin) ; en-tête facultatif.
- **Breadcrumb** : prop `status` supprimée (badge retiré de Figma) ; `titleLabel`, `titleMaxLength` ; **EditableTitle** `inputLabel` ; le titre rétrécit (D-003).
- **Button / ButtonIcon** : `href` + `linkAs` (D-006). **DropdownItem** : `href`, `linkAs`, `disabled` (D-007).
- **Checkbox, Radio, Switch** : le vrai champ couvre tout le contrôle (D-004). **NavButtonItem** : fond sélectionné visible (D-005). **EditorHeader** : grille `minmax(0, 1fr) auto auto` (D-002).
- **ProgressSteps** : `theme="dark"` (barre blanche sur fond couleur).
- **Jetons** : `--neutral-border-divider` (nouveau) ; `--neutral-surface-canvas` gray-10, `--neutral-surface-pattern` gray-40.
- docs/NOMMAGE.md et catalogue à jour.

## v0.11.0 · 20/11/2026

- **OptionItem** et **OptionSidebar** : nouveaux noms exportés (alias de `OptionPanelItem` et `OptionPanel`), suite à la fusion Figma du 20/11 (PanelSection et OptionPanelItem deviennent OptionItem ; OptionPanel et StepOptionsPanel deviennent OptionSidebar). Les anciens noms restent exportés.
- docs/NOMMAGE.md à jour.

## v0.10.2 · 20/11/2026

- **docs/NOMMAGE.md** mis à jour : ajouts Figma du 19 et 20/11 pas encore codés (EditorLayout, FormatModal, ZoomSlider, StepThumbMenu, AnnouncementSlide, MediaFrame, _SlideHeader, AnnouncementBlock…), propriétés changées (StepList, StepThumb, PanelHeader, PanelSection, ProgressBarWidget, EditionNavRecord), proposition OptionItem / OptionSidebar, jetons du canevas. Aucun changement de code.

## v0.10.1 · 19/11/2026

- **docs/NOMMAGE.md** : correspondance des noms Figma, code et Told Record, des propriétés, doublons à régler.
- **Alias** des noms Figma : `ModalBase` (Modal), `DropdownField` (Select), `FlagCountry` (Flag), `TourItemBase` (TourStep), `ProgressBarWidget` (ProgressSteps).

## v0.10.0 · 19/11/2026

- **AiTag** (étiquette « IA » violette, xs 16 sur les vignettes, sm 20 à côté d'un titre) et **AiNotice** (bandeau violet : `review` à relire, `generating` l'IA travaille, `done` résultat ; un ou deux liens d'action).
- **ButtonGroup** : boutons accolés (Partager + Aperçu), seuls les coins extérieurs arrondis ; `appearance` outline (contour commun) ou inverse (blanc 12 % sur en-tête sombre).
- **StepThumb**, **StepGroup**, **StepList** : colonne Étapes de l'éditeur Told Record. Vignette 16:10 dans un cadre blanc à bordure (numéro, point « À compléter », étiquette IA, présence, menu au survol, état vide), slide repliable avec pastille et nombre d'étapes, colonne avec en-tête « Étapes · n », lien orange et pied d'actions.
- **Icône** `share-03` (partage de média : plateau et flèche vers le haut).

## v0.9.1 · 19/11/2026

- **Icon** : contour plus épais. Le trait fait maintenant **1,5 px à l'écran** aux petites tailles (14, 16, 20), au lieu de 1,25 px, et 1,75 sur la grille de 24 au-delà. Rien à changer dans le code qui utilise `Icon`.

## v0.9.0 · 19/11/2026

Composants validés dans Figma pour Told Record (page d'audit), codés d'après les pages Figma :
- **Button** : `color="ai"` (action IA : contour en dégradé violet → bleu, texte et étoile violets) et `color="rec"` (démarrer un enregistrement : rouge, point blanc). Pour ces deux couleurs, `variant` est ignoré.
- **Badge** : `dot` (point de la couleur du texte) et `secondDot` (second point orange, « Publiée · modifiée »).
- **GroupTab** : `count` sur chaque segment. **Input** et **TextArea** : `counter` à droite du libellé (« 94 / 280 ») et `warning` quand la longueur conseillée est dépassée.
- **Modal** : croix neutre à fond léger (`subtle`), option `centered`. Nouveau **ConfirmModal** : titre et description centrés, Annuler en neutre tertiaire, bouton rouge si `danger`, croix et illustration en option.
- **Banner** : bandeau pleine largeur (brand, warning, error, success, neutral), lien d'action et croix en option.
- **ColorField**, **ContrastBadge**, **ContrastMenu** : champ couleur avec contrôle de contraste AA ou AAA et « Corriger la couleur » (même teinte, clarté ajustée), annulable. Fonctions exportées : `contrastRatio`, `fixContrast`, `formatRatio`, `passes`.
- **CopyField** (lien à copier, sm 32 ou md 40) et **CodeBlock** (code d'intégration coloré, « Copier le code » → « Copié »). Jetons `--neutral-surface-code` et `--neutral-border-code`.
- **Breadcrumb** et **EditableTitle** : fil d'Ariane avec retour, titre renommable sur place et statut ; `theme="dark"` pour l'en-tête de l'éditeur.
- **FloatingToolbar**, **ToolbarItem**, **ToolbarDivider** : barre d'outils flottante, clair ou sombre, outil actif en couleur de marque.
- **AvatarGroup** et **PresenceAvatar** : pile de présence, « +N », liseré clair ou sombre. Jetons `--presence-*` (8 teintes) et `presenceColorFor(id)` pour garder la même couleur à une personne.
- **IntentInput**, **PromptChip**, **QuickSuggestion**, **IntentPanel** : champ de consigne IA (Entrée envoie, micro, réglages), suggestions rapides en violet, bandeau avec l'action « Enregistrer ».
- **ChoicePicker**, **ChoiceThumb**, **ChoiceIllustration** : choix visuel par vignettes illustrées (ratios, formats) et aperçu réel dessous.
- **EditorHeader**, **EditorSaveState**, **EditorChanges** : en-tête sombre de l'éditeur Record (fil d'Ariane, présence, relecture, partage, aperçu, publier, sous-navigation et état).

## v0.8.3 · 19/11/2026

- **Bordure grise plus contrastée** : `--neutral-border-default` (et ses équivalents inverses) passe du gris 40 (#e8ecf0) au gris 50 (#dfe5ea). Tous les champs, cartes, boutons à contour et séparateurs qui utilisent cette bordure gagnent un peu de contraste. Le survol reste au gris 100.

## v0.8.2 · 19/11/2026

- **Typo** : Figtree passe en police variable (`@fontsource-variable/figtree`, famille `Figtree Variable`). Le medium passe de 500 à **550** (`--font-weight-medium`), comme les styles Body Medium dans Figma. Si votre projet charge Figtree lui-même (Google Fonts), demandez la plage `wght@300..900` au lieu des graisses fixes, sinon 550 s’affiche en 500 ou 600.
- **NavButtonItem** : icônes du menu de 14 à 16 (icône de gauche et chevron).

## v0.8.1 · 19/11/2026

- **Icon** : contour épaissi aux petites tailles. Le trait reste à 1,25 px à l’écran quelle que soit la taille (16 et 20 dans le menu ne sont plus trop fins). Rien à changer dans le code qui utilise `Icon`.
- **Jeton** `--brand-surface-tint` : fond teinté de marque (bleu clair en mode clair, bleu transparent en sombre), utilisé pour l’initiale du sélecteur de projet.

## v0.8.0 · 18/11/2026

Composants codés d’après les pages Figma validées :
- **Auth** : `CodeInput` (6 cases, collage du code, compte à rebours de renvoi, erreur), `PasswordStrength` (4 niveaux et règles), `DividerLabel` (« ou »), `SocialButton` (Google, Microsoft), `AuthPanel` (colonne de marque, 4 thèmes).
- **Product Tour** : `TourStep` (étape widget ou modale, image à gauche, droite, haut, bas ; en-tête avatar ou progression ; croix dans l’en-tête ; encadré et bouton d’action), `TourBubble` (bulle ancrée, flèche en 8 positions), `TourWelcome` (modale d’accueil minimal, extend, resume avec sommaire). Couleur du client par `color`, texte blanc ou noir par `tone`.
- **Survey** : `LinkSurvey` (capsule, pleine page, mobile ; styles white, light, dark, glass-dark ; contenu qui défile entre l’en-tête et le pied), `ScaleAnswer` (étoiles, chiffres, émotions, météo) et `NpsAnswer` à trois tailles : `sm` widget, `md` capsule, `lg` pleine page.
- **OptionContent** : `OptionToggle` (détail activable : libellé, interrupteur, réglages), `FormatCard`, `LogicRule` (si / sinon).
- **Languages** : `TranslationTable` (colonnes fixes Élément et langue par défaut, autres langues qui défilent, cases à traduire et en cours), `LanguageItem`.

## v0.7.0 · 18/11/2026

- **AppLayout** (page Figma `📐 Templates / AppLayout` validée ✅) : gabarit de l’application en deux versions, `menu="transparent"` (menu sur le fond de page, contenu en carte blanche) ou `menu="filled"` (menu en bloc avec fond et ombre intérieure, contenu posé sur fond blanc). Un seul en-tête par écran (TopBar). Menu de 264 de large.
- Pages Figma validées depuis la v0.6.1 (à coder ensuite) : Survey, ProductTour, OptionContent, Auth, AppLayout.
- Rangement Figma : Displayer devient Email ; pièces communes du widget, de la Survey et du tour dans la page Widget ; DropdownMenu regroupe les listes et le menu « … » ; filtres renommés et traduits.

## v0.6.1 · 18/11/2026

- **Correction Next.js** (proposée par Jonathan) : les couleurs du `Badge` sont rattachées à la classe `.badge`. Next refusait le fichier (« Selector is not pure ») et bloquait la construction de tout projet qui importe le design system. Rendu inchangé.

## v0.6.0 · 18/11/2026

- **Nouveaux composants** (pages Figma validées ✅) :
  - `ProgressBar` (avancement de 0 à 100, sm ou lg, horizontal ou vertical), `ProgressSteps` (étapes du widget ou d'un tour, multi ou single), `Loader` (3 styles, 7 tailles, « Chargement… »), `SkeletonLine` et `SkeletonCard`.
  - `NotificationCenter` (panneau de 400, onglets Toutes et Non lues, groupes par période, Tout marquer comme lu, réglages) et `NotificationItem` (non lue, lue, survol).
- Catalogue : ProgressBar validé ✅ ; nouvelles pages Figma **ProductTour** et **Survey** (composants sortis de Displayer).
- Guide développeur : `docs/GUIDE-DEVELOPPEUR.md`.

## v0.5.1 · 18/11/2026

- **Select** validé dans Figma (DropdownField ✅) : chevron sans fond rond, hauteurs alignées sur Input et Button (28, 34, 40). Le code avait déjà ce rendu ; catalogue et documentation mis à jour.
- Documentation Figma du Button mise à jour (cinq types, tailles compactes, jetons de secondary-outline).

## v0.5.0 · 18/11/2026

- **Button** : le type `secondary` devient `primary-outline` (contour de la couleur, rendu inchangé ; `secondary` reste accepté). Nouveau type **`secondary-outline`** : contour gris clair comme les champs, texte de la couleur, pour une action secondaire qui doit moins attirer l'œil. Jetons `Button/ButtonSecondaryOutline/border/default` et `/hover`.

## v0.4.0 · 18/11/2026

- **Nouveaux composants** (pages Figma pas encore validées ✅, l'API peut bouger) :
  - Panneau d'options : `OptionPanel`, `OptionPanelItem` (option repliable avec picto, valeur, Pro, obligatoire), `PanelHeader` (picto, titre, description, « Changer de type », retour, menu).
  - `Select` (champ à liste, mêmes hauteurs que Input, clavier), `DropdownMenu`, `DropdownItem`.
  - `Modal` (fenêtre 500, en-tête, contenu, pied, filets en option, Échap et clic sur le voile ferment).
  - `Badge` (9 couleurs × subtle, outline, fill × xs à lg) et `Tag` (libellé, valeur, croix).
  - `Avatar` (initiales, icône, photo, logo, 12 à 60).
- `NavButtonItem` : version lien avec `href` (et `linkAs` pour le `Link` de Next ou React Router).
- **Icônes** : shield-01, film-01, puzzle, crop, search-add (zoom), subtitle, camera-01, repeat, screen-rotation (plein et contour).
- **Pictos de couleur** : crop, blur, capture, tooltip, zoom, orientation, loop, brand-kit (plein et teinté).
- Jetons ajoutés : Badge, Dropdown, SelectionBox.

## v0.3.0 · 17/11/2026

- **Densité compacte** (change l'apparence) : texte courant 14 → 13 px (interligne 18), 16 → 15 px ; contrôles plus bas, lg 40, md 34, sm 28, xs 22 (boutons, champs, onglets, entrées de menu) ; marges et icônes réduites dans les mêmes proportions. Le widget visiteur ne change pas.
- **Icônes** : contour par défaut, plein avec `variant="solid"` (état actif). Les entrées de menu et onglets sélectionnés passent en plein tout seuls.
- **Nouveau** : `IconBoxedColor` (85 pictos de couleur, `appearance` filled | subtle, tailles 24 / 32 / 40).
- Interrupteur recalé (pastille centrée, 3 px de retrait).
- Licence MIT.

## v0.2.0 · 17/11/2026

- Première version de la densité compacte (remplacée par v0.3.0).

## v0.1.0 · 16/11/2026

- Jetons (couleurs clair / sombre, typographie, espacements, rayons, ombres), 156 icônes, catalogue Figma.
- Composants : Button, ButtonIcon, ButtonGradient, ButtonDropdown, ButtonLink, Checkbox, Radio, Switch, Kbd, Divider, Tooltip, Toast, TextTab, ButtonTab, GroupTab, Input, SearchBar, TextArea, Pagination, NavButtonItem, Logo, Flag, FileUploader, GettingStarted, ModuleCard, Widget, AddBlockModal, Calendar, UserStory.
