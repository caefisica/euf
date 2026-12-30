---
title: Espectros de emisión, dispersión y absorción
topics: [atomos]
paper: false
---
# pt
Considere a situação ilustrada na figura. Uma fonte de luz S desconhecida é diretamente detectada pelo espectrômetro D1. Parte da luz é espalhada por um meio frio M e detectada pelo espectrômetro D2. Finalmente, a luz de S que atravessa M é detectada pelo espectrômetro D3. Considere que os espectrômetros estão perfeitamente calibrados.

![A luz da fonte S vai diretamente ao espectrômetro D1 por um caminho. Por outro caminho ela chega ao meio M. A luz que atravessa M em linha reta chega a D3. A luz espalhada por M para o lado chega a D2.](fm1a-montaje.svg)

Assinale a alternativa abaixo que consistentemente representa os espectros da luz (intensidade por comprimento de onda $\lambda$, em unidades arbitrárias) em D1, D2 e D3, respectivamente.

- [x] ![D1: curva contínua com dois máximos largos. D2: linhas em 3, 5, 7, 9 e 11, cada vez mais baixas. D3: a curva de D1 com vales em 3, 5, 7, 9 e 11, cada vez menos profundos.](fm1a-opcion-1.svg)
- [ ] ![D1: curva contínua com pouca luz em 11. D2: linhas em 3, 5, 7, 9 e 11, cada vez mais altas. D3: a curva de D1 com vales nas mesmas posições, cada vez menos profundos.](fm1a-opcion-2.svg)
- [ ] ![D1: curva contínua. D2: linhas em 2, 4, 7, 9 e 11. D3: a curva de D1 com vales em 2, 4, 9 e 11, mas com um pico em 7.](fm1a-opcion-3.svg)
- [ ] ![D1: curva contínua. D2: linhas em várias posições. D3: a curva de D1 com picos nessas posições.](fm1a-opcion-4.svg)
- [ ] ![D1: curva contínua. D2: linhas em várias posições. D3: a curva de D1 com vales nessas posições e um vale a mais em 1.](fm1a-opcion-5.svg)

# es
Considera la situación de la figura. Una fuente de luz S desconocida se detecta directamente con el espectrómetro D1. Una parte de la luz es dispersada por un medio frío M y se detecta con el espectrómetro D2. Por último, la luz de S que atraviesa M se detecta con el espectrómetro D3. Considera que los espectrómetros están perfectamente calibrados.

![La luz de la fuente S va directamente al espectrómetro D1 por un camino. Por otro camino llega al medio M. La luz que atraviesa M en línea recta llega a D3. La luz que M dispersa hacia un lado llega a D2.](fm1a-montaje.svg)

Marca la alternativa que representa de forma consistente los espectros de la luz (intensidad por longitud de onda $\lambda$, en unidades arbitrarias) en D1, D2 y D3, respectivamente.

- [x] ![D1: curva continua con dos máximos anchos. D2: líneas en 3, 5, 7, 9 y 11, cada vez más bajas. D3: la curva de D1 con valles en 3, 5, 7, 9 y 11, cada vez menos profundos.](fm1a-opcion-1.svg)
- [ ] ![D1: curva continua con poca luz en 11. D2: líneas en 3, 5, 7, 9 y 11, cada vez más altas. D3: la curva de D1 con valles en las mismas posiciones, cada vez menos profundos.](fm1a-opcion-2.svg)
- [ ] ![D1: curva continua. D2: líneas en 2, 4, 7, 9 y 11. D3: la curva de D1 con valles en 2, 4, 9 y 11, pero con un pico en 7.](fm1a-opcion-3.svg)
- [ ] ![D1: curva continua. D2: líneas en varias posiciones. D3: la curva de D1 con picos en esas posiciones.](fm1a-opcion-4.svg)
- [ ] ![D1: curva continua. D2: líneas en varias posiciones. D3: la curva de D1 con valles en esas posiciones y un valle de más en 1.](fm1a-opcion-5.svg)

# pistas
1. Los átomos de un medio frío absorben solo ciertas longitudes de onda. ¿Qué hacen después con esa luz?
2. D2 no ve la fuente: solo le llega lo que M reemite hacia un lado.
3. Lo que aparece en D2 es lo que falta en D3. Compara posiciones y tamaños.

# errores
1. Las posiciones coinciden, pero los tamaños no: las líneas más altas de D2 corresponden a los valles menos profundos de D3. Donde M dispersa más luz, a D3 le tiene que faltar más.
2. En 7, D3 tiene un pico en lugar de un valle. El medio está frío y no agrega luz en la dirección del haz: la que dispersa en 7 tiene que faltar en D3.
3. D3 muestra picos donde debería haber valles. La luz que M dispersa sale del haz, así que en esas longitudes de onda llega menos a D3.
4. D3 tiene un valle en 1 sin una línea en D2. Si M hubiera absorbido esa luz, la habría reemitido y D2 la vería.

# solución
Los átomos de M absorben la luz solo en las longitudes de onda de sus transiciones y la reemiten en todas direcciones. Con eso se arma lo que ve cada espectrómetro.

**D1: la fuente.** Recibe la luz sin pasar por M: un espectro continuo.

**D2: la luz dispersada.** No está en la línea del haz, así que solo recibe lo que M reemite hacia un lado: líneas brillantes en las longitudes de onda de M, sobre un fondo oscuro.

**D3: la luz transmitida.** Recibe el espectro de la fuente menos lo que M sacó del haz: la misma curva continua, con un valle en cada longitud de onda de M.

**Consistencia.** Las tres gráficas tienen que cumplir a la vez:

- cada línea de D2 tiene un valle en D3 en la misma posición, y no hay valles sin línea;
- donde la línea de D2 es más alta, el valle de D3 es más profundo;
- ningún valle quita más luz de la que la fuente emite ahí.

Solo cumple las tres la opción donde las líneas en 3, 5, 7, 9 y 11 y los valles en esas mismas posiciones bajan juntos de tamaño.

**Comprobación.** Al sumar a D3 la luz perdida en los valles se recupera la curva continua de D1. Así se descubrió la composición del Sol: sus líneas oscuras coinciden con las líneas brillantes de elementos medidos en el laboratorio.
