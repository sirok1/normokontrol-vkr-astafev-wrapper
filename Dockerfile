FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Set NORMOKONTROL_URL for build time so rewrites are generated correctly
ARG NORMOKONTROL_URL=http://normokontrol:5000
ENV NORMOKONTROL_URL=$NORMOKONTROL_URL

RUN npm run build

ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "start"]
