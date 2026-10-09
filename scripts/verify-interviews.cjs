async (page) => {
  const routes = [
    'people/',
    'people/liu-licai/',
    'people/he-long/',
    'people/li-shiyun/',
    'people/chen-ruijun/interview/',
    'people/li-lin/',
    'people/meng-yasen/',
    'people/bu-qun/',
  ];
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const reports = [];
  for (const [width, height] of [[1440, 900], [390, 844]]) {
    await page.setViewportSize({ width, height });
    for (const route of routes) {
      const response = await page.goto(`http://127.0.0.1:4323/${route}`);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: `output/playwright/interviews/${route.replaceAll('/', '-')}${width}.png` });
      const report = await page.evaluate(() => ({
        title: document.title,
        overflow: document.documentElement.scrollWidth - innerWidth,
        sections: document.querySelectorAll('.interview-prose section').length,
        brokenAnchors: [...document.querySelectorAll('.interview-index a[href^="#"]')].filter(a => !document.getElementById(a.hash.slice(1))).length,
      }));
      report.route = route;
      report.width = width;
      report.status = response.status();
      if (report.overflow || report.brokenAnchors || report.status !== 200) {
        throw new Error(JSON.stringify(report));
      }
      const figures = page.locator('.interview-archives img');
      if (await figures.count()) {
        await figures.last().scrollIntoViewIfNeeded();
        await page.waitForFunction(() => [...document.querySelectorAll('.interview-archives img')].every(img => img.complete && img.naturalWidth > 0));
      }
      reports.push(report);
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return reports;
}
