import { defineCliConfig } from "sanity/cli";
import { sanityDataset, sanityProjectId } from "./sanity/lib/config";
export default defineCliConfig({ api: { projectId: sanityProjectId, dataset: sanityDataset } });
