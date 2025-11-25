# Example Mono-Repo of two React apps that may share a lot of code

- This setup was created to test a repo setup to develop and build two react apps that share a lot of code between them
- One app is for Internal use and the other is customer facing.

> The main challenge of this setup is making sure we have tsconfig.json and vite.config.ts properly setup to resolve the ts path aliases. Other than that it is pretty simple. Two React apps that basically share the same dependencies and that will import components from shared or eachother if needed and create seperate builds.
