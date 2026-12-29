---
title: Millikan con campo horizontal, ángulo con la horizontal
topics: [atomos]
paper: false
---
# pt
O experimento de Millikan, que permitiu obter o valor da carga elétrica $q$ do elétron de massa $m_0$, baseia-se na investigação da queda em condições de equilíbrio de gotículas de óleo carregadas eletricamente e sujeitas às forças de arrasto, do tipo $\vec F_a=-b\vec v$ (onde $b$ é uma constante), e elétrica, devido a um campo elétrico aplicado $\vec E$. Considere uma variante deste experimento, na qual $\vec E$ é aplicado horizontalmente. Ajustando-se o módulo do campo elétrico $E$, as gotículas passam a cair com velocidade constante em uma trajetória retilínea formando um ângulo $\theta$ com a horizontal. Se $v_T$ for a velocidade terminal das gotículas ao longo da trajetória, a carga elétrica pode ser obtida de

- [x] $q=\dfrac{bv_T}{E}\,\cos(\theta)$.
- [ ] $q=\dfrac{bv_T}{E}\,\sen(\theta)$.
- [ ] $q=\dfrac{bv_T}{E}\,\tan(\theta)$.
- [ ] $q=\dfrac{E}{bv_T}\,\sen(\theta)$.
- [ ] $q=\dfrac{m_0g}{bv_T}\,\cos(\theta)$.

# es
El experimento de Millikan, que permitió obtener el valor de la carga eléctrica $q$ del electrón de masa $m_0$, se basa en estudiar la caída, en condiciones de equilibrio, de gotitas de aceite con carga eléctrica. Sobre ellas actúan una fuerza de arrastre del tipo $\vec F_a=-b\vec v$ (donde $b$ es una constante) y una fuerza eléctrica debida a un campo eléctrico aplicado $\vec E$. Considera una variante de este experimento en la que $\vec E$ se aplica horizontalmente. Al ajustar el módulo del campo eléctrico $E$, las gotitas caen con velocidad constante en una trayectoria recta que forma un ángulo $\theta$ con la horizontal. Si $v_T$ es la velocidad terminal de las gotitas a lo largo de la trayectoria, la carga eléctrica se puede obtener de

# pistas
1. Velocidad constante significa fuerza resultante nula, en cada dirección por separado.
2. En la horizontal solo actúan la fuerza eléctrica y una componente del arrastre. El peso no aparece.
3. El arrastre tiene módulo $bv_T$ y va a lo largo de la trayectoria. Halla su componente horizontal con el ángulo medido desde la horizontal.

# errores

1. Usa la componente vertical del arrastre, que equilibra el peso. Sería correcta si $\theta$ se midiera desde la vertical.
2. Crece sin límite cuando $\theta\to90^\circ$. En ese caso, la gota cae recta y la carga tiene que ser cero.
3. Invierte la fracción. Una fuerza entre un campo eléctrico es una carga, y aquí el campo quedó en el numerador.
4. Es un cociente de dos fuerzas y no tiene unidades de carga. Tampoco aparece el campo eléctrico.

# solución
La gota se mueve con velocidad constante, así que su aceleración es cero y la suma de las fuerzas también:

$$q\vec E+m\vec g-b\vec v=0$$

**La dirección que sirve.** El peso es vertical y el campo es horizontal. Si miramos solo la horizontal, el peso no aparece, y quedan la fuerza eléctrica $qE$ y el arrastre $bv_x$, que se le opone:

$$qE=bv_x$$

**La componente horizontal.** El ángulo $\theta$ se mide desde la horizontal. La componente de la velocidad a lo largo de la horizontal es $v_x=v_T\cos\theta$, y la vertical, $v_T\sen\theta$.

**La carga.** Reemplazamos y dividimos entre $E$:

$$qE=bv_T\,\cos\theta\quad\Rightarrow\quad q=\frac{bv_T}{E}\,\cos\theta$$

**Comprobación.** Si $\theta=90^\circ$, la gota cae recta y no hay fuerza eléctrica: $q=0$. Además, $bv_T$ es una fuerza, y una fuerza entre un campo eléctrico es una carga. Las opciones con $E$ en el numerador o con $m_0g/(bv_T)$ no tienen unidades de carga.

**Error común.** Usar $\sen\theta$ es tomar la componente vertical del arrastre. Esa componente equilibra el peso de la gota: $bv_T\,\sen\theta=mg$.
