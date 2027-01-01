# Bateria de acompanhamento: especificação

Site para celular que toca um ritmo de bateria ou percussão em loop, para dois violões tocarem juntos. A prioridade é começar rápido: escolher o ritmo, ajustar o tempo e tocar.

**Uso previsto:** iPhone, som numa caixa Bluetooth, página aberta por um link do GitHub Pages.

## 1. Fluxo principal

1. Abrir o site. O último ritmo e BPM usados já aparecem selecionados.
2. Tocar num estilo. A primeira variação dele fica marcada e o BPM sugerido é carregado.
3. Se quiser, trocar a variação e ajustar o BPM.
4. Apertar play.
5. Ouvir a contagem de 4 tempos. O ritmo entra em seguida.
6. O loop toca sempre igual até alguém apertar parar.

Para repetir o último ritmo, basta abrir o site e apertar play.

Na primeira abertura de todas, o site começa em Pop Básico, 100 BPM.

## 2. Ritmos

São 6 estilos e 17 variações. A primeira de cada estilo é a padrão.

| Estilo | Variação | BPM | Compasso | Instrumentos e levada |
|---|---|---|---|---|
| Pop | Básico | 100 | 4/4 | Bumbo, caixa no 2 e no 4, chimbal em colcheias |
| Pop | Balada | 72 | 4/4 | Bumbo espaçado, aro da caixa no 2 e no 4, chimbal leve |
| Pop | Dançante | 118 | 4/4 | Bumbo em todos os tempos, caixa com palma, chimbal aberto no contratempo |
| Rock | Básico | 120 | 4/4 | Bumbo e caixa fortes, chimbal meio aberto |
| Rock | Balada 6/8 | 65 | 6/8 | Chimbal em três por tempo, caixa no 2º tempo do compasso |
| Rock | Rápido | 150 | 4/4 | Bumbo mais cheio, caixa no 2 e no 4, prato de condução |
| Reggae | One drop | 75 | 4/4 | Bumbo e aro juntos no 2 e no 4, chimbal acentuado no contratempo |
| Reggae | Rockers | 80 | 4/4 | Bumbo no 1 e no 3, caixa no 2 e no 4, chimbal aberto no contratempo |
| Reggae | Steppers | 70 | 4/4 | Bumbo em todas as colcheias, aro no 2 e no 4 |
| Samba | Tradicional | 95 | 2/4 | Surdo forte no 2º tempo, pandeiro, tamborim no teleco-teco, ganzá |
| Samba | Samba-canção | 65 | 2/4 | Surdo suave, pandeiro leve, ganzá |
| Samba | Partido-alto | 92 | 2/4 | Surdo, pandeiro com tapa bem marcado, tamborim |
| Pagode | Romântico | 75 | 2/4 | Tantã, pandeiro, repique de mão discreto |
| Pagode | Animado | 95 | 2/4 | Tantã, pandeiro, repique de mão cheio, tamborim |
| MPB | Bossa | 70 | 2/4 | Bumbo suave, aro na clave da bossa, vassourinha ou chimbal |
| MPB | Baião | 95 | 2/4 | Bumbo grave fazendo a zabumba, triângulo, aro |
| MPB | Ijexá | 88 | 4/4 | Agogô, congas, chocalho |

Samba e pagode têm som de roda, sem bateria completa.

**O que conta como 1 BPM:** o tempo que se marca com o pé. É a semínima em 4/4 e 2/4, e a semínima pontuada em 6/8.

**Ciclo:** todo ritmo é escrito num ciclo de 4 tempos. Isso dá um compasso de 4/4 ou dois compassos de 2/4 ou 6/8.

Os BPMs e as levadas são um ponto de partida, para ajustar de ouvido depois que vocês tocarem.

## 3. Controles

### BPM
- Vai de 40 a 200.
- Slider grande e botões −5, −1, +1 e +5.
- **Tap:** bater o dedo no ritmo da música. O BPM é calculado pela média das batidas, a partir da segunda. Depois de 2 segundos sem batida, a conta recomeça.
- Mudar o BPM com o som rolando vale na hora, sem parar nem reiniciar o ciclo.

### Play e parar
- Um único botão grande, ao alcance do polegar.
- Parar durante a contagem também funciona.

### Contagem
- 4 batidas de baqueta no BPM escolhido.
- Uma chave liga e desliga. Vem ligada.

### Trocar de ritmo com o som rolando
- O novo ritmo entra no início do próximo ciclo, sem silêncio e sem nova contagem.
- O BPM atual é mantido.
- Enquanto espera, o ritmo escolhido aparece como "próximo".
- Com o som parado, escolher um ritmo carrega o BPM sugerido.

### O que fica salvo
Estilo, variação, BPM e a chave da contagem, guardados no próprio aparelho.

## 4. Tela

