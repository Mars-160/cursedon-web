# Seguridad

Fragmentos del Grimorio es una página estática: no tiene servidor propio, cuentas de jugadores ni base de datos.
Lo único sensible es el panel de admin, que se abre con un token de GitHub del autor y escribe en `data/` de este repositorio.

## Cómo avisar de un fallo

Si encuentras un fallo de seguridad (por ejemplo, una forma de publicar datos sin token o de ejecutar código en la página):

1. **No abras un issue público.**
2. Entra a la pestaña **Security** de este repositorio y pulsa **Report a vulnerability**.
3. Cuenta qué pasa, cómo repetirlo y qué podría hacer alguien con eso.

Solo el autor ve el aviso. Se responde lo antes posible.

## Qué no es un fallo

- Ver el código o los datos: el repositorio es público a propósito.
- Abrir `admin.html`: sin un token válido no deja hacer nada.
