import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from './firebase';

export const login = (email: string, password: string) =>
  signInWithEmailAndPassword(auth, email.trim(), password);
export const register = (email: string, password: string) =>
  createUserWithEmailAndPassword(auth, email.trim(), password);
export const logout = () => signOut(auth);
