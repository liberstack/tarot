# 🚀 Deploy — Tarot (Arcanos Maiores)

Guia passo a passo para colocar o projeto no ar. Como é um site 100% estático (sem backend, sem build step), o deploy é simples: **só precisa hospedar os arquivos**.

Antes de qualquer coisa, confira a seção "Ponto de atenção" do `README.md` — organize os arquivos na estrutura de pastas certa (`js/` com os módulos, `assets/` com as imagens) antes de publicar.

---

## ✅ Checklist antes do deploy

- [ ] `index.html`, `style.css` e `deck.json` na raiz do projeto
- [ ] `app.js`, `spreads.js`, `storage.js` e `ui.js` dentro de uma pasta `js/`
- [ ] Pasta `assets/` com as 22 imagens (`00.png` a `21.png`)
- [ ] Testado localmente com um servidor (`python3 -m http.server` ou `npx serve`) e sem erros no console

---

## Opção 1 — GitHub Pages

### Passo 1: criar o repositório

Se ainda não existe, crie um repositório novo no GitHub (pode ser dentro da conta `liberstack`).

```bash
git init
git add .
git commit -m "Primeira versão do Tarot — Arcanos Maiores"
git branch -M main
git remote add origin https://github.com/liberstack/NOME-DO-REPO.git
git push -u origin main
```

### Passo 2: ativar o GitHub Pages

1. No repositório, vá em **Settings** → **Pages** (barra lateral esquerda).
2. Em **Build and deployment** → **Source**, selecione **Deploy from a branch**.
3. Em **Branch**, escolha `main` e a pasta `/ (root)`.
4. Clique em **Save**.

### Passo 3: aguardar e acessar

O GitHub leva de 1 a 3 minutos para publicar. O endereço final segue o padrão:

```
https://liberstack.github.io/NOME-DO-REPO/
```

### Atualizando o site depois

Toda vez que você der `git push` na branch `main`, o GitHub Pages atualiza sozinho (mesmo processo, leva alguns minutos).

```bash
git add .
git commit -m "Ajuste no significado das cartas"
git push
```

---

## Opção 2 — Cloudflare Pages

Vantagem sobre o GitHub Pages: build mais rápido, domínio customizado mais fácil de configurar, e um painel de preview por deploy.

### Passo 1: conectar o repositório

1. Acesse [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create application** → aba **Pages** → **Connect to Git**.
2. Autorize o acesso ao GitHub e selecione o repositório do projeto.

### Passo 2: configurar o build

Como não há build step (é HTML/CSS/JS puro), a configuração é mínima:

| Campo | Valor |
|---|---|
| **Framework preset** | `None` |
| **Build command** | *(deixe vazio)* |
| **Build output directory** | `/` (raiz) |

### Passo 3: deploy

Clique em **Save and Deploy**. A Cloudflare vai gerar uma URL do tipo:

```
https://NOME-DO-REPO.pages.dev
```

### Atualizando o site depois

Mesma lógica do GitHub Pages: um `git push` na branch conectada (geralmente `main`) dispara um novo deploy automaticamente. A Cloudflare ainda te dá **preview deploys** automáticos para outras branches/PRs — útil para testar mudanças antes de ir para produção.

---

## 🔍 Erros comuns pós-deploy (e como resolver)

| Sintoma | Causa provável | Solução |
|---|---|---|
| Página em branco, console mostra erro 404 em `app.js` | Script `js/app.js` referenciado no HTML mas os arquivos `.js` não estão dentro de uma pasta `js/` | Mover `app.js`, `spreads.js`, `storage.js`, `ui.js` para `/js/` |
| Cartas aparecem só com número, sem imagem | Pasta `assets/` ausente ou nomes de arquivo diferentes de `00.png`...`21.png` | Conferir se as imagens existem e batem com o campo `img` do `deck.json` |
| `deck.json` não carrega (baralho vazio) | Abrindo o `index.html` direto do disco (`file://`), sem servidor | Sempre publicar via GitHub Pages/Cloudflare Pages, ou testar local com `python3 -m http.server` |
| Leitura do dia não muda mesmo em dias diferentes | Cache do navegador ou relógio do sistema desatualizado | Verificar `localStorage` (dev tools → Application → Local Storage) e limpar a chave `tarot_daily` se necessário |

---

## 💡 Dica extra

Como o projeto não tem nenhuma variável de ambiente, chave de API ou segredo, **não existe risco de vazar credenciais no deploy** — pode publicar o repositório como público sem preocupação nesse sentido.