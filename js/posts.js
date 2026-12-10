/* Community post storage, shared by the board and the dashboard. */
import { KEYS } from './config.js';
import { store } from './utils.js';
import { seedPosts } from '../data/demo-data.js';

export function getPosts() {
  let posts = store.get(KEYS.posts);
  if (!Array.isArray(posts)) {
    posts = seedPosts.map(({ ago, ...p }) => ({ ...p, sample: true, created: Date.now() - ago * 3600e3 }));
    store.set(KEYS.posts, posts);
  }
  posts.forEach((p) => { if (p.sample && p.image) p.image = seedPosts.find((s) => s.id === p.id)?.image; });
  return posts.sort((a, b) => b.created - a.created);
}

export const savePosts = (posts) => store.set(KEYS.posts, posts);
