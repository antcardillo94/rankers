# Blog editor

Articles are written in the browser at [app.pagescms.org](https://app.pagescms.org/). Each save becomes a commit in this repository, and Vercel rebuilds the site from it.

## Connect it once

1. Open https://app.pagescms.org/ and sign in with GitHub.
2. When asked, install the Pages CMS GitHub App on the account that owns this repository. Choose **Only select repositories** and pick `rankers`.
3. Back in Pages CMS, search for `rankers` and open it. If it's missing, check the app under **Account → Installations**.
4. Choose the branch in the branch menu. Use `main` to publish on rankers.so. Any other branch only changes its own preview.

The editor reads `.pages.yml` from the branch you choose, so it has to be on that branch.

## Write and publish

1. Open **Blog articles** and choose **New article**.
2. Fill in the title, URL slug and short description.
3. Upload a cover image and describe it in **Alt text**.
4. Write in the **Article** field. Type `/` to add a heading, table or image. Start with Heading 2.
5. Pick a category and set the publish date.
6. Leave **Draft** on and save to keep it off the website.
7. Turn **Draft** off and save to publish. The site updates once Vercel finishes building, normally within a couple of minutes.

To edit an article, open it, change it and save. SEO title, meta description and social settings are in **SEO and social settings**. To unpublish, turn **Draft** on and save.

Good to know:

- Changing the title never changes the address. Changing the URL slug does, and the old address stops working.
- After **Duplicate**, enter a new slug. If you forget, the copy gets a temporary address and the original keeps its own.
- Upload images instead of pasting them from another website. The site only loads its own images.
- This repository is public. Drafts stay off the website, but anyone can read them on GitHub.
- Add categories under **Blog categories**. A category appears on the site once it has a published article.

If the site doesn't update, open the project in Vercel and check the latest deployment. A failed build leaves the current site as it is.

## Scheduled articles

An article with a future publish date stays hidden until the site is rebuilt on or after that date. Any later save triggers a rebuild. To have it happen automatically, set this up once:

1. In Vercel, open the project, then **Settings → Git → Deploy Hooks**. Create a hook for the `main` branch and copy its URL.
2. In GitHub, open the repository, then **Settings → Secrets and variables → Actions**. Add a repository secret named `VERCEL_DEPLOY_HOOK` with that URL as its value. Never put the URL in a file.
3. Open **Actions → Publish scheduled articles → Run workflow** to test it. A new deployment should appear in Vercel.

`.github/workflows/scheduled-posts.yml` then checks every day at 10:17 UTC and rebuilds the site if an article is due. It only runs once it is on `main`. GitHub can start it late, and it pauses scheduled workflows in public repositories after 60 days without a commit. GitHub sends an email first, and one click turns it back on.
