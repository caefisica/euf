---
title: Potencial entre dos cascarones cilíndricos, radio doble
topics: [electrostatica]
paper: true
---
# pt
Duas cascas cilíndricas longas e concêntricas possuem raios $a$ e $b$, sendo $b>a$. A casca interna possui uma densidade linear de carga igual a $\lambda$, enquanto a casca externa possui uma densidade linear de carga igual a $-\lambda$. Determine a diferença de potencial elétrico entre as cascas, definida por $\Delta V=V(b)-V(a)$, no caso em que $b=2a$.

- [x] $\Delta V=-\dfrac\lambda{2\pi\varepsilon_0}\ln 2$
- [ ] $\Delta V=-\dfrac\lambda{2\varepsilon_0}\ln 2$
- [ ] $\Delta V=-\dfrac\lambda{2\pi\varepsilon_0}$
- [ ] $\Delta V=-\dfrac\lambda{2\varepsilon_0}$
- [ ] $\Delta V=-\dfrac\lambda{4\pi\varepsilon_0}$

# es
Dos cascarones cilíndricos largos y concéntricos tienen radios $a$ y $b$, con $b>a$. El cascarón interno tiene una densidad lineal de carga igual a $\lambda$, mientras que el externo tiene una densidad lineal de carga igual a $-\lambda$. Halla la diferencia de potencial eléctrico entre los cascarones, definida por $\Delta V=V(b)-V(a)$, en el caso en que $b=2a$.

# pistas
1. Entre los cascarones, ¿qué carga encierra una superficie cilíndrica de radio $\rho$, con $a<\rho<b$?
2. La ley de Gauss sobre un cilindro de largo $\ell$ da $E\,(2\pi\rho\ell)=\dfrac{\lambda\ell}{\varepsilon_0}$.
3. Integra el campo entre los dos radios. Cuida el signo: el potencial baja cuando avanzas en el sentido del campo.

# solución
**Campo.** Entre los cascarones, un cilindro de radio $\rho$ y largo $\ell$ encierra solo la carga $\lambda\ell$ del cascarón interno. Por la ley de Gauss,

$$E(\rho)=\frac\lambda{2\pi\varepsilon_0\rho}$$

y apunta hacia afuera si $\lambda>0$. El cascarón externo no aporta campo en su interior.

**Potencial.**

$$\Delta V=-\int_a^bE\,\dd\rho=-\frac\lambda{2\pi\varepsilon_0}\ln\frac ba$$

Con $b=2a$:

$$\Delta V=-\frac\lambda{2\pi\varepsilon_0}\ln 2$$

**Comprobación.** El signo es correcto: el campo va del cascarón positivo al negativo, y el externo queda a menor potencial.

**Error común.** Multiplicar el campo por la distancia $b-a=a$, como si fuera uniforme. Con el campo en $\rho=a$ sale $-\dfrac\lambda{2\pi\varepsilon_0}$ y con el campo en $\rho=b$ sale $-\dfrac\lambda{4\pi\varepsilon_0}$. El valor real está entre los dos, porque $\ln2\approx0{,}69$ está entre $0{,}5$ y $1$.
