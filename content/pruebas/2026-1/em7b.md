---
title: Carga en las dos caras de un cilindro conductor
topics: [electrostatica]
paper: false
---
# pt
A figura representa um corte transversal, perpendicular ao eixo comum de dois cilindros condutores coaxiais de mesmo comprimento. Os raios internos e externos de cada um dos cilindros estão indicados na figura. Os cilindros estão em equilíbrio eletrostático. Sobre a superfície condutora de raio $\rho=c$, existe uma densidade superficial de carga $\sigma_0$. A densidade superficial de carga na superfície $\rho=d$ é:

![Corte de dois cilindros condutores coaxiais. O interno ocupa a região entre os raios a e b, e o externo, a região entre os raios c e d.](cilindros-coaxiales.svg)

- [x] $-\sigma_0\dfrac cd$.
- [ ] $\sigma_0\dfrac cd$.
- [ ] $-\sigma_0\dfrac dc$.
- [ ] $\sigma_0\dfrac dc$.
- [ ] $0$.

# es
La figura representa un corte transversal, perpendicular al eje común de dos cilindros conductores coaxiales de igual longitud. Los radios internos y externos de cada cilindro están indicados en la figura. Los cilindros están en equilibrio electrostático. Sobre la superficie conductora de radio $\rho=c$ hay una densidad superficial de carga $\sigma_0$. La densidad superficial de carga en la superficie $\rho=d$ es:

![Corte de dos cilindros conductores coaxiales. El interno ocupa la región entre los radios a y b, y el externo, la región entre los radios c y d.](cilindros-coaxiales.svg)

# pistas
1. Las superficies $\rho=c$ y $\rho=d$ son las dos caras del mismo conductor.
2. Supón que el cilindro externo es neutro. ¿Qué relación hay entre las cargas de sus dos caras?
3. Lo que se compensa son las cargas, no las densidades. En un largo $\ell$, el área de una superficie de radio $\rho$ es $2\pi\rho\ell$.

# errores
1. Tiene el signo equivocado. El cilindro externo es neutro, así que las cargas de sus dos caras deben sumar cero.
2. Invierte el cociente. Las dos caras tienen la misma carga en módulo, así que la de mayor área, en $\rho=d$, tiene menor densidad.
3. Invierte el cociente y además tiene el signo equivocado: las cargas de las dos caras son opuestas.
4. Eso pasaría con el cilindro externo conectado a tierra. Aislado y neutro, la carga que falta en una cara aparece en la otra.

# solución
Las superficies $\rho=c$ y $\rho=d$ son las dos caras del cilindro externo. En equilibrio el campo es cero dentro del metal, así que por la ley de Gauss tampoco hay carga ahí. Toda la carga del conductor está en esas dos caras.

**La carga total.** Tomamos un largo $\ell$ del cilindro. La carga de cada cara es su densidad por su área, $2\pi c\ell$ o $2\pi d\ell$. Si el cilindro externo es neutro, las dos suman cero:

$$\sigma_0(2\pi c\ell)+\sigma_d(2\pi d\ell)=0$$

**La densidad.** Se cancela $2\pi\ell$, y despejamos $\sigma_d$:

$$\sigma_d=-\sigma_0\frac cd$$

**Comprobación.** Como $d>c$, la misma cantidad de carga se reparte en un área mayor y la densidad es menor en módulo.

**Error común.** Igualar las densidades o invertir el cociente. Las cargas de las dos caras son opuestas, pero sus áreas son distintas.

**Un detalle del enunciado.** El texto no dice que el cilindro externo sea neutro, y ese dato hace falta. Si tuviera una carga total $q$, la densidad en $\rho=d$ cambiaría en $\dfrac q{2\pi d\ell}$. La respuesta oficial corresponde al cilindro neutro.
