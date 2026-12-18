import { Title } from "@solidjs/meta";
import { RouteSectionProps } from "@solidjs/router";
import { createEffect } from "solid-js";
import { darkTheme, setAuthAdress } from "~/lib/store";
import { useBbthings } from "~/context/BbthingsContext";
import NavbarIndex from "~/components/navigation/NavbarIndex";

export default function Index(props: RouteSectionProps) {
  // Update stored auth address
  const { authSchema } = useBbthings();
  createEffect(() => {
    const as = authSchema();
    setAuthAdress(as ? as.address : "");
  });

  return (
    <>
      <Title>Home</Title>
      <div classList={{ dark: darkTheme() }} class="h-screen overflow-hidden">
        <NavbarIndex />
        <div id="index" class="min-h-[calc(100vh-3.5rem)] mt-14 bg-slate-50 dark:bg-slate-800 text-gray-800 dark:text-gray-200 overflow-auto scrollbar-custom">
          {props.children}
        </div>
      </div>
    </>
  );
}
