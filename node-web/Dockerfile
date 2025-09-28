# Specify base image which contains node
FROM node:alpine

# Create/use folder inside root directory of container
WORKDIR /app

# Install some dependencies
COPY ./package.json ./
RUN npm install

COPY ./ ./

# Default command
CMD [ "npm", "start" ]