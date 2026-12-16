import { icon } from "~/lib/utility";

interface ErrorUnauthorizedProps {
  message: string;
};

export default function ErrorUnauthorized(props: ErrorUnauthorizedProps) {
  return (
    <div class="w-full xs:px-1 py-1">
      <div class="w-full max-w-3xl xs:rounded-sm border border-slate-200 dark:border-slate-700">
        <div class="flex flex-row bg-gray-100 dark:bg-gray-800">
          <div class="mx-2 my-1.5 flex flex-row items-center">
            <span style={icon("/basic/cross")} class="icon size-4 bg-red-600"></span>
            <span class="ml-1 align-middle">{props.message}</span>
          </div>
        </div>
        <div class="w-full bg-white dark:bg-gray-900 text-sm">
          <div class="flex items-center justify-center py-3">
            <a 
              href="/"
              class="group flex items-center px-2 py-1 mx-3 bg-sky-700 hover:bg-sky-800 rounded-sm cursor-pointer"
            >
              <span style={icon("/basic/home")} class="icon size-5 bg-gray-200 group-hover:bg-white mr-1.5"></span>
              <span class="text-base text-gray-100 group-hover:text-white">Home</span>
            </a>
            <a 
              href="/auth/login"
              class="group flex items-center px-2 py-1 mx-3 bg-sky-700 hover:bg-sky-800 rounded-sm cursor-pointer"
            >
              <span style={icon("/basic/login")} class="icon size-5 bg-gray-200 group-hover:bg-white mr-1.5"></span>
              <span class="text-base text-gray-100 group-hover:text-white">Login</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
