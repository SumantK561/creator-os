import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
// @ts-ignore
import { auth } from "./config";

const provider = new GoogleAuthProvider();

export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, provider);
  return result.user;
};

export const logout = () => signOut(auth);

export const observeAuth = (
  callback: (user: User | null) => void
) => onAuthStateChanged(auth, callback);