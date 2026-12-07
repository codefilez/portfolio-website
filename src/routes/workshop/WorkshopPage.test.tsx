import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "../../components/App";

test("the nav leads to the workshop, which shows each piece with a described photo", () => {
  window.history.pushState({}, "", "/");
  render(<App />);

  fireEvent.click(screen.getByRole("link", { name: "Workshop" }));

  const titles = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
  expect(titles).toEqual(["Stool", "Kids' room shelf", "Mallet", "Crosscut sled", "First workbench"]);
  expect(screen.getAllByRole("img", { name: /.{20,}/ })).toHaveLength(5);
});
