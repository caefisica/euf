---
title: Fluctuaciones del número de moléculas en un subvolumen
topics: [probabilidad, cinetica]
paper: true
---
# pt
Considere um gás ideal de $N$ moléculas que está em equilíbrio dentro de um recipiente de volume $V_0$. Denote por $n$ o número de moléculas localizadas dentro de um subvolume $V$ do recipiente. A probabilidade $p$ de que uma dada molécula esteja localizada neste volume é então dada por $p=V/V_0$. Desta forma podemos encontrar o valor médio de moléculas $\langle n\rangle$ e o seu desvio padrão $\Delta n=\left\langle(n-\langle n\rangle)^2\right\rangle^{1/2}$.

Assinale entre as alternativas abaixo a expressão para a razão $\Delta n/\langle n\rangle$ que expressa o comportamento das flutuações no volume $V$.

**Sugestão:** Utilize as expressões:

$$\sum_{k=0}^{l}k\,\frac{l!}{k!(l-k)!}p^kq^{l-k}=lp$$

$$\text{e}\quad\sum_{k=0}^{l}k^2\,\frac{l!}{k!(l-k)!}p^kq^{l-k}=lpq+l^2p^2$$

onde $p+q=1$.

- [x] $N^{-1/2}\sqrt{\left(\dfrac{V_0}{V}-1\right)}$
- [ ] $0$
- [ ] $\left(\dfrac{V_0}{V}\right)^N$
- [ ] $1$
- [ ] $N\dfrac{V_0}{V}$

# es
Considera un gas ideal de $N$ moléculas en equilibrio dentro de un recipiente de volumen $V_0$. Llama $n$ al número de moléculas que están dentro de un subvolumen $V$ del recipiente. La probabilidad $p$ de que una molécula dada esté en ese volumen es entonces $p=V/V_0$. Así podemos hallar el valor medio de moléculas $\langle n\rangle$ y su desviación estándar $\Delta n=\left\langle(n-\langle n\rangle)^2\right\rangle^{1/2}$.

Marca la expresión de la razón $\Delta n/\langle n\rangle$, que indica cómo se comportan las fluctuaciones en el volumen $V$.

**Sugerencia:** Usa las expresiones:

$$\sum_{k=0}^{l}k\,\frac{l!}{k!(l-k)!}p^kq^{l-k}=lp$$

$$\text{y}\quad\sum_{k=0}^{l}k^2\,\frac{l!}{k!(l-k)!}p^kq^{l-k}=lpq+l^2p^2$$

donde $p+q=1$.

# pistas
1. Cada molécula está dentro o fuera de $V$, sin depender de las demás. ¿Qué distribución sigue $n$?
2. La varianza es $(\Delta n)^2=\langle n^2\rangle-\langle n\rangle^2$. Las dos sumas de la sugerencia son $\langle n\rangle$ y $\langle n^2\rangle$, con $l=N$.
3. Al final escribe $q=1-p$ y $p=V/V_0$.

# errores

1. Es el límite cuando $N\to\infty$. Con $N$ finito el número de moléculas en $V$ sí fluctúa.
2. Crece sin límite con $N$. Las fluctuaciones relativas deben hacerse más pequeñas cuando hay más moléculas.
3. No depende de $N$ ni de $V$. Con $V=V_0$ todas las moléculas están dentro y la fluctuación debe ser cero.
4. Crece con $N$. Las fluctuaciones relativas deben hacerse más pequeñas cuando hay más moléculas, como $N^{-1/2}$.

# solución
**Paso 1: la distribución.** Cada molécula está dentro de $V$ con probabilidad $p$ o fuera con probabilidad $q=1-p$, sin depender de las demás, porque el gas es ideal. La probabilidad de que haya $n$ dentro es la binomial:

$$P(n)=\frac{N!}{n!(N-n)!}\,p^nq^{N-n}$$

**Paso 2: los promedios.** Las dos sumas de la sugerencia, con $l=N$ y $k=n$, son $\langle n\rangle$ y $\langle n^2\rangle$:

$$\langle n\rangle=Np,\qquad\langle n^2\rangle=Npq+N^2p^2$$

**Paso 3: la desviación.** Desarrollamos el cuadrado de la definición:

$$(\Delta n)^2=\langle(n-\langle n\rangle)^2\rangle=\langle n^2\rangle-2\langle n\rangle\langle n\rangle+\langle n\rangle^2$$

$$(\Delta n)^2=\langle n^2\rangle-\langle n\rangle^2=Npq+N^2p^2-N^2p^2=Npq$$

**Paso 4: la razón.** Dividimos $\sqrt{Npq}$ entre $Np$ y metemos el denominador en la raíz:

$$\frac{\Delta n}{\langle n\rangle}=\frac{\sqrt{Npq}}{Np}=\sqrt{\frac{q}{Np}}=N^{-1/2}\sqrt{\frac{1-p}{p}}$$

Con $p=V/V_0$,

$$\frac{1-p}{p}=\frac1p-1=\frac{V_0}{V}-1$$

$$\frac{\Delta n}{\langle n\rangle}=N^{-1/2}\sqrt{\frac{V_0}{V}-1}$$

**Comprobación.** Si $V=V_0$, todas las moléculas están siempre dentro y la fluctuación es cero. Si $V\ll V_0$, queda $\sqrt{V_0/(NV)}=1/\sqrt{\langle n\rangle}$, la regla conocida para sucesos raros e independientes.

**Error común.** Elegir $0$. Es el límite cuando $N\to\infty$, y por eso la densidad de un gas a nuestra escala parece constante. No es la expresión para $N$ finito.
