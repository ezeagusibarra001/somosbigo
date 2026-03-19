import { useRouter } from "next/router";

function isActiveRoute(route: string) {
  const { pathname } = useRouter();
  return pathname.includes(route);
}

export default isActiveRoute;
