# Âmbar — Hamburgueria Autoral

**Projeto demonstrativo** de site institucional e cardápio interativo para uma hamburgueria fictícia.

Marca, história, nomes, preços, depoimentos, endereço e contatos são **fictícios**. Nenhum pedido real é processado, cobrado ou enviado automaticamente.

![Prévia do site](https://images.unsplash.com/photo-1639020715395-487e2d63b927?auto=format&fit=crop&q=70&w=800)

## Objetivo

Demonstrar um front-end moderno, acessível e seguro para:

- Apresentação da marca
- Cardápio filtrável com ilustrações SVG e fotos ilustrativas
- Carrinho de pedidos (persistência apenas em `sessionStorage` nesta aba)
- Resumo do pedido copiável ou enviável via WhatsApp (quando configurado)
- Layout responsivo, tema escuro e respeito a `prefers-reduced-motion`

## Tecnologias

- HTML5 semântico
- CSS moderno (variáveis, Grid, Flexbox, animações, `backdrop-filter`)
- JavaScript vanilla (sem frameworks, sem dependências de npm)
- SVG sprite inline para ilustrações
- Content Security Policy (CSP) restritiva
- Fotos de [Unsplash](https://unsplash.com) e vídeo de [Pexels](https://www.pexels.com) (licenças permissivas; créditos no rodapé e nesta seção)

Nenhuma biblioteca externa, nenhum build step, nenhum backend.

## Estrutura do projeto

```
Ambar-hamburgueria/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos
├── js/
│   └── app.js          # Lógica do cardápio, carrinho e UI
├── README.md
├── SECURITY.md
├── LICENSE
└── .gitignore
```

## Como executar localmente

### Opção 1 — Abrir direto

Como é um site estático, em muitos navegadores você pode abrir o `index.html` pelo explorador de arquivos.  
**Recomendado:** use um servidor HTTP local para evitar restrições de alguns recursos (`file://`).

### Opção 2 — Servidor simples (Python)

```bash
cd Ambar-hamburgueria
python3 -m http.server 8080
```

Acesse: [http://localhost:8080](http://localhost:8080)

### Opção 3 — Servidor com Node (se preferir)

```bash
npx serve .
```

## Configuração (opcional)

Edite o objeto `CONFIG` no início de `js/app.js`:

```js
const CONFIG = Object.freeze({
  // Número do WhatsApp: apenas dígitos, com DDI + DDD (ex.: '5571999999999')
  // Deixe vazio para desativar o botão de envio
  whatsappNumber: '',

  // URLs completas https:// das redes (vazio = botão “ainda não configurado”)
  social: Object.freeze({
    instagram: '',
    facebook: '',
    youtube: ''
  }),

  deliveryFeeCents: 800,  // taxa de entrega demonstrativa (R$ 8,00)
  maxQty: 20              // limite de unidades por item
});
```

- **WhatsApp**: ao clicar em “Enviar pelo WhatsApp”, o navegador abre o `wa.me` com o resumo pré-preenchido. O envio só ocorre se o usuário confirmar no aplicativo.
- **Redes sociais**: se a URL estiver vazia, o botão mostra um aviso ao invés de abrir link.

Não há variáveis de ambiente, `.env` ou secrets. Tudo é público e demonstrativo.

## Segurança

- CSP restritiva (`default-src 'none'`, scripts e estilos apenas de `'self'`, imagens/vídeos de domínios explícitos).
- Nenhum `innerHTML` com dados do usuário; uso de `textContent` e `createElement`.
- Sanitização de observações do pedido (remoção de caracteres de controle).
- Carrinho apenas em `sessionStorage` (não persiste entre abas/sessões e não é enviado a servidores).
- Links externos com `rel="noopener noreferrer"`.
- Sem cookies, sem analytics, sem rastreadores de terceiros (exceto o carregamento das imagens/vídeo hospedados no Unsplash/Pexels, que recebem IP do visitante — documentado no rodapé).
- Sem backend → sem SQL injection, CSRF de formulário, autenticação etc.

**Aviso:** este é um site estático de demonstração. Não use como base de produção sem revisão de segurança, acessibilidade e conformidade com legislação local (LGPD, etc.).

## Acessibilidade e qualidade

- Skip link, landmarks, ARIA onde necessário
- Foco visível, teclado funcional no menu e no carrinho
- Respeito a `prefers-reduced-motion`
- Textos alternativos e labels em botões/ícones
- Contraste adequado no tema escuro

## Publicação no GitHub / GitHub Pages

Repositório público: **[Ambar-hamburgueria](https://github.com/programadorcosta87-eng/Ambar-hamburgueria)**

1. O conteúdo desta pasta já está no repositório (sem arquivos sensíveis).
2. Ative GitHub Pages na branch principal (`main`), pasta `/` (root).
3. O site ficará disponível em `https://programadorcosta87-eng.github.io/Ambar-hamburgueria/`.

O meta `robots` está como `noindex, nofollow` por padrão (projeto demonstrativo). Remova ou altere se quiser indexação.

## Licença

Código-fonte sob licença **MIT** (veja `LICENSE`).

Imagens e vídeo de terceiros mantêm suas licenças originais (Unsplash / Pexels). Créditos estão no rodapé do site.

## Limitações conhecidas

- Pedidos não são processados: apenas resumo local + opcional abertura do WhatsApp.
- Fotos são ilustrativas e podem não representar exatamente o produto servido; se uma imagem externa falhar, a ilustração SVG permanece como fallback.
- WhatsApp e redes sociais vêm desabilitados até você preencher o `CONFIG`.
- Não há painel admin, backend ou banco de dados.
- Dependência de conexão para carregar fotos/vídeo externos (offline mostra as ilustrações SVG).

## Créditos

Projeto demonstrativo criado para fins educacionais e de portfólio.  
Fotos: Unsplash — Christian Agbede (Milkshake de Chocolate: [foto original](https://unsplash.com/photos/chocolate-milkshake-with-whipped-cream-and-cookies-p49qtDW866I)) e Createasea (Cheesecake de Frutas Vermelhas: [foto original](https://unsplash.com/photos/cheesecake-slices-are-plated-with-strawberries-and-drizzle-JojjSAwBxPc)); demais autores listados no rodapé.  
Vídeo: Pexels.

---

**Não há senhas, tokens, chaves de API ou dados pessoais neste repositório.**
