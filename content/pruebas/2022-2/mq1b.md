---
title: Probabilidad que varía, energía mínima y potencial constante
topics: [formalismo, evolucion]
paper: false
---
# pt
Considere a dinâmica quântica unidimensional de uma partícula sujeita a um potencial independente do tempo $V(x)$. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. Se a probabilidade de se encontrar a partícula na região entre $x$ e $x+\dd x$ variar no tempo, então sabe-se que o seu estado não é estacionário.
II. Se o potencial tiver um mínimo global de valor $V_{\min}$, então os autovalores de energia permitidos podem ser tanto **iguais** quanto **maiores** do que $V_{\min}$.
III. Sendo $\psi(x,t)$ a solução da equação de Schrödinger dependente do tempo para um dado estado inicial $\psi(x,0)$, se o potencial $V(x)$ for constante, i.e., $V(x)=V_0$, tem-se que $\psi(x,t)$ será dada necessariamente por $\psi(x,t)=\psi(x,0)\,\ee^{-iEt/\hbar}$, onde $E$ é o valor da energia da partícula.

- [x] Apenas a afirmação I está correta
- [ ] Apenas a afirmação II está correta
- [ ] Apenas a afirmação III está correta
- [ ] As afirmações I, II e III estão incorretas
- [ ] As afirmações I, II e III estão corretas

# es
Considera la dinámica cuántica unidimensional de una partícula sometida a un potencial independiente del tiempo $V(x)$. Analiza las tres afirmaciones siguientes sobre ese sistema y elige la alternativa correcta.

I. Si la probabilidad de encontrar la partícula en la región entre $x$ y $x+\dd x$ varía en el tiempo, entonces se sabe que su estado no es estacionario.
II. Si el potencial tiene un mínimo global de valor $V_{\min}$, entonces los autovalores de energía permitidos pueden ser tanto **iguales** como **mayores** que $V_{\min}$.
III. Sea $\psi(x,t)$ la solución de la ecuación de Schrödinger dependiente del tiempo para un estado inicial dado $\psi(x,0)$. Si el potencial $V(x)$ es constante, es decir, $V(x)=V_0$, entonces $\psi(x,t)$ será necesariamente $\psi(x,t)=\psi(x,0)\,\ee^{-iEt/\hbar}$, donde $E$ es el valor de la energía de la partícula.

- [x] Solo la afirmación I es correcta
- [ ] Solo la afirmación II es correcta
- [ ] Solo la afirmación III es correcta
- [ ] Las afirmaciones I, II y III son incorrectas
- [ ] Las afirmaciones I, II y III son correctas

# pistas
1. Escribe un estado estacionario como $\phi(x)\,\ee^{-iEt/\hbar}$ y calcula $|\psi|^2$.
2. La energía es $\mean{T}+\mean{V}$. ¿Puede ser $\mean{T}=0$ en un estado normalizado?
3. Con $V$ constante, piensa en un paquete de ondas. ¿Tiene una sola energía?

# errores

1. La II es falsa: la energía cinética media es siempre mayor que cero, así que la energía no puede ser igual a $V_{\min}$. Además, falta la I.
2. La III es falsa: solo vale si $\psi(x,0)$ tiene una energía definida. Un paquete de ondas mezcla varias. Además, falta la I.
3. La I es correcta. En un estado estacionario solo cambia la fase global, y la densidad no varía.
4. La II y la III son falsas. La energía siempre supera a $V_{\min}$, y un estado cualquiera mezcla varias energías.

# solución
**I es verdadera.** En un estado estacionario el tiempo solo aparece en una fase:

$$\psi(x,t)=\phi(x)\,\ee^{-iEt/\hbar}\;\Rightarrow\;|\psi(x,t)|^2=|\phi(x)|^2$$

La probabilidad no cambia. Si cambia, el estado no puede ser estacionario.

**II es falsa.** En un autoestado normalizado,

$$E=\mean{T}+\mean{V},\qquad \mean{V}\ge V_{\min}$$

La energía cinética media es

$$\mean{T}=-\frac{\hbar^2}{2m}\int\phi^*\,\frac{\dd^2\phi}{\dd x^2}\,\dd x$$

Integramos por partes. El término de borde es cero, porque $\phi$ se anula lejos:

$$\mean{T}=\frac{\hbar^2}{2m}\int\left|\frac{\dd\phi}{\dd x}\right|^2\dd x>0$$

La energía cinética media solo sería cero con $\phi$ constante en toda la recta, y esa función no se puede normalizar. Entonces $E>V_{\min}$, nunca igual.

**III es falsa.** Esa forma solo vale si $\psi(x,0)$ es un autoestado de la energía. Un paquete de ondas mezcla muchas energías, cada una con su propia fase, y se ensancha con el tiempo aunque $V$ sea constante.

Solo I es correcta.

**Comprobación.** El oscilador armónico tiene $V_{\min}=0$ y su energía más baja es $\hbar\omega/2>0$. En el pozo infinito pasa lo mismo: la energía más baja es mayor que cero.

**Error común.** Pensar como en mecánica clásica, donde la partícula puede quedarse quieta en el mínimo del potencial. En la cuántica lo impide el principio de incertidumbre.
