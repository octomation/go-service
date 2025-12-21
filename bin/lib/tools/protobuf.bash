protogen() {
  rm -rf \
    api/openapi/v1 \
    api/rpc/v1/*.go \
    api/rpc/v1/*connect/

  buf generate
  # protoc-gen-twirp writes one import declaration per package, and goimports
  # merges them into a block with a blank line after each: drop the blank
  # lines of the block for goimports to sort and group it as usual
  local file
  for file in api/rpc/v1/*.twirp.go; do
    goimports -w "${file}"
    awk '
      /^import \($/ { block = 1 }
      block && /^\)$/ { block = 0 }
      !(block && /^$/)
    ' "${file}" >"${file}.tmp"
    mv "${file}.tmp" "${file}"
  done

  go mod tidy
  make format lint test
}
