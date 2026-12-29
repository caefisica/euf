---
title: Espín 1/2 en un campo magnético uniforme
topics: [momento-angular, evolucion]
paper: true
---
# pt
As matrizes $S_\alpha$ ($\alpha=x,y,z$), que representam as componentes do operador de spin $\mathbf S$ de uma partícula de spin 1/2, são dadas, na representação em que $S_z$ é diagonal, por $S_\alpha=(\hbar/2)\sigma_\alpha$, onde $\sigma_\alpha$ são as matrizes de Pauli, dadas no Formulário. Suponha que uma partícula de spin 1/2 esteja submetida a um campo magnético constante e uniforme que aponta na direção $z$. O estado de spin da partícula, como função do tempo $t$, na mesma representação, é

$$\frac12\begin{pmatrix}\ee^{i\omega t/2}\\\sqrt3\ee^{-i\omega t/2}\end{pmatrix},$$

onde $\omega$ é proporcional ao campo magnético. Obtendo os valores esperados das componentes $x$ e $z$ do spin, $\mean{S_x}$ e $\mean{S_z}$, respectivamente, identifique a opção correta dentre as afirmativas abaixo.

- [x] O valor esperado do spin, $\mean{\mathbf S}$, precessiona em torno da direção do campo magnético, mantendo um ângulo constante com essa direção, isto é, com $\mean{S_z}$ constante.
- [ ] O valor esperado do spin, $\mean{\mathbf S}$, precessiona em torno do eixo $x$, mantendo um ângulo constante com a direção $x$, isto é, com $\mean{S_x}$ constante.
- [ ] O valor esperado do spin, $\mean{\mathbf S}$, precessiona em torno da direção do campo magnético, com $\mean{S_z}$ oscilando entre $-\hbar/2$ e $+\hbar/2$.
- [ ] O valor esperado do spin, $\mean{\mathbf S}$, é independente do tempo e tem módulo $+\hbar/2$ ao longo da direção do campo magnético.
- [ ] O valor esperado do spin, $\mean{\mathbf S}$, é independente do tempo e tem módulo $+\hbar/2$ ao longo do eixo $x$.

# es
Las matrices $S_\alpha$ ($\alpha=x,y,z$), que representan las componentes del operador de espín $\mathbf S$ de una partícula de espín 1/2, están dadas, en la representación en que $S_z$ es diagonal, por $S_\alpha=(\hbar/2)\sigma_\alpha$, donde $\sigma_\alpha$ son las matrices de Pauli, dadas en el formulario. Supón que una partícula de espín 1/2 está sometida a un campo magnético constante y uniforme que apunta en la dirección $z$. El estado de espín de la partícula, como función del tiempo $t$, en la misma representación, es

$$\frac12\begin{pmatrix}\ee^{i\omega t/2}\\\sqrt3\ee^{-i\omega t/2}\end{pmatrix},$$

donde $\omega$ es proporcional al campo magnético. Obtén los valores esperados de las componentes $x$ y $z$ del espín, $\mean{S_x}$ y $\mean{S_z}$, e identifica la opción correcta entre las afirmaciones siguientes.

- [x] El valor esperado del espín, $\mean{\mathbf S}$, precesa alrededor de la dirección del campo magnético y mantiene un ángulo constante con esa dirección, es decir, con $\mean{S_z}$ constante.
- [ ] El valor esperado del espín, $\mean{\mathbf S}$, precesa alrededor del eje $x$ y mantiene un ángulo constante con la dirección $x$, es decir, con $\mean{S_x}$ constante.
- [ ] El valor esperado del espín, $\mean{\mathbf S}$, precesa alrededor de la dirección del campo magnético, con $\mean{S_z}$ oscilando entre $-\hbar/2$ y $+\hbar/2$.
- [ ] El valor esperado del espín, $\mean{\mathbf S}$, es independiente del tiempo y tiene módulo $+\hbar/2$ a lo largo de la dirección del campo magnético.
- [ ] El valor esperado del espín, $\mean{\mathbf S}$, es independiente del tiempo y tiene módulo $+\hbar/2$ a lo largo del eje $x$.

# pistas
1. Llama $c_1$ y $c_2$ a las dos componentes. $\mean{S_z}$ solo depende de $|c_1|^2$ y $|c_2|^2$.
2. $\mean{S_x}=\hbar\,\mathrm{Re}(c_1^*c_2)$. Aquí sí importa la fase relativa.
3. Mira cuál de los dos valores depende del tiempo.

# errores

1. El espín precesa alrededor del campo, que apunta en $z$. Por eso $\mean{S_x}=\frac{\sqrt3}{4}\hbar\cos\omega t$ no es constante.
2. $\mean{S_z}$ no oscila: las fases desaparecen en $|c_1|^2=\frac14$ y $|c_2|^2=\frac34$, y queda $\mean{S_z}=-\frac\hbar4$ en todo instante.
3. Eso exigiría que el estado fuera un autoestado de $S_z$. Aquí tiene las dos componentes, así que $\mean{S_x}$ cambia con el tiempo.
4. Solo en un autoestado de $S_x$ el valor esperado apunta a lo largo de $x$. Aquí $\mean{S_z}=-\frac\hbar4$, y $\mean{S_x}$ cambia con el tiempo.

# solución
Las componentes son $c_1=\frac12\ee^{i\omega t/2}$ y $c_2=\frac{\sqrt3}{2}\ee^{-i\omega t/2}$. Sus probabilidades son $\frac14$ y $\frac34$, sin dependencia del tiempo:

$$\mean{S_z}=\frac\hbar2\left(\frac14-\frac34\right)=-\frac\hbar4$$

Para la otra componente, $\sigma_x$ intercambia $c_1$ y $c_2$:

$$\mean{S_x}=\frac\hbar2\left(c_1^*c_2+c_2^*c_1\right)=\hbar\,\mathrm{Re}(c_1^*c_2)$$

Los dos términos son conjugados, y por eso suman dos veces la parte real. El producto es

$$c_1^*c_2=\frac12\ee^{-i\omega t/2}\cdot\frac{\sqrt3}{2}\ee^{-i\omega t/2}=\frac{\sqrt3}{4}\ee^{-i\omega t}$$

y su parte real da

$$\mean{S_x}=\frac{\sqrt3}{4}\hbar\cos\omega t$$

Esta componente oscila y $\mean{S_z}$ es constante. Entonces $\mean{\mathbf S}$ gira alrededor de $z$, la dirección del campo, con un ángulo fijo.

**Comprobación.** La componente que falta es

$$\mean{S_y}=-\frac{\sqrt3}{4}\hbar\sen\omega t$$

La parte perpendicular al campo mide siempre $\frac{\sqrt3}{4}\hbar$, y el módulo total es

$$\sqrt{\frac{3}{16}+\frac1{16}}\ \hbar=\frac\hbar2$$

como debe ser para un espín $1/2$. El ángulo con $z$ cumple $\cos\theta=-\frac12$, o sea $\theta=120°$.

**Error común.** Creer que $\mean{S_z}$ oscila porque las componentes tienen fases que cambian. Esas fases desaparecen en $|c_1|^2$ y $|c_2|^2$.
