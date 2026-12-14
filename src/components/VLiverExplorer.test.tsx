import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { VLIVER_SEED } from "@/data/vlivers";
import { VLiverExplorer } from "./VLiverExplorer";

const catalog = VLIVER_SEED.filter((v) => v.status === "published");

describe("VLiverExplorer", () => {
  it("初期表示で公開カタログを出す", () => {
    render(<VLiverExplorer catalog={catalog} />);
    expect(screen.getByText("全国の Vライバー")).toBeInTheDocument();
    expect(screen.getByTestId("vliver-list")).toBeInTheDocument();
    const sample = screen.getByTestId("vliver-sample-map-demo");
    expect(sample).toBeInTheDocument();
    expect(within(sample).getByText("サンプル")).toBeInTheDocument();
    expect(within(sample).getByTestId("platform-badge-iriam")).toBeInTheDocument();
  });

  it("地図の都道府県クリックで一覧が絞り込まれる", async () => {
    const user = userEvent.setup();
    render(<VLiverExplorer catalog={catalog} />);

    await user.click(screen.getByTestId("pref-01"));
    expect(screen.getByText("北海道の Vライバー")).toBeInTheDocument();
    expect(screen.getByTestId("vliver-curated-onikiri-cyan")).toBeInTheDocument();
    expect(screen.getByTestId("pref-page-link")).toHaveAttribute(
      "href",
      "/prefectures/hokkaido",
    );
  });

  it("検索クエリで名前を絞り込める", async () => {
    const user = userEvent.setup();
    render(<VLiverExplorer catalog={catalog} />);

    await user.type(screen.getByTestId("search-query"), "根間");
    expect(screen.getByTestId("vliver-curated-nema-ui")).toBeInTheDocument();
    const list = screen.getByTestId("vliver-list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(1);
  });

  it("配信媒体で IRIAM を絞り込める", async () => {
    const user = userEvent.setup();
    render(<VLiverExplorer catalog={catalog} />);

    await user.selectOptions(screen.getByTestId("filter-platform"), "iriam");
    const list = screen.getByTestId("vliver-list");
    const items = within(list).getAllByRole("listitem");
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(
        within(item).getByTestId("platform-badge-iriam"),
      ).toBeInTheDocument();
    }
  });

  it("ご当地タグで絞り込める", async () => {
    const user = userEvent.setup();
    render(<VLiverExplorer catalog={catalog} />);

    await user.selectOptions(screen.getByTestId("filter-local-tag"), "公認");
    const list = screen.getByTestId("vliver-list");
    const items = within(list).getAllByRole("listitem");
    expect(items.length).toBeGreaterThan(0);
    for (const item of items) {
      expect(item.textContent).toContain("公認");
    }
  });

  it("初期都道府県コードを受け取れる", () => {
    render(<VLiverExplorer catalog={catalog} initialPrefectureCode="47" />);
    expect(screen.getByText("沖縄県の Vライバー")).toBeInTheDocument();
  });
});
