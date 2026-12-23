FROM nginx:alpine
RUN apk add --no-cache git && git clone --depth 1 https://github.com/1j01/98 /tmp/win98 && cp -r /tmp/win98/. /usr/share/nginx/html/ && rm -rf /usr/share/nginx/html/.git /tmp/win98 && apk del git && mv /usr/share/nginx/html/index.html /usr/share/nginx/html/win98.html
COPY home.html /usr/share/nginx/html/index.html
COPY christmas /usr/share/nginx/html/christmas
COPY test /usr/share/nginx/html/test
COPY tree2 /usr/share/nginx/html/tree2
COPY default.conf /etc/nginx/conf.d/default.conf
RUN find /usr/share/nginx/html -type f \( -name '*.html' -o -name '*.css' -o -name '*.js' -o -name '*.svg' -o -name '*.json' \) -size +1k -exec sh -c 'gzip -9 -c "$1" > "$1.gz"' _ {} \;
EXPOSE 80
