/**
 * Fetches all VoteDelegate addresses created by the three DelegateFactory contracts.
 * These can be pre-populated in config.tenderly.yaml to avoid dynamic contract
 * accumulation that causes RPC stalls.
 *
 * Usage: npx tsx scripts/fetch-delegate-addresses.ts
 */
import { createPublicClient, http, parseAbiItem, type Address } from 'viem';
import { mainnet } from 'viem/chains';
import { readFileSync } from 'fs';

// Load .env manually (no dotenv dependency)
try {
  const envFile = readFileSync('.env', 'utf-8');
  for (const line of envFile.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      if (!process.env[key]) process.env[key] = val;
    }
  }
} catch {}

const FACTORIES = {
  DelegateFactory: {
    address: '0xD897F108670903D1d6070fcf818f9db3615AF272' as Address,
    templateName: 'VoteDelegate',
    // Deployed around block 14000000
    startBlock: 14_000_000n,
  },
  DelegateFactoryV2: {
    address: '0xC3D809E87A2C9da4F6d98fECea9135d834d6F5A0' as Address,
    templateName: 'VoteDelegateV2',
    // Deployed later
    startBlock: 16_000_000n,
  },
  DelegateFactoryV3: {
    address: '0x4Cf3DaeFA2683Cd18df00f7AFF5169C00a9EccD5' as Address,
    templateName: 'VoteDelegateV3',
    // Deployed later
    startBlock: 20_000_000n,
  },
} as const;

// CreateVoteDelegate(address indexed, address indexed voteDelegate)
// topic0 = keccak256 of the signature, topic1 = first indexed param, topic2 = voteDelegate
const EVENT_TOPIC = '0x2187b96b95fffefab01016c852705bc8ec76d1ea17dd5bffef25fd7136633644';

const CHUNK_SIZE = 500_000n;

function topicToAddress(topic: string): string {
  // topics are 32-byte hex, address is last 20 bytes
  return '0x' + topic.slice(26);
}

async function getLogsChunked(
  client: ReturnType<typeof createPublicClient>,
  address: Address,
  fromBlock: bigint,
  toBlock: bigint,
) {
  const allLogs: any[] = [];
  let from = fromBlock;
  while (from <= toBlock) {
    const to = from + CHUNK_SIZE > toBlock ? toBlock : from + CHUNK_SIZE;
    console.error(`  Fetching ${from}..${to}`);
    const logs = await client.getLogs({
      address,
      events: undefined,
      fromBlock: from,
      toBlock: to,
    } as any);
    // Filter to only our event topic
    const filtered = logs.filter((l: any) => l.topics[0] === EVENT_TOPIC);
    allLogs.push(...filtered);
    from = to + 1n;
  }
  return allLogs;
}

async function main() {
  const rpcUrl = process.env.ENVIO_MAINNET_RPC_URL;
  if (!rpcUrl) {
    console.error('Set ENVIO_MAINNET_RPC_URL in .env');
    process.exit(1);
  }

  const client = createPublicClient({
    chain: mainnet,
    transport: http(rpcUrl, { timeout: 60_000 }),
  });

  const latestBlock = await client.getBlockNumber();
  console.error(`Latest block: ${latestBlock}`);

  let totalDelegates = 0;

  for (const [name, factory] of Object.entries(FACTORIES)) {
    console.error(`\nQuerying ${name} (${factory.address})...`);

    const logs = await getLogsChunked(
      client,
      factory.address,
      factory.startBlock,
      latestBlock,
    );

    // topic[2] is the voteDelegate address (second indexed param)
    const addresses = logs.map(
      (log: any) => topicToAddress(log.topics[2]),
    );

    totalDelegates += addresses.length;

    // Output YAML-ready format to stdout
    console.log(`      # --- ${name} -> ${factory.templateName} (${addresses.length} delegates) ---`);
    console.log(`      - name: ${factory.templateName}`);
    if (addresses.length > 0) {
      console.log(`        address:`);
      for (const addr of addresses) {
        console.log(`          - ${addr}`);
      }
    }
  }

  console.error(`\nTotal delegates found: ${totalDelegates}`);
}

main().catch(console.error);
