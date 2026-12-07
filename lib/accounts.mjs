// Participant commun à tous les exercices de la base (même format que l'item 381 de la base commune) :
//   classe artinq:Participant, sans modèle, dcterms:title « identifiant - service »,
//   foaf:account = identifiant de connexion, foaf:accountServiceHomepage = service de connexion.
// Les noms de service doivent être les mêmes dans tous les exercices pour retrouver la même personne.
export const SERVICE = { github: 'GitHub', google: 'Google', cas: 'CAS paris 8' };
export const SERVICE_TITLE = { github: 'GitHub', google: 'Google', cas: 'CAS Paris 8' };

// Comptes autorisés à mettre à jour la fiche de l'exercice 1 et ses questions (titres, consigne, liens, traductions)
export const authors = () => (process.env.EX1_AUTHORS || 'github:AntoineJarnoux')
  .split(',').map(s => s.trim().toLowerCase()).filter(Boolean);

const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
const texts = (d, term) => (d[term] || []).map(v => v && v['@value']).filter(v => v !== undefined && v !== null).map(String);

// Identifiants de connexion de la personne : l'identifiant, et pour Google aussi l'e-mail vérifié
// (certains exercices mettent l'e-mail dans foaf:account, d'autres le numéro du compte)
export const accountsOf = user => [user.id, user.email].filter(Boolean).map(String);

// L'item (lu dans la base) est-il le participant de cette personne, quel que soit le format qui l'a créé ?
//   - format commun (item 381) : foaf:account + foaf:accountServiceHomepage
//   - ancien format de l'exercice 1 : artinq:fournisseur + artinq:identifiant
//   - format de l'exercice 5 : artinq:compteGithub (connexion GitHub)
export function isMe(item, user, participantClassId) {
  const cls = item && item['o:resource_class'] && item['o:resource_class']['o:id'];
  if (cls !== participantClassId) return false;
  const ids = accountsOf(user);
  const acc = texts(item, 'foaf:account'), svc = texts(item, 'foaf:accountServiceHomepage');
  if (acc.some(a => ids.some(i => same(a, i))) && svc.some(s => same(s, SERVICE[user.p] || ''))) return true;
  if (texts(item, 'artinq:fournisseur').some(f => same(f, user.p)) && texts(item, 'artinq:identifiant').some(i => same(i, user.id))) return true;
  if (user.p === 'github' && texts(item, 'artinq:compteGithub').some(g => same(g, user.id))) return true;
  return false;
}
