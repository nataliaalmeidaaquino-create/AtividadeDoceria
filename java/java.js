class PedidoDTO {
    constructor(cliente, telefone, doce, bebida, preco) {
        this.cliente = cliente;
        this.telefone = telefone;
        this.doce = doce;
        this.bebida = bebida;
        this.preco = preco;
    }

    validar() {
        if (!this.cliente) {
            throw new Error("Nome obrigatório");
        }

        if (!this.doce) {
            throw new Error("Doce obrigatório");
        }

        if (!this.telefone) {
            throw new Error("Telefone inválido");
        }

        if (isNaN(this.preco) || this.preco <= 0) {
            throw new Error("Preço inválido");
        }

        return true;
    }
}

let pedidos = [];

const precos = {
    "Brigadeiro": 10,
    "Bolo de cenoura": 65,
    "Bolo de laranja": 50,
    "Palha italiana": 15,
    "Copo da felicidade": 30,
};

const precosBebidas = {
    "Coca cola": 15,
    "Sprite": 13,
    "Fanta uva": 13,
};

// variável auxiliar para somar tudo
let precoAtual = 0;

// DOCE
document.getElementById("doce").addEventListener("change", function () {
    const valorDoce = precos[this.value] || 0;
    precoAtual = valorDoce;

    document.getElementById("preco").value = precoAtual;
});

// BEBIDA
document.getElementById("bebida").addEventListener("change", function () {
    const valorBebida = precosBebidas[this.value] || 0;

    precoAtual += valorBebida;

    document.getElementById("preco").value = precoAtual;
});

function adicionarPedido() {
    try {
        const cliente = document.getElementById("cliente").value;
        const telefone = document.getElementById("telefone").value;
        const doce = document.getElementById("doce").value;
        const bebida = document.getElementById("bebida").value;
        const preco = Number(document.getElementById("preco").value);

        const pedido = new PedidoDTO(cliente, telefone, doce, bebida, preco);
        pedido.validar();

        pedidos.push(pedido);

        atualizarLista();

        // reset
        document.getElementById("cliente").value = "";
        document.getElementById("telefone").value = "";
        document.getElementById("doce").value = "";
        document.getElementById("bebida").value = "";
        document.getElementById("preco").value = "";
        precoAtual = 0;

    } catch (erro) {
        alert(erro.message);
    }
}

function atualizarLista() {
    const lista = document.getElementById("listaPedidos");
    lista.innerHTML = "";

    pedidos.forEach((p) => {
        const li = document.createElement("li");

        li.innerHTML = `
            Cliente: ${p.cliente} <br>
            Doce: ${p.doce} <br>
            Bebida: ${p.bebida} <br>
            Preço: R$ ${p.preco.toFixed(2)}
        `;

        lista.appendChild(li);
    });

    const total = pedidos.reduce((soma, p) => soma + p.preco, 0);
    document.getElementById("totalPedido").innerHTML =
        "Total: R$ " + total.toFixed(2);
}