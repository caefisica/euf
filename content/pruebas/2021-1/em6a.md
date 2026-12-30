---
title: Carga descentrada dentro de una cáscara conductora
topics: [electrostatica]
paper: false
---
# pt
A figura abaixo ilustra uma casca esférica espessa, perfeitamente condutora, isolada e neutra. Uma carga pontual $q>0$ está fixa dentro da esfera (fora do centro) como ilustrado.

![Corte de uma casca esférica condutora espessa, com o rótulo 0 V. A carga q está na cavidade, à esquerda do centro.](em6a-esfera.svg)

Assinale abaixo a alternativa que melhor representa a densidade de cargas sobre as superfícies da casca esférica.

- [x] ![Na superfície interna, sinais negativos mais juntos do lado da carga. Na externa, sinais positivos distribuídos por igual.](em6a-opcion-1.svg)
- [ ] ![Na superfície interna, sinais negativos mais juntos do lado da carga. Na externa, sinais negativos distribuídos por igual.](em6a-opcion-2.svg)
- [ ] ![Na superfície interna, sinais negativos mais juntos do lado da carga. Na externa, nada.](em6a-opcion-3.svg)
- [ ] ![Na superfície interna, sinais negativos mais juntos do lado da carga. Na externa, também sinais negativos mais juntos desse lado.](em6a-opcion-4.svg)
- [ ] ![Na superfície interna, sinais negativos distribuídos por igual. Na externa, sinais positivos distribuídos por igual.](em6a-opcion-5.svg)

# es
La figura muestra una cáscara esférica gruesa, perfectamente conductora, aislada y neutra. Una carga puntual $q>0$ está fija dentro de la esfera (fuera del centro), como se ve en la figura.

![Corte de una cáscara esférica conductora gruesa, con el rótulo 0 V. La carga q está en la cavidad, a la izquierda del centro.](em6a-esfera.svg)

Marca la alternativa que mejor representa la densidad de carga sobre las superficies de la cáscara esférica.

- [x] ![En la superficie interna, signos negativos más juntos del lado de la carga. En la externa, signos positivos repartidos por igual.](em6a-opcion-1.svg)
- [ ] ![En la superficie interna, signos negativos más juntos del lado de la carga. En la externa, signos negativos repartidos por igual.](em6a-opcion-2.svg)
- [ ] ![En la superficie interna, signos negativos más juntos del lado de la carga. En la externa, nada.](em6a-opcion-3.svg)
- [ ] ![En la superficie interna, signos negativos más juntos del lado de la carga. En la externa, también signos negativos más juntos de ese lado.](em6a-opcion-4.svg)
- [ ] ![En la superficie interna, signos negativos repartidos por igual. En la externa, signos positivos repartidos por igual.](em6a-opcion-5.svg)

# pistas
1. Dentro del metal el campo es cero. Aplica la ley de Gauss a una superficie que pase por el interior del metal: ¿cuánta carga hay en la pared interna?
2. La cáscara es neutra, así que ya sabes cuánta carga queda en la superficie externa.
3. ¿Se entera la superficie externa de que la carga está fuera del centro? Entre las dos superficies el campo es nulo.

# errores

1. Las dos superficies serían negativas y la cáscara no sería neutra. Si la interna tiene $-q$, la externa tiene $+q$.
2. Corresponde a una cáscara conectada a tierra. Esta está aislada y es neutra, así que el $+q$ se queda en la superficie externa.
3. Las dos superficies serían negativas y la cáscara no sería neutra. Además, la carga externa se reparte por igual, porque el metal la aísla de la posición de $q$.
4. Reparte por igual la carga interna. $q$ está fuera del centro, así que la carga negativa se junta más del lado cercano.

# solución
Hay dos superficies y se estudian por separado. En las dos se usa que dentro de un conductor en equilibrio $\mathbf E=0$.

**La superficie interna, carga total.** Se toma una superficie gaussiana cerrada que pasa por dentro del metal y rodea la cavidad. En todos sus puntos $\mathbf E=0$, el flujo es cero y la carga encerrada también:

$$q+Q_{\text{int}}=0\quad\Rightarrow\quad Q_{\text{int}}=-q$$

**La superficie interna, reparto.** La carga $-q$ no se reparte por igual. Las cargas negativas del metal son atraídas por $q$ y se juntan más en la parte de la pared que está más cerca de ella.

**La superficie externa, carga total.** La cáscara es neutra, así que $Q_{\text{int}}+Q_{\text{ext}}=0$:

$$Q_{\text{ext}}=-Q_{\text{int}}=+q$$

**La superficie externa, reparto.** La carga $q$ y la carga $-q$ de la pared interna anulan juntas su campo en el metal y en todo el exterior. La superficie externa no recibe ninguna información sobre dónde está $q$. Sobre ella, la carga $+q$ se reparte como en una esfera aislada: de manera uniforme.

**Comprobación.** Visto desde fuera, el conjunto tiene carga total $q$. Su campo es $\frac q{4\pi\epsilon_0r^2}$, medido desde el centro de la esfera y no desde la carga.

**Un detalle del enunciado.** La figura rotula la cáscara con $0\ \mathrm V$. Una esfera aislada y neutra con $q$ dentro tiene potencial $\frac q{4\pi\epsilon_0R}$ respecto del infinito, con $R$ el radio externo. Si estuviera conectada a tierra no habría carga en la superficie externa, que es otra de las opciones. La respuesta oficial sigue el texto, aislada y neutra. El $0\ \mathrm V$ solo cabe como un origen de potencial elegido en la cáscara.
