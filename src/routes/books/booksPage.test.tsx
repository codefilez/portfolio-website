import React from "react";
import { render, screen } from "@testing-library/react";
import { App } from "../../components/App";

test("the books page lists the current shelf", () => {
  window.history.pushState({}, "", "/books");
  render(<App />);

  expect(screen.getByText("Domain-Driven Design")).toBeTruthy();
  ["Designing Data-Intensive Applications", "Accelerate", "The Staff Engineer's Path"].forEach((title) =>
    expect(screen.queryByText(title)).toBeNull(),
  );
});
