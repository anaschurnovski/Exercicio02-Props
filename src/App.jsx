
import Perfil from './Perfil/Perfil' 
import CardProduto from './CardProduto/CardProduto'
import Usuarios from './ListaUsuarios/ListaUsuarios'
import Post from './Post/Post'
import Comentario from './Comentario/Comentario'
import CardComImagem from './CardComImagem/CardComImagem'
import TabelaSimples from './TabelaSimples/TabelaSimples'
import ComponenteAluno from './ComponenteAluno/ComponenteAluno'
import ComponenteMenu from './ComponenteMenu/ComponenteMenu'
import Layout from './Layout/Layout'

function App() {

  return (
    <>
      <Perfil nome = "Ana" email = "ana@gmail.com" foto= "https://i.redd.it/532opo668mb61.jpg"/>
      <CardProduto nome = "Sony WH-1000XM4" preco = "1.500" descricao = "Uma caixa de som ultra moderna" />
      <Usuarios usuario = "Ana" />
      <Post titulo = "O Acordo" autor = "Elle Kennedy" conteudo = "Livro sobre enemies to lovers" />
      <Comentario autor = "Ana" mensagem = "Excelente livro!" listacomentario = "Bom!"/>
      <CardComImagem imagem =" https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIlWU-i_k726H1bkegwnLHKMLewqbnugsIoQ&s" titulo = "Tomate encontra o seu irmão rival" texto = "Será que ele morre?" />
      <TabelaSimples nome = "Ana" idade = "22 anos" cidade = "São Paulo" nome1 = "Lucas" idade1 = "30 anos" cidade1 = "Rio Branco" nome2 = "Gustavo" idade2 = "25 anos" cidade2 = "Rio de Janeiro" />
      <ComponenteAluno nome = "Lorena" nota = "Você foi Aprovada!" />
      <ComponenteMenu link = "https://youtu.be/xJikjw597B8?si=TD2MYhfdIFc2D2Bh"/>
      <Layout cabecalho = "Olá, eu sou o cabeçalho" menu = "Olá, sou o menu" rodape = "Olá, sou o rodapé" />
    </>
  )
}

export default App
