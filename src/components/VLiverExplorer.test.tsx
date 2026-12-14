import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { VLiverExplorer } from "./VLiverExplorer";

describe("VLiverExplorer", () => {
  it("初期表示で全国の公開済み一覧を出す", () => {
    render(<VLiverExplorer />);
    expect(screen.getByText("全国の Vライバー")).toBeInTheDocument();
    const count = screen.getByTestId("result-count");
    expect(count.textContent).toMatch(/\d+ 件/);
    expect(screen.getByTestId("vliver-list")).toBeInTheDocument();
    expect(screen.queryByTestId("vliver-vl-tokyo-pending")).not.toBeInTheDocument();
  });

  it("地図の都道府県クリックで一覧が絞り込まれる", async () => {
    const user = userEvent.setup();
    render(<VLiverExplorer />);

    await user.click(screen.getByTestId("pref-01"));
    expect(screen.getByText("北海道の Vライバー")).toBeInTheDocument();
    expect(screen.getByTestId("vliver-vl-hokkaido-aurora")).toBeInTheDocument();
    expect(screen.queryByTestId("vliver-vl-tokyo-neon")).not.toBeInTheDocument();
  });

  it("検索クエリで名前を絞り込める", async () => {
    const user = userEvent.setup();
    render(<VLiverExplorer />);

    await user.type(screen.getByTestId("search-query"), "たこ焼き");
    expect(screen.getByTestId("vliver-vl-osaka-takoyaki")).toBeInTheDocument();
    const list = screen.getByTestId("vliver-list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(1);
  });

  it("プラットフォーム絞り込みができる", async () => {
    const user = userEvent.setup();
    render(<VLiverExplorer />);

    await user.selectOptions(screen.getByTestId("filter-platform"), "showroom");
    const list = screen.getByTestId("vliver-list");
    const items = within(list).getAllByRole("listitem");
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.textContent).toContain("SHOWROOM");
    }
  });

  it("全国表示に戻せる", async () => {
    const user = userEvent.setup();
    render(<VLiverExplorer />);

    await user.click(screen.getByTestId("pref-47"));
    expect(screen.getByText("沖縄県の Vライバー")).toBeInTheDocument();
    await user.click(screen.getByTestId("clear-prefecture"));
    expect(screen.getByText("全国の Vライバー")).toBeInTheDocument();
  });
});
