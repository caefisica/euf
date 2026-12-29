---
title: Conos semejantes con la misma velocidad terminal
topics: [newton]
paper: false
---
# pt
Cones semelhantes (mas de dimensões distintas) feitos do mesmo material são soltos do repouso, como ilustrado na figura, e caem verticalmente sob ação da gravidade e da resistência do ar. Nota-se que as velocidades terminais desses cones são iguais. Dentre as afirmações a seguir, quais delas são **necessárias** para que as velocidades terminais sejam iguais?

![Dois cones com o vértice para baixo, um pequeno e um grande, com o mesmo ângulo de abertura α.](mc1a-conos.svg)

I. A força de arraste é proporcional ao quadrado da velocidade.
II. A força de arraste é proporcional à área do cone.
III. A força de arraste é proporcional ao raio do cone.

- [x] Apenas II
- [ ] I e III
- [ ] I e II
- [ ] Apenas I
- [ ] Apenas III

# es
Unos conos semejantes (pero de dimensiones distintas), hechos del mismo material, se sueltan desde el reposo, como muestra la figura, y caen verticalmente por acción de la gravedad y de la resistencia del aire. Se observa que las velocidades terminales de esos conos son iguales. De las siguientes afirmaciones, ¿cuáles son **necesarias** para que las velocidades terminales sean iguales?

![Dos conos con el vértice hacia abajo, uno pequeño y uno grande, con el mismo ángulo de abertura α.](mc1a-conos.svg)

I. La fuerza de arrastre es proporcional al cuadrado de la velocidad.
II. La fuerza de arrastre es proporcional al área del cono.
III. La fuerza de arrastre es proporcional al radio del cono.

- [x] Solo II
- [ ] I y III
- [ ] I y II
- [ ] Solo I
- [ ] Solo III

# pistas
1. A la velocidad terminal, la fuerza de arrastre equilibra al peso.
2. Los conos son láminas del mismo material y semejantes entre sí. ¿Cómo crece su masa cuando crece el radio $R$?
3. Escribe el arrastre como $F=C\,g(R)\,f(v)$, sin suponer nada de $f(v)$. ¿Qué debe cumplir $g(R)$ para que $R$ desaparezca del equilibrio?

# errores

1. La III haría que el cono grande cayera más rápido: el peso crece con $R^2$ y el arrastre solo con $R$. La I no es necesaria.
2. La II sí es necesaria, pero la I no. Con cualquier otra dependencia de la velocidad, las velocidades terminales también serían iguales.
3. La I puede ser cierta, pero no dice nada sobre el tamaño del cono. Falta la II, que cancela el $R^2$ del peso.
4. Con un arrastre proporcional al radio, el peso crecería más que el arrastre y el cono grande caería más rápido.

# solución
A la velocidad terminal la aceleración es cero, y el arrastre equilibra al peso. Se busca qué debe cumplir el arrastre para que esa velocidad no dependa del tamaño.

**Peso.** En la figura, los conos son abiertos: tómalos como láminas delgadas del mismo material y del mismo espesor. La masa es la densidad por el espesor por el área de la lámina. Los conos tienen el mismo ángulo, así que todas sus longitudes crecen con el radio $R$ y su área crece como $R^2$. Con una constante $b$ igual para todos,

$$m=bR^2$$

**Arrastre.** Escríbelo como una constante $C$ por una función del tamaño por una función de la velocidad:

$$F_a=C\,g(R)\,f(v)$$

**Equilibrio.** A la velocidad terminal $v_t$, con $g_0$ como aceleración de la gravedad:

$$C\,g(R)\,f(v_t)=bR^2\,g_0$$

$$f(v_t)=\frac{b\,g_0}{C}\,\frac{R^2}{g(R)}$$

El arrastre crece con la velocidad, así que conos con el mismo $f(v_t)$ tienen el mismo $v_t$. Para que no dependa de $R$, hace falta que $R^2/g(R)$ sea constante: $g(R)$ es proporcional a $R^2$, es decir, al área.

- **I no es necesaria.** Si el arrastre es proporcional al área, $R$ se cancela con cualquier $f(v)$: lineal, cuadrática u otra.
- **II es necesaria.** Es justo la condición hallada.
- **III es falsa en este caso.** Con $g(R)\propto R$ quedaría $f(v_t)\propto R$, y el cono grande caería más rápido.

**Comprobación.** Duplica el radio: el peso se multiplica por 4. Si el arrastre a la misma velocidad también se multiplica por 4, el equilibrio se mantiene a esa velocidad.

**Error común.** Incluir la afirmación I porque el arrastre en el aire suele ir como $v^2$. Puede ser cierto, pero la igualdad de las velocidades no lo exige ni lo demuestra.
