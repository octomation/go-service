package command_test

import (
	"io"
	"io/fs"
	"testing"

	"github.com/spf13/cobra"
	"github.com/stretchr/testify/require"
	toolkit "go.octolab.org/toolkit/cli/cobra"

	"go.octolab.org/template/service/internal/command"
	"go.octolab.org/template/service/internal/config"
)

func TestConfigOnDemand(t *testing.T) {
	t.Chdir(t.TempDir())

	execute := func(build func(*config.Service) *cobra.Command, args ...string) error {
		root := build(new(config.Service))
		root.AddCommand(toolkit.NewVersionCommand("dev", "unknown", "unknown"))
		root.SetArgs(args)
		root.SetOut(io.Discard)
		root.SetErr(io.Discard)
		return root.Execute()
	}

	for name, build := range map[string]func(*config.Service) *cobra.Command{
		"client": command.NewClient,
		"server": command.NewServer,
	} {
		for _, args := range [][]string{
			{"version"},
			{"help"},
			{"help", "completion"},
			{"completion", "zsh"},
			{cobra.ShellCompRequestCmd, ""},
		} {
			require.NoError(t, execute(build, args...), "%s %v", name, args)
		}
	}

	require.ErrorIs(t, execute(command.NewClient, "sign"), fs.ErrNotExist, "client sign reads config.toml")
	require.ErrorIs(t, execute(command.NewServer, "run"), fs.ErrNotExist, "server run reads config.toml")
}
