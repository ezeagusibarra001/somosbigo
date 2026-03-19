import { ENV } from "@/constants/Global";

export function usePublicationStateQuery() {
  const queryEnvironment =
    ENV === "production" ? "publicationState=live" : "publicationState=preview";

  return queryEnvironment;
}
