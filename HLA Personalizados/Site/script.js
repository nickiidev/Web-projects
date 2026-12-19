import { db } from "../crud.js";

import {
    collection,
    getDocs,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Formulário de pedidos
const orderForm = document.getElementById("order-form");

if (orderForm) {

    orderForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const temaProduto = document.getElementById("order-product").value;
        const nome = document.getElementById("costumer-name").value;
        const telefone = document.getElementById("costumer-phone").value;
        const pagamento = document.getElementById("payment-method").value;

        const mensagemErro = document.getElementById("product-message");

        if (!temaProduto || !nome || !telefone || !pagamento) {

            mensagemErro.textContent =
                "Preencha todos os campos corretamente.";

            return;
        }

        const vendedor = "5561984048244";

        const mensagem = `
        Nova encomenda!

        Tema da personalização: ${temaProduto}
        Nome: ${nome}
        WhatsApp: ${telefone}
        Forma de pagamento: ${pagamento}
        `;

        const link = `https://wa.me/${vendedor}?text=${encodeURIComponent(mensagem)}`;

        try {
            
            await addDoc(collection(db, "orcamentos"), {

                nomeCliente: nome,
                telefone: telefone,
                produto: temaProduto,
                pagamento: pagamento,
                status: "Pendente",
                dataPedido: serverTimestamp()

            });

            // Abrir WhatsApp após salvar
            window.open(link, "_blank");

        } catch (erro) {

            console.error("Erro ao salvar orçamento:", erro);

            mensagemErro.textContent = "Não foi possível enviar seu pedido. Tente novamente."
        }
    });
}

// Função para filtrar categorias
const filtrarProdutos = () => {

    const parametros = new URLSearchParams(window.location.search);
    const categoria = parametros.get("categoria");

    const produtos = document.querySelectorAll("#products .pro-list > div");

    const titulo = document.getElementById("title-category");

    const categorias = {
        canecas: "✦ Canecas",
        copos: "✦ Copos",
        camisetas: "✦ Camisetas",
        chaveiros: "✦ Chaveiros",
        presentes: "✦ Presentes"
    };

    if (titulo) {
        titulo.textContent = categorias[categoria] || "✦ Todos os produtos";
    }

    produtos.forEach(produto => {

        if (!categoria || produto.classList.contains(categoria)) {
            produto.style.display = "";
        } else {
            produto.style.display = "none";
        }

    });

};

// Função para carregar produtos do Firestore
const listarProdutos = async () => {

    const lista = document.querySelector("#products .pro-list");

    if (!lista) return;

    try {

        const consulta = await getDocs(collection(db, "produtos"));

        lista.innerHTML = "";

        consulta.forEach(doc => {

            const produto = doc.data();

            if (produto.disponivel === false) return;

            const categoria = (produto.categoria || "").toLowerCase();

            lista.innerHTML += `
                <div class="${categoria}">
                    <div class="card">
                        <img src="${produto.imagem}" alt="${produto.nome}">
                    </div>
                </div>
            `;

        });

        filtrarProdutos();

    } catch (erro) {

        console.error("Erro ao carregar produtos:", erro);

    }

};

document.addEventListener("DOMContentLoaded", listarProdutos);