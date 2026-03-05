// Pre-configured VAPI assistant ID (hardcoded for this app)
export const ASSISTANT_ID = process.env.NEXT_PUBLIC_ASSISTANT_ID!;

// VAPI configuration for natural conversation
// NOTE: These settings should be configured in the VAPI Dashboard for the assistant
// They are kept here for reference and documentation purposes
export const VAPI_DASHBOARD_CONFIG = {
  // Turn-taking settings
  startSpeakingPlan: {
    smartEndpointingEnabled: true,
    waitSeconds: 0.4,
  },
  stopSpeakingPlan: {
    numWords: 2,
    voiceSeconds: 0.2,
    backoffSeconds: 1.0,
  },
  // Timing settings
  silenceTimeoutSeconds: 30,
  responseDelaySeconds: 0.4,
  llmRequestDelaySeconds: 0.1,
  // Conversation features
  backgroundDenoisingEnabled: true,
  backchannelingEnabled: true,
  fillerInjectionEnabled: false,
};
