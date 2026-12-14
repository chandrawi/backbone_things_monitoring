import { createSignal, createResource, createContext, useContext, JSX, Resource, Setter } from "solid-js";
import { AuthSchema, ResourceSchema } from "~/lib/definition";
import { LOCAL_FLAG } from "~/lib/store";
import { replaceHostname } from "~/lib/utility";

interface BbthingsContextType {
  authSchema: Resource<AuthSchema | undefined>;
  resourceSchema: Resource<ResourceSchema | undefined>;
  setResourceName: Setter<string>;
};

const BbthingsContext = createContext<BbthingsContextType>();

export function BbthingsProvider(props: {children: JSX.Element}) {
  const [resourceName, setResourceName] = createSignal<string>("");

  // get an auth schema
  const [authSchema] = createResource(async () => {
    try {
      const response = await fetch(`/schema/auth.json`);
      const auth: AuthSchema = await response.json();
      // replace address hostname with window hostname for local application
      if (LOCAL_FLAG && typeof window !== "undefined") {
        auth.address = replaceHostname(auth.address, window.location.hostname);
      }
      return auth;
    } catch(error) {
      console.error(error);
    }
  });

  // get a resource schema based on the dashboard name
  const [resourceSchema] = createResource(resourceName, async (name) => {
    if (name === "") return;
    try {
      const response = await fetch(`/schema/dashboard/${name}/resource.json`);
      const resource: ResourceSchema = await response.json();
      // replace address hostname with window hostname for local application
      if (LOCAL_FLAG && typeof window !== "undefined") {
        resource.address = replaceHostname(resource.address, window.location.hostname);
      }
      return resource;
    } catch(error) {
      console.error(error);
    }
  });

  return (
    <BbthingsContext.Provider value={{ authSchema, resourceSchema, setResourceName }}>
      {props.children}
    </BbthingsContext.Provider>
  );
}

export function useBbthings() {
  const context = useContext(BbthingsContext);
  if (!context) throw new Error("useBbthings must be used within a BbthingsProvider");
  return context;
}
