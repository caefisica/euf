---
title: Dipolo dentro de una cáscara conductora
topics: [electrostatica]
paper: false
---
# pt
A figura abaixo ilustra uma casca esférica espessa, perfeitamente condutora, isolada e neutra. Um dipolo elétrico ($q>0$) está fixo dentro da esfera como ilustrado.

![Corte de uma casca esférica condutora espessa, com o rótulo 0 V. Na cavidade, a carga q está à esquerda e a carga −q à direita, à mesma distância do centro.](em6b-esfera.svg)

Assinale abaixo a alternativa que melhor representa a densidade de cargas sobre as superfícies da casca esférica.

- [x] ![Na superfície interna, sinais negativos à esquerda e positivos à direita. Na externa, nada.](em6b-opcion-1.svg)
- [ ] ![Na superfície interna, nada. Na externa, sinais positivos à esquerda e negativos à direita.](em6b-opcion-2.svg)
- [ ] ![Na superfície interna, nada. Na externa, sinais negativos à esquerda e positivos à direita.](em6b-opcion-3.svg)
- [ ] ![Na superfície interna, sinais negativos à esquerda e positivos à direita. Na externa, também negativos à esquerda e positivos à direita.](em6b-opcion-4.svg)
- [ ] ![Na superfície interna, sinais negativos à esquerda e positivos à direita. Na externa, positivos à esquerda e negativos à direita.](em6b-opcion-5.svg)

# es
La figura muestra una cáscara esférica gruesa, perfectamente conductora, aislada y neutra. Un dipolo eléctrico ($q>0$) está fijo dentro de la esfera, como se ve en la figura.

![Corte de una cáscara esférica conductora gruesa, con el rótulo 0 V. En la cavidad, la carga q está a la izquierda y la carga −q a la derecha, a la misma distancia del centro.](em6b-esfera.svg)

Marca la alternativa que mejor representa la densidad de carga sobre las superficies de la cáscara esférica.

- [x] ![En la superficie interna, signos negativos a la izquierda y positivos a la derecha. En la externa, nada.](em6b-opcion-1.svg)
- [ ] ![En la superficie interna, nada. En la externa, signos positivos a la izquierda y negativos a la derecha.](em6b-opcion-2.svg)
- [ ] ![En la superficie interna, nada. En la externa, signos negativos a la izquierda y positivos a la derecha.](em6b-opcion-3.svg)
- [ ] ![En la superficie interna, signos negativos a la izquierda y positivos a la derecha. En la externa, también negativos a la izquierda y positivos a la derecha.](em6b-opcion-4.svg)
- [ ] ![En la superficie interna, signos negativos a la izquierda y positivos a la derecha. En la externa, positivos a la izquierda y negativos a la derecha.](em6b-opcion-5.svg)

# pistas
1. Dentro del metal el campo es cero. Aplica la ley de Gauss a una superficie que pase por el interior del metal: ¿cuánta carga total hay en la pared interna?
2. Carga total cero no quiere decir densidad cero. Piensa qué signo atrae cada carga del dipolo en la pared más cercana.
3. La cáscara es neutra, y el metal separa la superficie externa de lo que pasa en la cavidad.

# errores

1. Deja sin carga la superficie interna. Sin ella, el campo del dipolo entraría en el metal, y dentro de un conductor el campo es cero.
2. Deja sin carga la superficie interna, que es la que cancela el campo del dipolo dentro del metal. La externa es la que queda sin carga.
3. La superficie interna es correcta, pero la externa no lleva carga. El campo del dipolo no atraviesa el metal, y nada separa cargas allí.
4. Pone frente a cada carga interna su opuesta en la externa. Solo se equilibran las cargas totales: la interna suma cero, y la externa queda sin carga.

# solución
Hay dos superficies y se estudian por separado. En las dos se usa que dentro de un conductor en equilibrio $\mathbf E=0$.

**La superficie interna, carga total.** Se toma una superficie gaussiana cerrada que pasa por dentro del metal y rodea la cavidad. En todos sus puntos $\mathbf E=0$, el flujo es cero y la carga encerrada también:

$$q+(-q)+Q_{\text{int}}=0\quad\Rightarrow\quad Q_{\text{int}}=0$$

**La superficie interna, reparto.** Carga total cero no quiere decir densidad cero. Cada carga del dipolo atrae en la pared más cercana carga de signo contrario: negativa a la izquierda, frente a $q$, y positiva a la derecha, frente a $-q$. Esa carga es la que impide que el campo del dipolo entre en el metal.

**La superficie externa, carga total.** La cáscara es neutra, así que $Q_{\text{int}}+Q_{\text{ext}}=0$:

$$Q_{\text{ext}}=-Q_{\text{int}}=0$$

**La superficie externa, reparto.** El dipolo y las cargas de la pared interna anulan juntos su campo en el metal y en todo el exterior. No queda ningún campo que separe cargas en la superficie externa. Su densidad es cero en todos los puntos.

**Comprobación.** El campo es cero en el metal y en todo el exterior. Eso concuerda con el $0\ \mathrm V$ de la figura, que es también el potencial del infinito.

**Error común.** Dibujar en la superficie externa los signos opuestos a los de la interna. Eso pasaría si cada punto de una pared se equilibrara con el punto de enfrente, pero solo se equilibran las cargas totales.
