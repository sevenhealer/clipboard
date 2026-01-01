const express = require('express')
const router = require('./routes/index')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('API is working!')
})

app.use(router)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
