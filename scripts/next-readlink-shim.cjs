// On Windows with Node 24, fs.readlink on a regular file returns EISDIR
// instead of the POSIX-standard EINVAL. Next.js 15.5's build tracing treats
// EISDIR as fatal, so normalise it back to EINVAL before Next starts.
const fs = require("fs");

const asEINVAL = (err) => {
  if (err && err.code === "EISDIR") {
    const e = new Error(`invalid argument, not a symbolic link: '${err.path || ""}'`);
    e.code = "EINVAL";
    e.syscall = "readlink";
    return e;
  }
  return err;
};

const cbReadlink = fs.readlink;
fs.readlink = function readlink(path, options, callback) {
  const cb = typeof options === "function" ? options : callback;
  const opts = typeof options === "function" ? undefined : options;
  return cbReadlink.call(this, path, opts, (err, link) => cb(asEINVAL(err), link));
};

const promiseReadlink = fs.promises.readlink;
fs.promises.readlink = async function readlink(path, options) {
  try {
    return await promiseReadlink.call(this, path, options);
  } catch (err) {
    throw asEINVAL(err);
  }
};
