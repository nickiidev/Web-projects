import { db } from "./crud.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

async function testarConexao() {
    try {
        const consulta = await getDocs(collection(db, "produtos"));

        console.log("Firebase conectado com sucesso!");
        console.log("Produtos encontrados:", consulta.size);

    } catch (erro) {
        console.error("Erro ao conectar ao Firebase:", erro);
    }
}

testarConexao();
