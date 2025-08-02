const http = require('http')

// req - Request from the user to the server
// res - Response given by the server to user

// const server = http.createServer((req, res)=>{
//     console.log(req);
//     res.write("Welcome to the Home Page")
//     res.end()
// })

const server = http.createServer((req, res)=>{
    if(req.url ==='/'){
        res.end("Welcome to the Homepage")
    }
    if(req.url === '/about'){
        res.end('Here is the short history')
    }
    res.end(`
        <h1>Oops!</h1>
        <p>We cant see the page<p/>
        <a href='/'>Back to home<a/>`
    )
})

server.listen(5000)