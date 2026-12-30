---
title: Un observable que no conmuta con H
topics: [evolucion, formalismo]
---

# pt

Seja o operador $\hat A$ associado a um certo observável físico $A$ de um sistema satisfazendo $[\hat A,\hat H]\neq0$, onde $\hat H$ é um operador hamiltoniano independente do tempo. Sejam agora os autovetores normalizados, $\phi_+$, $\phi_-$, e autovalores correspondentes, $a_+$, $a_-$ ($a_+\neq a_-$) de $\hat A$:

$$\hat A\phi_+=a_+\phi_+,\qquad\hat A\phi_-=a_-\phi_-,$$

com

$$\phi_+=\frac{u_++u_-}{\sqrt2},\qquad\phi_-=\frac{u_+-u_-}{\sqrt2}$$

onde

$$\hat Hu_+=E_+u_+,\qquad\hat Hu_-=E_-u_-$$

(a) Calcule o valor esperado de $\hat A$ no estado $\phi_+$.

(b) Calcule a projeção de $\hat Hu_+$ no estado $u_-$.

(c) Admitindo que o sistema esteja inicialmente em um estado arbitrário, $\psi(0)$ escreva quanto valerá o estado $\psi(t)$ em um instante posterior como função de $\hat H$.

(d) Calcule o valor esperado do observável $A$ no instante $t=\hbar\pi/[3(E_+-E_-)]$ admitindo que o sistema esteja inicialmente no estado $\psi(0)=\phi_+$ e $E_+\neq E_-$.

# es

Un operador $\hat A$ está asociado a un cierto observable físico $A$ de un sistema y cumple $[\hat A,\hat H]\neq0$, donde $\hat H$ es un operador hamiltoniano independiente del tiempo. Los autovectores normalizados de $\hat A$ son $\phi_+$, $\phi_-$, y sus autovalores correspondientes, $a_+$, $a_-$ ($a_+\neq a_-$):

$$\hat A\phi_+=a_+\phi_+,\qquad\hat A\phi_-=a_-\phi_-,$$

con

$$\phi_+=\frac{u_++u_-}{\sqrt2},\qquad\phi_-=\frac{u_+-u_-}{\sqrt2}$$

donde

$$\hat Hu_+=E_+u_+,\qquad\hat Hu_-=E_-u_-$$

(a) Calcula el valor esperado de $\hat A$ en el estado $\phi_+$.

(b) Calcula la proyección de $\hat Hu_+$ en el estado $u_-$.

(c) Si el sistema está inicialmente en un estado arbitrario, $\psi(0)$, escribe el estado $\psi(t)$ en un instante posterior en función de $\hat H$.

(d) Calcula el valor esperado del observable $A$ en el instante $t=\hbar\pi/[3(E_+-E_-)]$ si el sistema está inicialmente en el estado $\psi(0)=\phi_+$ y $E_+\neq E_-$.

# pistas

(a) $\phi_+$ es un autovector normalizado de $\hat A$.

(b) ¿Cómo son entre sí $u_+$ y $u_-$? Exprésalos en términos de $\phi_\pm$, o usa que sus energías son distintas.

(c) Integra la ecuación de Schrödinger con $\hat H$ constante.

(d) Cada $u_\pm$ gana su propia fase. Escribe el resultado otra vez en la base $\phi_\pm$.

# resultados

(a) $a_+$

(b) $0$

(c) $\psi(t)=e^{-i\hat Ht/\hbar}\,\psi(0)$

(d) $\dfrac{3a_++a_-}4$

# solución

(a) $\phi_+$ es autovector normalizado de $\hat A$:

$$\langle\phi_+|\hat A|\phi_+\rangle=a_+\langle\phi_+|\phi_+\rangle=a_+$$

(b) **Ortogonalidad.** Los autovectores $\phi_\pm$ de $\hat A$ tienen autovalores distintos, así que son ortogonales, y están normalizados. Al despejar:

$$u_\pm=\frac{\phi_+\pm\phi_-}{\sqrt2}$$

$$\langle u_-|u_+\rangle=\frac12\big(\langle\phi_+|\phi_+\rangle-\langle\phi_-|\phi_-\rangle\big)=0$$

**Proyección.**

$$\langle u_-|\hat Hu_+\rangle=E_+\langle u_-|u_+\rangle=0$$

(c) $\hat H$ no depende del tiempo. La solución de $i\hbar\,\partial_t\psi=\hat H\psi$ es:

$$\psi(t)=e^{-i\hat Ht/\hbar}\,\psi(0)$$

(d) **Evolución.** Cada autoestado de $\hat H$ gana su fase:

$$\psi(t)=\frac1{\sqrt2}\big(e^{-iE_+t/\hbar}u_++e^{-iE_-t/\hbar}u_-\big)$$

**Amplitud de $\phi_+$.** Con $\phi_+=(u_++u_-)/\sqrt2$:

$$\langle\phi_+|\psi(t)\rangle=\frac12\big(e^{-iE_+t/\hbar}+e^{-iE_-t/\hbar}\big)$$

**Probabilidad.** Al tomar el módulo al cuadrado solo importa la diferencia de fase, $\theta=(E_+-E_-)t/\hbar$:

$$P_+=\frac14\big|1+e^{i\theta}\big|^2=\frac{1+\cos\theta}2$$

En el instante pedido $\theta=\pi/3$ y $\cos\theta=\frac12$:

$$P_+=\frac34,\qquad P_-=\frac14$$

**Valor esperado.**

$$\langle A\rangle=\frac34a_++\frac14a_-=\frac{3a_++a_-}4$$
