---
title: Oscilador armónico y oscilador desplazado
topics: [oscilador, formalismo]
paper: true
flawed: true
---
# pt
Considere dois sistemas físicos, A e B, cujos operadores hamiltonianos sejam dados por

$$\hat H_A=\frac{\hat p^2}{2m}+\frac{m\omega^2}{2}\hat x^2$$

$$\hat H_B=\frac{\hat p^2}{2m}+\frac{m\omega^2}{2}\hat x^2-m\omega^2x_0\hat x,$$

onde $m$, $\omega$ e $x_0$ são constantes reais e positivas, e $\hat x$ e $\hat p$ representam os operadores canônicos de posição e momentum linear.

Analise as seguintes afirmações sobre esses dois sistemas e assinale abaixo a alternativa correta.

I. O espectro de energia do sistema A é apenas discreto e tem níveis de energia igualmente separados por $\hbar\omega$, enquanto que o sistema B pode apresentar autovalores de energia discretos e contínuos, dependendo do valor de $m\omega^2x_0$.
II. Os valores esperados $\mean{\hat x}$ e $\mean{\hat p}$ são nulos no primeiro estado excitado do sistema A, enquanto que $\mean{\hat x}=x_0$ e $\mean{\hat p}=0$ no primeiro estado excitado do sistema B.
III. As autofunções $\psi_n^A(x)$ (sistema A) e $\psi_n^B(x)$ (sistema B) têm paridade dadas por

$$\psi_n^A(x)=(-1)^n\psi_n^A(-x)$$

$$\psi_n^B(x-x_0)=(-1)^n\psi_n^B(-x+x_0),$$

sendo $n$ o número quântico que identifica o autoestado.

- [x] Apenas as afirmações II e III estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e II estão corretas.

# es
Considera dos sistemas físicos, A y B, con hamiltonianos

$$\hat H_A=\frac{\hat p^2}{2m}+\frac{m\omega^2}{2}\hat x^2$$

$$\hat H_B=\frac{\hat p^2}{2m}+\frac{m\omega^2}{2}\hat x^2-m\omega^2x_0\hat x,$$

donde $m$, $\omega$ y $x_0$ son constantes reales y positivas, y $\hat x$ y $\hat p$ son los operadores canónicos de posición y momento lineal.

Analiza las siguientes afirmaciones sobre estos dos sistemas y marca la alternativa correcta.

I. El espectro de energía del sistema A es solo discreto y tiene niveles igualmente separados por $\hbar\omega$, mientras que el sistema B puede tener autovalores de energía discretos y continuos, según el valor de $m\omega^2x_0$.
II. Los valores esperados $\mean{\hat x}$ y $\mean{\hat p}$ son nulos en el primer estado excitado del sistema A, mientras que $\mean{\hat x}=x_0$ y $\mean{\hat p}=0$ en el primer estado excitado del sistema B.
III. Las autofunciones $\psi_n^A(x)$ (sistema A) y $\psi_n^B(x)$ (sistema B) tienen paridad dada por

$$\psi_n^A(x)=(-1)^n\psi_n^A(-x)$$

$$\psi_n^B(x-x_0)=(-1)^n\psi_n^B(-x+x_0),$$

donde $n$ es el número cuántico que identifica el autoestado.

- [x] Solo las afirmaciones II y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.

# pistas
1. Completa el cuadrado en el potencial de B. ¿Qué cambia respecto del potencial de A?
2. Mover un potencial y sumarle una constante no cambia la separación entre los niveles.
3. Si las autofunciones de A son pares o impares alrededor de $x=0$, ¿alrededor de qué punto lo son las de B?

# errores

1. La I es falsa: al completar el cuadrado, B es el mismo oscilador desplazado a $x_0$. Su espectro es solo discreto para cualquier $x_0$.
2. Según la respuesta oficial, falta la III: las funciones de B tienen paridad respecto de $x_0$. La fórmula del enunciado lo escribe mal, como explica la solución.
3. Falta la II. Las densidades de probabilidad son simétricas, respecto de $0$ en A y de $x_0$ en B, así que esos son los valores medios de $\hat x$.
4. La I es falsa: B es el mismo oscilador desplazado, con espectro solo discreto. Y según la respuesta oficial la III es correcta.

# solución
**El potencial de B.** Se completa el cuadrado:

$$\frac{m\omega^2}2\left(x^2-2x_0x\right)=\frac{m\omega^2}2(x-x_0)^2-\frac{m\omega^2x_0^2}2$$

Es el mismo oscilador de A, con el centro en $x_0$ y con la energía bajada en una constante. Por eso

$$\psi_n^B(x)=\psi_n^A(x-x_0)$$

$$E_n^B=\hbar\omega\left(n+\frac12\right)-\frac{m\omega^2x_0^2}2$$

**Afirmación I: falsa.** Los niveles de B son discretos y están separados por $\hbar\omega$, como los de A, para cualquier $x_0$. El término lineal nunca vence al cuadrático: el potencial sube sin límite a los dos lados y todos los estados son ligados.

**Afirmación II: verdadera.** En A, $|\psi_1^A|^2$ es par y $x|\psi_1^A|^2$ es impar, así que $\mean{\hat x}=0$. En B la densidad es la misma, centrada en $x_0$. Con $u=x-x_0$:

$$\mean{\hat x}_B=\int(u+x_0)\,|\psi_1^A(u)|^2\,\dd u=0+x_0$$

El momento medio es cero en los dos. En un estado estacionario $\mean{\hat x}$ no cambia con el tiempo, y $\mean{\hat p}=m\,\dfrac{\dd\mean{\hat x}}{\dd t}=0$.

**Afirmación III: verdadera según la respuesta oficial.** El potencial de A es par y sus niveles no son degenerados, así que cada $\psi_n^A$ es par o impar. La función $n$ tiene $n$ nodos, y su paridad es $(-1)^n$. Las de B tienen esa misma paridad alrededor de $x_0$. La respuesta oficial lee así la segunda igualdad: cambiar $x-x_0$ por $-(x-x_0)$ multiplica la autofunción por $(-1)^n$.

**Comprobación.** El estado fundamental de B es $\ee^{-m\omega(x-x_0)^2/(2\hbar)}$. Solo depende de $(x-x_0)^2$: es par alrededor de $x_0$, y su media es $x_0$.

**Un detalle del enunciado.** La igualdad de B está mal escrita. Tal como está, si se llama $u=x-x_0$, dice $\psi_n^B(u)=(-1)^n\psi_n^B(-u)$, que es paridad alrededor de cero. Eso es falso para B. La forma correcta es

$$\psi_n^B(x_0+u)=(-1)^n\psi_n^B(x_0-u)$$

Al pie de la letra, solo la afirmación II sería correcta, y esa también es una opción. La respuesta oficial toma la idea y no la fórmula.
