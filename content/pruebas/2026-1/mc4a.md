---
title: Barra con dos resortes, fuerza en el extremo A
topics: [cuerpo-rigido, newton]
paper: true
---
# pt
A figura ilustra uma barra muito fina de comprimento $L$ e perfeitamente rígida que pode girar livremente no plano $xy$, em torno de um eixo que passa pelo ponto O. As extremidades da barra estão em contato com molas idênticas de constante $k$, como ilustra a figura. Uma força (de módulo muito pequeno) $F\hat y$ atua sobre a barra, como ilustrado. A magnitude da força externa sobre a extremidade A da barra é

![Barra horizontal AB com eixo no ponto O, a L/3 de B. Uma mola liga a extremidade A ao teto e outra liga a extremidade B ao chão. A força F aponta para cima e atua a L/3 de O, do lado de A.](barra-resortes.svg)

- [x] $\dfrac25F$.
- [ ] $\dfrac15F$.
- [ ] $\dfrac14F$.
- [ ] $\dfrac38F$.
- [ ] $\dfrac45F$.

# es
La figura muestra una barra muy delgada de longitud $L$ y perfectamente rígida que puede girar libremente en el plano $xy$, alrededor de un eje que pasa por el punto O. Los extremos de la barra están en contacto con resortes idénticos de constante $k$, como muestra la figura. Una fuerza (de módulo muy pequeño) $F\hat y$ actúa sobre la barra, como se ve en la figura. La magnitud de la fuerza externa sobre el extremo A de la barra es

![Barra horizontal AB con eje en el punto O, a L/3 de B. Un resorte une el extremo A con el techo y otro une el extremo B con el piso. La fuerza F apunta hacia arriba y actúa a L/3 de O, del lado de A.](barra-resortes.svg)

# pistas
1. La barra es rígida: gira un ángulo pequeño $\phi$ alrededor de O. ¿Cuánto se mueve cada extremo?
2. A está a $\frac23L$ de O y B está a $\frac13L$. El resorte de A se deforma el doble que el de B.
3. Iguala a cero la suma de torques respecto a O. La fuerza del eje no aparece porque su brazo es cero.

# errores
1. Es la fuerza en el otro extremo, B. Ese resorte se deforma la mitad, porque B está a la mitad de distancia del eje.
2. No equilibra la barra. Con $F_{\mathrm A}=\frac14F$ y $F_{\mathrm B}=\frac18F$, los resortes solo dan $\frac58$ del torque que hace $F$.
3. No equilibra la barra. Con $F_{\mathrm A}=\frac38F$ y $F_{\mathrm B}=\frac3{16}F$, los resortes dan $\frac{15}{16}$ del torque que hace $F$.
4. Sale si $F$ actúa en el extremo A, a $\frac23L$ del eje. En la figura actúa a $\frac13L$, y su torque es la mitad.

# solución
La barra es rígida y solo puede girar alrededor de O. El giro dice cuánto se deforma cada resorte, y el equilibrio de torques dice cuánta fuerza hace cada uno.

**Deformaciones.** La fuerza $F$ hace girar la barra un ángulo pequeño $\phi$ alrededor de O. Un punto a distancia $r$ del eje se mueve $r\phi$. El extremo A está a $\frac23L$ y sube $\frac23L\phi$. El extremo B está a $\frac13L$ del otro lado y baja $\frac13L\phi$. Los dos resortes se comprimen y hacen una fuerza $k$ por la compresión:

$$F_{\mathrm A}=\tfrac23kL\phi,\qquad F_{\mathrm B}=\tfrac13kL\phi$$

**Torques.** El resorte de A empuja hacia abajo y el de B hacia arriba, en lados opuestos del eje. Los dos torques se oponen al de $F$. La fuerza del eje actúa en O y no produce torque. En equilibrio, respecto a O,

$$F\,\frac L3=F_{\mathrm A}\,\frac{2L}3+F_{\mathrm B}\,\frac L3$$

Se multiplica por $3/L$:

$$F=2F_{\mathrm A}+F_{\mathrm B}$$

**Fuerza en A.** Al dividir las dos fuerzas, $F_{\mathrm B}=\frac12F_{\mathrm A}$. Se reemplaza:

$$F=2F_{\mathrm A}+\tfrac12F_{\mathrm A}=\tfrac52F_{\mathrm A}$$


$$F_{\mathrm A}=\frac25F$$

**Comprobación.** Con $F_{\mathrm B}=\frac15F$, la suma de torques es $\frac25\cdot2+\frac15=1$, en unidades de $FL/3$. Coincide con el torque de $F$.

**Error común.** Suponer que los dos resortes hacen la misma fuerza lleva a $F=3F_{\mathrm A}$. Los resortes son iguales, pero no se deforman lo mismo.

Aquí se supone que, sin $F$, la barra está en equilibrio en horizontal y los resortes no están deformados.
