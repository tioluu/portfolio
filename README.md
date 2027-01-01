# Tolu Babalola: portfolio

My personal site. It covers who I am, what I've built, and what I do off the clock.

I designed it first, then built it in Next.js to relearn it properly.

## Pages

| Route | What's there |
| --- | --- |
| `/` | About: what I'm doing now, how I got here, where I studied |
| `/work` | Projects, experience and toolbox |
| `/off-the-clock` | Music, football, games and the rest |
| `/admin` | Where I edit the content. Only my GitHub account can sign in |
| `/api/projects` and others | The same content as read-only JSON |
| Anything else | A terminal-style 404 page |

## Built with

- [Next.js](https://nextjs.org) (App Router) and React
- [Tailwind CSS](https://tailwindcss.com)
- PostgreSQL on [Neon](https://neon.com), with [Prisma](https://www.prisma.io)
- [NextAuth.js](https://next-auth.js.org) for the GitHub sign-in
- Inter and JetBrains Mono, loaded with `next/font`

## Run it locally

You need Node.js 22.12 or newer and a PostgreSQL database.

```bash
git clone https://github.com/tioluu/portfolio.git
cd portfolio
npm install
cp .env.example .env   # then fill in the values
npm run db:migrate     # creates the tables
npm run db:seed        # adds the starting content, only if the database is empty
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Where things are

```
src/app/          pages, layout and global styles
src/app/admin/    the admin page, its forms and the actions that save changes
src/app/api/      the read-only API and the sign-in routes
src/lib/          database, cached queries, sign-in rules, and what can be edited
prisma/           tables, migrations and starting content
src/components/   Header, Footer, and the sections every page is made of
public/           my CV
```

## How editing works

The pages read from the database and are cached. Saving in `/admin` clears that cache, so a change shows on the site without a new deploy. Sections and their items can be added, reordered, hidden or removed. Every save checks who is signed in, not only the page.

## Contact

- [LinkedIn](https://www.linkedin.com/in/ipinnuoluwa)
- [Twitter](https://x.com/tiolu_ip)
- [babalola.it@gmail.com](mailto:babalola.it@gmail.com)
