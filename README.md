# Sistema de Remitos – IT Mendoza

Sistema local desarrollado en Node.js para el registro y control de remitos.

## 📌 Descripción
Aplicación web local que permite ingresar remitos y DNI, registrando automáticamente la fecha y hora del sistema, almacenando la información en una base de datos SQLite y permitiendo la exportación de los datos a Excel por rango de fechas.

## ⚙️ Funcionalidades
- Ingreso de remito (12 dígitos numéricos)
- Ingreso de DNI (solo números)
- Registro automático de fecha y hora
- Almacenamiento en base de datos SQLite
- Exportación a Excel por rango de fechas (desde / hasta)
- Confirmación de acciones
- Interfaz simple y clara

## 🛠️ Tecnologías utilizadas
- Node.js
- Express
- SQLite
- JavaScript
- HTML
- CSS
- XLSX

## ▶️ Ejecución del proyecto
1. Clonar el repositorio:
```bash
git clone https://github.com/gimena-perez/sistema-remitos-it-mendoza.git
Instalar dependencias:

npm install

Ejecutar el sistema:
node server.js

Abrir en el navegador:

http://localhost:3000
