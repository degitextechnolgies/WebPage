import asyncio, os
from playwright.async_api import async_playwright

async def capture():
    out = r'c:\Users\mcabh\OneDrive\Desktop\Projects\Degitex2\screenshots'
    os.makedirs(out, exist_ok=True)
    sizes = [(1920,1080),(1440,900),(1366,768),(390,844)]
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        for w,h in sizes:
            page = await browser.new_page(viewport={'width': w, 'height': h})
            await page.goto('http://localhost:5173/', wait_until='networkidle')
            await asyncio.sleep(3.0)
            path = os.path.join(out, f'shot_{w}x{h}.png')
            await page.screenshot(path=path, full_page=True)
            print('Captured', w, 'x', h, '->', path)
            await page.close()
        await browser.close()

asyncio.run(capture())
