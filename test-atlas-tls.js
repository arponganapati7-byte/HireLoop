
const tls = require("tls");

const hosts = [
  "ac-m6e7ulu-shard-00-00.xy3s8ps.mongodb.net",
  "ac-m6e7ulu-shard-00-01.xy3s8ps.mongodb.net",
  "ac-m6e7ulu-shard-00-02.xy3s8ps.mongodb.net",
];

async function testNode(host) {
  return new Promise((resolve) => {
    console.log(`\nTesting: ${host}`);

    const socket = tls.connect({
      host,
      port: 27017,
      servername: host,
      rejectUnauthorized: true,
      timeout: 10000,
    });

    socket.once("secureConnect", () => {
      console.log("TLS SUCCESS");
      console.log("Authorized:", socket.authorized);
      socket.end();
      resolve();
    });

    socket.once("error", (error) => {
      console.log("TLS FAILED:", error.code || error.message);
      socket.destroy();
      resolve();
    });

    socket.once("timeout", () => {
      console.log("TLS TIMEOUT");
      socket.destroy();
      resolve();
    });
  });
}

async function main() {
  for (const host of hosts) {
    await testNode(host);
  }
}

main();
