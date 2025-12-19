FROM scratch

LABEL author="OctoLab team <team@octolab.org>"
LABEL org.opencontainers.image.title="Typical Go service"
LABEL org.opencontainers.image.description="Template for a typical service written in Go."
LABEL org.opencontainers.image.source="https://github.com/octomation/go-service"
LABEL org.opencontainers.image.licenses="MIT"

ARG TARGETPLATFORM
COPY $TARGETPLATFORM/server /
COPY deploy/config.toml /
EXPOSE 3360 8080 8081 8890 8891

ENTRYPOINT ["/server"]
CMD ["run"]
