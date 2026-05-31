# {{APP_TITLE}}

{{APP_DESCRIPTION}}

This app is a VTEX IO **node service** that exposes both:

- a **REST** route (`GET /_v/app/status/:code`), and
- a **GraphQL** API (`status` query and `echo` mutation).

## REST

```bash
curl https://{workspace}--{account}.myvtex.com/_v/app/status/200
```

## GraphQL

```graphql
query {
  status(code: 200) {
    code
    description
  }
}

mutation {
  echo(message: "hello") {
    message
  }
}
```
