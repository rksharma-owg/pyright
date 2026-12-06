/// <reference path="typings/fourslash.d.ts" />

// @filename: test.py
//// from __future__ import annotations
////
//// def color(v: float | None) -> str:
////     if v[|/*expression*/|] is None:
////         return ""
////     return str(v)

// @filename: explicit.py
//// from __future__ import anno[|/*feature*/|]

// @ts-ignore
await helper.verifyCompletion('excluded', 'markdown', {
    expression: { completions: [{ label: '_VersionInfo', kind: undefined, detail: 'Auto-import' }] },
});

// @ts-ignore
await helper.verifyCompletion('included', 'markdown', {
    expression: { completions: [{ label: 'v', kind: Consts.CompletionItemKind.Variable }] },
    feature: { completions: [{ label: 'annotations', kind: Consts.CompletionItemKind.Variable }] },
});
