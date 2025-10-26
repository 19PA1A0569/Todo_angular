FROM nginx
COPY dist/Angular_app/browser /usr/share/nginx/html
EXPOSE 80

