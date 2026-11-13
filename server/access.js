// Who may read what. Used by the reader, practice cards, notes and the PDF export, so every feature shares one rule set.
const catalog = require('./catalog');
const { entitlementsOf } = require('./auth');

// Chapter access: free items need a login; paid items expose only the first chapter as a public preview;
// everything else needs a matching entitlement. Pass `ent` when checking many chapters for the same user.
function chapterAccess(user, item, chapterIndex, ent) {
  if (item.free) return user ? 'granted' : 'login';
  if (user && catalog.hasAccess(ent || entitlementsOf(user.id), item)) return 'granted';
  // Lessons in a free course module only need a login.
  if (item.chapters[chapterIndex]?.free) return user ? 'granted' : 'login';
  return chapterIndex === 0 ? 'preview' : 'locked';
}

// The chapter text is sent to this user (full access or the public preview).
const canRead = (access) => access === 'granted' || access === 'preview';

module.exports = { chapterAccess, canRead };
