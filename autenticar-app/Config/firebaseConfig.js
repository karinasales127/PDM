import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const configuracoesFirebase = {
apiKey: "AIzaSyCrr3EFZxE6n6_v6XNoB57c0vGki92s9kU",
  authDomain: "autenticar-6e188.firebaseapp.com",
  projectId: "autenticar-6e188",
  storageBucket: "autenticar-6e188.firebasestorage.app",
  messagingSenderId: "1028187603392",
  appId: "1:1028187603392:web:488ce7a60a250c4cf70825",
  measurementId: "G-5CDKYTFPL0"
};

const app = initializeApp(configuracoesFirebase);
export const autenticacao = getAuth(app);