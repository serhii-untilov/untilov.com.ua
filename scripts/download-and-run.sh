#!/bin/sh
cd ~
if ! [ -d ./untilov.com.ua ]; then
    echo "The ./untilov.com.ua folder does not exist. Let's create it."
    mkdir untilov.com.ua
fi
cd untilov.com.ua
echo 'Downloading scripts:'
curl -O -S --progress-bar https://raw.githubusercontent.com/serhii-untilov/untilov.com.ua/master/docker-compose.yml
curl -O -S --progress-bar https://raw.githubusercontent.com/serhii-untilov/untilov.com.ua/master/start.sh
curl -O -S --progress-bar https://raw.githubusercontent.com/serhii-untilov/untilov.com.ua/master/stop.sh
curl -O -S --progress-bar https://raw.githubusercontent.com/serhii-untilov/untilov.com.ua/master/update.sh
curl -O -S --progress-bar https://raw.githubusercontent.com/serhii-untilov/untilov.com.ua/master/logs.sh
curl -O -S --progress-bar https://raw.githubusercontent.com/serhii-untilov/untilov.com.ua/master/stats.sh
chmod +x ./start.sh
chmod +x ./stop.sh
chmod +x ./update.sh
chmod +x ./logs.sh
chmod +x ./stats.sh
./stop.sh
docker compose pull
./start.sh
