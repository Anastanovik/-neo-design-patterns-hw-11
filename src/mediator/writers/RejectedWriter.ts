import * as fs from "fs/promises";

export class RejectedWriter {
  private records: string[] = [];

  write(record: any, error: string): void {
    this.records.push(
      JSON.stringify({
        record,
        error,
      }),
    );
  }

  async finalize(): Promise<void> {
    await fs.writeFile("src/output/rejected.jsonl", this.records.join("\n"));
  }
}