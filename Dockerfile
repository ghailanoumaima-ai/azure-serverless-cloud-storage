FROM mcr.microsoft.com/azure-functions/node:4-node22

ENV AzureWebJobsScriptRoot=/home/site/wwwroot
ENV AzureFunctionsJobHost__Logging__Console__IsEnabled=true
ENV FUNCTIONS_WORKER_RUNTIME=node

WORKDIR /home/site/wwwroot

COPY api/package*.json ./

RUN npm ci --omit=dev

COPY api/ ./
COPY frontend/ /home/site/frontend/

EXPOSE 80
