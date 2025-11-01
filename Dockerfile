# Use nginx alpine for a lightweight web server
FROM nginx:alpine

# Copy the HTML file to nginx html directory
COPY index.html /usr/share/nginx/html/
COPY right.jpg /usr/share/nginx/html/
COPY wrong.jpg /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
