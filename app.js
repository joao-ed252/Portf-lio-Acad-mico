const express = require('express');  
const path = require('path');  
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', './views'); 

app.use(express.urlencoded({ extended: true })); 
app.use(express.json());


app.use(express.static(path.join(__dirname, 'public')));


const estudante = {
    nomeCompleto: 'João Eduardo Oliveira Santos',
    curso: 'Desenvolimento de Software Multiplataforma',
    instituicao: 'Fatec - São José dos Campos',
    anoIngresso: 2025
};

const disciplinas = ['Desenvolvimento Web', 'Estruturas de Dados', 'Banco de Dados Relacional', 'Técnicas de Programação', 'Matemática para Computação', 'Engenharia de Software II']; 

const projetos = [ 
    { id: 1, titulo: 'Portfólio Pessoal', descricao: 'Um portfólio simples com HTML e CSS', link: 'https://portfolio-eosin-three-71.vercel.app/index.html', status: 'concluído' },
    { id: 2, titulo: 'API - 2° DSM', descricao: 'Software para unificação de 3 módulos, Operacional, Administrativo, Comercial', link: 'https://github.com/PatoJosefo/API-Synch', status: 'em andamento' },
    { id: 3, titulo: 'API - 1° DSM', descricao: 'Um sistema voltado à análise e disponibilização de dados de exportações internacionais realizadas pelo município de São Paulo', link: 'https://github.com/PatoJosefo/API-NEXUS', status: 'concluído'},
];

const tecnologias = [
  { nome: 'HTML', imagem: '/img/html5-original.svg' },
  { nome: 'CSS', imagem: '/img/css3-original.svg' },
  { nome: 'JavaScript', imagem: '/img/javascript-plain.svg' },
  { nome: 'Node.js', imagem: '/img/nodejs-original-wordmark.svg' },
  { nome: 'Express', imagem: '/img/express-original.svg' },
  { nome: 'MySQL', imagem: '/img/mysql-original-wordmark.svg' },
  { nome: 'TypeScript', imagem: '/img/typescript-plain.svg' },
  { nome: 'Python', imagem: '/img/python-original.svg' },
  { nome: 'React', imagem: '/img/react-original-wordmark.svg' },
  { nome: 'github', imagem: '/img/github-original.svg' }
];



app.get('/', (req, res) => {
    const mensagemBoasVindas = 'Bem-vindo ao meu Portfólio Acadêmico';
    const nomeEstudante = 'João Eduardo';
    res.render('index', { mensagemBoasVindas, nomeEstudante });
});

app.get('/sobre', (req, res) => {
    res.render('sobre', { estudante });
});

app.get('/disciplinas', (req, res) => {
    res.render('disciplinas', { disciplinas });
});

app.get('/projetos', (req, res) => {
    res.render('projetos', { projetos });
});

app.get('/contato', (req, res) => {
    const email = 'joaoeduardooliveirasantos896@gmail.com';
    const telefone = '(12)9740-42015';
    res.render('contato', { email, telefone });
});

app.get('/dashboard', (req, res) => {
    const totalDisciplinas = disciplinas.length;
    const projetosConcluidos = projetos.filter(projeto => projeto.status === 'concluído').length;
    
    res.render('dashboard', { 
        totalDisciplinas, 
        projetosConcluidos, 
        tecnologias,
        bodyClass: 'dashboard-page'
    });
});



app.post('/projetos', (req, res) => {
    const novoProjeto = {
        id: projetos.length + 1,
        titulo: req.body.titulo,
        descricao: req.body.descricao,
        link: req.body.link,
        status: req.body.status || 'em andamento'
    };
    projetos.push(novoProjeto);
    res.redirect('/projetos');
});

app.put('/projetos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = projetos.findIndex(projeto => projeto.id === id);
    
    if (index !== -1) {
        projetos[index] = {
            ...projetos[index],
            titulo: req.body.titulo || projetos[index].titulo,
            descricao: req.body.descricao || projetos[index].descricao,
            link: req.body.link || projetos[index].link,
            status: req.body.status || projetos[index].status
        };
        res.json({ message: 'Projeto atualizado com sucesso!' });
    } else {
        res.status(404).json({ message: 'Projeto não encontrado' });
    }
});

app.delete('/projetos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = projetos.findIndex(projeto => projeto.id === id);
    
    if (index !== -1) {
        projetos.splice(index, 1);
        res.json({ message: 'Projeto deletado com sucesso!' });
    } else {
        res.status(404).json({ message: 'Projeto não encontrado' });
    }
});


app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
