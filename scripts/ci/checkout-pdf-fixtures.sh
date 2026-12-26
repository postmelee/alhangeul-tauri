#!/usr/bin/env bash
set -euo pipefail

# PDF tests only need the two public inputs at the committed submodule revision.
root=third_party/rhwp
sha=$(git rev-parse "HEAD:$root")
url=$(git config -f .gitmodules --get submodule.third_party/rhwp.url)
[[ "$sha" =~ ^[0-9a-f]{40}$ && "$url" == https://github.com/edwardkim/rhwp.git ]]
[[ ! -e "$root/.git" ]]
git init -q "$root"
git -C "$root" remote add origin "$url"
git -C "$root" config remote.origin.promisor true
git -C "$root" config remote.origin.partialclonefilter blob:none
# Pass anchored patterns via stdin to avoid Git Bash translating them to drive paths.
printf '%s\n' '/samples/biz_plan.hwp' '/samples/hwpx/form-002.hwpx' |
  git -C "$root" sparse-checkout set --no-cone --stdin
git -C "$root" fetch --no-tags --depth=1 --filter=blob:none origin "$sha"
git -C "$root" checkout --detach "$sha"
test "$(git -C "$root" rev-parse HEAD)" = "$sha"
for path in samples/biz_plan.hwp samples/hwpx/form-002.hwpx; do
  if [[ ! -s "$root/$path" ]]; then
    echo "Missing PDF fixture at $sha: $path" >&2
    git -C "$root" sparse-checkout list >&2
    exit 1
  fi
done
