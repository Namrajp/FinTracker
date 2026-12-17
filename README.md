# Finance Tracker Application

# Workflow

Server -> Routers -> Models -> Schema <<->> Database(Data)

## Dependencies

### npm library packages

express server, run database connection, response UI,
mongoose for models, schema and connection,
bcryptjs for password encrypt

## Folder Structure

## ft_api

|
models
routers
schema
| Database MongoDB
Files
server.js
package.json
.env
.gitignore

## Installs - Product Dependencies:

npm install express
npm install mongoose
npm install cors
npm install bcryptjs
npm install jsonwebtoken

## Dev Dependencies:

nodemon
dotenv
ft_api$ npm install nodemon dotenv ---save-dev

Documentation for API call
rest.http
VScode Extension : Rest Client

## Jwt token is used for Authentication using email address

We import the jwt into User Router and then we invoke the
signJWt to create the jwt, so, we need to pass email address obj into that
function...Next stage is to store it in database.

Jwt token sent to client is stored there, on subsequent login the jwt is
sent to Server, which server verifies to know if client jwt is not expired
or authentication can happen or not.
