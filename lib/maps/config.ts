export const azureMapsConfig = {
  subscriptionKey: process.env.AZURE_MAPS_SUBSCRIPTION_KEY ?? ""
};

export function isAzureMapsConfigured() {
  return Boolean(azureMapsConfig.subscriptionKey);
}

