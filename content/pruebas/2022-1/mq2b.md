---
title: Medir A después de medir la energía, valor 2a
topics: [formalismo]
paper: false
---
# pt
Um sistema quântico cujo espaço de Hilbert é tridimensional tem os problemas de autovalores do seu hamiltoniano $H$ e de um certo observável $A$ dados por

$$H\ket{\phi_n}=n^2\epsilon_0\ket{\phi_n},\quad n=1,2,3,$$

$$A\ket{\alpha_m}=m\,a\ket{\alpha_m},\quad m=1,2,3,$$

onde

$$\ket{\alpha_1}=\frac{1}{\sqrt3}\ket{\phi_1}+\sqrt{\frac23}\ket{\phi_2},$$

$$\ket{\alpha_2}=\sqrt{\frac23}\ket{\phi_1}-\frac{1}{\sqrt3}\ket{\phi_2},$$

$$\ket{\alpha_3}=\ket{\phi_3},$$

e $\epsilon_0$ e $a$ são constantes reais e positivas. Em um certo instante de tempo, o estado do sistema é dado por

$$\ket\psi=\frac12\ket{\phi_1}-\frac{1}{\sqrt2}\ket{\phi_2}-\frac12\ket{\phi_3}.$$

Considere que uma medida da energia $E$ do sistema foi realizada e o valor encontrado foi $E=4\epsilon_0$. Determine a probabilidade $P(A=2a)$ de encontrarmos o valor $2a$ caso uma medida do observável $A$ seja realizada após a medida da energia.

- [x] $P(A=2a)=1/3$
- [ ] $P(A=2a)=2/3$
- [ ] $P(A=2a)=1/2$
- [ ] $P(A=2a)=1/6$
- [ ] $P(A=2a)=1$

# es
Un sistema cuántico cuyo espacio de Hilbert es tridimensional tiene los siguientes problemas de autovalores para su hamiltoniano $H$ y para cierto observable $A$:

$$H\ket{\phi_n}=n^2\epsilon_0\ket{\phi_n},\quad n=1,2,3,$$

$$A\ket{\alpha_m}=m\,a\ket{\alpha_m},\quad m=1,2,3,$$

donde

$$\ket{\alpha_1}=\frac{1}{\sqrt3}\ket{\phi_1}+\sqrt{\frac23}\ket{\phi_2},$$

$$\ket{\alpha_2}=\sqrt{\frac23}\ket{\phi_1}-\frac{1}{\sqrt3}\ket{\phi_2},$$

$$\ket{\alpha_3}=\ket{\phi_3},$$

y $\epsilon_0$ y $a$ son constantes reales y positivas. En cierto instante, el estado del sistema es

$$\ket\psi=\frac12\ket{\phi_1}-\frac{1}{\sqrt2}\ket{\phi_2}-\frac12\ket{\phi_3}.$$

Se midió la energía $E$ del sistema y el valor encontrado fue $E=4\epsilon_0$. Determina la probabilidad $P(A=2a)$ de encontrar el valor $2a$ si se mide el observable $A$ después de medir la energía.

# pistas
1. Medir la energía cambia el estado. ¿En qué estado queda el sistema si el resultado es $4\epsilon_0$?
2. $4\epsilon_0=n^2\epsilon_0$ corresponde a un solo valor de $n$.
3. La probabilidad es el módulo al cuadrado del producto interno entre el nuevo estado y $\ket{\alpha_2}$.

# errores

1. Usa $\ket\psi$ sin tener en cuenta la primera medida. Después de medir $4\epsilon_0$ el estado es $\ket{\phi_2}$.
2. Es la probabilidad de encontrar $E=4\epsilon_0$ en la primera medida. Se pide la de la segunda, con el estado ya en $\ket{\phi_2}$.
3. Es $\frac12\cdot\frac13$: la probabilidad de medir $4\epsilon_0$ y después $2a$. La energía ya se midió, así que el $\frac12$ sobra.
4. Sería seguro si $\ket{\phi_2}$ fuera autoestado de $A$. Es una combinación de $\ket{\alpha_1}$ y $\ket{\alpha_2}$.

# solución
Hay dos medidas seguidas. La primera cambia el estado, y la segunda se calcula con el estado nuevo.

**Después de medir la energía.** Los valores posibles son $n^2\epsilon_0$, es decir, $\epsilon_0$, $4\epsilon_0$ y $9\epsilon_0$. El resultado $4\epsilon_0$ corresponde solo a $n=2$. Por el postulado del colapso, el estado pasa a ser

$$\ket{\psi'}=\ket{\phi_2}$$

Los coeficientes de $\ket\psi$ ya no importan.

**Medida de $A$.** El valor $2a$ corresponde al autoestado $\ket{\alpha_2}$. La probabilidad es el módulo al cuadrado de la proyección del estado sobre él:

$$P(A=2a)=\left|\bra{\alpha_2}\phi_2\rangle\right|^2$$

**La proyección.** Los estados $\ket{\phi_n}$ son ortonormales: $\bra{\phi_1}\phi_2\rangle=0$ y $\bra{\phi_2}\phi_2\rangle=1$. Con el $\ket{\alpha_2}$ del enunciado,

$$\bra{\alpha_2}\phi_2\rangle=\sqrt{\frac23}\cdot0-\frac{1}{\sqrt3}\cdot1=-\frac{1}{\sqrt3}$$

Al elevar al cuadrado,

$$P(A=2a)=\frac13$$

**Comprobación.** Desde $\ket{\phi_2}$, las probabilidades de $a$, $2a$ y $3a$ son $2/3$, $1/3$ y $0$. Suman 1.

**Error común.** Usar $\ket\psi$ sin el colapso. Eso daría $2/3$, que es la probabilidad si nadie hubiera medido la energía. Y $1/2$ es la probabilidad de encontrar $E=4\epsilon_0$ en la primera medida.
