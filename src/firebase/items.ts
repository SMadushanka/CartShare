import { collection, addDoc, onSnapshot, query, where, orderBy, doc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './init';
import { GroceryItem } from '../types';

export async function createItem(item: Omit<GroceryItem, 'id' | 'createdAt'>) {
  const ref = await addDoc(collection(db, 'groceries'), {
    name: item.name,
    category: item.category,
    quantity: item.quantity,
    isCompleted: item.isCompleted ?? false,
    userId: item.userId,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export function subscribeToUserItems(userId: string, onUpdate: (items: GroceryItem[]) => void) {
  const q = query(collection(db, 'groceries'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot: any) => {
    const items: GroceryItem[] = snapshot.docs.map((d: any) => ({ id: d.id, ...(d.data() as any) }));
    onUpdate(items);
  });
}

export async function toggleComplete(itemId: string, isCompleted: boolean) {
  const ref = doc(db, 'groceries', itemId);
  await updateDoc(ref, { isCompleted });
}

export async function handleDelete(itemId: string) {
  const ref = doc(db, 'groceries', itemId);
  await deleteDoc(ref);
}
