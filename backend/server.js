const express = require('express')

const app = express()
const port = process.env.PORT || 5000

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.get('/api/hello', (_req, res) => {
  res.json({ message: 'hello from backend' })
})

app.listen(port, () => {
  console.log(`backend listening on ${port}`)
})
