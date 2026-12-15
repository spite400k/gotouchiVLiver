import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@vercel/analytics/next", () => ({
  Analytics: () => <div data-testid="vercel-analytics" />,
}));

vi.mock("next/font/google", () => ({
  Shippori_Mincho: () => ({ variable: "--font-display" }),
  M_PLUS_Rounded_1c: () => ({ variable: "--font-body" }),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
    className?: string;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("./globals.css", () => ({}));

import RootLayout from "./layout";

describe("RootLayout", () => {
  it("ルートレイアウトに Vercel Analytics を含む", () => {
    render(
      <RootLayout>
        <main>子コンテンツ</main>
      </RootLayout>,
    );

    expect(screen.getByText("子コンテンツ")).toBeInTheDocument();
    expect(screen.getByTestId("vercel-analytics")).toBeInTheDocument();
  });
});
