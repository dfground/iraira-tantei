"""全件を最後まで解いて、画面の崩れとエラーを確認する。使い方: python3 tests/ui_check.py [画像の保存先]"""
import pathlib, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
URL = (ROOT / "app/src/main/assets/index.html").as_uri()
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
if OUT: OUT.mkdir(parents=True, exist_ok=True)
SIZES = {"phone": (360, 740), "tablet": (800, 1280), "wide": (1280, 800)}

with sync_playwright() as p:
    b = p.chromium.launch()
    for name, (w, h) in SIZES.items():
        ctx = b.new_context(viewport={"width": w, "height": h}, has_touch=True, reduced_motion="reduce")
        pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)

        def look(tag):
            assert pg.evaluate("document.documentElement.scrollWidth <= innerWidth"), (name, tag, "横にはみ出し")
            bad = pg.evaluate("[...document.querySelectorAll('button,p,h1,h2,li,.minds div')].filter(e=>e.offsetParent&&(e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().right>innerWidth+1)).map(e=>e.innerText)")
            assert not bad, (name, tag, bad)
            small = pg.evaluate("[...document.querySelectorAll('button')].filter(e=>e.offsetParent&&(e.offsetHeight<48||e.offsetWidth<44)).map(e=>e.innerText)")
            assert not small, (name, tag, small)
            if OUT: pg.screenshot(path=str(OUT / f"{name}_{tag}.png"), full_page=True)

        def pick(i): pg.click(f'#panel [data-i="{i}"]')
        def nxt(): pg.click("#next")

        def sort(c, id=None):
            """難事件: はずれを混ぜると戻され、役立つ3つで進む"""
            off = [i for i, k in enumerate(c["clues"]) if k.get("off")]; use = [i for i in range(len(c["clues"])) if i not in off]
            if not off: return
            if id:
                for i in (use[0], use[1], off[0]): pick(i)
                look(id + "_2pick"); pick(use[2]); assert "3つまで" in pg.inner_text("#panel .say")
                nxt(); assert pg.locator("#panel .no").count() == 1 and not pg.is_visible("#next"); look(id + "_2ng"); pick(use[2])
            else:
                for i in use: pick(i)
            nxt(); assert pg.locator(".temp").count() == 1

        def solve(c, id=None):
            right = [i for i, x in enumerate(c["cause"]) if not x.get("no")]
            for j, i in enumerate(right):
                pick(i)
                if j < len(right) - 1: assert pg.locator("#panel .hit").count() == j + 1; id and look(id + "_4b")
            id and look(id + "_5"); nxt()

        pg.goto(URL); look("home"); assert pg.locator("[data-case]").count() == 12
        for n in range(12):
            c = pg.evaluate(f"CASES[{n}]"); id = c["id"]
            pg.click(f'[data-case="{n}"]'); look(id + "_1")
            for k in c["clues"]:
                box = pg.locator(f'[data-clue="{k["id"]}"]').bounding_box()
                assert min(box["width"], box["height"]) >= 44, (name, id, k["id"], box)
                pg.locator(f'[data-clue="{k["id"]}"]').click()
            assert pg.locator(".found").count() == len(c["clues"]), (name, id); look(id + "_2"); nxt(); sort(c, id)
            pick(n % 5 + 1); look(id + "_3"); nxt()
            pick(1); assert pg.locator(".look").count() == 1, (name, id); look(id + "_4"); pick(2); solve(c, id)
            pick(n % 3); look(id + "_6"); nxt()
            for i, x in enumerate(c["words"]):
                if x["k"] != "good": pick(i); look(f"{id}_7{x['k']}"); nxt()
            look(id + "_7")
            goods = [i for i, x in enumerate(c["words"]) if x["k"] == "good"]
            for j, i in enumerate(goods):
                if j:  # もう1つの正解も最後まで通ることを見る
                    pg.click(f'[data-case="{n}"]')
                    for k in c["clues"]: pg.locator(f'[data-clue="{k["id"]}"]').click()
                    nxt(); sort(c); pick(1); nxt(); solve(c); pick(0); nxt()
                pick(i); look(f"{id}_8{j}"); nxt(); pick(1); look(id + "_9"); pick(0); look(id + "_9end"); nxt()
                assert pg.is_visible("#home")
        # 何もない所を2回押すと、残りの手がかりが光る
        pg.click('[data-case="0"]')
        for _ in range(2): pg.locator("#stage>svg").click(position={"x": 5, "y": 5})
        assert pg.locator(".hint").count() == 3; look("hint")
        assert pg.evaluate("appBack()") is True and pg.is_visible("#home") and pg.evaluate("appBack()") is False
        assert pg.evaluate("localStorage.length") == 0 and not errs, (name, errs)
        print(name, "OK"); ctx.close()
    b.close()
