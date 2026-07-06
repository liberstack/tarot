# 🔮 Tarot — Arcanos Maiores

Aplicação web de consulta oracular com os 22 Arcanos Maiores do Tarot. Feita em **JavaScript puro (vanilla)**, sem frameworks e sem build step — só abrir e usar.

> Projeto: `liberstack` · Repositório: `github.com/liberstack`

---

## 📖 Sobre o projeto

Esse app deixa a pessoa escolher entre quatro tipos de "leitura":

| Tipo | O que faz |
|---|---|
| **Carta do Dia** | Sorteia 1 carta. Fica salva no dia (não muda se recarregar a página). |
| **Três Cartas** | Sorteia 3 cartas para Passado · Presente · Futuro. Também fica salva no dia. |
| **Cruz Celta** | Sorteio de 10 cartas, o spread clássico e mais completo do Tarot. |
| **Todas as Cartas** | Mostra o baralho completo (22 arcanos), sem sorteio — é o "modo consulta". |

Cada carta pode ser clicada para abrir um **modal** com significado, palavras-chave e o significado invertido.

---

## 🧠 Como o código pensa (arquitetura)

O projeto segue o mesmo padrão dos outros trabalhos do liberstack: **cada arquivo tem uma responsabilidade só**. Isso facilita manutenção — se um dia você quiser trocar como as cartas são sorteadas, mexe só no `spreads.js` e não encosta no resto.

```
index.html      → estrutura da página (a "casca")
style.css       → toda a aparência (tema dark, dourado, serifado)
app.js          → o "maestro": liga clique do botão → sorteio → salvar → renderizar
spreads.js      → o "baralho": carrega o deck.json e sorteia as cartas
storage.js      → a "memória": salva e recupera leituras do localStorage
ui.js           → o "pincel": cria os elementos HTML na tela (cards, modal)
deck.json       → os dados: as 22 cartas, nomes, imagens, significados
```

### Fluxo de uma leitura (passo a passo)

1. Usuário clica em um botão (`.spread-btn`) → `app.js` escuta o clique.
2. `app.js` chama `setLoading(true)` (mostra "Consultando os arcanos...").
3. Depois de 800ms (um delay só de efeito, para simular "consulta"):
   - Se for **Carta do Dia** ou **Três Cartas**, primeiro verifica no `storage.js` se já existe uma leitura salva **desse mesmo dia**. Se existir, reusa. Se não, sorteia uma nova e salva.
   - Se for **Cruz Celta**, sorteia direto (sem cache diário).
   - Se for **Todas as Cartas**, ignora sorteio e mostra o baralho inteiro.
4. `ui.js` recebe os dados e desenha os cards na tela, com uma animação de "flip" (a carta vira, revelando a face).
5. Ao clicar numa carta já virada, abre o modal com os detalhes.

### Por que salvar a "Carta do Dia" no localStorage?

Para simular a tradição real do Tarot: a carta do dia é **uma só por dia**. O `storage.js` guarda a data junto com a leitura (`date: new Date().toDateString()`) e só reaproveita se a data bater com o dia atual. Se você abrir amanhã, sorteia uma carta nova.

---

## 🃏 Estrutura de dados (`deck.json`)

Cada carta é um objeto assim:

```json
{
  "id": 0,
  "name": "O Louco",
  "img": "assets/00.png",
  "keywords": "Início, espontaneidade, aventura",
  "meaning": "Um novo começo se apresenta...",
  "meaning_reversed": "Impulsividade e falta de direção..."
}
```

Se você quiser trocar os textos ou adicionar um novo baralho (por exemplo, os Arcanos Menores), é só editar/duplicar esse arquivo. Nenhum outro código precisa mudar, porque `spreads.js` e `ui.js` são "genéricos" — eles não têm textos de cartas escritos direto no código (hardcoded).

---

## ⚠️ Ponto de atenção: caminho das imagens e dos scripts

Duas coisas para conferir antes de rodar:

1. **`deck.json`** aponta as imagens para `assets/00.png`, `assets/01.png` etc. Você precisa ter uma pasta `assets/` na raiz do projeto com os 22 arquivos (`00.png` até `21.png`). Se a imagem não existir, o `ui.js` já trata isso — ele esconde a tag `<img>` e mostra o número do arcano como fallback (veja a função `onerror` no HTML gerado).

2. **`index.html`** carrega o script como:
   ```html
   <script type="module" src="js/app.js"></script>
   ```
   Ou seja, ele espera uma pasta `js/` contendo `app.js`, `spreads.js`, `storage.js` e `ui.js`. Organize os arquivos assim:

   ```
   /
   ├── index.html
   ├── style.css
   ├── deck.json
   ├── assets/
   │   ├── 00.png
   │   ├── 01.png
   │   └── ... até 21.png
   └── js/
       ├── app.js
       ├── spreads.js
       ├── storage.js
       └── ui.js
   ```

   Se os `.js` ficarem soltos na raiz (fora da pasta `js/`), a página vai carregar em branco e o console vai acusar erro 404 no `app.js`.

---

## 🛠️ Tecnologias usadas

- **HTML5** semântico
- **CSS3** puro (custom properties, grid, flexbox, animações, media queries para mobile/tablet/desktop)
- **JavaScript ES Modules** (import/export nativo do navegador — sem bundler, sem npm)
- **localStorage** para persistência da carta/leitura do dia
- Fontes via Google Fonts: `Cinzel` (títulos) e `Crimson Pro` (corpo de texto)

Nenhuma dependência externa de JS é usada — é 100% vanilla.

---

## 🚀 Rodando localmente

Como o projeto usa ES Modules (`type="module"`) e `fetch()` para carregar o `deck.json`, **não dá para abrir o `index.html` direto clicando duas vezes** (o navegador bloqueia `fetch` em arquivos locais por segurança/CORS). Você precisa de um servidor local simples:

```bash
# Opção 1: com Python (já vem instalado na maioria dos sistemas)
python3 -m http.server 8000

# Opção 2: com Node (se tiver o pacote instalado globalmente)
npx serve .
```

Depois é só abrir `http://localhost:8000` no navegador.

Para o passo a passo de publicar de verdade (GitHub Pages / Cloudflare Pages), veja o arquivo **`DEPLOY.md`**.