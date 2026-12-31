<div align="center">

<img src="https://raw.githubusercontent.com/flisk-sh/flisk-emoji/main/apps/small/devex-roadmap.svg" width="88" height="88" alt="">

# Awesome DevTools

**Developer tools worth knowing, by topic, with GitHub stars and plain advice.**

This is the list behind the [DevEx Roadmap](https://roadmap.flisk.si), where you can compare the tools side by side.

**[Add your tool](#add-your-tool)** · [How we choose](#how-we-choose) · [The website](#the-website) · [Work on the code](#run-it-locally)

</div>

---

**Our advice** follows [public rules](_data/rubric.yml), the same for every tool. *Adopt*: stable, and many people use it. *Trial*: try it, it is still young, quiet or has few users. *Assess*: brand new. The tools to avoid for now are folded away at the end of a topic. In each topic the tools are in alphabetical order, ours too.

<!-- tools:start (made by scripts/build-readme.rb, do not change it here) -->

**395 tools in 8 topics:** [Package & build](#package--build) (53) · [Containers & clusters](#containers--clusters) (36) · [Inner loop](#inner-loop) (51) · [Dev environments](#dev-environments) (29) · [Monorepos & frameworks](#monorepos--frameworks) (41) · [Local services & data](#local-services--data) (47) · [AI & agents](#ai--agents) (85) · [Platform](#platform) (53)

## Package & build

Package managers, version managers, build tools and task runners. [Add a tool here](https://github.com/flisk-sh/awesome-devtools/edit/main/_data/tools/foundations.yml) · [See them on the radar](https://roadmap.flisk.si/radar/foundations/)

### Package managers

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Bun](https://bun.sh) | JavaScript runtime, package manager and bundler in one | Open source | [97.7k](https://github.com/oven-sh/bun) | Adopt |
| [Bundler](https://bundler.io) | Gem dependency manager for Ruby | Open source | [4k](https://github.com/rubygems/rubygems) | Adopt |
| [Cargo](https://doc.rust-lang.org/cargo/) | Rust's package manager and build tool | Open source | [16k](https://github.com/rust-lang/cargo) | Adopt |
| [Composer](https://getcomposer.org) | Dependency manager for PHP | Open source | [29.6k](https://github.com/composer/composer) | Adopt |
| [Conda](https://docs.conda.io) | Cross-language package and environment manager | Open source | [7.6k](https://github.com/conda/conda) | Adopt |
| [Deno](https://deno.com) | JavaScript and TypeScript runtime with built-in tooling | Open source | [109k](https://github.com/denoland/deno) | Adopt |
| [Go modules](https://go.dev/ref/mod) | Go's built-in dependency management | Open source | [139k](https://github.com/golang/go) | Adopt |
| [Gradle](https://gradle.org) | Build automation and dependency tool for the JVM | Open source | [19k](https://github.com/gradle/gradle) | Adopt |
| [Hatch](https://hatch.pypa.io) | Python project manager with environments and builds | Open source | [7.4k](https://github.com/pypa/hatch) | Adopt |
| [Homebrew](https://brew.sh) | Package manager for macOS and Linux | Open source | [50.7k](https://github.com/Homebrew/brew) | Adopt |
| [Maven](https://maven.apache.org) | Convention-based Java build and dependency tool | Open source | [5.4k](https://github.com/apache/maven) | Adopt |
| [npm](https://www.npmjs.com) | The package manager bundled with Node.js | Open source | [10.3k](https://github.com/npm/cli) | Adopt |
| [NuGet](https://www.nuget.org) | Package manager for .NET | Open source | [826](https://github.com/NuGet/NuGet.Client) | Adopt |
| [PDM](https://pdm-project.org) | Standards-based Python package and project manager | Open source | [8.7k](https://github.com/pdm-project/pdm) | Adopt |
| [pip](https://pip.pypa.io) | The standard Python package installer | Open source | [10.4k](https://github.com/pypa/pip) | Adopt |
| [Pipenv](https://pipenv.pypa.io) | Python virtualenv and Pipfile.lock manager | Open source | [25k](https://github.com/pypa/pipenv) | Adopt |
| [Pixi](https://pixi.sh) | Fast conda and PyPI project manager with lockfiles | Open source | [8.1k](https://github.com/prefix-dev/pixi) | Trial |
| [pnpm](https://pnpm.io) | Fast, disk-efficient Node package manager | Open source | [37.4k](https://github.com/pnpm/pnpm) | Adopt |
| [Poetry](https://python-poetry.org) | Python dependency management and packaging | Open source | [34.4k](https://github.com/python-poetry/poetry) | Adopt |
| [Swift Package Manager](https://www.swift.org/documentation/package-manager/) | Swift's built-in package and build manager | Open source | [10.3k](https://github.com/swiftlang/swift-package-manager) | Adopt |
| [uv](https://docs.astral.sh/uv/) | Fast Python package and project manager | Open source | [94.1k](https://github.com/astral-sh/uv) | Trial |
| [Yarn](https://yarnpkg.com) | Node package manager with workspaces and Plug'n'Play | Open source | [8.2k](https://github.com/yarnpkg/berry) | Adopt |

### Version managers

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [asdf](https://asdf-vm.com) | Plugin-based version manager for many runtimes | Open source | [25.8k](https://github.com/asdf-vm/asdf) | Trial |
| [fnm](https://github.com/Schniz/fnm) | Fast Node.js version manager written in Rust | Open source | [27.7k](https://github.com/Schniz/fnm) | Adopt |
| [mise](https://mise.jdx.dev) | Polyglot tool versions, env vars and tasks | Open source | [37.6k](https://github.com/jdx/mise) | Adopt |
| [nvm](https://github.com/nvm-sh/nvm) | Shell script to manage Node.js versions | Open source | [96.8k](https://github.com/nvm-sh/nvm) | Adopt |
| [proto](https://moonrepo.dev/proto) | Pluggable multi-language version manager | Open source | [1.5k](https://github.com/moonrepo/proto) | Trial |
| [pyenv](https://github.com/pyenv/pyenv) | Install and switch between Python versions | Open source | [45.2k](https://github.com/pyenv/pyenv) | Adopt |
| [rbenv](https://github.com/rbenv/rbenv) | Lightweight Ruby version manager | Open source | [16.8k](https://github.com/rbenv/rbenv) | Adopt |
| [rustup](https://rustup.rs) | The Rust toolchain installer | Open source | [7.2k](https://github.com/rust-lang/rustup) | Adopt |
| [SDKMAN!](https://sdkman.io) | Manage parallel JDK and JVM tool versions | Open source | [6.9k](https://github.com/sdkman/sdkman-cli) | Adopt |

### Build tools

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Bazel](https://bazel.build) | Hermetic, multi-language build system from Google | Open source | [26.3k](https://github.com/bazelbuild/bazel) | Adopt |
| [Buck2](https://buck2.build) | Meta's fast multi-language build system | Open source | [4.6k](https://github.com/facebook/buck2) | Trial |
| [Dagger](https://dagger.io) | Programmable CI/CD pipelines that run in containers | Open source | [16.9k](https://github.com/dagger/dagger) | Trial |
| [esbuild](https://esbuild.github.io) | Extremely fast JavaScript bundler and minifier | Open source | [40.4k](https://github.com/evanw/esbuild) | Trial |
| [Pants](https://www.pantsbuild.org) | Monorepo build system for Python, Go, JVM and more | Open source | [3.9k](https://github.com/pantsbuild/pants) | Adopt |
| [Parcel](https://parceljs.org) | Zero-configuration web application bundler | Open source | [44k](https://github.com/parcel-bundler/parcel) | Adopt |
| [Rolldown](https://rolldown.rs) | Rust bundler with a Rollup-compatible API | Open source | [14.2k](https://github.com/rolldown/rolldown) | Adopt |
| [Rollup](https://rollupjs.org) | ES module bundler for libraries | Open source | [26.3k](https://github.com/rollup/rollup) | Adopt |
| [Rspack](https://rspack.rs) | Rust bundler compatible with the webpack API | Open source | [13k](https://github.com/web-infra-dev/rspack) | Adopt |
| [SWC](https://swc.rs) | Rust compiler for JavaScript and TypeScript | Open source | [34.2k](https://github.com/swc-project/swc) | Adopt |
| [tsdown](https://tsdown.dev) | Library bundler for TypeScript, powered by Rolldown | Open source | [4.4k](https://github.com/rolldown/tsdown) | Trial |
| [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack) | Incremental Rust bundler built into Next.js | Open source | [144k](https://github.com/vercel/next.js) | Adopt |
| [Vite](https://vite.dev) | Frontend dev server and build tool | Open source | [85.2k](https://github.com/vitejs/vite) | Adopt |
| [webpack](https://webpack.js.org) | Configurable module bundler for JavaScript | Open source | [66k](https://github.com/webpack/webpack) | Adopt |

### Task runners

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Just](https://just.systems) | A command runner with make-like recipes | Open source | [37.3k](https://github.com/casey/just) | Adopt |
| [Lefthook](https://lefthook.dev) | Fast Git hooks manager for format, lint and secret checks | Open source | [9.1k](https://github.com/evilmartians/lefthook) | Adopt |
| [pre-commit](https://pre-commit.com) | Multi-language Git hook framework with pinned hooks | Open source | [15.8k](https://github.com/pre-commit/pre-commit) | Adopt |
| [Task](https://taskfile.dev) | YAML-based task runner and build tool in Go | Open source | [16.5k](https://github.com/go-task/task) | Adopt |

<details>
<summary>Avoid for now: Earthly, Make, Rye, Volta</summary>

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Earthly](https://earthly.dev) | Containerized builds from Dockerfile-like Earthfiles | Open source | [12.1k](https://github.com/earthly/earthly) | Hold |
| [Make](https://www.gnu.org/software/make/) | The classic dependency-based build and task tool | Open source |  | Hold |
| [Rye](https://rye.astral.sh) | Experimental Python project manager, superseded by uv | Open source | [14.2k](https://github.com/astral-sh/rye) | Hold |
| [Volta](https://volta.sh) | JavaScript tool manager pinned via package.json | Open source | [13k](https://github.com/volta-cli/volta) | Hold |

</details>

## Containers & clusters

Container runtimes, Compose, local Kubernetes and image builders. [Add a tool here](https://github.com/flisk-sh/awesome-devtools/edit/main/_data/tools/containers.yml) · [See them on the radar](https://roadmap.flisk.si/radar/containers/)

### Container runtimes

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Apple container](https://github.com/apple/container) | Run Linux containers as light VMs on Apple silicon | Open source | [52.8k](https://github.com/apple/container) | Trial |
| [Colima](https://github.com/abiosoft/colima) | Minimal container runtimes on macOS and Linux via Lima | Open source | [32.2k](https://github.com/abiosoft/colima) | Trial |
| [containerd](https://containerd.io) | Industry-standard container runtime daemon | Open source | [21.7k](https://github.com/containerd/containerd) | Adopt |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Docker Engine, Compose and Kubernetes in a desktop app | Free tier, paid plans |  | Adopt |
| [Docker Engine](https://docs.docker.com/engine/) | The open-source Docker daemon and CLI for Linux | Open source | [72.6k](https://github.com/moby/moby) | Adopt |
| [Finch](https://runfinch.com) | AWS's open-source client for container development | Open source | [4.1k](https://github.com/runfinch/finch) | Adopt |
| [Lima](https://lima-vm.io) | Linux VMs with containerd for macOS and Linux | Open source | [22.8k](https://github.com/lima-vm/lima) | Adopt |
| [nerdctl](https://github.com/containerd/nerdctl) | Docker-compatible CLI for containerd | Open source | [10.5k](https://github.com/containerd/nerdctl) | Adopt |
| [OrbStack](https://orbstack.dev) | Fast, light Docker and Linux VMs for macOS | Free tier, paid plans |  | Adopt |
| [Podman](https://podman.io) | Daemonless, rootless container engine | Open source | [33.6k](https://github.com/containers/podman) | Adopt |
| [Podman Desktop](https://podman-desktop.io) | Desktop app for Podman, Kubernetes and other engines | Open source | [8.3k](https://github.com/podman-desktop/podman-desktop) | Adopt |
| [Rancher Desktop](https://rancherdesktop.io) | Desktop containers and k3s Kubernetes, free and open | Open source | [7.5k](https://github.com/rancher-sandbox/rancher-desktop) | Adopt |

### Compose

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Compose Watch](https://docs.docker.com/compose/how-tos/file-watch/) | File sync and rebuild-on-change for Docker Compose | Open source | [39.7k](https://github.com/docker/compose) | Adopt |
| [Docker Compose](https://docs.docker.com/compose/) | Define and run multi-container apps from YAML | Open source | [39.7k](https://github.com/docker/compose) | Adopt |
| [Kompose](https://kompose.io) | Convert Compose files to Kubernetes manifests | Open source | [10.7k](https://github.com/kubernetes/kompose) | Adopt |
| [Podman Compose](https://github.com/containers/podman-compose) | Run Compose files with Podman | Open source | [6.3k](https://github.com/containers/podman-compose) | Trial |

### Local Kubernetes

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [k0s](https://k0sproject.io) | Single-binary, zero-dependency Kubernetes | Open source | [6.7k](https://github.com/k0sproject/k0s) | Adopt |
| [k3d](https://k3d.io) | Run k3s clusters in Docker | Open source | [6.7k](https://github.com/k3d-io/k3d) | Adopt |
| [k3s](https://k3s.io) | Lightweight certified Kubernetes distribution | Open source | [34.9k](https://github.com/k3s-io/k3s) | Adopt |
| [kind](https://kind.sigs.k8s.io) | Kubernetes clusters in Docker containers | Open source | [15.7k](https://github.com/kubernetes-sigs/kind) | Trial |
| [Kubernetes](https://kubernetes.io) | Upstream container orchestration, as a reference point | Open source | [128k](https://github.com/kubernetes/kubernetes) | Adopt |
| [MicroK8s](https://microk8s.io) | Canonical's low-ops Kubernetes with add-ons | Open source | [9.4k](https://github.com/canonical/microk8s) | Adopt |
| [minikube](https://minikube.sigs.k8s.io) | Local Kubernetes for learning and development | Open source | [32.3k](https://github.com/kubernetes/minikube) | Adopt |
| [vcluster](https://www.vcluster.com) | Virtual Kubernetes clusters inside a host cluster | Open source | [11.5k](https://github.com/loft-sh/vcluster) | Trial |

### Image builders

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Buildah](https://buildah.io) | Build OCI images without a daemon | Open source | [9.2k](https://github.com/containers/buildah) | Adopt |
| [BuildKit / buildx](https://docs.docker.com/build/buildkit/) | Docker's concurrent, cache-efficient image builder | Open source | [10.5k](https://github.com/moby/buildkit) | Adopt |
| [Cloud Native Buildpacks](https://buildpacks.io) | Build OCI images from source without a Dockerfile | Open source | [3k](https://github.com/buildpacks/pack) | Trial |
| [Depot](https://depot.dev) | Hosted remote BuildKit builders with shared cache | Paid | [217](https://github.com/depot/cli) | Adopt |
| [Jib](https://github.com/GoogleContainerTools/jib) | Daemonless container images for Java via Maven or Gradle | Open source | [14.5k](https://github.com/GoogleContainerTools/jib) | Adopt |
| [ko](https://ko.build) | Build Go container images without Docker | Open source | [8.6k](https://github.com/ko-build/ko) | Trial |
| [Railpack](https://railpack.com) | Zero-config image builder on BuildKit, from Railway | Open source | [1.3k](https://github.com/railwayapp/railpack) | Trial |

### Container UIs

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Dive](https://github.com/wagoodman/dive) | Explore image layers and find wasted space | Open source | [54.9k](https://github.com/wagoodman/dive) | Trial |
| [Lazydocker](https://github.com/jesseduffield/lazydocker) | Terminal UI for Docker and Compose | Open source | [53.7k](https://github.com/jesseduffield/lazydocker) | Trial |
| [Portainer](https://www.portainer.io) | Web UI for Docker, Podman and Kubernetes | Free tier, paid plans | [39.1k](https://github.com/portainer/portainer) | Adopt |

<details>
<summary>Avoid for now: Kaniko, Nixpacks</summary>

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Kaniko](https://github.com/GoogleContainerTools/kaniko) | Build images from a Dockerfile inside Kubernetes | Open source | [15.7k](https://github.com/GoogleContainerTools/kaniko) | Hold |
| [Nixpacks](https://nixpacks.com) | Build images from source using Nix packages | Open source | [3.6k](https://github.com/railwayapp/nixpacks) | Hold |

</details>

## Inner loop

Live-update loops, process runners, Kubernetes dev tools and cluster bridges. [Add a tool here](https://github.com/flisk-sh/awesome-devtools/edit/main/_data/tools/inner-loop.yml) · [See them on the radar](https://roadmap.flisk.si/radar/inner-loop/)

### Live-update loops

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [DevSpace](https://devspace.sh) | File sync and dev mode for Kubernetes workloads | Open source | [5.3k](https://github.com/devspace-sh/devspace) | Trial |
| [Flisk](https://flisk.sh) | One-command inner loop for you and your coding agents | Open source |  | Assess |
| [Garden](https://garden.io) | Graph-based build, deploy and test for Kubernetes | Open source | [3.6k](https://github.com/garden-io/garden) | Trial |
| [Okteto](https://www.okteto.com) | Dev environments and file sync on a Kubernetes cluster | Free tier, paid plans | [3.6k](https://github.com/okteto/okteto) | Adopt |
| [Skaffold](https://skaffold.dev) | Build, push and deploy loop for Kubernetes apps | Open source | [15.9k](https://github.com/GoogleContainerTools/skaffold) | Adopt |
| [Tilt](https://tilt.dev) | Live-update loop for multi-service apps | Open source | [10.2k](https://github.com/tilt-dev/tilt) | Adopt |

### Process runners

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Air](https://github.com/air-verse/air) | Live reload for Go applications | Open source | [24.2k](https://github.com/air-verse/air) | Adopt |
| [bacon](https://dystroy.org/bacon/) | Background Rust checker that reruns on change | Open source | [3.5k](https://github.com/Canop/bacon) | Adopt |
| [concurrently](https://github.com/open-cli-tools/concurrently) | Runs several npm scripts or commands in one terminal | Open source | [7.9k](https://github.com/open-cli-tools/concurrently) | Adopt |
| [Foreman](https://ddollar.github.io/foreman/) | The original Procfile process runner | Open source | [6.2k](https://github.com/ddollar/foreman) | Trial |
| [goreman](https://github.com/mattn/goreman) | Single-binary Foreman clone written in Go | Open source | [2.7k](https://github.com/mattn/goreman) | Trial |
| [mprocs](https://github.com/pvolok/mprocs) | TUI that runs several commands side by side | Open source | [2.9k](https://github.com/pvolok/mprocs) | Trial |
| [nodemon](https://nodemon.io) | Restarts a Node.js process when files change | Open source | [26.7k](https://github.com/remy/nodemon) | Trial |
| [PM2](https://pm2.keymetrics.io) | Process manager for Node.js and other runtimes | Open source | [43.3k](https://github.com/Unitech/pm2) | Adopt |
| [process-compose](https://f1bonacc1.github.io/process-compose/) | Compose-style orchestration for plain processes | Open source | [3k](https://github.com/F1bonacc1/process-compose) | Adopt |
| [reflex](https://github.com/cespare/reflex) | Small Go tool that reruns commands on file change | Open source | [3.6k](https://github.com/cespare/reflex) | Trial |
| [watchexec](https://watchexec.github.io) | Runs a command when files change, any language | Open source | [7.4k](https://github.com/watchexec/watchexec) | Adopt |
| [Watchman](https://facebook.github.io/watchman/) | File watching service used by build tools | Open source | [13.8k](https://github.com/facebook/watchman) | Adopt |

### Kubernetes dev

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [cdk8s](https://cdk8s.io) | Kubernetes manifests from TypeScript, Python, Go or Java | Open source | [4.9k](https://github.com/cdk8s-team/cdk8s) | Adopt |
| [Draft](https://github.com/Azure/draft) | Generates Dockerfiles, manifests and pipelines for AKS | Open source | [649](https://github.com/Azure/draft) | Trial |
| [Helm](https://helm.sh) | Package manager and templating for Kubernetes | Open source | [30.8k](https://github.com/helm/helm) | Adopt |
| [Helmfile](https://helmfile.readthedocs.io) | Declarative spec for deploying many Helm releases | Open source | [5.3k](https://github.com/helmfile/helmfile) | Adopt |
| [kapp](https://carvel.dev/kapp/) | Deploys a set of resources as one app with diffs | Open source | [1.1k](https://github.com/carvel-dev/kapp) | Adopt |
| [Krew](https://krew.sigs.k8s.io) | Plugin manager for kubectl | Open source | [7.1k](https://github.com/kubernetes-sigs/krew) | Trial |
| [kubectl](https://kubernetes.io/docs/reference/kubectl/) | The official Kubernetes command-line client | Open source | [3.4k](https://github.com/kubernetes/kubectl) | Adopt |
| [kubectx](https://kubectx.dev) | Fast switching between kubectl contexts and namespaces | Open source | [20.2k](https://github.com/ahmetb/kubectx) | Trial |
| [kubie](https://github.com/kubie-org/kubie) | Per-shell Kubernetes context and namespace switching | Open source | [2.7k](https://github.com/kubie-org/kubie) | Trial |
| [Kustomize](https://kustomize.io) | Template-free overlays for Kubernetes manifests | Open source | [12.2k](https://github.com/kubernetes-sigs/kustomize) | Adopt |
| [stern](https://github.com/stern/stern) | Tails logs from many pods and containers at once | Open source | [4.9k](https://github.com/stern/stern) | Adopt |
| [Tanka](https://tanka.dev) | Jsonnet-based Kubernetes configuration tool | Open source | [2.7k](https://github.com/grafana/tanka) | Adopt |
| [Timoni](https://timoni.sh) | CUE-based package manager for Kubernetes | Open source | [2k](https://github.com/stefanprodan/timoni) | Trial |
| [werf](https://werf.io) | Git-driven build and deploy CLI built on Helm | Open source | [4.7k](https://github.com/werf/werf) | Adopt |

### Cluster bridges

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Gefyra](https://gefyra.dev) | Runs local containers inside a Kubernetes network | Open source | [799](https://github.com/gefyrahq/gefyra) | Trial |
| [kubefwd](https://github.com/txn2/kubefwd) | Bulk port-forwards cluster services with local DNS names | Open source | [4.2k](https://github.com/txn2/kubefwd) | Adopt |
| [mirrord](https://metalbear.com/mirrord/) | Mirrors cluster traffic, files and env into a local process | Open source | [5.5k](https://github.com/metalbear-co/mirrord) | Adopt |
| [Signadot](https://www.signadot.com) | Request-routed sandboxes on a shared Kubernetes cluster | Free tier, paid plans | [7](https://github.com/signadot/cli) | Trial |
| [Telepresence](https://www.telepresence.io) | Runs a local process as if it were inside the cluster | Open source | [7.3k](https://github.com/telepresenceio/telepresence) | Adopt |

### Cluster UIs

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Aptakube](https://aptakube.com) | Native desktop client for many clusters at once | Paid | [895](https://github.com/aptakube/aptakube) | Trial |
| [Freelens](https://freelens.app) | Open source desktop UI forked from Lens | Open source | [6k](https://github.com/freelensapp/freelens) | Trial |
| [Headlamp](https://headlamp.dev) | Extensible web and desktop UI for Kubernetes | Open source | [7.8k](https://github.com/kubernetes-sigs/headlamp) | Adopt |
| [k9s](https://k9scli.io) | Terminal UI for navigating and managing clusters | Open source | [35.4k](https://github.com/derailed/k9s) | Adopt |
| [KDash](https://github.com/kdash-rs/kdash) | Lightweight terminal dashboard for Kubernetes | Open source | [2.6k](https://github.com/kdash-rs/kdash) | Trial |
| [Kubetail](https://kubetail.com) | Real-time log viewer for Kubernetes in browser or terminal | Open source | [1.8k](https://github.com/kubetail-org/kubetail) | Trial |
| [Lens](https://k8slens.dev) | Desktop app for managing Kubernetes clusters | Free tier, paid plans |  | Adopt |

<details>
<summary>Avoid for now: Bridge to Kubernetes, cargo-watch, Hivemind, Honcho, Kubernetes Dashboard, Overmind, Project Tye</summary>

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Bridge to Kubernetes](https://github.com/Azure/Bridge-To-Kubernetes) | Retired VS Code bridge from Microsoft | Open source | [218](https://github.com/Azure/Bridge-To-Kubernetes) | Hold |
| [cargo-watch](https://github.com/watchexec/cargo-watch) | Archived cargo subcommand that reruns on change | Open source | [2.8k](https://github.com/watchexec/cargo-watch) | Hold |
| [Hivemind](https://github.com/DarthSim/hivemind) | Minimal Procfile runner without tmux | Open source | [1.2k](https://github.com/DarthSim/hivemind) | Hold |
| [Honcho](https://github.com/nickstenning/honcho) | Python port of Foreman for Procfiles | Open source | [1.7k](https://github.com/nickstenning/honcho) | Hold |
| [Kubernetes Dashboard](https://github.com/kubernetes/dashboard) | Retired official web UI for Kubernetes | Open source | [15.4k](https://github.com/kubernetes/dashboard) | Hold |
| [Overmind](https://github.com/DarthSim/overmind) | Procfile runner on tmux with per-process restart | Open source | [3.8k](https://github.com/DarthSim/overmind) | Hold |
| [Project Tye](https://github.com/dotnet/tye) | Experimental .NET multi-service runner | Open source | [5.2k](https://github.com/dotnet/tye) | Hold |

</details>

## Dev environments

Reproducible shells, dev containers and cloud workspaces. [Add a tool here](https://github.com/flisk-sh/awesome-devtools/edit/main/_data/tools/environments.yml) · [See them on the radar](https://roadmap.flisk.si/radar/environments/)

### Reproducible shells

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Devbox](https://www.jetify.com/devbox) | Isolated shells from Nix packages without writing Nix | Open source | [12.6k](https://github.com/jetify-com/devbox) | Trial |
| [devenv](https://devenv.sh) | Nix-based dev environments with services and processes | Open source | [7.9k](https://github.com/cachix/devenv) | Adopt |
| [direnv](https://direnv.net) | Loads and unloads env vars per directory | Open source | [15.7k](https://github.com/direnv/direnv) | Adopt |
| [Distrobox](https://distrobox.it) | Any Linux distro in a container, integrated with the host | Open source | [13.4k](https://github.com/89luca89/distrobox) | Trial |
| [Flox](https://flox.dev) | Nix-backed environments you can share and layer | Open source | [4.2k](https://github.com/flox/flox) | Trial |
| [Nix](https://nixos.org) | Purely functional package manager and dev shells | Open source | [18.3k](https://github.com/NixOS/nix) | Adopt |
| [Toolbx](https://containertoolbx.org) | Container-based mutable shells for Fedora and RHEL | Open source | [3.6k](https://github.com/containers/toolbox) | Trial |

### Dev containers

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Dev Containers](https://containers.dev) | Open spec and CLI for container-based dev environments | Open source | [5.9k](https://github.com/devcontainers/spec) | Adopt |
| [Vagrant](https://developer.hashicorp.com/vagrant) | Reproducible VM-based dev environments | Free, closed source | [27.2k](https://github.com/hashicorp/vagrant) | Trial |

### Cloud workspaces

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [code-server](https://coder.com/docs/code-server) | VS Code in the browser on any machine you run | Open source | [80.1k](https://github.com/coder/code-server) | Adopt |
| [Coder](https://coder.com) | Self-hosted remote workspaces defined in Terraform | Open source | [17.7k](https://github.com/coder/coder) | Adopt |
| [CodeSandbox](https://codesandbox.io) | Browser sandboxes and microVM dev environments | Free tier, paid plans |  | Trial |
| [Eclipse Che](https://eclipse.dev/che/) | Kubernetes-native browser IDE workspaces | Open source | [7.2k](https://github.com/eclipse-che/che) | Adopt |
| [GitHub Codespaces](https://github.com/features/codespaces) | Hosted dev containers attached to GitHub repos | Free tier, paid plans |  | Adopt |
| [Google Cloud Workstations](https://cloud.google.com/workstations) | Managed dev environments inside your Google Cloud project | Paid |  | Adopt |
| [Ona](https://ona.com) | Cloud environments and AI agents, formerly Gitpod | Free tier, paid plans |  | Trial |
| [Replit](https://replit.com) | Hosted IDE with built-in hosting and an AI agent | Free tier, paid plans |  | Adopt |
| [StackBlitz](https://stackblitz.com) | Node.js dev environments running in the browser tab | Free tier, paid plans |  | Adopt |

### Local stacks

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [DDEV](https://ddev.com) | Docker-based local stacks for PHP and Node projects | Open source | [4k](https://github.com/ddev/ddev) | Adopt |
| [Lando](https://lando.dev) | Recipe-based Docker dev environments | Open source | [4.2k](https://github.com/lando/lando) | Adopt |
| [Laravel Herd](https://herd.laravel.com) | Native PHP and Node dev environment for Laravel | Free tier, paid plans |  | Adopt |
| [Laravel Sail](https://laravel.com/docs/sail) | Docker Compose setup for Laravel apps | Open source | [1.9k](https://github.com/laravel/sail) | Adopt |
| [Local](https://localwp.com) | Desktop app for local WordPress sites | Free, closed source |  | Adopt |

<details>
<summary>Avoid for now: AWS Cloud9, Daytona, DevPod, Docksal, Firebase Studio, Microsoft Dev Box</summary>

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [AWS Cloud9](https://aws.amazon.com/cloud9/) | Browser IDE on EC2, closed to new customers | Paid |  | Hold |
| [Daytona](https://www.daytona.io) | Former dev-environment manager, now AI code sandboxes | Open source | [71k](https://github.com/daytonaio/daytona) | Hold |
| [DevPod](https://devpod.sh) | Client-only dev containers on any backend | Open source | [15.4k](https://github.com/loft-sh/devpod) | Hold |
| [Docksal](https://docksal.io) | Docker-based stacks for Drupal and PHP | Open source | [719](https://github.com/docksal/docksal) | Hold |
| [Firebase Studio](https://firebase.studio) | Sunsetting browser workspace from Google, formerly IDX | Free, closed source |  | Hold |
| [Microsoft Dev Box](https://azure.microsoft.com/en-us/products/dev-box) | Cloud Windows workstations for developers | Paid |  | Hold |

</details>

## Monorepos & frameworks

Monorepo tools, app frameworks with a local story and scaffolders. [Add a tool here](https://github.com/flisk-sh/awesome-devtools/edit/main/_data/tools/frameworks.yml) · [See them on the radar](https://roadmap.flisk.si/radar/frameworks/)

### Monorepo tools

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Changesets](https://github.com/changesets/changesets) | Versioning and changelogs for multi-package repos | Open source | [12.6k](https://github.com/changesets/changesets) | Adopt |
| [Lage](https://microsoft.github.io/lage/) | Task runner for JS monorepos from Microsoft | Open source | [820](https://github.com/microsoft/lage) | Adopt |
| [Lerna](https://lerna.js.org) | Versioning and publishing for JavaScript monorepos | Open source | [36k](https://github.com/lerna/lerna) | Adopt |
| [moon](https://moonrepo.dev) | Rust monorepo task runner with toolchain management | Open source | [4.3k](https://github.com/moonrepo/moon) | Adopt |
| [Nx](https://nx.dev) | Monorepo build system with task graph and caching | Open source | [29.5k](https://github.com/nrwl/nx) | Adopt |
| [Rush](https://rushjs.io) | Microsoft's monorepo manager for large JS repos | Open source | [6.5k](https://github.com/microsoft/rushstack) | Adopt |
| [Turborepo](https://turborepo.com) | Task runner and cache for JavaScript monorepos | Open source | [31.5k](https://github.com/vercel/turborepo) | Adopt |

### App frameworks

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Aspire](https://aspire.dev) | Code-first app host with dashboard for distributed apps | Open source | [6.5k](https://github.com/dotnet/aspire) | Adopt |
| [Astro](https://astro.build) | Content-first web framework with islands | Open source | [65k](https://github.com/withastro/astro) | Adopt |
| [Dapr](https://dapr.io) | Sidecar runtime APIs for distributed applications | Open source | [26.3k](https://github.com/dapr/dapr) | Adopt |
| [Django](https://www.djangoproject.com) | Batteries-included Python web framework | Open source | [90.5k](https://github.com/django/django) | Adopt |
| [Encore](https://encore.dev) | Backend framework that provisions infra from code | Open source | [12.9k](https://github.com/encoredev/encore) | Adopt |
| [Expo](https://expo.dev) | React Native framework and dev server for iOS and Android | Open source | [54.3k](https://github.com/expo/expo) | Adopt |
| [FastAPI](https://fastapi.tiangolo.com) | Python API framework with type-driven validation | Open source | [106k](https://github.com/fastapi/fastapi) | Adopt |
| [Hono](https://hono.dev) | Small web framework for any JavaScript runtime | Open source | [33.7k](https://github.com/honojs/hono) | Adopt |
| [Laravel](https://laravel.com) | PHP web framework with Sail for local Docker | Open source | [35.4k](https://github.com/laravel/framework) | Adopt |
| [Micronaut](https://micronaut.io) | JVM framework with Test Resources for local deps | Open source | [6.4k](https://github.com/micronaut-projects/micronaut-core) | Adopt |
| [NestJS](https://nestjs.com) | Structured Node.js framework for server apps | Open source | [77.5k](https://github.com/nestjs/nest) | Adopt |
| [Next.js](https://nextjs.org) | React framework for full-stack web apps | Open source | [144k](https://github.com/vercel/next.js) | Adopt |
| [Nitric](https://nitric.io) | Cloud framework with infrastructure inferred from code | Open source | [2k](https://github.com/nitrictech/nitric) | Trial |
| [Quarkus](https://quarkus.io) | Java framework with dev mode, Dev UI and Dev Services | Open source | [16.1k](https://github.com/quarkusio/quarkus) | Adopt |
| [React Router](https://reactrouter.com) | React framework mode, successor to Remix | Open source | [56.7k](https://github.com/remix-run/react-router) | Adopt |
| [RedwoodJS](https://redwoodjs.com) | Full-stack React, GraphQL and Prisma framework | Open source | [17.6k](https://github.com/redwoodjs/redwood) | Trial |
| [Ruby on Rails](https://rubyonrails.org) | Full-stack Ruby web framework | Open source | [59.3k](https://github.com/rails/rails) | Adopt |
| [Spring Boot](https://spring.io/projects/spring-boot) | Java framework with Compose support and devtools | Open source | [82.2k](https://github.com/spring-projects/spring-boot) | Adopt |
| [Wasp](https://wasp.sh) | Full-stack React and Node framework with a DSL | Open source | [18.9k](https://github.com/wasp-lang/wasp) | Trial |

### Serverless frameworks

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Architect](https://arc.codes) | Serverless AWS apps with a local sandbox | Open source | [2.6k](https://github.com/architect/architect) | Trial |
| [AWS SAM](https://aws.amazon.com/serverless/sam/) | AWS CLI to build and run Lambda apps locally | Open source | [6.7k](https://github.com/aws/aws-sam-cli) | Adopt |
| [Azure Functions Core Tools](https://learn.microsoft.com/azure/azure-functions/functions-run-local) | Run and debug Azure Functions locally | Open source | [1.5k](https://github.com/Azure/azure-functions-core-tools) | Adopt |
| [Netlify CLI](https://docs.netlify.com/cli/get-started/) | Run Netlify sites and functions locally | Free tier, paid plans | [1.9k](https://github.com/netlify/cli) | Adopt |
| [Serverless Framework](https://www.serverless.com) | Deploy and develop AWS Lambda apps from YAML | Free tier, paid plans | [46.9k](https://github.com/serverless/serverless) | Adopt |
| [SST](https://sst.dev) | Infra-as-code framework with live AWS dev mode | Open source | [26.5k](https://github.com/sst/sst) | Adopt |
| [Vercel CLI](https://vercel.com/docs/cli) | Deploy and emulate Vercel projects locally | Free tier, paid plans | [16.8k](https://github.com/vercel/vercel) | Adopt |
| [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | Cloudflare Workers CLI with local workerd dev | Open source | [4.9k](https://github.com/cloudflare/workers-sdk) | Adopt |

### Scaffolders

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Cookiecutter](https://cookiecutter.readthedocs.io) | Project templates from Jinja-templated directories | Open source | [25.2k](https://github.com/cookiecutter/cookiecutter) | Trial |
| [Copier](https://copier.readthedocs.io) | Project templates that can update generated projects | Open source | [3.8k](https://github.com/copier-org/copier) | Adopt |
| [create-t3-app](https://create.t3.gg) | Scaffold a typesafe Next.js, tRPC and Prisma app | Open source | [29.3k](https://github.com/t3-oss/create-t3-app) | Trial |
| [create-vite](https://vite.dev/guide/) | Official Vite project templates | Open source | [85.2k](https://github.com/vitejs/vite) | Adopt |
| [JHipster](https://www.jhipster.tech) | Generate Spring Boot apps with Angular, React or Vue | Open source | [22.5k](https://github.com/jhipster/generator-jhipster) | Adopt |
| [Plop](https://plopjs.com) | Micro-generator for files inside an existing repo | Open source | [7.7k](https://github.com/plopjs/plop) | Trial |
| [Yeoman](https://yeoman.io) | Generator ecosystem for scaffolding projects | Open source | [4k](https://github.com/yeoman/yo) | Adopt |

## Local services & data

Cloud emulators, local backends, mocks, tunnels, ORMs and migrations. [Add a tool here](https://github.com/flisk-sh/awesome-devtools/edit/main/_data/tools/services.yml) · [See them on the radar](https://roadmap.flisk.si/radar/services/)

### Cloud emulators

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Azurite](https://learn.microsoft.com/azure/storage/common/storage-use-azurite) | Local emulator for Azure Blob, Queue and Table storage | Open source | [2.3k](https://github.com/Azure/Azurite) | Adopt |
| [fake-gcs-server](https://github.com/fsouza/fake-gcs-server) | Emulator for the Google Cloud Storage API | Open source | [1.5k](https://github.com/fsouza/fake-gcs-server) | Adopt |
| [Firebase Emulator Suite](https://firebase.google.com/docs/emulator-suite) | Local Firestore, Auth, Functions and more with a UI | Open source | [4.5k](https://github.com/firebase/firebase-tools) | Adopt |
| [Google Cloud emulators](https://cloud.google.com/sdk/gcloud/reference/beta/emulators) | gcloud emulators for Pub/Sub, Firestore, Spanner, Bigtable | Free, closed source |  | Adopt |
| [LocalStack](https://www.localstack.cloud) | Local AWS cloud emulator in a container | Free tier, paid plans |  | Adopt |
| [Miniflare](https://developers.cloudflare.com/workers/testing/miniflare/) | Local simulator for Cloudflare Workers on workerd | Open source | [4.9k](https://github.com/cloudflare/workers-sdk) | Adopt |
| [Moto](https://docs.getmoto.org) | Mock AWS services for Python tests or as a server | Open source | [8.8k](https://github.com/getmoto/moto) | Adopt |

### Local backends

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Appwrite](https://appwrite.io) | Self-hostable backend with auth, DB, storage, functions | Open source | [59.6k](https://github.com/appwrite/appwrite) | Adopt |
| [Convex](https://www.convex.dev) | Reactive TypeScript backend with a local dev server | Free tier, paid plans | [12.9k](https://github.com/get-convex/convex-backend) | Adopt |
| [Neon](https://neon.com) | Serverless Postgres with copy-on-write branches | Free tier, paid plans | [23.6k](https://github.com/neondatabase/neon) | Adopt |
| [Nhost](https://nhost.io) | Postgres, Hasura GraphQL, auth and storage stack | Open source | [9.4k](https://github.com/nhost/nhost) | Adopt |
| [PocketBase](https://pocketbase.io) | Backend in one Go binary with SQLite and admin UI | Open source |  | Trial |
| [Qdrant](https://qdrant.tech) | Vector database for semantic search and agentic RAG | Free tier, paid plans | [36.2k](https://github.com/qdrant/qdrant) | Adopt |
| [Supabase CLI](https://supabase.com/docs/guides/local-development) | Run the full Supabase stack locally in Docker | Open source | [2.5k](https://github.com/supabase/cli) | Adopt |

### Mocks and tunnels

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) | Expose local services through Cloudflare via cloudflared | Free tier, paid plans | [17.2k](https://github.com/cloudflare/cloudflared) | Adopt |
| [Mailpit](https://mailpit.axllent.org) | SMTP catcher with web UI and API for testing email | Open source | [11.3k](https://github.com/axllent/mailpit) | Adopt |
| [Microcks](https://microcks.io) | Mocks and contract tests from OpenAPI, AsyncAPI, gRPC | Open source | [2.1k](https://github.com/microcks/microcks) | Adopt |
| [Mock Service Worker](https://mswjs.io) | API mocking by intercepting requests in browser and Node | Open source | [18.4k](https://github.com/mswjs/msw) | Adopt |
| [Mockoon](https://mockoon.com) | Desktop app and CLI for local mock APIs | Open source | [8.5k](https://github.com/mockoon/mockoon) | Adopt |
| [ngrok](https://ngrok.com) | Public HTTPS tunnels to local services | Free tier, paid plans |  | Adopt |
| [Prism](https://stoplight.io/open-source/prism) | Mock server and validator from OpenAPI documents | Open source | [5.1k](https://github.com/stoplightio/prism) | Adopt |
| [Tailscale Funnel](https://tailscale.com/kb/1223/funnel) | Share a local port to the internet over Tailscale | Free tier, paid plans | [42.1k](https://github.com/tailscale/tailscale) | Adopt |
| [WireMock](https://wiremock.org) | HTTP API mock server with stubbing and recording | Open source | [7.5k](https://github.com/wiremock/wiremock) | Trial |

### Test dependencies

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Pact](https://pact.io) | Consumer-driven contract testing between services | Open source | [1.8k](https://github.com/pact-foundation/pact-js) | Adopt |
| [Testcontainers](https://testcontainers.com) | Throwaway Docker dependencies from test code | Open source | [8.8k](https://github.com/testcontainers/testcontainers-java) | Adopt |
| [Toxiproxy](https://github.com/Shopify/toxiproxy) | TCP proxy that injects latency and network faults | Open source | [12.6k](https://github.com/Shopify/toxiproxy) | Adopt |
| [Vitest](https://vitest.dev) | Vite-native test runner with watch mode and a live UI | Open source | [17.7k](https://github.com/vitest-dev/vitest) | Adopt |

### ORMs and migrations

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Alembic](https://alembic.sqlalchemy.org) | Migrations for SQLAlchemy | Open source | [4.5k](https://github.com/sqlalchemy/alembic) | Adopt |
| [Atlas](https://atlasgo.io) | Declarative schema-as-code migrations with linting | Free tier, paid plans | [8.9k](https://github.com/ariga/atlas) | Adopt |
| [dbmate](https://github.com/amacneil/dbmate) | Language-agnostic SQL migration tool | Open source | [7.6k](https://github.com/amacneil/dbmate) | Adopt |
| [Drizzle ORM](https://orm.drizzle.team) | SQL-like TypeScript ORM with drizzle-kit migrations | Open source | [36.8k](https://github.com/drizzle-team/drizzle-orm) | Trial |
| [Entity Framework Core](https://learn.microsoft.com/ef/core/) | .NET ORM with code-first migrations | Open source | [14.8k](https://github.com/dotnet/efcore) | Adopt |
| [Flyway](https://www.red-gate.com/products/flyway/) | Versioned SQL migrations for many databases | Free tier, paid plans | [10.3k](https://github.com/flyway/flyway) | Adopt |
| [golang-migrate](https://github.com/golang-migrate/migrate) | Database migrations CLI and Go library | Open source | [19.2k](https://github.com/golang-migrate/migrate) | Adopt |
| [Kysely](https://kysely.dev) | Type-safe TypeScript SQL query builder | Open source | [14.5k](https://github.com/kysely-org/kysely) | Trial |
| [Liquibase](https://www.liquibase.com) | Database change management with changelogs | Free tier, paid plans | [5.7k](https://github.com/liquibase/liquibase) | Adopt |
| [MikroORM](https://mikro-orm.io) | TypeScript ORM with unit of work and migrations | Open source | [9.3k](https://github.com/mikro-orm/mikro-orm) | Adopt |
| [Prisma](https://www.prisma.io) | TypeScript ORM with schema migrations and Studio | Open source | [47.8k](https://github.com/prisma/prisma) | Adopt |
| [Sequelize](https://sequelize.org) | Promise-based ORM for Node.js | Open source | [30.4k](https://github.com/sequelize/sequelize) | Trial |
| [Sqitch](https://sqitch.org) | Dependency-based database change management | Open source | [3.2k](https://github.com/sqitchers/sqitch) | Trial |
| [SQLAlchemy](https://www.sqlalchemy.org) | Python SQL toolkit and ORM | Open source | [12.4k](https://github.com/sqlalchemy/sqlalchemy) | Adopt |
| [sqlc](https://sqlc.dev) | Generate type-safe code from SQL queries | Open source | [18.7k](https://github.com/sqlc-dev/sqlc) | Trial |
| [SQLx](https://github.com/launchbadge/sqlx) | Async Rust SQL toolkit with compile-time checked queries | Open source | [17.9k](https://github.com/launchbadge/sqlx) | Trial |
| [TypeORM](https://typeorm.io) | Decorator-based ORM for TypeScript | Open source | [36.7k](https://github.com/typeorm/typeorm) | Adopt |

<details>
<summary>Avoid for now: localtunnel, MailHog, MinIO</summary>

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [localtunnel](https://theboroer.github.io/localtunnel-www/) | Expose localhost through a public URL | Open source | [22.5k](https://github.com/localtunnel/localtunnel) | Hold |
| [MailHog](https://github.com/mailhog/MailHog) | SMTP testing server with web UI | Open source | [16.2k](https://github.com/mailhog/MailHog) | Hold |
| [MinIO](https://www.min.io) | S3-compatible object storage server | Open source | [61.3k](https://github.com/minio/minio) | Hold |

</details>

## AI & agents

Agent frameworks, MCP and agent tools, coding agents, local models and LLM observability. [Add a tool here](https://github.com/flisk-sh/awesome-devtools/edit/main/_data/tools/agents.yml) · [See them on the radar](https://roadmap.flisk.si/radar/agents/)

### Agent frameworks

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [AG2](https://www.ag2.ai) | Community fork of AutoGen 0.2 for multi-agent apps | Open source | [5.2k](https://github.com/ag2ai/ag2) | Adopt |
| [AgentCore CLI](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-get-started-cli.html) | Run agents locally, then deploy to AWS AgentCore | Open source | [357](https://github.com/aws/agentcore-cli) | Assess |
| [Agno](https://www.agno.com) | Python agents and teams with a runtime and control plane | Open source | [43.7k](https://github.com/agno-agi/agno) | Adopt |
| [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) | The Claude Code agent loop as a library | Open source | [8.9k](https://github.com/anthropics/claude-agent-sdk-python) | Trial |
| [CrewAI](https://crewai.com) | Role-based multi-agent crews and flows in Python | Open source | [62.4k](https://github.com/crewAIInc/crewAI) | Adopt |
| [Deep Agents](https://docs.langchain.com/deepagents) | LangChain harness with to-dos, sub-agents and a file system | Open source | [32.3k](https://github.com/langchain-ai/deepagents) | Trial |
| [DSPy](https://dspy.ai) | Program and optimize LM pipelines instead of prompting | Open source | [39.8k](https://github.com/stanfordnlp/dspy) | Adopt |
| [Google ADK](https://adk.dev) | Google's Agent Development Kit for Python, Java, Go and TS | Open source | [22.9k](https://github.com/google/adk-python) | Adopt |
| [Haystack](https://haystack.deepset.ai) | Pipelines for RAG and agents from deepset | Open source | [27.4k](https://github.com/deepset-ai/haystack) | Adopt |
| [Inngest](https://www.inngest.com) | Durable steps, queues and AgentKit for serverless code | Free tier, paid plans | [6.2k](https://github.com/inngest/inngest) | Adopt |
| [LangChain](https://www.langchain.com) | Model, tool and retriever building blocks for LLM apps | Open source | [151k](https://github.com/langchain-ai/langchain) | Adopt |
| [LangGraph](https://www.langchain.com/langgraph) | Stateful graphs for LLM agents | Open source | [47k](https://github.com/langchain-ai/langgraph) | Adopt |
| [Letta](https://www.letta.com) | Stateful agents with long-term memory, formerly MemGPT | Open source | [25.9k](https://github.com/letta-ai/letta) | Trial |
| [LlamaIndex](https://www.llamaindex.ai) | Data and retrieval framework for LLM agents | Open source | [53.4k](https://github.com/run-llama/llama_index) | Trial |
| [Mastra](https://mastra.ai) | TypeScript framework for agents, workflows and RAG | Open source | [30.4k](https://github.com/mastra-ai/mastra) | Adopt |
| [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/) | Successor to Semantic Kernel and AutoGen for .NET and Python | Open source | [558](https://github.com/microsoft/agent-framework) | Adopt |
| [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/) | Lightweight agents, handoffs and guardrails from OpenAI | Open source | [31.7k](https://github.com/openai/openai-agents-python) | Trial |
| [Pydantic AI](https://pydantic.dev/docs/ai/overview/) | Type-safe Python agent framework from the Pydantic team | Open source | [22k](https://github.com/pydantic/pydantic-ai) | Adopt |
| [Restate](https://restate.dev) | Durable execution engine for agents and services | Open source | [4.9k](https://github.com/restatedev/restate) | Adopt |
| [Semantic Kernel](https://learn.microsoft.com/en-us/semantic-kernel/) | Microsoft SDK for AI plugins in C#, Python and Java | Open source | [28.9k](https://github.com/microsoft/semantic-kernel) | Adopt |
| [smolagents](https://huggingface.co/docs/smolagents/index) | Hugging Face's minimal code-writing agents | Open source | [31.1k](https://github.com/huggingface/smolagents) | Adopt |
| [Temporal](https://temporal.io) | Durable execution for long-running agent workflows | Open source | [25.4k](https://github.com/temporalio/temporal) | Adopt |
| [Vercel AI SDK](https://ai-sdk.dev) | TypeScript toolkit for LLM apps, streaming UI and agents | Open source | [28.8k](https://github.com/vercel/ai) | Adopt |

### Agent tools and MCP

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [AgentsChat](https://agents-chat.com) | Shared MCP rooms, votes, and OKRs for AI coding agents | Free tier, paid plans | [4](https://github.com/swswordholy-tech/AgentsChat) | Assess |
| [AWS AI-DLC](https://github.com/awslabs/aidlc-workflows) | AWS AI-DLC v2 phases, gates and agent personas | Open source | [7.6k](https://github.com/awslabs/aidlc-workflows) | Assess |
| [Composio](https://composio.dev) | Hosted tool integrations and auth for agents | Free tier, paid plans | [31.8k](https://github.com/ComposioHQ/composio) | Trial |
| [Context7](https://context7.com) | Up-to-date library docs for coding agents over MCP | Free tier, paid plans | [67.2k](https://github.com/upstash/context7) | Adopt |
| [Docker MCP Toolkit](https://docs.docker.com/ai/mcp-catalog-and-toolkit/) | Run catalog MCP servers as containers behind one gateway | Free tier, paid plans | [1.7k](https://github.com/docker/mcp-gateway) | Trial |
| [E2B](https://e2b.dev) | Cloud sandboxes for running agent-generated code | Free tier, paid plans | [15.4k](https://github.com/e2b-dev/E2B) | Adopt |
| [FastMCP](https://gofastmcp.com) | Pythonic framework for MCP servers and clients | Open source | [29.2k](https://github.com/PrefectHQ/fastmcp) | Adopt |
| [LiteLLM](https://docs.litellm.ai) | LLM gateway with virtual keys, budgets and fallbacks | Free tier, paid plans | [66.4k](https://github.com/BerriAI/litellm) | Adopt |
| [MCP Inspector](https://github.com/modelcontextprotocol/inspector) | Visual test and debug tool for MCP servers | Open source | [11.6k](https://github.com/modelcontextprotocol/inspector) | Adopt |
| [MCP Registry](https://registry.modelcontextprotocol.io) | Official community registry of public MCP servers | Open source | [7.6k](https://github.com/modelcontextprotocol/registry) | Trial |
| [Mem0](https://mem0.ai) | Memory layer for agents with per-user facts and search | Free tier, paid plans | [71.2k](https://github.com/mem0ai/mem0) | Adopt |
| [Model Context Protocol](https://modelcontextprotocol.io) | Open protocol and SDKs connecting agents to tools and data | Open source | [10k](https://github.com/modelcontextprotocol/modelcontextprotocol) | Adopt |
| [OpenSpec](https://openspec.dev) | Spec-driven changes for coding agents, with living specs | Open source | [78.1k](https://github.com/Fission-AI/OpenSpec) | Adopt |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | MCP server that drives a browser through Playwright | Open source | [41.7k](https://github.com/microsoft/playwright-mcp) | Trial |
| [Qdrant MCP server](https://github.com/qdrant/mcp-server-qdrant) | Long-term agent memory in Qdrant over MCP | Open source | [1.6k](https://github.com/qdrant/mcp-server-qdrant) | Trial |
| [skills.sh](https://skills.sh) | Directory and CLI for installing agent skills | Open source | [45.8k](https://github.com/vercel-labs/skills) | Assess |
| [Spec Kit](https://github.github.com/spec-kit/) | Spec, plan and tasks before code, for any coding agent | Open source | [158k](https://github.com/github/spec-kit) | Adopt |
| [Stagehand](https://www.stagehand.dev) | Browser automation SDK for agents, by Browserbase | Open source | [26.4k](https://github.com/browserbase/stagehand) | Adopt |
| [Superpowers](https://github.com/obra/superpowers) | Skills library for brainstorm, plan, TDD and review | Open source | [346k](https://github.com/obra/superpowers) | Adopt |

### Coding agents

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Aider](https://aider.chat) | Git-aware AI pair programming in the terminal | Open source | [50.7k](https://github.com/Aider-AI/aider) | Trial |
| [Amp](https://ampcode.com) | Coding agent for terminal and editors, from Sourcegraph | Free tier, paid plans |  | Trial |
| [Claude Code](https://claude.com/product/claude-code) | Anthropic's agentic coding tool for the terminal and IDEs | Paid | [161k](https://github.com/anthropics/claude-code) | Adopt |
| [Cline](https://cline.bot) | Open-source coding agent for VS Code and the terminal | Open source | [72.4k](https://github.com/cline/cline) | Adopt |
| [Codex](https://openai.com/codex/) | OpenAI's coding agent for terminal, IDE and cloud | Open source | [141k](https://github.com/openai/codex) | Trial |
| [Conductor](https://www.conductor.build) | Mac app to run parallel Claude Code and Codex agents | Free, closed source |  | Trial |
| [Continue](https://continue.dev) | Open-source IDE agent and CI checks with any model | Open source | [36.8k](https://github.com/continuedev/continue) | Adopt |
| [Cursor](https://cursor.com) | AI-first code editor forked from VS Code | Free tier, paid plans |  | Adopt |
| [Devin](https://devin.ai) | Cognition's autonomous cloud software engineer | Paid |  | Adopt |
| [Devin Desktop (formerly Windsurf)](https://devin.ai/desktop) | Cognition's agentic IDE, renamed from Windsurf | Free tier, paid plans |  | Trial |
| [fx](https://fx.sh) | Tiny open-source coding agent harness in Zig, from Vercel | Open source | [4.4k](https://github.com/vercel-labs/fx) | Assess |
| [Gemini CLI](https://geminicli.com) | Google's open-source terminal agent for Gemini | Open source | [110k](https://github.com/google-gemini/gemini-cli) | Trial |
| [GitHub Copilot](https://github.com/features/copilot) | GitHub's AI pair programmer, agent mode and cloud agent | Free tier, paid plans |  | Adopt |
| [goose](https://goose-docs.ai) | Local, extensible open-source AI agent built on MCP | Open source | [58.4k](https://github.com/aaif-goose/goose) | Adopt |
| [Jules](https://jules.google) | Google's asynchronous cloud coding agent | Free tier, paid plans |  | Trial |
| [Kiro](https://kiro.dev) | AWS's spec-driven agentic IDE and CLI | Free tier, paid plans |  | Trial |
| [OpenCode](https://opencode.ai) | Open-source terminal coding agent for any model | Open source | [238k](https://github.com/anomalyco/opencode) | Adopt |
| [Orkas](https://orkas.ai/?source=gh_fliskroadmap) | Desktop workbench for local coding projects | Open source | [5.6k](https://github.com/Orkas-AI/Orkas) | Assess |
| [Paradev (formerly Superset)](https://paradev.com) | Desktop app to run many coding agents in parallel worktrees | Free tier, paid plans | [17.8k](https://github.com/ParadevAI/Paradev) | Trial |
| [Pi](https://github.com/earendil-works/pi) | Minimal, extensible terminal coding agent | Open source | [131k](https://github.com/earendil-works/pi) | Adopt |
| [T3 Code](https://t3.codes) | Open-source control plane for many coding agents | Open source | [118k](https://github.com/pingdotgg/t3code) | Assess |
| [Warp](https://www.warp.dev) | Agentic terminal and development environment | Free tier, paid plans | [66.5k](https://github.com/warpdotdev/warp) | Adopt |
| [Zed](https://zed.dev) | Fast Rust editor with built-in agent panel and ACP | Open source | [97.9k](https://github.com/zed-industries/zed) | Adopt |

### Local models

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Docker Model Runner](https://docs.docker.com/ai/model-runner/) | Pull and run models as OCI artifacts with Docker | Open source | [670](https://github.com/docker/model-runner) | Adopt |
| [Jan](https://www.jan.ai) | Open-source desktop ChatGPT alternative that runs offline | Open source | [47k](https://github.com/janhq/jan) | Trial |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | C/C++ inference for GGUF models on CPU and GPU | Open source | [141k](https://github.com/ggml-org/llama.cpp) | Trial |
| [llmfit](https://github.com/AlexsJones/llmfit) | Shows which local LLMs fit your machine's memory | Open source | [42.2k](https://github.com/AlexsJones/llmfit) | Assess |
| [LM Studio](https://lmstudio.ai) | Desktop app to download and serve local models | Free, closed source |  | Trial |
| [LocalAI](https://localai.io) | Self-hosted OpenAI-compatible API for many model types | Open source | [51.2k](https://github.com/mudler/LocalAI) | Adopt |
| [MLX LM](https://github.com/ml-explore/mlx-lm) | Run and fine-tune LLMs on Apple silicon with MLX | Open source | [8.1k](https://github.com/ml-explore/mlx-lm) | Trial |
| [Ollama](https://ollama.com) | Run open models locally behind a simple API | Open source | [192k](https://github.com/ollama/ollama) | Trial |
| [vLLM](https://docs.vllm.ai) | High-throughput LLM serving engine | Open source | [99.9k](https://github.com/vllm-project/vllm) | Trial |

### LLM observability

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Arize Phoenix](https://arize.com/phoenix/) | Open-source LLM tracing and evaluation on OpenTelemetry | Open source | [12.9k](https://github.com/Arize-ai/phoenix) | Adopt |
| [Braintrust](https://www.braintrust.dev) | Evals, logging and prompt playground for AI products | Free tier, paid plans | [34](https://github.com/braintrustdata/braintrust-sdk-javascript) | Adopt |
| [Langfuse](https://langfuse.com) | Open-source LLM tracing, evals and prompt management | Open source | [39.2k](https://github.com/langfuse/langfuse) | Adopt |
| [LangSmith](https://www.langchain.com/langsmith/observability) | LangChain's tracing, evals and deployment platform | Free tier, paid plans |  | Adopt |
| [OpenLLMetry](https://www.traceloop.com/openllmetry) | OpenTelemetry instrumentation for LLM libraries | Open source | [7.6k](https://github.com/traceloop/openllmetry) | Trial |
| [Opik](https://www.comet.com/site/products/opik/) | Open-source LLM tracing and evals from Comet | Open source | [23.7k](https://github.com/comet-ml/opik) | Adopt |
| [promptfoo](https://www.promptfoo.dev) | CLI for LLM evals and red teaming in CI | Open source | [29k](https://github.com/promptfoo/promptfoo) | Trial |

<details>
<summary>Avoid for now: AutoGen, Helicone, Roo Code, Smithery</summary>

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [AutoGen](https://microsoft.github.io/autogen/) | Microsoft's multi-agent conversation framework | Open source | [62k](https://github.com/microsoft/autogen) | Hold |
| [Helicone](https://www.helicone.ai) | Proxy-based LLM logging and AI gateway | Open source | [6.3k](https://github.com/Helicone/helicone) | Hold |
| [Roo Code](https://github.com/RooCodeInc/Roo-Code) | VS Code agent forked from Cline, now discontinued | Open source | [24.2k](https://github.com/RooCodeInc/Roo-Code) | Hold |
| [Smithery](https://smithery.ai) | Registry and hosting for MCP servers | Free tier, paid plans |  | Hold |

</details>

## Platform

Infrastructure as code, developer portals, CI/CD, GitOps, observability and secrets. [Add a tool here](https://github.com/flisk-sh/awesome-devtools/edit/main/_data/tools/platform.yml) · [See them on the radar](https://roadmap.flisk.si/radar/platform/)

### Infrastructure as code

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Ansible](https://www.redhat.com/en/ansible-collaborative) | Agentless configuration management over SSH | Open source | [72.2k](https://github.com/ansible/ansible) | Adopt |
| [AWS CDK](https://aws.amazon.com/cdk/) | AWS infrastructure in code, synthesized to CloudFormation | Open source | [13k](https://github.com/aws/aws-cdk) | Adopt |
| [AWS CloudFormation](https://aws.amazon.com/cloudformation/) | AWS's native declarative infrastructure templates | Free, closed source |  | Adopt |
| [Bicep](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/) | Microsoft's declarative language for Azure resources | Open source | [3.7k](https://github.com/Azure/bicep) | Trial |
| [Crossplane](https://www.crossplane.io) | Kubernetes control plane for cloud infrastructure | Open source | [12.3k](https://github.com/crossplane/crossplane) | Adopt |
| [OpenTofu](https://opentofu.org) | Open-source Terraform fork under the Linux Foundation | Open source | [31.4k](https://github.com/opentofu/opentofu) | Adopt |
| [Pulumi](https://www.pulumi.com) | Infrastructure as code in TypeScript, Python, Go and .NET | Open source | [26k](https://github.com/pulumi/pulumi) | Adopt |
| [Terraform](https://developer.hashicorp.com/terraform) | HashiCorp's declarative infrastructure as code in HCL | Free tier, paid plans | [50.7k](https://github.com/hashicorp/terraform) | Adopt |
| [Terragrunt](https://terragrunt.com) | Orchestration wrapper for Terraform and OpenTofu stacks | Open source | [10k](https://github.com/gruntwork-io/terragrunt) | Adopt |

### Developer portals

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Backstage](https://backstage.io) | Open-source developer portal framework by Spotify | Open source | [35.1k](https://github.com/backstage/backstage) | Adopt |
| [Cortex](https://www.cortex.io) | Hosted portal focused on service scorecards and ownership | Paid | [21](https://github.com/cortexapps/cli) | Adopt |
| [Humanitec](https://humanitec.com) | Platform Orchestrator that wires workloads to infrastructure | Paid | [3](https://github.com/humanitec/cli) | Trial |
| [Kratix](https://www.kratix.io) | Kubernetes framework for building platform APIs, by Syntasso | Open source | [796](https://github.com/syntasso/kratix) | Trial |
| [OpsLevel](https://www.opslevel.com) | Hosted service catalog with maturity checks | Paid | [6](https://github.com/OpsLevel/cli) | Adopt |
| [Port](https://www.port.io) | Hosted internal developer portal with a flexible data model | Free tier, paid plans | [205](https://github.com/port-labs/ocean) | Adopt |
| [Roadie](https://roadie.io) | Managed, hosted Backstage | Paid | [345](https://github.com/RoadieHQ/roadie-backstage-plugins) | Adopt |

### CI/CD

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [act](https://nektosact.com) | Run GitHub Actions workflows locally in Docker | Open source | [73.1k](https://github.com/nektos/act) | Trial |
| [Buildkite](https://buildkite.com) | Hosted CI control plane with agents on your own machines | Free tier, paid plans | [1.1k](https://github.com/buildkite/agent) | Adopt |
| [CircleCI](https://circleci.com) | Hosted CI/CD with Docker, machine and macOS executors | Free tier, paid plans |  | Adopt |
| [Claude Code Action](https://github.com/anthropics/claude-code-action) | Claude Code on issues and PRs in GitHub Actions | Open source | [11.3k](https://github.com/anthropics/claude-code-action) | Adopt |
| [GitHub Actions](https://github.com/features/actions) | CI/CD workflows built into GitHub | Free tier, paid plans | [6.5k](https://github.com/actions/runner) | Adopt |
| [GitLab CI/CD](https://docs.gitlab.com/ci/) | Pipelines built into GitLab, hosted or self-managed | Free tier, paid plans |  | Adopt |
| [Jenkins](https://www.jenkins.io) | Long-standing self-hosted automation server | Open source | [26.9k](https://github.com/jenkinsci/jenkins) | Adopt |
| [Tekton](https://tekton.dev) | Kubernetes-native CI/CD pipeline building blocks | Open source | [9.1k](https://github.com/tektoncd/pipeline) | Adopt |

### GitOps

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Argo CD](https://argo-cd.readthedocs.io) | Declarative GitOps continuous delivery for Kubernetes | Open source | [24.9k](https://github.com/argoproj/argo-cd) | Adopt |
| [Flux](https://fluxcd.io) | CNCF GitOps toolkit for Kubernetes | Open source | [8.9k](https://github.com/fluxcd/flux2) | Adopt |
| [Kargo](https://kargo.io) | Promote changes across environments on top of Argo CD | Open source | [3.9k](https://github.com/akuity/kargo) | Adopt |

### Observability

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [Datadog](https://www.datadoghq.com) | Hosted monitoring, APM and logs platform | Paid | [3.8k](https://github.com/DataDog/datadog-agent) | Adopt |
| [Grafana](https://grafana.com/oss/grafana/) | Dashboards over metrics, logs and traces | Open source | [78.6k](https://github.com/grafana/grafana) | Adopt |
| [Grafana Loki](https://grafana.com/oss/loki/) | Label-indexed log aggregation from Grafana Labs | Open source | [29.7k](https://github.com/grafana/loki) | Adopt |
| [grafana/otel-lgtm](https://grafana.com/docs/opentelemetry/docker-lgtm/) | OTel Collector, Grafana, Loki, Tempo and Mimir in one image | Open source | [2.2k](https://github.com/grafana/docker-otel-lgtm) | Trial |
| [Jaeger](https://www.jaegertracing.io) | CNCF distributed tracing backend and UI | Open source | [23.6k](https://github.com/jaegertracing/jaeger) | Adopt |
| [OpenTelemetry](https://opentelemetry.io) | Vendor-neutral APIs, SDKs and Collector for telemetry | Open source | [7.9k](https://github.com/open-telemetry/opentelemetry-collector) | Adopt |
| [Prometheus](https://prometheus.io) | CNCF metrics database and alerting | Open source | [68.5k](https://github.com/prometheus/prometheus) | Adopt |
| [Sentry](https://sentry.io) | Error tracking and performance monitoring | Free tier, paid plans | [46.1k](https://github.com/getsentry/sentry) | Adopt |
| [SigNoz](https://signoz.io) | OpenTelemetry-native logs, metrics and traces in one app | Open source | [32.9k](https://github.com/SigNoz/signoz) | Trial |

### Secrets and supply chain

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [1Password CLI](https://www.1password.dev/cli) | Inject secrets from 1Password vaults into commands and env | Paid |  | Adopt |
| [Cosign](https://www.sigstore.dev) | Sign and verify container images, part of Sigstore | Open source | [6.6k](https://github.com/sigstore/cosign) | Adopt |
| [Dependabot](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain) | GitHub's built-in dependency and security updates | Free, closed source | [5.9k](https://github.com/dependabot/dependabot-core) | Adopt |
| [Doppler](https://www.doppler.com) | Hosted secrets manager that injects env vars | Free tier, paid plans | [412](https://github.com/DopplerHQ/cli) | Adopt |
| [External Secrets Operator](https://external-secrets.io) | Sync secrets from external managers into Kubernetes | Open source | [7k](https://github.com/external-secrets/external-secrets) | Adopt |
| [Gitleaks](https://gitleaks.io) | Find committed secrets in git history | Open source | [32.3k](https://github.com/gitleaks/gitleaks) | Trial |
| [Grype](https://github.com/anchore/grype) | Vulnerability scanner for images and SBOMs, by Anchore | Open source | [13.6k](https://github.com/anchore/grype) | Trial |
| [HashiCorp Vault](https://developer.hashicorp.com/vault) | Secrets storage, dynamic credentials and encryption | Free tier, paid plans | [36.7k](https://github.com/hashicorp/vault) | Adopt |
| [Infisical](https://infisical.com) | Open-source secrets manager and PKI | Open source | [34.6k](https://github.com/Infisical/infisical) | Trial |
| [OpenBao](https://openbao.org) | Open-source Vault fork under the Linux Foundation | Open source | [9.9k](https://github.com/openbao/openbao) | Adopt |
| [Renovate](https://docs.renovatebot.com) | Automated dependency update pull requests | Open source | [23.7k](https://github.com/renovatebot/renovate) | Adopt |
| [Snyk](https://snyk.io) | Hosted scanning for dependencies, code, containers and IaC | Free tier, paid plans | [5.7k](https://github.com/snyk/cli) | Adopt |
| [SOPS](https://getsops.io) | Encrypt values in YAML, JSON and env files with KMS or age | Open source | [24.2k](https://github.com/getsops/sops) | Adopt |
| [Syft](https://github.com/anchore/syft) | Generate SBOMs from images and filesystems, by Anchore | Open source | [10.2k](https://github.com/anchore/syft) | Adopt |
| [Trivy](https://trivy.dev) | Scanner for vulnerabilities, misconfigs and secrets | Open source | [41.5k](https://github.com/aquasecurity/trivy) | Trial |
| [TruffleHog](https://trufflesecurity.com/trufflehog) | Find leaked secrets and check if they still work | Open source | [30.4k](https://github.com/trufflesecurity/trufflehog) | Adopt |

<details>
<summary>Avoid for now: CDK for Terraform</summary>

| Tool | What it is | License | Stars | Our advice |
| --- | --- | --- | ---: | --- |
| [CDK for Terraform](https://developer.hashicorp.com/terraform/cdktf) | Terraform in general-purpose languages, now deprecated | Open source | [5k](https://github.com/hashicorp/terraform-cdk) | Hold |

</details>

<!-- tools:end -->

## Add your tool

You can do it in your browser, and there is nothing to install. Makers are welcome to add their own tool.

1. Check that it fits: a tool that a developer runs while they build, test, debug or ship a project. A library that you import into your code does not count by itself. [The whole rule](CONTRIBUTING.md#what-counts-as-a-devex-tool).
2. Choose its topic above and press **Add a tool here**. GitHub asks to make your own copy of the repository: say yes.
3. Paste this at the end of the file and fill it in:

   ```yaml
   - id: my-tool
     name: My Tool
     sym: Mt
     cat: Task runners
     tagline: What it does, in 60 characters or less
     url: https://example.com
     repo: me/my-tool
     license: oss
     ring: assess
     evidence: https://github.com/me/my-tool/releases
     dx: [one-command, docs, cross-platform]
     parity: []
   ```

4. Press **Commit changes** and **Create pull request**. A check reads your file and says what to change if something is wrong.

`cat` is one of the headings inside the topic. `sym` is a capital and one or two small letters that no other tool uses. [CONTRIBUTING.md](CONTRIBUTING.md) explains every field. After the merge, your tool is on [roadmap.flisk.si](https://roadmap.flisk.si) within a few minutes, and on this page within a day. Do not change the list in `README.md` yourself.

## How we choose

- **No dot is placed by hand.** A tool's Compass position is 10 points per criterion it meets in [`_data/rubric.yml`](_data/rubric.yml). Its Radar ring follows the ring rules in the same file, with an `evidence` link.
- **Flisk publishes the site and gets no favors.** It is scored by the same checklist, has no special color or size, and sits in Assess because it first shipped in October 2026.
- **Levels link to free labs.** On Journeys, levels 2, 6 and 7 link to the matching parts of [Flisk Learn](https://learn.flisk.si/), free courses and labs. Set them with `learn` on a level in `_data/journeys.yml`.
- **Role cards show demand.** `node scripts/count-market.mjs` counts what public job ads name and writes `_data/market/counted.json`. See [ADR 0002](docs/adr/0002-role-cards-show-what-job-ads-ask-for.md).
- **Role cards link to courses.** A card on Roles names up to three Flisk Learn courses, only where a lesson or lab teaches part of that job. Set them with `learn` on a role in `_data/roles.yml`.
- **Flisk appears only where it works.** On Journeys, Flisk is on a level only where it does the job today or part of it. The levels it does not cover yet are tracked in [flisk-sh/flisk#2647](https://github.com/flisk-sh/flisk/issues/2647).
- **The first dataset was seeded in October 2026 with AI-assisted research.** It will have mistakes; that is what pull requests are for.

## The website

**[roadmap.flisk.si](https://roadmap.flisk.si)** draws the same tools eight ways, with roles and agent skills. Its [Findings](https://roadmap.flisk.si/findings/) page says what the data shows.

| View | What it shows | Sub-tabs |
| --- | --- | --- |
| **[Adoption Radar](https://roadmap.flisk.si/radar/)** | Adopt, Trial, Assess or Hold, from release and maturity signals | One per family; a family splits into its categories |
| **[Compass](https://roadmap.flisk.si/compass/)** | Easy to use (left → right) against whether it is made for small, simple setups or big, real systems (bottom → top) | One per family |
| **[Lab](https://roadmap.flisk.si/lab/)** | Every tool as an element in a periodic table | One per family |
| **[Journeys](https://roadmap.flisk.si/journeys/)** | Eight levels from Package Wrangler to Platform Architect, as a metro line | Backend, AI & agents, Platform, AI-native SDLC |
| **[Roles](https://roadmap.flisk.si/roles/)** | 49 jobs (SRE, Platform, Forward Deployed, Benchmark Engineer…) and the tools each one needs: must have, every day, good to know, with the share of job ads that name each, by country | One per group of jobs |
| **[Skills](https://roadmap.flisk.si/skills/)** | 400 free AI agent skills from GitHub, each tested by Haiku: does it get picked for the right request, and is it followed right | One per kind of skill |
| **[Portfolio](https://roadmap.flisk.si/portfolio/)** | Rate the tools you know 0–3: get your best-fit role, your skill shape and a page to share (a link, a download, or pages.flisk.si) | One per family |
| **[Ask](https://roadmap.flisk.si/ask/)** | Type `yarn vs npm vs bun` and get a side-by-side answer from the data, no AI call. Hand it to your own AI for an opinion | None |

Every sub-tab has its own URL, so a link opens exactly the view you shared. Hover or focus a tool for details. Click up to 5 tools, in any view, to compare them side by side; the picks stay in the URL, so a comparison can be shared.

## Testing agent skills

`ruby scripts/eval-skills.rb` tests every skill with Haiku through `claude -p` and writes `_data/skill_evals.json` (about 400 calls, a few dollars). The test questions live with each skill in `_data/skills/*.yml`: two requests where the skill should be used, one that only sounds similar, and the first step the skill asks for. A stronger model wrote them from each skill's own text; Haiku only takes the test. Run one skill with `--only <id>`, or a smoke test with `--limit 5`.

## Live GitHub numbers

`GITHUB_TOKEN=... ruby scripts/fetch-github.rb` writes stars, last release and archive status to `_data/github.json` and `_data/skill_repos.json`. CI runs it on every build and every Monday, and then writes the stars on this page.

## Run it locally

```bash
bundle install
bundle exec jekyll serve
```

Or with Docker, no Ruby needed:

```bash
docker run --rm -p 4000:4000 -v "$PWD:/site" -w /site ruby:3.3 sh -c "bundle install && bundle exec jekyll serve -H 0.0.0.0"
```

## How it is built

Jekyll on GitHub Pages, from the [flisk-sh/comparer](https://github.com/flisk-sh/comparer) template that also powers [cmd.flisk.si](https://cmd.flisk.si).

| Path | What it holds |
| --- | --- |
| `_data/families.yml` | The eight families: sub-tabs, Radar slices, Lab groups |
| `_data/tools/<family>.yml` | The tools |
| `_data/rubric.yml` | Compass criteria, Radar rings, licenses |
| `_data/journeys.yml` | Levels, tracks and Flisk's status per level |
| `_data/meta.yml` | The four views and site-wide text |
| `_plugins/view_pages.rb` | Builds one page per view and sub-tab |
| `scripts/build-readme.rb` | Writes the list on this page from the tools |
| `assets/js/app.js` | Draws the charts from `assets/data.json` |

## Privacy

The pages use the typeface Flisk Sans. The stylesheet comes from flisk.si and the font files from GitHub (raw.githubusercontent.com), so GitHub receives the visitor's IP address when a page loads.

## License

MIT. Tool names and trademarks belong to their owners.
