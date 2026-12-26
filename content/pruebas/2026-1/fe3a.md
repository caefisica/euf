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

# solución
La entropía total es la suma de las dos:

$$\frac S{\kB}=\ln(C_AC_B)+\alpha\ln E_A+\beta\ln E_B$$

Con $E_B=E-E_A$, el máximo cumple

$$\frac{1}{\kB}\frac{\dd S}{\dd E_A}=\frac\alpha{E_A}-\frac\beta{E_B}=0$$

Entonces $\dfrac{E_A}\alpha=\dfrac{E_B}\beta$: la energía se reparte en proporción a los exponentes. Como $E_A+E_B=E$,

$$\frac{E_A}E=\frac{\alpha}{\alpha+\beta}$$

**Comprobación.** La segunda derivada, $-\alpha/E_A^2-\beta/E_B^2$, es negativa: es un máximo. Si $\alpha=\beta$, cada subsistema tiene la mitad. Las dos fracciones suman 1.

**Error común.** Responder $\alpha/\beta$. Ese es el cociente $E_A/E_B$, no la fracción $E_A/E$.

**Para recordar.** La condición $\dfrac{\partial S_A}{\partial E_A}=\dfrac{\partial S_B}{\partial E_B}$ dice que las temperaturas son iguales. Aquí $\beta$ es solo un exponente, no $1/\kB T$.
