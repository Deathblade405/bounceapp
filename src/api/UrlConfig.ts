export class CustomURLSearchParams {
  private params: Map<string, string[]>;

  constructor(init: string | Record<string, string | string[]> = "") {
    this.params = new Map();

    if (typeof init === "string") {
      this._parseQuery(init);
    } else if (typeof init === "object") {
      Object.entries(init).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach(v => this.append(key, v));
        } else {
          this.append(key, value);
        }
      });
    }
  }

  private _parseQuery(queryString: string): void {
    queryString.replace(/^\?/, "").split("&").forEach(param => {
      if (param) {
        const [key, value] = param.split("=");
        this.append(decodeURIComponent(key), decodeURIComponent(value || ""));
      }
    });
  }

  append(key: string, value: string): void {
    if (!this.params.has(key)) {
      this.params.set(key, []);
    }
    this.params.get(key)!.push(value);
  }

  set(key: string, value: string): void {
    this.params.set(key, [value]);
  }

  get(key: string): string | null {
    return this.params.has(key) ? this.params.get(key)![0] : null;
  }

  getAll(key: string): string[] {
    return this.params.get(key) || [];
  }

  has(key: string): boolean {
    return this.params.has(key);
  }

  delete(key: string): void {
    this.params.delete(key);
  }

  toString(): string {
    return Array.from(this.params.entries())
      .flatMap(([key, values]) =>
        values.map(value => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      )
      .join("&");
  }
}
