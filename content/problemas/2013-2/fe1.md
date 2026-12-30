---
title: Átomos magnéticos con tres orientaciones
topics: [ensembles]
---

# pt

Um determinado material magnético é composto por $N$ átomos magnéticos não-interagentes, cujos momentos magnéticos $\boldsymbol\mu$ podem apontar em três direções possíveis, conforme mostra a figura abaixo: $\boldsymbol\mu_0=\mu\hat{\mathbf y}$, $\boldsymbol\mu_1=\mu\hat{\mathbf x}$ e $\boldsymbol\mu_2=-\mu\hat{\mathbf x}$. O sistema encontra-se em equilíbrio térmico a temperatura $T$ e na presença de um campo magnético uniforme orientado ao longo da direção $y$, $\mathbf H=H\hat{\mathbf y}$, de modo que os níveis de energia correspondentes a um único átomo são $\epsilon_0=-\mu H$, $\epsilon_1=0$ e $\epsilon_2=0$.

![Eixos x e y. O momento μ0 aponta para +y, μ1 para +x e μ2 para −x. O campo H aponta para +y](fe1-momentos.svg)

(a) Obtenha a função de partição canônica $z$ de um átomo, a função de partição canônica $Z$ do sistema e a energia livre de Helmholtz $f$ por átomo.

(b) Determine a energia média $u=\langle\epsilon_n\rangle$ e a entropia $s$ por átomo.

(c) Obtenha a magnetização por átomo $\mathbf m=m_x\hat{\mathbf x}+m_y\hat{\mathbf y}=\langle\boldsymbol\mu_n\rangle$.

(d) Verifique que a susceptibilidade isotérmica $\chi_T=(\partial m_y/\partial H)_T$ a campo nulo obedece à lei de Curie, $\chi_T\propto1/T$.

# es

Un material magnético está formado por $N$ átomos magnéticos que no interactúan, cuyos momentos magnéticos $\boldsymbol\mu$ pueden apuntar en tres direcciones posibles, como muestra la figura: $\boldsymbol\mu_0=\mu\hat{\mathbf y}$, $\boldsymbol\mu_1=\mu\hat{\mathbf x}$ y $\boldsymbol\mu_2=-\mu\hat{\mathbf x}$. El sistema está en equilibrio térmico a temperatura $T$ y en presencia de un campo magnético uniforme orientado a lo largo de la dirección $y$, $\mathbf H=H\hat{\mathbf y}$, de modo que los niveles de energía correspondientes a un solo átomo son $\epsilon_0=-\mu H$, $\epsilon_1=0$ y $\epsilon_2=0$.

![Ejes x e y. El momento μ0 apunta hacia +y, μ1 hacia +x y μ2 hacia −x. El campo H apunta hacia +y](fe1-momentos.svg)

(a) Obtén la función de partición canónica $z$ de un átomo, la función de partición canónica $Z$ del sistema y la energía libre de Helmholtz $f$ por átomo.

(b) Determina la energía media $u=\langle\epsilon_n\rangle$ y la entropía $s$ por átomo.

(c) Obtén la magnetización por átomo $\mathbf m=m_x\hat{\mathbf x}+m_y\hat{\mathbf y}=\langle\boldsymbol\mu_n\rangle$.

(d) Verifica que la susceptibilidad isotérmica $\chi_T=(\partial m_y/\partial H)_T$ a campo nulo obedece la ley de Curie, $\chi_T\propto1/T$.

# pistas

(a) Suma $e^{-\beta\epsilon_n}$ sobre los tres estados. Los átomos son independientes.

(b) $u=\sum_n\epsilon_np_n$, y la entropía sale de $f=u-Ts$.

(c) Pondera cada momento con su probabilidad. Los estados 1 y 2 tienen la misma.

(d) Deriva $m_y$ respecto a $H$ y evalúa en $H=0$.

# resultados

Con $\beta=1/k_BT$:

(a) Las tres funciones son:

- $z=2+e^{\beta\mu H}$
- $Z=z^N$
- $f=-k_BT\ln\big(2+e^{\beta\mu H}\big)$

(b) Por átomo:

- $u=-\dfrac{\mu H\,e^{\beta\mu H}}{2+e^{\beta\mu H}}$
- $s=k_B\ln\big(2+e^{\beta\mu H}\big)\allowbreak-\dfrac{\mu H}T\,\dfrac{e^{\beta\mu H}}{2+e^{\beta\mu H}}$

(c) $\mathbf m=\dfrac{\mu\,e^{\beta\mu H}}{2+e^{\beta\mu H}}\,\hat{\mathbf y}$

(d) $\chi_T=\dfrac{2\mu^2}{9k_BT}$

# solución

(a) **Un átomo.** Con $\beta=1/k_BT$, la suma sobre los tres estados es:

$$z=e^{\beta\mu H}+1+1=2+e^{\beta\mu H}$$

**El sistema.** Los átomos no interactúan y ocupan posiciones fijas del material, así que son distinguibles:

$$Z=z^N=\big(2+e^{\beta\mu H}\big)^N$$

**Energía libre por átomo.**

$$f=-\frac{k_BT}N\ln Z=-k_BT\ln\big(2+e^{\beta\mu H}\big)$$

(b) **Energía media.** Solo el estado 0 tiene energía distinta de cero:

$$u=\sum_n\epsilon_n\frac{e^{-\beta\epsilon_n}}z=-\frac{\mu H\,e^{\beta\mu H}}{2+e^{\beta\mu H}}$$

**Entropía.** De $f=u-Ts$, $s=(u-f)/T$:

$$s=k_B\ln\big(2+e^{\beta\mu H}\big)-\frac{\mu H}T\,\frac{e^{\beta\mu H}}{2+e^{\beta\mu H}}$$

**Comprobación.** Con $\mu H\ll k_BT$, $s\to k_B\ln3$: los tres estados son igual de probables. Con $\mu H\gg k_BT$, $s\to0$: todos los momentos siguen al campo.

(c) **Componente $x$.** Los estados 1 y 2 tienen la misma probabilidad, $1/z$, y momentos opuestos:

$$m_x=\frac{\mu-\mu}z=0$$

**Componente $y$.** Solo aporta el estado 0:

$$m_y=\frac{\mu\,e^{\beta\mu H}}{2+e^{\beta\mu H}}$$

Se obtiene lo mismo con $m_y=-(\partial f/\partial H)_T$.

(d) **Derivada.** Con $w=e^{\beta\mu H}$, $\partial w/\partial H=\beta\mu w$:

$$\chi_T=\mu\,\frac{(2+w)-w}{(2+w)^2}\,\beta\mu w=\frac{2\beta\mu^2w}{(2+w)^2}$$

**Campo nulo.** $w=1$:

$$\chi_T=\frac{2\mu^2}{9k_BT}\propto\frac1T$$

La magnetización a campo nulo no es cero, sino $m_y=\mu/3$, porque ningún estado apunta hacia $-y$.
