---
title: Diseño de un experimento de efecto Compton
topics: [cuantos]
---

# pt

Um experimento de efeito Compton, como ilustrado na figura abaixo, foi planejado para ser executado no Laboratório Nacional de Luz Síncrotron (LNLS), cujo espectro de emissão é mostrado abaixo à direita.

![Raios X chegam a um alvo de grafite, C. Os raios espalhados a 0°, 45°, 90° e 135° passam por fendas de chumbo, Pb, são difratados por um cristal de silício, Si, e chegam a um detector](fm1-montaje.svg)

![Fluxo de fótons em unidades arbitrárias em função da energia, em escalas logarítmicas. A curva cai perto de 10 keV, onde vale 2 × 10¹¹](fm1-flujo.svg)

Foi escolhida a energia de 10 keV para realizar o experimento. Para essa energia:

(a) estime o fluxo de fótons do feixe escolhido, nas unidades do gráfico abaixo.

(b) determine o comprimento de onda desse feixe de fótons.

(c) Fendas em um anteparo de chumbo (Pb) foram colocadas na frente do feixe de raios X espalhados pelo alvo de grafite, a fim de selecionar o ângulo $\theta$. Abaixo são fornecidas as seções de choque do Pb como função da energia para os processos de espalhamento ($\sigma_S$), de efeito fotoelétrico ($\sigma_{PE}$) e de produção de pares ($\sigma_{PR}$), bem como o valor total ($\sigma$).

![Seções de choque por átomo do chumbo de 10⁴ a 10⁸ eV. σPE domina em baixa energia, σS no meio e σPR em alta energia](fm1-secciones.svg)

Na energia escolhida para o experimento, qual processo de absorção do feixe pelo chumbo tem a maior contribuição na atenuação?

(d) Para que valores aproximados de energia os efeitos de espalhamento predominam sobre os outros processos de absorção no chumbo?

(e) Estime a espessura do anteparo de chumbo para que ele atenue a intensidade do feixe incidente de um fator igual a $e^{-3}$. Para esse cálculo considere que o chumbo possui uma densidade aproximada de $3\times10^{22}$ átomos/cm³.

(f) Um monocristal de silício com distância interplanar de aproximadamente 0,31 nm é escolhido como espectrômetro do experimento. Determine o menor ângulo que o feixe espalhado pelo alvo de grafite deve fazer com a superfície do monocristal para que o feixe seja difratado em direção ao detetor.

# es

Se planificó un experimento de efecto Compton, como el de la figura, para realizarlo en el Laboratorio Nacional de Luz Sincrotrón (LNLS) de Brasil, cuyo espectro de emisión se muestra en la gráfica.

![Rayos X llegan a un blanco de grafito, C. Los rayos dispersados a 0°, 45°, 90° y 135° pasan por rendijas de plomo, Pb, se difractan en un cristal de silicio, Si, y llegan a un detector](fm1-montaje.svg)

![Flujo de fotones en unidades arbitrarias en función de la energía, en escalas logarítmicas. La curva cae cerca de 10 keV, donde vale 2 × 10¹¹](fm1-flujo.svg)

Se eligió la energía de 10 keV para realizar el experimento. Para esa energía:

(a) estima el flujo de fotones del haz elegido, en las unidades de la gráfica.

(b) determina la longitud de onda de ese haz de fotones.

(c) Se colocaron rendijas en una pantalla de plomo (Pb) frente al haz de rayos X dispersados por el blanco de grafito, para seleccionar el ángulo $\theta$. La gráfica muestra las secciones eficaces del Pb en función de la energía para los procesos de dispersión ($\sigma_S$), de efecto fotoeléctrico ($\sigma_{PE}$) y de producción de pares ($\sigma_{PR}$), y el valor total ($\sigma$).

![Secciones eficaces por átomo del plomo de 10⁴ a 10⁸ eV. σPE domina a baja energía, σS en el medio y σPR a alta energía](fm1-secciones.svg)

En la energía elegida para el experimento, ¿qué proceso de absorción del haz por el plomo contribuye más a la atenuación?

(d) ¿Para qué valores aproximados de energía los efectos de dispersión predominan sobre los otros procesos de absorción en el plomo?

