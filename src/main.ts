import * as fs from "fs/promises";
import { DataRecord } from "./models/DataRecord";

import { buildAccessLogChain } from "./chain/chains/AccessLogChain";
import { buildTransactionChain } from "./chain/chains/TransactionChain";
import { buildSystemErrorChain } from "./chain/chains/SystemErrorChain";

import { ProcessingMediator } from "./mediator/ProcessingMediator";

const handlerMap = {
  access_log: buildAccessLogChain,
  transaction: buildTransactionChain,
  system_error: buildSystemErrorChain,
};

async function main(): Promise<void> {
  const fileContent = await fs.readFile("src/data/records.json", "utf-8");
  const records = JSON.parse(fileContent) as DataRecord[];

  const mediator = new ProcessingMediator();

  for (const record of records) {
    const buildChain = handlerMap[record.type];

    try {
      const handler = buildChain();
      const processedRecord = handler.handle(record);

      mediator.onSuccess(processedRecord);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";

            mediator.onRejected(record, message);
    }
  }

  await mediator.finalize(records.length);
}

main();