# Security dependency evidence

Point-in-time package findings from npm audit and direct bulk advisory lookup, 2026-12-23. These overlapping lists are not additive. npm severity is the reported package-level severity; parent findings may derive from vulnerable children.

## backend-before

| Package | Severity | Direct | Advisory links / affected dependency names |
|---|---|---|---|
| async | high | no | [GHSA-fwr7-v2mv-hh25](https://github.com/advisories/GHSA-fwr7-v2mv-hh25) |
| body-parser | high | yes | [GHSA-qwcr-r2fm-qrc7](https://github.com/advisories/GHSA-qwcr-r2fm-qrc7), [GHSA-v422-hmwv-36x6](https://github.com/advisories/GHSA-v422-hmwv-36x6), [GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828), qs |
| bson | critical | no | [GHSA-4jwp-vfvf-657p](https://github.com/advisories/GHSA-4jwp-vfvf-657p), [GHSA-v8w9-2789-6hhr](https://github.com/advisories/GHSA-v8w9-2789-6hhr) |
| cookie | low | no | [GHSA-pxg6-pf52-xh8x](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) |
| express | high | yes | [GHSA-qw6h-vgh9-j6wx](https://github.com/advisories/GHSA-qw6h-vgh9-j6wx), [GHSA-rv95-896h-c2vc](https://github.com/advisories/GHSA-rv95-896h-c2vc), body-parser, cookie, path-to-regexp, qs, send, serve-static |
| lodash | high | no | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm), [GHSA-p6mc-m468-83gw](https://github.com/advisories/GHSA-p6mc-m468-83gw), [GHSA-29mw-wpgm-hmr9](https://github.com/advisories/GHSA-29mw-wpgm-hmr9), [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc), [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) |
| mongoose | critical | yes | [GHSA-8687-vv9j-hgph](https://github.com/advisories/GHSA-8687-vv9j-hgph), [GHSA-f825-f98c-gj3g](https://github.com/advisories/GHSA-f825-f98c-gj3g), [GHSA-9m93-w8w6-76hh](https://github.com/advisories/GHSA-9m93-w8w6-76hh), [GHSA-h8hf-x3f4-xwgp](https://github.com/advisories/GHSA-h8hf-x3f4-xwgp), [GHSA-m7xq-9374-9rvx](https://github.com/advisories/GHSA-m7xq-9374-9rvx), [GHSA-vg7j-7cwx-8wgw](https://github.com/advisories/GHSA-vg7j-7cwx-8wgw), [GHSA-wpg9-53fq-2r8h](https://github.com/advisories/GHSA-wpg9-53fq-2r8h), [GHSA-664h-wqgq-64gw](https://github.com/advisories/GHSA-664h-wqgq-64gw), [GHSA-pcrw-h46h-c93h](https://github.com/advisories/GHSA-pcrw-h46h-c93h), [GHSA-wr5m-5jph-8m96](https://github.com/advisories/GHSA-wr5m-5jph-8m96), [GHSA-8332-j7wj-wjw4](https://github.com/advisories/GHSA-8332-j7wj-wjw4), [GHSA-6972-9mcm-vhwj](https://github.com/advisories/GHSA-6972-9mcm-vhwj), [GHSA-25v4-hrwm-qj9f](https://github.com/advisories/GHSA-25v4-hrwm-qj9f), [GHSA-5554-xpxf-j3jr](https://github.com/advisories/GHSA-5554-xpxf-j3jr), async, mpath, mquery |
| mpath | moderate | no | [GHSA-p92x-r36w-9395](https://github.com/advisories/GHSA-p92x-r36w-9395) |
| mquery | moderate | no | [GHSA-45q2-34rf-mr94](https://github.com/advisories/GHSA-45q2-34rf-mr94) |
| path-to-regexp | high | no | [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j), [GHSA-rhx6-c78j-4q9w](https://github.com/advisories/GHSA-rhx6-c78j-4q9w), [GHSA-37ch-88jc-xwx2](https://github.com/advisories/GHSA-37ch-88jc-xwx2) |
| proxy-addr | critical | no | [GHSA-jqcg-44mw-7w3h](https://github.com/advisories/GHSA-jqcg-44mw-7w3h) |
| qs | high | no | [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp), [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883), [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p), [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g), [GHSA-6pq8-jhm2-2vcw](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) |
| semver | high | no | [GHSA-c2qf-rxjj-qqgw](https://github.com/advisories/GHSA-c2qf-rxjj-qqgw), [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) |
| send | low | no | [GHSA-m6fv-jmcg-4jfg](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) |
| serve-static | low | no | [GHSA-cm22-4g7w-348p](https://github.com/advisories/GHSA-cm22-4g7w-348p), send |

## frontend-before

| Package | Severity | Direct | Advisory links / affected dependency names |
|---|---|---|---|
| @babel/core | low | no | [GHSA-4x5r-pxfx-6jf8](https://github.com/advisories/GHSA-4x5r-pxfx-6jf8) |
| @babel/helpers | moderate | no | [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8) |
| @babel/runtime | moderate | no | [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8) |
| @babel/traverse | critical | no | [GHSA-67hx-6x53-jw92](https://github.com/advisories/GHSA-67hx-6x53-jw92) |
| @hapi/hoek | high | no | [GHSA-c429-5p7v-vgjp](https://github.com/advisories/GHSA-c429-5p7v-vgjp) |
| @jest/core | moderate | no | @jest/reporters, @jest/transform, jest-config, jest-haste-map, jest-message-util, jest-resolve-dependencies, jest-runner, jest-runtime, jest-snapshot, jest-util, jest-watcher, micromatch |
| @jest/environment | moderate | no | @jest/fake-timers, @jest/transform |
| @jest/fake-timers | moderate | no | jest-message-util |
| @jest/reporters | moderate | no | @jest/environment, @jest/transform, jest-haste-map, jest-runtime, jest-util, node-notifier |
| @jest/test-sequencer | moderate | no | jest-haste-map, jest-runner, jest-runtime |
| @jest/transform | moderate | no | jest-haste-map, jest-util, micromatch |
| @svgr/plugin-svgo | high | no | svgo |
| @svgr/webpack | high | no | @svgr/plugin-svgo |
| @typescript-eslint/eslint-plugin | high | no | @typescript-eslint/experimental-utils |
| @typescript-eslint/experimental-utils | high | no | @typescript-eslint/typescript-estree |
| @typescript-eslint/parser | high | no | @typescript-eslint/experimental-utils, @typescript-eslint/typescript-estree |
| @typescript-eslint/typescript-estree | high | no | semver |
| acorn | high | no | [GHSA-6chw-6frg-f759](https://github.com/advisories/GHSA-6chw-6frg-f759) |
| adjust-sourcemap-loader | high | no | loader-utils, object-path |
| ajv | moderate | no | [GHSA-v88g-cgmw-v5xw](https://github.com/advisories/GHSA-v88g-cgmw-v5xw), [GHSA-2g4f-4pwh-qvx6](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) |
| ansi-html | high | no | [GHSA-whgm-jr23-g3j9](https://github.com/advisories/GHSA-whgm-jr23-g3j9) |
| ansi-regex | high | no | [GHSA-93q8-gq69-wqmw](https://github.com/advisories/GHSA-93q8-gq69-wqmw) |
| anymatch | moderate | no | micromatch |
| autoprefixer | moderate | no | postcss |
| axios | high | yes | [GHSA-4w2v-q235-vp99](https://github.com/advisories/GHSA-4w2v-q235-vp99), [GHSA-wf5p-g6vw-rhxx](https://github.com/advisories/GHSA-wf5p-g6vw-rhxx), [GHSA-cph5-m8f7-6c5x](https://github.com/advisories/GHSA-cph5-m8f7-6c5x), [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6), [GHSA-3p68-rc4w-qgx5](https://github.com/advisories/GHSA-3p68-rc4w-qgx5), [GHSA-w9j2-pvgh-6h63](https://github.com/advisories/GHSA-w9j2-pvgh-6h63), [GHSA-pmwg-cvhr-8vh7](https://github.com/advisories/GHSA-pmwg-cvhr-8vh7), [GHSA-xhjh-pmcv-23jw](https://github.com/advisories/GHSA-xhjh-pmcv-23jw), [GHSA-m7pr-hjqh-92cm](https://github.com/advisories/GHSA-m7pr-hjqh-92cm), [GHSA-5c9x-8gcm-mpgx](https://github.com/advisories/GHSA-5c9x-8gcm-mpgx), [GHSA-vf2m-468p-8v99](https://github.com/advisories/GHSA-vf2m-468p-8v99), [GHSA-pf86-5x62-jrwf](https://github.com/advisories/GHSA-pf86-5x62-jrwf), [GHSA-6chq-wfr3-2hj9](https://github.com/advisories/GHSA-6chq-wfr3-2hj9), [GHSA-xx6v-rp6x-q39c](https://github.com/advisories/GHSA-xx6v-rp6x-q39c), [GHSA-43fc-jf86-j433](https://github.com/advisories/GHSA-43fc-jf86-j433), [GHSA-fvcv-3m26-pcqx](https://github.com/advisories/GHSA-fvcv-3m26-pcqx), [GHSA-62hf-57xw-28j9](https://github.com/advisories/GHSA-62hf-57xw-28j9), [GHSA-hfxv-24rg-xrqf](https://github.com/advisories/GHSA-hfxv-24rg-xrqf), [GHSA-p92q-9vqr-4j8v](https://github.com/advisories/GHSA-p92q-9vqr-4j8v), [GHSA-j5f8-grm9-p9fc](https://github.com/advisories/GHSA-j5f8-grm9-p9fc), [GHSA-3g43-6gmg-66jw](https://github.com/advisories/GHSA-3g43-6gmg-66jw), [GHSA-898c-q2cr-xwhg](https://github.com/advisories/GHSA-898c-q2cr-xwhg), [GHSA-pjwm-pj3p-43mv](https://github.com/advisories/GHSA-pjwm-pj3p-43mv), [GHSA-mmx7-hfxf-jppx](https://github.com/advisories/GHSA-mmx7-hfxf-jppx), [GHSA-7q8q-rj6j-mhjq](https://github.com/advisories/GHSA-7q8q-rj6j-mhjq), follow-redirects |
| babel-jest | moderate | no | @jest/transform |
| babel-preset-react-app | moderate | no | @babel/core, @babel/runtime |
| bn.js | moderate | no | [GHSA-378v-28hj-76wf](https://github.com/advisories/GHSA-378v-28hj-76wf) |
| body-parser | high | no | [GHSA-qwcr-r2fm-qrc7](https://github.com/advisories/GHSA-qwcr-r2fm-qrc7), [GHSA-v422-hmwv-36x6](https://github.com/advisories/GHSA-v422-hmwv-36x6), [GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828), qs |
| brace-expansion | high | no | [GHSA-v6h2-p8h4-qcjw](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw), [GHSA-f886-m6hf-6m8v](https://github.com/advisories/GHSA-f886-m6hf-6m8v), [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp), [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg), [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895), [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr), [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7), [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) |
| braces | high | no | [GHSA-grv7-fg5c-xmjg](https://github.com/advisories/GHSA-grv7-fg5c-xmjg) |
| browserify-sign | high | no | [GHSA-x9w5-v3q2-3rhw](https://github.com/advisories/GHSA-x9w5-v3q2-3rhw) |
| browserslist | high | no | [GHSA-w8qv-6jwh-64r5](https://github.com/advisories/GHSA-w8qv-6jwh-64r5), [GHSA-c83g-rgw3-j3cx](https://github.com/advisories/GHSA-c83g-rgw3-j3cx), [GHSA-73wf-gq98-2v4g](https://github.com/advisories/GHSA-73wf-gq98-2v4g) |
| chokidar | high | no | anymatch, braces, readdirp |
| cipher-base | critical | no | [GHSA-cpq7-6gpm-g9rc](https://github.com/advisories/GHSA-cpq7-6gpm-g9rc) |
| color-string | moderate | no | [GHSA-257v-vj4p-3w2h](https://github.com/advisories/GHSA-257v-vj4p-3w2h) |
| compression | high | no | [GHSA-vc2v-76pw-4v95](https://github.com/advisories/GHSA-vc2v-76pw-4v95), on-headers |
| cookie | low | no | [GHSA-pxg6-pf52-xh8x](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) |
| cross-spawn | critical | no | [GHSA-3xgq-45jj-v275](https://github.com/advisories/GHSA-3xgq-45jj-v275), [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) |
| css | high | no | source-map-resolve |
| css-blank-pseudo | moderate | no | postcss |
| css-declaration-sorter | moderate | no | postcss |
| css-has-pseudo | moderate | no | postcss, postcss-selector-parser |
| css-loader | moderate | no | icss-utils, postcss, postcss-modules-extract-imports, postcss-modules-local-by-default, postcss-modules-scope, postcss-modules-values |
| css-prefers-color-scheme | moderate | no | postcss |
| css-select | high | no | css-what, domutils, nth-check |
| css-what | moderate | no | [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) |
| cssnano | moderate | no | cssnano-preset-default, postcss |
| cssnano-preset-default | moderate | no | css-declaration-sorter, cssnano-util-raw-cache, postcss, postcss-colormin, postcss-convert-values, postcss-discard-comments, postcss-discard-duplicates, postcss-discard-empty, postcss-discard-overridden, postcss-merge-longhand, postcss-merge-rules, postcss-minify-font-values, postcss-minify-gradients, postcss-minify-params, postcss-minify-selectors, postcss-normalize-charset, postcss-normalize-display-values, postcss-normalize-positions, postcss-normalize-repeat-style, postcss-normalize-string, postcss-normalize-timing-functions, postcss-normalize-unicode, postcss-normalize-url, postcss-normalize-whitespace, postcss-ordered-values, postcss-reduce-initial, postcss-reduce-transforms, postcss-unique-selectors |
| cssnano-util-raw-cache | moderate | no | postcss |
| debug | low | no | [GHSA-gxpj-cx7g-858c](https://github.com/advisories/GHSA-gxpj-cx7g-858c) |
| decode-uri-component | high | no | [GHSA-w573-4hg7-7wgq](https://github.com/advisories/GHSA-w573-4hg7-7wgq), [GHSA-vcc3-ghjq-m6fr](https://github.com/advisories/GHSA-vcc3-ghjq-m6fr), [GHSA-qr28-fpjm-wq7f](https://github.com/advisories/GHSA-qr28-fpjm-wq7f) |
| dns-packet | high | no | [GHSA-3wcq-x3mq-6r9p](https://github.com/advisories/GHSA-3wcq-x3mq-6r9p), ip |
| domutils | high | no | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) |
| dot-prop | high | no | [GHSA-ff7x-qrg7-qggm](https://github.com/advisories/GHSA-ff7x-qrg7-qggm) |
| elliptic | critical | no | [GHSA-r9p9-mrjm-926w](https://github.com/advisories/GHSA-r9p9-mrjm-926w), [GHSA-vh7m-p724-62c2](https://github.com/advisories/GHSA-vh7m-p724-62c2), [GHSA-vjh7-7g9h-fjfh](https://github.com/advisories/GHSA-vjh7-7g9h-fjfh), [GHSA-f7q4-pwc6-w24p](https://github.com/advisories/GHSA-f7q4-pwc6-w24p), [GHSA-977x-g7h5-7qgw](https://github.com/advisories/GHSA-977x-g7h5-7qgw), [GHSA-49q7-c7j4-3p7m](https://github.com/advisories/GHSA-49q7-c7j4-3p7m), [GHSA-fc9h-whq2-v747](https://github.com/advisories/GHSA-fc9h-whq2-v747), [GHSA-434g-2637-qmqr](https://github.com/advisories/GHSA-434g-2637-qmqr), [GHSA-848j-6mx2-7j84](https://github.com/advisories/GHSA-848j-6mx2-7j84) |
| es5-ext | low | no | [GHSA-4gmj-3p3h-gm8h](https://github.com/advisories/GHSA-4gmj-3p3h-gm8h) |
| eslint | high | no | file-entry-cache, inquirer |
| eslint-utils | critical | no | [GHSA-3gx7-xhv7-5mx3](https://github.com/advisories/GHSA-3gx7-xhv7-5mx3) |
| eventsource | critical | no | [GHSA-6h5x-7c5m-7cr7](https://github.com/advisories/GHSA-6h5x-7c5m-7cr7) |
| expect | moderate | no | jest-message-util |
| express | high | no | [GHSA-qw6h-vgh9-j6wx](https://github.com/advisories/GHSA-qw6h-vgh9-j6wx), [GHSA-rv95-896h-c2vc](https://github.com/advisories/GHSA-rv95-896h-c2vc), body-parser, cookie, path-to-regexp, qs, send, serve-static |
| external-editor | low | no | tmp |
| fast-glob | moderate | no | micromatch |
| file-entry-cache | high | no | flat-cache |
| flat-cache | high | no | flatted |
| flatted | high | no | [GHSA-25h7-pfq9-p65f](https://github.com/advisories/GHSA-25h7-pfq9-p65f), [GHSA-rf6f-7fwh-wjgh](https://github.com/advisories/GHSA-rf6f-7fwh-wjgh) |
| follow-redirects | high | no | [GHSA-pw2r-vq6v-hr8c](https://github.com/advisories/GHSA-pw2r-vq6v-hr8c), [GHSA-cxjh-pqwp-8mfp](https://github.com/advisories/GHSA-cxjh-pqwp-8mfp), [GHSA-74fj-2j2h-c42q](https://github.com/advisories/GHSA-74fj-2j2h-c42q), [GHSA-jchw-25xp-jwwc](https://github.com/advisories/GHSA-jchw-25xp-jwwc), [GHSA-r4q5-vmmm-2653](https://github.com/advisories/GHSA-r4q5-vmmm-2653) |
| fork-ts-checker-webpack-plugin | high | no | chokidar, micromatch |
| form-data | critical | no | [GHSA-fjxv-7rqg-78g4](https://github.com/advisories/GHSA-fjxv-7rqg-78g4), [GHSA-hmw2-7cc7-3qxx](https://github.com/advisories/GHSA-hmw2-7cc7-3qxx) |
| fsevents | critical | no | [GHSA-xv2f-5jw4-v95m](https://github.com/advisories/GHSA-xv2f-5jw4-v95m), [GHSA-8r6j-v8pm-fqw3](https://github.com/advisories/GHSA-8r6j-v8pm-fqw3), node-pre-gyp |
| glob-parent | high | no | [GHSA-ww39-953v-wcq6](https://github.com/advisories/GHSA-ww39-953v-wcq6) |
| globby | moderate | no | fast-glob |
| hosted-git-info | moderate | no | [GHSA-43f8-2h32-f4cj](https://github.com/advisories/GHSA-43f8-2h32-f4cj) |
| html-minifier | high | no | [GHSA-pfq8-rq6v-vf5m](https://github.com/advisories/GHSA-pfq8-rq6v-vf5m), [GHSA-9wmg-23wv-h297](https://github.com/advisories/GHSA-9wmg-23wv-h297) |
| html-webpack-plugin | high | no | html-minifier, pretty-error |
| htmlparser2 | high | no | domutils |
| http-proxy | high | no | [GHSA-6x33-pw7p-hmpq](https://github.com/advisories/GHSA-6x33-pw7p-hmpq) |
| http-proxy-middleware | high | no | [GHSA-c7qv-q95q-8v27](https://github.com/advisories/GHSA-c7qv-q95q-8v27), [GHSA-64mm-vxmg-q3vj](https://github.com/advisories/GHSA-64mm-vxmg-q3vj), [GHSA-hvp5-3mrg-q5hg](https://github.com/advisories/GHSA-hvp5-3mrg-q5hg), micromatch |
| icss-utils | moderate | no | postcss |
| ini | high | no | [GHSA-qqgx-2p2h-9c37](https://github.com/advisories/GHSA-qqgx-2p2h-9c37) |
| inquirer | low | no | external-editor |
| ip | high | no | [GHSA-2p57-rm9w-gvfp](https://github.com/advisories/GHSA-2p57-rm9w-gvfp), [GHSA-78xj-cgh5-2h22](https://github.com/advisories/GHSA-78xj-cgh5-2h22) |
| is-svg | high | no | [GHSA-r8j5-h5cx-65gg](https://github.com/advisories/GHSA-r8j5-h5cx-65gg), [GHSA-7r28-3m3f-r2pr](https://github.com/advisories/GHSA-7r28-3m3f-r2pr) |
| jest | moderate | no | jest-cli |
| jest-cli | moderate | no | @jest/core, jest-config, jest-util |
| jest-config | moderate | no | @jest/test-sequencer, babel-jest, jest-environment-jsdom, jest-environment-node, jest-jasmine2, jest-util, micromatch |
| jest-each | moderate | no | jest-util |
| jest-environment-jsdom | moderate | no | @jest/environment, @jest/fake-timers, jest-util, jsdom |
| jest-environment-jsdom-fourteen | moderate | no | jest-util, jsdom |
| jest-environment-node | moderate | no | @jest/environment, @jest/fake-timers, jest-util |
| jest-haste-map | moderate | no | anymatch, jest-util, micromatch, sane |
| jest-jasmine2 | moderate | no | @jest/environment, expect, jest-each, jest-message-util, jest-runtime, jest-snapshot, jest-util |
| jest-message-util | moderate | no | micromatch |
| jest-resolve-dependencies | moderate | no | jest-snapshot |
| jest-runner | moderate | no | @jest/environment, jest-config, jest-haste-map, jest-jasmine2, jest-message-util, jest-runtime, jest-util |
| jest-runtime | moderate | no | @jest/environment, @jest/transform, jest-config, jest-haste-map, jest-message-util, jest-snapshot, jest-util |
| jest-snapshot | moderate | no | expect, jest-message-util |
| jest-util | moderate | no | @jest/fake-timers |
| jest-watch-typeahead | moderate | no | jest-watcher |
| jest-watcher | moderate | no | jest-util |
| js-yaml | high | no | [GHSA-mh29-5h37-fv8m](https://github.com/advisories/GHSA-mh29-5h37-fv8m), [GHSA-h67p-54hq-rp68](https://github.com/advisories/GHSA-h67p-54hq-rp68), [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m), [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj), [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh) |
| jsdom | moderate | no | request, tough-cookie |
| json-schema | critical | no | [GHSA-896r-f27r-55mw](https://github.com/advisories/GHSA-896r-f27r-55mw) |
| json5 | high | no | [GHSA-9c47-m6qq-7p4h](https://github.com/advisories/GHSA-9c47-m6qq-7p4h) |
| jsprim | critical | no | json-schema |
| kind-of | high | no | [GHSA-6c8f-qphg-qjgp](https://github.com/advisories/GHSA-6c8f-qphg-qjgp) |
| loader-fs-cache | critical | no | mkdirp |
| loader-utils | critical | no | [GHSA-76p3-8jx3-jpfq](https://github.com/advisories/GHSA-76p3-8jx3-jpfq), [GHSA-3rfm-jhwj-7488](https://github.com/advisories/GHSA-3rfm-jhwj-7488), [GHSA-hhq3-ff78-jv3g](https://github.com/advisories/GHSA-hhq3-ff78-jv3g) |
| lodash | high | no | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm), [GHSA-p6mc-m468-83gw](https://github.com/advisories/GHSA-p6mc-m468-83gw), [GHSA-29mw-wpgm-hmr9](https://github.com/advisories/GHSA-29mw-wpgm-hmr9), [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc), [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) |
| lodash.template | high | no | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm), [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) |
| merge-deep | critical | no | [GHSA-r6rj-9ch6-g264](https://github.com/advisories/GHSA-r6rj-9ch6-g264) |
| micromatch | high | no | [GHSA-952p-6rrq-rcjv](https://github.com/advisories/GHSA-952p-6rrq-rcjv), braces |
| minimatch | high | no | [GHSA-f8q6-p94x-37v3](https://github.com/advisories/GHSA-f8q6-p94x-37v3), [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26), [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj), [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) |
| minimist | critical | no | [GHSA-vh95-rmgr-6w4m](https://github.com/advisories/GHSA-vh95-rmgr-6w4m), [GHSA-xvch-5gv4-984h](https://github.com/advisories/GHSA-xvch-5gv4-984h) |
| mkdirp | critical | no | minimist |
| node-forge | high | no | [GHSA-5rrq-pxf6-6jx5](https://github.com/advisories/GHSA-5rrq-pxf6-6jx5), [GHSA-wxgw-qj99-44c2](https://github.com/advisories/GHSA-wxgw-qj99-44c2), [GHSA-gf8q-jrpm-jvxq](https://github.com/advisories/GHSA-gf8q-jrpm-jvxq), [GHSA-2r2c-g63r-vccr](https://github.com/advisories/GHSA-2r2c-g63r-vccr), [GHSA-8fr3-hfg3-gpgp](https://github.com/advisories/GHSA-8fr3-hfg3-gpgp), [GHSA-92xj-mqp7-vmcj](https://github.com/advisories/GHSA-92xj-mqp7-vmcj), [GHSA-x4jg-mjrx-434g](https://github.com/advisories/GHSA-x4jg-mjrx-434g), [GHSA-cfm4-qjh2-4765](https://github.com/advisories/GHSA-cfm4-qjh2-4765), [GHSA-554w-wpv2-vw27](https://github.com/advisories/GHSA-554w-wpv2-vw27), [GHSA-5gfm-wpxj-wjgq](https://github.com/advisories/GHSA-5gfm-wpxj-wjgq), [GHSA-65ch-62r8-g69g](https://github.com/advisories/GHSA-65ch-62r8-g69g), [GHSA-2328-f5f3-gj25](https://github.com/advisories/GHSA-2328-f5f3-gj25), [GHSA-q67f-28xg-22rw](https://github.com/advisories/GHSA-q67f-28xg-22rw), [GHSA-5m6q-g25r-mvwx](https://github.com/advisories/GHSA-5m6q-g25r-mvwx), [GHSA-ppp5-5v6c-4jwp](https://github.com/advisories/GHSA-ppp5-5v6c-4jwp), [GHSA-4642-5mcj-2rqw](https://github.com/advisories/GHSA-4642-5mcj-2rqw), [GHSA-6wvx-3r32-xmcg](https://github.com/advisories/GHSA-6wvx-3r32-xmcg), [GHSA-525v-9gp9-w22h](https://github.com/advisories/GHSA-525v-9gp9-w22h), [GHSA-7wch-p9px-956x](https://github.com/advisories/GHSA-7wch-p9px-956x), [GHSA-h6cr-wjv9-3cpp](https://github.com/advisories/GHSA-h6cr-wjv9-3cpp), [GHSA-4487-j8r4-4g2f](https://github.com/advisories/GHSA-4487-j8r4-4g2f), [GHSA-5cwg-6vw7-rj6p](https://github.com/advisories/GHSA-5cwg-6vw7-rj6p), [GHSA-jc66-7q78-782g](https://github.com/advisories/GHSA-jc66-7q78-782g), [GHSA-8hrf-8g6f-7xwp](https://github.com/advisories/GHSA-8hrf-8g6f-7xwp), [GHSA-hqq3-7jhf-c5jx](https://github.com/advisories/GHSA-hqq3-7jhf-c5jx), [GHSA-5x38-2vff-x55p](https://github.com/advisories/GHSA-5x38-2vff-x55p), [GHSA-9wg5-mj3p-v49q](https://github.com/advisories/GHSA-9wg5-mj3p-v49q), [GHSA-2vgq-wchc-25w7](https://github.com/advisories/GHSA-2vgq-wchc-25w7), [GHSA-6qrw-m8cv-hcxf](https://github.com/advisories/GHSA-6qrw-m8cv-hcxf), [GHSA-6889-vf6x-f3g5](https://github.com/advisories/GHSA-6889-vf6x-f3g5), [GHSA-w4xr-hqv8-ch44](https://github.com/advisories/GHSA-w4xr-hqv8-ch44), [GHSA-j8rw-jp99-435v](https://github.com/advisories/GHSA-j8rw-jp99-435v), [GHSA-6cv4-p8m7-4r25](https://github.com/advisories/GHSA-6cv4-p8m7-4r25), [GHSA-w73w-hhm4-q25p](https://github.com/advisories/GHSA-w73w-hhm4-q25p), [GHSA-rhr8-3pm8-cq29](https://github.com/advisories/GHSA-rhr8-3pm8-cq29), [GHSA-2g46-22mc-6gwp](https://github.com/advisories/GHSA-2g46-22mc-6gwp), [GHSA-h46v-rmh6-fq4f](https://github.com/advisories/GHSA-h46v-rmh6-fq4f) |
| node-notifier | moderate | no | [GHSA-5fw9-fq32-wv5p](https://github.com/advisories/GHSA-5fw9-fq32-wv5p) |
| node-pre-gyp | high | no | tar |
| nth-check | high | no | [GHSA-rp65-9cf3-cjxr](https://github.com/advisories/GHSA-rp65-9cf3-cjxr) |
| object-path | high | no | [GHSA-v39p-96qg-c8rf](https://github.com/advisories/GHSA-v39p-96qg-c8rf), [GHSA-cwx2-736x-mf6w](https://github.com/advisories/GHSA-cwx2-736x-mf6w), [GHSA-8v63-cqqc-6r2c](https://github.com/advisories/GHSA-8v63-cqqc-6r2c) |
| on-headers | low | no | [GHSA-76c9-3jph-rj3q](https://github.com/advisories/GHSA-76c9-3jph-rj3q) |
| optimize-css-assets-webpack-plugin | moderate | no | cssnano |
| path-parse | moderate | no | [GHSA-hj48-42vr-x3v9](https://github.com/advisories/GHSA-hj48-42vr-x3v9) |
| path-to-regexp | high | no | [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j), [GHSA-rhx6-c78j-4q9w](https://github.com/advisories/GHSA-rhx6-c78j-4q9w), [GHSA-37ch-88jc-xwx2](https://github.com/advisories/GHSA-37ch-88jc-xwx2) |
| pbkdf2 | critical | no | [GHSA-h7cp-r72f-jxh6](https://github.com/advisories/GHSA-h7cp-r72f-jxh6), [GHSA-v62p-rq8g-8h59](https://github.com/advisories/GHSA-v62p-rq8g-8h59), [GHSA-477h-4r7f-fvrx](https://github.com/advisories/GHSA-477h-4r7f-fvrx) |
| postcss | high | no | [GHSA-hwj9-h5mp-3pm3](https://github.com/advisories/GHSA-hwj9-h5mp-3pm3), [GHSA-566m-qj78-rww5](https://github.com/advisories/GHSA-566m-qj78-rww5), [GHSA-7fh5-64p2-3v2j](https://github.com/advisories/GHSA-7fh5-64p2-3v2j), [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93), [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q), [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp), [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) |
| postcss-attribute-case-insensitive | moderate | no | postcss, postcss-selector-parser |
| postcss-browser-comments | moderate | no | postcss |
| postcss-calc | moderate | no | postcss, postcss-selector-parser |
| postcss-color-functional-notation | moderate | no | postcss |
| postcss-color-gray | moderate | no | postcss |
| postcss-color-hex-alpha | moderate | no | postcss |
| postcss-color-mod-function | moderate | no | postcss |
| postcss-color-rebeccapurple | moderate | no | postcss |
| postcss-colormin | moderate | no | postcss |
| postcss-convert-values | moderate | no | postcss |
| postcss-custom-media | moderate | no | postcss |
| postcss-custom-properties | moderate | no | postcss |
| postcss-custom-selectors | moderate | no | postcss, postcss-selector-parser |
| postcss-dir-pseudo-class | moderate | no | postcss, postcss-selector-parser |
| postcss-discard-comments | moderate | no | postcss |
| postcss-discard-duplicates | moderate | no | postcss |
| postcss-discard-empty | moderate | no | postcss |
| postcss-discard-overridden | moderate | no | postcss |
| postcss-double-position-gradients | moderate | no | postcss |
| postcss-env-function | moderate | no | postcss |
| postcss-flexbugs-fixes | moderate | no | postcss |
| postcss-focus-visible | moderate | no | postcss |
| postcss-focus-within | moderate | no | postcss |
| postcss-font-variant | moderate | no | postcss |
| postcss-gap-properties | moderate | no | postcss |
| postcss-image-set-function | moderate | no | postcss |
| postcss-initial | moderate | no | postcss |
| postcss-lab-function | moderate | no | postcss |
| postcss-loader | moderate | no | postcss |
| postcss-logical | moderate | no | postcss |
| postcss-media-minmax | moderate | no | postcss |
| postcss-merge-longhand | moderate | no | postcss, stylehacks |
| postcss-merge-rules | moderate | no | postcss, postcss-selector-parser |
| postcss-minify-font-values | moderate | no | postcss |
| postcss-minify-gradients | moderate | no | postcss |
| postcss-minify-params | moderate | no | postcss |
| postcss-minify-selectors | moderate | no | postcss, postcss-selector-parser |
| postcss-modules-extract-imports | moderate | no | postcss |
| postcss-modules-local-by-default | moderate | no | postcss |
| postcss-modules-scope | moderate | no | postcss |
| postcss-modules-values | moderate | no | postcss |
| postcss-nesting | moderate | no | postcss |
| postcss-normalize | moderate | no | postcss, postcss-browser-comments |
| postcss-normalize-charset | moderate | no | postcss |
| postcss-normalize-display-values | moderate | no | postcss |
| postcss-normalize-positions | moderate | no | postcss |
| postcss-normalize-repeat-style | moderate | no | postcss |
| postcss-normalize-string | moderate | no | postcss |
| postcss-normalize-timing-functions | moderate | no | postcss |
| postcss-normalize-unicode | moderate | no | postcss |
| postcss-normalize-url | moderate | no | postcss |
| postcss-normalize-whitespace | moderate | no | postcss |
| postcss-ordered-values | moderate | no | postcss |
| postcss-overflow-shorthand | moderate | no | postcss |
| postcss-page-break | moderate | no | postcss |
| postcss-place | moderate | no | postcss |
| postcss-preset-env | moderate | no | autoprefixer, css-blank-pseudo, css-has-pseudo, css-prefers-color-scheme, postcss, postcss-color-functional-notation, postcss-color-gray, postcss-color-hex-alpha, postcss-color-mod-function, postcss-color-rebeccapurple, postcss-custom-media, postcss-custom-properties, postcss-custom-selectors, postcss-dir-pseudo-class, postcss-double-position-gradients, postcss-env-function, postcss-focus-visible, postcss-focus-within, postcss-font-variant, postcss-gap-properties, postcss-image-set-function, postcss-initial, postcss-lab-function, postcss-logical, postcss-media-minmax, postcss-nesting, postcss-overflow-shorthand, postcss-page-break, postcss-place, postcss-pseudo-class-any-link, postcss-replace-overflow-wrap, postcss-selector-matches, postcss-selector-not |
| postcss-pseudo-class-any-link | moderate | no | postcss, postcss-selector-parser |
| postcss-reduce-initial | moderate | no | postcss |
| postcss-reduce-transforms | moderate | no | postcss |
| postcss-replace-overflow-wrap | moderate | no | postcss |
| postcss-safe-parser | moderate | no | postcss |
| postcss-selector-matches | moderate | no | postcss |
| postcss-selector-not | moderate | no | postcss |
| postcss-selector-parser | moderate | no | [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf), [GHSA-67xj-gfww-g738](https://github.com/advisories/GHSA-67xj-gfww-g738) |
| postcss-svgo | high | no | is-svg, postcss, svgo |
| postcss-unique-selectors | moderate | no | postcss |
| pretty-error | moderate | no | renderkid |
| proxy-addr | critical | no | [GHSA-jqcg-44mw-7w3h](https://github.com/advisories/GHSA-jqcg-44mw-7w3h) |
| qs | high | no | [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp), [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883), [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p), [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g), [GHSA-6pq8-jhm2-2vcw](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) |
| react-dev-utils | critical | no | [GHSA-5q6m-3h65-w53x](https://github.com/advisories/GHSA-5q6m-3h65-w53x), browserslist, cross-spawn, fork-ts-checker-webpack-plugin, globby, inquirer, loader-utils, recursive-readdir, shell-quote |
| react-scripts | high | yes | @babel/core, @svgr/webpack, @typescript-eslint/eslint-plugin, @typescript-eslint/parser, babel-jest, babel-preset-react-app, css-loader, eslint, html-webpack-plugin, jest, jest-environment-jsdom-fourteen, jest-watch-typeahead, optimize-css-assets-webpack-plugin, postcss-flexbugs-fixes, postcss-loader, postcss-normalize, postcss-preset-env, postcss-safe-parser, react-dev-utils, resolve-url-loader, semver, terser-webpack-plugin, webpack, webpack-dev-server |
| readdirp | moderate | no | micromatch |
| recursive-readdir | high | no | minimatch |
| renderkid | moderate | no | css-select |
| request | critical | no | [GHSA-p8p7-x288-28g6](https://github.com/advisories/GHSA-p8p7-x288-28g6), form-data, tough-cookie, uuid |
| request-promise-native | moderate | no | tough-cookie |
| resolve-url-loader | high | no | adjust-sourcemap-loader, loader-utils, postcss |
| sane | moderate | no | anymatch, micromatch |
| selfsigned | high | no | node-forge |
| semver | high | no | [GHSA-c2qf-rxjj-qqgw](https://github.com/advisories/GHSA-c2qf-rxjj-qqgw), [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) |
| send | low | no | [GHSA-m6fv-jmcg-4jfg](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) |
| serialize-javascript | high | no | [GHSA-h9rv-jmmf-4pgx](https://github.com/advisories/GHSA-h9rv-jmmf-4pgx), [GHSA-hxcc-f52p-wc94](https://github.com/advisories/GHSA-hxcc-f52p-wc94), [GHSA-5c6j-r48x-rmvq](https://github.com/advisories/GHSA-5c6j-r48x-rmvq), [GHSA-m5mm-p8h7-m29v](https://github.com/advisories/GHSA-m5mm-p8h7-m29v) |
| serve-static | low | no | [GHSA-cm22-4g7w-348p](https://github.com/advisories/GHSA-cm22-4g7w-348p), send |
| sha.js | critical | no | [GHSA-95m3-7q98-8xr5](https://github.com/advisories/GHSA-95m3-7q98-8xr5) |
| shell-quote | critical | no | [GHSA-w7jw-789q-3m8p](https://github.com/advisories/GHSA-w7jw-789q-3m8p), [GHSA-395f-4hp3-45gv](https://github.com/advisories/GHSA-395f-4hp3-45gv) |
| sockjs | moderate | no | [GHSA-c9g6-9335-x697](https://github.com/advisories/GHSA-c9g6-9335-x697), uuid |
| source-map-resolve | high | no | decode-uri-component |
| ssri | high | no | [GHSA-vx3p-948g-6vhq](https://github.com/advisories/GHSA-vx3p-948g-6vhq) |
| stylehacks | moderate | no | postcss, postcss-selector-parser |
| svgo | high | no | [GHSA-2p49-hgcm-8545](https://github.com/advisories/GHSA-2p49-hgcm-8545), [GHSA-4vpr-x523-8j87](https://github.com/advisories/GHSA-4vpr-x523-8j87), [GHSA-w27v-7q3p-w38r](https://github.com/advisories/GHSA-w27v-7q3p-w38r), css-select |
| tar | critical | no | [GHSA-3jfq-g458-7qm9](https://github.com/advisories/GHSA-3jfq-g458-7qm9), [GHSA-5955-9wpr-37jh](https://github.com/advisories/GHSA-5955-9wpr-37jh), [GHSA-r628-mhmh-qjhw](https://github.com/advisories/GHSA-r628-mhmh-qjhw), [GHSA-9r2w-394v-53qc](https://github.com/advisories/GHSA-9r2w-394v-53qc), [GHSA-qq89-hq3f-393p](https://github.com/advisories/GHSA-qq89-hq3f-393p), [GHSA-f5x3-32g6-xq36](https://github.com/advisories/GHSA-f5x3-32g6-xq36), [GHSA-34x7-hfp2-rc4v](https://github.com/advisories/GHSA-34x7-hfp2-rc4v), [GHSA-8qq5-rm4j-mr97](https://github.com/advisories/GHSA-8qq5-rm4j-mr97), [GHSA-83g3-92jg-28cx](https://github.com/advisories/GHSA-83g3-92jg-28cx), [GHSA-qffp-2rhf-9h96](https://github.com/advisories/GHSA-qffp-2rhf-9h96), [GHSA-9ppj-qmqm-q256](https://github.com/advisories/GHSA-9ppj-qmqm-q256), [GHSA-r6q2-hw4h-h46w](https://github.com/advisories/GHSA-r6q2-hw4h-h46w), [GHSA-vmf3-w455-68vh](https://github.com/advisories/GHSA-vmf3-w455-68vh), [GHSA-w8wr-v893-vjvp](https://github.com/advisories/GHSA-w8wr-v893-vjvp), [GHSA-23hp-3jrh-7fpw](https://github.com/advisories/GHSA-23hp-3jrh-7fpw), [GHSA-8x88-c5mf-7j5w](https://github.com/advisories/GHSA-8x88-c5mf-7j5w), [GHSA-gvwx-54wh-qm9j](https://github.com/advisories/GHSA-gvwx-54wh-qm9j), [GHSA-r292-9mhp-454m](https://github.com/advisories/GHSA-r292-9mhp-454m), [GHSA-mhqm-9wj8-w7r4](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4), [GHSA-hqgx-p3r3-2cfg](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg), [GHSA-gvrf-jx37-rjv5](https://github.com/advisories/GHSA-gvrf-jx37-rjv5), [GHSA-wpwg-r92p-fjjh](https://github.com/advisories/GHSA-wpwg-r92p-fjjh), [GHSA-qv2w-fc3h-pm27](https://github.com/advisories/GHSA-qv2w-fc3h-pm27), [GHSA-mpg7-vg3p-wc3m](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m), [GHSA-ffhw-4r4q-5cwv](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv), [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp), [GHSA-xm6h-2993-3ch9](https://github.com/advisories/GHSA-xm6h-2993-3ch9), [GHSA-9hmx-4f52-v64x](https://github.com/advisories/GHSA-9hmx-4f52-v64x), [GHSA-5qxq-cgm8-6j7r](https://github.com/advisories/GHSA-5qxq-cgm8-6j7r), [GHSA-343g-5v7x-x325](https://github.com/advisories/GHSA-343g-5v7x-x325), [GHSA-9239-v992-p74f](https://github.com/advisories/GHSA-9239-v992-p74f) |
| terser | high | no | [GHSA-4wf5-vphf-c2xc](https://github.com/advisories/GHSA-4wf5-vphf-c2xc), [GHSA-6jpm-p5cq-9q44](https://github.com/advisories/GHSA-6jpm-p5cq-9q44) |
| terser-webpack-plugin | high | no | serialize-javascript |
| tmp | high | no | [GHSA-52f5-9888-hmc6](https://github.com/advisories/GHSA-52f5-9888-hmc6), [GHSA-ph9p-34f9-6g65](https://github.com/advisories/GHSA-ph9p-34f9-6g65) |
| tmpl | high | no | [GHSA-jgrx-mgxx-jf9v](https://github.com/advisories/GHSA-jgrx-mgxx-jf9v) |
| tough-cookie | moderate | no | [GHSA-72xf-g2v4-qvf3](https://github.com/advisories/GHSA-72xf-g2v4-qvf3) |
| url-parse | critical | no | [GHSA-hgjh-723h-mx2j](https://github.com/advisories/GHSA-hgjh-723h-mx2j), [GHSA-hh27-ffr2-f2jc](https://github.com/advisories/GHSA-hh27-ffr2-f2jc), [GHSA-9m6j-fcg5-2442](https://github.com/advisories/GHSA-9m6j-fcg5-2442), [GHSA-jf5r-8hm2-f872](https://github.com/advisories/GHSA-jf5r-8hm2-f872), [GHSA-8v38-pw62-9cw2](https://github.com/advisories/GHSA-8v38-pw62-9cw2), [GHSA-rqff-837h-mm52](https://github.com/advisories/GHSA-rqff-837h-mm52) |
| uuid | moderate | no | [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq) |
| watchpack | high | no | chokidar |
| webpack | high | no | micromatch, terser-webpack-plugin |
| webpack-dev-middleware | high | no | [GHSA-wr3j-pwj9-hqq6](https://github.com/advisories/GHSA-wr3j-pwj9-hqq6), [GHSA-g84c-rxfj-3j2c](https://github.com/advisories/GHSA-g84c-rxfj-3j2c), webpack-log |
| webpack-dev-server | high | no | [GHSA-9jgg-88mc-972h](https://github.com/advisories/GHSA-9jgg-88mc-972h), [GHSA-4v9v-hfq4-rm2v](https://github.com/advisories/GHSA-4v9v-hfq4-rm2v), [GHSA-79cf-xcqc-c78w](https://github.com/advisories/GHSA-79cf-xcqc-c78w), [GHSA-mx8g-39q3-5c79](https://github.com/advisories/GHSA-mx8g-39q3-5c79), [GHSA-f5vj-f2hx-8m93](https://github.com/advisories/GHSA-f5vj-f2hx-8m93), [GHSA-m28w-2pqf-7qgj](https://github.com/advisories/GHSA-m28w-2pqf-7qgj), ansi-html, chokidar, http-proxy-middleware, ip, sockjs, webpack-dev-middleware, webpack-log, yargs |
| webpack-log | moderate | no | uuid |
| websocket-driver | critical | no | [GHSA-mp7j-qc5w-4988](https://github.com/advisories/GHSA-mp7j-qc5w-4988), [GHSA-xv26-6w52-cph6](https://github.com/advisories/GHSA-xv26-6w52-cph6), [GHSA-c4gv-fww2-jp3r](https://github.com/advisories/GHSA-c4gv-fww2-jp3r), [GHSA-v36f-rjg3-3v46](https://github.com/advisories/GHSA-v36f-rjg3-3v46), [GHSA-9g4r-f5gq-qjrr](https://github.com/advisories/GHSA-9g4r-f5gq-qjrr), [GHSA-7487-9gcw-9w8w](https://github.com/advisories/GHSA-7487-9gcw-9w8w), [GHSA-v674-7268-hvqh](https://github.com/advisories/GHSA-v674-7268-hvqh), [GHSA-j7r2-xppq-m353](https://github.com/advisories/GHSA-j7r2-xppq-m353), [GHSA-mxfr-rg9v-vp3c](https://github.com/advisories/GHSA-mxfr-rg9v-vp3c), [GHSA-pgmr-8h6h-x8vv](https://github.com/advisories/GHSA-pgmr-8h6h-x8vv) |
| websocket-extensions | high | no | [GHSA-g78m-2chm-r7qv](https://github.com/advisories/GHSA-g78m-2chm-r7qv) |
| ws | high | no | [GHSA-6fc8-4gx4-v693](https://github.com/advisories/GHSA-6fc8-4gx4-v693), [GHSA-3h5v-q93c-6h6q](https://github.com/advisories/GHSA-3h5v-q93c-6h6q), [GHSA-96hv-2xvq-fx4p](https://github.com/advisories/GHSA-96hv-2xvq-fx4p), [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) |
| y18n | high | no | [GHSA-c4w7-xm78-47vh](https://github.com/advisories/GHSA-c4w7-xm78-47vh) |
| yargs | moderate | no | yargs-parser |
| yargs-parser | moderate | no | [GHSA-p9pc-299p-vxgp](https://github.com/advisories/GHSA-p9pc-299p-vxgp) |

## vendor exact-version advisory matches

| Package@version | Advisory links and severity |
|---|---|
| async@2.6.2 | [GHSA-fwr7-v2mv-hh25](https://github.com/advisories/GHSA-fwr7-v2mv-hh25) (high) |
| body-parser@1.19.0 | [GHSA-v422-hmwv-36x6](https://github.com/advisories/GHSA-v422-hmwv-36x6) (low), [GHSA-qwcr-r2fm-qrc7](https://github.com/advisories/GHSA-qwcr-r2fm-qrc7) (high), [GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828) (high) |
| bson@1.1.1 | [GHSA-v8w9-2789-6hhr](https://github.com/advisories/GHSA-v8w9-2789-6hhr) (critical), [GHSA-4jwp-vfvf-657p](https://github.com/advisories/GHSA-4jwp-vfvf-657p) (moderate) |
| cookie@0.4.0 | [GHSA-pxg6-pf52-xh8x](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) (low) |
| express@4.17.1 | [GHSA-qw6h-vgh9-j6wx](https://github.com/advisories/GHSA-qw6h-vgh9-j6wx) (low), [GHSA-rv95-896h-c2vc](https://github.com/advisories/GHSA-rv95-896h-c2vc) (moderate) |
| lodash@4.17.15 | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm) (high), [GHSA-p6mc-m468-83gw](https://github.com/advisories/GHSA-p6mc-m468-83gw) (high), [GHSA-29mw-wpgm-hmr9](https://github.com/advisories/GHSA-29mw-wpgm-hmr9) (moderate), [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) (high), [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) (moderate) |
| mongoose@5.6.9 | [GHSA-wpg9-53fq-2r8h](https://github.com/advisories/GHSA-wpg9-53fq-2r8h) (high), [GHSA-m7xq-9374-9rvx](https://github.com/advisories/GHSA-m7xq-9374-9rvx) (high), [GHSA-f825-f98c-gj3g](https://github.com/advisories/GHSA-f825-f98c-gj3g) (high), [GHSA-9m93-w8w6-76hh](https://github.com/advisories/GHSA-9m93-w8w6-76hh) (critical), [GHSA-vg7j-7cwx-8wgw](https://github.com/advisories/GHSA-vg7j-7cwx-8wgw) (critical), [GHSA-h8hf-x3f4-xwgp](https://github.com/advisories/GHSA-h8hf-x3f4-xwgp) (critical), [GHSA-664h-wqgq-64gw](https://github.com/advisories/GHSA-664h-wqgq-64gw) (moderate), [GHSA-8687-vv9j-hgph](https://github.com/advisories/GHSA-8687-vv9j-hgph) (critical), [GHSA-pcrw-h46h-c93h](https://github.com/advisories/GHSA-pcrw-h46h-c93h) (critical), [GHSA-wr5m-5jph-8m96](https://github.com/advisories/GHSA-wr5m-5jph-8m96) (moderate), [GHSA-8332-j7wj-wjw4](https://github.com/advisories/GHSA-8332-j7wj-wjw4) (high), [GHSA-6972-9mcm-vhwj](https://github.com/advisories/GHSA-6972-9mcm-vhwj) (moderate), [GHSA-25v4-hrwm-qj9f](https://github.com/advisories/GHSA-25v4-hrwm-qj9f) (moderate), [GHSA-5554-xpxf-j3jr](https://github.com/advisories/GHSA-5554-xpxf-j3jr) (moderate) |
| mpath@0.6.0 | [GHSA-p92x-r36w-9395](https://github.com/advisories/GHSA-p92x-r36w-9395) (moderate) |
| mquery@3.2.1 | [GHSA-45q2-34rf-mr94](https://github.com/advisories/GHSA-45q2-34rf-mr94) (moderate) |
| path-to-regexp@0.1.7 | [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j) (high), [GHSA-rhx6-c78j-4q9w](https://github.com/advisories/GHSA-rhx6-c78j-4q9w) (high), [GHSA-37ch-88jc-xwx2](https://github.com/advisories/GHSA-37ch-88jc-xwx2) (high) |
| proxy-addr@2.0.5 | [GHSA-jqcg-44mw-7w3h](https://github.com/advisories/GHSA-jqcg-44mw-7w3h) (critical) |
| qs@6.7.0 | [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (high), [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g) (moderate), [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883) (low), [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p) (moderate), [GHSA-6pq8-jhm2-2vcw](https://github.com/advisories/GHSA-6pq8-jhm2-2vcw) (moderate) |
| semver@5.7.1 | [GHSA-c2qf-rxjj-qqgw](https://github.com/advisories/GHSA-c2qf-rxjj-qqgw) (high), [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) (moderate) |
| send@0.17.1 | [GHSA-m6fv-jmcg-4jfg](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) (low) |
| serve-static@1.14.1 | [GHSA-cm22-4g7w-348p](https://github.com/advisories/GHSA-cm22-4g7w-348p) (low) |

## yarn exact-version advisory matches

| Package@version | Advisory links and severity |
|---|---|
| @babel/core@7.5.5 | [GHSA-4x5r-pxfx-6jf8](https://github.com/advisories/GHSA-4x5r-pxfx-6jf8) (low) |
| @babel/helpers@7.5.5 | [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8) (moderate) |
| @babel/runtime@7.5.5 | [GHSA-968p-4wvh-cqc8](https://github.com/advisories/GHSA-968p-4wvh-cqc8) (moderate) |
| @babel/traverse@7.3.4 | [GHSA-67hx-6x53-jw92](https://github.com/advisories/GHSA-67hx-6x53-jw92) (critical) |
| @babel/traverse@7.5.5 | [GHSA-67hx-6x53-jw92](https://github.com/advisories/GHSA-67hx-6x53-jw92) (critical) |
| @hapi/hoek@8.2.1 | [GHSA-c429-5p7v-vgjp](https://github.com/advisories/GHSA-c429-5p7v-vgjp) (high) |
| acorn@5.7.3 | [GHSA-6chw-6frg-f759](https://github.com/advisories/GHSA-6chw-6frg-f759) (high) |
| acorn@6.1.1 | [GHSA-6chw-6frg-f759](https://github.com/advisories/GHSA-6chw-6frg-f759) (high) |
| acorn@6.3.0 | [GHSA-6chw-6frg-f759](https://github.com/advisories/GHSA-6chw-6frg-f759) (high) |
| acorn@7.0.0 | [GHSA-6chw-6frg-f759](https://github.com/advisories/GHSA-6chw-6frg-f759) (high) |
| ajv@6.10.0 | [GHSA-2g4f-4pwh-qvx6](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) (moderate), [GHSA-v88g-cgmw-v5xw](https://github.com/advisories/GHSA-v88g-cgmw-v5xw) (moderate) |
| ajv@6.10.2 | [GHSA-2g4f-4pwh-qvx6](https://github.com/advisories/GHSA-2g4f-4pwh-qvx6) (moderate), [GHSA-v88g-cgmw-v5xw](https://github.com/advisories/GHSA-v88g-cgmw-v5xw) (moderate) |
| ansi-html@0.0.7 | [GHSA-whgm-jr23-g3j9](https://github.com/advisories/GHSA-whgm-jr23-g3j9) (high) |
| ansi-regex@3.0.0 | [GHSA-93q8-gq69-wqmw](https://github.com/advisories/GHSA-93q8-gq69-wqmw) (high) |
| ansi-regex@4.0.0 | [GHSA-93q8-gq69-wqmw](https://github.com/advisories/GHSA-93q8-gq69-wqmw) (high) |
| ansi-regex@4.1.0 | [GHSA-93q8-gq69-wqmw](https://github.com/advisories/GHSA-93q8-gq69-wqmw) (high) |
| bn.js@4.11.8 | [GHSA-378v-28hj-76wf](https://github.com/advisories/GHSA-378v-28hj-76wf) (moderate) |
| body-parser@1.18.3 | [GHSA-v422-hmwv-36x6](https://github.com/advisories/GHSA-v422-hmwv-36x6) (low), [GHSA-qwcr-r2fm-qrc7](https://github.com/advisories/GHSA-qwcr-r2fm-qrc7) (high), [GHSA-27r3-jxmh-p828](https://github.com/advisories/GHSA-27r3-jxmh-p828) (high) |
| brace-expansion@1.1.11 | [GHSA-v6h2-p8h4-qcjw](https://github.com/advisories/GHSA-v6h2-p8h4-qcjw) (low), [GHSA-mh99-v99m-4gvg](https://github.com/advisories/GHSA-mh99-v99m-4gvg) (high), [GHSA-rgw5-rvv9-x895](https://github.com/advisories/GHSA-rgw5-rvv9-x895) (high), [GHSA-f886-m6hf-6m8v](https://github.com/advisories/GHSA-f886-m6hf-6m8v) (moderate), [GHSA-3jxr-9vmj-r5cp](https://github.com/advisories/GHSA-3jxr-9vmj-r5cp) (high), [GHSA-6j4f-fj2g-mc7p](https://github.com/advisories/GHSA-6j4f-fj2g-mc7p) (high), [GHSA-q2hr-2g5m-vwhr](https://github.com/advisories/GHSA-q2hr-2g5m-vwhr) (moderate), [GHSA-qhr7-859c-m2p7](https://github.com/advisories/GHSA-qhr7-859c-m2p7) (high) |
| braces@2.3.2 | [GHSA-grv7-fg5c-xmjg](https://github.com/advisories/GHSA-grv7-fg5c-xmjg) (high) |
| browserify-sign@4.0.4 | [GHSA-x9w5-v3q2-3rhw](https://github.com/advisories/GHSA-x9w5-v3q2-3rhw) (high) |
| browserslist@4.4.2 | [GHSA-w8qv-6jwh-64r5](https://github.com/advisories/GHSA-w8qv-6jwh-64r5) (moderate), [GHSA-c83g-rgw3-j3cx](https://github.com/advisories/GHSA-c83g-rgw3-j3cx) (high), [GHSA-73wf-gq98-2v4g](https://github.com/advisories/GHSA-73wf-gq98-2v4g) (high) |
| browserslist@4.6.6 | [GHSA-w8qv-6jwh-64r5](https://github.com/advisories/GHSA-w8qv-6jwh-64r5) (moderate), [GHSA-c83g-rgw3-j3cx](https://github.com/advisories/GHSA-c83g-rgw3-j3cx) (high), [GHSA-73wf-gq98-2v4g](https://github.com/advisories/GHSA-73wf-gq98-2v4g) (high) |
| cipher-base@1.0.4 | [GHSA-cpq7-6gpm-g9rc](https://github.com/advisories/GHSA-cpq7-6gpm-g9rc) (critical) |
| color-string@1.5.3 | [GHSA-257v-vj4p-3w2h](https://github.com/advisories/GHSA-257v-vj4p-3w2h) (moderate) |
| compression@1.7.3 | [GHSA-vc2v-76pw-4v95](https://github.com/advisories/GHSA-vc2v-76pw-4v95) (high) |
| cookie@0.3.1 | [GHSA-pxg6-pf52-xh8x](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) (low) |
| cross-spawn@6.0.5 | [GHSA-3xgq-45jj-v275](https://github.com/advisories/GHSA-3xgq-45jj-v275) (high), [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) (critical), [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) (high) |
| css-what@2.1.3 | [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) (moderate) |
| debug@3.2.6 | [GHSA-gxpj-cx7g-858c](https://github.com/advisories/GHSA-gxpj-cx7g-858c) (low) |
| debug@4.1.1 | [GHSA-gxpj-cx7g-858c](https://github.com/advisories/GHSA-gxpj-cx7g-858c) (low) |
| decode-uri-component@0.2.0 | [GHSA-qr28-fpjm-wq7f](https://github.com/advisories/GHSA-qr28-fpjm-wq7f) (high), [GHSA-vcc3-ghjq-m6fr](https://github.com/advisories/GHSA-vcc3-ghjq-m6fr) (moderate), [GHSA-w573-4hg7-7wgq](https://github.com/advisories/GHSA-w573-4hg7-7wgq) (high) |
| dns-packet@1.3.1 | [GHSA-3wcq-x3mq-6r9p](https://github.com/advisories/GHSA-3wcq-x3mq-6r9p) (high) |
| domutils@1.5.1 | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) (high), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762) (moderate), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj) (moderate), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) (moderate) |
| domutils@1.7.0 | [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) (high), [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762) (moderate), [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj) (moderate), [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) (moderate) |
| dot-prop@4.2.0 | [GHSA-ff7x-qrg7-qggm](https://github.com/advisories/GHSA-ff7x-qrg7-qggm) (high) |
| elliptic@6.4.1 | [GHSA-vh7m-p724-62c2](https://github.com/advisories/GHSA-vh7m-p724-62c2) (high), [GHSA-vjh7-7g9h-fjfh](https://github.com/advisories/GHSA-vjh7-7g9h-fjfh) (critical), [GHSA-fc9h-whq2-v747](https://github.com/advisories/GHSA-fc9h-whq2-v747) (low), [GHSA-434g-2637-qmqr](https://github.com/advisories/GHSA-434g-2637-qmqr) (low), [GHSA-848j-6mx2-7j84](https://github.com/advisories/GHSA-848j-6mx2-7j84) (low), [GHSA-f7q4-pwc6-w24p](https://github.com/advisories/GHSA-f7q4-pwc6-w24p) (low), [GHSA-977x-g7h5-7qgw](https://github.com/advisories/GHSA-977x-g7h5-7qgw) (low), [GHSA-49q7-c7j4-3p7m](https://github.com/advisories/GHSA-49q7-c7j4-3p7m) (low), [GHSA-r9p9-mrjm-926w](https://github.com/advisories/GHSA-r9p9-mrjm-926w) (moderate) |
| es5-ext@0.10.50 | [GHSA-4gmj-3p3h-gm8h](https://github.com/advisories/GHSA-4gmj-3p3h-gm8h) (low) |
| eslint-utils@1.3.1 | [GHSA-3gx7-xhv7-5mx3](https://github.com/advisories/GHSA-3gx7-xhv7-5mx3) (critical) |
| eslint-utils@1.4.0 | [GHSA-3gx7-xhv7-5mx3](https://github.com/advisories/GHSA-3gx7-xhv7-5mx3) (critical) |
| eventsource@1.0.7 | [GHSA-6h5x-7c5m-7cr7](https://github.com/advisories/GHSA-6h5x-7c5m-7cr7) (critical) |
| express@4.16.4 | [GHSA-qw6h-vgh9-j6wx](https://github.com/advisories/GHSA-qw6h-vgh9-j6wx) (low), [GHSA-rv95-896h-c2vc](https://github.com/advisories/GHSA-rv95-896h-c2vc) (moderate) |
| flatted@2.0.1 | [GHSA-25h7-pfq9-p65f](https://github.com/advisories/GHSA-25h7-pfq9-p65f) (high), [GHSA-rf6f-7fwh-wjgh](https://github.com/advisories/GHSA-rf6f-7fwh-wjgh) (high) |
| follow-redirects@1.7.0 | [GHSA-74fj-2j2h-c42q](https://github.com/advisories/GHSA-74fj-2j2h-c42q) (high), [GHSA-jchw-25xp-jwwc](https://github.com/advisories/GHSA-jchw-25xp-jwwc) (moderate), [GHSA-cxjh-pqwp-8mfp](https://github.com/advisories/GHSA-cxjh-pqwp-8mfp) (moderate), [GHSA-pw2r-vq6v-hr8c](https://github.com/advisories/GHSA-pw2r-vq6v-hr8c) (moderate), [GHSA-r4q5-vmmm-2653](https://github.com/advisories/GHSA-r4q5-vmmm-2653) (moderate) |
| form-data@2.3.3 | [GHSA-fjxv-7rqg-78g4](https://github.com/advisories/GHSA-fjxv-7rqg-78g4) (critical), [GHSA-hmw2-7cc7-3qxx](https://github.com/advisories/GHSA-hmw2-7cc7-3qxx) (high) |
| fsevents@1.2.7 | [GHSA-8r6j-v8pm-fqw3](https://github.com/advisories/GHSA-8r6j-v8pm-fqw3) (critical), [GHSA-xv2f-5jw4-v95m](https://github.com/advisories/GHSA-xv2f-5jw4-v95m) (critical) |
| glob-parent@5.0.0 | [GHSA-ww39-953v-wcq6](https://github.com/advisories/GHSA-ww39-953v-wcq6) (high) |
| hosted-git-info@2.7.1 | [GHSA-43f8-2h32-f4cj](https://github.com/advisories/GHSA-43f8-2h32-f4cj) (moderate) |
| html-minifier@3.5.21 | [GHSA-pfq8-rq6v-vf5m](https://github.com/advisories/GHSA-pfq8-rq6v-vf5m) (high), [GHSA-9wmg-23wv-h297](https://github.com/advisories/GHSA-9wmg-23wv-h297) (high) |
| http-proxy-middleware@0.19.1 | [GHSA-c7qv-q95q-8v27](https://github.com/advisories/GHSA-c7qv-q95q-8v27) (high), [GHSA-64mm-vxmg-q3vj](https://github.com/advisories/GHSA-64mm-vxmg-q3vj) (moderate), [GHSA-hvp5-3mrg-q5hg](https://github.com/advisories/GHSA-hvp5-3mrg-q5hg) (high) |
| http-proxy@1.17.0 | [GHSA-6x33-pw7p-hmpq](https://github.com/advisories/GHSA-6x33-pw7p-hmpq) (high) |
| ini@1.3.5 | [GHSA-qqgx-2p2h-9c37](https://github.com/advisories/GHSA-qqgx-2p2h-9c37) (high) |
| ip@1.1.5 | [GHSA-2p57-rm9w-gvfp](https://github.com/advisories/GHSA-2p57-rm9w-gvfp) (high), [GHSA-78xj-cgh5-2h22](https://github.com/advisories/GHSA-78xj-cgh5-2h22) (low) |
| is-svg@3.0.0 | [GHSA-r8j5-h5cx-65gg](https://github.com/advisories/GHSA-r8j5-h5cx-65gg) (high), [GHSA-7r28-3m3f-r2pr](https://github.com/advisories/GHSA-7r28-3m3f-r2pr) (high) |
| js-yaml@3.12.2 | [GHSA-mh29-5h37-fv8m](https://github.com/advisories/GHSA-mh29-5h37-fv8m) (moderate), [GHSA-h67p-54hq-rp68](https://github.com/advisories/GHSA-h67p-54hq-rp68) (moderate), [GHSA-8j8c-7jfh-h6hx](https://github.com/advisories/GHSA-8j8c-7jfh-h6hx) (high), [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m) (high), [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj) (high), [GHSA-2pr6-76vf-7546](https://github.com/advisories/GHSA-2pr6-76vf-7546) (moderate), [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh) (high) |
| js-yaml@3.13.1 | [GHSA-mh29-5h37-fv8m](https://github.com/advisories/GHSA-mh29-5h37-fv8m) (moderate), [GHSA-h67p-54hq-rp68](https://github.com/advisories/GHSA-h67p-54hq-rp68) (moderate), [GHSA-52cp-r559-cp3m](https://github.com/advisories/GHSA-52cp-r559-cp3m) (high), [GHSA-5p4m-2wfm-xmqj](https://github.com/advisories/GHSA-5p4m-2wfm-xmqj) (high), [GHSA-2883-xcg3-v3hh](https://github.com/advisories/GHSA-2883-xcg3-v3hh) (high) |
| json-schema@0.2.3 | [GHSA-896r-f27r-55mw](https://github.com/advisories/GHSA-896r-f27r-55mw) (critical) |
| json5@1.0.1 | [GHSA-9c47-m6qq-7p4h](https://github.com/advisories/GHSA-9c47-m6qq-7p4h) (high) |
| json5@2.1.0 | [GHSA-9c47-m6qq-7p4h](https://github.com/advisories/GHSA-9c47-m6qq-7p4h) (high) |
| kind-of@6.0.2 | [GHSA-6c8f-qphg-qjgp](https://github.com/advisories/GHSA-6c8f-qphg-qjgp) (high) |
| loader-utils@1.2.3 | [GHSA-hhq3-ff78-jv3g](https://github.com/advisories/GHSA-hhq3-ff78-jv3g) (high), [GHSA-3rfm-jhwj-7488](https://github.com/advisories/GHSA-3rfm-jhwj-7488) (high), [GHSA-76p3-8jx3-jpfq](https://github.com/advisories/GHSA-76p3-8jx3-jpfq) (critical) |
| lodash.template@4.4.0 | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm) (high), [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) (high) |
| lodash@4.17.11 | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm) (high), [GHSA-jf85-cpcp-j695](https://github.com/advisories/GHSA-jf85-cpcp-j695) (critical), [GHSA-p6mc-m468-83gw](https://github.com/advisories/GHSA-p6mc-m468-83gw) (high), [GHSA-29mw-wpgm-hmr9](https://github.com/advisories/GHSA-29mw-wpgm-hmr9) (moderate), [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) (high), [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) (moderate) |
| lodash@4.17.15 | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm) (high), [GHSA-p6mc-m468-83gw](https://github.com/advisories/GHSA-p6mc-m468-83gw) (high), [GHSA-29mw-wpgm-hmr9](https://github.com/advisories/GHSA-29mw-wpgm-hmr9) (moderate), [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) (high), [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) (moderate) |
| merge-deep@3.0.2 | [GHSA-r6rj-9ch6-g264](https://github.com/advisories/GHSA-r6rj-9ch6-g264) (critical) |
| micromatch@3.1.10 | [GHSA-952p-6rrq-rcjv](https://github.com/advisories/GHSA-952p-6rrq-rcjv) (moderate) |
| minimatch@3.0.4 | [GHSA-3ppc-4f35-3m26](https://github.com/advisories/GHSA-3ppc-4f35-3m26) (high), [GHSA-7r86-cg39-jmmj](https://github.com/advisories/GHSA-7r86-cg39-jmmj) (high), [GHSA-23c5-xmqv-rm74](https://github.com/advisories/GHSA-23c5-xmqv-rm74) (high), [GHSA-f8q6-p94x-37v3](https://github.com/advisories/GHSA-f8q6-p94x-37v3) (high) |
| minimist@0.0.10 | [GHSA-xvch-5gv4-984h](https://github.com/advisories/GHSA-xvch-5gv4-984h) (critical), [GHSA-vh95-rmgr-6w4m](https://github.com/advisories/GHSA-vh95-rmgr-6w4m) (moderate) |
| minimist@0.0.8 | [GHSA-xvch-5gv4-984h](https://github.com/advisories/GHSA-xvch-5gv4-984h) (critical), [GHSA-vh95-rmgr-6w4m](https://github.com/advisories/GHSA-vh95-rmgr-6w4m) (moderate) |
| minimist@1.2.0 | [GHSA-xvch-5gv4-984h](https://github.com/advisories/GHSA-xvch-5gv4-984h) (critical), [GHSA-vh95-rmgr-6w4m](https://github.com/advisories/GHSA-vh95-rmgr-6w4m) (moderate) |
| mixin-deep@1.3.1 | [GHSA-fhjf-83wg-r2j9](https://github.com/advisories/GHSA-fhjf-83wg-r2j9) (critical) |
| node-forge@0.7.5 | [GHSA-92xj-mqp7-vmcj](https://github.com/advisories/GHSA-92xj-mqp7-vmcj) (high), [GHSA-x4jg-mjrx-434g](https://github.com/advisories/GHSA-x4jg-mjrx-434g) (high), [GHSA-cfm4-qjh2-4765](https://github.com/advisories/GHSA-cfm4-qjh2-4765) (high), [GHSA-554w-wpv2-vw27](https://github.com/advisories/GHSA-554w-wpv2-vw27) (high), [GHSA-5gfm-wpxj-wjgq](https://github.com/advisories/GHSA-5gfm-wpxj-wjgq) (high), [GHSA-65ch-62r8-g69g](https://github.com/advisories/GHSA-65ch-62r8-g69g) (moderate), [GHSA-5rrq-pxf6-6jx5](https://github.com/advisories/GHSA-5rrq-pxf6-6jx5) (low), [GHSA-wxgw-qj99-44c2](https://github.com/advisories/GHSA-wxgw-qj99-44c2) (low), [GHSA-gf8q-jrpm-jvxq](https://github.com/advisories/GHSA-gf8q-jrpm-jvxq) (low), [GHSA-2328-f5f3-gj25](https://github.com/advisories/GHSA-2328-f5f3-gj25) (high), [GHSA-q67f-28xg-22rw](https://github.com/advisories/GHSA-q67f-28xg-22rw) (high), [GHSA-5m6q-g25r-mvwx](https://github.com/advisories/GHSA-5m6q-g25r-mvwx) (high), [GHSA-ppp5-5v6c-4jwp](https://github.com/advisories/GHSA-ppp5-5v6c-4jwp) (high), [GHSA-8fr3-hfg3-gpgp](https://github.com/advisories/GHSA-8fr3-hfg3-gpgp) (moderate), [GHSA-2r2c-g63r-vccr](https://github.com/advisories/GHSA-2r2c-g63r-vccr) (moderate), [GHSA-8hrf-8g6f-7xwp](https://github.com/advisories/GHSA-8hrf-8g6f-7xwp) (high), [GHSA-hqq3-7jhf-c5jx](https://github.com/advisories/GHSA-hqq3-7jhf-c5jx) (high), [GHSA-5x38-2vff-x55p](https://github.com/advisories/GHSA-5x38-2vff-x55p) (high), [GHSA-6889-vf6x-f3g5](https://github.com/advisories/GHSA-6889-vf6x-f3g5) (low), [GHSA-w4xr-hqv8-ch44](https://github.com/advisories/GHSA-w4xr-hqv8-ch44) (moderate), [GHSA-j8rw-jp99-435v](https://github.com/advisories/GHSA-j8rw-jp99-435v) (moderate), [GHSA-9wg5-mj3p-v49q](https://github.com/advisories/GHSA-9wg5-mj3p-v49q) (low), [GHSA-2vgq-wchc-25w7](https://github.com/advisories/GHSA-2vgq-wchc-25w7) (low), [GHSA-6qrw-m8cv-hcxf](https://github.com/advisories/GHSA-6qrw-m8cv-hcxf) (high), [GHSA-4642-5mcj-2rqw](https://github.com/advisories/GHSA-4642-5mcj-2rqw) (low), [GHSA-6wvx-3r32-xmcg](https://github.com/advisories/GHSA-6wvx-3r32-xmcg) (moderate), [GHSA-525v-9gp9-w22h](https://github.com/advisories/GHSA-525v-9gp9-w22h) (moderate), [GHSA-7wch-p9px-956x](https://github.com/advisories/GHSA-7wch-p9px-956x) (high), [GHSA-h6cr-wjv9-3cpp](https://github.com/advisories/GHSA-h6cr-wjv9-3cpp) (low), [GHSA-4487-j8r4-4g2f](https://github.com/advisories/GHSA-4487-j8r4-4g2f) (low), [GHSA-5cwg-6vw7-rj6p](https://github.com/advisories/GHSA-5cwg-6vw7-rj6p) (moderate), [GHSA-jc66-7q78-782g](https://github.com/advisories/GHSA-jc66-7q78-782g) (high), [GHSA-6cv4-p8m7-4r25](https://github.com/advisories/GHSA-6cv4-p8m7-4r25) (moderate), [GHSA-w73w-hhm4-q25p](https://github.com/advisories/GHSA-w73w-hhm4-q25p) (low), [GHSA-rhr8-3pm8-cq29](https://github.com/advisories/GHSA-rhr8-3pm8-cq29) (high), [GHSA-h46v-rmh6-fq4f](https://github.com/advisories/GHSA-h46v-rmh6-fq4f) (moderate), [GHSA-2g46-22mc-6gwp](https://github.com/advisories/GHSA-2g46-22mc-6gwp) (high) |
| node-notifier@5.4.3 | [GHSA-5fw9-fq32-wv5p](https://github.com/advisories/GHSA-5fw9-fq32-wv5p) (moderate) |
| nth-check@1.0.2 | [GHSA-rp65-9cf3-cjxr](https://github.com/advisories/GHSA-rp65-9cf3-cjxr) (high) |
| object-path@0.11.4 | [GHSA-v39p-96qg-c8rf](https://github.com/advisories/GHSA-v39p-96qg-c8rf) (moderate), [GHSA-cwx2-736x-mf6w](https://github.com/advisories/GHSA-cwx2-736x-mf6w) (high), [GHSA-8v63-cqqc-6r2c](https://github.com/advisories/GHSA-8v63-cqqc-6r2c) (high) |
| on-headers@1.0.2 | [GHSA-76c9-3jph-rj3q](https://github.com/advisories/GHSA-76c9-3jph-rj3q) (low) |
| path-parse@1.0.6 | [GHSA-hj48-42vr-x3v9](https://github.com/advisories/GHSA-hj48-42vr-x3v9) (moderate) |
| path-to-regexp@0.1.7 | [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j) (high), [GHSA-rhx6-c78j-4q9w](https://github.com/advisories/GHSA-rhx6-c78j-4q9w) (high), [GHSA-37ch-88jc-xwx2](https://github.com/advisories/GHSA-37ch-88jc-xwx2) (high) |
| pbkdf2@3.0.17 | [GHSA-h7cp-r72f-jxh6](https://github.com/advisories/GHSA-h7cp-r72f-jxh6) (critical), [GHSA-v62p-rq8g-8h59](https://github.com/advisories/GHSA-v62p-rq8g-8h59) (critical), [GHSA-477h-4r7f-fvrx](https://github.com/advisories/GHSA-477h-4r7f-fvrx) (moderate) |
| postcss-selector-parser@3.1.1 | [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) (moderate) |
| postcss-selector-parser@5.0.0 | [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) (moderate), [GHSA-67xj-gfww-g738](https://github.com/advisories/GHSA-67xj-gfww-g738) (moderate) |
| postcss-selector-parser@6.0.2 | [GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf) (moderate), [GHSA-67xj-gfww-g738](https://github.com/advisories/GHSA-67xj-gfww-g738) (moderate) |
| postcss@7.0.14 | [GHSA-7fh5-64p2-3v2j](https://github.com/advisories/GHSA-7fh5-64p2-3v2j) (moderate), [GHSA-566m-qj78-rww5](https://github.com/advisories/GHSA-566m-qj78-rww5) (moderate), [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp) (moderate), [GHSA-hwj9-h5mp-3pm3](https://github.com/advisories/GHSA-hwj9-h5mp-3pm3) (moderate), [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93) (moderate), [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q) (high), [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) (high) |
| postcss@7.0.17 | [GHSA-7fh5-64p2-3v2j](https://github.com/advisories/GHSA-7fh5-64p2-3v2j) (moderate), [GHSA-566m-qj78-rww5](https://github.com/advisories/GHSA-566m-qj78-rww5) (moderate), [GHSA-fxqj-rqcc-2cmp](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp) (moderate), [GHSA-hwj9-h5mp-3pm3](https://github.com/advisories/GHSA-hwj9-h5mp-3pm3) (moderate), [GHSA-qx2v-qp2m-jg93](https://github.com/advisories/GHSA-qx2v-qp2m-jg93) (moderate), [GHSA-6g55-p6wh-862q](https://github.com/advisories/GHSA-6g55-p6wh-862q) (high), [GHSA-r28c-9q8g-f849](https://github.com/advisories/GHSA-r28c-9q8g-f849) (high) |
| proxy-addr@2.0.4 | [GHSA-jqcg-44mw-7w3h](https://github.com/advisories/GHSA-jqcg-44mw-7w3h) (critical) |
| qs@6.5.2 | [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) (high), [GHSA-4mjr-xmp4-gh2g](https://github.com/advisories/GHSA-4mjr-xmp4-gh2g) (moderate), [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p) (moderate) |
| react-dev-utils@9.0.3 | [GHSA-5q6m-3h65-w53x](https://github.com/advisories/GHSA-5q6m-3h65-w53x) (moderate) |
| request@2.88.0 | [GHSA-p8p7-x288-28g6](https://github.com/advisories/GHSA-p8p7-x288-28g6) (moderate) |
| semver@5.5.0 | [GHSA-c2qf-rxjj-qqgw](https://github.com/advisories/GHSA-c2qf-rxjj-qqgw) (high), [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) (moderate) |
| semver@5.6.0 | [GHSA-c2qf-rxjj-qqgw](https://github.com/advisories/GHSA-c2qf-rxjj-qqgw) (high), [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) (moderate) |
| semver@6.3.0 | [GHSA-c2qf-rxjj-qqgw](https://github.com/advisories/GHSA-c2qf-rxjj-qqgw) (high), [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) (moderate) |
| send@0.16.2 | [GHSA-m6fv-jmcg-4jfg](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) (low) |
| serialize-javascript@1.7.0 | [GHSA-5c6j-r48x-rmvq](https://github.com/advisories/GHSA-5c6j-r48x-rmvq) (high), [GHSA-h9rv-jmmf-4pgx](https://github.com/advisories/GHSA-h9rv-jmmf-4pgx) (moderate), [GHSA-hxcc-f52p-wc94](https://github.com/advisories/GHSA-hxcc-f52p-wc94) (high), [GHSA-m5mm-p8h7-m29v](https://github.com/advisories/GHSA-m5mm-p8h7-m29v) (low) |
| serve-static@1.13.2 | [GHSA-cm22-4g7w-348p](https://github.com/advisories/GHSA-cm22-4g7w-348p) (low) |
| set-value@0.4.3 | [GHSA-4g88-fppr-53pp](https://github.com/advisories/GHSA-4g88-fppr-53pp) (critical), [GHSA-4jqc-8m5r-9rpr](https://github.com/advisories/GHSA-4jqc-8m5r-9rpr) (high) |
| set-value@2.0.0 | [GHSA-4g88-fppr-53pp](https://github.com/advisories/GHSA-4g88-fppr-53pp) (critical), [GHSA-4jqc-8m5r-9rpr](https://github.com/advisories/GHSA-4jqc-8m5r-9rpr) (high) |
| sha.js@2.4.11 | [GHSA-95m3-7q98-8xr5](https://github.com/advisories/GHSA-95m3-7q98-8xr5) (critical) |
| shell-quote@1.6.1 | [GHSA-w7jw-789q-3m8p](https://github.com/advisories/GHSA-w7jw-789q-3m8p) (critical), [GHSA-395f-4hp3-45gv](https://github.com/advisories/GHSA-395f-4hp3-45gv) (high) |
| sockjs@0.3.19 | [GHSA-c9g6-9335-x697](https://github.com/advisories/GHSA-c9g6-9335-x697) (moderate) |
| ssri@6.0.1 | [GHSA-vx3p-948g-6vhq](https://github.com/advisories/GHSA-vx3p-948g-6vhq) (high) |
| svgo@1.2.0 | [GHSA-2p49-hgcm-8545](https://github.com/advisories/GHSA-2p49-hgcm-8545) (high), [GHSA-4vpr-x523-8j87](https://github.com/advisories/GHSA-4vpr-x523-8j87) (moderate), [GHSA-w27v-7q3p-w38r](https://github.com/advisories/GHSA-w27v-7q3p-w38r) (high) |
| svgo@1.3.0 | [GHSA-2p49-hgcm-8545](https://github.com/advisories/GHSA-2p49-hgcm-8545) (high), [GHSA-4vpr-x523-8j87](https://github.com/advisories/GHSA-4vpr-x523-8j87) (moderate), [GHSA-w27v-7q3p-w38r](https://github.com/advisories/GHSA-w27v-7q3p-w38r) (high) |
| tar@4.4.8 | [GHSA-34x7-hfp2-rc4v](https://github.com/advisories/GHSA-34x7-hfp2-rc4v) (high), [GHSA-8qq5-rm4j-mr97](https://github.com/advisories/GHSA-8qq5-rm4j-mr97) (high), [GHSA-83g3-92jg-28cx](https://github.com/advisories/GHSA-83g3-92jg-28cx) (high), [GHSA-qffp-2rhf-9h96](https://github.com/advisories/GHSA-qffp-2rhf-9h96) (high), [GHSA-9ppj-qmqm-q256](https://github.com/advisories/GHSA-9ppj-qmqm-q256) (high), [GHSA-vmf3-w455-68vh](https://github.com/advisories/GHSA-vmf3-w455-68vh) (moderate), [GHSA-r6q2-hw4h-h46w](https://github.com/advisories/GHSA-r6q2-hw4h-h46w) (high), [GHSA-3jfq-g458-7qm9](https://github.com/advisories/GHSA-3jfq-g458-7qm9) (high), [GHSA-w8wr-v893-vjvp](https://github.com/advisories/GHSA-w8wr-v893-vjvp) (moderate), [GHSA-23hp-3jrh-7fpw](https://github.com/advisories/GHSA-23hp-3jrh-7fpw) (critical), [GHSA-8x88-c5mf-7j5w](https://github.com/advisories/GHSA-8x88-c5mf-7j5w) (high), [GHSA-gvwx-54wh-qm9j](https://github.com/advisories/GHSA-gvwx-54wh-qm9j) (moderate), [GHSA-5955-9wpr-37jh](https://github.com/advisories/GHSA-5955-9wpr-37jh) (high), [GHSA-f5x3-32g6-xq36](https://github.com/advisories/GHSA-f5x3-32g6-xq36) (moderate), [GHSA-r292-9mhp-454m](https://github.com/advisories/GHSA-r292-9mhp-454m) (high), [GHSA-r628-mhmh-qjhw](https://github.com/advisories/GHSA-r628-mhmh-qjhw) (high), [GHSA-9r2w-394v-53qc](https://github.com/advisories/GHSA-9r2w-394v-53qc) (high), [GHSA-qq89-hq3f-393p](https://github.com/advisories/GHSA-qq89-hq3f-393p) (high), [GHSA-wpwg-r92p-fjjh](https://github.com/advisories/GHSA-wpwg-r92p-fjjh) (high), [GHSA-qv2w-fc3h-pm27](https://github.com/advisories/GHSA-qv2w-fc3h-pm27) (high), [GHSA-mpg7-vg3p-wc3m](https://github.com/advisories/GHSA-mpg7-vg3p-wc3m) (high), [GHSA-mhqm-9wj8-w7r4](https://github.com/advisories/GHSA-mhqm-9wj8-w7r4) (high), [GHSA-hqgx-p3r3-2cfg](https://github.com/advisories/GHSA-hqgx-p3r3-2cfg) (high), [GHSA-gvrf-jx37-rjv5](https://github.com/advisories/GHSA-gvrf-jx37-rjv5) (high), [GHSA-ffhw-4r4q-5cwv](https://github.com/advisories/GHSA-ffhw-4r4q-5cwv) (high), [GHSA-7c32-79xj-j3jp](https://github.com/advisories/GHSA-7c32-79xj-j3jp) (high), [GHSA-xm6h-2993-3ch9](https://github.com/advisories/GHSA-xm6h-2993-3ch9) (high), [GHSA-9hmx-4f52-v64x](https://github.com/advisories/GHSA-9hmx-4f52-v64x) (high), [GHSA-5qxq-cgm8-6j7r](https://github.com/advisories/GHSA-5qxq-cgm8-6j7r) (high), [GHSA-343g-5v7x-x325](https://github.com/advisories/GHSA-343g-5v7x-x325) (high), [GHSA-9239-v992-p74f](https://github.com/advisories/GHSA-9239-v992-p74f) (high) |
| terser@4.1.4 | [GHSA-4wf5-vphf-c2xc](https://github.com/advisories/GHSA-4wf5-vphf-c2xc) (high), [GHSA-6jpm-p5cq-9q44](https://github.com/advisories/GHSA-6jpm-p5cq-9q44) (moderate) |
| tmp@0.0.33 | [GHSA-52f5-9888-hmc6](https://github.com/advisories/GHSA-52f5-9888-hmc6) (low), [GHSA-ph9p-34f9-6g65](https://github.com/advisories/GHSA-ph9p-34f9-6g65) (high) |
| tmpl@1.0.4 | [GHSA-jgrx-mgxx-jf9v](https://github.com/advisories/GHSA-jgrx-mgxx-jf9v) (high) |
| tough-cookie@2.4.3 | [GHSA-72xf-g2v4-qvf3](https://github.com/advisories/GHSA-72xf-g2v4-qvf3) (moderate) |
| tough-cookie@2.5.0 | [GHSA-72xf-g2v4-qvf3](https://github.com/advisories/GHSA-72xf-g2v4-qvf3) (moderate) |
| url-parse@1.4.4 | [GHSA-46c4-8wrp-j99v](https://github.com/advisories/GHSA-46c4-8wrp-j99v) (moderate), [GHSA-hh27-ffr2-f2jc](https://github.com/advisories/GHSA-hh27-ffr2-f2jc) (moderate), [GHSA-9m6j-fcg5-2442](https://github.com/advisories/GHSA-9m6j-fcg5-2442) (moderate), [GHSA-jf5r-8hm2-f872](https://github.com/advisories/GHSA-jf5r-8hm2-f872) (moderate), [GHSA-8v38-pw62-9cw2](https://github.com/advisories/GHSA-8v38-pw62-9cw2) (moderate), [GHSA-rqff-837h-mm52](https://github.com/advisories/GHSA-rqff-837h-mm52) (moderate), [GHSA-hgjh-723h-mx2j](https://github.com/advisories/GHSA-hgjh-723h-mx2j) (critical) |
| uuid@3.3.2 | [GHSA-w5hq-g745-h8pq](https://github.com/advisories/GHSA-w5hq-g745-h8pq) (moderate) |
| webpack-dev-middleware@3.7.0 | [GHSA-wr3j-pwj9-hqq6](https://github.com/advisories/GHSA-wr3j-pwj9-hqq6) (high), [GHSA-g84c-rxfj-3j2c](https://github.com/advisories/GHSA-g84c-rxfj-3j2c) (high) |
| webpack-dev-server@3.2.1 | [GHSA-9jgg-88mc-972h](https://github.com/advisories/GHSA-9jgg-88mc-972h) (moderate), [GHSA-4v9v-hfq4-rm2v](https://github.com/advisories/GHSA-4v9v-hfq4-rm2v) (moderate), [GHSA-79cf-xcqc-c78w](https://github.com/advisories/GHSA-79cf-xcqc-c78w) (moderate), [GHSA-mx8g-39q3-5c79](https://github.com/advisories/GHSA-mx8g-39q3-5c79) (moderate), [GHSA-f5vj-f2hx-8m93](https://github.com/advisories/GHSA-f5vj-f2hx-8m93) (moderate), [GHSA-m28w-2pqf-7qgj](https://github.com/advisories/GHSA-m28w-2pqf-7qgj) (moderate) |
| websocket-driver@0.7.0 | [GHSA-mp7j-qc5w-4988](https://github.com/advisories/GHSA-mp7j-qc5w-4988) (moderate), [GHSA-xv26-6w52-cph6](https://github.com/advisories/GHSA-xv26-6w52-cph6) (critical), [GHSA-c4gv-fww2-jp3r](https://github.com/advisories/GHSA-c4gv-fww2-jp3r) (high), [GHSA-v36f-rjg3-3v46](https://github.com/advisories/GHSA-v36f-rjg3-3v46) (critical), [GHSA-9g4r-f5gq-qjrr](https://github.com/advisories/GHSA-9g4r-f5gq-qjrr) (high), [GHSA-7487-9gcw-9w8w](https://github.com/advisories/GHSA-7487-9gcw-9w8w) (high), [GHSA-v674-7268-hvqh](https://github.com/advisories/GHSA-v674-7268-hvqh) (high), [GHSA-j7r2-xppq-m353](https://github.com/advisories/GHSA-j7r2-xppq-m353) (high), [GHSA-mxfr-rg9v-vp3c](https://github.com/advisories/GHSA-mxfr-rg9v-vp3c) (high), [GHSA-pgmr-8h6h-x8vv](https://github.com/advisories/GHSA-pgmr-8h6h-x8vv) (high) |
| websocket-extensions@0.1.3 | [GHSA-g78m-2chm-r7qv](https://github.com/advisories/GHSA-g78m-2chm-r7qv) (high) |
| ws@5.2.2 | [GHSA-3h5v-q93c-6h6q](https://github.com/advisories/GHSA-3h5v-q93c-6h6q) (high), [GHSA-96hv-2xvq-fx4p](https://github.com/advisories/GHSA-96hv-2xvq-fx4p) (high), [GHSA-6fc8-4gx4-v693](https://github.com/advisories/GHSA-6fc8-4gx4-v693) (moderate), [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) (high) |
| ws@6.2.1 | [GHSA-3h5v-q93c-6h6q](https://github.com/advisories/GHSA-3h5v-q93c-6h6q) (high), [GHSA-96hv-2xvq-fx4p](https://github.com/advisories/GHSA-96hv-2xvq-fx4p) (high), [GHSA-6fc8-4gx4-v693](https://github.com/advisories/GHSA-6fc8-4gx4-v693) (moderate), [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr) (high) |
| y18n@4.0.0 | [GHSA-c4w7-xm78-47vh](https://github.com/advisories/GHSA-c4w7-xm78-47vh) (high) |
| yargs-parser@10.1.0 | [GHSA-p9pc-299p-vxgp](https://github.com/advisories/GHSA-p9pc-299p-vxgp) (moderate) |
| yargs-parser@13.1.1 | [GHSA-p9pc-299p-vxgp](https://github.com/advisories/GHSA-p9pc-299p-vxgp) (moderate) |
