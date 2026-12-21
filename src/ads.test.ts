import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { pickAd } from "./ads.ts";

const manifest = JSON.parse(readFileSync("public/ads.json", "utf8"));

test("기한이 지난 광고는 고르지 않고, 기한 당일까지는 고른다", () => {
  const ads = [{ src: "old", until: "2026-12-31" }, { src: "always" }];
  assert.equal(pickAd(ads, "2026-12-31", () => 0)?.src, "old");
  assert.equal(pickAd(ads, "2027-01-01", () => 0)?.src, "always");
  assert.equal(pickAd(ads, "2027-01-01", () => 0.999)?.src, "always");
  assert.equal(pickAd([ads[0]], "2027-01-01"), null);
});

test("ads.json 의 파일이 모두 있고, 기한이 다 지나도 보여줄 광고가 남는다", () => {
  for (const kind of ["banners", "videos"]) {
    for (const ad of manifest[kind]) assert.ok(existsSync(`public/${ad.src}`), ad.src);
    assert.ok(pickAd(manifest[kind], "2099-01-01"));
  }
});
