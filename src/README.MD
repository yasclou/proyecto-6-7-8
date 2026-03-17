# Proyecto Backend Node.js – Parte 1

## Que es Node
Node.js permite ejecutar JavaScript en el servidor y construir aplicaciones backend.
 Express.js es un framework que simplifica la creación de servidores web mediante un sistema de rutas, middlewares y manejo de peticiones HTTP.
 En una aplicación web, el cliente envía una solicitud al servidor, el servidor procesa la lógica de la aplicación y devuelve una respuesta en formato HTML o JSON.

## Descripción del proyecto

Este proyecto corresponde a la primera parte del trabajo integrador del módulo de JavaScript backend.
La aplicación consiste en un servidor desarrollado con **Node.js** y **Express**, capaz de servir contenido web, manejar rutas básicas y registrar eventos en archivos planos.

El objetivo de esta etapa es construir la base del sistema backend que posteriormente se conectará a una base de datos y expondrá una API segura.

---

## Tecnologías utilizadas

* Node.js (v18 o superior)
* Express.js
* Nodemon
* Dotenv

---

## Estructura del proyecto

```
src
│
├── controllers
├── routes
├── middlewares
├── services
├── public
│   └── index.html
├── logs
│   └── log.txt
└── index.js
```

La carpeta **src** contiene todo el código fuente de la aplicación.

---

## Instalación

1. Clonar el repositorio:

```
git clone <https://github.com/yasclou/proyecto-6-7-8.git>
```

2. Instalar dependencias:

```
npm install
```

---

## Ejecución del proyecto

Modo desarrollo:

```
npm run dev
```

Modo producción:

```
npm start
```

El servidor se iniciará en el puerto definido en el archivo `.env`.

---

## Variables de entorno

Archivo `.env`

```
PORT=3000
```

---

## Rutas disponibles

### Ruta principal

```
GET /
```

Devuelve una respuesta en HTML indicando que el servidor está funcionando.

### Estado del servidor

```
GET /status
```

Devuelve una respuesta en formato JSON con el estado del servidor.

Ejemplo:

```
{
  "status": "ok",
  "message": "Servidor activo"
}
```

---

## Registro de eventos

El sistema registra accesos a rutas específicas en el archivo:

```
src/logs/log.txt
```

Cada registro incluye:

* fecha
* hora
* ruta accedida

---

## Justificación técnica

Se eligió utilizar **index.js** como archivo principal debido a que es ampliamente utilizado en proyectos Node.js para como punto de entrada de la aplicación.

La estructura modular del proyecto (controllers, routes, middlewares, services) permite escalar la aplicación fácilmente en futuras etapas, facilitando la integración con bases de datos, autenticación JWT y una API REST completa.

Se definieron dos scripts principales para ejecutar la aplicación:

- "npm start": ejecuta el servidor utilizando Node.js, pensado para entornos de producción.
- "npm run dev": utiliza nodemon para reiniciar automáticamente el servidor durante el desarrollo, mejorando la eficiencia al evitar reinicios manuales.


---

## Estado del proyecto

Primera etapa completada:
Servidor Express funcional con rutas básicas, contenido estático y persistencia simple mediante archivos.
