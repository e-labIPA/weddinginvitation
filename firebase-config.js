// Salin konfigurasi dari Firebase Console > Project settings > Your apps.
// Jangan memasukkan private key/service account ke file frontend ini.
export const firebaseConfig = {
  apiKey: "ISI_API_KEY",
  authDomain: "ISI_PROJECT.firebaseapp.com",
  projectId: "ISI_PROJECT",
  storageBucket: "ISI_PROJECT.appspot.com",
  messagingSenderId: "ISI_MESSAGING_SENDER_ID",
  appId: "ISI_APP_ID"
};
// Gunakan email akun yang boleh mengakses dashboard. Sesuaikan juga firestore.rules.
export const adminEmails = ["admin@example.com"];
