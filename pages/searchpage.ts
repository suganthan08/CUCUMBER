// pages/SearchPage.ts
import { BasePage } from "./Basepage";

export class SearchPage extends BasePage {
  async search(item: string) {
    await this.page.fill("#searchBox", item);
  }

  async isResultVisible(): Promise<boolean> {
    return await this.page.isVisible("div.rt-tbody");
  }
}
