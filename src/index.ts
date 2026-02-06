#! /usr/bin/env bun

import { render } from "ink";
import { TUI } from "./tui";

if (process.argv[2] == "agent") {
  import("./agent");
} else render(TUI());
