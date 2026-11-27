# FastShip Backend (Express + MongoDB)

API REST desarrollada con **Node.js**, **Express** y **Mongoose** para gestionar envíos de paquetes de la startup **FastShip** (registro de envíos, consulta de envíos activos, búsqueda por ID y actualización de estados).

## Requisitos previos
* Node.js (versión LTS recomendada)
* Cuenta en MongoDB Atlas o instancia de MongoDB Local
* Postman o Insomnia para probar los endpoints

## Instalación y configuración

1. Clonar el repositorio e ingresar a la carpeta del proyecto:
   ```bash
   git clone https://github.com/wihlberjara-del/Fastship-backend-lab2.git
   cd fastship-backend
   ```

2. Instalar las dependencias:
   ```bash
   npm install
   ```

3. Crear el archivo `.env` a partir de `.env.example` y configurar las variables:
   ```bash
   cp .env.example .env
   ```
   *(En Windows PowerShell puedes usar `Copy-Item .env.example .env`)*

   Edita `.env` con tu puerto y tu cadena de conexión de MongoDB:
   ```env
   PORT=3000
   MONGO_URI=tu_cadena_de_conexion_a_mongodb
   ```

4. Iniciar el servidor:
   ```bash
   node app.js
   ```

## Endpoints de la API

Base URL: `http://localhost:3000/api/envios`

### 1. Registrar un nuevo envío
* **Método:** `POST`
* **Ruta:** `/api/envios`
* **Body (JSON):**
  ```json
  {
    "idPedido": "PED-1001",
    "remitente": "Tienda Central Lima",
    "destinatario": "Carlos Mendoza",
    "direccionEntrega": "Av. Universitaria 1800, San Martín de Porres"
  }
  ```
* **Respuesta esperada (`201 Created`):** devuelve el envío creado con estado inicial `"pendiente"`.

### 2. Consultar envíos activos
* **Método:** `GET`
* **Ruta:** `/api/envios/activos`
* **Respuesta esperada (`200 OK`):** devuelve los envíos con estado `"pendiente"` o `"en tránsito"`.

### 3. Buscar envío por ID
* **Método:** `GET`
* **Ruta:** `/api/envios/:id` *(acepta `idPedido` como `PED-1001` o el `_id` de MongoDB)*
* **Respuesta esperada (`200 OK`):** devuelve el detalle del envío o `404 Not Found` si no existe.

### 4. Actualizar estado del envío
* **Método:** `PATCH`
* **Ruta:** `/api/envios/:id/estado`
* **Body (JSON):**
  ```json
  {
    "estado": "en tránsito"
  }
  ```
  *(Estados válidos: `"pendiente"`, `"en tránsito"`, `"entregado"`)*
* **Respuesta esperada (`200 OK`):** devuelve el envío actualizado.

## Argumentación técnica

* **Estructuras de datos en MongoDB:** Utilizar un documento en MongoDB mediante un esquema de Mongoose permite almacenar de forma flexible y legible los datos de cada envío (`idPedido`, `remitente`, `destinatario`, `direccionEntrega`, `estado` y marcas de tiempo `timestamps`). Definir `unique: true` en `idPedido` evita duplicados de pedidos y `enum` en `estado` restringe los valores a los estados del negocio (`pendiente`, `en tránsito`, `entregado`).
* **Rutas y controladores en Express:** Separar `routes/envios.js` de `controllers/enviosController.js` mantiene el código modular y fácil de mantener: las rutas definen los endpoints y métodos HTTP, mientras los controladores concentran la lógica de negocio y la interacción con el modelo.
* **Manejo de errores y validaciones:** Se validan los datos tanto a nivel de esquema en Mongoose como en las peticiones (por ejemplo, verificando estados permitidos y validez de `ObjectId`), devolviendo códigos HTTP coherentes (`200`, `201`, `400`, `404`, `409` y `500`) en lugar de fallos no controlados.

## Conclusiones

1. **Desafíos al implementar la API con Express y Mongoose:** Uno de los puntos clave fue manejar correctamente los distintos tipos de error (validación de campos, duplicidad de `idPedido`, IDs inexistentes y estados no permitidos) así como el orden de las rutas en Express (como colocar `/activos` antes de `/:id`) y la configuración de la conexión a MongoDB.
2. **Buenas prácticas para un backend escalable y seguro:** Aislar credenciales en variables de entorno (`.env`), mantener `.env` y `node_modules` fuera del control de versiones mediante `.gitignore`, estructurar el proyecto por capas (`config`, `models`, `controllers`, `routes`) y validar entradas desde el inicio son bases esenciales para escalar el servicio con seguridad.
