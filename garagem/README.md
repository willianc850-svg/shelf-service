# Shelf Service — catálogo pessoal de miniaturas

App feito pra rodar 100% offline no seu celular, guardando tudo no próprio
aparelho (IndexedDB). Tem duas abas: **Coleção** (o que você já tem) e
**Quero ter** (lista de desejos, com link de compra).

## 1. Testar no computador antes de tudo

Não dá pra abrir `index.html` direto clicando duas vezes (o navegador
bloqueia o Service Worker em arquivo local `file://`). Rode um servidor
local simples na pasta do projeto:

```bash
cd garagem
python3 -m http.server 8080
```

Abra `http://localhost:8080` no navegador. Teste adicionar um carrinho,
tirar/anexar foto, exportar um JSON. Se algo já sair torto aqui, é mais
fácil de ajustar antes de virar APK.

## 2. Colocar o app num link público (necessário pra virar APK)

O PWABuilder (ferramenta que gera o APK) precisa de uma URL pública em
HTTPS. A forma mais simples e gratuita é o **GitHub Pages**:

1. Crie uma conta no [github.com](https://github.com) (se ainda não tiver).
2. O repositório deste app é [shelf-service](https://github.com/willianc850-svg/shelf-service).
3. Faça upload de **todos os arquivos desta pasta** (mantendo a estrutura
   de subpastas `assets/`, `icons/`) — pelo próprio site do GitHub tem a
   opção "Add file → Upload files", ou via `git push` se preferir.
4. Vá em **Settings → Pages** do repositório, em "Source" escolha a
   branch `main` e a pasta `/garagem`, salve.
5. Em alguns minutos o GitHub te dá uma URL tipo
   `https://willianc850-svg.github.io/shelf-service/`. Abra e confirme que o
   app carrega normalmente.

## 3. Gerar o APK com o PWABuilder

1. Acesse [www.pwabuilder.com](https://www.pwabuilder.com).
2. Cole a URL do GitHub Pages e clique em "Start".
3. Ele vai analisar o `manifest.json` e o Service Worker — os dois já
   estão prontos neste projeto, então deve aparecer tudo certo (ou "quase
   tudo"; pequenos avisos amarelos geralmente não impedem de gerar o APK).
4. Escolha a opção **Android** e gere o pacote. Ele oferece um APK
   assinado automaticamente — para uso pessoal (sem publicar na Play
   Store) isso já é suficiente.
5. Baixe o `.apk` gerado.

## 4. Instalar o APK no celular

1. Transfira o `.apk` pro celular (cabo USB, Google Drive, e-mail, etc.).
2. Ao abrir o arquivo no celular, o Android vai pedir permissão pra
   "instalar apps de fontes desconhecidas" — libere apenas para o app
   que você usou para abrir o arquivo (Gerenciador de Arquivos, por
   exemplo).
3. Instale normalmente. O ícone "Shelf Service" aparece na gaveta de apps.

Sempre que quiser atualizar o app (depois de mexer no código), é só
subir os arquivos novos no GitHub Pages e gerar um novo APK no
PWABuilder — os dados que já estão salvos no celular **não são
apagados**, porque ficam no armazenamento do navegador/WebView, não no
APK em si. (Se o pacote Android mudar de nome/assinatura, aí sim seria
necessário reinstalar do zero — evite gerar o APK mais de uma vez com
configurações diferentes.)

## 5. Configurar a sugestão de specs por IA (opcional)

Essa função só funciona com internet e com uma chave de API sua, colada
direto no app (Configurações → Sugestão de specs por IA). A chave fica
salva só no seu aparelho e nunca é incluída nos arquivos de exportação.

Escolha **um** provedor e crie uma chave gratuitamente:

- **Anthropic (Claude)**: [console.anthropic.com](https://console.anthropic.com)
- **OpenAI**: [platform.openai.com](https://platform.openai.com)
- **Google Gemini**: [aistudio.google.com](https://aistudio.google.com) — normalmente tem
  cota gratuita generosa, boa pedida pra um app de uso pessoal e esporádico.

Cole a chave nas Configurações do app, escolha o provedor e pronto — o
botão "Sugerir com IA" na ficha do carro real vai preencher motorização,
potência, torque etc. **A IA pode errar ou "chutar" specs — sempre
revise antes de salvar.**

## 6. Backup e compartilhamento

Em Configurações você tem:

- Exportar **Coleção** ou **Lista de desejos** separadamente em JSON, CSV ou PDF.
- **Exportar tudo (.zip)** — junta as duas listas em JSON/CSV/PDF mais
  as fotos originais, ideal pra mandar pra alguém ou guardar de backup.
- **Importar** um `.json` gerado pelo próprio Shelf Service (soma aos itens já
  existentes, não apaga nada).

## Estrutura dos arquivos

```
index.html        shell do app
styles.css        visual (tema escuro, acento amarelo)
db.js             IndexedDB — coleção e lista de desejos
ai.js             integração com Claude / OpenAI / Gemini
export.js         exportação JSON / CSV / PDF / ZIP e importação
app.js            toda a lógica de tela (listas, formulários, IA, config)
manifest.json     manifesto PWA (nome, ícones, cores)
sw.js             service worker (cache offline)
assets/fonts/     Oswald + IBM Plex Sans (embutidas, funciona offline)
assets/vendor/    jsPDF e JSZip (embutidos, funciona offline)
icons/            ícones do app
```
