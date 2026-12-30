---
title: Temperatura de un cristal con átomos intersticiales
topics: [ensembles, entropia]
paper: true
---
# pt
Em altas temperaturas, os átomos de um cristal podem ser excitados, deixando suas posições regulares na rede cristalina e ocupando posições intersticiais. Suponha que para um certo cristal haja um custo de energia $\varepsilon>0$ quando um átomo ocupa uma posição intersticial, de modo que, quando $n$ interstícios são criados, a energia total seja $E=n\varepsilon$. Para um cristal que contém $N$ sítios e $N$ possíveis posições intersticiais, o número de formas para que $n$ átomos sejam excitados, ocupando posições intersticiais, é

$$\Omega(N,n)=\left\{\frac{N!}{n!\,(N-n)!}\right\}^2.$$

Calcule a temperatura do sistema como função da energia total $E$ e do número de sítios $N$, supondo que tanto $n$ quanto $N$ sejam muito maiores do que 1. Dica: utilize a aproximação de Stirling, $\ln x!\approx x\ln x-x$.

Indique a alternativa correta.

- [x] $T=\dfrac{\varepsilon}{2\kB}\,\dfrac{1}{\ln\left(\frac{N\varepsilon}{E}-1\right)}$
- [ ] $T=\dfrac{\varepsilon}{2\kB}\,\dfrac{1}{\ln\left(\frac{N\varepsilon}{E}+1\right)}$
- [ ] $T=\dfrac{\varepsilon}{\kB}\,\dfrac{1}{\ln\left(\frac{N\varepsilon}{E}-1\right)}$
- [ ] $T=\dfrac{\varepsilon}{\kB}\,\dfrac{1}{\ln\left(\frac{N\varepsilon}{E}+1\right)}$
- [ ] $T=\dfrac{E}{\kB}$

# es
A altas temperaturas, los átomos de un cristal pueden excitarse, dejar sus posiciones regulares en la red cristalina y ocupar posiciones intersticiales. Supón que en cierto cristal hay un costo de energía $\varepsilon>0$ cuando un átomo ocupa una posición intersticial, de modo que, cuando se crean $n$ intersticios, la energía total es $E=n\varepsilon$. Para un cristal con $N$ sitios y $N$ posibles posiciones intersticiales, el número de formas en que $n$ átomos pueden excitarse y ocupar posiciones intersticiales es

$$\Omega(N,n)=\left\{\frac{N!}{n!\,(N-n)!}\right\}^2.$$

Calcula la temperatura del sistema en función de la energía total $E$ y del número de sitios $N$, suponiendo que tanto $n$ como $N$ son mucho mayores que 1. Ayuda: usa la aproximación de Stirling, $\ln x!\approx x\ln x-x$.

Indica la alternativa correcta.

# pistas
1. La entropía es $S=\kB\ln\Omega$, y la temperatura sale de $\dfrac1T=\dfrac{\partial S}{\partial E}$.
2. El cuadrado de $\Omega$ se convierte en un factor 2 delante del logaritmo.
3. Con Stirling, $\dfrac{\dd}{\dd n}\ln n!\approx\ln n$. Usa $\dfrac{\partial}{\partial E}=\dfrac1\varepsilon\dfrac{\partial}{\partial n}$.

# errores

1. Tiene un signo equivocado. Al derivar queda $\ln\frac{N-n}{n}=\ln\left(\frac Nn-1\right)$, con $n=E/\varepsilon$.
2. Pierde el factor $2$ que viene del cuadrado de $\Omega$. El átomo deja un hueco y ocupa un intersticio, y las dos elecciones cuentan.
3. Tiene dos errores: pierde el factor $2$ del cuadrado de $\Omega$ y cambia el signo de $\frac{N-n}{n}=\frac Nn-1$.
4. No depende de $N$ ni de $\varepsilon$. La temperatura sale de $\frac1T=\frac{\partial S}{\partial E}$, con $S=\kB\ln\Omega$.

# solución
Se conoce el número de estados con energía $E$. De él sale la entropía, y de la entropía, la temperatura:

$$S=\kB\ln\Omega,\qquad \frac1T=\frac{\partial S}{\partial E}$$

**El logaritmo.** El cuadrado de $\Omega$ pasa como factor 2:

$$\ln\Omega=2\left[\ln N!-\ln n!-\ln(N-n)!\right]$$

**Aproximación de Stirling.** Vale porque $n$ y $N$ son muy grandes. Los términos lineales son

$$-N+n+(N-n)=0$$

y se cancelan. Queda

$$\frac{S}{2\kB}=N\ln N-n\ln n\allowbreak-(N-n)\ln(N-n)$$

**Derivada respecto a $n$.** Se usa $\dfrac{\dd}{\dd x}(x\ln x)=\ln x+1$. En el último término, $N-n$ aporta un signo menos más:

$$\frac{1}{2\kB}\frac{\partial S}{\partial n}=-(\ln n+1)\allowbreak+\ln(N-n)+1$$

$$\frac{\partial S}{\partial n}=2\kB\ln\frac{N-n}{n}$$

**Temperatura.** Como $E=n\varepsilon$, un cambio $\dd E$ equivale a $\dd n=\dd E/\varepsilon$:

$$\frac1T=\frac1\varepsilon\,\frac{\partial S}{\partial n}=\frac{2\kB}{\varepsilon}\ln\left(\frac Nn-1\right)$$

Se reemplaza $n=E/\varepsilon$, es decir, $N/n=N\varepsilon/E$, y se invierte:

$$T=\frac{\varepsilon}{2\kB}\,\frac{1}{\ln\left(\frac{N\varepsilon}{E}-1\right)}$$

**Comprobación.** Al despejar $n$ queda

$$n=\frac{N}{e^{\varepsilon/2\kB T}+1}$$

Tiende a cero cuando $T\to0$ y a $N/2$ cuando $T\to\infty$, como se espera.

**Error común.** Perder el factor 2 que viene del cuadrado da $\varepsilon/\kB$ en lugar de $\varepsilon/2\kB$. El átomo que se excita deja un hueco y ocupa un intersticio, y las dos elecciones cuentan.
