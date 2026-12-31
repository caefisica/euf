---
title: Hilo cargado visto desde dos referenciales
topics: [electrostatica, magnetostatica]
---

# pt

Considere um fio infinitamente longo, carregado uniformemente com carga negativa de densidade $\lambda$, ao longo do eixo $x$. Suponha que acima deste fio, na posição $\vec r=y_1\hat\jmath$, exista uma carga puntiforme $q$ positiva. O fio e a carga estão em repouso no referencial $S$. Um segundo referencial, $S'$, está se movendo para a direita, com uma velocidade **relativística** de módulo $v$, como mostra a figura abaixo. Tome a velocidade da luz como sendo $c$.

![Referencial S com o fio no eixo x e a carga q no eixo y, a uma altura y1. Ao lado, o referencial S linha se move para a direita com velocidade v](em1-referenciales.svg)

(a) Calcule a força resultante, $\vec F_{res}$, atuando na carga $q$ no referencial $S$.

(b) Encontre a densidade de carga $\lambda'$ no referencial $S'$. Note que nesse referencial, o fio carregado está em movimento, o que implica na existência de uma corrente elétrica. Calcule essa corrente, indicando o sentido dela.

(c) Qual a força resultante, $\vec F'_{res}$, no referencial $S'$? Compare com $\vec F_{res}$, obtida no item (a). Quais as direções e sentidos dessas duas forças?

(d) A relação entre as forças eletromagnéticas $\vec F_{res}$ e $\vec F'_{res}$, obtidas nos itens (a) e (c), são consistentes com os resultados da teoria da relatividade? Justifique a sua resposta.

*Dica:* Pela teoria da relatividade restrita, as transformações entre $\vec F_\perp$ e $\vec F'_\perp$ e entre $F_\parallel$ e $F'_\parallel$, onde $\perp$ e $\parallel$ indicam as direções perpendiculares e paralela ao eixo $x$ (direção do movimento de $S'$), respectivamente, podem ser obtidas sabendo-se que **(i)** a energia e momento $(E,\vec p)$ nos referenciais $S$ e $S'$ se transformam como o tempo e espaço $(t,\vec r)$ e que **(ii)** a segunda lei de Newton, $\vec F=d\vec p/dt$ é válida também na relatividade restrita. Faça a transformação somente na direção de $\vec F_{res}$ e $\vec F'_{res}$.

# es

Considera un hilo infinitamente largo, con carga negativa uniforme de densidad $\lambda$, a lo largo del eje $x$. Supón que encima de este hilo, en la posición $\vec r=y_1\hat\jmath$, hay una carga puntual $q$ positiva. El hilo y la carga están en reposo en el referencial $S$. Un segundo referencial, $S'$, se mueve hacia la derecha con una velocidad **relativista** de módulo $v$, como muestra la figura. La velocidad de la luz es $c$.

![Referencial S con el hilo en el eje x y la carga q en el eje y, a una altura y1. Al lado, el referencial S prima se mueve hacia la derecha con velocidad v](em1-referenciales.svg)

(a) Calcula la fuerza resultante, $\vec F_{res}$, que actúa sobre la carga $q$ en el referencial $S$.

(b) Halla la densidad de carga $\lambda'$ en el referencial $S'$. Nota que en ese referencial el hilo cargado está en movimiento, lo que implica que existe una corriente eléctrica. Calcula esa corriente e indica su sentido.

(c) ¿Cuál es la fuerza resultante, $\vec F'_{res}$, en el referencial $S'$? Compárala con la $\vec F_{res}$ de (a). ¿Cuáles son las direcciones y los sentidos de esas dos fuerzas?

(d) La relación entre las fuerzas electromagnéticas $\vec F_{res}$ y $\vec F'_{res}$, obtenidas en (a) y (c), ¿es consistente con los resultados de la teoría de la relatividad? Justifica tu respuesta.

*Sugerencia:* en la relatividad especial, las transformaciones entre $\vec F_\perp$ y $\vec F'_\perp$ y entre $F_\parallel$ y $F'_\parallel$, donde $\perp$ y $\parallel$ indican las direcciones perpendiculares y paralela al eje $x$ (dirección del movimiento de $S'$), se pueden obtener sabiendo que **(i)** la energía y el momento $(E,\vec p)$ en los referenciales $S$ y $S'$ se transforman como el tiempo y el espacio $(t,\vec r)$ y que **(ii)** la segunda ley de Newton, $\vec F=d\vec p/dt$, también vale en la relatividad especial. Haz la transformación solo en la dirección de $\vec F_{res}$ y $\vec F'_{res}$.

# pistas

(a) Usa la ley de Gauss en un cilindro alrededor del hilo. La carga está en reposo: solo cuenta el campo eléctrico.

(b) La carga total no cambia, pero la longitud del hilo se contrae.

(c) En $S'$ la carga $q$ también se mueve, con velocidad $-v\,\hat\imath$. Suma la fuerza eléctrica y la magnética.

(d) $dp_\perp$ es igual en los dos referenciales. ¿Cómo se relacionan $dt$ y $dt'$ si $q$ está en reposo en $S$?

# resultados

Con $\gamma=1/\sqrt{1-v^2/c^2}$ y $\lambda=-|\lambda|$:

(a) $\vec F_{res}=-\dfrac{q|\lambda|}{2\pi\epsilon_0y_1}\,\hat\jmath$, hacia el hilo

(b) $\lambda'=\gamma\lambda$

La corriente es $I'=\gamma|\lambda|v$, hacia $+x'$, contraria al movimiento del hilo.

(c) $\vec F'_{res}=\dfrac{\vec F_{res}}\gamma$

Las dos apuntan hacia el hilo, en $-\hat\jmath$. En $S'$ la fuerza es menor.

(d) Sí. Tu respuesta debe decir que:

- $dp'_\perp=dp_\perp$, porque el movimiento relativo es en $x$
- $dt'=\gamma\,dt$, porque $q$ está en reposo en $S$
- entonces $F'_\perp=F_\perp/\gamma$, igual que en (c)

# solución

Se usa $\gamma=1/\sqrt{1-v^2/c^2}$ y se escribe $\lambda=-|\lambda|$.

(a) **Campo del hilo.** Ley de Gauss en un cilindro de radio $y_1$ y longitud $\ell$:

$$E\cdot2\pi y_1\ell=\frac{\lambda\ell}{\epsilon_0}\;\Rightarrow\;\vec E=\frac\lambda{2\pi\epsilon_0y_1}\,\hat\jmath$$

**Fuerza.** En $S$ no hay corrientes y $q$ está en reposo:

$$\vec F_{res}=q\vec E=-\frac{q|\lambda|}{2\pi\epsilon_0y_1}\,\hat\jmath$$

La carga positiva es atraída por el hilo negativo.

(b) **Contracción de longitudes.** Un tramo de hilo de longitud $\ell$ en $S$ mide $\ell/\gamma$ en $S'$, con la misma carga:

$$\lambda'=\frac{\lambda\ell}{\ell/\gamma}=\gamma\lambda$$

**Corriente.** En $S'$ el hilo se mueve con velocidad $-v\,\hat\imath$:

$$\vec I'=\lambda'(-v)\,\hat\imath=\gamma|\lambda|v\,\hat\imath$$

La carga es negativa y va hacia $-x'$, así que la corriente va hacia $+x'$.

(c) **Fuerza eléctrica.** La distancia $y_1$ es perpendicular al movimiento y no cambia:

$$\vec F'_E=\frac{q\lambda'}{2\pi\epsilon_0y_1}\,\hat\jmath=-\frac{\gamma q|\lambda|}{2\pi\epsilon_0y_1}\,\hat\jmath$$

**Campo magnético.** De la ley de Ampère, con la corriente hacia $+x'$, encima del hilo:

$$\vec B'=\frac{\mu_0I'}{2\pi y_1}\,\hat k=\frac{\mu_0\gamma|\lambda|v}{2\pi y_1}\,\hat k$$

