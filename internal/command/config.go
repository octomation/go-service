package command

import "github.com/spf13/cobra"

// needsConfig reports whether the command reads the configuration file:
// version, help and shell completion work without it, wherever they run.
func needsConfig(cmd *cobra.Command) bool {
	for c := cmd; c != nil; c = c.Parent() {
		switch c.Name() {
		case "version", "help", "completion", cobra.ShellCompRequestCmd, cobra.ShellCompNoDescRequestCmd:
			return false
		}
	}
	return true
}
