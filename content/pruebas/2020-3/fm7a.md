---
title: Compton a 120° con un fotón de dos energías de reposo
topics: [cuantos]
paper: true
---
# en
Assume a photon with energy $2m_0c^2$, where $m_0$ is the electron rest mass and $c$ is the speed of light, undergoes intense Compton scattering when interacting with a free electron at rest.

If the photon is scattered by an angle of 120°, the photon energy and the electron kinetic energy are, respectively,

- [x] $\dfrac{m_0c^2}{2}$ and $\dfrac{3m_0c^2}{2}$
- [ ] $\dfrac{3m_0c^2}{2}$ and $\dfrac{m_0c^2}{2}$
- [ ] $\dfrac{4m_0c^2}{5}$ and $\dfrac{6m_0c^2}{5}$
- [ ] $\dfrac{5m_0c^2}{3}$ and $\dfrac{m_0c^2}{3}$
- [ ] $m_0c^2$ and $m_0c^2$

# es
Un fotón de energía $2m_0c^2$, donde $m_0$ es la masa en reposo del electrón y $c$ es la velocidad de la luz, sufre dispersión de Compton al interactuar con un electrón libre en reposo.

Si el fotón se desvía un ángulo de 120°, la energía del fotón y la energía cinética del electrón son, respectivamente,

- [x] $\dfrac{m_0c^2}{2}$ y $\dfrac{3m_0c^2}{2}$
- [ ] $\dfrac{3m_0c^2}{2}$ y $\dfrac{m_0c^2}{2}$
- [ ] $\dfrac{4m_0c^2}{5}$ y $\dfrac{6m_0c^2}{5}$
- [ ] $\dfrac{5m_0c^2}{3}$ y $\dfrac{m_0c^2}{3}$
- [ ] $m_0c^2$ y $m_0c^2$

# pistas
1. El corrimiento de Compton es $\lambda'-\lambda=\dfrac{h}{m_0c}(1-\cos\theta)$.
2. Escríbelo con energías, usando $\lambda=hc/E$.
3. $\cos120^\circ=-\frac12$, así que $1-\cos\theta=\frac32$.

# errores
1. Tiene las dos energías intercambiadas. La primera es la del fotón dispersado.
2. Usa $E'=E/(1+\frac32)$ y olvida multiplicar por $E/m_0c^2=2$ el término $1-\cos\theta$.
3. El fotón perdería solo un sexto de su energía. Con tanta energía inicial y un ángulo tan grande, pierde la mayor parte.
4. Sale si se toma $\cos120^\circ=+\frac12$. El coseno de 120° es negativo.

# solución
La fórmula de Compton da la energía del fotón, y la conservación de la energía da la del electrón.

**Compton con energías.** Reemplazamos $\lambda=hc/E$ en el corrimiento y dividimos por $hc$:

$$\frac1{E'}-\frac1E=\frac{1-\cos\theta}{m_0c^2}$$

**Fotón dispersado.** Con $E=2m_0c^2$ y $1-\cos120^\circ=\frac32$:

$$\frac{1}{E'}=\frac{1}{m_0c^2}\left(\frac12+\frac32\right)=\frac{2}{m_0c^2}\quad\Rightarrow\quad E'=\frac{m_0c^2}{2}$$

**Electrón.** Se lleva la energía que perdió el fotón:

$$K=E-E'=2m_0c^2-\frac{m_0c^2}{2}=\frac{3m_0c^2}{2}$$

**Comprobación.** Por muy alta que sea la energía inicial, a 120° el fotón sale con menos de $m_0c^2/(1-\cos\theta)=\frac23m_0c^2$. El resultado, $\frac12m_0c^2$, cumple ese límite. Ninguna de las otras opciones lo cumple.
