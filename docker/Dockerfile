FROM debian:bookworm-slim

RUN apt-get update && apt-get install -y \
    curl \
    unzip 

RUN curl -fsSL https://bun.sh/install | bash
ENV PATH="/root/.bun/bin:${PATH}"

COPY . /app

CMD [ "bun", "run", "src/index.ts" ]