# Usa una imagen oficial de Node.js
FROM node:18 as builder

# Establece el directorio de trabajo en el contenedor
WORKDIR /app

# Copia los archivos de package.json y package-lock.json
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia todos los archivos del proyecto al contenedor
COPY . .

RUN npm run build

# Etapa 2: Servir con Nginx
FROM nginx:alpine

# Limpia archivos por defecto de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copia el contenido compilado de Vite a la carpeta pública
COPY --from=builder /app/dist /usr/share/nginx/html

# Exponer el puerto 5173 (puerto predeterminado para Vite)
EXPOSE 80
# Comando para ejecutar el servidor de desarrollo de Vite
# CMD ["npm", "run", "dev"]

CMD ["nginx", "-g", "daemon off;"]
