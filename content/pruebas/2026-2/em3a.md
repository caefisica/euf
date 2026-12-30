---
title: Radio que encierra la mitad de la energía de un capacitor esférico
topics: [electrostatica]
paper: true
---
# pt
Um capacitor esférico é constituído por duas cascas condutoras concêntricas, de raios $a$ e $b$, com $a<b$. O espaço entre as cascas é preenchido por vácuo. Determine o raio $R$, com $a<R<b$, tal que metade da energia eletrostática total armazenada no capacitor esteja localizada na região $a<r<R$.

- [x] $R=\dfrac{2ab}{a+b}$
- [ ] $R=\sqrt{ab}$
- [ ] $R=\dfrac{a+b}{2}$
- [ ] $R=\sqrt{\dfrac{a^2+b^2}{2}}$
- [ ] $R=\dfrac{ab}{b-a}\ln\left(\dfrac ba\right)$

# es
Un capacitor esférico está formado por dos cortezas conductoras concéntricas, de radios $a$ y $b$, con $a<b$. Entre las cortezas hay vacío. Determina el radio $R$, con $a<R<b$, tal que la mitad de la energía electrostática total almacenada en el capacitor esté en la región $a<r<R$.

# pistas
1. La energía está en el campo, con densidad $u=\frac12\varepsilon_0E^2$.
2. Entre las cortezas, $E$ es el campo de una carga puntual. ¿Cómo depende $u$ de $r$?
3. Integra $u$ en capas de volumen $4\pi r^2\,\dd r$ e iguala la parte de $a$ a $R$ con la mitad del total.

# errores
1. Es la media geométrica, que sale si la energía de cada capa va como $1/r$. Eso pasa en un capacitor cilíndrico; en el esférico va como $1/r^2$.
2. Reparte la energía por igual en el espesor. El campo es más fuerte cerca de $a$, así que la mitad de la energía se junta antes del punto medio.
3. Reparte la energía como si cada capa pesara igual que $r$. La densidad de energía cae como $1/r^4$, y eso lleva $R$ hacia $a$, no hacia $b$.
4. Es el promedio de $r$ pesado con la energía. Se pide el radio que la divide en dos partes iguales, que es otro.

# solución
La energía de un capacitor está en su campo eléctrico, con densidad $u=\frac12\varepsilon_0E^2$. La sumamos por capas y buscamos el radio que deja la mitad a cada lado.

**Campo.** Si las cortezas tienen cargas $\pm Q$, la ley de Gauss da, entre ellas,

$$E=\frac{Q}{4\pi\varepsilon_0r^2}$$

**Energía de una capa.** Una capa de radio $r$ y espesor $\dd r$ tiene volumen $4\pi r^2\,\dd r$:

$$\dd U=\frac{\varepsilon_0}{2}\,\frac{Q^2}{16\pi^2\varepsilon_0^2r^4}\,4\pi r^2\,\dd r=\frac{Q^2}{8\pi\varepsilon_0}\,\frac{\dd r}{r^2}$$

**Energía entre $a$ y $R$.** Una primitiva de $1/r^2$ es $-1/r$:

$$U(R)=\frac{Q^2}{8\pi\varepsilon_0}\left(\frac1a-\frac1R\right)$$

La energía total es la misma expresión con $R=b$.

**Condición.** Pedimos $U(R)=\frac12U(b)$. El factor $Q^2/(8\pi\varepsilon_0)$ se cancela:

$$\frac1a-\frac1R=\frac12\left(\frac1a-\frac1b\right)$$

Despejamos $1/R$:

$$\frac1R=\frac1a-\frac1{2a}+\frac1{2b}=\frac12\left(\frac1a+\frac1b\right)=\frac{a+b}{2ab}$$

Al invertir:

$$R=\frac{2ab}{a+b}$$

**Comprobación.** Si $b\to\infty$, $R\to2a$: la mitad de la energía de una esfera aislada está a menos de un radio de su superficie. Y si $b\approx a$, $R$ queda en el medio, como en un capacitor plano.
