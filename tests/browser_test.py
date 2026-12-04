"""Opens index.html in headless Chrome with mocked Sanity responses and checks every screen.
Run: cd tests && npm install && python3 -I browser_test.py   (prints JSON; screenshots go to tests/shots/)
"""
import json, os, subprocess, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
html = (HERE.parent / "index.html").resolve()
mock = subprocess.run(["node", str(HERE / "run-query.mjs")], capture_output=True, text=True, check=True).stdout
out = HERE / "shots"; out.mkdir(exist_ok=True)
results = {}
with sync_playwright() as p:
    chrome = next((c for c in [os.environ.get("CHROME"), "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"] if c and os.path.exists(c)), None)
    b = p.chromium.launch(executable_path=chrome, args=["--no-sandbox"])
    def page_for(query, route_mode):
        pg = b.new_page(viewport={"width":440,"height":900})
        errs, dialogs, reqs = [], [], []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("dialog", lambda d: (dialogs.append(d.message), d.dismiss()))
        def handle(route):
            reqs.append(route.request.url)
            if route_mode == "ok": route.fulfill(status=200, content_type="application/json", body=mock)
            elif route_mode == "fail": route.fulfill(status=500, body="err")
            else: route.abort()
        pg.route("**/*.apicdn.sanity.io/**", handle)
        pg.route("https://fonts.googleapis.com/**", lambda r: r.abort())
        pg.route("https://cdn.sanity.io/**", lambda r: r.abort())
        pg.goto(html.as_uri() + query)
        pg.wait_for_timeout(800)
        return pg, errs, dialogs, reqs
    # 1. No project configured -> sample content, no network calls
    pg, errs, dialogs, reqs = page_for("#home", "ok")
    results["sample_mode"] = {"banner": pg.inner_text("#protoBanner"), "requests": len(reqs), "errors": errs,
        "h2s": pg.locator("h2").all_inner_texts()}
    pg.close()
    # 2. CMS mode
    pg, errs, dialogs, reqs = page_for("?sanity=abc123de#home", "ok")
    results["cms_home"] = {"banner": pg.inner_text("#protoBanner"), "request_host": reqs[0].split("/")[2] if reqs else None,
        "has_today_param": "%24today=%222026-" in reqs[0] if reqs else None,
        "home_banner": pg.locator(".card").first.inner_text(), "errors": errs}
    pg.screenshot(path=str(out/"cms-home.png"))
    pg.click("text=See events"); pg.wait_for_timeout(200)
    results["banner_link_goes_to"] = pg.evaluate("location.hash")
    results["events"] = pg.locator(".event").all_inner_texts()
    pg.screenshot(path=str(out/"cms-events.png"))
    pg.evaluate("go('stories')"); pg.wait_for_timeout(200)
    results["story_titles"] = pg.locator(".story-thumb .t").all_inner_texts()
    results["injected_img_tags"] = pg.locator("main img").count()
    pg.locator("button:has(.story-thumb)").nth(1).click(); pg.wait_for_timeout(200)
    results["xss_story_body"] = pg.locator("main p").all_inner_texts()
    results["xss_story_has_sample_tag"] = pg.locator("main .sample-tag").count()
    results["strong_count"] = pg.locator("main p strong").count()
    pg.screenshot(path=str(out/"cms-story.png"))
    pg.evaluate("go('thought')"); pg.wait_for_timeout(200)
    results["thought"] = pg.inner_text("main")[:300]
    results["thought_link"] = pg.locator("main a").first.get_attribute("href")
    pg.screenshot(path=str(out/"cms-thought.png"))
    results["dialogs"] = dialogs; results["cms_errors"] = errs
    pg.close()
    # 3. Sanity down -> falls back to samples
    pg, errs, dialogs, reqs = page_for("?sanity=abc123de#stories", "fail")
    results["fail_mode"] = {"banner": pg.inner_text("#protoBanner"), "stories": len(pg.locator(".story-thumb").all()), "errors": errs}
    pg.close()
    # 4. Bad project id in URL is ignored
    pg, errs, dialogs, reqs = page_for("?sanity=evil.com/x#home", "ok")
    results["bad_id"] = {"requests": len(reqs), "banner": pg.inner_text("#protoBanner")}
    pg.close()
    b.close()
print(json.dumps(results, indent=1))
