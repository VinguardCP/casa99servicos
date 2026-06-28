# Casa99 Landing Page Context

## Empresa

Casa99 Serviços Residenciais e Emergenciais atua com manutenção residencial em Americana, Santa Bárbara, Nova Odessa e Limeira.

Serviços principais:
- Elétrica residencial
- Hidráulica
- Caça vazamentos
- Desentupimentos
- Instalações
- Caixa d'água
- Caixa de gordura
- Persianas
- Limpeza de ar-condicionado

Fora de escopo:
- Obras grandes
- Linha branca

Conversão principal:
- WhatsApp: +55 19 99326-2929

Provas:
- Nota 5,0 no Google
- 6 avaliações
- Quase 11 anos de experiência

## Design

Direção visual:
- Serviço local confiável, rápido e humano
- Manual técnico claro com calor residencial
- Mascote como ativo principal
- Inspirado em clareza, navegação e prova social da Outserv, sem copiar estética
- Base visual adaptada do estudo `sitebase.md`

Cores:
- Verde profundo: `#013e37`
- Verde da logo: `#33ad51`
- Amarelo da logo: `#fead1b`
- Butter: `#ffefb3`
- Off-white: `#f8f9fa`
- Mint suave: `#c9f2e9`

Regras visuais:
- Tema claro, consistente em toda a página
- CTA principal em verde profundo com halo amarelo
- Cards com raio máximo de 8px
- Sem gradiente roxo/azul genérico
- Sem hero centrada genérica
- Sem três cards iguais como seção principal
- Usar logo e mascote fornecidos

## Estrutura atual

Arquivo principal:
- `index.html`
- `styles.css`
- `app.js`

Seções:
- Home
- Serviços
- Como funciona
- Clientes
- Contato

Funcionalidades:
- Navegação por âncoras
- Menu mobile
- Experiência SPA-like em página única
- Renderização progressiva por scroll com IntersectionObserver
- Barra de progresso com CSS scroll-driven animation
- Formulário com validação inline
- Envio do formulário para WhatsApp com mensagem preenchida
- Metatags SEO locais
- Schema JSON-LD de negócio local

## Checks obrigatórios

Antes de entregar nova versão:
- Verificar desktop e mobile
- Verificar ausência de overflow horizontal
- Verificar carregamento do logo e mascote
- Testar menu mobile
- Testar validação do formulário
- Testar link do WhatsApp
- Evitar links mortos
- Evitar placeholders
- Evitar em dash visível
