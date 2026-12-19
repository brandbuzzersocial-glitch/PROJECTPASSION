# Supabase integration plan (Phase 2+)

The frontend is already structured for this. Each step below is additive; nothing in
the public UI needs rewriting.

## 1. Database

1. Create a project at supabase.com (the free tier is enough to start).
2. In the SQL editor, run `supabase/schema.sql`, then `supabase/seed.sql` (optional sample content).
   With the Supabase CLI: `supabase migration new init`, paste the schema, then `supabase db push`.
3. Check **Authentication → Policies**: every table should show RLS enabled.

What the schema already includes:

| Table | Purpose |
| --- | --- |
| `articles` | Content, status (`draft` / `scheduled` / `published` / `archived`), flags, SEO fields, generated `search_vector` |
| `categories`, `tags`, `article_tags` | Taxonomy |
| `authors` | Public bylines (separate from login accounts) |
| `profiles` | Staff accounts linked to `auth.users`, with role `admin` / `editor` / `author` |
| `newsletter_subscribers` | Email, status, consent timestamp, source |
| `contact_messages` | Contact form submissions |
| `article_views` | View events, written through `record_article_view(slug)` |
| `storage.buckets: media` | Public image bucket; staff-only uploads |

These policies have been tested against Postgres 16:

- Visitors see only `published` articles whose `published_at` has passed. Drafts and scheduled posts are invisible, even by slug.
- Visitors can sign up for the newsletter (as `pending` only) but cannot read the list back.
- Authors can create and edit their own drafts but cannot publish. Editors publish. Admins delete and manage roles.
- Nobody can change their own role.

## 2. Connect the public site

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
CONTENT_SOURCE=supabase
```

`src/lib/content/supabase-repository.ts` is already written. Images uploaded to the
`media` bucket are allowed by `next.config.ts` automatically once the URL is set.

## 3. Newsletter

Nothing to do: `src/app/actions/newsletter.ts` detects Supabase and inserts into
`newsletter_subscribers`. Next, add double opt-in: send a confirmation email (e.g.
Resend or Postmark from a Supabase Edge Function) and set `status = 'active'` on confirm.

## 4. Admin dashboard (`/admin`)

Suggested build order:

1. **Auth:** Supabase email/password or magic link. Add `src/proxy.ts` to refresh sessions (see `@supabase/ssr` docs) and protect `/admin/**`.
2. **Role checks on the server:** every admin page and server action calls `createSupabaseServerClient()` and relies on RLS. Never trust a role check in the browser alone.
3. **Overview:** counts by status, categories, authors, and recent activity (all simple `count` queries).
4. **Article editor:** title, slug (auto-generated, editable), excerpt, Markdown body with preview, category, author, tags, flags (featured / trending / editor's pick), SEO fields, status and schedule date.
5. **Media:** upload to the `media` bucket, with required alt text, caption and credit.
6. **Categories and authors:** CRUD, with drag-to-reorder for `display_order`.
7. **After any publish or edit:** call `revalidateTag("content")` from the server action so the static site refreshes.
8. **Preview:** a `/preview/[id]` route (already disallowed in `robots.txt`) that renders drafts for signed-in staff only.

## 5. Scheduled publishing

Articles with `status = 'scheduled'` become visible when `published_at` passes
(RLS handles this). To make them appear promptly on the cached site, run a job every
few minutes that, if any scheduled article is now due, sets its status to `published`
and calls a protected route that runs `revalidateTag("content")`. Use Vercel Cron or
Supabase `pg_cron`.

## 6. Search

Replace `searchDocuments()` on the search page with a route handler that queries:

```sql
select slug, title, excerpt
from articles
where search_vector @@ websearch_to_tsquery('english', $1)
order by ts_rank(search_vector, websearch_to_tsquery('english', $1)) desc
limit 20;
```

The GIN index already exists.

## 7. Views and "Most read"

Call `record_article_view(slug)` from a lightweight route handler after the page loads
(not during render, so pages stay static). Prune or aggregate `article_views`
periodically to stay within free-tier limits.

## Free-tier housekeeping

- Free projects pause after a period of inactivity. Keep production on a paid plan, or make sure traffic keeps it active.
- Watch database size (view events grow fastest), storage (compress images before upload) and egress.
- Turn on backups (point-in-time recovery is a paid feature; otherwise schedule `pg_dump` exports).
- Before launch: enable email confirmations, set the site URL and redirect URLs in Auth settings, and rotate any keys that were shared during development.
