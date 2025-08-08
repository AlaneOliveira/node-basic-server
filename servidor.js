import {createServer} from 'node:http';
import url from 'url';
import querystring from 'querystring';

const server = createServer((req, res) => { // toda vez que recebe uma requisição http, ele executa essa função

    const parsedUrl = url.parse(req.url);
    const queryParams = querystring.parse(parsedUrl.query);
    console.log(queryParams);

    if (req.method === "POST") {
        let payload = "";
        req.on("data", chunk => payload += chunk.toString());
        req.on("end", () => {
        res.writeHead(200, { 'Content-Type': 'text/plain', "access-control-allow-origin": "*" });
        res.end(payload);
    });
} else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World!\n');
    }
    
    //res.writeHead(200, { 'Content-Type': 'text/plain' });
    //res.end(`Ola ${queryParams.name} ${queryParams.idade} anos!`); // resposta que o servidor envia para o cliente
    //console.log(req.method);
    //console.log(req.url);
    
    //console.log(req.httpVersion);

    //http://localhost:3000/?name=fulano&idade=23
});

// Inicializa um servidor http simples localmente na porta 3000
server.listen(3000, '127.0.0.1', () => { // escutando na porta 3000, ip do localhost
    console.log('Escutando em 127.0.0.1:3000');
});

// rodar o node node.js