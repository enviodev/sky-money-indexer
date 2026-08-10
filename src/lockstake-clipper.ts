import { indexer, LockstakeClipper } from "envio";

indexer.onEvent(
  { contract: "LockstakeClipper", event: "Rely" },
  async ({ event, context }) => {
  const id = `${event.chainId}-${event.transaction.hash}-${event.logIndex}`;

  context.Rely.set({
    id,
    usr: event.params.usr,
    blockNumber: BigInt(event.block.number),
    blockTimestamp: BigInt(event.block.timestamp),
    transactionHash: event.transaction.hash,
  });
}
);

indexer.onEvent(
  { contract: "LockstakeClipper", event: "Deny" },
  async ({ event, context }) => {
  const id = `${event.chainId}-${event.transaction.hash}-${event.logIndex}`;

  context.Deny.set({
    id,
    usr: event.params.usr,
    blockNumber: BigInt(event.block.number),
    blockTimestamp: BigInt(event.block.timestamp),
    transactionHash: event.transaction.hash,
  });
}
);

indexer.onEvent(
  { contract: "LockstakeClipper", event: "FileUint" },
  async ({ event, context }) => {
  const id = `${event.chainId}-${event.transaction.hash}-${event.logIndex}`;

  context.FileUint.set({
    id,
    what: event.params.what,
    data: event.params.data,
    blockNumber: BigInt(event.block.number),
    blockTimestamp: BigInt(event.block.timestamp),
    transactionHash: event.transaction.hash,
  });
}
);

indexer.onEvent(
  { contract: "LockstakeClipper", event: "FileAddress" },
  async ({ event, context }) => {
  const id = `${event.chainId}-${event.transaction.hash}-${event.logIndex}`;

  context.FileAddress.set({
    id,
    what: event.params.what,
    data: event.params.data,
    blockNumber: BigInt(event.block.number),
    blockTimestamp: BigInt(event.block.timestamp),
    transactionHash: event.transaction.hash,
  });
}
);

indexer.onEvent(
  { contract: "LockstakeClipper", event: "Kick" },
  async ({ event, context }) => {
  const id = `${event.chainId}-${event.transaction.hash}-${event.logIndex}`;

  context.Kick.set({
    id,
    top: event.params.top,
    tab: event.params.tab,
    lot: event.params.lot,
    usr: event.params.usr,
    kpr: event.params.kpr,
    coin: event.params.coin,
    blockNumber: BigInt(event.block.number),
    blockTimestamp: BigInt(event.block.timestamp),
    transactionHash: event.transaction.hash,
  });
}
);

indexer.onEvent(
  { contract: "LockstakeClipper", event: "Take" },
  async ({ event, context }) => {
  const id = `${event.chainId}-${event.transaction.hash}-${event.logIndex}`;

  context.Take.set({
    id,
    max: event.params.max,
    price: event.params.price,
    owe: event.params.owe,
    tab: event.params.tab,
    lot: event.params.lot,
    usr: event.params.usr,
    blockNumber: BigInt(event.block.number),
    blockTimestamp: BigInt(event.block.timestamp),
    transactionHash: event.transaction.hash,
  });
}
);

indexer.onEvent(
  { contract: "LockstakeClipper", event: "Redo" },
  async ({ event, context }) => {
  const id = `${event.chainId}-${event.transaction.hash}-${event.logIndex}`;

  context.Redo.set({
    id,
    top: event.params.top,
    tab: event.params.tab,
    lot: event.params.lot,
    usr: event.params.usr,
    kpr: event.params.kpr,
    coin: event.params.coin,
    blockNumber: BigInt(event.block.number),
    blockTimestamp: BigInt(event.block.timestamp),
    transactionHash: event.transaction.hash,
  });
}
);

indexer.onEvent(
  { contract: "LockstakeClipper", event: "Yank" },
  async ({ event, context }) => {
  const id = `${event.chainId}-${event.transaction.hash}-${event.logIndex}`;

  context.Yank.set({
    id,
    blockNumber: BigInt(event.block.number),
    blockTimestamp: BigInt(event.block.timestamp),
    transactionHash: event.transaction.hash,
  });
}
);
