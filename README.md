# Shelf Service

App de um hobby: guardar a coleção de miniaturas automotivas.

Cada peça fica numa ficha. Dá para ver a miniatura (marca, escala, fotos, o que você pagou) e, junto, o carro de verdade (motor, potência, 0–100, o que mais quiser anotar). O que ainda não chegou na prateleira vai para **Quero ter**, com o link de onde comprar.

Funciona no celular, sem conta e sem servidor. A coleção fica gravada no próprio aparelho e continua disponível sem internet.

## Por dentro

A tela abre na coleção. **Grade** mostra a foto grande; **Lista** deixa a miniatura ao lado do nome. A lupa junta busca, filtro e ordenação.

![Coleção em grade e em lista](garagem/midia/colecao.gif)

Tocar numa peça abre a ficha. O botão **+**, no canto inferior direito, cadastra outra: fotos, dados da miniatura e a ficha técnica do carro real.

![Ficha de uma miniatura](garagem/midia/ficha.gif)

**Quero ter** é a lista do que ainda falta. Quando a miniatura chega, dá para marcar como comprada e ela passa para a coleção.

![Lista Quero ter](garagem/midia/quero-ter.gif)

Em **Ajustes** dá para trocar o idioma (português ou inglês), a cor de destaque, exportar a coleção ou a lista de desejos em JSON, CSV ou PDF, e gerar um zip com as fotos para backup. Importar um JSON do próprio Shelf Service soma aos itens que já estão no aparelho.

A sugestão de specs por IA é opcional. Ela pede internet e uma chave sua (Claude, OpenAI ou Gemini), salva só no aparelho. A IA erra: vale conferir a ficha antes de salvar.

## Usar no seu celular

Abra [willianc850-svg.github.io/shelf-service/garagem](https://willianc850-svg.github.io/shelf-service/garagem/) no navegador do celular.

No Chrome, no menu do navegador: **Adicionar à tela inicial** (ou **Instalar app**). O ícone SS aparece na gaveta, como um app. A coleção de quem instalou fica naquele aparelho. Abrir o mesmo link no celular de outra pessoa não mostra a sua coleção.

Para guardar uma cópia fora do aparelho, use **Ajustes → Exportar tudo**.

## Os GIFs

As imagens acima saem da pasta `garagem/midia/`. Quando os GIFs estiverem prontos, salve com estes nomes:

| Arquivo                       | O que mostra                   |
| ----------------------------- | ------------------------------ |
| `garagem/midia/colecao.gif`   | A coleção, em grade e em lista |
| `garagem/midia/ficha.gif`     | Abrir uma peça e ver a ficha   |
| `garagem/midia/quero-ter.gif` | A lista do que ainda falta     |

## Rodar no computador

O `index.html` não abre com dois cliques: o navegador bloqueia o app em endereço `file://`. Na pasta `garagem`:

```bash
npx --yes serve -l 8080
```

Abra `http://localhost:8080`.

## Arquivos

O app está na pasta `garagem/`:

```
garagem/index.html        tela
garagem/styles.css        visual
garagem/app.js            listas, fichas, ajustes
garagem/db.js             coleção e lista de desejos no aparelho
garagem/i18n.js           português e inglês
garagem/ai.js             sugestão de specs
garagem/export.js         JSON, CSV, PDF, zip e importação
garagem/manifest.json     nome, ícone e cores do app
garagem/sw.js             uso offline
garagem/assets/           fontes e bibliotecas embutidas
garagem/icons/            ícone SS
garagem/midia/            GIFs deste texto
```
