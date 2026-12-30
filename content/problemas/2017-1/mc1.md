---
title: Medida de g con un péndulo
topics: [oscilaciones]
---

# pt

A aceleração da gravidade $g$ pode ser medida com razoável precisão usando-se um pêndulo simples que consiste de um corpo de massa $m$ preso a um fio de massa desprezível e comprimento $l$.

(a) Encontre a expressão do período do pêndulo em função dos seus parâmetros.

(b) Um grupo de estudantes foi ao laboratório para obter uma medida precisa da aceleração da gravidade no local. Para isso construiu um pêndulo simples com uma massa metálica presa ao teto do laboratório por um fio fino. A massa metálica tem a forma de uma esfera de raio $r=8{,}00\pm0{,}05$ cm e massa $m=10{,}0\pm0{,}1$ kg presa ao fio de forma que em repouso o centro de massa da esfera fica a $4{,}00\pm0{,}02$ m do teto. A massa do fio é $7{,}4\pm0{,}2$ g. O período de oscilação foi medido para diferentes deslocamentos iniciais laterais entre $5{,}0\pm0{,}1$ e $10{,}0\pm0{,}1$ cm. Os estudantes determinaram que nesse intervalo de deslocamentos laterais o período não depende da posição inicial, dentro da incerteza experimental e que o pêndulo realizou 10 oscilações completas em $40{,}0\pm0{,}5$ s. Determine o valor de $g$ encontrado, com a incerteza experimental. Considere, se necessário, $\pi^2=9{,}86960$.

# es

La aceleración de la gravedad $g$ se puede medir con bastante precisión con un péndulo simple: un cuerpo de masa $m$ sujeto a un hilo de masa despreciable y longitud $l$.

(a) Encuentra la expresión del período del péndulo en función de sus parámetros.

(b) Un grupo de estudiantes quiere medir con precisión la aceleración de la gravedad en su laboratorio. Construye un péndulo simple con una masa metálica colgada del techo por un hilo fino. La masa es una esfera de radio $r=8{,}00\pm0{,}05$ cm y masa $m=10{,}0\pm0{,}1$ kg. En reposo, su centro de masa queda a $4{,}00\pm0{,}02$ m del techo. La masa del hilo es $7{,}4\pm0{,}2$ g. El período se midió para distintos desplazamientos laterales iniciales, entre $5{,}0\pm0{,}1$ y $10{,}0\pm0{,}1$ cm. En ese intervalo, el período no depende de la posición inicial, dentro de la incertidumbre experimental, y el péndulo hizo 10 oscilaciones completas en $40{,}0\pm0{,}5$ s. Determina el valor de $g$ encontrado, con su incertidumbre experimental. Considera, si hace falta, $\pi^2=9{,}86960$.

# pistas

(a) Escribe la segunda ley de Newton a lo largo del arco y usa $\sin\theta\approx\theta$.

(b) Despeja $g$. La longitud llega hasta el centro de la esfera. Como $g\propto l/T^2$, el error relativo de $T$ cuenta el doble.

# resultados

(a) $T=2\pi\sqrt{l/g}$, para oscilaciones pequeñas

(b) $g=(9{,}9\pm0{,}3)\ \text{m/s}^2$

# solución

(a) **Ecuación de movimiento.** A lo largo del arco, la única fuerza es la componente del peso $-mg\sin\theta$, y la aceleración es $l\ddot\theta$:

$$ml\ddot\theta=-mg\sin\theta$$

**Oscilaciones pequeñas.** Con $\sin\theta\approx\theta$ queda un oscilador armónico:

$$\ddot\theta+\frac gl\theta=0$$

Su frecuencia angular es $\omega=\sqrt{g/l}$, así que

$$T=\frac{2\pi}\omega=2\pi\sqrt{\frac lg}$$

La masa no aparece.

(b) **Período.** Diez oscilaciones duran $40{,}0\pm0{,}5$ s:

$$T=4{,}00\pm0{,}05\ \text s$$

**Valor de $g$.** Despejamos de (a), con $l=4{,}00$ m hasta el centro de la esfera:

$$g=\frac{4\pi^2l}{T^2}=\frac{4(9{,}8696)(4{,}00)}{(4{,}00)^2}$$

$$g=9{,}87\ \text{m/s}^2$$

**Errores relativos.**

$$\frac{\Delta l}l=\frac{0{,}02}{4{,}00}=0{,}5\,\%$$

$$\frac{\Delta T}T=\frac{0{,}05}{4{,}00}=1{,}25\,\%$$

**Error de $g$.** Los errores de $l$ y $T$ son independientes, y $T$ está al cuadrado:

$$\frac{\Delta g}g=\sqrt{\left(\frac{\Delta l}l\right)^2+\left(\frac{2\Delta T}T\right)^2}$$

$$\frac{\Delta g}g=\sqrt{(0{,}5\,\%)^2+(2{,}5\,\%)^2}\approx2{,}5\,\%$$

$$\Delta g\approx0{,}25\ \text{m/s}^2$$

Con una sola cifra significativa en el error:

$$g=(9{,}9\pm0{,}3)\ \text{m/s}^2$$

Si sumas los errores directamente, obtienes 3 %, que da el mismo resultado.

**Lo que se desprecia.** Los demás datos cambian $g$ mucho menos que 2,5 %:

- Tamaño de la esfera: $\dfrac{2r^2}{5l^2}\approx0{,}02\,\%$
- Masa del hilo: $\dfrac{m_\text{hilo}}{6m}\approx0{,}01\,\%$
- Amplitud, con $\theta_0\le0{,}025$ rad: $\dfrac{\theta_0^2}8\approx0{,}008\,\%$
