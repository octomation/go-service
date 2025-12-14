package command_test

import (
	"io"
	"testing"

	"github.com/spf13/cobra"
	"github.com/stretchr/testify/require"

	"go.octolab.org/template/service/internal/command"
	"go.octolab.org/template/service/internal/config"
)

func TestCompletionWithoutConfig(t *testing.T) {
	t.Chdir(t.TempDir())

	for name, build := range map[string]func(*config.Service) *cobra.Command{
		"client": command.NewClient,
		"server": command.NewServer,
	} {
		for _, args := range [][]string{
			{"completion", "zsh"},
			{cobra.ShellCompRequestCmd, ""},
		} {
			root := build(new(config.Service))
			root.SetArgs(args)
			root.SetOut(io.Discard)
			root.SetErr(io.Discard)
			require.NoError(t, root.Execute(), "%s %v", name, args)
		}
	}
}
