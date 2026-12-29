---
title: Función de onda en escalones entre x = 2 y x = 4
topics: [formalismo]
paper: false
---
# pt
A função de onda de uma partícula movendo-se em uma dimensão é mostrada no gráfico abaixo, sendo $\Psi=0$ para $x\le0$ e $x\ge5$, com $x$ uma coordenada de posição medida em unidades arbitrárias e a função de onda dada em uma escala linear. Qual é a probabilidade de que a partícula seja encontrada no intervalo $2\le x\le4$?

```plot
alt: "Função em degraus sobre uma grade. Altura 1 de x = 0 a 2, altura 2 de 2 a 3, altura 3 de 3 a 4, altura 1 de 4 a 5 e zero depois."
x: "*x*"
y: "Ψ"
xs: [0, 6.9]
ys: [0, 4.4]
size: [340, 180]
xticks: {1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6"}
hlines: [1, 2, 3, 4]
vlines: [1, 2, 3, 4, 5, 6]
curves: [{points: [[0, 0], [0, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3], [4, 1], [5, 1], [5, 0], [6.9, 0]]}]
```

- [x] $13/16$
- [ ] $17/64$
- [ ] $25/64$
- [ ] $3/8$
- [ ] $\sqrt{5/8}$

# es
La función de onda de una partícula que se mueve en una dimensión se muestra en el gráfico de abajo, con $\Psi=0$ para $x\le0$ y $x\ge5$. La coordenada de posición $x$ se mide en unidades arbitrarias y la función de onda se da en una escala lineal. ¿Cuál es la probabilidad de encontrar la partícula en el intervalo $2\le x\le4$?

```plot
alt: "Función en escalones sobre una cuadrícula. Altura 1 de x = 0 a 2, altura 2 de 2 a 3, altura 3 de 3 a 4, altura 1 de 4 a 5 y cero después."
x: "*x*"
y: "Ψ"
xs: [0, 6.9]
ys: [0, 4.4]
size: [340, 180]
xticks: {1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6"}
hlines: [1, 2, 3, 4]
vlines: [1, 2, 3, 4, 5, 6]
curves: [{points: [[0, 0], [0, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3], [4, 1], [5, 1], [5, 0], [6.9, 0]]}]
```

# pistas
1. La probabilidad no sale del área bajo $\Psi$, sino del área bajo $|\Psi|^2$.
2. El eje vertical no tiene números. Llama $A$ a la altura de un cuadro: se cancela al final.
3. Eleva al cuadrado la altura de cada tramo, suma los del intervalo y divide entre la suma de todos.

# errores

1. Es demasiado pequeña. Solo el tramo de altura 3 ya aporta $\frac9{16}$.
2. Suma las alturas y eleva al cuadrado después: $\left(\frac{2+3}8\right)^2$. El cuadrado va en cada tramo, antes de sumar.
3. Usa las alturas sin elevar al cuadrado y cuenta solo el tramo de altura 3. La probabilidad depende de $|\Psi|^2$.
4. Suma las alturas, $\frac{2+3}8$, y saca la raíz. La probabilidad sale de elevar al cuadrado cada altura, no de una raíz.

# solución
La probabilidad de estar en un intervalo es la integral de $|\Psi|^2$ en él, dividida entre la integral en todo el espacio. La división hace falta porque la escala del gráfico no está normalizada.

En cada tramo $\Psi$ es constante, así que la integral es la altura al cuadrado por el ancho. Cada tramo tiene ancho 1. Con $A$ como altura de un cuadro, las alturas de los cinco tramos son $A$, $A$, $2A$, $3A$ y $A$.

**Todo el espacio.**

$$\int|\Psi|^2\dd x=(1+1+4+9+1)A^2=16A^2$$

**Entre 2 y 4.**

$$\int_2^4|\Psi|^2\dd x=(4+9)A^2=13A^2$$

$$P=\frac{13A^2}{16A^2}=\frac{13}{16}$$

**Comprobación.** Fuera del intervalo quedan tres tramos de altura $A$, con probabilidad $\frac{3}{16}$. Y $\frac{13}{16}+\frac{3}{16}=1$.

**Error común.** Sumar primero las alturas y elevar al cuadrado después: $\left(\frac{2+3}{8}\right)^2=\frac{25}{64}$. El cuadrado va en cada tramo, antes de sumar.
