# telmomaciel9.github.io

Site pessoal de Telmo Maciel, em português e inglês: <https://telmomaciel9.github.io>

HTML, CSS e JavaScript sem dependências nem passo de build. O GitHub Pages serve os ficheiros tal como estão.

| Ficheiro | O que tem |
| --- | --- |
| `index.html` | Todo o conteúdo, nas duas línguas |
| `assets/site.css` | Estilos e animações |
| `assets/site.js` | A régie, a troca de língua e o botão de copiar |
| `assets/img/` | Imagens. As que terminam em `-t` são as miniaturas dos botões (240×150) |

## Ver no computador

```bash
python3 -m http.server 8000
```

Depois abrir <http://localhost:8000>.

## Mudar o conteúdo

- **Textos:** cada frase tem duas versões, `data-l="pt"` e `data-l="en"`. Mudar sempre as duas.
- **Projetos:** cada um é um bloco `<details class="proj">`. A régie lê daí o nome, a cor (`--c` e `--t`), a miniatura (`data-thumb`), o resumo, os factos e as imagens (`.shot`). Para juntar um projeto basta copiar um bloco. Com mais de dez, acertar o número de colunas em `.bus`, no CSS.
- **Fotografia:** substituir `assets/img/retrato.webp` (ideal: 1000×1000 ou maior) e `retrato-t.webp`.

As imagens do Entre Linhas, da App Start Point, do Protocolo e do futsal usam dados fictícios.
