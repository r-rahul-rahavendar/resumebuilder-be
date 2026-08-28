
// commonjs - traditional
const jsonserver = require("json-server");
// import jsonserver that is already installed - stable version

const server = jsonserver.create();
// create a server using that jsonserver

// middlewares - parsing , stringify, resource sharing b/w different origins
server.use(jsonserver.defaults())
// tell the server to use that route


const route = jsonserver.router('db.json')
server.use(route)

const PORT = 3000
// the place where server will be running
server.listen(PORT,()=>{
    console.log("server is sucessfully running in PORT",PORT)
})