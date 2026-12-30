---
title: Longitud de onda límite para crear un par
topics: [relatividad, cuantos]
paper: false
---
# pt
Sendo $m_e$ a massa do elétron e $c$ a velocidade da luz no vácuo, qual é o máximo comprimento de onda que um fóton isolado pode ter para permitir a ocorrência de um processo de criação espontânea de um par elétron-pósitron?

- [x] $\dfrac{h}{2m_ec}$
- [ ] $\dfrac{h}{4m_ec}$
- [ ] $\dfrac{h}{m_ec}$
- [ ] $\dfrac{2h}{m_ec}$
- [ ] $\dfrac{4h}{m_ec}$

# es
Si $m_e$ es la masa del electrón y $c$ la velocidad de la luz en el vacío, ¿cuál es la máxima longitud de onda que puede tener un fotón aislado para que ocurra un proceso de creación espontánea de un par electrón-positrón?

# pistas
1. La longitud de onda máxima corresponde a la energía mínima del fotón.
2. En el caso límite, toda la energía del fotón se gasta en crear las masas y las partículas quedan en reposo.
3. El positrón tiene la misma masa que el electrón.

# errores

1. Corresponde a un fotón con energía $4m_ec^2$. Puede crear el par, pero basta con $2m_ec^2$, y la longitud de onda es mayor.
2. Cuenta la masa de una sola partícula. Se crean dos, el electrón y el positrón, y hacen falta $2m_ec^2$.
3. Corresponde a un fotón con energía $\frac12m_ec^2$, que no alcanza ni para un electrón. El $2$ debe estar en el denominador.
4. Corresponde a un fotón con energía $\frac14m_ec^2$. Hacen falta $2m_ec^2$, ocho veces más.

# solución
**Paso 1: qué energía hace falta.** El fotón desaparece y se crean un electrón y un positrón. Las dos partículas tienen la misma masa $m_e$, así que cada una necesita al menos su energía de reposo $m_ec^2$. En el caso límite nacen en reposo, sin energía cinética. La conservación de la energía exige

$$E_\gamma\geq m_ec^2+m_ec^2=2m_ec^2$$

**Paso 2: pasar a la longitud de onda.** La energía de un fotón es $E_\gamma=hc/\lambda$:

$$\frac{hc}{\lambda}\geq2m_ec^2$$

Multiplicamos por $\lambda$ y dividimos entre $2m_ec^2$:

$$\lambda\leq\frac{hc}{2m_ec^2}=\frac{h}{2m_ec}$$

La energía mínima corresponde a la longitud de onda máxima, $\lambda_{\text{máx}}=\dfrac{h}{2m_ec}$.

**Comprobación.** Con $m_ec^2=0{,}511\ \mathrm{MeV}$, la energía mínima es $1{,}022\ \mathrm{MeV}$, el umbral conocido de la creación de pares. La longitud de onda es

$$\lambda=\frac{1240\ \mathrm{eV\,nm}}{1{,}022\times10^6\ \mathrm{eV}}\approx1{,}2\times10^{-3}\ \mathrm{nm}$$

Es un rayo gamma, como se observa.

**Error común.** $h/(m_ec)$ sale de contar solo el electrón. La carga se conserva, así que las partículas se crean de a dos.

**Un detalle del enunciado.** Un fotón realmente aislado no puede crear un par, tenga la energía que tenga, porque no se conservarían a la vez la energía y el momento lineal. Hace falta otro cuerpo cerca, como un núcleo pesado, que reciba el momento casi sin llevarse energía. La respuesta oficial es el límite que da solo la energía.
