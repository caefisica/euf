---
title: "Sistema de dos estados: parte del mayor autovalor de O"
topics: [formalismo, evolucion]
paper: true
---
# pt
Suponha que o hamiltoniano $\hat H$ e um observável $\hat O$ de um determinado sistema físico sejam escritos, na base ortonormal $\{\ket1,\ket2\}$, como

$$\hat H=\Delta\big(\ket1\bra1+\ket2\bra2\big)-\lambda\big(\ket1\bra2+\ket2\bra1\big)$$

e

$$\hat O=-\lambda\ket1\bra1+\lambda\ket2\bra2$$

sendo as constantes $\Delta$ e $\lambda$ reais e positivas. Supondo que no instante inicial $t=0$ o estado do sistema seja o autoestado de $\hat O$ com **maior** autovalor, assinale abaixo a alternativa correta.

- [x] A probabilidade de uma medição da **energia** fornecer o **maior** autovalor é sempre 50% para todos os instantes de tempo.
- [ ] A diferença de energia entre os autovalores de $\hat H$ é $2\Delta$.
- [ ] A diferença de energia entre os autovalores de $\hat H$ é $2(\Delta-\lambda)$.
- [ ] No instante $t=\pi\hbar/(2\Delta)$ a probabilidade será 100% de uma medição de $\hat O$ fornecer o **maior** autovalor.
- [ ] No instante $t=\pi\hbar/\big(2(\Delta-\lambda)\big)$ a probabilidade será 100% de uma medição de $\hat O$ fornecer o **maior** autovalor.

# es
Supón que el hamiltoniano $\hat H$ y un observable $\hat O$ de cierto sistema físico se escriben, en la base ortonormal $\{\ket1,\ket2\}$, como

$$\hat H=\Delta\big(\ket1\bra1+\ket2\bra2\big)-\lambda\big(\ket1\bra2+\ket2\bra1\big)$$

y

$$\hat O=-\lambda\ket1\bra1+\lambda\ket2\bra2$$

donde las constantes $\Delta$ y $\lambda$ son reales y positivas. En el instante inicial $t=0$ el sistema está en el autoestado de $\hat O$ con el **mayor** autovalor. Marca la alternativa correcta.

- [x] La probabilidad de que una medida de la **energía** dé el **mayor** autovalor es siempre 50%, en todo instante.
- [ ] La diferencia de energía entre los autovalores de $\hat H$ es $2\Delta$.
- [ ] La diferencia de energía entre los autovalores de $\hat H$ es $2(\Delta-\lambda)$.
- [ ] En el instante $t=\pi\hbar/(2\Delta)$ la probabilidad de que una medida de $\hat O$ dé el **mayor** autovalor será 100%.
- [ ] En el instante $t=\pi\hbar/\big(2(\Delta-\lambda)\big)$ la probabilidad de que una medida de $\hat O$ dé el **mayor** autovalor será 100%.

# pistas
1. $\hat O$ ya es diagonal en la base dada. ¿Cuál de los dos vectores es el estado inicial?
2. Diagonaliza $\hat H$. Los autovectores son $\ket1\pm\ket2$, normalizados.
3. La probabilidad de obtener una energía no cambia con el tiempo, porque cada autoestado de $\hat H$ solo gana una fase.

# errores

1. $2\Delta$ es la suma de las dos energías, $\Delta+\lambda$ y $\Delta-\lambda$. La diferencia es $2\lambda$.
2. Las energías son $\Delta\pm\lambda$, y al restarlas $\Delta$ se cancela. La diferencia es $2\lambda$.
3. La probabilidad es $\cos^2\frac{\lambda t}\hbar$ y no depende de $\Delta$. Vuelve al 100% en $t=\frac{\pi\hbar}\lambda$.
4. $\Delta$ suma lo mismo a las dos energías y no cambia ninguna probabilidad. El 100% vuelve en $t=\frac{\pi\hbar}\lambda$.

# solución
**El estado inicial.** $\hat O$ es diagonal: $\ket1$ tiene autovalor $-\lambda$ y $\ket2$ tiene $+\lambda$. Como $\lambda>0$, el mayor es $+\lambda$, y el sistema empieza en $\ket2$.

**Las energías.** La matriz de $\hat H$ en la base $\{\ket1,\ket2\}$ es

$$\hat H=\begin{pmatrix}\Delta&-\lambda\\-\lambda&\Delta\end{pmatrix}$$

Sus autovalores cumplen $(\Delta-E)^2-\lambda^2=0$, es decir, $E=\Delta\mp\lambda$:

$$E_-=\Delta-\lambda,\qquad\ket{-}=\frac{\ket1+\ket2}{\sqrt2}$$

$$E_+=\Delta+\lambda,\qquad\ket{+}=\frac{\ket1-\ket2}{\sqrt2}$$

Se confirma con el primero:

$$\hat H(\ket1+\ket2)=\Delta(\ket1+\ket2)-\lambda(\ket2+\ket1)=(\Delta-\lambda)(\ket1+\ket2)$$

La diferencia entre las energías es $2\lambda$. Las opciones que dan otra diferencia son falsas.

**Medir la energía.** El estado inicial, escrito con los autoestados de $\hat H$, es

$$\ket2=\frac{\ket{-}-\ket{+}}{\sqrt2}$$

Al pasar el tiempo, cada término gana una fase de módulo 1:

$$\ket{\psi(t)}=\frac{e^{-iE_-t/\hbar}\ket{-}-e^{-iE_+t/\hbar}\ket{+}}{\sqrt2}$$

La probabilidad de cada energía es el módulo al cuadrado de su coeficiente. La fase no influye:

$$P(E_-)=P(E_+)=\frac12$$

Es 50% en todo instante, también para el mayor autovalor de la energía, que es $\Delta+\lambda$.

**Medir $\hat O$.** La probabilidad de volver a hallar el autovalor inicial es $\lvert\langle2\vert\psi(t)\rangle\rvert^2$:

$$\langle2\vert\psi(t)\rangle=\frac{e^{-iE_-t/\hbar}+e^{-iE_+t/\hbar}}{2}=e^{-i\Delta t/\hbar}\cos\frac{\lambda t}{\hbar}$$

$$P_2(t)=\cos^2\frac{\lambda t}{\hbar}$$

Vuelve a valer 1 cuando $\frac{\lambda t}{\hbar}=\pi$, en $t=\frac{\pi\hbar}{\lambda}$. Ese instante depende solo de $\lambda$, no de $\Delta$. Las opciones que dan un instante con $\Delta$ son falsas.

**Comprobación.** $\langle\hat H\rangle=\frac12(\Delta-\lambda)+\frac12(\Delta+\lambda)=\Delta$, igual que el elemento de la diagonal, $\bra2\hat H\ket2=\Delta$.

**Error común.** Creer que las probabilidades de todos los observables cambian con el tiempo. Las de la energía no cambian; las de $\hat O$ sí, porque $\hat O$ no conmuta con $\hat H$.
