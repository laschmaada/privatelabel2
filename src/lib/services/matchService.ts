import { db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { model, matchSuppliers } from "../gemini";

export async function getSmartMatches(seekerRequirements: any) {
    // 1. Fetch all (or a subset of) suppliers from Firestore
    const suppliersRef = collection(db, "suppliers");
    const querySnapshot = await getDocs(suppliersRef);
    const allSuppliers = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    // 2. Use Gemini to analyze and rank matches
    try {
        const matches = await matchSuppliers(seekerRequirements, allSuppliers);
        return matches;
    } catch (error) {
        console.error("Error matching suppliers:", error);
        return [];
    }
}
