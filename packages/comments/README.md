# Comments

Review mode with threaded comments for any Markdown note

## Install for static composition

```sh
pnpm add @lapis-notes/comments
```

Register the exported plugin class in the application's `PluginProfile`. Import
`@lapis-notes/comments/styles.css?inline` and pass the CSS through the static
registration so the host owns its lifecycle.

The runtime plugin ID is `lapis-comments`. A matching signed
`lapis-comments-0.1.0.lapis-plugin` archive is attached to the
package-scoped GitHub release for manual or registry installation.

See the [repository README](https://github.com/lapismd/lapis-plugins#readme) for
development, validation, and release-gate details.
