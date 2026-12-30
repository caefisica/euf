---
title: Presión de un gas con volumen excluido
topics: [entropia, ensembles]
paper: true
---
# pt
Em um modelo simplificado de um gás de $N$ moléculas ocupando um volume $V$, o número de microestados $\Omega(N,V)$ é dado por

$$\Omega(V,N)=\frac{(V/a)!}{N!\,[(V/a)-N]!},$$

sendo $a$ uma constante que representa o volume excluído por cada molécula. Assinale a alternativa que contém a expressão correta para a pressão do sistema. [Sugestão: use a aproximação de Stirling, $\ln N!\approx N(\ln N-1)$.]

- [x] $p=\dfrac{\kB T}{a}\ln\dfrac{V}{V-Na}$
- [ ] $p=\dfrac{\kB T}{a}\ln\dfrac{V}{Na}$
- [ ] $p=\dfrac{\kB T}{a}\ln\dfrac{V-Na}{V}$
- [ ] $p=\dfrac{\kB T}{a}\ln\dfrac{Na}{V}$
- [ ] $p=\dfrac{\kB T}{a}\ln\dfrac{V+Na}{V}$

# es
En un modelo simplificado de un gas de $N$ moléculas que ocupa un volumen $V$, el número de microestados $\Omega(N,V)$ es

$$\Omega(V,N)=\frac{(V/a)!}{N!\,[(V/a)-N]!},$$

donde $a$ es una constante que representa el volumen excluido por cada molécula. Marca la alternativa que contiene la expresión correcta para la presión del sistema. [Sugerencia: usa la aproximación de Stirling, $\ln N!\approx N(\ln N-1)$.]

# pistas
1. Empieza por la entropía: $S=\kB\ln\Omega$.
2. De $\dd U=T\,\dd S-p\,\dd V+\mu\,\dd N$ sale $\dfrac pT=\left(\dfrac{\partial S}{\partial V}\right)_{U,N}$.
3. Con Stirling, $\dfrac{\dd}{\dd x}\ln x!\approx\ln x$. Llama $M=V/a$ y usa la regla de la cadena.

# errores

1. Crece al aumentar el volumen. Un gas muy diluido debe tener una presión casi nula, $p\approx N\kB T/V$.
2. Tiene la fracción invertida. El logaritmo es negativo, y la presión también lo sería.
3. $Na$ es menor que $V$, así que el logaritmo es negativo, y la presión también lo sería.
4. Funciona si el gas está muy diluido, pero no cuando se llena. Con $V=Na$ ya no cabe nada más y la presión debe crecer sin límite, no valer $\kB T\ln2/a$.

# solución
La entropía sale del número de microestados, $S=\kB\ln\Omega$, y la presión es una de sus derivadas.

**Entropía.** Llamamos $M=V/a$, el número de celdas. El logaritmo convierte los productos en sumas:

$$\frac{S}{\kB}=\ln M!-\ln N!-\ln(M-N)!$$

Se aplica Stirling, $\ln n!\approx n\ln n-n$, a cada término:

$$\begin{aligned}\frac{S}{\kB}={}&M\ln M-M\\&-N\ln N+N\\&-(M-N)\ln(M-N)+(M-N)\end{aligned}$$

Los términos sin logaritmo suman $-M+N+M-N=0$. Queda

$$\frac{S}{\kB}=M\ln M-N\ln N\allowbreak-(M-N)\ln(M-N)$$

**Qué derivada es la presión.** De $\dd U=T\,\dd S-p\,\dd V+\mu\,\dd N$ se despeja

$$\dd S=\frac1T\,\dd U+\frac pT\,\dd V-\frac\mu T\,\dd N$$

El factor que acompaña a $\dd V$ es $p/T$, así que

$$p=T\left(\frac{\partial S}{\partial V}\right)_{U,N}$$

**La derivada.** $V$ aparece solo dentro de $M=V/a$, y $\partial M/\partial V=1/a$. La derivada de $x\ln x$ es $\ln x+1$:

$$\frac{1}{\kB}\frac{\partial S}{\partial M}=(\ln M+1)-\left[\ln(M-N)+1\right]$$

Los unos se cancelan. Por la regla de la cadena,

$$p=\frac{\kB T}{a}\left[\ln M-\ln(M-N)\right]=\frac{\kB T}{a}\ln\frac{M}{M-N}$$

Se reemplaza $M=V/a$ y se multiplica arriba y abajo por $a$:

$$p=\frac{\kB T}{a}\ln\frac{V}{V-Na}$$

**Comprobación.** Si el gas está muy diluido, $Na\ll V$ y $\ln\dfrac{V}{V-Na}\approx\dfrac{Na}{V}$. Queda $pV=N\kB T$, el gas ideal. Y si $V\to Na$, la presión diverge: ya no hay lugar para comprimir más.

**Error común.** Con la fracción invertida, el logaritmo es negativo y la presión también. Un gas no puede tener presión negativa en este modelo.
