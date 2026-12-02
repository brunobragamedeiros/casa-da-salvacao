# A Casa do Desespero

Protótipo educacional 2D em navegador, com HTML, CSS, JavaScript e Phaser 3.
Inspirado em *A Doença para a Morte*, de Søren Kierkegaard.

O personagem é pixel art inspirado no autorretrato *Le Désespéré*, de Gustave Courbet.

## Como executar

Os módulos ES precisam de um servidor HTTP local (abrir o `index.html` direto no
navegador costuma falhar por restrição de `file://`).

No Terminal, dentro desta pasta:

```bash
cd ~/Projects/casa-do-desespero
python3 -m http.server 8080
```

Depois abra no navegador:

[http://localhost:8080](http://localhost:8080)

Para parar o servidor: `Ctrl+C` no Terminal.

## Controles

| Tecla | Ação |
| --- | --- |
| A / D (ou setas) | Andar |
| Espaço | Pular |
| E / Enter | Interagir / avançar diálogo |
| 1 / 2 | Escolher opção nos enigmas |

## Estrutura

- **Porão** — inconsciência do desespero (a televisão oferece um final: ficar e não ascender)
- **Escadaria** — descoberta e confronto com o eu
- **Sótão** — consciência de si; reflexão sobre tornar-se um eu (não uma “cura” automática)

## Arquivos

```
index.html
css/style.css
js/main.js
js/player.js
js/room.js
js/dialogue.js
js/house.js
js/textures.js
js/progress.js
js/scenes/
vendor/phaser.min.js
```
