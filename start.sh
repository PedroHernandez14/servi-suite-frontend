#!/bin/sh

echo "Construyendo la imagen de Docker..."
nohup docker compose up -d  > /dev/null 2>&1 &
echo "Imagen de Docker construida."

echo "Generando el archivo output.css con Tailwind CSS..."
rm ./src/output.css
touch ./src/output.css
npx tailwindcss -i ./src/input.css -o ./src/output.css --watch  > /dev/null 2>&1 
