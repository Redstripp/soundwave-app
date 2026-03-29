import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCcZfAnq33n4STndyBpD9v0s43uAdIuLZI",
  authDomain: "soundwave-4a507.firebaseapp.com",
  projectId: "soundwave-4a507",
  storageBucket: "soundwave-4a507.firebasestorage.app",
  messagingSenderId: "640779480547",
  appId: "1:640779480547:web:c07d33f9b311d6e11984d6"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export default app