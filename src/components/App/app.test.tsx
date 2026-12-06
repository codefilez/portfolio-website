import React from "react";
import { render, screen } from "@testing-library/react";
import { App } from "./app";

test("the home page offers the bookshelf and no blog", () => {
  render(<App />);

  expect(screen.getByRole("link", { name: /bookshelf/i })).toBeTruthy();
  expect(screen.queryAllByRole("link", { name: /blog/i })).toHaveLength(0);
  expect(screen.queryByText(/blog/i)).toBeNull();
});
