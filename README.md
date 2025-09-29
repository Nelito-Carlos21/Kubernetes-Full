# Aplicação Fullstack com Kubernetes

Este repositório contém uma aplicação completa (frontend React, backend Node/Express e MySQL)
pronta para build como imagens Docker e deploy em Kubernetes.

## Conteúdo
- `frontend/` — app React (Vite) que consome a API do backend
- `backend/` — API Node.js (Express) com conexão ao MySQL
- `k8s/` — manifestos Kubernetes (Namespace, Secrets, Deployments, Services, PVC, Ingress)
- `Dockerfiles` para frontend e backend
- `scripts/` — scripts úteis para build e gerar imagens locais
- `README.md` — este arquivo

## Como usar (local / desenvolvimento)
1. Build das imagens Docker (ex.: usando Docker CLI):
   - Backend:
     ```bash
     docker build -t meu-usuario/backend:1.0 ./backend
     ```
   - Frontend:
     ```bash
     docker build -t meu-usuario/frontend:1.0 ./frontend
     ```

2. Opcional: testar localmente com `docker-compose` (não incluso — você pode criar um `docker-compose.yml` a partir dos Dockerfiles).

## Como aplicar no Kubernetes
1. Ajuste imagens no `k8s/deployments.yaml` (campo `image:`).
2. Crie o namespace e aplique:
   ```bash
   kubectl apply -f k8s/namespace.yaml
   kubectl apply -f k8s/secret.yaml
   kubectl apply -f k8s/mysql-pvc.yaml
   kubectl apply -f k8s/mysql-deployment.yaml
   kubectl apply -f k8s/backend-deployment.yaml
   kubectl apply -f k8s/frontend-deployment.yaml
   kubectl apply -f k8s/ingress.yaml
   ```
3. Verifique pods e services:
   ```bash
   kubectl get all -n fullstack
   ```

## Notas
- Os manifests usam um Secret para `MYSQL_ROOT_PASSWORD` e `MYSQL_DATABASE`. Ajuste conforme necessário.
- O ConfigMap `mysql-initdb` contém um script SQL de exemplo (cria tabela `users`) e será executado apenas se o volume do MySQL estiver vazio.
- Ingress assume que há um ingress controller (NGINX) instalado.

Boa sorte! 🧩
