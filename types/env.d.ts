declare namespace NodeJS {
  interface ProcessEnv {
    readonly NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: string;
    readonly CLERK_SECRET_KEY: string;
    readonly BLOB_READ_WRITE_TOKEN: string;
    readonly BLOB_READ_WRITE_TOKEN: string;
    readonly MONGODB_URI: string;
    readonly NEXT_PUBLIC_VAPI_API_KEY: string;
    readonly NEXT_PUBLIC_ASSISTANT_ID: string;
  }
}
