"""Run with Playwright installed; BROWSER_PATH optionally selects Chromium."""
import functools
import http.server
import os
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright


def main():
    root = Path(__file__).resolve().parents[1]
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    origin = f"http://127.0.0.1:{server.server_port}"
    try:
        with sync_playwright() as playwright:
            options = {"headless": True}
            if os.environ.get("BROWSER_PATH"):
                options["executable_path"] = os.environ["BROWSER_PATH"]
            browser = playwright.chromium.launch(**options)
            for width in (390, 1440):
                page = browser.new_page(viewport={"width": width, "height": 900})
                errors = []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.goto(origin + "/foundations.html")
                form = page.locator('#panel-headers .learning-quiz')
                for i, answer in enumerate((0, 1, 2)):
                    form.locator(f'input[name="headers-{i}"][value="{answer}"]').check()
                form.get_by_role('button', name='Check answers').click()
                assert '3/3 correct' in form.get_by_role('status').inner_text()
                assert page.evaluate("JSON.parse(localStorage.getItem('cyberplayground-quiz-headers')).score") == 3
                box = form.bounding_box()
                assert box['x'] + box['width'] <= width + 1
                form.get_by_role('button', name='Retry', exact=True).click()
                assert form.locator('input:checked').count() == 0
                page.reload()
                assert 'Last score: 3/3' in page.locator('#panel-headers .learning-quiz').inner_text()
                page.goto(origin + '/simulator/index.html')
                page.locator('#beginBtn').click()
                checkpoint = page.locator('#labBody .learning-quiz')
                checkpoint.wait_for()
                assert checkpoint.locator('fieldset').count() == 3
                for path in ('/tools/network.html', '/labs/safe-dom.html'):
                    page.goto(origin + path)
                    assert page.locator('.learning-quiz fieldset').count() == 3
                assert not errors, errors
                page.close()
            page = browser.new_page()
            page.add_init_script("Object.defineProperty(window, 'localStorage', {get() { throw new Error('blocked'); }});")
            page.goto(origin + '/labs/safe-dom.html')
            form = page.locator('.learning-quiz')
            for i, answer in enumerate((2, 1, 2)):
                form.locator(f'input[name="input-{i}"][value="{answer}"]').check()
            form.get_by_role('button', name='Check answers').click()
            assert '3/3 correct' in form.get_by_role('status').inner_text()
            assert 'Storage unavailable' in form.get_by_role('status').inner_text()
            browser.close()
        print('Browser checkpoints passed: desktop, mobile, scoring, retry, persistence, blocked storage and simulator integration.')
    finally:
        server.shutdown()


if __name__ == '__main__':
    main()
