import express from "express";
import fetch from "node-fetch";

const app = express();

app.get("/img", async (req, res) => {
  const url = req.query.url;
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
        "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Referer": "https://www.superherodb.com/",
        "Connection": "keep-alive"
      },
      redirect: "follow"
    });
    if (!response.ok) throw new Error("Image fetch failed");
    const contentType = response.headers.get("content-type");
    res.set("Content-Type", contentType);
    const buffer = await response.arrayBuffer();
    res.send(Buffer.from(buffer));
  } catch (err) {
    // Fallback image (SVG)
    res.set("Content-Type", "image/svg+xml");
    res.send(`<svg xmlns='http://www.w3.org/2000/svg' width='96' height='96'><rect width='100%' height='100%' fill='#eee'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#888' font-size='14'>No Image</text></svg>`);
  }
});

app.listen(4000);
