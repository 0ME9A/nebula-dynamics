import type { Route } from "./+types/root";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { Main } from "./src/components/Container";
import { Suspense } from "react";
import Loading from "./src/components/Loading";
import Footer from "./src/components/Footer";
import Nav from "./src/components/Nav";
import Err from "./src/components/Err";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <Nav />
        <Suspense fallback={<Loading />}>{children}</Suspense>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function meta({ error }: { error?: any }) {
  let title = "Error";
  let description = "An unexpected error occurred.";

  if (error) {
    if (isRouteErrorResponse(error)) {
      if (error.status === 404) {
        title = "404 Not Found";
        description = "The page you requested could not be found.";
      } else {
        title = `Error ${error.status}`;
        description = error.statusText || description;
      }
    } else if (error instanceof Error) {
      description = error.message;
    }
  }

  return [{ title }, { name: "description", content: description }];
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <Main>
      <Err message={message} details={details} stack={stack} />
    </Main>
  );
}
