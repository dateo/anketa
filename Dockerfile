FROM nginx

COPY anketa-ui/build /anketa

RUN echo 'events { \n\
    worker_connections 1024; \n\
} \n\
 \n\
http { \n\
    include mime.types; \n\
    sendfile on; \n\
 \n\
    server { \n\
        listen 8080; \n\
        listen [::]:8080; \n\
 \n\
        resolver 127.0.0.11; \n\
        autoindex off; \n\
 \n\
        server_name _; \n\
        server_tokens off; \n\
 \n\
        root /anketa; \n\
        gzip_static on; \n\
    } \n\
}' > /etc/nginx/nginx.conf

