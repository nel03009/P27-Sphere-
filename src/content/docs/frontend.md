# Frontend Integration

Frontend calls Edge Functions via `supabase.functions.invoke()`:

```ts
const { data, error } = await supabase.functions.invoke("firecrawl-search", {
  body: { query: "pearl sphere", options: { limit: 10 } },
});
```

Database access via `supabase.from("table").select()\