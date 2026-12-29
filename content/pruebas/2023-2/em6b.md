---
title: Conductor cúbico con una carga en la cavidad
topics: [electrostatica]
paper: false
---
# pt
![Um condutor de seção quadrada com uma cavidade circular no centro e a carga q no centro da cavidade.](em6b-cubo.svg)

A figura acima ilustra um condutor cúbico, isolado e neutro que tem uma cavidade esférica em seu interior. Uma carga pontual $q<0$ está fixa no centro da cavidade esférica, conforme ilustrado. Assinale a alternativa que melhor representa a densidade de cargas nas superfícies do condutor.

- [x] ![Fora, cargas negativas mais juntas nos cantos. Dentro, cargas positivas uniformes.](em6b-1.svg)
- [ ] ![Fora, cargas negativas uniformes. Dentro, cargas positivas uniformes.](em6b-2.svg)
- [ ] ![Fora, cargas negativas mais juntas nos cantos. Dentro, cargas positivas mais juntas nas diagonais.](em6b-3.svg)
- [ ] ![Fora, cargas negativas mais juntas no meio das faces. Dentro, cargas positivas mais juntas em frente ao meio das faces.](em6b-4.svg)
- [ ] ![Fora, cargas negativas mais juntas no meio das faces. Dentro, cargas positivas uniformes.](em6b-5.svg)

# es
![Un conductor de sección cuadrada con una cavidad circular en el centro y la carga q en el centro de la cavidad.](em6b-cubo.svg)

La figura muestra un conductor cúbico, aislado y neutro, que tiene una cavidad esférica en su interior. Una carga puntual $q<0$ está fija en el centro de la cavidad esférica, como se ilustra. Marca la alternativa que mejor representa la densidad de carga en las superficies del conductor.

- [x] ![Afuera, cargas negativas más juntas en las esquinas. Adentro, cargas positivas uniformes.](em6b-1.svg)
- [ ] ![Afuera, cargas negativas uniformes. Adentro, cargas positivas uniformes.](em6b-2.svg)
- [ ] ![Afuera, cargas negativas más juntas en las esquinas. Adentro, cargas positivas más juntas en las diagonales.](em6b-3.svg)
- [ ] ![Afuera, cargas negativas más juntas en el medio de las caras. Adentro, cargas positivas más juntas frente al medio de las caras.](em6b-4.svg)
- [ ] ![Afuera, cargas negativas más juntas en el medio de las caras. Adentro, cargas positivas uniformes.](em6b-5.svg)

# pistas
1. El campo dentro del metal es cero. ¿Qué signo y cuánta carga debe haber en la pared de la cavidad?
2. El metal aísla la cavidad del exterior. La pared de la cavidad solo ve la carga $q$, que está en su centro.
3. En la superficie de afuera, la carga se acumula donde el conductor es más puntiagudo.

# errores

1. Reparte la carga de afuera como en una esfera. En un cubo, la densidad es mayor en las aristas y los vértices.
2. La carga de afuera está bien, pero la de adentro no siente la forma externa. Con $q$ en el centro de una esfera, es uniforme.
3. Junta la carga de afuera en el medio de las caras, donde la densidad es menor. Además, la de adentro tiene que ser uniforme.
4. Junta la carga de afuera en el medio de las caras. Las cargas se repelen y se acumulan en las aristas y los vértices.

# solución
En un conductor en equilibrio el campo es cero dentro del metal, y la carga queda solo en sus superficies. Vemos cada una por separado.

**Pared de la cavidad.** Tomamos una superficie cerrada dentro del metal que rodea la cavidad. Ahí $\vec E=0$, así que el flujo es cero, y por la ley de Gauss la carga encerrada también:

$$q+Q_{\mathrm{pared}}=0\quad\Rightarrow\quad Q_{\mathrm{pared}}=-q$$

Esa carga es **positiva**, porque $q<0$. La carga puntual está en el centro de una cavidad esférica, así que por simetría esa carga se reparte de manera **uniforme**.

**Superficie externa.** El conductor es neutro, así que afuera queda una carga total $q$, **negativa**. El metal apantalla lo que pasa en la cavidad, y esta carga se reparte como en un cubo sólido y cargado. Las cargas se repelen y se juntan en las **aristas y los vértices**, que en el dibujo son las esquinas.

Solo un dibujo tiene cargas positivas uniformes adentro y cargas negativas juntas en las esquinas.

**Comprobación.** La carga total del conductor es $-q+q=0$, como pide un conductor neutro. Si el conductor fuera una esfera concéntrica, las dos distribuciones serían uniformes.

**Error común.** Creer que la carga de la cavidad también se junta en las diagonales porque afuera se junta en las esquinas. El campo en el metal es cero, así que la pared de la cavidad no siente la forma externa.
