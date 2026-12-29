---
title: Barra con dos resortes, fuerza en el extremo B
topics: [cuerpo-rigido, newton]
paper: true
---
# pt
A figura ilustra uma barra muito fina de comprimento $L$ e perfeitamente rígida que pode girar livremente no plano $xy$, em torno de um eixo que passa pelo ponto O. As extremidades da barra estão em contato com molas idênticas de constante $k$, como ilustra a figura. Uma força (de módulo muito pequeno) $F\hat y$ atua sobre a barra, como ilustrado. A magnitude da força externa sobre a extremidade B da barra é

![Barra horizontal AB com eixo no ponto O, a L/3 de B. Uma mola liga a extremidade A ao teto e outra liga a extremidade B ao chão. A força F aponta para cima e atua a L/3 de O, do lado de A.](barra-resortes.svg)

- [x] $\dfrac15F$.
- [ ] $\dfrac25F$.
- [ ] $\dfrac14F$.
- [ ] $\dfrac38F$.
- [ ] $\dfrac45F$.

# es
La figura muestra una barra muy delgada de longitud $L$ y perfectamente rígida que puede girar libremente en el plano $xy$, alrededor de un eje que pasa por el punto O. Los extremos de la barra están en contacto con resortes idénticos de constante $k$, como muestra la figura. Una fuerza (de módulo muy pequeño) $F\hat y$ actúa sobre la barra, como se ve en la figura. La magnitud de la fuerza externa sobre el extremo B de la barra es

![Barra horizontal AB con eje en el punto O, a L/3 de B. Un resorte une el extremo A con el techo y otro une el extremo B con el piso. La fuerza F apunta hacia arriba y actúa a L/3 de O, del lado de A.](barra-resortes.svg)

# pistas
1. La barra es rígida: gira un ángulo pequeño $\phi$ alrededor de O. ¿Cuánto se mueve cada extremo?
2. A está a $\frac23L$ de O y B está a $\frac13L$. El resorte de A se deforma el doble que el de B.
3. Iguala a cero la suma de torques respecto a O. La fuerza del eje no aparece porque su brazo es cero.

# errores
1. Es la fuerza en el otro extremo, A, que está al doble de distancia del eje. También es lo que sale en B si $F$ actúa en A y no a $\frac13L$ del eje.
2. Olvida el torque del propio resorte B. Con solo el de A queda $F=4F_{\mathrm B}$, y falta sumar un $F_{\mathrm B}$ más.
3. No equilibra la barra. Con $F_{\mathrm B}=\frac38F$ y $F_{\mathrm A}=\frac34F$, los resortes darían casi el doble del torque que hace $F$.
4. Exigiría $F_{\mathrm A}=\frac85F$, y los resortes darían cuatro veces el torque que hace $F$.

# solución
La barra es rígida y solo puede girar alrededor de O. El giro dice cuánto se deforma cada resorte, y el equilibrio de torques dice cuánta fuerza hace cada uno.

**Deformaciones.** La fuerza $F$ hace girar la barra un ángulo pequeño $\phi$ alrededor de O. Un punto a distancia $r$ del eje se mueve $r\phi$. El extremo A está a $\frac23L$ y sube $\frac23L\phi$. El extremo B está a $\frac13L$ del otro lado y baja $\frac13L\phi$. Los dos resortes se comprimen y hacen una fuerza $k$ por la compresión:

$$F_{\mathrm A}=\tfrac23kL\phi,\qquad F_{\mathrm B}=\tfrac13kL\phi$$

**Torques.** El resorte de A empuja hacia abajo y el de B hacia arriba, en lados opuestos del eje. Los dos torques se oponen al de $F$. La fuerza del eje actúa en O y no produce torque. En equilibrio, respecto a O,

$$F\,\frac L3=F_{\mathrm A}\,\frac{2L}3+F_{\mathrm B}\,\frac L3$$

Se multiplica por $3/L$:

$$F=2F_{\mathrm A}+F_{\mathrm B}$$

**Fuerza en B.** Al dividir las dos fuerzas, $F_{\mathrm A}=2F_{\mathrm B}$. Se reemplaza:

$$F=4F_{\mathrm B}+F_{\mathrm B}=5F_{\mathrm B}$$


$$F_{\mathrm B}=\frac15F$$

**Comprobación.** Por energía: $\frac12k\left(\frac49+\frac19\right)L^2\phi^2$ debe ser el trabajo $\frac12F\cdot\frac13L\phi$. Eso da $kL\phi=\frac35F$, y un tercio de ese valor es $\frac15F$.

**Error común.** $\frac25F$ es la fuerza en el otro extremo, A, que está al doble de distancia del eje.

Aquí se supone que, sin $F$, la barra está en equilibrio en horizontal y los resortes no están deformados.
