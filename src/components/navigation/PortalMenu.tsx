import { useParams } from "@solidjs/router";
import { icon } from "~/lib/utility";
import { DashboardMenu } from "~/lib/definition";

interface PortalMenuProps {
  menu: DashboardMenu;
};

export default function PortalMenu(props: PortalMenuProps) {

  const setLink = (baselink: string) => baselink + "/" + useParams().id;

  return (
    <div class="my-2 flex flex-col">
      <div class="group w-full h-10 flex before:h-full before:w-2 bg-slate-50 before:bg-slate-200 hover:bg-sky-50 hover:text-sky-800 dark:bg-slate-800 dark:before:bg-slate-700 dark:hover:bg-gray-800 dark:hover:text-sky-300">
        <a href={setLink(props.menu.link)} class="w-full h-full pl-3 flex items-center">
          <div class="h-full flex items-center grow">
            <span style={icon(props.menu.icon)} class="icon size-6 group-hover:bg-sky-800 dark:group-hover:bg-sky-300"></span>
            <span class="font-medium mx-2">{props.menu.text}</span>
          </div>
          <span style={icon("/basic/arrow_right")} class="icon size-3.5 mr-3"></span>
        </a>
      </div>
    </div>
  );
}
