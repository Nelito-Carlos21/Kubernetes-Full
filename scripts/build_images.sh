#!/usr/bin/env bash
# Exemplo de build local das imagens
docker build -t meu-usuario/backend:1.0 ./backend
docker build -t meu-usuario/frontend:1.0 ./frontend
echo "Build concluído. Ajuste as tags conforme seu registry."
