const express = require('express')
const redis = require('redis')
const process = require('process')

const app = express()
const client = redis.createClient({
  host: 'redis-server', // docker will connect to the same service we created in docker compose file. Usually the host is https url where the redis server is running
  port: 6379, // default port number for redis
})
client.set('visits', 0)

app.get('/', (req, res) => {
  client.get('visits', (err, visits) => {
    if (parseInt(visits) > 2) {
      process.exit(0)
    }
    res.send('Number of visits is ' + visits)
    client.set('visits', parseInt(visits) + 1)
  })
})

app.listen(8081, () => {
  console.log('Listening on port 8081')
})
