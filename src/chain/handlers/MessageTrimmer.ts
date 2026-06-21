import { AbstractHandler } from "../AbstractHandler";

export class MessageTrimmer extends AbstractHandler {
  protected process(record: any): any {
    return {
      ...record,
      message: record.message.slice(0, 255),
    };
  }
}