---
notes:
  Propiedades dieléctricas: estado-sólido/11-propiedades-dieléctricas
  Magnetismo en sólidos: estado-sólido/10-magnetismo
---
## Ideas

- Un dieléctrico se polariza y aparecen cargas ligadas que debilitan el campo. $\vec D$ solo cuenta las cargas libres.
- Un material magnético se magnetiza y aparecen corrientes ligadas. $\vec H$ solo cuenta las corrientes libres.
- En la frontera entre dos medios, cada campo tiene una componente que no salta.

## Fórmulas

$$\vec D=\varepsilon_0\vec E+\vec P,\qquad\oint\vec D\cdot\dd\vec A=Q_{\mathrm{libre}}$$

$$\vec H=\frac{\vec B}{\mu_0}-\vec M,\qquad\oint\vec H\cdot\dd\vec\ell=I_{\mathrm{libre}}$$

Cargas y corrientes ligadas:

$$\rho_{\mathrm l}=-\nabla\cdot\vec P,\qquad\sigma_{\mathrm l}=\vec P\cdot\hat n$$

$$\vec J_{\mathrm l}=\nabla\times\vec M,\qquad\vec K_{\mathrm l}=\vec M\times\hat n$$

Medios lineales:

$$\vec D=\varepsilon\vec E,\qquad\vec P=\varepsilon_0\chi_e\vec E$$

$$\vec B=\mu\vec H,\qquad\vec M=\chi_m\vec H$$

con $\varepsilon=\varepsilon_0(1+\chi_e)$ y $\mu=\mu_0(1+\chi_m)$.

En la frontera, sin cargas ni corrientes libres:

| No salta | Componente |
| --- | --- |
| $\vec D$ y $\vec B$ | normal |
| $\vec E$ y $\vec H$ | tangencial |

Capacitor lleno con un dieléctrico: $C=\kappa C_0$, con $\kappa=\varepsilon/\varepsilon_0$.

Energía por volumen:

$$u=\frac12\vec E\cdot\vec D+\frac12\vec B\cdot\vec H$$

Objetos uniformes: dentro de una esfera polarizada $\vec E=-\vec P/3\varepsilon_0$. Dentro de una esfera magnetizada $\vec B=\frac23\mu_0\vec M$.

| Material | $\chi_m$ |
| --- | --- |
| Diamagnético | pequeña y negativa |
| Paramagnético | pequeña y positiva, baja como $1/T$ |
| Ferromagnético | muy grande, con histéresis |

## Cómo atacar un problema

1. Halla $\vec D$ o $\vec H$ con las cargas o corrientes libres. Después pasa a $\vec E$ o $\vec B$, y al final a $\vec P$ o $\vec M$.
2. Un capacitor con dos dieléctricos equivale a dos capacitores: en serie si la frontera es paralela a las placas, en paralelo si es perpendicular.
3. Un cilindro magnetizado a lo largo de su eje se comporta como un solenoide con $K=M$.

## Cuidado

- Al meter un dieléctrico con la batería desconectada, $Q$ queda fija y $V$ baja. Con la batería conectada, $V$ queda fijo y $Q$ sube.
- En los dos casos el dieléctrico es atraído hacia dentro.
- $\oint\vec H\cdot\dd\vec\ell=0$ no quiere decir $\vec H=0$. En un imán hay $\vec H$ sin corrientes libres.
