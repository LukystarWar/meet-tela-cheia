# CHANGELOG

Formato: [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/). Versionamento: [SemVer](https://semver.org/lang/pt-BR/) (MAJOR.MINOR.PATCH).

## [Não lançado]

### Adicionado
- **Publicação:** `LICENSE` (MIT), aviso de não afiliação ao Google, seção de instalação por Release e rodapé público no `README.md`. Plano de publicação em `docs/plano-publicacao.md`.

## [0.1.0] - 08/12/2026

### Adicionado
- **Extensão:** duplo clique no maior vídeo do Meet abre uma cópia em tela cheia com `contain` (imagem inteira, sem corte). Sai com duplo clique ou Esc. Ainda não testada em reunião real.
- **Ícone:** avatar (pessoa) dentro de quatro cantos de tela cheia, brancos sobre fundo amarelo `#FFB300` (16, 48 e 128 px em `src/icons/`).
- **Versão favorito:** o script antigo (`scripts/versao-favorito/`) segue disponível.
- `GOVERNANCA.md` (padrão Castro Labs v1.3), `README.md`, `CLAUDE.md` e `.gitignore`.

### Alterado
- **Pasta:** o projeto saiu de `code\meet-tela-cheia` para `c:\xampp\htdocs\meet-tela-cheia`.

### Implantação
- Nada em uso depende do caminho antigo. O favorito instalado no navegador usa o código embutido no `instalar.html`, então continua funcionando.
