import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusChip } from "../components/status-chip";
import { ValueCell } from "../components/value-cell";

describe("StatusChip", () => {
  it("renders live tone", () => {
    render(<StatusChip tone="live">Live</StatusChip>);
    expect(screen.getByText("Live")).toBeTruthy();
  });
});

describe("ValueCell", () => {
  it("renders label and value", () => {
    render(<ValueCell label="engine_rpm" value="9421" />);
    expect(screen.getByText("engine_rpm")).toBeTruthy();
    expect(screen.getByText("9421")).toBeTruthy();
  });
});
