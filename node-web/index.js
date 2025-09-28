const express = require('express')

const app = express()

app.get('/', (req, res) => {
  res.send('Back to Hi there')
})

app.listen(8080, () => {
  console.log('Listening on port 8080')
})
