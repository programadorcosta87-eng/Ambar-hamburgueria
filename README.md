# Âmbar — Hamburgueria Autoral

Projeto demonstrativo de site institucional e cardápio interativo para uma hamburgueria fictícia. Marca, produtos, preços, depoimentos, endereço e contatos são ilustrativos; nenhum pedido real é processado.

## Publicação

- **Hospedagem:** Vercel.
- **Código-fonte e versionamento:** GitHub.
- **Versão:** 1.0.0.
- **Formato:** site estático.
- **GitHub Pages:** não utilizado.

## Funcionalidades

- Apresentação institucional.
- Cardápio com filtros por categoria e detalhes dos produtos.
- Carrinho demonstrativo com ajuste de quantidades e cálculo de valores.
- Resumo do pedido para copiar ou abrir no WhatsApp, quando configurado.
- Layout responsivo, tema escuro, navegação por teclado e suporte a preferência por movimento reduzido.

## Tecnologias e ferramentas

- HTML5, CSS moderno e JavaScript vanilla.
- SVG para ilustrações.
- Git e GitHub para versionamento.
- GitHub Actions para verificações automatizadas.
- Vercel para hospedagem.
- Python para servidor local e validação estrutural.
- Node.js e pacote `serve` como alternativa de servidor local.
- Unsplash e Pexels como provedores de mídia externa.

Não há framework, dependências de npm obrigatórias, backend, banco de dados ou etapa de build.

## Estrutura

```
Ambar-hamburgueria/
├── .github/
│   └── workflows/
│       └── quality.yml
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── scripts/
│   └── validate_site.py
├── index.html
├── vercel.json
├── README.md
├── SECURITY.md
├── LICENSE
└── .gitignore
```

## Execução local

Na pasta do projeto, inicie um servidor HTTP com uma das opções:

**Python**
```bash
python3 -m http.server 8080
```

**Node.js**
```bash
npx serve .
```

Acesse `localhost` na porta `8080` ao usar Python. O servidor alternativo informa o endereço local no terminal.

## Configuração de contatos

Os valores opcionais ficam no objeto `CONFIG`, no início de `js/app.js`:

```js
const CONFIG = Object.freeze({
  whatsappNumber: '',
  social: Object.freeze({
    instagram: '',
    facebook: '',
    youtube: ''
  }),
  deliveryFeeCents: 800,
  maxQty: 20
});
```

Informe o número do WhatsApp com DDI e DDD, somente dígitos, e URLs HTTPS para as redes sociais. Campos vazios mantêm essas opções desativadas. O WhatsApp abre uma mensagem preenchida, mas o envio depende da confirmação da pessoa no aplicativo.

## Verificações

O workflow **Quality checks** é executado em pull requests e atualizações da branch principal. Ele verifica a sintaxe JavaScript, arquivos e estrutura HTML, referências a recursos locais e os cabeçalhos de segurança definidos na configuração de hospedagem.

Para executar a validação estrutural localmente:

```bash
python3 scripts/validate_site.py
```

Essas verificações não substituem testes completos em navegadores, auditoria dinâmica de segurança ou avaliação formal de acessibilidade.

## Segurança, privacidade e acessibilidade

- A configuração de hospedagem define uma Content Security Policy (CSP) e outros cabeçalhos HTTP de segurança.
- A interface utiliza APIs como `textContent` e `createElement` para inserir conteúdo, e limita e higieniza as observações do pedido.
- O carrinho permanece no `sessionStorage` da sessão/aba atual e não é enviado a um servidor.
- Links externos configurados usam `rel="noopener noreferrer"`.
- Não há cookies próprios, analytics ou rastreadores de terceiros implementados. Serviços externos de mídia podem receber dados técnicos da conexão, como o endereço IP.
- O site inclui skip link, landmarks, foco visível, labels, descrições acessíveis das ilustrações e navegação por teclado.
- Não há autenticação, processamento remoto de pedidos ou armazenamento em servidor.

Consulte **SECURITY.md** para orientações de segurança e comunicação de vulnerabilidades.

## Limitações

Este projeto é apenas demonstrativo. Não possui checkout, pagamento, banco de dados, painel administrativo ou backend. O carrinho é temporário e local. Produtos, preços, marca, endereço e depoimentos devem ser substituídos por informações reais antes de qualquer uso comercial. Imagens e vídeos externos dependem da disponibilidade dos respectivos provedores.

## Créditos e licença

Projeto criado para fins educacionais e de portfólio. O código-fonte é distribuído sob a licença **MIT**, descrita em **LICENSE**. Imagens e vídeos de terceiros seguem as licenças e condições dos respectivos provedores; os créditos estão no rodapé do site e nas referências do projeto.

---

Não inclua senhas, tokens, chaves de API ou dados pessoais neste repositório.
