# BoldSync website and admin

This is the edited Bolt source project. No changes have been published to Bolt, Vercel or the production database.

## Revised BIUTY Vimeo portfolio update (existing BoldSync site)

1. Extract the ZIP and copy its contents into your existing GitHub repository root (next to `package.json`). Keep your current Vercel environment variables and domain settings. If Vercel automatically deploys pushes, publish your Git changes before or immediately after step 2.
2. In the **existing BoldSync Supabase project**, open **SQL Editor → New query** and run only `supabase/migrations/20261201203000_revise_biuty_vimeo_portfolio.sql` (also supplied separately). It adds or revises the three BIUTY clips and leaves other projects alone. Run only this newer file even if you skipped the earlier Vimeo SQL. Do not rerun the initial schema or change your inquiry/email setup. If you already added the first version, this updates the titles, descriptions and project copy while keeping the current publication status and covers.
3. After Vercel finishes deploying, open **Work → Photography & Video** in a signed-out browser. Open each of the three project pages and press **Play video**. If Vimeo restricts embedding, allow `www.boldsyncrw.com` in the video's Vimeo embed settings. The site includes a Watch on Vimeo fallback.
4. In **Admin → Portfolio** (`/admin/projects`), edit titles, descriptions, covers, publishing status, or Vimeo links. Paste a full Vimeo share link, including its hash if unlisted. Keep the **Photography & Video** category selected. Video projects appear on the Work page, not in the website-focused home showcase.

The cover stills are stored locally as WebP files. The video files stay on Vimeo.

## Run locally

Use Node 22 or later. Copy `.env.example` to `.env.local` and set the project's Supabase URL and browser-safe anon key to enable the dashboard and contact submissions. The public site can be previewed without these values; sign-in and inquiry submission will not work in that mode.

```sh
npm ci
npm run typecheck
npm run build
npm run dev
```

## Before publishing on Vercel

1. Import the project as **Vite**, with `npm run build` and output folder `dist`. Use the same VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY as your existing BoldSync site if retaining its data. Do not add any Supabase service-role key or Resend credentials as VITE variables. The included rewrite lets direct links such as /work/world-intermedia-network and /admin work after refresh.
2. Back up the database and apply the supplied migrations to a staging copy or preview backend first. For an existing database brought up to date by Bolt, the two new migrations start with `20261201120000` and `20261201130100`; do not re-run the earlier seed scripts manually. They preserve existing projects, keep legacy entries as drafts, and add the two portfolio projects and their supplied desktop screenshots. Only publish projects you want visitors to see. Confirm Supabase registration is disabled, because this project's existing access policies assume that all authenticated users are staff.
3. Sign in to /admin using the existing staff account. In **Portfolio**, the supplied desktop screenshots for **World Intermedia Network** and **MASS Tech Ltd** are prefilled on blank records. The mobile screenshot fields are optional and remain blank. To replace or add a screenshot, use a hosted HTTPS URL or a bundled path under `/images/portfolio/`. Verify both screenshots on Home, Work and their project pages. On the preview backend, unpublish a test project and check that it disappears in a signed-out browser.
4. Confirm the **Services**, **Client proof**, **Studio values**, and **Inquiries** sections represent the public site. The old Stats page no longer appears in the dashboard. Its underlying data has not been deleted by this edit. The hero, process and FAQ copy remain source-managed.
5. Configure the Supabase `send-email` Edge Function if you want inbox notifications and dashboard replies. Set the server-side `RESEND_API_KEY` and `BOLDSYNC_FROM_EMAIL` (for example, `BoldSync <info@boldsyncrw.com>` only after the sending domain is verified in Resend) and deploy the updated function. A valid quote submission is saved to the Supabase inquiries table; email notification is separate. Submit one labelled test inquiry from the Vercel preview, verify it appears under **Inquiries**, and separately verify receipt at `info@boldsyncrw.com` before sending traffic.

### Portfolio and photo credits

The Work filter can be set on each project in **Admin → Portfolio**. Existing website projects retain their category. The homepage client strip uses the approved marks listed in `src/lib/clientProof.ts`. The six supplied marks have cropped, transparent SVG wrappers, and the strip is not linked. Client records in Admin are independent from the asset list.

The Studio and homepage use the same [illustrative stock photograph of a collaboration in Lagos](https://www.pexels.com/photo/team-collaboration-meeting-in-lagos-office-30689114/) under the [Pexels License](https://www.pexels.com/license/). It does not depict BoldSync staff.

## Project layout, logos and client reviews update

This update is based on the current BoldSync production source. Deploy the ZIP using the existing GitHub/Vercel workflow. There is no new SQL needed for the project layouts, related work or logos. Those features continue using the existing portfolio records.

To enable review management, run only `supabase/migrations/20261201211000_add_client_reviews.sql` in the existing Supabase project. It creates a table with Row Level Security and does not change the portfolio, inquiries, or auth settings. Keep public registration disabled, as authenticated accounts are staff on this project.

In **Admin → Reviews**, add a client quote approved for public use and check **Show on the homepage**. Only published entries appear. The section is hidden while it is empty. Do not use Craftriva's demo testimonials. The client logo vectors are traced from the original supplied artwork and existing marks; an official master remains preferable for very fine lettering.

## Services and fitted logos

This source update replaces the Services page layout and keeps service descriptions
and deliverables managed in Admin. Website builds and redesigns lead to the same
inquiry form with the service already selected. The logo strip uses the supplied
MASS Tech and KICS masters and tighter bounds for the other marks. Its gray
default, color on hover, and pause control are retained.

No SQL or configuration changes are needed for this update. Keep the existing
Supabase and Vercel settings and deploy the updated source as usual.

### Website package onboarding

The feature is off unless `VITE_WEBSITE_AGREEMENTS_ENABLED=true`. Do not enable it before the backend is tested. Deploy the additive `create_website_agreements` Supabase migration and the separate `website-agreements` Edge Function. Do not replace the existing inquiry email function.

Configure server secrets `BOLDSYNC_AGREEMENT_ADMIN_EMAILS` (confirmed Supabase login email allowlist), `BOLDSYNC_AGREEMENT_PROVIDER` (verified legal provider), `BOLDSYNC_BANK_NAME`, `BOLDSYNC_BANK_HOLDER` and `BOLDSYNC_BANK_ACCOUNT`. Reuse the existing `RESEND_API_KEY` and `BOLDSYNC_FROM_EMAIL` if configured. Use `BOLDSYNC_AGREEMENT_ORIGINS` for an explicit preview origin. Never put these values in Vite or send real transfers or client emails during a smoke test. Use test credentials and a designated test address in a staging project.

The marketing price excludes tax. The admin enters the exact pre-tax project fee and applicable tax amount separately; the system adds them and calculates the deposit from the payable total. No tax rate is guessed. All three packages use a three-week build timeline after the deposit clears and the agreed project materials are received. Review all terms, particularly any late fee, with qualified local counsel before client use. Confirm the version and client email before sharing the private approval link; the link itself is a bearer capability. Do not put it into logs, third-party tracking, or shared messages. A change request stops approval until a revised quote is issued. The approved PDF is generated server-side from the saved quote and stored before email is attempted. The existing inquiries pipeline is unchanged. Deposits are confirmed only after matching a bank transfer; kickoff needs confirmed materials and deposit, and the saved date is independent of email delivery.
