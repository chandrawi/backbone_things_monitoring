import { icon } from "~/lib/utility";
import { useDashboard } from "~/context/DashboardContext";

export default function TitleMenuDashboard() {
  // get meta data of the dashboard
  const { meta } = useDashboard();

  return (
    <div class="dropdown h-full static sm:relative">
      <div class="w-full h-full flex flex-row justify-center md:justify-start overflow-hidden break-all">
        <button class="group h-full flex flex-row items-center justify-center md:justify-start hover:text-sky-800 dark:hover:text-sky-300 overflow-hidden break-all">
          <span style={icon(meta()?.icon)} class="icon size-6 bg-gray-500 group-hover:bg-sky-950 dark:group-hover:bg-sky-100">
          </span>
          <h1 class="h-full leading-14 ml-1 mr-0.5 xs:ml-2 xs:mr-1 font-medium text-lg sm:hidden">{meta()?.title_short}</h1>
          <h1 class="h-full leading-14 ml-1 mr-0.5 xs:ml-2 xs:mr-1 font-medium text-lg hidden sm:inline">{meta()?.title}</h1>
          <span style={icon("/basic/arrow_fill_down")} class="icon size-4 bg-sky-700"></span>
        </button>
      </div>
      <div class="w-full sm:w-auto flex flex-row absolute left-0 justify-center sm:justify-start wrap-break-word">
        <div class="dropdown-content w-80 bg-white shadow-md-res shadow-slate-200 rounded-b-sm dark:bg-gray-800 dark:shadow-slate-950">
          <a class="group w-full px-2 py-1.5 flex flex-row items-center border-t border-slate-200 hover:text-sky-800 dark:border-slate-700 dark:hover:text-sky-300">
            <span style={icon("/basic/monitoring")} class="icon size-4 group-hover:bg-sky-800"></span>
            <span class="ml-2">Monitoring System</span>
          </a>
          <a class="group w-full px-2 py-1.5 flex flex-row items-center border-t border-slate-200 hover:text-sky-800 dark:border-slate-700 dark:hover:text-sky-300">
            <span style={icon("/basic/grid_view")} class="icon size-4 group-hover:bg-sky-800"></span>
            <span class="ml-2">Category: {meta()?.category}</span>
          </a>
          <a class="group w-full px-2 py-1.5 flex flex-row items-center border-t border-slate-200 hover:text-sky-800 dark:border-slate-700 dark:hover:text-sky-300">
            <span style={icon("/basic/globe")} class="icon size-4 group-hover:bg-sky-800"></span>
            <span class="ml-2">Region: {meta()?.region}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
