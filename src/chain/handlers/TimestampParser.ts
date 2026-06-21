import { AbstractHandler } from "../AbstractHandler";

export class TimestampParser extends AbstractHandler {
  protected process(record: any): any {
    const date = new Date(record.timestamp);

    if (isNaN(date.getTime())) {
      throw new Error("Invalid timestamp");
    }

    return {
      ...record,
      timestamp: date.toISOString(),
    };
  }
}