// Macros LaTeX utilisées par KaTeX dans tout le contenu (cours, leçons, articles).
//
// C'EST LE SEUL FICHIER À MODIFIER POUR AJOUTER DES RACCOURCIS.
// Clé   = commande telle qu'elle s'écrit dans le contenu, ex. "\b".
// Valeur = développement KaTeX, ex. "\mathbb". "#1", "#2"… = arguments.
//
// Exemples :
//   "\b": "\\mathbb"            -> \(\b{R}\) donne \(\mathbb{R}\)
//   "\pr": "\\left({#1}\\right)" -> \(\pr{x+2}\) donne \(\left(x+2\right)\)
//   "\norm": "\\left\\lVert{#1}\\right\\rVert"
//
// Attention : chaque antislash doit être doublé ("\\" dans le code = "\" réel).
window.KATEX_MACROS = {
  "\\so": "\\Longrightarrow",
  "\\rm": "\\mathrm",
  "\\b": "\\mathbb",
  "\\bb": "\\mathbb",
  "\\sc": "\\mathscr{#1}",
  "\\ob": "\\overbrace",
  "\\ub": "\\underbrace",
  "\\ul": "\\underline",
  "\\rl": "\\rightarrow",
  "\\lr": "\\longrightarrow",
  "\\pr": "\\left({#1}\\right)",
  "\\deg": "^\\circ",
  "\\lrl": "\\longleftrightarrow",
  "\\iff": "\\Longleftrightarrow",
  "\\bar": "\\overline",
  "\\ang": "\\widehat",
  "\\vect": "\\overrightarrow",
  "\\para": "\\parallel",
};
