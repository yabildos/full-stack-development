db:
    mariadbd --datadir="$PWD/.mariadb/data" --socket=/tmp/cardatabase-mariadb.sock --port=3306 --bind-address=127.0.0.1 --pid-file=/tmp/cardatabase-mariadb.pid

run:
    ./gradlew bootRun

test:
    ./gradlew test

check: nix-check
    ./gradlew build

build:
    ./gradlew build

clean:
    ./gradlew clean
import 'dev-tools.just'
