# Plano de publicação (08/12/2026)

Guardado para depois do teste em reunião real. Nada abaixo foi feito ainda.

## Ordem

1. **Testar** a extensão numa reunião real, com apresentação de tela (imagem inteira, áudio normal, duplo clique e Esc saem). O Lucas testa no navegador.
2. **Projeto público no GitHub** (só quando o Lucas mandar):
   - `LICENSE` na raiz, sugestão MIT (confirmar com o Lucas).
   - `README.md` com o rodapé público (`castrolabs-manual/modelos/rodape-readme-publico.md`): só a marca, sem link do Manual.
   - Aviso de não afiliação: "Não é afiliado ao Google. Google Meet é marca do Google."
   - Conferir que nada pessoal entrou: caminhos da máquina, e-mail, contas. `CLAUDE.local.md` já está no `.gitignore`.
   - `gitleaks git` e `gitleaks dir` antes do primeiro envio.
   - Repositório na conta `LukystarWar`, público. Seguir a seção "Projeto público" do `GOVERNANCA.md`.
   - Subir a versão para `1.0.0` quando ficar estável, e atualizar o `CHANGELOG.md` e a ficha no catálogo do manual.
3. **Versão compartilhável sem loja:** zip da pasta `src` publicado como Release no GitHub. Quem baixar descompacta e carrega em Modo do desenvolvedor (o navegador mostra aviso de extensão em desenvolvimento).
4. **Lojas** (depois de alguns dias de uso):

| Loja | Custo | Observação |
|---|---|---|
| Chrome Web Store | taxa única de cerca de US$ 5 | Revisão de dias a semanas. Serve também para Brave e Opera. |
| Edge Add-ons | grátis | Aceita a mesma extensão do Chrome. |
| Firefox (AMO) | grátis | Pede ajustes no `manifest.json` (`browser_specific_settings`). |

## O que preparar para a Chrome Web Store

- Capturas de tela de 1280x800.
- Descrição curta e longa, em português e de preferência em inglês.
- Política de privacidade curta: a extensão não coleta nem envia dado.
- Justificativa da permissão: atua só em `meet.google.com`.
- Nome sem "Google" no começo, para não sugerir oficialidade (ideia: "Tela cheia para Meet"). Conferir as diretrizes de marca do Google antes.
- A conta de desenvolvedor, o pagamento e o envio final são do Lucas.

## Decisões em aberto

- Licença: MIT ou outra.
- Nome final da extensão para a loja.
- Se vai para Edge e Firefox além do Chrome.
