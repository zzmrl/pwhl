import { readFileSync } from "fs";
import { resolve } from "path";
import yaml from "js-yaml";
import type { OASSpec, OASParameter, OASRef, ResolvedEndpoint } from "./types";

let cached: OASSpec | null = null;

export function getSpec(): OASSpec {
  if (cached) return cached;
  // openapi.yaml lives one level above the site/ directory
  const specPath = resolve(process.cwd(), "../openapi.yaml");
  const content = readFileSync(specPath, "utf-8");
  cached = yaml.load(content) as OASSpec;
  return cached;
}

export function resolveParam(
  param: OASParameter | OASRef,
  spec: OASSpec,
): OASParameter {
  if ("$ref" in param) {
    const name = param.$ref.split("/").pop()!;
    return spec.components?.parameters?.[name] ?? { name, in: "query" };
  }
  return param;
}

export function getEndpointsForTag(
  spec: OASSpec,
  tagName: string,
): ResolvedEndpoint[] {
  const endpoints: ResolvedEndpoint[] = [];
  for (const [path, pathItem] of Object.entries(spec.paths)) {
    for (const method of ["get", "post", "put", "delete", "patch"]) {
      const operation = pathItem[method];
      if (operation?.tags?.includes(tagName)) {
        const params = (operation.parameters ?? []).map((p) =>
          resolveParam(p, spec),
        );
        endpoints.push({ path, method, operation, params });
      }
    }
  }
  return endpoints;
}
