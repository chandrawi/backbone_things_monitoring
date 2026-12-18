import { Title } from "@solidjs/meta";
import { RouteSectionProps } from "@solidjs/router";
import { onMount, Show, Suspense, createEffect } from "solid-js";
import { darkTheme, session, setAuthAdress, setResourceAdress } from "~/lib/store";
import { dashboardPath } from "~/lib/utility";
import { useBbthings } from "~/context/BbthingsContext";
import { DashboardProvider } from "~/context/DashboardContext";
import NavbarDashboard from "~/components/navigation/NavbarDashboard";
import SidebarDashboard from "~/components/navigation/SidebarDashboard";
import ErrorUnauthorized from "~/components/miscellaneous/ErrorUnauthorized";

export default function Dashboard(props: RouteSectionProps) {
  // Update resource name on bbthings context using dashboard path then update stored resource address
  const { authSchema, resourceSchema, setResourceName } = useBbthings();
  const path = dashboardPath();
  onMount(() => {
    setResourceName(path.name);
  });
  createEffect(() => {
    const as = authSchema();
    setAuthAdress(as ? as.address : "");
    const rs = resourceSchema();
    setResourceAdress(rs ? rs.address : "");
  });

  return (
    <DashboardProvider>
      <Title>Dashboard</Title>
      <div classList={{ dark: darkTheme() }} class="drawer md:drawer-open h-screen overflow-hidden">
        <input id="sidebar" type="checkbox" class="drawer-toggle" checked />
        <NavbarDashboard />
        <div id="dashboard" class="drawer-content min-h-[calc(100vh-3.5rem)] mt-14 px-1.5 py-1.5 bg-slate-50 dark:bg-slate-800 text-gray-800 dark:text-gray-200 overflow-auto scrollbar-custom">
          <Show when={session().user != null && session().valid} fallback={
            <Show when={session().user == null} fallback={
              <ErrorUnauthorized message="User session has ended" />
            }>
              <ErrorUnauthorized message="User is not authorized" />
            </Show>
          }>
            <Suspense>
              {props.children}
            </Suspense>
          </Show>
        </div>
        <div class="drawer-side overflow-hidden">
          <label for="sidebar" aria-label="close sidebar" class="drawer-overlay bg-gray-500 opacity-30"></label>
          <SidebarDashboard />
        </div>
      </div>
    </DashboardProvider>
  );
}
