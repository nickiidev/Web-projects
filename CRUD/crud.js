import { initializeApp } from
  "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDuqpRk4tlHrnfbeutcluHQanECjS6uPlQ",
  authDomain: "cadastro-fef50.firebaseapp.com",
  projectId: "cadastro-fef50",
  storageBucket: "cadastro-fef50.firebasestorage.app",
  messagingSenderId: "641437681729",
  appId: "1:641437681729:web:0f48b502a8b198a0975ec0",
  measurementId: "G-NL61YLGH8S"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const alunosRef = collection(db, "alunos");

// Variáveis de controle
let editando = false;
let alunoIdAtual = null;

// Evento de submit do formulário
document.getElementById('cadastroForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const matricula = document.getElementById('matricula').value;
  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;

  if (editando) {
    atualizarAluno(alunoIdAtual, matricula, nome, email);
  } else {
    cadastrarAluno(matricula, nome, email);
  }
});

// Evento do botão cancelar
document.getElementById('btnCancelar').addEventListener('click', cancelarEdicao);

// Cadastrar aluno
function cadastrarAluno(matricula, nome, email) {
  addDoc(alunosRef, {
    matricula: matricula,
    nome: nome,
    email: email
  })
  .then(() => {
    alert('Aluno cadastrado com sucesso!');
    document.getElementById('cadastroForm').reset();
    listarAlunos();
  })
  .catch((error) => {
    console.error('Erro ao cadastrar aluno:', error);
    alert('Erro ao cadastrar aluno.');
  });
}

// Listar alunos
function listarAlunos() {
  const tbody = document.querySelector('#listaAlunos tbody');
  tbody.innerHTML = '<tr><td colspan="4">Carregando...</td></tr>';

  getDocs(alunosRef)
    .then((querySnapshot) => {
      tbody.innerHTML = '';

      if (querySnapshot.empty) {
        tbody.innerHTML = '<tr><td colspan="4">Nenhum aluno cadastrado.</td></tr>';
        return;
      }

      querySnapshot.forEach((documento) => {
        const aluno = documento.data();
        const alunoId = documento.id;

        const row = document.createElement('tr');

        row.innerHTML = `
          <td>${aluno.matricula}</td>
          <td>${aluno.nome}</td>
          <td>${aluno.email}</td>
          <td class="actions">
            <button onclick="editarAluno('${alunoId}', '${aluno.matricula}', '${aluno.nome}', '${aluno.email}')">Editar</button>
            <button onclick="excluirAluno('${alunoId}')">Excluir</button>
          </td>
        `;

        tbody.appendChild(row);
      });
    })
    .catch((error) => {
      console.error('Erro ao carregar alunos:', error);
      tbody.innerHTML = '<tr><td colspan="4">Erro ao carregar alunos.</td></tr>';
    });
}

// Editar aluno
function editarAluno(id, matricula, nome, email) {
  editando = true;
  alunoIdAtual = id;

  document.getElementById('alunoId').value = id;
  document.getElementById('matricula').value = matricula;
  document.getElementById('nome').value = nome;
  document.getElementById('email').value = email;

  document.getElementById('btnCadastrar').textContent = 'Atualizar';
  document.getElementById('btnCancelar').style.display = 'inline-block';
}

// Atualizar aluno
function atualizarAluno(id, matricula, nome, email) {
  updateDoc(doc(alunosRef, id), {
    matricula: matricula,
    nome: nome,
    email: email
  })
  .then(() => {
    alert('Aluno atualizado com sucesso!');
    cancelarEdicao();
    listarAlunos();
  })
  .catch((error) => {
    console.error('Erro ao atualizar aluno:', error);
    alert('Erro ao atualizar aluno.');
  });
}

// Excluir aluno
function excluirAluno(id) {
  if (confirm('Tem certeza que deseja excluir este aluno?')) {
    deleteDoc(doc(alunosRef, id))
      .then(() => {
        alert('Aluno excluído com sucesso!');
        listarAlunos();
      })
      .catch((error) => {
        console.error('Erro ao excluir aluno:', error);
        alert('Erro ao excluir aluno.');
      });
  }
}

// Cancelar edição
function cancelarEdicao() {
  editando = false;
  alunoIdAtual = null;

  document.getElementById('cadastroForm').reset();
  document.getElementById('alunoId').value = '';

  document.getElementById('btnCadastrar').textContent = 'Cadastrar';
  document.getElementById('btnCancelar').style.display = 'none';
}

// Carregar alunos ao abrir a página

document.addEventListener('DOMContentLoaded', listarAlunos);