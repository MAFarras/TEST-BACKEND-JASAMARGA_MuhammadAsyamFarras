# pakai base image node
FROM node:18

# set working directory
WORKDIR /app

# copy package.json
COPY package*.json ./

# install dependency
RUN npm install

# copy semua file project
COPY . .

# expose port
EXPOSE 3000

# jalankan app
CMD ["npm", "run", "dev"]