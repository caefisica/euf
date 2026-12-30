---
title: Vibración de los enlaces simple y doble del carbono
topics: [moleculas]
paper: false
---
# pt
Os hidrocarbonetos são compostos formados de carbono e hidrogênio nos quais os carbonos podem apresentar ligações simples e duplas entre si como indicado na figura abaixo. Considere um modelo em que cada ligação carbono-carbono tenha seus estados vibracionais associados a uma constante de força restauradora $k$ e que a massa do carbono é $12m_H$, onde $m_H$ é a massa de um átomo de hidrogênio.

![Acima, a molécula com ligação simples: dois carbonos unidos por um traço, cada um com três hidrogênios. Seu modelo são duas massas m unidas por uma mola k. Abaixo, a molécula com ligação dupla: dois carbonos unidos por dois traços, cada um com dois hidrogênios. Seu modelo são duas massas m' unidas por duas molas k em paralelo.](enlaces.svg)

Considere as diferenças de energia vibracional $\Delta E$ entre o primeiro estado excitado e o estado fundamental. A razão entre as diferenças $\Delta E$(dupla)/$\Delta E$(simples) é:

- [x] $\sqrt{\dfrac{15}{7}}$
- [ ] $\sqrt2$
- [ ] $\sqrt{\dfrac{15}{28}}$
- [ ] $\dfrac{\sqrt2}{2}$
- [ ] $\sqrt{\dfrac{7}{15}}$

# es
Los hidrocarburos son compuestos de carbono e hidrógeno en los que los carbonos pueden tener enlaces simples y dobles entre sí, como indica la figura. Considera un modelo en que cada enlace carbono-carbono tiene sus estados vibracionales asociados a una constante de fuerza restauradora $k$, y en que la masa del carbono es $12m_H$, donde $m_H$ es la masa de un átomo de hidrógeno.

![Arriba, la molécula con enlace simple: dos carbonos unidos por un trazo, cada uno con tres hidrógenos. Su modelo son dos masas m unidas por un resorte k. Abajo, la molécula con enlace doble: dos carbonos unidos por dos trazos, cada uno con dos hidrógenos. Su modelo son dos masas m' unidas por dos resortes k en paralelo.](enlaces.svg)

Considera las diferencias de energía vibracional $\Delta E$ entre el primer estado excitado y el estado fundamental. La razón entre las diferencias $\Delta E$(doble)/$\Delta E$(simple) es:

# pistas
1. Los niveles de un oscilador armónico están separados por $\hbar\omega$, así que basta la razón de las frecuencias.
2. Cada masa del modelo es un carbono con sus hidrógenos. Cuéntalos en la figura: no son los mismos en las dos moléculas.
3. Dos cuerpos unidos por un resorte oscilan con $\omega=\sqrt{K/\mu}$, donde $\mu$ es la masa reducida. Dos resortes en paralelo suman sus constantes.

# errores

1. Olvida los hidrógenos. Cada masa es $15m_H$ con enlace simple y $14m_H$ con enlace doble.
2. Combina los dos resortes en serie, con constante $\frac k2$. Están en paralelo, y la constante es $2k$.
3. Es menor que $1$, como si el enlace doble vibrara más despacio. Tiene el doble de constante y menos masa, así que vibra más rápido. También olvida los hidrógenos.
4. Es la razón invertida, $\Delta E$(simple)/$\Delta E$(doble).

# solución
**La frecuencia.** En el oscilador armónico los niveles están separados por $\Delta E=\hbar\omega$. La razón que se pide es la razón de las frecuencias. Dos masas iguales $M$ unidas por un resorte de constante $K$ oscilan como una sola partícula con la masa reducida:

$$\mu=\frac{M\cdot M}{M+M}=\frac M2$$

$$\omega=\sqrt{\frac K\mu}=\sqrt{\frac{2K}M}$$

**Enlace simple.** Cada masa es un grupo $\mathrm{CH_3}$, y hay un resorte:

$$m=12m_H+3m_H=15m_H,\qquad K=k$$

**Enlace doble.** Cada masa es un grupo $\mathrm{CH_2}$. Los dos resortes están en paralelo: se estiran lo mismo y sus fuerzas se suman.

$$m'=12m_H+2m_H=14m_H,\qquad K=2k$$

**La razón.** Se dividen las dos frecuencias:

$$\frac{\Delta E_{doble}}{\Delta E_{simple}}=\sqrt{\frac{2(2k)}{14m_H}\cdot\frac{15m_H}{2k}}=\sqrt{\frac{30}{14}}=\sqrt{\frac{15}7}$$

**Comprobación.** El valor es $1{,}46$, un poco mayor que $\sqrt2\approx1{,}41$. El resorte doble aporta $\sqrt2$, y la masa un poco menor sube la frecuencia algo más.

**Error común.** Responder $\sqrt2$. Olvida que las dos moléculas tienen distinto número de hidrógenos.
