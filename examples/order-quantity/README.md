# Change an order-line quantity

From the TypeScript repository root, install the locked dependencies and launch the order desk. The optional argument selects a positive 32-bit quantity and defaults to 5.

```sh
npm ci
npm run demo:order-quantity
npm run demo:order-quantity -- 12
```

The in-memory store starts with a generated `OrderItem` whose quantity is 2. The client submits the new quantity with the reference from the loaded response. The server restores the identity, checks the row and version, saves the edit and returns a reference for the new revision. The program prints each of the three JSON documents.

The launcher compiles the TypeScript demo, the existing generated order model and the current checkout's runtime in memory. Each launch creates a fresh random key unless `TEAQL_SECURE_DOC_REF_KEY` supplies a 32-byte key encoded in standard Base64.
