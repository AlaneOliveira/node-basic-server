let p = fetch('http://localhost:3000', {method: "post", body: "ta funcionando?"}); // retorna uma chromes, que promete retornar o objeto que foi pedido do tipo response
p.then(res => res.text()).then(text =>{ // pega o objeto response e transforma em texto
    document.body.innerHTML = `<p>${text}</p>`;
}) 