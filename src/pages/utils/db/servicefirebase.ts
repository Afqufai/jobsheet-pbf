import {getFirestore, collection, getDocs} from "firebase/firestore";
import app from "./firebase";
import { snapshot } from "node:test";

const db = getFirestore(app);

export async function retrieveProducts(collectionName: string){
    const snapshot = await getDocs(collection(db, collectionName));
    const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    }))
    return data
}