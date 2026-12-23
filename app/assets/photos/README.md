# Fotografias

Derivados otimizados das fotografias do site. O nome segue `{ID}-{largura}.webp`, por exemplo `F-01-480.webp`, com os IDs de `docs/photography.md`.

- O componente `Photo` agrupa as larguras de cada ID e monta o `srcset`.
- Os originais em PNG ficam fora do repositório.
- Para gerar os derivados: `npm run photos:optimize -- <pasta dos originais> app/assets/photos [IDs]`. O script usa o Microsoft Edge instalado no Windows.
- Ao trocar uma imagem, atualize dimensões e texto alternativo em `app/content/photos.ts` e a origem em `docs/assets.md`.