- Uma tela só, sem rolagem nos iPhones atuais. Pensada para o celular em pé; deitado, vira duas colunas.
- De cima para baixo: estilos, variações, BPM, play.
- Botões com pelo menos 48 px de altura.
- Tema escuro e texto em português.
- O ritmo selecionado e o estado (parado, contando, tocando) são óbvios de relance.
- Sem luz ou animação na batida, porque o Bluetooth atrasa o som e a luz ficaria fora do ritmo.

## 5. Som

Cada peça é uma gravação real e curta. Um sequenciador dispara as peças na hora certa, então o BPM muda sem distorcer o som.

Para não soar robótico:
- cada batida tem intensidade própria;
- as peças mais repetidas alternam entre gravações diferentes, quando houver;
- volume e tempo variam muito pouco de uma batida para outra.

### Origem dos sons

Só entram gravações de uso livre. Os sons do Logic e do GarageBand ficam de fora, porque a licença da Apple [proíbe distribuir os samples avulsos](https://support.apple.com/en-uz/101908).

| Peças | Fonte |
|---|---|
| Bateria acústica | [Virtuosity Drums](https://github.com/sfzinstruments/virtuosity_drums) |
| Vassourinha | [Swirly Drums](https://github.com/sfzinstruments/karoryfer.swirly-drums) |
| Agogô, chocalho, triângulo, congas, palmas, contagem | [VCSL](https://github.com/sgossner/VCSL) |
| Zabumba | Bumbo sinfônico da VCSL, reafinado (único substituto) |
| Pandeiro e tamborim | Freesound, MeanRaccoon |
| Surdo | Freesound, igorfiche01 |
| Tantã | Freesound, justinrobert |
| Repique de mão | Freesound, BeppeB (repinique tocado com a mão) |
| Ganzá | Freesound, Ilson_Junior |

Todas são CC0. A origem de cada arquivo está em `CREDITOS.md`.

### Equilíbrio
- Ajustado para caixa Bluetooth, sem estourar no volume máximo.
- Todos os ritmos com volume parecido, para não dar susto na troca.

## 6. iPhone

- O som toca mesmo com o celular no silencioso, quando a versão do iOS permitir.
- A tela fica acesa enquanto toca e volta ao normal ao parar.
- Se uma ligação ou outro app interromper o som, o site volta para "parado" e basta apertar play.
- Funciona sem internet depois da primeira abertura completa. Vale adicionar à tela inicial, porque o Safari pode apagar os dados de sites que ficam dias sem uso.

## 7. Arquivos e publicação

```
index.html             tela, estilo e código
sw.js                  funcionamento offline
manifest.webmanifest   nome e ícone na tela inicial
icons/                 ícones
sons/                  gravações das peças
CREDITOS.md            origem e licença de cada som
```

- HTML, CSS e JavaScript puros, sem instalação nem etapa de build.
- Meta de tamanho: até 8 MB no total.
- Todos os caminhos são relativos, para funcionar em `usuario.github.io/repositorio/`.
- Quem publica no GitHub Pages é você, subindo a pasta inteira.
- Para testar no computador é preciso um servidor local. Abrir o `index.html` com dois cliques não carrega os sons.

## 8. Fora desta versão

- Viradas e variações automáticas
- Volume por instrumento
- Lista de músicas com ritmo e BPM salvos
- Indicador visual de batida
- Baixo, harmonia ou gravação
- Ajustes específicos para Android

## 9. Pronto quando

- [x] Com o site parado, dá para trocar de estilo e iniciar com 2 toques.
- [x] Os 17 ritmos tocam por 5 minutos sem falha nem atraso perceptível.
- [x] O BPM muda durante a música sem corte.
- [x] A troca de ritmo entra no início do ciclo e mantém o BPM.
- [x] O Tap acerta um metrônomo de 100 BPM com erro de até 2 BPM.
- [x] Ao reabrir, o último ritmo, o BPM e a contagem estão lá.
- [ ] Em modo avião, o site abre e toca depois da primeira visita.
- [ ] No iPhone, a tela não apaga enquanto toca.
- [x] Todo arquivo em `sons/` aparece em `CREDITOS.md`.
- [ ] Vocês dois tocaram com cada estilo e aprovaram o som.

Os itens marcados foram testados no Chrome do computador (os 5 minutos por ritmo, em relógio simulado). O modo avião funcionou lá com o servidor desligado. Falta confirmar no iPhone os itens em aberto.

## 10. Risco principal

Os sons e as levadas foram conferidos por medição (altura, volume e tempo), mas não de ouvido. Quem aprova o som são vocês.

Se algum instrumento não convencer, dá para gravar batidas soltas no iPhone e trocar os arquivos em `sons/`. Ao trocar, aumente `VERSAO_SONS` no `index.html`, senão os celulares continuam com a gravação antiga.
