---
title: Qué electrones aportan a la entropía de un metal
topics: [gases-cuanticos]
paper: false
---
# pt
Considere um gás de elétrons em equilíbrio térmico e químico. A ocupação média de um estado de energia $\varepsilon$ é dada pela distribuição de Fermi–Dirac,

$$f(\varepsilon)=\frac{1}{e^{\beta(\varepsilon-\mu)}+1},\qquad\beta=\frac{1}{k_BT},$$

onde $\mu$ é o potencial químico. A contribuição entrópica associada à possibilidade de esse estado estar ocupado ou vazio é

$$s(\varepsilon)=-k_B\big[f\ln f+(1-f)\ln(1-f)\big].$$

Qual das afirmações abaixo a respeito das contribuições para a entropia eletrônica de um metal a temperaturas $0<T\ll E_F/k_B$, onde $E_F\approx\mu$ é a energia de Fermi, é a correta?

- [x] A principal contribuição vem de estados em uma faixa de energia da ordem de $k_BT$ em torno do potencial químico.
- [ ] Todos os elétrons com energias abaixo da energia de Fermi contribuem aproximadamente da mesma forma para a entropia.
- [ ] A principal contribuição vem de estados muito acima da energia de Fermi, pois esses estados possuem maior energia.
- [ ] A entropia eletrônica é produzida principalmente pelos estados completamente ocupados abaixo da energia de Fermi.
- [ ] A entropia eletrônica permanece nula para qualquer temperatura enquanto o gás obedecer à estatística de Fermi–Dirac.

# es
Considera un gas de electrones en equilibrio térmico y químico. La ocupación media de un estado de energía $\varepsilon$ está dada por la distribución de Fermi–Dirac,

$$f(\varepsilon)=\frac{1}{e^{\beta(\varepsilon-\mu)}+1},\qquad\beta=\frac{1}{k_BT},$$

donde $\mu$ es el potencial químico. La contribución a la entropía de que ese estado pueda estar ocupado o vacío es

$$s(\varepsilon)=-k_B\big[f\ln f+(1-f)\ln(1-f)\big].$$

¿Cuál de las siguientes afirmaciones sobre las contribuciones a la entropía electrónica de un metal a temperaturas $0<T\ll E_F/k_B$, donde $E_F\approx\mu$ es la energía de Fermi, es correcta?

- [x] La contribución principal viene de estados en una franja de energía del orden de $k_BT$ alrededor del potencial químico.
- [ ] Todos los electrones con energías por debajo de la energía de Fermi contribuyen más o menos igual a la entropía.
- [ ] La contribución principal viene de estados muy por encima de la energía de Fermi, porque esos estados tienen mayor energía.
- [ ] La entropía electrónica viene sobre todo de los estados completamente ocupados por debajo de la energía de Fermi.
- [ ] La entropía electrónica es cero a cualquier temperatura mientras el gas siga la estadística de Fermi–Dirac.

# pistas
1. ¿Cuánto vale $s$ si el estado está ocupado con seguridad, $f=1$? ¿Y si está vacío, $f=0$?
2. ¿Para qué valor de $f$ hay más incertidumbre sobre si el estado está ocupado?
3. ¿A qué energías $f$ no es ni 0 ni 1? ¿Qué ancho tiene esa zona?

# errores
1. Muy por debajo de $E_F$, los estados están llenos con seguridad, $f\approx1$, y su entropía es casi cero. Solo cuentan los que están cerca de $\mu$.
2. Muy por encima de $E_F$, los estados están vacíos, $f\approx0$. Su energía es alta, pero no hay incertidumbre y no aportan entropía.
3. Un estado ocupado con seguridad tiene una sola posibilidad. Con $f=1$, $s=0$.
4. La entropía es cero solo en $T=0$, cuando $f$ es un escalón. Con $T>0$ hay estados con ocupación parcial cerca de $\mu$.

# solución
La entropía de un estado mide la incertidumbre sobre si está ocupado o vacío. Vemos dónde es grande $s(\varepsilon)$.

**Estados lejos de $\mu$.** Si $\varepsilon\ll\mu$, $f\approx1$; si $\varepsilon\gg\mu$, $f\approx0$. Como $x\ln x\to0$ cuando $x\to0$, y $\ln1=0$, en los dos casos

$$s\approx0$$

**Estados cerca de $\mu$.** El máximo de $s$ cumple

$$\frac{\dd s}{\dd f}=-k_B\ln\frac{f}{1-f}=0\quad\Rightarrow\quad f=\frac12\quad\Rightarrow\quad\varepsilon=\mu$$

Ahí $s=k_B\ln2$, la entropía de dos posibilidades igual de probables.

**Ancho de la zona.** $f$ depende solo de $x=(\varepsilon-\mu)/(k_BT)$. Pasa de casi 1 a casi 0 cuando $x$ va de unos $-3$ a unos $3$: una franja de unos pocos $k_BT$ alrededor de $\mu$.

La contribución principal viene de los estados en una franja del orden de $k_BT$ alrededor del potencial químico.

**Comprobación.** El número de estados en esa franja es proporcional a $T$, y cada uno aporta del orden de $k_B$. La entropía electrónica crece entonces como $T$, y también la capacidad térmica: es el término lineal que se mide en los metales a baja temperatura.
