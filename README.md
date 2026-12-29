# WESLLEY KEY 8 ball poll

Sistema inicial de keys online com GitHub + Netlify + Netlify Blobs.

## Recursos
- Gerar de 1 a 1000 keys por lote (quantidade configurável).
- Validade: 1, 7 ou 30 dias, ou permanente. O prazo começa na primeira ativação.
- Definir limite de celulares por key; 0 significa ilimitado.
- Copiar todas as keys do lote.
- Listar, pesquisar, bloquear, liberar, excluir uma ou excluir todas as keys.
- Ver aparelhos vinculados e remover um aparelho.

## Publicação
1. Envie todos os arquivos desta pasta para um repositório GitHub.
2. No Netlify, escolha Add new site → Import an existing project e conecte o repositório.
3. Publish directory: `.`; não há comando de build.
4. Em Site configuration → Environment variables, adicione `ADMIN_TOKEN` com uma senha longa e exclusiva.
5. Faça novo deploy. Abra `/admin.html` e entre com o valor de `ADMIN_TOKEN`.

## Segurança e limitações
Nunca coloque ADMIN_TOKEN no código, no GitHub ou no app. A validação e as ações administrativas ocorrem em Netlify Functions. O identificador de aparelho nesta versão web é guardado no armazenamento local do navegador; ao integrar um app nativo, use um identificador de instalação protegido pelo app. Netlify Blobs não fornece transações para arbitrar simultaneamente várias ativações concorrentes; portanto, este protótipo serve para começar e testar, mas não é uma solução antifraude de alto risco.
