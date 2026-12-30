---
title: Medida del espín en una dirección cualquiera
topics: [momento-angular, formalismo]
---

# pt

Para uma partícula de spin ½ o operador de spin é dado por $\vec S=\dfrac\hbar2\vec\sigma$, onde

$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\allowbreak\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad\allowbreak\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

são as matrizes de Pauli. Seja $\hat n$ o vetor unitário na direção de ângulos $(\theta,\phi)$, conforme ilustra a figura abaixo.

![Vetor unitário n. Theta é o ângulo entre n e o eixo z. Phi é o ângulo entre o eixo x e a projeção de n no plano xy](mq2-angulos.svg)

(a) Calculando o produto escalar, mostre explicitamente que o operador que representa a componente do spin nessa direção, $S_n=\hat n\cdot\vec S$, é dado por

$$S_n=\frac\hbar2\begin{pmatrix}\cos\theta&e^{-i\phi}\sin\theta\\e^{i\phi}\sin\theta&-\cos\theta\end{pmatrix}.$$

(b) Mostre que os únicos valores que podem ser obtidos numa medida de $S_n$ são $+\hbar/2$ e $-\hbar/2$, qualquer que seja a direção $\hat n$.

(c) Obtenha o vetor coluna normalizado que representa o estado no qual uma medida de $S_n$ produz necessariamente o valor $+\hbar/2$. Simplifique a resposta final expressando a dependência em $\theta$ em termos de $\sin(\theta/2)$ e $\cos(\theta/2)$.

(d) Suponha, agora, que $\theta=60°$ e $\phi=45°$. Se a partícula for preparada de tal forma que a componente $z$ do spin, $S_z$, tenha o valor bem definido $+\hbar/2$, qual é a probabilidade de obter-se esse mesmo valor numa medida de $S_n$? Dê a resposta numérica.

# es

Para una partícula de espín ½ el operador de espín es $\vec S=\dfrac\hbar2\vec\sigma$, donde

$$\sigma_x=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad\allowbreak\sigma_y=\begin{pmatrix}0&-i\\i&0\end{pmatrix},\quad\allowbreak\sigma_z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

son las matrices de Pauli. Sea $\hat n$ el vector unitario en la dirección de ángulos $(\theta,\phi)$, como ilustra la figura.

![Vector unitario n. Theta es el ángulo entre n y el eje z. Phi es el ángulo entre el eje x y la proyección de n en el plano xy](mq2-angulos.svg)

(a) Calcula el producto escalar y muestra explícitamente que el operador que representa la componente del espín en esa dirección, $S_n=\hat n\cdot\vec S$, es

$$S_n=\frac\hbar2\begin{pmatrix}\cos\theta&e^{-i\phi}\sin\theta\\e^{i\phi}\sin\theta&-\cos\theta\end{pmatrix}.$$

(b) Muestra que los únicos valores que se pueden obtener en una medida de $S_n$ son $+\hbar/2$ y $-\hbar/2$, cualquiera que sea la dirección $\hat n$.

(c) Obtén el vector columna normalizado que representa el estado en el que una medida de $S_n$ da necesariamente el valor $+\hbar/2$. Simplifica la respuesta final y expresa la dependencia en $\theta$ en términos de $\sin(\theta/2)$ y $\cos(\theta/2)$.

(d) Supón, ahora, que $\theta=60°$ y $\phi=45°$. Si la partícula se prepara de tal forma que la componente $z$ del espín, $S_z$, tenga el valor bien definido $+\hbar/2$, ¿cuál es la probabilidad de obtener ese mismo valor en una medida de $S_n$? Da la respuesta numérica.

# pistas

(a) Escribe $\hat n=(\sin\theta\cos\phi,\,\sin\theta\sin\phi,\,\cos\theta)$ y usa $\cos\phi\mp i\sin\phi=e^{\mp i\phi}$.

(b) Los resultados posibles son los autovalores de $S_n$.

(c) Busca el autovector de $+\hbar/2$. Usa $1-\cos\theta=2\sin^2(\theta/2)$ y $\sin\theta=2\sin(\theta/2)\cos(\theta/2)$.

(d) El estado inicial es $\begin{pmatrix}1\\0\end{pmatrix}$. Proyéctalo sobre el estado de (c).

# resultados

(a) Tu respuesta debe incluir $\hat n=(\sin\theta\cos\phi,\,\allowbreak\sin\theta\sin\phi,\,\allowbreak\cos\theta)$ y la suma de las tres matrices.

(b) Tu respuesta debe mostrar que los autovalores cumplen $\lambda^2=\hbar^2/4$, sin $\theta$ ni $\phi$.

(c) $\begin{pmatrix}\cos(\theta/2)\\e^{i\phi}\sin(\theta/2)\end{pmatrix}$, salvo una fase global

(d) $\dfrac34=0{,}75$

# solución

(a) **Producto escalar.** Con $\hat n=(\sin\theta\cos\phi,\,\allowbreak\sin\theta\sin\phi,\,\allowbreak\cos\theta)$:

$$S_n=\frac\hbar2\allowbreak\big(\sin\theta\cos\phi\,\sigma_x\allowbreak+\sin\theta\sin\phi\,\sigma_y\allowbreak+\cos\theta\,\sigma_z\big)$$

**Elementos.** $\sigma_z$ da la diagonal, $\pm\cos\theta$. Arriba a la derecha:

$$\sin\theta\cos\phi-i\sin\theta\sin\phi=e^{-i\phi}\sin\theta$$

Abajo a la izquierda está su conjugado, $e^{i\phi}\sin\theta$:

$$S_n=\frac\hbar2\begin{pmatrix}\cos\theta&e^{-i\phi}\sin\theta\\e^{i\phi}\sin\theta&-\cos\theta\end{pmatrix}$$

(b) **Autovalores.** Sea $\lambda=\frac\hbar2\mu$. El determinante de $S_n-\lambda$ debe ser nulo:

$$(\cos\theta-\mu)(-\cos\theta-\mu)-\sin^2\theta=0$$

$$\mu^2-\cos^2\theta-\sin^2\theta=0\;\Rightarrow\;\mu=\pm1$$

Una medida solo da autovalores, así que los resultados posibles son $+\hbar/2$ y $-\hbar/2$ para cualquier $\hat n$.

(c) **Autovector de $\mu=1$.** La primera fila, con componentes $u$ y $w$:

$$\cos\theta\,u+e^{-i\phi}\sin\theta\,w=u$$

$$w=e^{i\phi}\,\frac{1-\cos\theta}{\sin\theta}\,u$$

**Ángulo mitad.**

$$\frac{1-\cos\theta}{\sin\theta}=\frac{2\sin^2(\theta/2)}{2\sin(\theta/2)\cos(\theta/2)}=\frac{\sin(\theta/2)}{\cos(\theta/2)}$$

**Normalización.** Con $u=\cos(\theta/2)$ se cumple $|u|^2+|w|^2=1$:

$$|{+}\rangle_n=\begin{pmatrix}\cos(\theta/2)\\e^{i\phi}\sin(\theta/2)\end{pmatrix}$$

(d) **Probabilidad.** El estado inicial es $\begin{pmatrix}1\\0\end{pmatrix}$:

$$\mathcal P=\big|{}_n\langle{+}|{+}\rangle\big|^2=\cos^2\frac\theta2$$

$$\mathcal P=\cos^230°=\frac34=0{,}75$$

No depende de $\phi$: solo importa el ángulo entre $\hat n$ y el eje $z$.
