---
title: "Sistema de dos estados: parte del menor autovalor de O"
topics: [formalismo, evolucion]
paper: true
---
# pt
Suponha que o hamiltoniano $\hat H$ e um observável $\hat O$ de um determinado sistema físico sejam escritos, na base ortonormal $\{\ket1,\ket2\}$, como

$$\hat H=\Delta\big(\ket1\bra1+\ket2\bra2\big)-\lambda\big(\ket1\bra2+\ket2\bra1\big)$$

e

$$\hat O=-\lambda\ket1\bra1+\lambda\ket2\bra2$$

sendo as constantes $\Delta$ e $\lambda$ reais e positivas. Supondo que no instante inicial $t=0$ o estado do sistema seja o autoestado de $\hat O$ com **menor** autovalor, assinale abaixo a alternativa correta.

- [x] A probabilidade de uma medição da **energia** fornecer o **menor** autovalor é sempre 50% para todos os instantes de tempo.
- [ ] A diferença de energia entre os autovalores de $\hat H$ é $2(\Delta-\lambda)$.
- [ ] A diferença de energia entre os autovalores de $\hat H$ é $(\Delta-\lambda)$.
- [ ] No instante $t=\pi\hbar/(\Delta-\lambda)$ a probabilidade será zero de uma medição de $\hat O$ fornecer o **menor** autovalor.
- [ ] No instante $t=\pi\hbar/\big(2(\Delta-\lambda)\big)$ a probabilidade será zero de uma medição de $\hat O$ fornecer o **menor** autovalor.

# es
Supón que el hamiltoniano $\hat H$ y un observable $\hat O$ de cierto sistema físico se escriben, en la base ortonormal $\{\ket1,\ket2\}$, como

$$\hat H=\Delta\big(\ket1\bra1+\ket2\bra2\big)-\lambda\big(\ket1\bra2+\ket2\bra1\big)$$

y

$$\hat O=-\lambda\ket1\bra1+\lambda\ket2\bra2$$

donde las constantes $\Delta$ y $\lambda$ son reales y positivas. En el instante inicial $t=0$ el sistema está en el autoestado de $\hat O$ con el **menor** autovalor. Marca la alternativa correcta.

- [x] La probabilidad de que una medida de la **energía** dé el **menor** autovalor es siempre 50%, en todo instante.
- [ ] La diferencia de energía entre los autovalores de $\hat H$ es $2(\Delta-\lambda)$.
- [ ] La diferencia de energía entre los autovalores de $\hat H$ es $(\Delta-\lambda)$.
- [ ] En el instante $t=\pi\hbar/(\Delta-\lambda)$ la probabilidad de que una medida de $\hat O$ dé el **menor** autovalor será cero.
- [ ] En el instante $t=\pi\hbar/\big(2(\Delta-\lambda)\big)$ la probabilidad de que una medida de $\hat O$ dé el **menor** autovalor será cero.

# pistas
1. $\hat O$ ya es diagonal en la base dada. ¿Cuál de los dos vectores es el estado inicial?
2. Diagonaliza $\hat H$. Los autovectores son $\ket1\pm\ket2$, normalizados.
3. La probabilidad de obtener una energía no cambia con el tiempo, porque cada autoestado de $\hat H$ solo gana una fase.

# errores

1. Las energías son $\Delta\pm\lambda$, y al restarlas $\Delta$ se cancela. La diferencia es $2\lambda$.
2. $\Delta-\lambda$ es la energía menor, no la diferencia. Las energías son $\Delta\pm\lambda$ y difieren en $2\lambda$.
3. La probabilidad es $\cos^2\frac{\lambda t}\hbar$ y solo depende de $\lambda$. Se anula por primera vez en $t=\frac{\pi\hbar}{2\lambda}$.
4. Tiene la forma correcta, pero con $\Delta-\lambda$ en lugar de $\lambda$. $\Delta$ suma lo mismo a las dos energías y no cambia ninguna probabilidad.

# solución
**El estado inicial.** $\hat O$ es diagonal: $\ket1$ tiene autovalor $-\lambda$ y $\ket2$ tiene $+\lambda$. Como $\lambda>0$, el menor es $-\lambda$, y el sistema empieza en $\ket1$.

**Las energías.** La matriz de $\hat H$ en la base $\{\ket1,\ket2\}$ es

$$\hat H=\begin{pmatrix}\Delta&-\lambda\\-\lambda&\Delta\end{pmatrix}$$

Sus autovalores cumplen $(\Delta-E)^2-\lambda^2=0$, es decir, $E=\Delta\mp\lambda$:

$$E_-=\Delta-\lambda,\qquad\ket{-}=\frac{\ket1+\ket2}{\sqrt2}$$

$$E_+=\Delta+\lambda,\qquad\ket{+}=\frac{\ket1-\ket2}{\sqrt2}$$

Se confirma con el primero:

$$\hat H(\ket1+\ket2)=\Delta(\ket1+\ket2)-\lambda(\ket2+\ket1)=(\Delta-\lambda)(\ket1+\ket2)$$

La diferencia entre las energías es $2\lambda$. Las opciones que dan otra diferencia son falsas.

**Medir la energía.** El estado inicial, escrito con los autoestados de $\hat H$, es

$$\ket1=\frac{\ket{-}+\ket{+}}{\sqrt2}$$

Al pasar el tiempo, cada término gana una fase de módulo 1:

$$\ket{\psi(t)}=\frac{e^{-iE_-t/\hbar}\ket{-}+e^{-iE_+t/\hbar}\ket{+}}{\sqrt2}$$

La probabilidad de cada energía es el módulo al cuadrado de su coeficiente. La fase no influye:

$$P(E_-)=P(E_+)=\frac12$$

Es 50% en todo instante, también para el menor autovalor de la energía, que es $\Delta-\lambda$.

**Medir $\hat O$.** La probabilidad de volver a hallar el autovalor inicial es $\lvert\langle1\vert\psi(t)\rangle\rvert^2$:

$$\langle1\vert\psi(t)\rangle=\frac{e^{-iE_-t/\hbar}+e^{-iE_+t/\hbar}}{2}=e^{-i\Delta t/\hbar}\cos\frac{\lambda t}{\hbar}$$

$$P_1(t)=\cos^2\frac{\lambda t}{\hbar}$$

Se anula por primera vez cuando $\frac{\lambda t}{\hbar}=\frac\pi2$, en $t=\frac{\pi\hbar}{2\lambda}$. Ese instante depende de $\lambda$, no de $\Delta-\lambda$. Las opciones que dan un instante con $\Delta-\lambda$ son falsas.

**Comprobación.** $\langle\hat H\rangle=\frac12(\Delta-\lambda)+\frac12(\Delta+\lambda)=\Delta$, igual que el elemento de la diagonal, $\bra1\hat H\ket1=\Delta$.

**Error común.** Creer que las probabilidades de todos los observables cambian con el tiempo. Las de la energía no cambian; las de $\hat O$ sí, porque $\hat O$ no conmuta con $\hat H$.
