---
title: Conductor elipsoidal con una carga en la cavidad
topics: [electrostatica]
paper: false
---
# pt
![Um condutor em forma de elipse alongada na horizontal, com uma cavidade circular no centro e a carga q no centro da cavidade.](em6a-elipse.svg)

A figura acima ilustra um condutor elipsoidal, isolado e neutro que tem uma cavidade esférica em seu interior. Uma carga pontual $q>0$ está fixa no centro da cavidade esférica, conforme ilustrado. Assinale a alternativa que melhor representa a densidade de cargas nas superfícies do condutor.

- [x] ![Fora, cargas positivas mais juntas nas pontas esquerda e direita. Dentro, cargas negativas uniformes.](em6a-1.svg)
- [ ] ![Fora, cargas positivas mais juntas em cima e embaixo. Dentro, cargas negativas uniformes.](em6a-2.svg)
- [ ] ![Fora, cargas positivas mais juntas em cima e embaixo. Dentro, cargas negativas mais juntas em cima e embaixo.](em6a-3.svg)
- [ ] ![Fora, cargas positivas mais juntas nas pontas esquerda e direita. Dentro, cargas negativas mais juntas à esquerda e à direita.](em6a-4.svg)
- [ ] ![Fora, cargas positivas uniformes. Dentro, cargas negativas uniformes.](em6a-5.svg)

# es
![Un conductor con forma de elipse alargada en horizontal, con una cavidad circular en el centro y la carga q en el centro de la cavidad.](em6a-elipse.svg)

La figura muestra un conductor elipsoidal, aislado y neutro, que tiene una cavidad esférica en su interior. Una carga puntual $q>0$ está fija en el centro de la cavidad esférica, como se ilustra. Marca la alternativa que mejor representa la densidad de carga en las superficies del conductor.

- [x] ![Afuera, cargas positivas más juntas en las puntas izquierda y derecha. Adentro, cargas negativas uniformes.](em6a-1.svg)
- [ ] ![Afuera, cargas positivas más juntas arriba y abajo. Adentro, cargas negativas uniformes.](em6a-2.svg)
- [ ] ![Afuera, cargas positivas más juntas arriba y abajo. Adentro, cargas negativas más juntas arriba y abajo.](em6a-3.svg)
- [ ] ![Afuera, cargas positivas más juntas en las puntas izquierda y derecha. Adentro, cargas negativas más juntas a la izquierda y a la derecha.](em6a-4.svg)
- [ ] ![Afuera, cargas positivas uniformes. Adentro, cargas negativas uniformes.](em6a-5.svg)

# pistas
1. El campo dentro del metal es cero. ¿Cuánta carga debe haber en la pared de la cavidad?
2. El metal aísla la cavidad del exterior. La pared de la cavidad solo ve la carga $q$, que está en su centro.
3. En la superficie de afuera, la carga se acumula donde el conductor es más puntiagudo.

# errores

1. Junta la carga de afuera en las zonas más planas. La densidad es mayor donde la superficie es más curva, en las puntas izquierda y derecha.
2. Junta la carga de afuera en las zonas más planas. Además, la de adentro tiene que ser uniforme, porque $q$ está en el centro de una esfera.
3. La carga de afuera está bien, pero la de adentro no siente la forma externa. Con $q$ en el centro de una esfera, es uniforme.
4. Reparte la carga de afuera como en una esfera. En un elipsoide, la densidad es mayor en las puntas.

# solución
En un conductor en equilibrio el campo es cero dentro del metal, y la carga queda solo en sus superficies. Vemos cada una por separado.

**Pared de la cavidad.** Tomamos una superficie cerrada dentro del metal que rodea la cavidad. Ahí $\vec E=0$, así que el flujo es cero, y por la ley de Gauss la carga encerrada también:

$$q+Q_{\mathrm{pared}}=0\quad\Rightarrow\quad Q_{\mathrm{pared}}=-q$$

La carga puntual está en el centro de una cavidad esférica, así que por simetría esa carga negativa se reparte de manera **uniforme**.

**Superficie externa.** El conductor es neutro, así que afuera queda $+q$. El metal apantalla lo que pasa en la cavidad, y esta carga se reparte como en un elipsoide sólido y cargado. La densidad es mayor donde la curvatura es mayor: en los **extremos del eje largo**.

Solo un dibujo tiene cargas negativas uniformes adentro y cargas positivas juntas en las dos puntas.

**Comprobación.** En un elipsoide cargado, la densidad en el extremo de cada semieje es proporcional a la longitud de ese semieje. Aquí el largo es el doble del corto, así que en las puntas la densidad es el doble que arriba y abajo.

**Error común.** Creer que la carga de la cavidad también se junta hacia los lados porque afuera se junta ahí. Las dos superficies son independientes: cada una solo responde a su propia forma y a su propia carga.
