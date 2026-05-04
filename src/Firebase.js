// Your web app's Firebase configuration
import firebase from 'firebase/app';
import 'firebase/firestore';
import 'firebase/auth';


const firebaseConfig = {
  apiKey: "AIzaSyAEUwr0LqjrzuzU8sPPV1mogH7xhaPigFs",
  authDomain: "projeto-tania-91d97.firebaseapp.com",
  databaseURL: "https://projeto-tania-91d97-default-rtdb.firebaseio.com",
  projectId: "projeto-tania-91d97",
  storageBucket: "projeto-tania-91d97.firebasestorage.app",
  messagingSenderId: "784654729602",
  appId: "1:784654729602:web:fe28fb39dcc51029224f9b"
  
};

if(!firebase.apps.length){
    firebase.initializeApp(firebaseConfig);
};

  export default firebase;