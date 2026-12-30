---
title: Potencial químico de un gas con volumen excluido
topics: [potenciales, ensembles]
paper: true
---
# pt
Em um modelo simplificado de um gás de $N$ moléculas ocupando um volume $V$, o número de microestados $\Omega(N,V)$ é dado por

$$\Omega(V,N)=\frac{(V/a)!}{N!\,[(V/a)-N]!},$$

sendo $a$ uma constante que representa o volume excluído por cada molécula. Assinale a alternativa que contém a expressão correta para o potencial químico do sistema. [Sugestão: use a aproximação de Stirling, $\ln N!\approx N(\ln N-1)$.]

- [x] $\mu=-\kB T\ln\left(\dfrac{V-Na}{Na}\right)$
- [ ] $\mu=-\kB T\ln\left(\dfrac{V+Na}{Na}\right)$
- [ ] $\mu=-\kB T\ln(Na/V)$
- [ ] $\mu=-\kB T\ln(1+Na/V)$
- [ ] $\mu=-\kB T\ln\dfrac{V^2-(Na)^2}{(Na)^2}$

# es
En un modelo simplificado de un gas de $N$ moléculas que ocupa un volumen $V$, el número de microestados $\Omega(N,V)$ es

$$\Omega(V,N)=\frac{(V/a)!}{N!\,[(V/a)-N]!},$$

donde $a$ es una constante que representa el volumen excluido por cada molécula. Marca la alternativa que contiene la expresión correcta para el potencial químico del sistema. [Sugerencia: usa la aproximación de Stirling, $\ln N!\approx N(\ln N-1)$.]

# pistas
1. Empieza por la entropía: $S=\kB\ln\Omega$.
2. De $\dd U=T\,\dd S-p\,\dd V+\mu\,\dd N$ sale $\dfrac\mu T=-\left(\dfrac{\partial S}{\partial N}\right)_{U,V}$.
3. Con Stirling, $\dfrac{\dd}{\dd x}\ln x!\approx\ln x$. Cuida el signo que sale de derivar $(M-N)!$, con $M=V/a$.

# errores

1. Funciona si el gas está muy diluido, pero no cuando se llena. Con $V=Na$ ya no cabe nada más y $\mu$ debe crecer sin límite, no valer $-\kB T\ln2$.
2. Tiene la fracción invertida, y además falta restar $Na$ al volumen. Daría un $\mu$ que baja al agregar moléculas.
3. Baja al agregar moléculas, y $\mu$ debe subir. Además, tiende a cero si el gas está muy diluido, cuando debe tender a $-\infty$.
4. Sobra el factor $(V+Na)/Na$ dentro del logaritmo. Con el gas muy diluido da el doble del valor correcto, $-\kB T\ln(V/Na)$.

# solución
La entropía sale del número de microestados, $S=\kB\ln\Omega$, y el potencial químico es una de sus derivadas.

**Entropía.** Llamamos $M=V/a$, el número de celdas. El logaritmo convierte los productos en sumas:

$$\frac{S}{\kB}=\ln M!-\ln N!-\ln(M-N)!$$

Se aplica Stirling, $\ln n!\approx n\ln n-n$, a cada término:

$$\begin{aligned}\frac{S}{\kB}={}&M\ln M-M\\&-N\ln N+N\\&-(M-N)\ln(M-N)+(M-N)\end{aligned}$$

Los términos sin logaritmo suman $-M+N+M-N=0$. Queda

$$\frac{S}{\kB}=M\ln M-N\ln N\allowbreak-(M-N)\ln(M-N)$$

**Qué derivada es el potencial químico.** De $\dd U=T\,\dd S-p\,\dd V+\mu\,\dd N$ se despeja

$$\dd S=\frac1T\,\dd U+\frac pT\,\dd V-\frac\mu T\,\dd N$$

El factor que acompaña a $\dd N$ es $-\mu/T$, así que

$$\mu=-T\left(\frac{\partial S}{\partial N}\right)_{U,V}$$

**La derivada.** $M$ no depende de $N$, y su término no aporta. La derivada de $x\ln x$ es $\ln x+1$, y en el último término $M-N$ baja cuando $N$ sube, lo que cambia el signo:

$$\frac{1}{\kB}\frac{\partial S}{\partial N}=-(\ln N+1)+\left[\ln(M-N)+1\right]$$

Los unos se cancelan:

$$\frac{1}{\kB}\frac{\partial S}{\partial N}=\ln(M-N)-\ln N=\ln\frac{M-N}{N}$$

Se reemplaza $M=V/a$ y se multiplica arriba y abajo por $a$:

$$\mu=-\kB T\ln\left(\frac{V-Na}{Na}\right)$$

**Comprobación.** Si el gas está muy diluido, $\mu\approx-\kB T\ln\dfrac{V}{Na}$: es muy negativo y crece con la densidad, como en un gas ideal. Si $V\to Na$, $\mu\to+\infty$: ya no hay lugar para otra molécula.

**Error común.** $-\kB T\ln(Na/V)$ tiene la fracción invertida. Daría un potencial químico que baja al agregar moléculas.
