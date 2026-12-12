# Segurança

Este é um **site estático demonstrativo**. Não processa pedidos reais, não coleta dados pessoais e não possui backend.

## Controles implementados

- **Content Security Policy (CSP)** restritiva (`default-src 'none'`, scripts/estilos apenas de `'self'`, mídia de domínios explícitos).
- **Permissions-Policy** desabilitando APIs desnecessárias (câmera, geolocalização, microfone, etc.).
- **Referrer-Policy**: `no-referrer`.
- Nenhum uso de `innerHTML` / `outerHTML` / `eval` com dados dinâmicos; criação de nós via `createElement` + `textContent`.
- Carrinho apenas em `sessionStorage` (escopo da aba; validação rigorosa na leitura).
- Sanitização de observações do pedido (remoção de caracteres de controle e de formatação bidirecional).
- Links externos com `rel="noopener noreferrer"` e validação de protocolo `https:`.
- Sem cookies, sem analytics, sem trackers de terceiros (exceto o carregamento de imagens/vídeo hospedados no Unsplash/Pexels).
- Sem formulários que enviam dados a servidores (`form-action 'none'`).

## Relato de vulnerabilidades

Como o projeto é demonstrativo e público, abra uma **Issue** no repositório descrevendo o problema. Não envie dados sensíveis.

## Aviso

Não utilize este código em produção sem revisão completa de segurança, acessibilidade e conformidade legal (LGPD e demais normas aplicáveis).
