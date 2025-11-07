import { render } from "@testing-library/react";
import { screen } from "@testing-library/dom";
import userEvent from "@testing-library/user-event";
import TodoApp from "../components/TodoApp";
import { describe, expect, test } from "vitest";

describe("TodoApp", () => {
  test("renders heading and input", () => {
    render(<TodoApp />);
    expect(screen.getByText("Todo List")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Add a new task")).toBeInTheDocument();
  });

  test("adds a new task when user types and clicks Add", async () => {
    render(<TodoApp />);
    const input = screen.getByPlaceholderText("Add a new task");
    const button = screen.getByText("Add");

    await userEvent.type(input, "Buy milk");
    await userEvent.click(button);

    expect(screen.getByText("Buy milk")).toBeInTheDocument();
  });

  test("does not add an empty task", async () => {
    render(<TodoApp />);
    const button = screen.getByText("Add");

    await userEvent.click(button);

    // no list items should exist
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });
});
