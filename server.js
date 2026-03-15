const express = require('express')
const cors = require('cors')
const admin = require('firebase-admin')
const serviceAccount = require('./serviceAccountKey.json')

const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
})

const db = admin.firestore()
const songsCollection = db.collection('songs')

// GET all songs
app.get('/songs', async (req, res) => {
  try {
    const snapshot = await songsCollection.get()
    const songs = snapshot.docs.map(doc => ({
      _id: doc.id,
      ...doc.data()
    }))
    res.json(songs)
  } catch (err) {
    res.status(500).json({ error: 'Failed to get songs' })
  }
})

// POST add a new song
app.post('/songs', async (req, res) => {
  try {
    const docRef = await songsCollection.add(req.body)
    const newSong = { _id: docRef.id, ...req.body }
    res.status(201).json(newSong)
  } catch (err) {
    res.status(400).json({ error: 'Failed to save song' })
  }
})

// DELETE a song
app.delete('/songs/:id', async (req, res) => {
  try {
    await songsCollection.doc(req.params.id).delete()
    res.json({ message: 'Song deleted' })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete song' })
  }
})

// PUT update a song
app.put('/songs/:id', async (req, res) => {
  try {
    await songsCollection.doc(req.params.id).update(req.body)
    const updated = await songsCollection.doc(req.params.id).get()
    res.json({ _id: updated.id, ...updated.data() })
  } catch (err) {
    res.status(500).json({ error: 'Failed to update song' })
  }
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})