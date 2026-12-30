---
title: Partícula en un potencial central proporcional a −1/r⁴
topics: [gravitacion]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação de uma força $\mathbf F(r)$, cuja energia potencial associada é dada por

$$U(r)=-\frac14\frac{k}{r^4},$$

onde $k$ é uma constante positiva e $r$ é a distância à origem do sistema de coordenadas.

Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. $\nabla\times\mathbf F=0$ e $\mathbf F(r)=-(k/r^3)\hat{\mathbf r}$.
II. Para uma órbita circular de raio $R$, a frequência angular do movimento da partícula é $\omega_c=\sqrt{2k/(mR^6)}$.
III. A energia total da partícula e o momento angular $\mathbf L$ da partícula são constantes do movimento.

- [x] Apenas a afirmação III está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas as afirmações I e III estão corretas.
- [ ] Apenas as afirmações II e III estão corretas.

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción de una fuerza $\mathbf F(r)$ cuya energía potencial asociada es

$$U(r)=-\frac14\frac{k}{r^4},$$

donde $k$ es una constante positiva y $r$ es la distancia al origen del sistema de coordenadas.

Analiza las tres afirmaciones sobre este sistema y elige la alternativa correcta.

I. $\nabla\times\mathbf F=0$ y $\mathbf F(r)=-(k/r^3)\hat{\mathbf r}$.
II. En una órbita circular de radio $R$, la frecuencia angular del movimiento de la partícula es $\omega_c=\sqrt{2k/(mR^6)}$.
III. La energía total de la partícula y el momento angular $\mathbf L$ de la partícula son constantes del movimiento.

- [x] Solo la afirmación III es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y III son correctas.
- [ ] Solo las afirmaciones II y III son correctas.

# pistas
1. Halla la fuerza con $\mathbf F=-\dfrac{\dd U}{\dd r}\hat{\mathbf r}$. Fíjate en el exponente. Una afirmación con dos partes exige que las dos sean ciertas.
2. En la órbita circular, la fuerza es la centrípeta: $F(R)=m\omega_c^2R$.
3. ¿Qué torque hace una fuerza que siempre apunta al origen?

# errores

1. La I es falsa: el rotacional es cero, pero al derivar $U$ sale $-\frac k{r^5}$, no $-\frac k{r^3}$. Y la III es verdadera.
2. La II es falsa: de $\frac k{R^5}=m\omega_c^2R$ sale $\omega_c=\sqrt{\frac k{mR^6}}$, sin el $2$. Y la III es verdadera.
3. La I es falsa por su segunda mitad: la fuerza es $-\frac k{r^5}$, no $-\frac k{r^3}$.
4. La II es falsa: la frecuencia es $\sqrt{\frac k{mR^6}}$, sin el $2$.

# solución
**La fuerza.** El potencial solo depende de $r$, así que la fuerza es radial. Se deriva $r^{-4}$, que da $-4r^{-5}$:

$$\frac{\dd U}{\dd r}=-\frac k4\left(-\frac4{r^5}\right)=\frac k{r^5}$$

$$\mathbf F=-\frac{\dd U}{\dd r}\,\hat{\mathbf r}=-\frac k{r^5}\,\hat{\mathbf r}$$

**Afirmación I: falsa.** El rotacional sí es cero, porque $\mathbf F=-\nabla U$ y el rotacional de un gradiente siempre es cero. Pero la fuerza va como $1/r^5$, no como $1/r^3$.

**Afirmación II: falsa.** En una órbita circular, la fuerza de atracción es la fuerza centrípeta:

$$\frac k{R^5}=m\omega_c^2R\quad\Rightarrow\quad\omega_c=\sqrt{\frac k{mR^6}}$$

El factor 2 de la afirmación sobra.

**Afirmación III: verdadera.** La fuerza viene de un potencial que no depende del tiempo, y la energía total se conserva. También es central, paralela a $\mathbf r$, así que su torque respecto del origen es cero:

$$\frac{\dd\mathbf L}{\dd t}=\mathbf r\times\mathbf F=0$$

$\mathbf L$ es constante. Solo III es correcta.

**Comprobación.** De $U=-\frac14\frac k{r^4}$, las unidades de $k$ son energía por longitud a la cuarta. Entonces $k/r^5$ es energía entre longitud, que es una fuerza. En cambio $k/r^3$ es energía por longitud, y I se descarta sin derivar.

**Error común.** Aceptar I porque su primera mitad es cierta. Una afirmación con dos partes solo es verdadera si lo son las dos.
