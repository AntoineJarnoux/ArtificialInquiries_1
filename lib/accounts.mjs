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

// L'item (lu dans la base) est-il le participant de cette personne ?
export function isMe(item, user, participantClassId) {
  const cls = item && item['o:resource_class'] && item['o:resource_class']['o:id'];
  if (cls !== participantClassId) return false;
  const acc = texts(item, 'foaf:account'), svc = texts(item, 'foaf:accountServiceHomepage');
  return acc.some(a => same(a, user.id)) && svc.some(s => same(s, SERVICE[user.p] || ''));
}
