const admin = require('firebase-admin')
const serviceAccount = require('./serviceAccountKey.json')

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
})

const db = admin.firestore()

const songs = [
  {
    title: "Diet Mountain Dew",
    artist: "Lana Del Rey",
    duration: "3:30",
    genre: "Indie Pop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Video Games",
    artist: "Lana Del Rey",
    duration: "4:15",
    genre: "Indie Pop",
    url: "https://soundcloud.com/nurulnabilah/lana-del-rey-video-games?si=60b37e1bb6764b0bad366731c5d8b43b&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing"
  },
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    duration: "3:20",
    genre: "Synth-pop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    title: "Save Your Tears",
    artist: "The Weeknd",
    duration: "3:35",
    genre: "Synth-pop",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  },
]

async function seed() {
  const collection = db.collection('songs')
  await collection.get().then(snapshot => {
    snapshot.docs.forEach(doc => doc.ref.delete())
  })
  for (const song of songs) {
    await collection.add(song)
  }
  console.log('Songs updated with audio URLs!')
  process.exit()
}

seed()