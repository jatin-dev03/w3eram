import { getStaticEndpoint } from "@/lib/static-data";

export const getBasicDetails = async () => {
  return getStaticEndpoint("basic-details/");
};
