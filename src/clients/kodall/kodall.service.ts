import type { KodallClient } from "./kodall.client.js";

export class KodallService {
  constructor(private readonly client: KodallClient) {}

  async fetch(query: string): Promise<unknown> {
    return this.client.request<unknown>("/rest/fetch", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: query,
    });
  }

  async fetchMetadata(query:string): Promise<unknown> {
    return this.client.request<unknown>("/rest/metadata/fetch", {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
      },
      body: query,
    });
  }

  async callWorkflow(wfName: string, wfMethod: string, payload: string|null): Promise<unknown> {
    return this.client.request<unknown>(`/rest/workflow/${wfName}/${wfMethod}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });
  }

  async createRecord(entityName: string, payload: string): Promise<unknown> {
    return this.client.request<unknown>(`/rest/entity/${entityName}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });
  }

  async getRecord(entityName: string, key: number, payload: string): Promise<unknown> {
    return this.client.request<unknown>(`/rest/entity/${entityName}/${key}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });
  }

  async updateRecord(entityName: string, key: number, payload: string): Promise<unknown> {
    return this.client.request<unknown>(`/rest/entity/${entityName}/${key}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: payload,
    });
  }

  async deleteRecord(entityName: string, key: number): Promise<unknown> {
    return this.client.request<unknown>(`/rest/entity/${entityName}/${key}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}