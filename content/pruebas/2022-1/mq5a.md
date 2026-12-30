---
title: Deducir el potencial desde la función de onda, I sobre autofunción
topics: [potenciales-1d, oscilador]
paper: true
---
# pt
Suponha que a função de onda de uma partícula de massa $m$ movendo-se em um potencial $V(x)$ seja dada por

$$\psi(x,t)=\begin{cases}A\,x\,e^{-Bx^2}e^{-iCt/\hbar},&x>0\\0,&x<0\end{cases}$$

onde $A$, $B$ e $C$ são constantes reais, de modo que $\psi(x,t)$ é uma função de onda normalizada que satisfaz a equação de Schrödinger dependente do tempo. Analise as seguintes afirmações sobre esse sistema e assinale abaixo a alternativa correta.

I. A função de onda $\psi(x,t)$ é uma autofunção de energia.
II. O potencial $V(x)$ é dado por

$$V(x)=\begin{cases}C+\dfrac{\hbar^2}{m}(-3B+2B^2x^2),&x>0\\\infty,&x<0\end{cases}$$

III. O valor esperado da energia da partícula no estado associado a $\psi(x,t)$ é certamente o menor valor que pode ser observado.

Relação que pode ser útil:

$$\frac{\dd^2}{\dd x^2}\left(xe^{-Bx^2}\right)=-B(6-4Bx^2)\left(xe^{-Bx^2}\right)$$

- [x] Todas as afirmações estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Nenhuma das afirmações está correta.

# es
Supón que la función de onda de una partícula de masa $m$ que se mueve en un potencial $V(x)$ es

$$\psi(x,t)=\begin{cases}A\,x\,e^{-Bx^2}e^{-iCt/\hbar},&x>0\\0,&x<0\end{cases}$$

donde $A$, $B$ y $C$ son constantes reales, de modo que $\psi(x,t)$ es una función de onda normalizada que satisface la ecuación de Schrödinger dependiente del tiempo. Analiza las siguientes afirmaciones sobre este sistema y marca la alternativa correcta.

I. La función de onda $\psi(x,t)$ es una autofunción de energía.
II. El potencial $V(x)$ es

$$V(x)=\begin{cases}C+\dfrac{\hbar^2}{m}(-3B+2B^2x^2),&x>0\\\infty,&x<0\end{cases}$$

III. El valor esperado de la energía de la partícula en el estado asociado a $\psi(x,t)$ es con certeza el menor valor que se puede observar.

Relación que puede ser útil:

$$\frac{\dd^2}{\dd x^2}\left(xe^{-Bx^2}\right)=-B(6-4Bx^2)\left(xe^{-Bx^2}\right)$$

- [x] Todas las afirmaciones son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Ninguna de las afirmaciones es correcta.

# pistas
1. Fíjate en el tiempo: solo aparece en el factor $e^{-iCt/\hbar}$. ¿Qué tipo de estado es, y con qué energía?
2. Pon $\psi$ en la ecuación de Schrödinger y despeja $V(x)$ para $x>0$.
3. En una dimensión, los estados ligados se ordenan por su número de nodos. ¿Cuántos nodos tiene $xe^{-Bx^2}$ en $x>0$?

# errores

1. Faltan la II y la III. El potencial sale de despejar $V$ en la ecuación de Schrödinger, y una función sin nodos en $x>0$ es la de menor energía.
2. Faltan la I y la III. El tiempo solo aparece en $e^{-iCt/\hbar}$, así que la energía es $C$, y sin nodos en $x>0$ es la menor posible.
3. Faltan la I y la II. El tiempo solo aparece en $e^{-iCt/\hbar}$, así que la energía es $C$, y con ella se despeja el potencial.
4. Las tres son correctas. La energía es $C$, el potencial se despeja de la ecuación de Schrödinger y la función no tiene nodos en $x>0$.

# solución
Se revisa cada afirmación por separado.

**I es verdadera.** El tiempo aparece solo en el factor $e^{-iCt/\hbar}$. Al derivar respecto al tiempo sale $-iC/\hbar$, y la ecuación de Schrödinger da

$$H\psi=i\hbar\,\frac{\partial\psi}{\partial t}=i\hbar\left(-\frac{iC}{\hbar}\right)\psi=C\psi$$

Es una autofunción de energía, con autovalor $C$.

**II es verdadera.** Con energía $C$, la ecuación para $x>0$ es

$$-\frac{\hbar^2}{2m}\frac{\partial^2\psi}{\partial x^2}+V\psi=C\psi$$

La relación dada permite reemplazar la segunda derivada por $-B(6-4Bx^2)\psi$:

$$\frac{\hbar^2}{2m}B(6-4Bx^2)\psi+V\psi=C\psi$$

Para $x>0$ la función $\psi$ no se anula, y se puede dividir entre ella y despejar $V$:

$$V=C-\frac{\hbar^2}{2m}B(6-4Bx^2)$$

Se reparte el factor: $6B/2=3B$ y $4B^2x^2/2=2B^2x^2$. Entonces

$$V=C+\frac{\hbar^2}{m}(-3B+2B^2x^2)$$

La función de onda es cero en todo $x<0$, y en $x=0$ se anula con pendiente distinta de cero. Una pendiente que salta de cero a otro valor solo es posible si el potencial es infinito en $x<0$.

**III es verdadera.** En una dimensión, los estados ligados se ordenan por su número de nodos, y el fundamental no tiene ninguno. La función $xe^{-Bx^2}$ es positiva en todo $x>0$, y el cero en $x=0$ es el de la pared, que no cuenta como nodo. Es el estado fundamental, y su energía $C$ es la menor que se puede medir. Como $\psi$ es autofunción, el valor esperado es justo $C$.

Las tres son correctas.

**Comprobación.** El potencial es medio oscilador armónico, con $\frac12m\omega^2=2\hbar^2B^2/m$, es decir, $\omega=2\hbar B/m$. La pared deja solo los estados impares, y el más bajo tiene $\frac32\hbar\omega=3\hbar^2B/m$. Sumado a la constante $C-3\hbar^2B/m$ da $C$.

**Error común.** Pensar que $xe^{-Bx^2}$ es el primer estado excitado, como en el oscilador completo. Con la pared en $x=0$, los estados pares no están permitidos y este pasa a ser el más bajo.
