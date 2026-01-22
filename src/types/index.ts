// ...existing code...
export type GroceryItem = {
  id: string;
  name: string;
  category: string;
  quantity: number;
  isCompleted: boolean;
  userId: string;
  createdAt: any; // Firestore timestamp
};

export type AuthUser = {
  uid: string;
  email: string | null;
};
