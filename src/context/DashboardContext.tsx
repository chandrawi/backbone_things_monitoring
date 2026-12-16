import { createSignal, createResource, createMemo, createContext, useContext, JSX, Resource, Accessor, Setter } from "solid-js";
import { DashboardMeta, OverviewSchema, InformationSchema, DataLogSchema } from "~/lib/definition";

type DashboardSchema = OverviewSchema | InformationSchema | DataLogSchema | null;

interface DashboardContextType {
  meta: Resource<DashboardMeta>;
  schema: Resource<DashboardSchema>;
  menuPath: Accessor<[string, string]>;
  setMenuPath: Setter<[string, string]>;
};

const DashboardContext = createContext<DashboardContextType>();

export function DashboardProvider(props: {children: JSX.Element}) {
  const [menuPath, setMenuPath] = createSignal<[string, string]>(["", ""]);
  const dashboardName = createMemo(() => menuPath()[0]);

  // get meta data of the dashboard based on the dashboard name
  const [meta] = createResource<DashboardMeta, string>(dashboardName, async (name) => {
    if (name === "") return {};
    try {
      const response = await fetch(`/schema/dashboard/${name}/meta.json`);
      return await response.json();
    } catch(error) {
      console.error(error);
      return { title: "Dashboard Monitoring", title_short: "Dashboard" };
    }
  });

  // get a dashboard page schema based on the dashboard name and menu
  const [schema] = createResource<DashboardSchema, [string, string]>(menuPath, async ([name, menu]) => {
    if (name === "" || menu === "") return {};
    try {
      const response = await fetch(`/schema/dashboard/${name}/${menu}.json`);
      return await response.json();
    } catch(error) {
      console.error(error);
      return {};
    }
  });

  return (
    <DashboardContext.Provider value={{ meta, schema, menuPath, setMenuPath }}>
      {props.children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) throw new Error("useDashboard must be used within a DashboardProvider");
  return context;
}