**Fuerza magnética.** $q$ tiene velocidad $-v\,\hat\imath$, y $\hat\imath\times\hat k=-\hat\jmath$:

$$\vec F'_B=q(-v\,\hat\imath)\times\vec B'=+\frac{\mu_0\gamma q|\lambda|v^2}{2\pi y_1}\,\hat\jmath$$

Aleja la carga del hilo: $q$ y el hilo son corrientes opuestas.

**Suma.** Con $\mu_0=1/\epsilon_0c^2$:

$$\vec F'_{res}=-\frac{\gamma q|\lambda|}{2\pi\epsilon_0y_1}\bigg(1-\frac{v^2}{c^2}\bigg)\hat\jmath$$

El paréntesis es $1/\gamma^2$:

$$\vec F'_{res}=-\frac{q|\lambda|}{2\pi\epsilon_0y_1\gamma}\,\hat\jmath=\frac{\vec F_{res}}\gamma$$

Las dos fuerzas son perpendiculares al hilo y apuntan hacia él. En $S'$ es menor por un factor $\gamma$.

(d) **Momento.** $(E,\vec p)$ se transforma como $(t,\vec r)$, y las componentes perpendiculares al movimiento no cambian:

$$dp'_\perp=dp_\perp$$

**Tiempo.** $q$ está en reposo en $S$, así que $dx=0$:

$$dt'=\gamma\bigg(dt-\frac{v\,dx}{c^2}\bigg)=\gamma\,dt$$

**Segunda ley de Newton.**

$$F'_\perp=\frac{dp'_\perp}{dt'}=\frac{dp_\perp}{\gamma\,dt}=\frac{F_\perp}\gamma$$

Coincide con (c): los resultados son consistentes. La fuerza magnética de $S'$ es necesaria para que los dos referenciales describan el mismo movimiento.
