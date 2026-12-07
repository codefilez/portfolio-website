import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "../../components/App";

test("the nav leads to the about page", () => {
  window.history.pushState({}, "", "/");
  render(<App />);

  fireEvent.click(screen.getByRole("link", { name: "About" }));

  expect(screen.getByRole("heading", { level: 1, name: /I am/ })).toBeTruthy();
});

test("the story is told as who I am, family first", () => {
  window.history.pushState({}, "", "/about");
  const { container } = render(<App />);

  const chapters = screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent);
  expect(chapters).toEqual(["a husband", "a father", "a son", "a man", "a software engineer", "a chip off the old block"]);
  expect(container.querySelector(".MuiCard-root")).toBeNull();
  expect(screen.getByRole("link", { name: /workshop page/i })).toBeTruthy();
});

test("the home page mentions woodworking", () => {
  window.history.pushState({}, "", "/");
  render(<App />);

  expect(screen.getByText(/Woodworker/)).toBeTruthy();
  expect(screen.getByText("Offcut")).toBeTruthy();
});

test("the husband chapter shows us together", () => {
  window.history.pushState({}, "", "/about");
  render(<App />);

  const photo = screen.getByRole("img", { name: /Vanessa and me/ });

  expect(photo.closest("section")?.querySelector("h2")?.textContent).toBe("a husband");
});

test("the engineering chapter follows the path from the first job to the current one", () => {
  window.history.pushState({}, "", "/about");
  render(<App />);

  const chapter = screen.getByRole("heading", { name: "a software engineer" }).closest("section")?.textContent ?? "";

  const stops = ["John", "Amazon", "Toast"].map((employer) => chapter.indexOf(employer));
  expect(stops.every((at) => at >= 0)).toBe(true);
  expect(chapter).not.toMatch(/Label Insight/);
  expect(stops).toEqual([...stops].sort((a, b) => a - b));
});

test("dad's chapter shows a photo of dad and me", () => {
  window.history.pushState({}, "", "/about");
  render(<App />);

  const chapter = screen.getByRole("img", { name: /My dad and me/ }).closest("section");

  expect(chapter?.querySelector("h2")?.textContent).toBe("a man");
});

test("mom and the love of food share one chapter", () => {
  window.history.pushState({}, "", "/about");
  render(<App />);

  const chapter = screen.getByRole("heading", { name: "a son" }).closest("section");

  expect(chapter?.textContent).toMatch(/My mom.*birthday.*smoking meats/s);
});

test("mom's chapter shows a photo of mom and me", () => {
  window.history.pushState({}, "", "/about");
  render(<App />);

  const chapter = screen.getByRole("img", { name: /My mom and me/ }).closest("section");

  expect(chapter?.querySelector("h2")?.textContent).toBe("a son");
});

test("the father chapter opens with a photo of loading the boys into the car", () => {
  window.history.pushState({}, "", "/about");
  render(<App />);

  const chapter = screen.getByRole("img", { name: /Buckling our three boys/ }).closest("section");

  expect(chapter?.querySelector("h2")?.textContent).toBe("a father");
});
