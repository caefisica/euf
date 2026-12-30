---
title: "Espectro de un pozo suave y simétrico"
topics: [potenciales-1d]
paper: false
---
# pt
Considere uma partícula de massa $m$ cuja função energia potencial seja dada por

$$V(x)=-\frac{\hbar^2a^2}{m}\operatorname{sech}^2(ax),$$

onde $a$ é uma constante real positiva e $\operatorname{sech}(x)=2/(e^x+e^{-x})$. Analise as seguintes afirmações sobre esse sistema e assinale abaixo a alternativa correta.

I. O espectro de energia da partícula é contínuo para valores de energia $E>0$.
II. O espectro de energia da partícula é discreto para valores de energia no intervalo $-\frac{\hbar^2a^2}{m}\le E<0$
III. As autofunções de energia podem ser escritas como funções pares ou ímpares da posição da partícula.

- [x] Todas afirmações estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Nenhuma das afirmações está correta.

# es
Considera una partícula de masa $m$ cuya energía potencial es

$$V(x)=-\frac{\hbar^2a^2}{m}\operatorname{sech}^2(ax),$$

donde $a$ es una constante real positiva y $\operatorname{sech}(x)=2/(e^x+e^{-x})$. Analiza las siguientes afirmaciones sobre este sistema y marca la alternativa correcta.

I. El espectro de energía de la partícula es continuo para energías $E>0$.
II. El espectro de energía de la partícula es discreto para energías en el intervalo $-\frac{\hbar^2a^2}{m}\le E<0$.
III. Las autofunciones de energía se pueden escribir como funciones pares o impares de la posición de la partícula.

- [x] Todas las afirmaciones son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Ninguna de las afirmaciones es correcta.

# pistas
1. Dibuja el potencial. ¿Cuánto vale en $x=0$ y a dónde tiende cuando $x\to\pm\infty$?
2. Compara la energía con el valor de $V$ lejos del pozo: con $E>0$ la partícula puede escapar, con $E<0$ no.
3. ¿Qué implica $V(-x)=V(x)$ para las autofunciones?

# errores

1. Faltan la II y la III. Con $E<0$ la partícula está ligada y sus energías son discretas. Y el potencial es par, así que las autofunciones se pueden elegir pares o impares.
2. Faltan la I y la III. Con $E>0$ la partícula llega hasta el infinito y puede tener cualquier energía. Y el potencial es par, lo que permite elegir autofunciones con paridad.
3. Faltan la I y la II. El potencial se anula lejos del pozo: con $E>0$ el espectro es continuo y con $E<0$ es discreto.
4. Las tres son verdaderas. La III, por ejemplo, se cumple en cualquier potencial par, y $\operatorname{sech}^2(ax)$ lo es.

# solución
**La forma del potencial.** En $x=0$, $\operatorname{sech}(0)=1$, y ahí está el mínimo: $V(0)=-\frac{\hbar^2a^2}{m}$. Cuando $x\to\pm\infty$, $\operatorname{sech}^2(ax)\to0$ y $V\to0$. Es un pozo suave de profundidad finita, simétrico: $V(-x)=V(x)$.

**Energías $E>0$.** Lejos del pozo $V\approx0$ y la ecuación de Schrödinger es la de una partícula libre. Las soluciones oscilan como $e^{\pm ikx}$ con $k=\sqrt{2mE}/\hbar$. No se anulan en el infinito, así que ninguna condición selecciona valores de $E$: todas las energías positivas están permitidas y el espectro es continuo.

**Energías $E<0$.** Lejos del pozo las soluciones son $e^{\pm\kappa x}$ con $\kappa=\sqrt{2m\lvert E\rvert}/\hbar$. Solo sirven las que decaen a los dos lados a la vez. Eso ocurre solo para valores aislados de $E$: el espectro es discreto. Además, ningún estado puede tener energía menor que el mínimo de $V$, así que esos valores están entre $-\frac{\hbar^2a^2}{m}$ y $0$.

**Afirmaciones I y II.** Son justo lo que se acaba de hallar. Las dos son correctas.

**Afirmación III.** Como $V(-x)=V(x)$, si $\psi(x)$ es solución con energía $E$, también lo es $\psi(-x)$ con la misma energía. Entonces también lo son

$$\psi(x)+\psi(-x)\quad\text{y}\quad\psi(x)-\psi(-x)$$

La primera es par y la segunda impar. Siempre se pueden elegir autofunciones con paridad definida. Es correcta.

**Comprobación.** Este pozo tiene solución exacta. Con $\psi=\operatorname{sech}(ax)$ se cumple $\psi''=a^2\left(\psi-2\psi^3\right)$. Se pone en la ecuación de Schrödinger:

$$-\frac{\hbar^2}{2m}\psi''+V\psi=-\frac{\hbar^2a^2}{2m}\psi\allowbreak+\frac{\hbar^2a^2}{m}\psi^3-\frac{\hbar^2a^2}{m}\psi^3$$

Los términos en $\psi^3$ se cancelan y queda $E=-\frac{\hbar^2a^2}{2m}$. Es una función par y sin nodos, así que es el estado fundamental. Su energía es la mitad de la profundidad del pozo.

**Un detalle del enunciado.** La afirmación II no dice que haya muchos niveles ni que se alcance el valor $-\frac{\hbar^2a^2}{m}$. Dice que en ese intervalo el espectro es discreto, y lo es: contiene un solo nivel, el de la comprobación.
