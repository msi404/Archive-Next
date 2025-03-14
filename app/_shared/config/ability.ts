/* eslint-disable @typescript-eslint/no-explicit-any */
import { AbilityBuilder, MongoAbility, createMongoAbility } from "@casl/ability";
// import { type User } from "@/app/_auth/auth-rbac";

// Define actions & subjects
export type Actions = "manage" | "create" | "read" | "update" | "delete";

export type Subjects =
	"Voter"
	| "Admin"
	| "Candidate"
  | "ProvinceAdmin"
  | "Observer"
  | "DataEntry"
  | "PollingCenter"
  | "GovCenter"
  | "Station"
  | "ElectoralEntity"
  | "all";

export type AppAbility = MongoAbility<[Actions, Subjects]>;

export const defineAbilitiesFor = (user: any) => {
  const { can, cannot, build } = new AbilityBuilder<AppAbility>(createMongoAbility);

  if (user.role === 104) {
    cannot("create", "Candidate");
  }
  if (user.role === 0) {
    can("manage", "all");
  }

  return build();
};
