import { AbstractHandler } from "../AbstractHandler";

export class CurrencyNormalizer extends AbstractHandler {
  protected process(record: any): any {
    if (!record.currency) {
      throw new Error("Invalid currency");
    }

    return {
      ...record,
      currency: record.currency.toUpperCase(),
    };
  }
}