---
title: Hamiltoniano y observable en matrices de 3 × 3
topics: [formalismo, evolucion]
paper: true
---
# pt
Suponha que o hamiltoniano $\hat H$ e um observável $\hat O$ de um sistema físico tenham as seguintes representações matriciais na mesma base:

$$\hat H=\begin{pmatrix}0&\Delta&0\\\Delta&0&0\\0&0&\Delta\end{pmatrix}$$

$$\hat O=\begin{pmatrix}-\lambda&0&0\\0&0&0\\0&0&\lambda\end{pmatrix}.$$

As constantes $\Delta$ e $\lambda$ são reais e positivas.

Analise as seguintes afirmações sobre esse sistema e identifique abaixo a alternativa correta.

I. O valor esperado do hamiltoniano, $\mean{\hat H}$, é zero para o autoestado de $\hat O$ cujo autovalor é zero.
II. Supondo que o estado do sistema no instante $t=0$ seja o autoestado de $\hat O$ com menor autovalor, é nula a probabilidade de se obter esse menor autovalor em uma medida da quantidade física associada a $\hat O$ realizada em $t=\pi\hbar/(2\Delta)$.
III. O hamiltoniano e o observável $\hat O$ são compatíveis entre si.

- [x] Apenas as afirmações I e II estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações II e III estão corretas.

# es
El hamiltoniano $\hat H$ y un observable $\hat O$ de un sistema físico tienen estas representaciones matriciales en la misma base:

$$\hat H=\begin{pmatrix}0&\Delta&0\\\Delta&0&0\\0&0&\Delta\end{pmatrix}$$

$$\hat O=\begin{pmatrix}-\lambda&0&0\\0&0&0\\0&0&\lambda\end{pmatrix}.$$

Las constantes $\Delta$ y $\lambda$ son reales y positivas.

Analiza las siguientes afirmaciones sobre este sistema e identifica la alternativa correcta.

I. El valor esperado del hamiltoniano, $\mean{\hat H}$, es cero para el autoestado de $\hat O$ cuyo autovalor es cero.
II. Si el estado del sistema en el instante $t=0$ es el autoestado de $\hat O$ con menor autovalor, es nula la probabilidad de obtener ese menor autovalor en una medición de la cantidad física asociada a $\hat O$ hecha en $t=\pi\hbar/(2\Delta)$.
III. El hamiltoniano y el observable $\hat O$ son compatibles entre sí.

- [x] Solo las afirmaciones I y II son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones II y III son correctas.

# pistas
1. $\hat O$ es diagonal, así que sus autoestados son los vectores de la base. Su valor esperado de $\hat H$ se lee en la diagonal de $\hat H$.
2. Para la evolución, escribe el estado inicial como suma de autoestados de $\hat H$. Basta mirar el bloque de los dos primeros estados.
3. Dos observables son compatibles si conmutan. Compara $\hat H\hat O$ con $\hat O\hat H$.

# errores

1. Falta la II. La probabilidad es $\cos^2\frac{\Delta t}\hbar$, y en $t=\frac{\pi\hbar}{2\Delta}$ vale cero.
2. Falta la I. El autoestado de $\hat O$ con autovalor cero es $\ket2$, y el elemento $\hat H_{22}$ es cero.
3. La III es falsa: $\hat H\hat O\ket1=-\lambda\Delta\ket2$ y $\hat O\hat H\ket1=0$, así que no conmutan. La I y la II son correctas.
4. La III es falsa: $\hat H$ y $\hat O$ no conmutan. Y falta la I, porque $\hat H_{22}=0$.

# solución
Se llama $\ket1$, $\ket2$ y $\ket3$ a los vectores de la base. $\hat O$ es diagonal, y ellos son sus autoestados, con autovalores $-\lambda$, $0$ y $\lambda$.

**Afirmación I: verdadera.** El autoestado con autovalor cero es $\ket2$. Su valor esperado es el segundo elemento de la diagonal de $\hat H$:

$$\bra2\hat H\ket2=0$$

**Afirmación II: verdadera.** El menor autovalor es $-\lambda$, y el estado inicial es $\ket1$. El hamiltoniano mezcla $\ket1$ con $\ket2$ y no toca $\ket3$:

$$\hat H\ket1=\Delta\ket2,\qquad\hat H\ket2=\Delta\ket1$$

La suma y la resta son autoestados de $\hat H$:

$$\ket\pm=\frac{\ket1\pm\ket2}{\sqrt2},\qquad\hat H\ket\pm=\pm\Delta\ket\pm$$

El estado inicial es $\ket1=\frac1{\sqrt2}(\ket++\ket-)$. Cada autoestado gana su fase $\ee^{-iEt/\hbar}$:

$$\ket{\psi(t)}=\frac1{\sqrt2}\left(\ee^{-i\Delta t/\hbar}\ket++\ee^{i\Delta t/\hbar}\ket-\right)$$

La amplitud de volver a encontrar $\ket1$ usa $\langle1|\pm\rangle=\frac1{\sqrt2}$:

$$\langle1|\psi(t)\rangle=\frac{\ee^{-i\Delta t/\hbar}+\ee^{i\Delta t/\hbar}}2=\cos\frac{\Delta t}\hbar$$

La probabilidad es su cuadrado. En $t=\dfrac{\pi\hbar}{2\Delta}$ el argumento es $\dfrac\pi2$:

$$P=\cos^2\frac\pi2=0$$

**Afirmación III: falsa.** Compatibles quiere decir que conmutan. Se aplican los dos productos a $\ket1$:

$$\hat O\hat H\ket1=\hat O\,\Delta\ket2=0$$

$$\hat H\hat O\ket1=-\lambda\hat H\ket1=-\lambda\Delta\ket2$$

No coinciden, así que $[\hat H,\hat O]\ne0$.

**Comprobación.** Si $\hat O$ conmutara con $\hat H$, un autoestado no degenerado de $\hat O$ sería estacionario y la probabilidad de la afirmación II sería siempre 1. Que cambie con el tiempo confirma que III es falsa.

**Error común.** Usar un periodo de $\cos$ y no de $\cos^2$. En $t=\pi\hbar/\Delta$ el estado ya volvió a ser $\ket1$, salvo un signo.
