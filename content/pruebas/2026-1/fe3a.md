---
title: Reparto de energía entre dos subsistemas (fracción en A)
topics: [entropia, ensembles]
paper: true
---
# pt
Considere um sistema isolado, descrito pelo ensemble microcanônico e constituído de dois subsistemas $A$ e $B$, fracamente acoplados entre si. A energia total, $E$, é fixa:

$$E=E_A+E_B,$$

sendo $E_A$ e $E_B$ as energias dos subsistemas $A$ e $B$, respectivamente. O número de microestados acessíveis a cada subsistema é dado por

$$\Omega_A(E_A)=C_AE_A^\alpha\qquad\text{e}\qquad\Omega_B(E_B)=C_BE_B^\beta,$$

onde $C_A$, $C_B$, $\alpha$ e $\beta$ são constantes positivas. O sistema evolui espontaneamente até o equilíbrio. Nessa condição, determine a fração de energia em $A$, $E_A/E$.

*Sugestão:* lembre-se de que a entropia total de um sistema isolado deve ser maximizada no equilíbrio.

- [x] $\alpha/(\alpha+\beta)$
- [ ] $\alpha/\beta$
- [ ] $\beta/(\alpha+\beta)$
- [ ] $\beta/\alpha$
- [ ] $2\alpha/\beta$

# es
Considera un sistema aislado, descrito por el ensamble microcanónico y formado por dos subsistemas $A$ y $B$, débilmente acoplados entre sí. La energía total, $E$, es fija:

$$E=E_A+E_B,$$

donde $E_A$ y $E_B$ son las energías de los subsistemas $A$ y $B$, respectivamente. El número de microestados accesibles a cada subsistema es

$$\Omega_A(E_A)=C_AE_A^\alpha\qquad\text{y}\qquad\Omega_B(E_B)=C_BE_B^\beta,$$

donde $C_A$, $C_B$, $\alpha$ y $\beta$ son constantes positivas. El sistema evoluciona de forma espontánea hasta el equilibrio. En esa condición, halla la fracción de energía en $A$, $E_A/E$.

*Sugerencia:* recuerda que la entropía total de un sistema aislado debe ser máxima en el equilibrio.

# pistas
1. Con acoplamiento débil, los microestados del conjunto son $\Omega_A\Omega_B$. ¿Qué pasa con las entropías?
2. Escribe $S=\kB\ln(\Omega_A\Omega_B)$ como función de una sola energía, usando que $E$ es fija.
3. Deriva e iguala a cero. Las constantes $C_A$ y $C_B$ no influyen.

# errores
1. Es el cociente $E_A/E_B$, no la fracción $E_A/E$. Con $\alpha>\beta$ sería mayor que 1.
2. Es la fracción de energía en $B$. El sistema con mayor exponente se queda con más energía.
3. Es el cociente $E_B/E_A$: invierte los subsistemas y además no divide entre la energía total.
4. Si $\alpha=\beta$, los dos subsistemas se reparten la energía por igual y debe salir $\frac12$. Aquí saldría 2.

# solución
Se escribe la entropía total en función de $E_A$ y se busca su máximo.

**Entropía total.** El acoplamiento es débil, así que cada microestado de $A$ se combina con cualquiera de $B$ y los números se multiplican: $\Omega=\Omega_A\Omega_B$. La entropía de Boltzmann es $S=\kB\ln\Omega$. El logaritmo convierte el producto en suma y baja los exponentes:

$$\frac S{\kB}=\ln(C_AC_B)+\alpha\ln E_A+\beta\ln E_B$$

**Una sola variable.** La energía total es fija, así que $E_B=E-E_A$ y $\dd E_B/\dd E_A=-1$. Por eso el último término cambia de signo al derivar:

$$\frac{1}{\kB}\frac{\dd S}{\dd E_A}=\frac\alpha{E_A}-\frac\beta{E_B}$$

**Máximo.** La derivada vale cero en el equilibrio:

$$\frac\alpha{E_A}=\frac\beta{E_B}\quad\Rightarrow\quad E_B=\frac\beta\alpha E_A$$

La energía se reparte en proporción a los exponentes.

**Fracción en $A$.** Se reemplaza en $E=E_A+E_B$:

$$E=E_A\left(1+\frac\beta\alpha\right)=E_A\,\frac{\alpha+\beta}\alpha$$

$$\frac{E_A}E=\frac{\alpha}{\alpha+\beta}$$

**Comprobación.** La segunda derivada, $-\alpha/E_A^2-\beta/E_B^2$, es negativa: es un máximo. Si $\alpha=\beta$, cada subsistema tiene la mitad. Las dos fracciones suman 1.

**Error común.** Responder $\alpha/\beta$. Ese es el cociente $E_A/E_B$, no la fracción $E_A/E$.

**Para recordar.** La condición $\dfrac{\partial S_A}{\partial E_A}=\dfrac{\partial S_B}{\partial E_B}$ dice que las temperaturas son iguales. Aquí $\beta$ es solo un exponente, no $1/\kB T$.
