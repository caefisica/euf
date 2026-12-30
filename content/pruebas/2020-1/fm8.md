---
title: Energía de los electrones que difracta un cristal
topics: [cuantos]
paper: true
---
# pt
Em condições propícias, um padrão de difração pode ser obtido quando um feixe eletrônico incide sobre a superfície de um cristal. Qual é a ordem de grandeza da energia cinética aproximada dos elétrons para que este padrão seja observável? Considere um espaçamento atômico da ordem de $0{,}4$ nm.

- [x] $10\ \mathrm{eV}$
- [ ] $0{,}1\ \mathrm{eV}$
- [ ] $1\ \mathrm{eV}$
- [ ] $100\ \mathrm{eV}$
- [ ] $1000\ \mathrm{eV}$

# es
En condiciones adecuadas, se puede obtener un patrón de difracción cuando un haz de electrones incide sobre la superficie de un cristal. ¿Cuál es el orden de magnitud de la energía cinética aproximada de los electrones para que este patrón sea observable? Considera un espaciamiento atómico del orden de $0{,}4$ nm.

# pistas
1. La difracción se nota cuando la longitud de onda es parecida a la distancia entre los átomos.
2. Para un electrón, $\lambda=h/p$, y a baja energía $K=p^2/2m$.
3. Es cómodo usar $hc\approx1240\ \mathrm{eV\,nm}$ y $mc^2\approx511\ \mathrm{keV}$.

# errores

1. La longitud de onda sería de unos $4\un{nm}$, diez veces el espaciamiento. No habría difracción.
2. La longitud de onda sería de unos $1{,}2\un{nm}$, el triple del espaciamiento. Es demasiado larga para que haya difracción.
3. La longitud de onda sería de unos $0{,}12\un{nm}$. Se pide que sea del orden del espaciamiento, y con $10\un{eV}$ es casi igual.
4. Es la más cercana si se usa $E=\frac{hc}\lambda$, que da unos $3000\un{eV}$. Esa fórmula es para fotones, y el electrón tiene masa.

# solución
**Paso 1: la longitud de onda que hace falta.** Un cristal actúa como una red de difracción. El patrón se nota cuando la longitud de onda de los electrones es parecida a la distancia entre los átomos:

$$\lambda\approx0{,}4\ \mathrm{nm}$$

**Paso 2: de la longitud de onda a la energía.** La relación de De Broglie da el momento, $p=h/\lambda$. A baja energía la energía cinética es $K=p^2/2m$:

$$K=\frac{h^2}{2m\lambda^2}$$

Multiplicamos arriba y abajo por $c^2$, para usar valores conocidos:

$$K=\frac{(hc)^2}{2\,(mc^2)\,\lambda^2}$$

**Paso 3: los números.** Con $hc=1240\ \mathrm{eV\,nm}$ y $mc^2=5{,}11\times10^5\ \mathrm{eV}$,

$$K\approx\frac{(1240)^2}{2\,(5{,}11\times10^5)(0{,}4)^2}\ \mathrm{eV}$$

El numerador es $1{,}54\times10^6$ y el denominador es $1{,}64\times10^5$:

$$K\approx9{,}4\ \mathrm{eV}$$

El orden de magnitud es $10\ \mathrm{eV}$.

**Comprobación.** $K$ es muchísimo menor que $mc^2=511\ \mathrm{keV}$, así que la fórmula no relativista es válida. Davisson y Germer usaron electrones de $54\ \mathrm{eV}$ con níquel, cuyos átomos están a unos $0{,}2\ \mathrm{nm}$. La mitad de distancia pide cuatro veces más energía, y $4\times9{,}4\approx38\ \mathrm{eV}$ es del mismo orden.

**Error común.** Usar $E=hc/\lambda$, que vale para fotones. Da unos $3000\ \mathrm{eV}$, la energía de un rayo X con esa longitud de onda. Un electrón tiene masa y necesita mucha menos energía para la misma $\lambda$.
