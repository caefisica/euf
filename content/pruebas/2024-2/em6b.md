---
title: Campo del potencial vectorial −C₀ ln(ρ/a) ẑ
topics: [magnetostatica]
paper: true
---
# pt
O potencial vetor de certa distribuição de corrente elétrica em uma região do espaço é dado, em coordenadas cilíndricas, por $\mathbf A(\rho,\varphi,z)=-C_0\ln(\rho/a)\hat z$, com $C_0$ e $a$ constantes. *i)* Calcule o campo magnético $\mathbf B(\rho,\varphi,z)$; *ii)* Em que região espacial próxima a qual distribuição de corrente elétrica pode-se observar esse campo magnético?

- [x] $\mathbf B(\rho,\varphi,z)=\dfrac{C_0}\rho\hat\varphi$; proximidades de um fio retilíneo longo
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\left(\dfrac a\rho\right)\hat\varphi$; proximidades de um fio retilíneo longo
- [ ] $\mathbf B(\rho,\varphi,z)=\dfrac{C_0}\rho\hat\varphi$; ao longo do eixo de uma espira circular
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\left(\dfrac a\rho\right)\hat z$; interior de um solenoide longo
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\rho\hat z$; interior de um solenoide longo

# es
El potencial vectorial de cierta distribución de corriente eléctrica en una región del espacio está dado, en coordenadas cilíndricas, por $\mathbf A(\rho,\varphi,z)=-C_0\ln(\rho/a)\hat z$, con $C_0$ y $a$ constantes. *i)* Calcula el campo magnético $\mathbf B(\rho,\varphi,z)$. *ii)* ¿En qué región del espacio, cerca de qué distribución de corriente, se puede observar ese campo magnético?

- [x] $\mathbf B(\rho,\varphi,z)=\dfrac{C_0}\rho\hat\varphi$; cercanías de un hilo recto largo
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\left(\dfrac a\rho\right)\hat\varphi$; cercanías de un hilo recto largo
- [ ] $\mathbf B(\rho,\varphi,z)=\dfrac{C_0}\rho\hat\varphi$; a lo largo del eje de una espira circular
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\left(\dfrac a\rho\right)\hat z$; interior de un solenoide largo
- [ ] $\mathbf B(\rho,\varphi,z)=C_0\rho\hat z$; interior de un solenoide largo

# pistas
1. El campo magnético es el rotacional del potencial vectorial.
2. Cuando $\mathbf A=A_z(\rho)\,\hat z$, el rotacional es $-\dfrac{\dd A_z}{\dd\rho}\,\hat\varphi$.
3. Fíjate en la dirección del campo y en cómo cambia con $\rho$. ¿Qué distribución de corriente da un campo así?

# errores

1. Deja la $a$ en el resultado. Como $\ln(\rho/a)=\ln\rho-\ln a$, la constante desaparece al derivar.
2. El campo es correcto, pero la fuente no. En el eje de una espira el campo va a lo largo del eje, no según $\hat\varphi$.
3. Un $\mathbf A$ según $\hat z$ que solo depende de $\rho$ da un campo según $\hat\varphi$, no según $\hat z$. Dentro de un solenoide largo, además, el campo es uniforme.
4. El campo crece con $\rho$, cuando la derivada del logaritmo da $1/\rho$. Dentro de un solenoide largo, además, el campo es uniforme.

# solución
El campo magnético es el rotacional del potencial vectorial, $\mathbf B=\nabla\times\mathbf A$. Lo calculamos en coordenadas cilíndricas y después buscamos qué corriente produce ese campo.

**El rotacional.** Aquí $\mathbf A$ solo tiene la componente $A_z=-C_0\ln(\rho/a)$. Las componentes del rotacional que la contienen son

$$B_\rho=\frac1\rho\,\frac{\partial A_z}{\partial\varphi},\qquad B_\varphi=-\frac{\partial A_z}{\partial\rho}$$

$A_z$ no depende de $\varphi$, así que $B_\rho=0$. Para la otra, escribimos $\ln(\rho/a)=\ln\rho-\ln a$. El segundo término es constante y la derivada del primero es $1/\rho$:

$$B_\varphi=C_0\,\frac{\partial}{\partial\rho}\left(\ln\rho-\ln a\right)=\frac{C_0}\rho$$

$$\mathbf B=\frac{C_0}\rho\,\hat\varphi$$

**La corriente.** El campo rodea el eje $z$ y disminuye como $1/\rho$. Es el campo en las **cercanías de un hilo recto largo**: ahí la ley de Ampère da $B\,(2\pi\rho)=\mu_0I$, es decir $B=\mu_0I/(2\pi\rho)$. Entonces $C_0=\mu_0I/2\pi$.

En el eje de una espira y dentro de un solenoide el campo es paralelo al eje, no lo rodea.

**Comprobación.** $\mathbf A$ se mide en $\mathrm{T\cdot m}$, igual que $C_0$. Entonces $C_0/\rho$ da teslas, y $C_0a/\rho$ no.

**Error común.** Dejar la $a$ en el resultado. Como $\ln(\rho/a)=\ln\rho-\ln a$, la constante $a$ desaparece al derivar.
