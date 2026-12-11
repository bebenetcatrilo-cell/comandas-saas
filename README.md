# Comandas SaaS

Sistema de comandas multi-local (multi-tenant). Un solo código, muchos locales.
Cada local entra con su **usuario y clave** y ve solo sus datos.

- **App:** `index.html` (una sola página).
- **Backend:** Supabase (proyecto `comandas-saas`).
- **Hosting:** DonWeb, subdominio `comandas.bbnetsystem.com`.
- **Deploy:** automático. Cada vez que se sube un cambio a la rama `main`,
  GitHub lo publica solo por FTP.

## Cómo publicar un cambio

No hay que hacer nada a mano: subir el cambio a `main` y en 1-2 minutos
queda publicado. El progreso se ve en la pestaña **Actions** del repo.

## Secrets necesarios (una sola vez)

En el repo: **Settings → Secrets and variables → Actions → New repository secret**.
Cargar estos 4 (los datos FTP los da DonWeb):

| Nombre         | Qué es                                                        |
|----------------|---------------------------------------------------------------|
| `FTP_SERVER`   | Servidor FTP de DonWeb (ej: `ftp.bbnetsystem.com`)            |
| `FTP_USERNAME` | Usuario FTP                                                   |
| `FTP_PASSWORD` | Clave FTP                                                     |
| `FTP_DIR`      | Carpeta del subdominio (ej: `./` o `./comandas/`)            |

## Alta de un local nuevo

Se hace en la base (Supabase): se crea el registro en `clientes`, su login
en Supabase Auth, el mapeo en `cliente_auth` y su usuario con PIN en `usuarios`.
