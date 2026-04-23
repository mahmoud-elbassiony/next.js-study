# Next.js Study

A hands-on study project exploring advanced Next.js App Router concepts.

## Topics Covered

- **Parallel Routes** — Render multiple pages in the same layout simultaneously using named slots (`@slot`). Demonstrated with a dashboard showing independent `@orders` and `@analytics` slots, each with their own loading and error states.

- **Intercepted Routes** — Intercept navigation to show content in a different context (e.g. a modal) without leaving the current page. Demonstrated with a products list that opens each product in a native `<dialog>` modal on soft navigation, while still supporting a full-page view on hard refresh.

## Getting Started

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## References

- [Next.js Docs — Parallel Routes](https://nextjs.org/docs/app/building-your-application/routing/parallel-routes)
- [Next.js Docs — Intercepting Routes](https://nextjs.org/docs/app/building-your-application/routing/intercepting-routes)
