import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function searchSuppliers(searchTerm: string) {
    const term = searchTerm.toLowerCase().trim();
    console.log(`>>> [searchService] Searching for: "${term}"`);

    // 1. Caching disabled as per requirement
    /*
    const suppliersRef = collection(db, "suppliers");
    const q = query(
        suppliersRef,
        where("searchQuery", "==", term)
    );

    const querySnapshot = await getDocs(q);
    const cachedResults = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

    if (cachedResults.length > 0) {
        console.log(`>>> [searchService] Found ${cachedResults.length} cached results in Firestore.`);
        return cachedResults;
    }
    */

    // 2. Trigger real web search via our Internal API (Server-side)
    console.log(`>>> [searchService] Querying /api/search for: "${term}"`);

    try {
        const response = await fetch("/api/search", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ searchTerm: term }),
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(`Search API failed (${response.status}): ${errData.error || 'Unknown error'}`);
        }

        const data = await response.json();
        const fetchedSuppliers = data.suppliers || [];

        console.log(`>>> [searchService] API returned ${fetchedSuppliers.length} new suppliers.`);

        if (fetchedSuppliers.length === 0) {
            return [];
        }

        // 3. Store in Firestore for future reference (even if we don't use it as cache for now)
        const suppliersRef = collection(db, "suppliers");
        const newSuppliers = [];
        for (const supplier of fetchedSuppliers) {
            try {
                // We'll still save them, but we won't check for them at the start of the function
                const docRef = await addDoc(suppliersRef, {
                    ...supplier,
                    status: supplier.verificationStatus || "Unverified",
                    createdAt: serverTimestamp(),
                    lastChecked: serverTimestamp(),
                    searchQuery: term
                });
                newSuppliers.push({ id: docRef.id, ...supplier });
            } catch (saveError) {
                console.error(">>> [searchService] Error saving supplier to Firestore:", saveError);
                // Still include in results even if save fails
                newSuppliers.push({ id: `temp-${Math.random()}`, ...supplier });
            }
        }

        return newSuppliers;
    } catch (error) {
        console.error(">>> [searchService] Fatal Error:", error);
        return [];
    }
}
