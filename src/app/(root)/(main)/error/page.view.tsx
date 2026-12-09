import type { PageViewInput } from "../../../types";
import type { Schemas } from "./schemas";

import { Page } from "../../../../common/core/components/generic/page";
import { ErrorWidget } from "../../../../isomorphic/core/components/flow/error-widget";
import { state } from "../../../../server/state/vars/state";

export async function ErrorPageView({
  queryParameters,
}: PageViewInput<typeof Schemas.Path, typeof Schemas.Query>) {
  const {
    error_debug: debug,
    error_description: description,
    error_hint: hint,
  } = queryParameters;

  return (
    <Page>
      <ErrorWidget
        debug={state.current.config.debug ? debug : undefined}
        description={description}
        hint={hint}
      />
    </Page>
  );
}
