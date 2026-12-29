---
title: La fuerza leída en una cima de energía potencial
topics: [newton]
paper: false
---
# pt
Uma partícula se move ao longo do eixo $Ox$ sob a ação de uma força conservativa $F(x)$. A energia potencial $U(x)$ associada a essa força está representada no gráfico da figura. Determine a opção que melhor representa o vetor da força (módulo, direção e sentido) nos pontos $x=a$ e $x=b$.

```plot
alt: "U em função de x: sobe muito inclinada em x = a, tem um máximo entre a e b, e desce com pouca inclinação em x = b."
x: "*x*"
y: "*U*(*x*)"
xs: [0, 5.6]
ys: [0, 4.7]
xticks: {1.01: "*a*", 3.83: "*b*"}
marks: [[1.01, 2.27], [3.83, 3.78]]
size: [340, 200]
curves: [{smooth: true, points: [[0.79, 0.5], [0.84, 1.32], [1.01, 2.27], [1.24, 2.97], [1.59, 3.5], [2.09, 3.85], [2.79, 4], [3.34, 3.94], [3.83, 3.78], [4.34, 3.55], [4.88, 3.26]]}, {dashed: true, points: [[1.01, 0], [1.01, 2.27]]}, {dashed: true, points: [[3.83, 0], [3.83, 3.78]]}]
```

- [x] ![Em (a), seta longa horizontal para a esquerda. Em (b), seta curta horizontal para a direita.](mc6a-flechas-4.svg)
- [ ] ![Em (a), seta longa inclinada para baixo e para a direita. Em (b), seta curta inclinada para baixo e para a esquerda.](mc6a-flechas-2.svg)
- [ ] ![Em (a), seta longa inclinada para cima e para a esquerda. Em (b), seta curta inclinada para cima e para a direita.](mc6a-flechas-3.svg)
- [ ] ![Em (a), seta longa horizontal para a direita. Em (b), seta curta horizontal para a esquerda.](mc6a-flechas-1.svg)
- [ ] ![Em (a), seta longa vertical para cima. Em (b), seta curta horizontal para a direita.](mc6a-flechas-5.svg)

# es
Una partícula se mueve a lo largo del eje $Ox$ bajo la acción de una fuerza conservativa $F(x)$. La energía potencial $U(x)$ asociada a esa fuerza está representada en el gráfico de la figura. Determina la opción que mejor representa el vector fuerza (módulo, dirección y sentido) en los puntos $x=a$ y $x=b$.

```plot
alt: "U en función de x: sube con mucha pendiente en x = a, tiene un máximo entre a y b, y baja con poca pendiente en x = b."
x: "*x*"
y: "*U*(*x*)"
xs: [0, 5.6]
ys: [0, 4.7]
xticks: {1.01: "*a*", 3.83: "*b*"}
marks: [[1.01, 2.27], [3.83, 3.78]]
size: [340, 200]
curves: [{smooth: true, points: [[0.79, 0.5], [0.84, 1.32], [1.01, 2.27], [1.24, 2.97], [1.59, 3.5], [2.09, 3.85], [2.79, 4], [3.34, 3.94], [3.83, 3.78], [4.34, 3.55], [4.88, 3.26]]}, {dashed: true, points: [[1.01, 0], [1.01, 2.27]]}, {dashed: true, points: [[3.83, 0], [3.83, 3.78]]}]
```

# pistas
1. La fuerza sale de la energía potencial: $F(x)=-\dfrac{\dd U}{\dd x}$. ¿En qué dirección puede apuntar si la partícula solo se mueve sobre el eje $Ox$?
2. Mira la pendiente de $U$ en cada punto. Su signo da el sentido de la fuerza y su tamaño da el módulo.
3. La fuerza siempre empuja hacia donde $U$ disminuye. ¿Hacia qué lado baja la curva en cada punto?

# errores

1. Las flechas están inclinadas, pero la fuerza solo tiene componente $x$. Además, apuntan hacia la cima, y la fuerza empuja hacia donde $U$ disminuye.
2. El sentido en $x$ es correcto, pero las flechas están inclinadas. El eje vertical es energía, no altura: la fuerza no tiene componente vertical.
3. Olvida el signo menos de $F=-\dd U/\dd x$. Eso invierte las dos flechas y hace que apunten hacia la cima.
4. En $b$ acierta, pero en $a$ dibuja una fuerza vertical. La partícula se mueve en el eje $x$ y la fuerza va en ese eje.

# solución
La fuerza es $F(x)=-\dfrac{\dd U}{\dd x}$, y siempre va a lo largo del eje $Ox$.

- **En $x=a$** la curva sube con mucha pendiente: $\dfrac{\dd U}{\dd x}>0$ y grande. La fuerza apunta hacia $-x$, la **izquierda**, y es **grande**.
- **En $x=b$** la curva baja con poca pendiente: $\dfrac{\dd U}{\dd x}<0$ y pequeña. La fuerza apunta hacia $+x$, la **derecha**, y es **pequeña**.

**Comprobación.** Las dos fuerzas se alejan del máximo de $U$, que está entre $a$ y $b$. Es un equilibrio inestable: la partícula siempre es empujada lejos de la cima.

**Error común.** Olvidar el signo menos de $F=-\dd U/\dd x$. Eso invierte las dos flechas y hace que apunten hacia la cima.