(e) Estima el espesor de la pantalla de plomo para que atenúe la intensidad del haz incidente en un factor igual a $e^{-3}$. Para este cálculo considera que el plomo tiene una densidad aproximada de $3\times10^{22}$ átomos/cm³.

(f) Se elige un monocristal de silicio con distancia interplanar de aproximadamente 0,31 nm como espectrómetro del experimento. Determina el menor ángulo que el haz dispersado por el blanco de grafito debe formar con la superficie del monocristal para que el haz se difracte hacia el detector.

# pistas

(a) La escala es logarítmica: las marcas entre $10^{11}$ y $10^{12}$ son $2\times10^{11}$, $3\times10^{11}$…

(b) $\lambda=hc/E$, con $hc\approx1240$ eV·nm.

(c) Compara las curvas en $10^4$ eV, el borde izquierdo de la gráfica.

(d) Busca dónde $\sigma_S$ cruza a $\sigma_{PE}$ y dónde cruza a $\sigma_{PR}$.

(e) $I=I_0e^{-n\sigma x}$, con $n$ la densidad de átomos.

(f) Condición de Bragg, $2d\sin\varphi=n\lambda'$. ¿Con qué orden y con qué ángulo de dispersión $\varphi$ es menor?

# resultados

(a) Unos $2\times10^{11}$ fotones, en las unidades arbitrarias de la gráfica

(b) $\lambda\approx0{,}124$ nm

(c) El efecto fotoeléctrico

(d) Entre unos 0,5 MeV y 3 MeV

(e) $x\approx2{,}5\times10^{-3}$ cm, unos 25 μm

(f) $\varphi\approx11{,}5°$, con $\sin\varphi\approx0{,}20$

# solución

(a) **Lectura.** 10 keV corta la curva un poco por encima de $10^{11}$, cerca de la primera marca: unos $2\times10^{11}$. La curva cae muy rápido ahí, así que cualquier valor entre $1{,}5$ y $3\times10^{11}$ es razonable.

(b) **Longitud de onda.**

$$\lambda=\frac{hc}E=\frac{1240\text{ eV·nm}}{10^4\text{ eV}}=0{,}124\text{ nm}$$

(c) **Lectura en $10^4$ eV.** $\sigma_{PE}\approx4\times10^{-20}$ cm² y $\sigma_S\approx2\times10^{-21}$ cm². La producción de pares no es posible por debajo de $2m_ec^2=1{,}02$ MeV. El efecto fotoeléctrico domina, unas 20 veces mayor que la dispersión.

(d) **Cruces.**

- $\sigma_S=\sigma_{PE}$ cerca de $5\times10^5$ eV
- $\sigma_S=\sigma_{PR}$ cerca de $3\times10^6$ eV

Entre los dos, de unos 0,5 MeV a 3 MeV, $\sigma_S$ es la mayor.

(e) **Atenuación.** $I=I_0e^{-n\sigma x}$, así que el factor $e^{-3}$ pide $n\sigma x=3$.

**Coeficiente de atenuación.** Con $\sigma\approx4\times10^{-20}$ cm² a 10 keV:

$$n\sigma=(3\times10^{22})(4\times10^{-20})=1200\text{ cm}^{-1}$$

**Espesor.**

$$x=\frac3{n\sigma}=\frac3{1200}=2{,}5\times10^{-3}\text{ cm}$$

Son unos 25 μm: basta una lámina muy fina.

(f) **Condición de Bragg.** $\varphi$ es el ángulo con la superficie, y el menor corresponde al primer orden:

$$2d\sin\varphi=\lambda'$$

**Longitud de onda dispersada.** El efecto Compton la aumenta con el ángulo $\theta$:

$$\lambda'=\lambda+\frac h{m_ec}(1-\cos\theta)$$

La menor es la de $\theta=0$, con $\lambda'=\lambda$:

$$\sin\varphi=\frac{0{,}124}{2(0{,}31)}=0{,}20\;\Rightarrow\;\varphi\approx11{,}5°$$

**Para los otros ángulos.** El corrimiento es de $0{,}0024(1-\cos\theta)$ nm, a lo más 0,005 nm. En $\theta=135°$ el ángulo sube apenas a 12°: el espectrómetro debe distinguir décimas de grado.
