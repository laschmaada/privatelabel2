"use client";

import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    User
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";

export default function useAuth() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [userProfile, setUserProfile] = useState<any>(null);
    const router = useRouter();

    const signUp = async (email: string, pass: string, role: "seeker" | "supplier", name: string) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
            const user = userCredential.user;

            // Create profile in Firestore
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                email,
                name,
                role,
                createdAt: new Date().toISOString()
            });

            router.push("/dashboard");
            return { user, error: null };
        } catch (error: any) {
            return { user: null, error: error.message };
        }
    };

    const login = async (email: string, pass: string) => {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, pass);
            router.push("/dashboard");
            return { user: userCredential.user, error: null };
        } catch (error: any) {
            return { user: null, error: error.message };
        }
    };

    const logout = async () => {
        await signOut(auth);
        router.push("/");
    };

    return { user, userProfile, loading, signUp, login, logout };
}
