db:
    @if [ ! -d "$PWD/.mariadb/runtime/mysql" ]; then mariadb-install-db --datadir="$PWD/.mariadb/runtime" --auth-root-authentication-method=normal >/tmp/cardatabase-mariadb-install.log 2>&1; fi
    @if ! mariadb-admin --socket=/tmp/cardatabase-mariadb.sock ping >/dev/null 2>&1; then \
        nohup mariadbd --datadir="$PWD/.mariadb/runtime" --socket=/tmp/cardatabase-mariadb.sock --port=3307 --bind-address=127.0.0.1 --pid-file=/tmp/cardatabase-mariadb.pid >/tmp/cardatabase-mariadb.log 2>&1 </dev/null & sleep 3; \
    fi
    mariadb --socket=/tmp/cardatabase-mariadb.sock -u root -e "CREATE DATABASE IF NOT EXISTS cardb; CREATE USER IF NOT EXISTS 'cardb'@'localhost' IDENTIFIED BY 'cardb'; GRANT ALL PRIVILEGES ON cardb.* TO 'cardb'@'localhost'; FLUSH PRIVILEGES;"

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
