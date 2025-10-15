# Use official Node.js LTS image (Alpine for small size)
FROM node:20-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy package.json first (for layer caching)
COPY package*.json ./

# Install dependencies
RUN npm install --production

# ✅ Copy only the files you need — no "COPY . ." anymore
COPY server.js ./server.js
COPY routes ./routes
COPY utils ./utils

# Expose the port your server will run on
EXPOSE 9000

# Start the server
CMD ["npm", "start"]
