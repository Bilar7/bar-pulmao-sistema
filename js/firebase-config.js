// ============================================================
// Configuração Oficial do Firebase Firestore — Bar Pulmão
// Desenvolvido por Bilar Digital Tech Solutions
// ============================================================
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC6styLI1hL8eLYT9EsM8zcpIzE2-2fe-M",
  authDomain: "bar-pulmao-app.firebaseapp.com",
  projectId: "bar-pulmao-app",
  storageBucket: "bar-pulmao-app.firebasestorage.app",
  messagingSenderId: "844815822040",
  appId: "1:844815822040:web:41f0bddfc54baf6955bbad"
};

// Limpa bases IndexedDB legadas que possam estar corrompidas
if (typeof window !== 'undefined' && 'indexedDB' in window) {
  try {
    indexedDB.deleteDatabase('firestore/[bar-pulmao-app]/(default)');
  } catch(e) {}
}

window.initFirebaseApp = function() {
  if (window._cachedFirestore) return window._cachedFirestore;
  if (typeof firebase !== 'undefined' && window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey) {
    try {
      if (!firebase.apps || !firebase.apps.length) {
        firebase.initializeApp(window.FIREBASE_CONFIG);
      }
      var db = firebase.firestore();
      window._cachedFirestore = db;
      return db;
    } catch (err) {
      console.warn("Aviso Firebase:", err);
    }
  }
  return null;
};
