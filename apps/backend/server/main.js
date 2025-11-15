const cluster = require('cluster');
const os = require('node:os');

const cpuCount = 1;

if (cluster.isMaster) {
  console.log(`Master ${process.pid} is running`);

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }

  cluster.on('exit', (worker) => {
    console.log(`Worker ${worker.process.pid} crashed, restarting...`);
    cluster.fork();
  });

} else {
  console.log(`Worker ${process.pid} started`);
  require('./workers');
}
