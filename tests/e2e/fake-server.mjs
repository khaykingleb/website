/**
 * A fake Supabase and a fake Notion in one, for the tests.
 *
 * The site loads its posts before a page reaches the browser, so a browser test
 * cannot replace them. Instead, the tests start the site with the address of
 * this server.
 */
import { createServer } from "node:http";

const port = Number(process.env.PORT);

// Must not be the id of a real page. The site caches pages by id, so a local
// build could show the fake text in a real post.
const NOTION_PAGE_ID = "00000000-0000-4000-8000-000000000000";

const posts = [
  {
    id: 2,
    title: "Fake post between two company posts",
    slug: "fake-post-between-company-posts",
    created_at: "2026-11-15T12:00:00Z",
  },
  {
    id: 1,
    title: "Fake post about signals",
    slug: "fake-post-about-signals",
    created_at: "2024-01-10T12:00:00Z",
  },
].map((post) => ({
  ...post,
  updated_at: null,
  description: "A post for the tests.",
  notion_page_id: NOTION_PAGE_ID,
  tags: ["fake"],
  image_url: `${post.slug}/img.webp`,
}));

const sentence = "The sampling rate sets the highest frequency of a signal. ";
// Long, so that the page scrolls and each heading can reach the top.
const paragraph = { type: "text", text: sentence.repeat(30) };

const postContent = [
  paragraph,
  { type: "header", text: "Sampling" },
  paragraph,
  { type: "sub_header", text: "Aliasing" },
  paragraph,
  { type: "header", text: "Spectrum" },
  paragraph,
  { type: "sub_header", text: "Windowing" },
  { type: "code", text: "rate = 16000" },
  paragraph,
  { type: "image", url: "https://example.com/tall.svg", heightPerWidth: 3 },
  // The same text as an earlier heading, which needs a link of its own.
  { type: "sub_header", text: "Aliasing" },
  paragraph,
  paragraph,
  paragraph,
];

const postBlocks = postContent.map(
  ({ type, text, url, heightPerWidth }, index) => ({
    id: `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`,
    type,
    parent_id: NOTION_PAGE_ID,
    properties: url ? { source: [[url]] } : { title: [[text]] },
    format: { block_aspect_ratio: heightPerWidth },
  }),
);

const pageBlock = {
  id: NOTION_PAGE_ID,
  type: "page",
  content: postBlocks.map(({ id }) => id),
};

const notionPage = {
  recordMap: {
    block: Object.fromEntries(
      [pageBlock, ...postBlocks].map((block) => [block.id, { value: block }]),
    ),
  },
};

createServer((request, response) => {
  const { pathname, searchParams } = new URL(
    request.url,
    `http://${request.headers.host}`,
  );
  /**
   * Answer the request with JSON.
   *
   * @param status - The HTTP status.
   * @param body - The value to send.
   */
  const respond = (status, body) => {
    response.writeHead(status, { "content-type": "application/json" });
    response.end(JSON.stringify(body));
  };

  if (pathname === "/notion/loadPageChunk") return respond(200, notionPage);
  if (pathname !== "/rest/v1/posts") {
    return respond(404, { message: `No fake answer for ${pathname}` });
  }

  const slugFilter = searchParams.get("slug");
  if (slugFilter === null) return respond(200, posts);

  // For the test of the error page.
  if (slugFilter === "eq.post-that-fails") {
    return respond(500, { message: "The database is down" });
  }

  const post = posts.find(({ slug }) => slugFilter === `eq.${slug}`);
  if (post) return respond(200, post);
  // The answer of Supabase when a query for a single row finds none.
  return respond(406, { code: "PGRST116", message: "No rows" });
}).listen(port, "127.0.0.1");
