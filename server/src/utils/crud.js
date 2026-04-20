import { col } from '../config/firebase.js';
import { HttpError } from './HttpError.js';

export function makeCrud(collectionName, { orderBy = 'order', orderDir = 'asc' } = {}) {
  const ref = () => col(collectionName);

  async function list() {
    const snap = await ref().orderBy(orderBy, orderDir).get().catch(async () => {
      return ref().get();
    });
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  async function get(id) {
    const doc = await ref().doc(id).get();
    if (!doc.exists) throw new HttpError(404, `${collectionName} not found`);
    return { id: doc.id, ...doc.data() };
  }

  async function create(data) {
    const now = Date.now();
    const payload = { ...data, createdAt: now, updatedAt: now };
    const doc = await ref().add(payload);
    return { id: doc.id, ...payload };
  }

  async function update(id, data) {
    const payload = { ...data, updatedAt: Date.now() };
    await ref().doc(id).set(payload, { merge: true });
    return get(id);
  }

  async function remove(id) {
    await ref().doc(id).delete();
    return { id };
  }

  return { list, get, create, update, remove };
}
