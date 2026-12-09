# PPO ESTÚDIOS — projeto para Visual Studio Code

Projeto front-end da plataforma PPO Estúdios, com autenticação Supabase, perfis associados à conta, catálogo, pesquisa e interface responsiva.

## Estrutura
- `index.html` — páginas e componentes.
- `styles.css` — identidade visual, responsividade e animações.
- `app.js` — autenticação, perfis, catálogo e pesquisa.
- `supabase-config.js` — URL e chave pública do Supabase.
- `supabase/schema.sql` — tabela de perfis e políticas RLS.
- `assets/posters/` — cartazes SVG individuais.
- `assets/favicon.svg` — ícone da plataforma.

## Configuração obrigatória do Supabase
1. Crie ou selecione seu projeto no Supabase.
2. Abra `supabase/schema.sql`, copie o conteúdo e execute em **SQL Editor** no painel Supabase.
3. Em **Project Settings → API**, copie a Project URL e a chave pública (publishable/anon).
4. Edite `supabase-config.js` e substitua os dois valores de exemplo.
5. Em **Authentication → URL Configuration**, configure a URL local e a URL final do site em Site URL / Redirect URLs.
6. Em **Authentication → Providers → Email**, configure a confirmação de e-mail conforme desejar.

**Segurança:** nunca coloque a chave `service_role` no front-end. A chave pública/anon é a apropriada para o navegador quando as políticas RLS estão ativas. Não desative RLS.

## Executar no VS Code
1. Extraia a pasta do ZIP.
2. Abra a pasta `ppo-estudios-estreia` no VS Code.
3. Instale a extensão **Live Server**.
4. Clique com o botão direito em `index.html` → **Open with Live Server**.
5. O navegador abrirá o site. Sem configurar o Supabase, a interface aparece, mas o login real não funciona.

## Antes de publicar
- Configure as URLs de autenticação do domínio definitivo.
- Configure HTTPS no provedor de hospedagem.
- Substitua os cartazes conceituais pelos pôsteres finais aprovados da PPO.
- Adicione páginas reais de Termos de Uso e Política de Privacidade e os contatos de suporte.
- Teste cadastro, confirmação de e-mail, login, recuperação de senha, sessão, criação/edição/exclusão de perfis e regras RLS.
- Configure domínio e hospedagem.

## Limites desta entrega
A base de código e o SQL estão organizados, mas este ZIP não contém credenciais do seu Supabase, domínio, hospedagem ou vídeos de reprodução. Os cartazes incluídos são artes gráficas SVG conceituais personalizadas com os títulos, não artes oficiais finais aprovadas. A tela de detalhe informa que a reprodução será adicionada posteriormente.


## Estreia global PPO (adicionado)

A camada de estreia foi adicionada sem reescrever o catálogo, o login, os perfis, `app.js` ou `styles.css`. Ela usa `premiere-gate.js`, `premiere-gate.css` e a tabela do Supabase.

### Configurar agora
1. Abra o projeto novo **PPO ESTÚDIOS** (URL terminada em `nvhifuyqxzqkgnxywwgq.supabase.co`).
2. Vá em **SQL Editor → New query**. Primeiro abra `supabase/schema.sql`, copie tudo e execute para criar os perfis. Depois faça outra query com `supabase/premiere-control.sql` para criar o controle da estreia. O cronograma inicial já está definido para **09/12/2026 às 13:00** (liberação) e **17:00** (estreia), horário de Brasília.
3. No site, crie sua conta com o e-mail administrador escolhido e confirme o endereço pelo e-mail recebido. Depois vá ao Supabase em **Authentication → Users**, localize essa conta e copie o UUID exibido. (Se preferir, pode criar o usuário em Authentication → Users.)
4. No SQL Editor, execute o comando abaixo, trocando o texto pelo seu UUID: `update public.premiere_control set owner_id = 'SEU-UUID-AQUI' where id = 1;`
5. Publique a pasta inteira no mesmo endereço de hospedagem. Não publique apenas o `index.html`: os novos arquivos `premiere-gate.js` e `premiere-gate.css` também precisam estar juntos.
6. Abra o site. O botão ⚡ no canto inferior direito abre o painel privado. Entre com o e-mail e a senha da conta autorizada para mudar os horários, começar agora, pausar ou reativar.

### Como funciona
- Antes de `available_at`, a página informa quando o acesso será liberado.
- Entre `available_at` e `premiere_at`, todos veem o mesmo contador, sincronizado com `server_now` do Supabase.
- Na hora da estreia, a sequência de apresentação começa no ponto correspondente ao horário global. Ela dura cerca de 1 minuto e 25 segundos; quem entrar depois da sequência verá diretamente o site normal.
- Os navegadores consultam o cronograma a cada 5 segundos para receber alterações feitas no painel.
- O site original continua atrás da camada e aparece automaticamente ao fim da apresentação.

**Importante:** mantenha a chave pública/publishable existente no `supabase-config.js`; nunca use `service_role` no navegador. O painel só permite alterações depois que o UUID da conta administradora estiver definido em `owner_id`.
