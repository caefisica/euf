---
title: Carga superficial de un cilindro conductor en un campo uniforme
topics: [electrostatica]
paper: true
---
# pt
Um cilindro condutor longo de raio $a$, cujo eixo é perpendicular ao plano $xy$, é colocado em um campo elétrico externo uniforme $\mathbf E=E_0\hat x$. Sendo $\rho$ e $\varphi$ as coordenadas cilíndricas usuais, temos que para $\rho<a$ (região no interior do cilindro) o potencial eletrostático é nulo. Já na região $\rho>a$, o potencial eletrostático é dado por $V(\rho,\varphi)=-E_0\left(\rho-\dfrac{a^2}{\rho}\right)\cos\varphi$. A densidade superficial de carga $\sigma$ na parede do cilindro é dada por:

- [x] $\sigma=2\epsilon_0E_0\cos\varphi$
- [ ] $\sigma=2\epsilon_0E_0\sen\varphi$
- [ ] $\sigma=2\epsilon_0E_0\cos^2\varphi$
- [ ] $\sigma=0$, pois o cilindro condutor é um equipotencial
- [ ] $\sigma=2\epsilon_0E_0$

# es
Un cilindro conductor largo de radio $a$, con el eje perpendicular al plano $xy$, se coloca en un campo eléctrico externo uniforme $\mathbf E=E_0\hat x$. Si $\rho$ y $\varphi$ son las coordenadas cilíndricas usuales, para $\rho<a$ (dentro del cilindro) el potencial electrostático es cero. En la región $\rho>a$, el potencial electrostático es $V(\rho,\varphi)=-E_0\left(\rho-\dfrac{a^2}{\rho}\right)\cos\varphi$. La densidad superficial de carga $\sigma$ en la pared del cilindro es:

- [x] $\sigma=2\epsilon_0E_0\cos\varphi$
- [ ] $\sigma=2\epsilon_0E_0\sen\varphi$
- [ ] $\sigma=2\epsilon_0E_0\cos^2\varphi$
- [ ] $\sigma=0$, porque el cilindro conductor es un equipotencial
- [ ] $\sigma=2\epsilon_0E_0$

# pistas
1. En la superficie de un conductor, el campo eléctrico justo afuera es perpendicular a ella y vale $\sigma/\epsilon_0$.
2. La componente perpendicular a la pared del cilindro es la radial: $E_\rho=-\partial V/\partial\rho$.
3. Deriva primero y evalúa en $\rho=a$ después.

# errores
1. Cambia $\cos\varphi$ por $\sen\varphi$. La carga se acumula donde el campo externo choca de frente con el cilindro, en $\varphi=0$ y $\varphi=\pi$, no a los lados.
2. Con $\cos^2\varphi$ la carga sería positiva en toda la superficie, y el cilindro es neutro: un lado queda positivo y el otro negativo.
3. Que sea equipotencial no quita la carga superficial: justamente esa carga anula el campo dentro del conductor.
4. Es solo el valor máximo, en $\varphi=0$. La carga cambia con el ángulo, igual que la componente del campo externo perpendicular a la pared.

# solución
Dentro del conductor el campo es cero. La ley de Gauss en una caja muy fina que cruza la superficie da la carga a partir del campo justo afuera:

$$\sigma=\epsilon_0E_\rho\big|_{\rho=a}$$

**Campo radial.** Es menos la derivada del potencial respecto a $\rho$:

$$E_\rho=-\frac{\partial V}{\partial\rho}=E_0\cos\varphi\,\frac{\partial}{\partial\rho}\left(\rho-\frac{a^2}{\rho}\right)$$

La derivada de $-a^2/\rho$ es $+a^2/\rho^2$:

$$E_\rho=E_0\left(1+\frac{a^2}{\rho^2}\right)\cos\varphi$$

**En la superficie.** Con $\rho=a$, el paréntesis vale 2:

$$E_\rho\big|_{\rho=a}=2E_0\cos\varphi$$

**Densidad de carga.**

$$\sigma=2\epsilon_0E_0\cos\varphi$$

**Comprobación.** La carga total por unidad de longitud es proporcional a $\int_0^{2\pi}\cos\varphi\,\dd\varphi=0$: el cilindro sigue neutro. Es positiva en $\varphi=0$, el lado hacia donde el campo empuja las cargas positivas.
