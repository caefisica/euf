---
title: Casquetes semejantes con la misma velocidad terminal
topics: [newton]
paper: false
---
# pt
Calotas esféricas semelhantes (mas de dimensões distintas) feitas do mesmo material são soltas do repouso, como ilustrado na figura, e caem verticalmente sob ação da gravidade e da resistência do ar. Nota-se que as velocidades terminais dessas calotas são iguais. Dentre as afirmações a seguir, quais delas são **necessárias** para que as velocidades terminais sejam iguais?

![Duas calotas esféricas com a abertura para cima, uma pequena e uma grande. Cada uma é a parte inferior de uma esfera, vista do centro sob o mesmo ângulo α.](mc1b-casquetes.svg)

I. A força de arraste é proporcional ao quadrado da velocidade.
II. A força de arraste é proporcional à área da calota.
III. A força de arraste é proporcional ao raio da calota.

- [x] Apenas II
- [ ] I e III
- [ ] I e II
- [ ] Apenas I
- [ ] Apenas III

# es
Unos casquetes esféricos semejantes (pero de dimensiones distintas), hechos del mismo material, se sueltan desde el reposo, como muestra la figura, y caen verticalmente por acción de la gravedad y de la resistencia del aire. Se observa que las velocidades terminales de esos casquetes son iguales. De las siguientes afirmaciones, ¿cuáles son **necesarias** para que las velocidades terminales sean iguales?

![Dos casquetes esféricos con la abertura hacia arriba, uno pequeño y uno grande. Cada uno es la parte inferior de una esfera, vista desde el centro con el mismo ángulo α.](mc1b-casquetes.svg)

I. La fuerza de arrastre es proporcional al cuadrado de la velocidad.
II. La fuerza de arrastre es proporcional al área del casquete.
III. La fuerza de arrastre es proporcional al radio del casquete.

- [x] Solo II
- [ ] I y III
- [ ] I y II
- [ ] Solo I
- [ ] Solo III

# pistas
1. A la velocidad terminal, la fuerza de arrastre equilibra al peso.
2. Los casquetes son láminas del mismo material y semejantes entre sí. ¿Cómo crece su masa cuando crece el radio $R$?
3. Escribe el arrastre como $F=C\,g(R)\,f(v)$, sin suponer nada de $f(v)$. ¿Qué debe cumplir $g(R)$ para que $R$ desaparezca del equilibrio?

# errores

1. La III haría que el casquete grande cayera más rápido: el peso crece con $R^2$ y el arrastre solo con $R$. La I no es necesaria.
2. La II sí es necesaria, pero la I no. Con cualquier otra dependencia de la velocidad, las velocidades terminales también serían iguales.
3. La I puede ser cierta, pero no dice nada sobre el tamaño del casquete. Falta la II, que cancela el $R^2$ del peso.
4. Con un arrastre proporcional al radio, el peso crecería más que el arrastre y el casquete grande caería más rápido.

# solución
A la velocidad terminal la aceleración es cero, y el arrastre equilibra al peso. Se busca qué debe cumplir el arrastre para que esa velocidad no dependa del tamaño.

**Peso.** En la figura, los casquetes son abiertos: tómalos como láminas delgadas del mismo material y del mismo espesor. La masa es la densidad por el espesor por el área de la lámina. Los casquetes tienen el mismo ángulo, así que todas sus longitudes crecen con el radio $R$ y su área crece como $R^2$. Con una constante $b$ igual para todos,

$$m=bR^2$$

**Arrastre.** Escríbelo como una constante $C$ por una función del tamaño por una función de la velocidad:

$$F_a=C\,g(R)\,f(v)$$

**Equilibrio.** A la velocidad terminal $v_t$, con $g_0$ como aceleración de la gravedad:

$$C\,g(R)\,f(v_t)=bR^2\,g_0$$

$$f(v_t)=\frac{b\,g_0}{C}\,\frac{R^2}{g(R)}$$

El arrastre crece con la velocidad, así que casquetes con el mismo $f(v_t)$ tienen el mismo $v_t$. Para que no dependa de $R$, hace falta que $R^2/g(R)$ sea constante: $g(R)$ es proporcional a $R^2$, es decir, al área.

- **I no es necesaria.** Si el arrastre es proporcional al área, $R$ se cancela con cualquier $f(v)$: lineal, cuadrática u otra.
- **II es necesaria.** Es justo la condición hallada.
- **III es falsa en este caso.** Con $g(R)\propto R$ quedaría $f(v_t)\propto R$, y el casquete grande caería más rápido.

**Comprobación.** Duplica el radio: el peso se multiplica por 4. Si el arrastre a la misma velocidad también se multiplica por 4, el equilibrio se mantiene a esa velocidad.

**Error común.** Incluir la afirmación I porque el arrastre en el aire suele ir como $v^2$. Puede ser cierto, pero la igualdad de las velocidades no lo exige ni lo demuestra.
