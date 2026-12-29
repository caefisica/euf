---
title: Energía que cruza la tapa de un cilindro
topics: [maxwell]
paper: false
---
# pt
Em uma região no interior de um cilindro de raio $R$ e altura $h$ há um campo elétrico dado por $\mathbf E=\alpha\hat\rho+\beta\hat z$ e um campo magnético dado por $\mathbf B=\gamma\hat\varphi+\delta\hat z$, onde $\alpha$, $\beta$, $\gamma$ e $\delta$ são constantes. O eixo de simetria do cilindro está na direção $\hat z$. Qual é o valor absoluto da energia que atravessa a tampa superior do cilindro por unidade de tempo?

- [x] $\dfrac{\pi R^2\alpha\gamma}{\mu_0}$
- [ ] $\dfrac{2\pi R^2\beta\delta}{\mu_0}$
- [ ] $\dfrac{4\pi R^2\alpha\delta}{\gamma\beta\mu_0}$
- [ ] $\dfrac{R^2}{4\pi\alpha\gamma\mu_0}$
- [ ] $\dfrac{R^2}{2\pi\beta\delta\mu_0}$

# es
En una región dentro de un cilindro de radio $R$ y altura $h$ hay un campo eléctrico $\mathbf E=\alpha\hat\rho+\beta\hat z$ y un campo magnético $\mathbf B=\gamma\hat\varphi+\delta\hat z$, donde $\alpha$, $\beta$, $\gamma$ y $\delta$ son constantes. El eje de simetría del cilindro está en la dirección $\hat z$. ¿Cuál es el valor absoluto de la energía que atraviesa la tapa superior del cilindro por unidad de tiempo?

# pistas
1. La energía que cruza una superficie por unidad de tiempo y de área la da el vector de Poynting, $\mathbf S=\mathbf E\times\mathbf B/\mu_0$.
2. La normal de la tapa es $\hat z$. Solo cuenta la componente $z$ de $\mathbf S$.
3. Entre $\hat\rho$, $\hat\varphi$ y $\hat z$, ¿qué producto vectorial apunta a lo largo de $z$?

# errores

1. Multiplica $\beta$ y $\delta$, las dos componentes en $\hat z$. Son paralelas, y su producto vectorial es cero.
2. El producto $\alpha\delta$ viene de $\hat\rho\times\hat z$, que apunta en $\hat\varphi$ y no atraviesa la tapa. Además, dividir entre $\gamma\beta$ estropea las unidades.
3. Pone los campos en el denominador. Con campos más intensos pasaría menos energía, y ocurre lo contrario.
4. Pone los campos en el denominador y, además, usa $\beta$ y $\delta$, que son paralelas y no transportan energía.

# solución
El vector de Poynting $\mathbf S=\frac{1}{\mu_0}\mathbf E\times\mathbf B$ da la energía que cruza una superficie por unidad de área y de tiempo. La normal de la tapa es $\hat z$, así que solo cuenta la componente $S_z$.

**El producto vectorial.** Multiplicamos componente por componente, con $\hat\rho\times\hat\varphi=\hat z$, $\hat\rho\times\hat z=-\hat\varphi$, $\hat z\times\hat\varphi=-\hat\rho$ y $\hat z\times\hat z=0$:

$$(\alpha\hat\rho+\beta\hat z)\times(\gamma\hat\varphi+\delta\hat z)=\alpha\gamma\,\hat z-\alpha\delta\,\hat\varphi-\beta\gamma\,\hat\rho$$

Solo el primer término apunta a lo largo del eje:

$$S_z=\frac{\alpha\gamma}{\mu_0}$$

**La potencia.** Este valor es el mismo en toda la tapa. La integral de $\mathbf S\cdot\hat z$ es entonces $S_z$ por el área $\pi R^2$:

$$\left|\frac{\dd U}{\dd t}\right|=S_z\,\pi R^2=\frac{\pi R^2\alpha\gamma}{\mu_0}$$

La igualdad supone $\alpha\gamma>0$. Si no, va $|\alpha\gamma|$.

**Comprobación.** $\alpha$ es un campo eléctrico y $\gamma$ uno magnético, así que $\alpha\gamma/\mu_0$ está en $\mathrm{W/m^2}$. Por un área da una potencia. La altura $h$ no aparece, porque la tapa no depende de ella.

**Error común.** Multiplicar las componentes $z$, $\beta$ y $\delta$, porque la tapa mira hacia $z$. Son paralelas, y su producto vectorial es cero.
