FROM node:18

WORKDIR /app

# Instala dependências do sistema necessárias para better-sqlite3
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Copia arquivos de dependências
COPY package*.json ./

# Instala dependências (incluindo devDependencies para build do sqlite3)
RUN npm install

# Copia código fonte
COPY . .

EXPOSE 3000

CMD ["npm", "start"]