FROM nginx:1.23.3-alpine
RUN mv /etc/nginx/nginx.conf /etc/nginx/nginx.conf.old
COPY build/backoffice-empresarial /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["/bin/sh",  "-c",  "envsubst < /usr/share/nginx/html/assets/kubernetes.template.js > /usr/share/nginx/html/assets/kubernetes.js && exec nginx -g 'daemon off;'"]
