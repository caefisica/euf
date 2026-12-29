---
title: Longitudes de onda térmicas de deuterones y neutrones
topics: [cuantos]
paper: false
---
# pt
Considere um reator nuclear em que há emissão de nêutrons, com massa $m_N$, e a presença de dêuterons com massa $m_D$. Após um certo período, os dois tipos de partículas atingem o equilíbrio térmico. A razão entre os comprimentos de onda dos dêuterons e dos nêutrons térmicos é

- [x] $\sqrt{\dfrac{m_N}{m_D}}$.
- [ ] $\sqrt{\dfrac{m_D}{m_N}}$.
- [ ] $\dfrac{m_D}{m_N}$.
- [ ] $\dfrac{m_N}{m_D}$.
- [ ] $\dfrac{m_D-m_N}{m_D}$.

# es
Considera un reactor nuclear en el que se emiten neutrones, de masa $m_N$, y hay deuterones de masa $m_D$. Después de cierto tiempo, los dos tipos de partículas alcanzan el equilibrio térmico. La razón entre las longitudes de onda de los deuterones y de los neutrones térmicos es

# pistas
1. En equilibrio térmico, las dos especies tienen la misma temperatura y la misma energía cinética media.
2. La longitud de onda de De Broglie es $\lambda=h/p$. Escribe $p$ con la energía cinética y la masa.

# errores

1. Es la razón inversa, la de los neutrones a los deuterones. El deuterón es más pesado y su longitud de onda es menor.
2. Supone que las dos partículas tienen la misma velocidad y, además, invierte el cociente.
3. Supone que las dos partículas tienen la misma velocidad. En equilibrio térmico tienen la misma energía media, y de ahí sale la raíz.
4. Daría cero para dos masas iguales. En ese caso, las longitudes de onda son iguales y la razón tiene que ser 1.

# solución
La longitud de onda de De Broglie de una partícula es $\lambda=h/p$. La temperatura fija la energía, y de la energía sale el momento $p$.

**La energía.** Según la equipartición, cada una de las tres direcciones de movimiento aporta $\frac12\kB T$. A la misma temperatura, las dos partículas tienen la misma energía cinética media:

$$K=\frac32\kB T$$

**El momento.** Las partículas térmicas son mucho más lentas que la luz, así que vale $K=p^2/2m$:

$$p=\sqrt{2mK}=\sqrt{2m\cdot\tfrac32\kB T}=\sqrt{3m\kB T}$$

**La longitud de onda.**

$$\lambda=\frac hp=\frac{h}{\sqrt{3m\kB T}}$$

**La razón.** Al dividir, $h$ y $3\kB T$ se cancelan porque son iguales para las dos:

$$\frac{\lambda_D}{\lambda_N}=\frac{\sqrt{3m_N\kB T}}{\sqrt{3m_D\kB T}}=\sqrt{\frac{m_N}{m_D}}$$

**Comprobación.** El deuterón tiene casi el doble de masa que el neutrón. La razón vale $1/\sqrt2\approx0{,}7$: la partícula más pesada tiene la onda más corta.

**Error común.** El cociente de masas sin la raíz sale de suponer que las dos tienen la misma velocidad. En equilibrio térmico lo que comparten es la energía media.
