package command

import "github.com/spf13/cobra"

// needsConfig reports whether the command reads the configuration file:
// shell completion works without it, wherever the shell runs.
func needsConfig(cmd *cobra.Command) bool {
	for c := cmd; c != nil; c = c.Parent() {
		switch c.Name() {
		case "completion", cobra.ShellCompRequestCmd, cobra.ShellCompNoDescRequestCmd:
			return false
		}
	}
	return true
}
