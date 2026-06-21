import { AbstractHandler } from "../AbstractHandler";

export class LevelValidator extends AbstractHandler {
  protected process(record: any): any {
    const validLevels = ["info", "warning", "critical"];

    if (!validLevels.includes(record.level)) {
      throw new Error("Invalid level");
    }

    return record;
  }
}