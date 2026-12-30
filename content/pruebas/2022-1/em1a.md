---
title: Capacitor con carga entre placas a V₀ y 2V₀
topics: [electrostatica, materiales]
paper: true
---
# pt
Um capacitor de placas paralelas é preenchido por um dielétrico com permissividade elétrica $\epsilon$. A distribuição de carga elétrica no espaço entre as placas é dada por $\rho(z)=\rho_0e^{-2\alpha z}$, onde $z$ é a direção perpendicular às placas e $\rho_0$ e $\alpha$ são constantes. A placa localizada em $z=0$ possui um potencial $V=V_0$, enquanto a placa localizada em $z=d$ possui um potencial $V=2V_0$, onde $V_0$ é constante. Considerando os efeitos de borda desprezíveis, qual é o potencial elétrico $V(z)$ no interior do capacitor?

- [x] $V(z)=V_0\left(1+\dfrac zd\right)$ $+\dfrac{\rho_0}{4\epsilon\alpha^2}\left(1-e^{-2\alpha z}\right)$ $-\dfrac zd\,\dfrac{\rho_0}{4\epsilon\alpha^2}\left(1-e^{-2\alpha d}\right)$
- [ ] $V(z)=V_0+V_0\dfrac{\ln(1+z/d)}{\ln2}$ $+\dfrac{\rho_0}{4\epsilon\alpha^2}\left(1-e^{-2\alpha z}\right)$ $-\dfrac zd\,\dfrac{\rho_0}{4\epsilon\alpha^2}\left(1-e^{-2\alpha d}\right)$
- [ ] $V(z)=V_0\left(1+\dfrac zd\right)$ $+\dfrac{\rho_0}{4\epsilon\alpha^2}\left(1-e^{-2\alpha z}\right)$
- [ ] $V(z)=V_0+V_0\dfrac{\ln(1+z/d)}{\ln2}$ $+\dfrac{\rho_0}{4\epsilon\alpha^2}\left(1-e^{-2\alpha z}\right)$
- [ ] $V(z)=V_0\left(1+\dfrac zd\right)$

# es
Un capacitor de placas paralelas está lleno de un dieléctrico con permitividad eléctrica $\epsilon$. La distribución de carga eléctrica en el espacio entre las placas es $\rho(z)=\rho_0e^{-2\alpha z}$, donde $z$ es la dirección perpendicular a las placas, y $\rho_0$ y $\alpha$ son constantes. La placa ubicada en $z=0$ tiene un potencial $V=V_0$, y la placa ubicada en $z=d$ tiene un potencial $V=2V_0$, donde $V_0$ es constante. Si se desprecian los efectos de borde, ¿cuál es el potencial eléctrico $V(z)$ en el interior del capacitor?

# pistas
1. Sin efectos de borde, $V$ solo depende de $z$. ¿Qué ecuación une el potencial con la densidad de carga?
2. La ecuación de Poisson queda $\dfrac{\dd^2V}{\dd z^2}=-\dfrac{\rho(z)}{\epsilon}$. Integra dos veces y conserva las dos constantes.
3. Las constantes salen de los potenciales de las placas, en $z=0$ y en $z=d$.

# errores

1. Cumple los valores en las dos placas, pero no la ecuación de Poisson. La segunda derivada del logaritmo no es cero y equivale a una carga que no existe.
2. Incluye la carga, pero no vuelve a ajustar la placa $z=d$: allí el potencial no da $2V_0$.
3. Tiene dos errores: el logaritmo equivale a una carga que no existe, y en $z=d$ el potencial no da $2V_0$.
4. Es el potencial sin carga entre las placas. Falta el efecto de $\rho(z)$.

# solución
Sin efectos de borde el potencial solo depende de $z$. La ley de Gauss para el campo $\vec E=-\nabla V$ dentro de un material de permitividad $\epsilon$ es la ecuación de Poisson, $\nabla^2V=-\rho/\epsilon$. En una dimensión queda

$$\frac{\dd^2V}{\dd z^2}=-\frac{\rho_0}{\epsilon}\,e^{-2\alpha z}$$

**Primera integral.** La primitiva de $e^{-2\alpha z}$ es $-e^{-2\alpha z}/2\alpha$. Los dos signos menos se cancelan y aparece una constante $A$:

$$\frac{\dd V}{\dd z}=\frac{\rho_0}{2\epsilon\alpha}\,e^{-2\alpha z}+A$$

**Segunda integral.** Se integra otra vez, con otra constante $B$:

$$V(z)=-\frac{\rho_0}{4\epsilon\alpha^2}\,e^{-2\alpha z}+Az+B$$

Para escribir menos, llamamos $K=\dfrac{\rho_0}{4\epsilon\alpha^2}$. Las constantes $A$ y $B$ salen de los potenciales de las placas.

**Placa en $z=0$.** Allí $e^0=1$ y $V(0)=V_0$:

$$-K+B=V_0\quad\Rightarrow\quad B=V_0+K$$

Al reemplazar $B$,

$$V(z)=V_0+K\left(1-e^{-2\alpha z}\right)+Az$$

**Placa en $z=d$.** Allí $V(d)=2V_0$:

$$V_0+K\left(1-e^{-2\alpha d}\right)+Ad=2V_0$$

Se despeja $A$:

$$A=\frac{V_0}{d}-\frac Kd\left(1-e^{-2\alpha d}\right)$$

**Resultado.** Se reemplaza $A$ y se juntan los términos $V_0+\dfrac zdV_0$:

$$\begin{aligned}V(z)={}&V_0\left(1+\dfrac zd\right)+K\left(1-e^{-2\alpha z}\right)\\&-\frac zd\,K\left(1-e^{-2\alpha d}\right)\end{aligned}$$

Con $K=\rho_0/4\epsilon\alpha^2$ es la alternativa correcta.

**Comprobación.** En $z=0$ los dos paréntesis con $K$ no aportan nada, y en $z=d$ se cancelan entre sí. Quedan $V(0)=V_0$ y $V(d)=2V_0$. Si $\alpha\to0$, los términos con $K$ tienden a $\rho_0z(d-z)/2\epsilon$, el resultado para una densidad uniforme.

**Error común.** Sumar el término de la carga y no volver a ajustar $V(d)$. Sin el último término, la placa en $z=d$ no queda al potencial pedido. Un logaritmo tampoco sirve: su segunda derivada no es cero, y agregaría una carga que no existe.
