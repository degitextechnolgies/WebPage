import asyncio
import os
from playwright.async_api import async_playwright

async def capture():
    output_dir = r"C:\Users\mcabh\.gemini\antigravity\brain\4e1ef98d-7bbf-45d1-9cfd-91b44ba15308"
    os.makedirs(output_dir, exist_ok=True)
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        
        # 1. Exact Reference Ratio Viewport: 1400x1050
        page = await browser.new_page(viewport={"width": 1400, "height": 1050})
        await page.goto("http://localhost:5174", wait_until="networkidle")
        await asyncio.sleep(2.5)
        path1 = os.path.join(output_dir, "screenshot_1400x1050.png")
        await page.screenshot(path=path1)
        print("Captured 1400x1050:", path1)
        await page.close()

        # 2. Desktop Full HD: 1920x1080
        page = await browser.new_page(viewport={"width": 1920, "height": 1080})
        await page.goto("http://localhost:5174", wait_until="networkidle")
        await asyncio.sleep(2.0)
        path2 = os.path.join(output_dir, "screenshot_1920x1080.png")
        await page.screenshot(path=path2)
        print("Captured 1920x1080:", path2)
        await page.close()
        
        # 3. Laptop: 1440x900
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await page.goto("http://localhost:5174", wait_until="networkidle")
        await asyncio.sleep(2.0)
        path3 = os.path.join(output_dir, "screenshot_1440x900.png")
        await page.screenshot(path=path3)
        print("Captured 1440x900:", path3)
        await page.close()
        
        # 4. Mobile: 390x844
        page = await browser.new_page(viewport={"width": 390, "height": 844})
        await page.goto("http://localhost:5174", wait_until="networkidle")
        await asyncio.sleep(2.0)
        path4 = os.path.join(output_dir, "screenshot_390x844.png")
        await page.screenshot(path=path4)
        print("Captured 390x844:", path4)
        await page.close()
        
        await browser.close()

if __name__ == "__main__":
    asyncio.run(capture())
import asyncio
import os
from playwright.async_api import async_playwright

async def capture():
    output_dir = r"C:\Users\mcabh\.gemini\antigravity\brain\4e1ef98d-7bbf-45d1-9cfd-91b44ba15308"
    os.makedirs(output_dir, exist_ok=True)
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        
        # 1. Exact Reference Ratio Viewport: 1400x1050
        page = await browser.new_page(viewport={"width": 1400, "height": 1050})
        await page.goto("http://localhost:5174", wait_until="networkidle")
        await asyncio.sleep(2.5)
        path1 = os.path.join(output_dir, "screenshot_1400x1050.png")
        await page.screenshot(path=path1)
        print("Captured 1400x1050:", path1)
        await page.close()

        # 2. Desktop Full HD: 1920x1080
        page = await browser.new_page(viewport={"width": 1920, "height": 1080})
        await page.goto("http://localhost:5174", wait_until="networkidle")
        await asyncio.sleep(2.0)
        path2 = os.path.join(output_dir, "screenshot_1920x1080.png")
        await page.screenshot(path=path2)
        print("Captured 1920x1080:", path2)
        await page.close()
        
        # 3. Laptop: 1440x900
        page = await browser.new_page(viewport={"width": 1440, "height": 900})
        await page.goto("http://localhost:5174", wait_until="networkidle")
        await asyncio.sleep(2.0)
        path3 = os.path.join(output_dir, "screenshot_1440x900.png")
        await page.screenshot(path=path3)
        print("Captured 1440x900:", path3)
        await page.close()
        
        # 4. Mobile: 390x844
        page = await browser.new_page(viewport={"width": 390, "height": 844})
        await page.goto("http://localhost:5174", wait_until="networkidle")
        await asyncio.sleep(2.0)
        path4 = os.path.join(output_dir, "screenshot_390x844.png")
        await page.screenshot(path=path4)
        print("Captured 390x844:", path4)
        await page.close()
        
        await browser.close()

if __name__ == "__main__":
    asyncio.run(capture())

