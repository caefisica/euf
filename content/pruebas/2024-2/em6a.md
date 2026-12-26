---
title: Campo del potencial vectorial ½C₀ρ φ̂
topics: [magnetostatica]
paper: true
---
# pt
O potencial vetor de certa distribuição de corrente elétrica em uma região do espaço é dado, em coordenadas cilíndricas, por $\mathbf A(\rho,\varphi,z)=\frac12C_0\rho\hat\varphi$, com $C_0$ constante. *i)* Calcule o campo magnético $\mathbf B(\rho,\varphi,z)$; *ii)* Em que região espacial próxima a qual distribuição de corrente elétrica pode-se observar esse campo magnético?

- [x] $\mathbf B(\rho,\varphi,z)=C_0\hat z$; interior de um solenoide longo
- [ ] $\mathbf B(\rho,\varphi,z)=\dfrac14C_0\rho^2\hat z$; proximidades de um fio retilíneo longo
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\hat\varphi$; interior de um solenoide longo
- [ ] $\mathbf B(\rho,\varphi,z)=\dfrac12C_0\hat\varphi$; ao longo do eixo de uma espira circular
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\hat\varphi$; ao longo do eixo de uma espira circular

# es
El potencial vectorial de cierta distribución de corriente eléctrica en una región del espacio está dado, en coordenadas cilíndricas, por $\mathbf A(\rho,\varphi,z)=\frac12C_0\rho\hat\varphi$, con $C_0$ constante. *i)* Calcula el campo magnético $\mathbf B(\rho,\varphi,z)$. *ii)* ¿En qué región del espacio, cerca de qué distribución de corriente, se puede observar ese campo magnético?

- [x] $\mathbf B(\rho,\varphi,z)=C_0\hat z$; interior de un solenoide largo
- [ ] $\mathbf B(\rho,\varphi,z)=\dfrac14C_0\rho^2\hat z$; cercanías de un hilo recto largo
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\hat\varphi$; interior de un solenoide largo
- [ ] $\mathbf B(\rho,\varphi,z)=\dfrac12C_0\hat\varphi$; a lo largo del eje de una espira circular
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\hat\varphi$; a lo largo del eje de una espira circular

# pistas
1. El campo magnético es el rotacional del potencial vectorial.
2. Cuando $\mathbf A=A_\varphi(\rho)\,\hat\varphi$, el rotacional es $\dfrac1\rho\,\dfrac{\dd}{\dd\rho}(\rho A_\varphi)\,\hat z$.
3. Mira si el campo cambia de un punto a otro. ¿Qué distribución de corriente da un campo así?

# solución
El campo es $\mathbf B=\nabla\times\mathbf A$. Con $\mathbf A=A_\varphi(\rho)\,\hat\varphi$ solo queda la componente $z$:

$$\mathbf B=\frac1\rho\,\frac{\dd}{\dd\rho}\left(\rho A_\varphi\right)\hat z=\frac1\rho\,\frac{\dd}{\dd\rho}\left(\frac12C_0\rho^2\right)\hat z=C_0\,\hat z$$

El campo es uniforme y paralelo al eje. Es el campo en el **interior de un solenoide largo**, con $C_0=\mu_0nI$, donde $n$ es el número de vueltas por unidad de longitud.

**Comprobación.** El flujo por un círculo de radio $\rho$ es $C_0\pi\rho^2$. La circulación de $\mathbf A$ por su borde es $\frac12C_0\rho\cdot2\pi\rho=C_0\pi\rho^2$, el mismo valor.

**Error común.** Derivar solo $A_\varphi$, sin el factor $\rho$, da $\frac12C_0$. En coordenadas cilíndricas ese factor va dentro de la derivada.
