import { useState } from 'react'
import './App.css'

function App() {
  // Estado que controla se o e-mail aparece ou não na seção de contato
  var estado = useState(false)
  var mostrarEmail = estado[0]
  var setMostrarEmail = estado[1]

  // Dados de contato
  var email = 'guilhermerabelo714@gmail.com'
  var github = 'https://github.com/Rabelo76'

  // Ano atual, usado no rodapé
  var ano = new Date().getFullYear()

  // Habilidades que passam na faixa em movimento
  var habilidades = ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'SQL', 'PHP']

  // Habilidades separadas por área
  var grupos = [
    { titulo: 'Front-end', itens: ['HTML', 'CSS', 'JavaScript', 'React'] },
    { titulo: 'Back-end e dados', itens: ['PHP', 'SQL'] },
    { titulo: 'Ferramentas', itens: ['Git'] }
  ]

  // Informações da seção "Sobre mim"
  var informacoes = [
    { rotulo: 'Formação', valor: 'Desenvolvimento web no SENAI' },
    { rotulo: 'Foco', valor: 'HTML, CSS, JavaScript e React' },
    { rotulo: 'Aprendendo', valor: 'SQL e PHP' }
  ]

  // Lista de projetos
  // imagem: salve a captura de tela em public/imagens e escreva o caminho,
  // por exemplo '/imagens/joguinho.png'. Se ficar vazio, aparece um bloco colorido.
  var projetos = [
    {
      nome: 'Aventura do Zero',
      descricao: 'Mini-game de rolagem lateral com o personagem Zero, feito com JavaScript e manipulação do DOM.',
      tecnologias: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://rabelo76.github.io/Joguinho/',
      textoLink: 'Jogar agora',
      imagem: ''
    },
    {
      nome: 'Jogo da Velha',
      descricao: 'Site com tema espacial que tem um Jogo da Velha dentro dele.',
      tecnologias: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://rabelo76.github.io/Jogo-da-velha/',
      textoLink: 'Jogar agora',
      imagem: ''
    },
    {
      nome: 'Relatório PDF',
      descricao: 'Loja online que mostra os produtos de forma dinâmica e gera um relatório em PDF.',
      tecnologias: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://rabelo76.github.io/Relat-rio-PDF/',
      textoLink: 'Ver projeto',
      imagem: ''
    }
  ]

  // Função chamada quando clica no botão de e-mail
  function alternarEmail() {
    setMostrarEmail(!mostrarEmail)
  }

  return (
    <>
      {/* Topo fixo com o menu */}
      <header className="topo" id="topo">
        <div className="topo-conteudo">
          <a className="logo contorno" href="#topo">Guilherme</a>
          <nav className="menu">
            <a className="menu-link" href="#sobre">Sobre</a>
            <a className="menu-link" href="#habilidades">Habilidades</a>
            <a className="menu-link" href="#projetos">Projetos</a>
            <a className="botao botao-pequeno" href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <main>
        {/* Apresentação: o nome grande é o destaque da página */}
        <section className="apresentacao">
          <div className="conteudo">
            <p className="chamada">Olá, eu sou o</p>
            <h1 className="contorno">Guilherme</h1>
            <div className="apresentacao-base">
              <div className="apresentacao-texto">
                <p className="cargo">Estudante de desenvolvimento web no SENAI</p>
                <p>
                  Crio sites e jogos para a web com HTML, CSS, JavaScript e
                  React, e aprendo com cada projeto novo.
                </p>
              </div>
              <div className="botoes">
                <a className="botao" href="#projetos">Ver projetos</a>
                <a className="botao botao-secundario" href="#contato">Entrar em contato</a>
              </div>
            </div>
          </div>
        </section>

        {/* Faixa em movimento com as habilidades (a lista aparece duas vezes para o loop não ter falha) */}
        <div className="faixa" aria-hidden="true">
          <div className="faixa-trilho">
            {habilidades.concat(habilidades).map(function(habilidade, indice) {
              return <span className="faixa-item" key={habilidade + indice}>{habilidade}</span>
            })}
          </div>
        </div>

        {/* Sobre mim */}
        <section id="sobre" className="secao">
          <div className="conteudo">
            <h2 className="secao-titulo contorno">Sobre mim</h2>
            <div className="sobre">
              <div className="sobre-texto">
                <p>
                  Estudo desenvolvimento web no SENAI e gosto de transformar
                  ideias em sites e jogos.
                </p>
                <p>
                  Trabalho com HTML, CSS, JavaScript e React, e também estou
                  aprendendo SQL e PHP. A cada projeto novo, busco escrever
                  um código mais limpo e organizado.
                </p>
              </div>
              <dl className="sobre-lista">
                {informacoes.map(function(info) {
                  return (
                    <div className="sobre-item" key={info.rotulo}>
                      <dt>{info.rotulo}</dt>
                      <dd>{info.valor}</dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          </div>
        </section>

        {/* Habilidades */}
        <section id="habilidades" className="secao">
          <div className="conteudo">
            <h2 className="secao-titulo contorno">Habilidades</h2>
            <div className="grupos">
              {grupos.map(function(grupo) {
                return (
                  <div className="grupo" key={grupo.titulo}>
                    <h3>{grupo.titulo}</h3>
                    <ul>
                      {grupo.itens.map(function(item) {
                        return <li key={item}>{item}</li>
                      })}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Projetos: cada um dentro de uma janela de navegador */}
        <section id="projetos" className="secao">
          <div className="conteudo">
            <h2 className="secao-titulo contorno">Projetos</h2>

            {projetos.map(function(projeto, indice) {
              // Os projetos de posição ímpar ficam com a janela à esquerda
              var classe = indice % 2 === 1 ? 'projeto projeto-inverso' : 'projeto'

              return (
                <article className={classe} key={projeto.nome}>
                  <div className="projeto-texto">
                    <h3>{projeto.nome}</h3>
                    <p>{projeto.descricao}</p>

                    {/* Etiquetas com as tecnologias do projeto */}
                    <ul className="tecnologias">
                      {projeto.tecnologias.map(function(tecnologia) {
                        return <li key={tecnologia}>{tecnologia}</li>
                      })}
                    </ul>

                    {/* rel evita que a página aberta controle a sua */}
                    <a className="botao" href={projeto.link} target="_blank" rel="noopener noreferrer">
                      {projeto.textoLink}
                    </a>
                  </div>

                  {/* Janela de navegador com a imagem do projeto */}
                  <div className="navegador">
                    <div className="navegador-barra">
                      <span className="ponto"></span>
                      <span className="ponto"></span>
                      <span className="ponto"></span>
                      <span className="endereco">{projeto.link.replace('https://', '')}</span>
                    </div>
                    <div className={'navegador-tela tela-' + (indice % 3)}>
                      {projeto.imagem ? (
                        <img src={projeto.imagem} alt={'Captura de tela do projeto ' + projeto.nome} />
                      ) : (
                        <span>{projeto.nome}</span>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}

            {/* Chamada para ver os outros projetos */}
            <div className="mais-projetos">
              <p>Quer ver mais projetos? Eles estão no meu GitHub.</p>
              <a className="botao botao-secundario" href={github} target="_blank" rel="noopener noreferrer">
                Abrir GitHub
              </a>
            </div>
          </div>
        </section>

        {/* Contato: fechamento da página */}
        <section id="contato" className="secao">
          <div className="conteudo">
            <div className="contato">
              <h2 className="secao-titulo contorno">Contato</h2>
              <p className="contato-frase">Então, o que vamos construir?</p>
              <p className="contato-texto">Tem um projeto ou uma oportunidade? Fale comigo!</p>
              <div className="botoes botoes-centro">
                <button type="button" className="botao" onClick={alternarEmail}>
                  {mostrarEmail ? 'Esconder e-mail' : 'Mostrar e-mail'}
                </button>
                <a className="botao botao-secundario" href={github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
              {/* mailto abre o programa de e-mail da pessoa ao clicar */}
              {mostrarEmail && (
                <p className="email">
                  <a href={'mailto:' + email}>{email}</a>
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé */}
      <footer className="rodape">
        <div className="conteudo rodape-conteudo">
          <p>© {ano} Guilherme. Feito com React.</p>
          <a href="#topo">Voltar ao topo</a>
        </div>
      </footer>
    </>
  )
}

export default App
