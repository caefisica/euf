---
title: Osciladores clásicos con potencial de potencia par
topics: [ensembles]
paper: true
---
# pt
Um sistema unidimensional clássico de $N$ osciladores independentes em contato com um reservatório térmico a uma temperatura $T$ é governado pelo Hamiltoniano:

$$H=\sum_{i=1}^{N}\left(\frac{p_i^2}{2m}+\alpha x_i^n\right),$$

onde $n$ é um número par e $\alpha$ é uma constante positiva. Por exemplo, para $n=2$ tem-se o habitual oscilador harmônico. Nesta questão, denote $c_n=\int_{-\infty}^{\infty}e^{-z^n}dz$.

A energia interna deste sistema é dada por:

- [x] $U=\left(\dfrac1n+\dfrac12\right)N\kB T$
- [ ] $U=\dfrac32Nc_n\kB T$
- [ ] $U=\dfrac32N\kB T$
- [ ] $U=\left(n+\dfrac12\right)N\kB T$
- [ ] $U=N\kB T$

# es
Un sistema unidimensional clásico de $N$ osciladores independientes, en contacto con un reservorio térmico a temperatura $T$, está gobernado por el hamiltoniano:

$$H=\sum_{i=1}^{N}\left(\frac{p_i^2}{2m}+\alpha x_i^n\right),$$

donde $n$ es un número par y $\alpha$ es una constante positiva. Por ejemplo, para $n=2$ se tiene el oscilador armónico habitual. En esta pregunta, llama $c_n=\int_{-\infty}^{\infty}e^{-z^n}dz$.

La energía interna de este sistema es:

# pistas
1. Los osciladores son independientes: basta hallar la función de partición de uno. Se separa en una integral en $p$ y otra en $x$.
2. En la integral en $x$, cambia a la variable $z=(\beta\alpha)^{1/n}x$. Así toda la dependencia en $\beta$ sale de la integral.
3. $U=-\dfrac{\partial\ln Z}{\partial\beta}$. Solo importan las potencias de $\beta$.

# errores

1. La constante $c_n$ no puede quedar: multiplica a la función de partición y se va al derivar el logaritmo.
2. Es la energía de un gas ideal en tres dimensiones. Aquí hay una sola, y con $n=2$ debe dar $N\kB T$.
3. Pone $n$ en lugar de $\frac1n$. Con $n=2$ daría $\frac52N\kB T$, y el oscilador armónico tiene $N\kB T$.
4. Solo vale para $n=2$. Un término $\alpha x^n$ aporta $\frac1n\kB T$, y no siempre $\frac12\kB T$.

# solución
**Paso 1: la función de partición de un oscilador.** Los osciladores son independientes, así que basta uno y al final multiplicamos la energía por $N$. Con $\beta=1/(\kB T)$,

$$Z_1=\frac1h\int_{-\infty}^\infty e^{-\beta p^2/2m}\,\dd p\int_{-\infty}^\infty e^{-\beta\alpha x^n}\,\dd x$$

**Paso 2: la integral en $p$.** Es una gaussiana:

$$\int_{-\infty}^\infty e^{-\beta p^2/2m}\,\dd p=\sqrt{\frac{2\pi m}{\beta}}$$

Depende de $\beta$ como $\beta^{-1/2}$.

**Paso 3: la integral en $x$.** Buscamos un cambio de variable que saque a $\beta$ del exponente. Con $z=(\beta\alpha)^{1/n}x$ se cumple $z^n=\beta\alpha x^n$ y $\dd x=(\beta\alpha)^{-1/n}\,\dd z$:

$$\int_{-\infty}^{\infty}e^{-\beta\alpha x^n}\dd x=(\beta\alpha)^{-1/n}\int_{-\infty}^\infty e^{-z^n}\dd z=(\beta\alpha)^{-1/n}c_n$$

Depende de $\beta$ como $\beta^{-1/n}$.

**Paso 4: la energía interna.** Juntamos las potencias de $\beta$. Todo lo demás, incluido $c_n$, es una constante $K$ que no depende de $\beta$:

$$Z_1=K\,\beta^{-1/2-1/n}$$

$$\ln Z_1=\ln K-\left(\frac12+\frac1n\right)\ln\beta$$

La energía media es menos la derivada respecto de $\beta$. El término $\ln K$ desaparece:

$$U=-N\frac{\partial\ln Z_1}{\partial\beta}=N\left(\frac12+\frac1n\right)\frac1\beta$$

Como $1/\beta=\kB T$,

$$U=\left(\frac1n+\frac12\right)N\kB T$$

**Comprobación.** Con $n=2$ queda $U=N\kB T$, el resultado conocido del oscilador armónico. Con $n\to\infty$ el potencial es una caja de paredes rígidas y queda $\frac12N\kB T$, solo energía cinética.

**Error común.** Responder $N\kB T$ para todo $n$. El valor $\frac12\kB T$ por término solo vale si el término es cuadrático. Un término $\alpha x^n$ aporta $\frac1n\kB T$. Las opciones con $c_n$ tampoco pueden ser: esa constante se va al derivar el logaritmo.
