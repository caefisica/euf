---
title: La fuerza leída en un pozo de energía potencial
topics: [newton]
paper: false
---
# pt
Uma partícula se move ao longo do eixo $Ox$ sob a ação de uma força conservativa $F(x)$. A energia potencial $U(x)$ associada a essa força está representada no gráfico da figura. Determine a opção que melhor representa o vetor da força (módulo, direção e sentido) nos pontos $x=a$ e $x=b$.

```plot
alt: "U em função de x: desce muito inclinada em x = a, tem um mínimo entre a e b, e sobe com pouca inclinação em x = b."
x: "*x*"
y: "*U*(*x*)"
xs: [0, 5.6]
ys: [0, 4.7]
xticks: {1.01: "*a*", 3.83: "*b*"}
marks: [[1.01, 2.27], [3.83, 0.55]]
size: [340, 200]
curves: [{smooth: true, points: [[0.77, 4.42], [0.81, 3.65], [0.9, 2.9], [1.01, 2.27], [1.2, 1.6], [1.45, 1.05], [1.8, 0.65], [2.25, 0.4], [2.8, 0.3], [3.3, 0.37], [3.83, 0.55], [4.35, 0.82], [4.83, 1.17]]}, {dashed: true, points: [[1.01, 0], [1.01, 2.27]]}, {dashed: true, points: [[3.83, 0], [3.83, 0.55]]}]
```

- [x] ![Em (a), seta longa horizontal para a direita. Em (b), seta curta horizontal para a esquerda.](mc6a-flechas-1.svg)
- [ ] ![Em (a), seta longa inclinada para baixo e para a direita. Em (b), seta curta inclinada para baixo e para a esquerda.](mc6a-flechas-2.svg)
- [ ] ![Em (a), seta longa inclinada para cima e para a esquerda. Em (b), seta curta inclinada para cima e para a direita.](mc6a-flechas-3.svg)
- [ ] ![Em (a), seta longa horizontal para a esquerda. Em (b), seta curta horizontal para a direita.](mc6a-flechas-4.svg)
- [ ] ![Em (a), seta longa vertical para cima. Em (b), seta curta horizontal para a direita.](mc6a-flechas-5.svg)

# es
Una partícula se mueve a lo largo del eje $Ox$ bajo la acción de una fuerza conservativa $F(x)$. La energía potencial $U(x)$ asociada a esa fuerza está representada en el gráfico de la figura. Determina la opción que mejor representa el vector fuerza (módulo, dirección y sentido) en los puntos $x=a$ y $x=b$.

```plot
alt: "U en función de x: baja con mucha pendiente en x = a, tiene un mínimo entre a y b, y sube con poca pendiente en x = b."
x: "*x*"
y: "*U*(*x*)"
xs: [0, 5.6]
ys: [0, 4.7]
xticks: {1.01: "*a*", 3.83: "*b*"}
marks: [[1.01, 2.27], [3.83, 0.55]]
size: [340, 200]
curves: [{smooth: true, points: [[0.77, 4.42], [0.81, 3.65], [0.9, 2.9], [1.01, 2.27], [1.2, 1.6], [1.45, 1.05], [1.8, 0.65], [2.25, 0.4], [2.8, 0.3], [3.3, 0.37], [3.83, 0.55], [4.35, 0.82], [4.83, 1.17]]}, {dashed: true, points: [[1.01, 0], [1.01, 2.27]]}, {dashed: true, points: [[3.83, 0], [3.83, 0.55]]}]
```

# pistas
1. La fuerza sale de la energía potencial: $F(x)=-\dfrac{\dd U}{\dd x}$. ¿En qué dirección puede apuntar si la partícula solo se mueve sobre el eje $Ox$?
2. Mira la pendiente de $U$ en cada punto. Su signo da el sentido de la fuerza y su tamaño da el módulo.
3. La fuerza siempre empuja hacia donde $U$ disminuye. ¿Hacia qué lado baja la curva en cada punto?

# errores

1. Dibuja la fuerza tangente a la curva, como si fuera una rampa. El eje vertical es energía, no altura: la fuerza solo tiene componente $x$.
2. Dibuja la fuerza tangente a la curva y hacia donde $U$ crece. La fuerza solo tiene componente $x$ y apunta hacia donde $U$ disminuye.
3. Olvida el signo menos de $F=-\dd U/\dd x$. La fuerza apunta hacia el mínimo de $U$: a la derecha en $a$ y a la izquierda en $b$.
4. En $a$ dibuja una fuerza vertical, pero la partícula se mueve en el eje $x$ y la fuerza va en ese eje. En $b$ el sentido está al revés.

# solución
La fuerza es $F(x)=-\dfrac{\dd U}{\dd x}$, y siempre va a lo largo del eje $Ox$.

- **En $x=a$** la curva baja con mucha pendiente: $\dfrac{\dd U}{\dd x}<0$ y grande. La fuerza apunta hacia $+x$, la **derecha**, y es **grande**.
- **En $x=b$** la curva sube con poca pendiente: $\dfrac{\dd U}{\dd x}>0$ y pequeña. La fuerza apunta hacia $-x$, la **izquierda**, y es **pequeña**.

**Comprobación.** Las dos fuerzas apuntan hacia el mínimo de $U$, que está entre $a$ y $b$. Es un equilibrio estable: la partícula siempre es empujada de vuelta.

**Error común.** Dibujar la fuerza tangente a la curva, como si fuera una rampa. El eje vertical es energía, no altura: la fuerza solo tiene componente $x$.
