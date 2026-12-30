---
title: Energía media de un estado sin normalizar
topics: [formalismo]
paper: true
---
# pt
Resolvendo-se a equação de autovalores do hamiltoniano de um certo sistema quântico, observa-se que ela pode ser escrita na forma $\hat H\ket n=n\,E_o\ket n$, onde $n=\{1,2,3,4\}$, $E_o$ é uma energia característica do sistema e os autovetores $\{\ket n\}$ definem uma base ortonormal. Supondo que esse sistema possa ser preparado no estado

$$\ket\psi=3\ket1+\ket2-\ket3+7\ket4.$$

Qual o valor esperado da energia?

- [x] $7/2\ E_o$
- [ ] $21/20\ E_o$
- [ ] $5/2\ E_o$
- [ ] $3\,E_o$
- [ ] $E_o$

# es
Al resolver la ecuación de autovalores del hamiltoniano de cierto sistema cuántico, se observa que se puede escribir en la forma $\hat H\ket n=n\,E_o\ket n$, donde $n=\{1,2,3,4\}$, $E_o$ es una energía característica del sistema y los autovectores $\{\ket n\}$ definen una base ortonormal. Supón que ese sistema se puede preparar en el estado

$$\ket\psi=3\ket1+\ket2-\ket3+7\ket4.$$

¿Cuál es el valor esperado de la energía?

# pistas
1. ¿El estado está normalizado? Suma los cuadrados de los coeficientes.
2. Con un estado sin normalizar, $\langle E\rangle=\dfrac{\bra\psi\hat H\ket\psi}{\langle\psi|\psi\rangle}$.
3. Cada energía $nE_o$ pesa según el cuadrado de su coeficiente, así que el signo menos no importa.

# errores

1. Es casi la energía mínima, $E_o$. El estado $\ket4$ tiene una probabilidad de $\frac{49}{60}$, así que el valor debe quedar cerca de $4E_o$.
2. Es el promedio simple de los cuatro niveles. Cada nivel pesa según su probabilidad, y $\ket4$ pesa mucho más.
3. Usa los coeficientes sin elevarlos al cuadrado. Las probabilidades son $\frac9{60}$, $\frac1{60}$, $\frac1{60}$ y $\frac{49}{60}$.
4. Es la energía del estado $\ket1$ solo. Los demás también aportan, sobre todo $\ket4$.

# solución
**Paso 1: la norma del estado.** El estado no está normalizado, así que el valor esperado se calcula como

$$\langle E\rangle=\frac{\bra\psi\hat H\ket\psi}{\langle\psi|\psi\rangle}$$

La base es ortonormal. La norma al cuadrado es la suma de los cuadrados de los coeficientes:

$$\langle\psi|\psi\rangle=3^2+1^2+(-1)^2+7^2=9+1+1+49=60$$

**Paso 2: el numerador.** Aplicamos $\hat H\ket n=nE_o\ket n$ a cada término:

$$\hat H\ket\psi=E_o\left(3\ket1+2\ket2-3\ket3+28\ket4\right)$$

Multiplicamos por $\bra\psi$. Solo sobreviven los productos de cada estado consigo mismo:

$$\bra\psi\hat H\ket\psi=E_o\left(3\cdot3+1\cdot2+1\cdot3+7\cdot28\right)$$

$$\bra\psi\hat H\ket\psi=(9+2+3+196)E_o=210\,E_o$$

**Paso 3: el valor esperado.**

$$\langle E\rangle=\frac{210}{60}E_o=\frac72E_o$$

**Comprobación.** Las probabilidades de los cuatro niveles son $\frac{9}{60}$, $\frac{1}{60}$, $\frac{1}{60}$ y $\frac{49}{60}$, y suman uno. El valor esperado debe quedar entre $E_o$ y $4E_o$, y cerca de $4E_o$, porque el estado $\ket4$ tiene probabilidad $0{,}82$.

**Error común.** Usar los coeficientes sin elevarlos al cuadrado da $(3+2-3+28)/(3+1-1+7)=3$. El promedio simple de los cuatro niveles da $5/2$. Ninguno de los dos usa las probabilidades.
