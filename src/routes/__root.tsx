import * as React from "react";
import { Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <React.Fragment>
      <h1>Welcome to the Trip Planner (with Router)</h1>
      <Outlet />
    </React.Fragment>
  );
}
