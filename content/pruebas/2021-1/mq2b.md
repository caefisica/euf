---
title: "Pozo suave y simétrico: energía mínima y paridad"
topics: [potenciales-1d]
paper: false
---
# pt
Considere uma partícula de massa $m$ cuja função energia potencial seja dada por

$$V(x)=-\frac{\hbar^2a^2}{m}\operatorname{sech}^2(ax),$$

onde $a$ é uma constante real positiva e $\operatorname{sech}(x)=2/(e^x+e^{-x})$. Analise as seguintes afirmações sobre esse sistema e assinale abaixo a alternativa correta.

I. O espectro de energia da partícula é contínuo para todos os valores de energia.
II. A energia do estado fundamental é $-\frac{\hbar^2a^2}{m}$, i.e., o mínimo da função energia potencial.
III. As autofunções de energia podem ser escritas como funções pares ou ímpares da posição da partícula.

- [x] Apenas a afirmação III está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Todas afirmações estão corretas.
- [ ] Nenhuma das afirmações está correta.

# es
Considera una partícula de masa $m$ cuya energía potencial es

$$V(x)=-\frac{\hbar^2a^2}{m}\operatorname{sech}^2(ax),$$

donde $a$ es una constante real positiva y $\operatorname{sech}(x)=2/(e^x+e^{-x})$. Analiza las siguientes afirmaciones sobre este sistema y marca la alternativa correcta.

I. El espectro de energía de la partícula es continuo para todos los valores de la energía.
II. La energía del estado fundamental es $-\frac{\hbar^2a^2}{m}$, es decir, el mínimo de la energía potencial.
III. Las autofunciones de energía se pueden escribir como funciones pares o impares de la posición de la partícula.

- [x] Solo la afirmación III es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Todas las afirmaciones son correctas.
- [ ] Ninguna de las afirmaciones es correcta.

# pistas
1. Dibuja el potencial. ¿Cuánto vale en $x=0$ y a dónde tiende cuando $x\to\pm\infty$?
2. Compara la energía con el valor de $V$ lejos del pozo: con $E>0$ la partícula puede escapar, con $E<0$ no.
3. ¿Puede una partícula confinada tener energía cinética media nula?

# errores

1. La I es falsa: el espectro solo es continuo con $E>0$. Con $E<0$ la partícula está ligada y sus energías son discretas.
2. La II es falsa: es la idea clásica del reposo en el fondo del pozo. Un estado ligado siempre tiene energía cinética, y aquí el fundamental está en $-\frac{\hbar^2a^2}{2m}$.
3. La I y la II son falsas. Las energías negativas son discretas, y el estado fundamental está por encima del mínimo del potencial.
4. La III es verdadera: el potencial es par, así que las autofunciones se pueden elegir pares o impares.

# solución
**La forma del potencial.** En $x=0$, $\operatorname{sech}(0)=1$, y ahí está el mínimo: $V(0)=-\frac{\hbar^2a^2}{m}$. Cuando $x\to\pm\infty$, $\operatorname{sech}^2(ax)\to0$ y $V\to0$. Es un pozo suave de profundidad finita, simétrico: $V(-x)=V(x)$.

**Energías $E>0$.** Lejos del pozo $V\approx0$ y la ecuación de Schrödinger es la de una partícula libre. Las soluciones oscilan como $e^{\pm ikx}$ con $k=\sqrt{2mE}/\hbar$. No se anulan en el infinito, así que ninguna condición selecciona valores de $E$: todas las energías positivas están permitidas y el espectro es continuo.

**Energías $E<0$.** Lejos del pozo las soluciones son $e^{\pm\kappa x}$ con $\kappa=\sqrt{2m\lvert E\rvert}/\hbar$. Solo sirven las que decaen a los dos lados a la vez. Eso ocurre solo para valores aislados de $E$: el espectro es discreto. Además, ningún estado puede tener energía menor que el mínimo de $V$, así que esos valores están entre $-\frac{\hbar^2a^2}{m}$ y $0$.

**Afirmación I.** El espectro es continuo solo para $E>0$. Con $E<0$ es discreto. Es falsa.

**Afirmación II.** Para tener como energía el mínimo de $V$, la partícula tendría que estar siempre en $x=0$ y con energía cinética nula. El principio de incertidumbre lo impide: si la posición está bien definida, el momento lineal no lo está, y la energía cinética media es positiva. La energía del estado fundamental siempre queda por encima del mínimo. Es falsa.

**Afirmación III.** Como $V(-x)=V(x)$, si $\psi(x)$ es solución con energía $E$, también lo es $\psi(-x)$ con la misma energía. Entonces también lo son

$$\psi(x)+\psi(-x)\quad\text{y}\quad\psi(x)-\psi(-x)$$

La primera es par y la segunda impar. Siempre se pueden elegir autofunciones con paridad definida. Es correcta.

**Comprobación.** Este pozo tiene solución exacta. Con $\psi=\operatorname{sech}(ax)$ se cumple $\psi''=a^2\left(\psi-2\psi^3\right)$. Se pone en la ecuación de Schrödinger:

$$-\frac{\hbar^2}{2m}\psi''+V\psi=-\frac{\hbar^2a^2}{2m}\psi\allowbreak+\frac{\hbar^2a^2}{m}\psi^3-\frac{\hbar^2a^2}{m}\psi^3$$

Los términos en $\psi^3$ se cancelan y queda $E=-\frac{\hbar^2a^2}{2m}$. Es una función par y sin nodos, así que es el estado fundamental. Su energía es la mitad de la profundidad del pozo.

**Error común.** Llevar al caso cuántico la idea clásica de que el estado de menor energía es el reposo en el fondo del pozo.
