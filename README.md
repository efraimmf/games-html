# Jogos do PlayZulo em HTML

Abra `index.html` nesta pasta para escolher um jogo. Para abrir um jogo sozinho, abra o `index.html` da pasta dele. As páginas funcionam localmente, sem instalação, build ou acesso à rede.

Cada jogo empacota o próprio HTML, CSS, JavaScript e assets. Para publicar ou carregar em uma WebView, mantenha a pasta daquele jogo inteira e use o `index.html` como ponto de entrada. Os caminhos são relativos à pasta de cada jogo.

| Pasta | Mecânica preservada |
| --- | --- |
| `tocar-nas-bolhas` | Bolhas surgem em posições aleatórias e estouram com som e partículas. O intervalo diminui de 2.000 ms até 600 ms conforme os toques. |
| `o-jardim-que-acorda` | Toques no cenário plantam flores e toques nas flores fazem as pétalas pulsarem. O jardim mantém até 25 flores ativas. |
| `arrastar-formas` | Peças e silhuetas são embaralhadas a cada rodada. As 11 rodadas progridem de 3 a 5 peças e depois reiniciam. Pelo teclado, selecione uma peça e confirme no encaixe. |
| `cores-dos-bichinhos` | 12 bichinhos em 3 páginas, com 8 cores cíclicas para cada um. A lista segue o componente jogável do repositório. |
| `memoria-dos-bichinhos` | 10 níveis com 4 a 12 cartas. Os pares errados voltam a fechar e o último nível oferece um botão para recomeçar. |

O código original usa componentes React dentro de páginas Next.js, animações do Framer Motion e áudio via Howler. Esta versão usa o DOM, CSS e áudio nativo do navegador. Os MP3 vieram de `public/sounds`, as capas e cartas foram redimensionadas a partir de `public/images` e os contornos dos bichinhos foram incorporados como SVGs da Lucide.
