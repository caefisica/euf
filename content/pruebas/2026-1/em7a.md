---
title: Carga inducida en la cara interna de un cilindro conductor
topics: [electrostatica]
paper: false
---
# pt
A figura representa um corte transversal, perpendicular ao eixo comum de dois cilindros condutores coaxiais de mesmo comprimento. Os raios internos e externos de cada um dos cilindros estão indicados na figura. Os cilindros estão em equilíbrio eletrostático. Sobre a superfície condutora de raio $\rho=b$, existe uma densidade superficial de carga $\sigma_0$. A densidade superficial de carga na superfície $\rho=c$ é:

![Corte de dois cilindros condutores coaxiais. O interno ocupa a região entre os raios a e b, e o externo, a região entre os raios c e d.](cilindros-coaxiales.svg)

- [x] $-\sigma_0\dfrac bc$.
- [ ] $\sigma_0\dfrac bc$.
- [ ] $-\sigma_0\dfrac cb$.
- [ ] $\sigma_0\dfrac cb$.
- [ ] $0$.

# es
La figura representa un corte transversal, perpendicular al eje común de dos cilindros conductores coaxiales de igual longitud. Los radios internos y externos de cada cilindro están indicados en la figura. Los cilindros están en equilibrio electrostático. Sobre la superficie conductora de radio $\rho=b$ hay una densidad superficial de carga $\sigma_0$. La densidad superficial de carga en la superficie $\rho=c$ es:

![Corte de dos cilindros conductores coaxiales. El interno ocupa la región entre los radios a y b, y el externo, la región entre los radios c y d.](cilindros-coaxiales.svg)

# pistas
1. ¿Cuánto vale el campo eléctrico dentro del material de un conductor en equilibrio?
2. Dibuja una superficie de Gauss cilíndrica con radio entre $c$ y $d$. ¿Qué carga total encierra?
3. Lo que se compensa son las cargas, no las densidades. En un largo $\ell$, el área de una superficie de radio $\rho$ es $2\pi\rho\ell$.

# errores
1. Tiene el signo equivocado. El campo es cero dentro del conductor externo, así que las cargas de las dos caras deben sumar cero.
2. Invierte el cociente. Las dos caras tienen la misma carga en módulo, así que la de mayor área, en $\rho=c$, tiene menor densidad.
3. Invierte el cociente y además tiene el signo equivocado: las cargas de las dos caras son opuestas.
4. Olvida la carga inducida. Sin carga en $\rho=c$, el campo del cilindro interno entraría en el conductor externo.

# solución
En un conductor en equilibrio el campo es cero dentro del metal, y la carga está solo en sus superficies. Con la ley de Gauss, eso relaciona las cargas de las caras.

**La superficie de Gauss.** Tomamos un cilindro de largo $\ell$ y radio entre $c$ y $d$, dentro del metal del cilindro externo. Allí el campo es cero, así que el flujo es cero y la carga encerrada también.

**La carga encerrada.** Dentro de esa superficie están las cargas de $\rho=a$, $\rho=b$ y $\rho=c$. En $\rho=a$ no hay carga: una superficie de Gauss dentro del metal del cilindro interno muestra que la carga de esa cara es cero, porque el hueco está vacío. Quedan las otras dos. Cada una es su densidad por el área de su cara, $2\pi b\ell$ o $2\pi c\ell$:

$$\sigma_0(2\pi b\ell)+\sigma_c(2\pi c\ell)=0$$

**La densidad.** Se cancela $2\pi\ell$, y despejamos $\sigma_c$:

$$\sigma_c=-\sigma_0\frac bc$$

**Comprobación.** Como $c>b$, la misma cantidad de carga se reparte en un área mayor y la densidad es menor en módulo.

**Error común.** Igualar las densidades o invertir el cociente. Las cargas de las dos caras son opuestas, pero sus áreas son distintas.
