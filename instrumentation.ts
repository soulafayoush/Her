import type { Instrumentation } from "next";

/**
 * Server error hook (Next.js 15+): every unhandled error in a route, action or render
 * is logged as one JSON line, ready for any log drain. No request bodies or cookies.
 * For dashboards and alerts, add Sentry (@sentry/nextjs) and call Sentry.captureRequestError here.
 */
export const onRequestError: Instrumentation.onRequestError = async (err, request, context) => {
  const e = err as { message?: string; digest?: string };
  console.error(
    JSON.stringify({
      level: "error",
      msg: e.message ?? "unknown error",
      digest: e.digest,
      path: request.path,
      method: request.method,
      routePath: context.routePath,
      routeType: context.routeType,
    })
  );
};
