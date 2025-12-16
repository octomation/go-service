# shellcheck source=../git/core.bash # @root

@up() {
  @compose up -d
}

@down() {
  @compose down
}

@destroy() {
  @compose down -v
}

@compose() {
  docker compose \
    --project-directory "$(@root)" \
    -f "$(@root)/deploy/docker-compose.yml" \
    -p go-service \
    "${@}"
}
