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
git -C "$root" sparse-checkout set --no-cone '/samples/biz_plan.hwp' '/samples/hwpx/form-002.hwpx'
git -C "$root" fetch --no-tags --depth=1 --filter=blob:none origin "$sha"
git -C "$root" checkout --detach "$sha"
test "$(git -C "$root" rev-parse HEAD)" = "$sha"
test -s "$root/samples/biz_plan.hwp"
test -s "$root/samples/hwpx/form-002.hwpx"
