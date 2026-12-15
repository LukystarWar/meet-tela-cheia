<h1 align="center">Meet em tela cheia</h1>

<p align="center">
  Extensão de navegador que coloca o vídeo do Google Meet em tela cheia de verdade, sem barras nem botões.
</p>

<p align="center">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=000000">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest_V3-4285f4?style=flat-square&logo=googlechrome&logoColor=ffffff">
</p>

## O que é

O Meet limita o vídeo a cerca de 1150 px de largura, mesmo em tela cheia. Numa TV ou monitor largo isso deixa faixas pretas grandes nas laterais.

A extensão copia o vídeo recebido para uma caixa própria em tela cheia, com `object-fit: contain`: a imagem aparece inteira, sem corte e com o menor número possível de faixas.

## Como funciona

1. Entre na reunião e fixe a pessoa ou a apresentação, para ela ser o maior vídeo.
2. Dê duplo clique no vídeo.
3. A extensão abre uma cópia dele em tela cheia. O áudio continua no vídeo original.
4. Duplo clique de novo ou **Esc** volta ao normal.

## Como instalar

1. Baixe o `meet-tela-cheia-0.1.0.zip` na página de [Releases](../../releases) e descompacte numa pasta que você não vá apagar.
2. Abra `chrome://extensions` (ou `edge://extensions`) e ligue o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e escolha a pasta descompactada.
4. Entre numa reunião do Meet e dê duplo clique no vídeo.

O navegador mostra um aviso de extensão em modo desenvolvedor: é esperado, porque a instalação não passa por loja.

## Como testar (quem desenvolve)

Carregue a pasta `src` como acima. Depois de mudar o código, recarregue a extensão na mesma página. Não há dado real: o teste é uma reunião qualquer.

Para ver mais nitidez, no Meet: **⋮ > Configurações > Vídeo > Resolução de recebimento**, e escolha a mais alta. A extensão só amplia o vídeo.

## Onde editar

- `src/`: a extensão (`manifest.json` e `content.js`).
- `scripts/versao-favorito/`: primeira versão, para colar no console ou usar como favorito. Não faz a cópia do vídeo, então mantém as faixas pretas.
- `docs/`: decisões e próximos passos.

## O que não faz

- Não coleta, guarda nem envia dado: roda só em `https://meet.google.com/*` e não faz nenhuma requisição.
- Não grava a reunião nem muda o áudio.
- Não é afiliado ao Google. Google Meet é marca do Google.

## Manutenção e acesso

- Voltar à versão anterior é carregar a pasta de uma Release anterior.
- Antes de entrar na branch principal, quem desenvolve confere o diff e o teste numa reunião real.
- Não usa credencial nem dado de terceiros.
- Desenvolvido com apoio de IA (Claude, da Anthropic), com revisão humana.

## Licença

[MIT](LICENSE).

---

<p align="center">
  <sub>
    Um projeto <b>Castro Labs</b>.
  </sub>
</p>
