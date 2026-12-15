# Meet em tela cheia: contexto de manutenção

Regras comuns dos projetos Castro Labs (mudanças, changelog, credenciais, IA): @GOVERNANCA.md

Extensão Manifest V3 (Chrome e Edge) que coloca o vídeo do Google Meet em tela cheia, sem as faixas laterais do Meet.

## Stack

JavaScript puro, sem build, sem dependência. Content script em `https://meet.google.com/*`.

## Como rodar

Carregar a pasta `src` em `chrome://extensions` (Modo do desenvolvedor, "Carregar sem compactação"). Recarregar a extensão após cada mudança.

## Onde testar

Não há teste automatizado nem dado real. Testar numa reunião qualquer do Meet com a pessoa ou a apresentação fixada. Conferir: imagem inteira sem corte, áudio normal, duplo clique e Esc saem.

## Estrutura

```text
src/                       a extensão (manifest.json, content.js)
scripts/versao-favorito/   primeira versão (console/favorito), sem a cópia do vídeo
docs/                      decisões e próximos passos
```

## Regras que não podem quebrar

- O vídeo é copiado (`srcObject`) para uma caixa própria, porque o `<video>` original do Meet fica preso em ~1150x983 e ignora `object-fit` e `!important`. Fullscreen direto no original volta as faixas pretas.
- A cópia fica `muted`: o áudio vem do vídeo original. Tirar o `muted` duplica o som.
- O ajuste é `contain`. `cover` corta a apresentação e `fill` distorce (decisão de 08/12/2026).
- Os seletores dependem do Meet ter `<video>` com `srcObject`. Se o Meet mudar o layout, é aqui que quebra.

## Como publicar e voltar

Projeto público (MIT), repositório na conta `LukystarWar`. Distribuição: zip da pasta `src` como Release no GitHub (`meet-tela-cheia-<versão>.zip`), instalado em Modo do desenvolvedor. Sem Chrome Web Store (taxa não paga); Edge Add-ons é grátis e fica como opção. Para voltar, carregar o zip da Release anterior. Commits com identidade Castro Labs (noreply), nunca o e-mail pessoal.
