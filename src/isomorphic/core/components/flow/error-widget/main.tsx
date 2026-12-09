"use client";

import { msg } from "@lingui/core/macro";
import { EmptyState, Text, useMantineTheme } from "@mantine/core";
import { PageHeader, Panel } from "@radio-aktywne/ui";

import type { ErrorWidgetInput } from "./types";

import { useLocalization } from "../../../../localization/hooks/use-localization";

export function ErrorWidget({ debug, description, hint }: ErrorWidgetInput) {
  const { localization } = useLocalization();
  const theme = useMantineTheme();

  return (
    <>
      <PageHeader title={localization.localize(msg({ message: "Login" }))} />
      <Panel
        color={theme.other.colors.error}
        title={localization.localize(msg({ message: "Error" }))}
      >
        <EmptyState
          description={description}
          title={localization.localize(msg({ message: "Error in OIDC flow" }))}
        >
          {hint && (
            <Text c="dimmed" size="sm">
              {hint}
            </Text>
          )}
          {debug && (
            <Text c="dimmed" size="sm">
              {debug}
            </Text>
          )}
        </EmptyState>
      </Panel>
    </>
  );
}
