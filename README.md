# Beauty Maybe Brand Studio

Central de estratégia, identidade visual e comunicação da Beauty Maybe.

- Repositório: **camilalordelo1/bmaybe-brand**.
- Código de referência: `main`.
- Publicação atual do GitHub Pages: `gh-pages`, pasta `/`.
- Página: https://camilalordelo1.github.io/bmaybe-brand/

## Direção atual de trabalho

A experiência das caixas, elogiada pelas clientes segundo a fundadora, orienta a personalidade da marca. As peças usam uma fonte diferente do desenho da logo: **Bricolage Grotesque 700–800** nos títulos e **DM Sans 400–700** nas informações. Os três arquivos SVG oficiais mantêm seus traçados originais.

O Brand Studio compara **três duplas de cores**, com inversão entre aplicações, inspiradas na lógica de duas cores da referência Nine. As duplas são propostas em avaliação; nenhuma está registrada no código como escolha final. A preferência do comparador é salva somente no navegador.

## Arquivos e uso

`index.html`, `brand-direction.css`, `brand-direction.js` e `assets/fonts/` formam a página. As fontes e suas licenças OFL ficam em `assets/fonts/`. Para conferir localmente:

```sh
python -m http.server 8766
```

Abra http://localhost:8766/. O HTML também contém uma versão de leitura sem JavaScript. Alterações de copy no renderizador devem ser refletidas nessa versão estática.

As 16 abas, o laboratório anterior de paletas, o simulador Instagram/TikTok, o calendário, as notas, as avaliações e as exportações continuam disponíveis. Dados são locais ao navegador e à origem do site; a página não publica nas redes sociais nem sincroniza o planejamento entre aparelhos.

As chaves existentes `bmay_tasks`, `bmay_posts`, `bmay_notes`, `bmay_metrics`, `bmay_logo`, `bmay_palette_v15` e `bmay_feedstudio_v1` são preservadas. O comparador usa `bmay_duo_v16`. Capas já editadas só recebem novas cores pela ação explícita **Aplicar paleta às capas**, após confirmação; capas com imagem são preservadas.
