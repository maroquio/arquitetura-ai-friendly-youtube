# Arquitetura AI-Friendly para Devs: o projeto da biblioteca

Código do curso em vídeo **[Arquitetura AI-Friendly para Devs: DDD, Clean Architecture e Monólito Modular](https://youtu.be/RVAuTGU3J8g)**,
do canal Ricardo Maroquio.

O curso constrói do zero o sistema de uma biblioteca em TypeScript com Bun, aplicando DDD estratégico
e tático, Clean Architecture, monólito modular e fatias verticais. O sistema tem três módulos: **Acervo**
(obras e exemplares), **Empréstimos** (leitores, prazos e devoluções) e **Multas** (atrasos e pagamentos).

## Um commit por capítulo

Cada capítulo que mexe no código tem um commit com uma tag `capitulo-M.A`, com o projeto exatamente
como ele termina no vídeo. A `main` é o projeto completo, como na aula 7.1.

```bash
git checkout capitulo-4.5          # o projeto no fim do capítulo 4.5
git diff capitulo-3.4 capitulo-3.5 # o que mudou no capítulo 3.5
git checkout main                  # de volta ao projeto completo
```

| Capítulo | Título (abre o vídeo no ponto certo) | Início | Código |
|---|---|---|---|
| 1.1 | [Por que arquitetura importa](https://youtu.be/RVAuTGU3J8g?t=0) | 00:00 | — |
| 1.2 | [O estudo de caso: uma biblioteca](https://youtu.be/RVAuTGU3J8g?t=445) | 07:25 | [`capitulo-1.2`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-1.2) |
| 2.1 | [Domínio e subdomínios](https://youtu.be/RVAuTGU3J8g?t=815) | 13:35 | — |
| 2.2 | [Linguagem ubíqua](https://youtu.be/RVAuTGU3J8g?t=1169) | 19:29 | [`capitulo-2.2`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-2.2) |
| 2.3 | [Contextos delimitados](https://youtu.be/RVAuTGU3J8g?t=1531) | 25:31 | — |
| 2.4 | [Mapa de contextos](https://youtu.be/RVAuTGU3J8g?t=1875) | 31:15 | — |
| 3.1 | [Objetos de valor](https://youtu.be/RVAuTGU3J8g?t=2225) | 37:05 | [`capitulo-3.1`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-3.1) |
| 3.2 | [Mais objetos de valor: prazo e dinheiro](https://youtu.be/RVAuTGU3J8g?t=2549) | 42:29 | [`capitulo-3.2`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-3.2) |
| 3.3 | [Entidades e identidade](https://youtu.be/RVAuTGU3J8g?t=2922) | 48:42 | [`capitulo-3.3`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-3.3) |
| 3.4 | [Agregados e invariantes](https://youtu.be/RVAuTGU3J8g?t=3267) | 54:27 | [`capitulo-3.4`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-3.4) |
| 3.5 | [Eventos de domínio](https://youtu.be/RVAuTGU3J8g?t=3627) | 1:00:27 | [`capitulo-3.5`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-3.5) |
| 3.6 | [Repositórios](https://youtu.be/RVAuTGU3J8g?t=3986) | 1:06:26 | [`capitulo-3.6`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-3.6) |
| 4.1 | [Camadas e a regra da dependência](https://youtu.be/RVAuTGU3J8g?t=4352) | 1:12:32 | — |
| 4.2 | [Casos de uso](https://youtu.be/RVAuTGU3J8g?t=4736) | 1:18:56 | [`capitulo-4.2`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-4.2) |
| 4.3 | [Testando o caso de uso com dublês](https://youtu.be/RVAuTGU3J8g?t=5069) | 1:24:29 | [`capitulo-4.3`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-4.3) |
| 4.4 | [Adaptador de entrada: HTTP](https://youtu.be/RVAuTGU3J8g?t=5409) | 1:30:09 | [`capitulo-4.4`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-4.4) |
| 4.5 | [Adaptador de saída: SQLite](https://youtu.be/RVAuTGU3J8g?t=5775) | 1:36:15 | [`capitulo-4.5`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-4.5) |
| 5.1 | [Monólito, microsserviços e o meio-termo](https://youtu.be/RVAuTGU3J8g?t=6171) | 1:42:51 | — |
| 5.2 | [Módulos e API pública](https://youtu.be/RVAuTGU3J8g?t=6539) | 1:48:59 | [`capitulo-5.2`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-5.2) |
| 5.3 | [Comunicação síncrona entre módulos](https://youtu.be/RVAuTGU3J8g?t=6886) | 1:54:46 | [`capitulo-5.3`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-5.3) |
| 5.4 | [Eventos de integração](https://youtu.be/RVAuTGU3J8g?t=7243) | 2:00:43 | [`capitulo-5.4`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-5.4) |
| 5.5 | [O módulo de multas](https://youtu.be/RVAuTGU3J8g?t=7630) | 2:07:10 | [`capitulo-5.5`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-5.5) |
| 5.6 | [Protegendo as fronteiras](https://youtu.be/RVAuTGU3J8g?t=7998) | 2:13:18 | [`capitulo-5.6`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-5.6) |
| 6.1 | [Camadas horizontais ou fatias verticais](https://youtu.be/RVAuTGU3J8g?t=8330) | 2:18:50 | — |
| 6.2 | [Uma fatia de consulta](https://youtu.be/RVAuTGU3J8g?t=8700) | 2:25:00 | [`capitulo-6.2`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-6.2) |
| 6.3 | [Uma funcionalidade nova, uma fatia nova](https://youtu.be/RVAuTGU3J8g?t=9039) | 2:30:39 | [`capitulo-6.3`](https://github.com/maroquio/arquitetura-ai-friendly-youtube/tree/capitulo-6.3) |
| 7.1 | [A aplicação completa](https://youtu.be/RVAuTGU3J8g?t=9387) | 2:36:27 | — |
| 7.2 | [Quando usar cada ideia](https://youtu.be/RVAuTGU3J8g?t=9755) | 2:42:35 | — |

Os capítulos sem tag são conceituais: explicam a ideia com diagramas, sem mudar o código.

## Como rodar

Requisito: [Bun](https://bun.sh) 1.4 ou mais novo.

```bash
bun install
bun test           # 26 testes, incluindo os que vigiam as fronteiras dos módulos
bunx tsc --noEmit  # checagem de tipos
bun run dev        # sobe a API em http://localhost:4000
```

Com a API no ar, em outro terminal:

```bash
# empresta o exemplar X1 para a leitora ana
curl -s -X POST localhost:4000/emprestimos -d '{"leitorId":"ana","exemplarId":"X1"}'

# devolve o exemplar
curl -s -X POST localhost:4000/devolucoes -d '{"leitorId":"ana","exemplarId":"X1"}'

# lista os empréstimos atrasados
curl -s localhost:4000/atrasados

# paga as multas pendentes da ana
curl -s -X POST localhost:4000/multas/pagamento -d '{"devedorId":"ana"}'
```

Para simular a passagem do tempo (e gerar atrasos e multas), suba a API com outra data:
`HOJE=2026-03-20 bun run dev`. Os leitores `ana` e `bruno` já existem, e o acervo tem os
exemplares `X1`, `X2` e `X3`. Os dados ficam em `biblioteca.sqlite`, criado na primeira execução.

## Onde fica cada coisa

```text
docs/                      regras do negócio e glossário (a linguagem ubíqua)
src/principal.ts           raiz de composição: liga os módulos e sobe o servidor
src/compartilhado/         HTTP e o barramento de eventos
src/modulos/acervo/        api.ts (a porta de entrada), modulo.ts e dominio/
src/modulos/emprestimos/   dominio/, fatias/ (emprestar, devolver, listar-atrasados), infra/,
                           portas.ts e contratos.ts (os eventos que publica)
src/modulos/multas/        api.ts, modulo.ts, dominio/ e fatias/ (registrar-multa, pagar-multas)
testes/arquitetura.test.ts vigia as fronteiras: um módulo só usa a API pública dos outros
```
