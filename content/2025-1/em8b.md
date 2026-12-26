---
title: Fuerza de la luz sobre una placa que refleja el 60%
topics: [ondas]
paper: true
---
# pt
Radiação eletromagnética monocromática, de intensidade uniforme, incide perpendicularmente sobre uma placa metálica polida de formato circular e de área $A=\pi R^2$. A placa reflete 60% da intensidade da radiação incidente e absorve o restante na superfície. Os campos elétrico e magnético da radiação incidente são dados, respectivamente, pelas partes reais das seguintes expressões: $\mathbf E(z,t)=E_0e^{-i(\omega t-kz)}\,\hat x$ e $\mathbf B(z,t)=(E_0/c)e^{-i(\omega t-kz)}\,\hat y$. Qual é a força que a radiação exerce sobre a placa metálica?

- [x] $\mathbf F_{\mathrm{rad}}=0{,}8\,\dfrac{E_0^2}{\mu_0c^2}(\pi R^2)\,\hat z$
- [ ] $\mathbf F_{\mathrm{rad}}=0{,}7\,\dfrac{E_0^2}{\mu_0c^2}(\pi R^2)\,\hat z$
- [ ] $\mathbf F_{\mathrm{rad}}=0{,}5\,\dfrac{E_0^2}{\mu_0c^2}(\pi R^2)\,\hat z$
- [ ] $\mathbf F_{\mathrm{rad}}=0{,}4\,\dfrac{E_0^2}{\mu_0c^2}(\pi R^2)\,\hat z$
- [ ] $\mathbf F_{\mathrm{rad}}=0{,}2\,\dfrac{E_0^2}{\mu_0c^2}(\pi R^2)\,\hat z$

# es
Una radiación electromagnética monocromática, de intensidad uniforme, incide perpendicularmente sobre una placa metálica pulida de forma circular y de área $A=\pi R^2$. La placa refleja el 60% de la intensidad de la radiación incidente y absorbe el resto en la superficie. Los campos eléctrico y magnético de la radiación incidente están dados, respectivamente, por las partes reales de las siguientes expresiones: $\mathbf E(z,t)=E_0e^{-i(\omega t-kz)}\,\hat x$ y $\mathbf B(z,t)=(E_0/c)e^{-i(\omega t-kz)}\,\hat y$. ¿Qué fuerza ejerce la radiación sobre la placa metálica?

# pistas
1. La intensidad es el promedio temporal del vector de Poynting. El promedio de $\cos^2$ es $1/2$.
2. Una onda de intensidad $I$ lleva momento $I/c$ por unidad de área y de tiempo.
3. La parte absorbida entrega su momento una vez. La parte reflejada lo entrega dos veces, porque la luz invierte su dirección.

# solución
La intensidad de la onda incidente es el promedio del vector de Poynting:

$$I=\frac{1}{\mu_0}\mean{EB}=\frac{E_0^2}{\mu_0c}\,\mean{\cos^2(\omega t-kz)}=\frac{E_0^2}{2\mu_0c}$$

La luz que llega aporta una presión $I/c$. La que se refleja sale en sentido contrario y suma otra fracción $0{,}6$ de lo mismo:

$$P=(1+0{,}6)\frac Ic=1{,}6\cdot\frac{E_0^2}{2\mu_0c^2}=0{,}8\,\frac{E_0^2}{\mu_0c^2}$$

La fuerza empuja en el sentido en que viaja la onda, $+\hat z$:

$$\mathbf F_{\mathrm{rad}}=0{,}8\,\frac{E_0^2}{\mu_0c^2}(\pi R^2)\,\hat z$$

**Comprobación.** Con absorción total el factor sería $0{,}5$ y con reflexión total sería $1$. Como la placa refleja más de la mitad de la luz, el factor está entre los dos y más cerca de $1$.
