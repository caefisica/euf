---
title: Flujo de energía por la tapa de un cilindro
topics: [maxwell]
paper: false
---
# pt
Em uma região no interior de um cilindro de raio $R$ e altura $h$ há um campo magnético dado por $\mathbf B=\alpha\hat\rho+\beta\hat z$ e um campo elétrico dado por $\mathbf E=\gamma\hat\rho+\delta\hat\varphi$, onde $\alpha$, $\beta$, $\gamma$ e $\delta$ são constantes. O eixo de simetria do cilindro está na direção $\hat z$. Qual é o valor absoluto da energia que atravessa a tampa superior do cilindro por unidade de tempo?

- [x] $\dfrac{\pi R^2\alpha\delta}{\mu_0}$
- [ ] $\dfrac{2\pi R^2\alpha\gamma}{\mu_0}$
- [ ] $\dfrac{2\pi R^2\beta\gamma}{\mu_0}$
- [ ] $\dfrac{4\pi R^2\alpha\gamma}{\mu_0}$
- [ ] $\dfrac{4\pi R^2\beta\delta}{\mu_0}$

# es
En una región dentro de un cilindro de radio $R$ y altura $h$ hay un campo magnético $\mathbf B=\alpha\hat\rho+\beta\hat z$ y un campo eléctrico $\mathbf E=\gamma\hat\rho+\delta\hat\varphi$, donde $\alpha$, $\beta$, $\gamma$ y $\delta$ son constantes. El eje de simetría del cilindro está en la dirección $\hat z$. ¿Cuál es el valor absoluto de la energía que atraviesa la tapa superior del cilindro por unidad de tiempo?

# pistas
1. La energía que cruza una superficie por unidad de tiempo y de área la da el vector de Poynting, $\mathbf S=\mathbf E\times\mathbf B/\mu_0$.
2. La normal de la tapa es $\hat z$. Solo cuenta la componente $z$ de $\mathbf S$.
3. Entre $\hat\rho$, $\hat\varphi$ y $\hat z$, ¿qué producto vectorial apunta a lo largo de $z$?

# errores

1. Multiplica $\alpha$ y $\gamma$, las dos componentes radiales. Son paralelas, y su producto vectorial es cero.
2. El producto $\beta\gamma$ viene de $\hat\rho\times\hat z$, que apunta en $\hat\varphi$. Esa energía gira alrededor del eje y no atraviesa la tapa.
3. También usa $\alpha\gamma$, el producto de dos componentes paralelas, que no transportan energía.
4. El producto $\beta\delta$ viene de $\hat\varphi\times\hat z$, que es radial. Esa energía atraviesa la pared lateral, no la tapa.

# solución
El vector de Poynting $\mathbf S=\frac{1}{\mu_0}\mathbf E\times\mathbf B$ da la energía que cruza una superficie por unidad de área y de tiempo. La normal de la tapa es $\hat z$, así que solo cuenta la componente $S_z$.

**El producto vectorial.** Multiplicamos componente por componente, con $\hat\varphi\times\hat\rho=-\hat z$, $\hat\rho\times\hat z=-\hat\varphi$, $\hat\varphi\times\hat z=\hat\rho$ y $\hat\rho\times\hat\rho=0$:

$$\begin{aligned}&(\gamma\hat\rho+\delta\hat\varphi)\times(\alpha\hat\rho+\beta\hat z)\\&\quad=-\alpha\delta\,\hat z-\beta\gamma\,\hat\varphi+\beta\delta\,\hat\rho\end{aligned}$$

Solo el primer término apunta a lo largo del eje:

$$S_z=-\frac{\alpha\delta}{\mu_0}$$

**La potencia.** Este valor es el mismo en toda la tapa. La integral de $\mathbf S\cdot\hat z$ es entonces $S_z$ por el área $\pi R^2$:

$$\left|\frac{\dd U}{\dd t}\right|=|S_z|\,\pi R^2=\frac{\pi R^2\alpha\delta}{\mu_0}$$

La igualdad supone $\alpha\delta>0$. En ese caso la energía cruza la tapa en el sentido $-\hat z$.

**Comprobación.** $\delta$ es un campo eléctrico y $\alpha$ uno magnético, así que $\alpha\delta/\mu_0$ está en $\mathrm{W/m^2}$. Por un área da una potencia. La altura $h$ no aparece, porque la tapa no depende de ella.

**Error común.** Usar $\alpha\gamma$, las dos componentes radiales. Son paralelas, y su producto vectorial es cero.
