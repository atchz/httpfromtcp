import { createServer } from 'net'

const server = createServer((socket => {
  console.log("Client connected")
  let buffer = ''

  socket.on('data', (data) => {
    // socket.write(`Echo ${data}`)
    buffer += data.toString()

    if (buffer.includes('\r\n\r\n')) {
      console.log('Received\n', buffer)
    }


  })

  socket.on('error', (err) => {
    console.log(err)
  })

  socket.on('end', () => {
    console.log(`Client left`)
  })

}))

server.listen(3000, () => {
  console.log('Server listening on port 3000')
})

