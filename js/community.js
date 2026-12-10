import { user } from './navigation.js';
import { $, h, icon, avatar, toast, openModal, empty, relativeTime, matches, chipFilter, fillSelect } from './utils.js';
import { userState, toggleIn } from './auth.js';
import { POST_CATEGORIES } from '../data/demo-data.js';
import { getPosts, savePosts } from './posts.js';

const filters = { q: '', category: '' };
const openThreads = new Set();
let attachment = null;

/* Re-read before writing so changes made in another tab are not overwritten. */
function update(id, change) {
  const posts = getPosts();
  const post = posts.find((p) => p.id === id);
  if (post) change(post);
  return savePosts(posts);
}

function commentSection(post) {
  const input = h('input', { class: 'input', id: `c-${post.id}`, maxlength: '300', placeholder: 'Write a kind reply…', autocomplete: 'off' });
  return h('div', { class: 'comments', id: `thread-${post.id}` },
    post.comments.map((c) => h('div', { class: 'comment' }, avatar(c.name, 'avatar-sm'), h('div', {}, h('b', {}, c.name), c.text))),
    post.comments.length ? null : h('p', { class: 'small muted' }, 'No comments yet. Start the conversation.'),
    h('form', {
      class: 'comment-form',
      onsubmit: (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) { input.focus(); return; }
        if (!update(post.id, (p) => p.comments.push({ name: user.name, text, created: Date.now() }))) return;
        render();
        document.getElementById(`c-${post.id}`)?.focus();
      },
    }, h('label', { class: 'sr-only', for: `c-${post.id}` }, 'Add a comment'), input, h('button', { class: 'btn btn-primary btn-sm', type: 'submit' }, 'Reply')));
}

function postCard(post) {
  const liked = userState().likes.includes(post.id);
  const open = openThreads.has(post.id);
  const mine = post.author === user.email;
  return h('article', { class: 'card post' },
    h('div', { class: 'post-head' }, avatar(post.name),
      h('div', { class: 'grow' }, h('h4', {}, post.name), h('p', { class: 'meta' }, h('span', {}, post.location), h('span', {}, h('time', { datetime: new Date(post.created).toISOString() }, relativeTime(post.created))))),
      h('span', { class: 'tag' }, post.category),
      post.sample ? h('span', { class: 'tag tag-sample' }, 'Sample') : null,
      mine ? h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Delete your post', onclick: () => confirmDelete(post.id) }, icon('fa-trash-can', 'regular')) : null),
    h('p', { class: 'post-text' }, post.text),
    // Only bundled photos or locally resized JPEG data are ever used as an image source.
    /^(assets\/images\/|data:image\/jpeg;base64,)/.test(post.image || '') ? h('img', { class: 'post-img', src: post.image, alt: `Photo shared by ${post.name}`, loading: 'lazy' }) : null,
    h('div', { class: 'post-actions' },
      h('button', {
        class: 'btn btn-outline btn-sm', type: 'button', id: `like-${post.id}`, 'aria-pressed': String(liked), 'aria-label': `${liked ? 'Unlike' : 'Like'} post by ${post.name}`,
        onclick: () => { toggleIn('likes', post.id); render(); document.getElementById(`like-${post.id}`)?.focus(); },
      }, icon('fa-heart', liked ? 'solid' : 'regular'), String(post.likes + (liked ? 1 : 0))),
      h('button', {
        class: 'btn btn-outline btn-sm', type: 'button', id: `toggle-${post.id}`, 'aria-expanded': String(open), 'aria-controls': `thread-${post.id}`,
        onclick: () => { open ? openThreads.delete(post.id) : openThreads.add(post.id); render(); document.getElementById(`toggle-${post.id}`)?.focus(); },
      }, icon('fa-comment', 'regular'), `${post.comments.length} comment${post.comments.length === 1 ? '' : 's'}`)),
    open ? commentSection(post) : null);
}

function confirmDelete(id) {
  const modal = openModal({
    title: 'Delete this post?',
    body: [h('p', {}, 'Your post and its comments will be removed from this device.')],
    actions: [h('button', { class: 'btn btn-danger', type: 'button', onclick: () => { savePosts(getPosts().filter((p) => p.id !== id)); modal.close(); render(); toast('Post deleted'); } }, 'Delete post')],
  });
}

function render() {
  const list = getPosts().filter((p) => (!filters.category || p.category === filters.category)
    && matches(filters.q, p.name, p.text, p.category, p.location, p.comments.map((c) => c.text)));
  $('#feed').replaceChildren(...(list.length ? list.map(postCard) : [empty('fa-comments', 'Nothing here yet', filters.q ? 'No posts match your search.' : 'Be the first to post in this category.')]));
}

/* Shrinks an uploaded photo so it fits comfortably in localStorage. */
async function resize(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 900 / Math.max(bitmap.width, bitmap.height));
  const canvas = h('canvas', { width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale) });
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

function setAttachment(data) {
  attachment = data;
  $('#preview').hidden = !data;
  if (data) $('#preview img').src = data;
  else $('#photo').value = '';
}

// Signed-out visitors are being redirected to log in, so there is nothing to build.
if (user) {
  $('#me').replaceWith(avatar(user.name));
  fillSelect($('#category'), POST_CATEGORIES, 'Choose a category');
  chipFilter($('#categories'), POST_CATEGORIES, (v) => { filters.category = v; render(); }, 'All posts');
  $('#search').addEventListener('input', (e) => { filters.q = e.target.value; render(); });
  $('#add-photo').addEventListener('click', () => $('#photo').click());
  $('#remove-photo').addEventListener('click', () => setAttachment(null));
  $('#photo').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      if (!file.type.startsWith('image/')) throw new Error('type');
      setAttachment(await resize(file));
    } catch {
      setAttachment(null);
      toast('That file could not be read as an image.', 'fa-triangle-exclamation');
    }
  });

  $('#composer').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('#text').value.trim();
    const category = $('#category').value;
    const error = !text ? 'Write something before posting.' : !category ? 'Choose a category for your post.' : '';
    $('#post-error').textContent = error;
    if (error) { (!text ? $('#text') : $('#category')).focus(); return; }
    const post = {
      id: `u${Date.now()}`, author: user.email, name: user.name,
      location: [user.prefs.showCity ? user.city : '', user.country].filter(Boolean).join(', '),
      category, text, image: attachment, likes: 0, comments: [], created: Date.now(),
    };
    if (!savePosts([post, ...getPosts()])) return;
    e.target.reset();
    setAttachment(null);
    filters.q = ''; filters.category = ''; $('#search').value = '';
    $('#categories .chip').click();
    toast('Posted to the community board');
  });

  render();
  if (location.hash === '#new-post') $('#text').focus();
  addEventListener('storage', render);
}
