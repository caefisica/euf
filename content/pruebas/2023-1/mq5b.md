---
title: Función de onda en escalones entre x = 1 y x = 3
topics: [formalismo]
paper: false
---
# pt
A função de onda de uma partícula movendo-se em uma dimensão é mostrada no gráfico abaixo, sendo $\Psi=0$ para $x\le0$ e $x\ge5$, com $x$ uma coordenada de posição medida em unidades arbitrárias e a função de onda dada em uma escala linear. Qual é a probabilidade de que a partícula seja encontrada no intervalo $1\le x\le3$?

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

- [x] $5/16$
- [ ] $13/64$
- [ ] $9/64$
- [ ] $5/8$
- [ ] $\sqrt{3/8}$

# es
La función de onda de una partícula que se mueve en una dimensión se muestra en el gráfico de abajo, con $\Psi=0$ para $x\le0$ y $x\ge5$. La coordenada de posición $x$ se mide en unidades arbitrarias y la función de onda se da en una escala lineal. ¿Cuál es la probabilidad de encontrar la partícula en el intervalo $1\le x\le3$?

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
1. ¿Qué cantidad da la probabilidad por unidad de longitud, $\Psi$ o $|\Psi|^2$?
2. La función no está normalizada. Tienes que dividir entre el total.
3. Cuenta cuadros: anota la altura de cada tramo de ancho 1 y elévala al cuadrado.

# errores

1. Es demasiado pequeña. Solo el tramo de altura 2 ya aporta $\frac4{16}=\frac{16}{64}$.
2. Suma las alturas y eleva al cuadrado después: $\left(\frac{1+2}8\right)^2$. El cuadrado va en cada tramo, antes de sumar.
3. Divide $1+4$ entre la suma de las alturas, 8. Al normalizar también van al cuadrado, y suman 16.
4. Suma las alturas, $\frac{1+2}8$, y saca la raíz. La probabilidad sale de elevar al cuadrado cada altura, no de una raíz.

# solución
La probabilidad de estar en un intervalo es la integral de $|\Psi|^2$ en él, dividida entre la integral en todo el espacio. La división hace falta porque la escala del gráfico no está normalizada.

En cada tramo $\Psi$ es constante, así que la integral es la altura al cuadrado por el ancho. Cada tramo tiene ancho 1. Con $A$ como altura de un cuadro, las alturas de los cinco tramos son $A$, $A$, $2A$, $3A$ y $A$.

**Todo el espacio.**

$$\int|\Psi|^2\dd x=(1+1+4+9+1)A^2=16A^2$$

**Entre 1 y 3.** Hay un tramo de altura $A$ y otro de altura $2A$:

$$\int_1^3|\Psi|^2\dd x=(1+4)A^2=5A^2$$

$$P=\frac{5A^2}{16A^2}=\frac{5}{16}$$

**Comprobación.** Las probabilidades de los cinco tramos son $\frac{1}{16},\frac{1}{16},\frac{4}{16},\frac{9}{16},\frac{1}{16}$, y suman 1. El segundo y el tercero dan $\frac{5}{16}$.

**Error común.** Sumar primero las alturas y elevar al cuadrado después: $\left(\frac{1+2}{8}\right)^2=\frac{9}{64}$. El cuadrado va en cada tramo, antes de sumar.
