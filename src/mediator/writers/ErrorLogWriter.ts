import * as fs from "fs/promises";

export class ErrorLogWriter {
  private records: string[] = [];

  write(record: any): void {
    this.records.push(JSON.stringify(record));
  }

  async finalize(): Promise<void> {
    await fs.writeFile("src/output/errors.jsonl", this.records.join("\n"));
  }
}