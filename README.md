# Âmbar — Hamburgueria Autoral

**Projeto demonstrativo** de site institucional e cardápio interativo para uma hamburgueria fictícia.

Marca, história, nomes, preços, depoimentos, endereço e contatos são **fictícios**. Nenhum pedido real é processado, cobrado ou enviado automaticamente.

## Status e publicação

- **Hospedagem:** Vercel.
- **Repositório e versionamento:** GitHub.
- **Versão:** 1.0.0.
- **Tipo de publicação:** site estático em produção.
- **GitHub Pages:** não utilizado.

O GitHub é utilizado para armazenar e versionar o código-fonte. A hospedagem do site é feita pela Vercel.

## Objetivo e funcionalidades

Demonstrar um front-end moderno, responsivo, acessível e com foco em segurança:

- Apresentação institucional da marca fictícia.
- Cardápio interativo com filtros por categoria.
- Ilustrações SVG e fotografias ilustrativas dos produtos.
- Detalhes dos produtos.
- Carrinho demonstrativo com alteração de quantidades e cálculo de valores.
- Resumo do pedido que pode ser copiado ou preparado para abertura no WhatsApp, quando configurado.
- Layout responsivo, tema escuro e respeito a `prefers-reduced-motion`.

## Tecnologias e ferramentas

- HTML5 semântico.
- CSS moderno (variáveis, Grid, Flexbox, animações e `backdrop-filter`).
- JavaScript vanilla, sem framework ou dependências de npm.
- SVG inline para ilustrações.
- Content Security Policy (CSP) e cabeçalhos de segurança configurados.
- Git e GitHub para versionamento.
- GitHub Actions para verificações automatizadas.
- Vercel para hospedagem e publicação.
- Python para servidor local e validação estrutural.
- Node.js para execução opcional com o pacote `serve`.
- Unsplash e Pexels como provedores de mídia externa.

O projeto é um site estático: não possui backend, banco de dados ou processo de build.

## Estrutura do projeto

```
Ambar-hamburgueria/
├── .github/
│   └── workflows/
│       └── quality.yml       # Verificações automatizadas no GitHub Actions
├── css/
│   └── styles.css            # Estilos
├── js/
│   └── app.js                # Cardápio, carrinho e interface
├── scripts/
│   └── validate_site.py      # Validação estrutural do site
├── index.html                # Página principal
├── vercel.json               # Cabeçalhos HTTP de segurança
├── README.md
├── SECURITY.md
├── LICENSE
└── .gitignore
```

## Como executar localmente

É recomendado usar um servidor HTTP local, em vez de abrir o arquivo diretamente com `file://`.

### Python

Na pasta do projeto, execute:

```bash
python3 -m http.server 8080
```

Depois, abra o endereço local `localhost` na porta `8080` no navegador.

### Node.js (alternativa)

Com Node.js instalado, também é possível executar:

```bash
npx serve .
```

## Configuração opcional

Para personalizar os contatos demonstrativos, edite o objeto `CONFIG` no início de `js/app.js`:

```js
const CONFIG = Object.freeze({
  // Número com DDI + DDD, apenas dígitos. Vazio = desativado.
  whatsappNumber: '',

  // URLs HTTPS completas. Vazio = link não configurado.
  social: Object.freeze({
    instagram: '',
    facebook: '',
    youtube: ''
  }),

  deliveryFeeCents: 800, // taxa demonstrativa: R$ 8,00
  maxQty: 20             // limite por item
});
```

- **WhatsApp:** com um número válido configurado, o botão abre o WhatsApp com o resumo preenchido. A mensagem só é enviada se a pessoa confirmar no aplicativo.
- **Redes sociais:** configure URLs HTTPS reais para ativar os respectivos links.
- Não existem variáveis de ambiente, arquivos `.env` ou secrets necessários para executar o site.

> Antes de divulgar o site como negócio real, substitua todos os dados fictícios e configure contatos e informações verdadeiras.

## Verificações automatizadas

O workflow **Quality checks**, configurado em `.github/workflows/quality.yml`, é executado em pull requests e em atualizações da branch `main`. Ele verifica:

- Sintaxe JavaScript com `node --check js/app.js`.
- Arquivos obrigatórios, estrutura HTML, idioma, metadados, IDs duplicados, âncoras e recursos locais.
- Presença dos cabeçalhos de segurança esperados em `vercel.json`.

Para executar a validação estrutural localmente:

```bash
python3 scripts/validate_site.py
```

Essas verificações são automatizadas e estruturais; não substituem testes completos em navegadores, auditoria dinâmica de segurança ou avaliação manual de acessibilidade.

## Segurança e privacidade

- Política CSP restritiva e cabeçalhos HTTP de segurança configurados em `vercel.json`.
- Dados inseridos na interface são tratados com APIs como `textContent` e `createElement`, evitando inserir conteúdo do usuário como HTML.
- Observações do pedido passam por limpeza e limite de tamanho.
- O carrinho é armazenado somente em `sessionStorage` na sessão/aba atual; não é enviado a um servidor.
- Links externos configurados usam `rel="noopener noreferrer"`.
- Não há cookies próprios, analytics ou rastreadores de terceiros implementados. O carregamento de imagens e vídeo de serviços externos pode revelar ao respectivo provedor dados técnicos da conexão, como o endereço IP.
- Como não há backend, o projeto não implementa autenticação, banco de dados ou processamento remoto de pedidos.

Consulte o arquivo **SECURITY.md** para orientações de segurança e comunicação responsável de vulnerabilidades.

## Acessibilidade

O projeto inclui recursos como skip link, landmarks, foco visível, labels e textos alternativos, navegação por teclado e respeito à preferência `prefers-reduced-motion`. A presença desses recursos não significa que uma auditoria formal de conformidade tenha sido realizada.

## Hospedagem e publicação

A hospedagem e a publicação do site são realizadas pela **Vercel**. O repositório **GitHub** mantém o código-fonte e o histórico de alterações. A configuração de hospedagem e os cabeçalhos HTTP estão no arquivo `vercel.json`.

**GitHub Pages não é utilizado neste projeto.**

## Limitações conhecidas

- Este é um projeto demonstrativo; os produtos, preços, marca, endereço e depoimentos não representam um estabelecimento real.
- O carrinho é local e temporário. Não há checkout, pagamento, banco de dados, painel administrativo ou backend.
- O resumo pode ser copiado; o WhatsApp só abre com o número configurado e não envia mensagens automaticamente.
- Fotos e vídeo são recursos externos e dependem de conexão. Ilustrações SVG funcionam como alternativa visual para imagens de produtos quando a foto não carrega.
- WhatsApp e redes sociais permanecem desativados até que dados reais sejam configurados.

## Créditos e licenças

Projeto demonstrativo criado para fins educacionais e de portfólio.

O código-fonte é distribuído sob a licença **MIT** (consulte o arquivo **LICENSE**). Imagens e vídeo de terceiros permanecem sujeitos às respectivas licenças e condições de uso dos provedores; os créditos das fotografias utilizadas estão no rodapé do site e nas referências mantidas no projeto.

---

**Este repositório não deve conter senhas, tokens, chaves de API ou dados pessoais.**
