import "server-only";
import * as z from "zod";

import { commonLocalizationConstants } from "../../common/localization/constants";

export const ConfigSchemas = {
  Config: z
    .object({
      apis: z
        .object({
          icanhazdadjoke: z
            .object({
              host: z.string().default("icanhazdadjoke.com"),
              path: z.string().nullish(),
              port: z.coerce.number().min(0).max(65535).nullish(),
              scheme: z.string().default("https"),
            })
            .prefault({}),
          scorpion: z
            .object({
              host: z.string().default("localhost"),
              path: z.string().nullish(),
              port: z.coerce
                .number()
                .min(0)
                .max(65535)
                .nullish()
                .default(20001),
              scheme: z.string().default("http"),
            })
            .prefault({}),
        })
        .prefault({}),
      debug: z.stringbool().default(true),
      localization: z
        .object({
          locales: z
            .object({
              default: z
                .enum(commonLocalizationConstants.locales.supported)
                .default("pl"),
            })
            .prefault({}),
        })
        .prefault({}),
      secrets: z
        .object({
          shared: z
            .string()
            .length(32)
            .default("XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"),
        })
        .prefault({}),
      server: z
        .object({
          host: z.string().default("0.0.0.0"),
          port: z.coerce.number().min(0).max(65535).default(20020),
        })
        .prefault({}),
      urls: z
        .object({
          orchid: z
            .object({
              host: z.string().default("localhost"),
              path: z.string().nullish(),
              port: z.coerce
                .number()
                .min(0)
                .max(65535)
                .nullish()
                .default(20120),
              scheme: z.string().default("http"),
            })
            .prefault({}),
          scorpion: z
            .object({
              host: z.string().default("localhost"),
              path: z.string().nullish(),
              port: z.coerce
                .number()
                .min(0)
                .max(65535)
                .nullish()
                .default(20000),
              scheme: z.string().default("http"),
            })
            .prefault({}),
        })
        .prefault({}),
    })
    .prefault({}),
};
