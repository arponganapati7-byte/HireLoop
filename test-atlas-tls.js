
const tls = require("tls");
const dns = require("dns").promises;

const hosts = [
  "ac-m6e7ulu-shard-00-00.xy3s8ps.mongodb.net",
  "ac-m6e7ulu-shard-00-01.xy3s8ps.mongodb.net",
  "ac-m6e7ulu-shard-00-02.xy3s8ps.mongodb.net",
];

function testIP(host, address) {
  return new Promise((resolve) => {
    const socket = tls.connect({
      host: address,
      port: 27017,
      servername: host,
      rejectUnauthorized: true,
      timeout: 10000,
    });

    socket.once("secureConnect", () => {
      console.log(`  ${address}: TLS SUCCESS`);
      socket.end();
      resolve();
    });

    socket.once("error", (error) => {
      console.log(`  ${address}: TLS FAILED - ${error.code || error.message}`);
      socket.destroy();
      resolve();
    });

    socket.once("timeout", () => {
      console.log(`  ${address}: TIMEOUT`);
      socket.destroy();
      resolve();
    });
  });
}

async function main() {
  for (const host of hosts) {
    console.log(`\n${host}`);

    try {
      const addresses = await dns.lookup(host, { all: true });

      for (const entry of addresses) {
        console.log(`Resolved IP: ${entry.address}`);
        await testIP(host, entry.address);
      }
    } catch (error) {
      console.log("DNS error:", error.message);
    }
  }
}

main();
