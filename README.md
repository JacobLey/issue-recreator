# Issue recreator

A blank template for reproducing bugs reported to other projects. Each reproduction lives on its own branch, so `main`
stays empty and every branch starts from the same toolchain: a devcontainer with Node and pnpm pinned.

A reviewer should only have to read the bug. The template carries the setup (Node, pnpm, a devcontainer) so a branch
doesn't, and a branch adds only what shows the bug: its dependencies, the files that trigger it, and a README saying how
to read the result. A reproduction usually demonstrates something failing, so it has no lint, build, test or task
setup unless the bug is in one of those.

## Starting a reproduction

1. Branch from `main`, named after the bug (e.g. `swc-resolve`).
2. Add the smallest code that shows the bug, with dependencies pinned to the exact versions in the report.
3. Replace this README with the steps, ending in what happens and what should have happened:

```md
# <project>: <short description>

Reproduces <link to the issue>.

1. `pnpm install` (the devcontainer runs it on creation)
2. `<command>`: <what happens>

Expected: <what should happen>
```
