# myDrums

Bateria no navegador. Nove pads disparam os áudios originais do projeto, pelo teclado, pelo clique ou pelo toque.

**No ar:** [https://my-drums.vercel.app](https://my-drums.vercel.app)

## O que é

Cada letra do arranjo abaixo toca um arquivo WAV. Dá para improvisar ao vivo ou escrever uma sequência e ouvir ela de volta, um caractere por vez.

O app foi reescrito em React, com TypeScript, Vite e Tailwind CSS. Os sons em `public/sounds` são os mesmos da versão anterior, feita em HTML, CSS e JavaScript.

## Como tocar

| Ação | O que acontece |
| --- | --- |
| Soltar `Q` `W` `E` `A` `S` `D` `Z` `X` `C` | Toca o som da tecla. O mapeamento usa o código físico (`KeyQ`, `KeyS`…), como antes. |
| Clicar ou tocar no pad | O som sai na hora. O pad acende por 300 ms. |
| Escrever no campo e apertar **Tocar** | Cada caractere entra 250 ms depois do anterior. Espaço e letra sem pad viram pausa. Maiúsculas e minúsculas tocam a mesma tecla. Apertar **Tocar** de novo reinicia a sequência. |

Com o campo de composição focado, as teclas também disparam o som na hora. Era assim na versão anterior.

## Capturas de tela

Desktop, com o kit centralizado:

![myDrums no desktop](docs/screenshots/desktop.png)

Celular, com os pads em tamanho de toque:

![myDrums no celular](docs/screenshots/mobile.png)

O pad acende em amarelo enquanto está pressionado:

![Pad C aceso](docs/screenshots/toque.png)

## Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- Áudios WAV originais em `public/sounds`

## Como rodar

É preciso ter o Node.js 20 ou mais recente.

```bash
npm install
npm run dev
```

O Vite sobe em [http://localhost:5173](http://localhost:5173).

Build de produção, com checagem de tipos:

```bash
npm run build
npm run preview
```

`npm run lint` roda o Oxlint.

## Publicação

O site é estático. Na Vercel, o preset do Vite publica a pasta `dist`. O endereço do projeto é [https://my-drums.vercel.app](https://my-drums.vercel.app).

## Acessibilidade

- Os pads são botões com nome acessível (`Tocar som da tecla Q`, e o mesmo para as outras letras).
- O estado aceso vai em `aria-pressed`.
- Uma região `aria-live` confirma a tecla tocada.
- O campo de composição tem `label` e um texto de ajuda ligado por `aria-describedby`.
- O foco do teclado fica visível.
- No celular, cada pad passa de 44 px e usa `touch-action: manipulation`.
- Quem prefere menos movimento não vê a animação de escala. A cor do toque continua.

## Código

```
public/sounds/                  áudios originais
src/data/pads.ts                as nove teclas e os tempos
src/hooks/useKeyboard.ts        escuta teclas na janela
src/hooks/useDrumKeyboard.ts    traduz o código da tecla no pad
src/hooks/useDrumKit.ts         áudio, brilho e composição
src/components/                 pads, grade e formulário
```

O S do teclado continua apontando para `keys.wav`. O arquivo e o `data-key` da versão anterior já se chamavam `keys`, porque `event.code` de S é `KeyS`.

## Repositório

[Gustavo Godoy (Godoy94)](https://github.com/Godoy94/myDrums)
