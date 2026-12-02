# carma dev deployment

This repository holds the build of one app from the `dev` branch of [cismet/carma](https://github.com/cismet/carma). Which app it is: look for this repository's name as `prj` of the `dev` target in `deployment-config.json` of cismet/carma, or find it on the dashboard.

- Address: `https://carma-dev-deployments.github.io/<repository>/`, also in the website field of this repository
- All dev deployments with commit and live version: https://carma-dev-deployments.github.io/

## How it works

- `deployment.yml` in cismet/carma builds the apps that a push to `dev` touches and replaces the `gh-pages` branch of each with the new build. The commit message there names the carma commit: `deploy: cismet/carma@<sha>`.
- A single app can also be deployed by hand: Actions, Deployment, Run workflow, with the carma project name and target `dev`.
- When the repository does not exist yet, the first dev deploy creates it from [deployment_template](https://github.com/carma-dev-deployments/deployment_template) and turns on GitHub Pages.
- The live version, where there is one, comes from the same workflow with target `live`: a repository in another organization or a container image. Some apps also have a `stable` build here, in a repository ending in `-stable`, deployed by hand.

Nothing here is edited by hand; the source code is in cismet/carma. This file comes from deployment_template, the template every dev deployment repository is created from.

## License

MIT, see `LICENSE`.
