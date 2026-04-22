# Base image: nginx web server on Alpine Linux (lightweight)
FROM nginx:alpine

# Copy your static site files into nginx's serving directory
COPY index.html /usr/share/nginx/html/
COPY styles/    /usr/share/nginx/html/styles/
COPY js/        /usr/share/nginx/html/js/
COPY images/    /usr/share/nginx/html/images/
COPY pages/     /usr/share/nginx/html/pages/

# Document that the container listens on port 80
EXPOSE 80
