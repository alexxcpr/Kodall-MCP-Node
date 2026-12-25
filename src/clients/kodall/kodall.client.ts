import { isProblem, isValidation } from "@kodall/kodall-client/dist/types.js";
import { KodallApiError } from "./kodall.errors.js";

export interface KodallClientOptions {
  baseUrl: string;
  apiKey: string;
}

export class KodallClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor(options: KodallClientOptions) {
    this.baseUrl = options.baseUrl;
    this.apiKey = options.apiKey;
  }

  async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const url = new URL(path, this.baseUrl);

    const res = await fetch(url, {
        ...options,
        headers:{
            "X-API-KEY": this.apiKey,
            ...options.headers,
        },
    });

    const contentType = res.headers.get("content-type") ?? "";
    const data: unknown = contentType.includes("application/json")
    ? await res.json()
    : await res.text();

    if (typeof data === "object" && data !== null && (isProblem(data) || isValidation(data))) {
        throw new KodallApiError(`Kodall API error: "${data.detail}" //// `, res.status, data);
    }

    if (!res.ok) {
      throw new KodallApiError(`HTTP ${res.status} ${res.statusText}`, res.status, String(data));
    }

    return data as T;
  }
}
