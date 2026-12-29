---
title: Estados estacionarios, energía mínima y potencial constante
topics: [formalismo, evolucion]
paper: false
---
# pt
Considere a dinâmica quântica unidimensional de uma partícula sujeita a um potencial independente do tempo $V(x)$. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. Se o estado da partícula for estacionário, a probabilidade de encontrar a partícula na região entre $x$ e $x+\dd x$ não pode variar no tempo.
II. Se o potencial tiver um mínimo global de valor $V_{\min}$, então os autovalores de energia permitidos podem ser tanto **iguais** quanto **maiores** do que $V_{\min}$.
III. Sendo $\psi(x,t)$ a solução da equação de Schrödinger dependente do tempo para um dado estado inicial $\psi(x,0)$, se o potencial $V(x)$ for constante, i.e., $V(x)=V_0$, então $\psi(x,t)$ é necessariamente uma função de onda do tipo onda plana.

- [x] Apenas a afirmação I está correta
- [ ] Apenas a afirmação II está correta
- [ ] Apenas as afirmações I e II estão corretas
- [ ] Apenas a afirmação III está correta
- [ ] As afirmações I, II e III estão corretas

# es
Considera la dinámica cuántica unidimensional de una partícula sometida a un potencial independiente del tiempo $V(x)$. Analiza las tres afirmaciones siguientes sobre ese sistema y elige la alternativa correcta.

I. Si el estado de la partícula es estacionario, la probabilidad de encontrar la partícula en la región entre $x$ y $x+\dd x$ no puede variar en el tiempo.
II. Si el potencial tiene un mínimo global de valor $V_{\min}$, entonces los autovalores de energía permitidos pueden ser tanto **iguales** como **mayores** que $V_{\min}$.
III. Sea $\psi(x,t)$ la solución de la ecuación de Schrödinger dependiente del tiempo para un estado inicial dado $\psi(x,0)$. Si el potencial $V(x)$ es constante, es decir, $V(x)=V_0$, entonces $\psi(x,t)$ es necesariamente una función de onda del tipo onda plana.

- [x] Solo la afirmación I es correcta
- [ ] Solo la afirmación II es correcta
- [ ] Solo las afirmaciones I y II son correctas
- [ ] Solo la afirmación III es correcta
- [ ] Las afirmaciones I, II y III son correctas

# pistas
1. Escribe un estado estacionario como $\phi(x)\,\ee^{-iEt/\hbar}$ y calcula $|\psi|^2$.
2. La energía es $\mean{T}+\mean{V}$. ¿Puede ser $\mean{T}=0$ en un estado normalizado?
3. Con $V$ constante, ¿qué pasa si sumas dos soluciones de la ecuación de Schrödinger?

# errores

1. La II es falsa: la energía cinética media es siempre mayor que cero, así que la energía no puede ser igual a $V_{\min}$. Además, falta la I.
2. La II es falsa. Con energía $V_{\min}$ la partícula estaría quieta en el mínimo, y el principio de incertidumbre lo impide.
3. La III es falsa: con $V$ constante también hay paquetes de onda, que son sumas de ondas planas. Además, falta la I.
4. La II y la III son falsas. La energía siempre supera a $V_{\min}$, y con $V$ constante también hay paquetes de onda.

# solución
**I es verdadera.** En un estado estacionario el tiempo solo aparece en una fase:

$$\psi(x,t)=\phi(x)\,\ee^{-iEt/\hbar}\;\Rightarrow\;|\psi(x,t)|^2=|\phi(x)|^2$$

La densidad de probabilidad no cambia.

**II es falsa.** En un autoestado normalizado,

$$E=\mean{T}+\mean{V},\qquad \mean{V}\ge V_{\min}$$

La energía cinética media es

$$\mean{T}=-\frac{\hbar^2}{2m}\int\phi^*\,\frac{\dd^2\phi}{\dd x^2}\,\dd x$$

Integramos por partes. El término de borde es cero, porque $\phi$ se anula lejos:

$$\mean{T}=\frac{\hbar^2}{2m}\int\left|\frac{\dd\phi}{\dd x}\right|^2\dd x>0$$

La energía cinética media solo sería cero con $\phi$ constante en toda la recta, y esa función no se puede normalizar. Entonces $E>V_{\min}$, nunca igual.

**III es falsa.** Con $V$ constante las ondas planas son soluciones, pero también lo es cualquier superposición de ellas, porque la ecuación de Schrödinger es lineal. Un paquete gaussiano es una solución válida y no es una onda plana.

Solo I es correcta.

**Comprobación.** El oscilador armónico tiene $V_{\min}=0$ y su energía más baja es $\hbar\omega/2>0$. En el pozo infinito pasa lo mismo: la energía más baja es mayor que cero.

**Error común.** Pensar como en mecánica clásica, donde la partícula puede quedarse quieta en el mínimo del potencial. En la cuántica lo impide el principio de incertidumbre.
