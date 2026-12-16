var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
// @__NO_SIDE_EFFECTS__
function notImplementedAsync(name) {
  const fn = /* @__PURE__ */ notImplemented(name);
  fn.__promisify__ = () => /* @__PURE__ */ notImplemented(name + ".__promisify__");
  fn.native = fn;
  return fn;
}
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
var init_utils = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/_internal/utils.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    __name(createNotImplementedError, "createNotImplementedError");
    __name(notImplemented, "notImplemented");
    __name(notImplementedAsync, "notImplementedAsync");
    __name(notImplementedClass, "notImplementedClass");
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin, _performanceNow, nodeTiming, PerformanceEntry, PerformanceMark, PerformanceMeasure, PerformanceResourceTiming, PerformanceObserverEntryList, Performance, PerformanceObserver, performance;
var init_performance = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_utils();
    _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
    _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
    nodeTiming = {
      name: "node",
      entryType: "node",
      startTime: 0,
      duration: 0,
      nodeStart: 0,
      v8Start: 0,
      bootstrapComplete: 0,
      environment: 0,
      loopStart: 0,
      loopExit: 0,
      idleTime: 0,
      uvMetricsInfo: {
        loopCount: 0,
        events: 0,
        eventsWaiting: 0
      },
      detail: void 0,
      toJSON() {
        return this;
      }
    };
    PerformanceEntry = class {
      static {
        __name(this, "PerformanceEntry");
      }
      __unenv__ = true;
      detail;
      entryType = "event";
      name;
      startTime;
      constructor(name, options) {
        this.name = name;
        this.startTime = options?.startTime || _performanceNow();
        this.detail = options?.detail;
      }
      get duration() {
        return _performanceNow() - this.startTime;
      }
      toJSON() {
        return {
          name: this.name,
          entryType: this.entryType,
          startTime: this.startTime,
          duration: this.duration,
          detail: this.detail
        };
      }
    };
    PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
      static {
        __name(this, "PerformanceMark");
      }
      entryType = "mark";
      constructor() {
        super(...arguments);
      }
      get duration() {
        return 0;
      }
    };
    PerformanceMeasure = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceMeasure");
      }
      entryType = "measure";
    };
    PerformanceResourceTiming = class extends PerformanceEntry {
      static {
        __name(this, "PerformanceResourceTiming");
      }
      entryType = "resource";
      serverTiming = [];
      connectEnd = 0;
      connectStart = 0;
      decodedBodySize = 0;
      domainLookupEnd = 0;
      domainLookupStart = 0;
      encodedBodySize = 0;
      fetchStart = 0;
      initiatorType = "";
      name = "";
      nextHopProtocol = "";
      redirectEnd = 0;
      redirectStart = 0;
      requestStart = 0;
      responseEnd = 0;
      responseStart = 0;
      secureConnectionStart = 0;
      startTime = 0;
      transferSize = 0;
      workerStart = 0;
      responseStatus = 0;
    };
    PerformanceObserverEntryList = class {
      static {
        __name(this, "PerformanceObserverEntryList");
      }
      __unenv__ = true;
      getEntries() {
        return [];
      }
      getEntriesByName(_name, _type) {
        return [];
      }
      getEntriesByType(type) {
        return [];
      }
    };
    Performance = class {
      static {
        __name(this, "Performance");
      }
      __unenv__ = true;
      timeOrigin = _timeOrigin;
      eventCounts = /* @__PURE__ */ new Map();
      _entries = [];
      _resourceTimingBufferSize = 0;
      navigation = void 0;
      timing = void 0;
      timerify(_fn, _options) {
        throw createNotImplementedError("Performance.timerify");
      }
      get nodeTiming() {
        return nodeTiming;
      }
      eventLoopUtilization() {
        return {};
      }
      markResourceTiming() {
        return new PerformanceResourceTiming("");
      }
      onresourcetimingbufferfull = null;
      now() {
        if (this.timeOrigin === _timeOrigin) {
          return _performanceNow();
        }
        return Date.now() - this.timeOrigin;
      }
      clearMarks(markName) {
        this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
      }
      clearMeasures(measureName) {
        this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
      }
      clearResourceTimings() {
        this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
      }
      getEntries() {
        return this._entries;
      }
      getEntriesByName(name, type) {
        return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
      }
      getEntriesByType(type) {
        return this._entries.filter((e) => e.entryType === type);
      }
      mark(name, options) {
        const entry = new PerformanceMark(name, options);
        this._entries.push(entry);
        return entry;
      }
      measure(measureName, startOrMeasureOptions, endMark) {
        let start;
        let end;
        if (typeof startOrMeasureOptions === "string") {
          start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
          end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
        } else {
          start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
          end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
        }
        const entry = new PerformanceMeasure(measureName, {
          startTime: start,
          detail: {
            start,
            end
          }
        });
        this._entries.push(entry);
        return entry;
      }
      setResourceTimingBufferSize(maxSize) {
        this._resourceTimingBufferSize = maxSize;
      }
      addEventListener(type, listener, options) {
        throw createNotImplementedError("Performance.addEventListener");
      }
      removeEventListener(type, listener, options) {
        throw createNotImplementedError("Performance.removeEventListener");
      }
      dispatchEvent(event) {
        throw createNotImplementedError("Performance.dispatchEvent");
      }
      toJSON() {
        return this;
      }
    };
    PerformanceObserver = class {
      static {
        __name(this, "PerformanceObserver");
      }
      __unenv__ = true;
      static supportedEntryTypes = [];
      _callback = null;
      constructor(callback) {
        this._callback = callback;
      }
      takeRecords() {
        return [];
      }
      disconnect() {
        throw createNotImplementedError("PerformanceObserver.disconnect");
      }
      observe(options) {
        throw createNotImplementedError("PerformanceObserver.observe");
      }
      bind(fn) {
        return fn;
      }
      runInAsyncScope(fn, thisArg, ...args) {
        return fn.call(thisArg, ...args);
      }
      asyncId() {
        return 0;
      }
      triggerAsyncId() {
        return 0;
      }
      emitDestroy() {
        return this;
      }
    };
    performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/perf_hooks.mjs
var init_perf_hooks = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/perf_hooks.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_performance();
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
var init_performance2 = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs"() {
    init_perf_hooks();
    if (!("__unenv__" in performance)) {
      const proto = Performance.prototype;
      for (const key of Object.getOwnPropertyNames(proto)) {
        if (key !== "constructor" && !(key in performance)) {
          const desc = Object.getOwnPropertyDescriptor(proto, key);
          if (desc) {
            Object.defineProperty(performance, key, desc);
          }
        }
      }
    }
    globalThis.performance = performance;
    globalThis.Performance = Performance;
    globalThis.PerformanceEntry = PerformanceEntry;
    globalThis.PerformanceMark = PerformanceMark;
    globalThis.PerformanceMeasure = PerformanceMeasure;
    globalThis.PerformanceObserver = PerformanceObserver;
    globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
    globalThis.PerformanceResourceTiming = PerformanceResourceTiming;
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default;
var init_noop = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/mock/noop.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    noop_default = Object.assign(() => {
    }, { __unenv__: true });
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";
var _console, _ignoreErrors, _stderr, _stdout, log, info, trace, debug, table, error, warn, createTask, clear, count, countReset, dir, dirxml, group, groupEnd, groupCollapsed, profile, profileEnd, time, timeEnd, timeLog, timeStamp, Console, _times, _stdoutErrorHandler, _stderrErrorHandler;
var init_console = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/console.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_noop();
    init_utils();
    _console = globalThis.console;
    _ignoreErrors = true;
    _stderr = new Writable();
    _stdout = new Writable();
    log = _console?.log ?? noop_default;
    info = _console?.info ?? log;
    trace = _console?.trace ?? info;
    debug = _console?.debug ?? log;
    table = _console?.table ?? log;
    error = _console?.error ?? log;
    warn = _console?.warn ?? error;
    createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
    clear = _console?.clear ?? noop_default;
    count = _console?.count ?? noop_default;
    countReset = _console?.countReset ?? noop_default;
    dir = _console?.dir ?? noop_default;
    dirxml = _console?.dirxml ?? noop_default;
    group = _console?.group ?? noop_default;
    groupEnd = _console?.groupEnd ?? noop_default;
    groupCollapsed = _console?.groupCollapsed ?? noop_default;
    profile = _console?.profile ?? noop_default;
    profileEnd = _console?.profileEnd ?? noop_default;
    time = _console?.time ?? noop_default;
    timeEnd = _console?.timeEnd ?? noop_default;
    timeLog = _console?.timeLog ?? noop_default;
    timeStamp = _console?.timeStamp ?? noop_default;
    Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
    _times = /* @__PURE__ */ new Map();
    _stdoutErrorHandler = noop_default;
    _stderrErrorHandler = noop_default;
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole, assert, clear2, context, count2, countReset2, createTask2, debug2, dir2, dirxml2, error2, group2, groupCollapsed2, groupEnd2, info2, log2, profile2, profileEnd2, table2, time2, timeEnd2, timeLog2, timeStamp2, trace2, warn2, console_default;
var init_console2 = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_console();
    workerdConsole = globalThis["console"];
    ({
      assert,
      clear: clear2,
      context: (
        // @ts-expect-error undocumented public API
        context
      ),
      count: count2,
      countReset: countReset2,
      createTask: (
        // @ts-expect-error undocumented public API
        createTask2
      ),
      debug: debug2,
      dir: dir2,
      dirxml: dirxml2,
      error: error2,
      group: group2,
      groupCollapsed: groupCollapsed2,
      groupEnd: groupEnd2,
      info: info2,
      log: log2,
      profile: profile2,
      profileEnd: profileEnd2,
      table: table2,
      time: time2,
      timeEnd: timeEnd2,
      timeLog: timeLog2,
      timeStamp: timeStamp2,
      trace: trace2,
      warn: warn2
    } = workerdConsole);
    Object.assign(workerdConsole, {
      Console,
      _ignoreErrors,
      _stderr,
      _stderrErrorHandler,
      _stdout,
      _stdoutErrorHandler,
      _times
    });
    console_default = workerdConsole;
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console"() {
    init_console2();
    globalThis.console = console_default;
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime;
var init_hrtime = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
      const now = Date.now();
      const seconds = Math.trunc(now / 1e3);
      const nanos = now % 1e3 * 1e6;
      if (startTime) {
        let diffSeconds = seconds - startTime[0];
        let diffNanos = nanos - startTime[0];
        if (diffNanos < 0) {
          diffSeconds = diffSeconds - 1;
          diffNanos = 1e9 + diffNanos;
        }
        return [diffSeconds, diffNanos];
      }
      return [seconds, nanos];
    }, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
      return BigInt(Date.now() * 1e6);
    }, "bigint") });
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream;
var init_read_stream = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    ReadStream = class {
      static {
        __name(this, "ReadStream");
      }
      fd;
      isRaw = false;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      setRawMode(mode) {
        this.isRaw = mode;
        return this;
      }
    };
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream;
var init_write_stream = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    WriteStream = class {
      static {
        __name(this, "WriteStream");
      }
      fd;
      columns = 80;
      rows = 24;
      isTTY = false;
      constructor(fd) {
        this.fd = fd;
      }
      clearLine(dir3, callback) {
        callback && callback();
        return false;
      }
      clearScreenDown(callback) {
        callback && callback();
        return false;
      }
      cursorTo(x, y, callback) {
        callback && typeof callback === "function" && callback();
        return false;
      }
      moveCursor(dx, dy, callback) {
        callback && callback();
        return false;
      }
      getColorDepth(env2) {
        return 1;
      }
      hasColors(count3, env2) {
        return false;
      }
      getWindowSize() {
        return [this.columns, this.rows];
      }
      write(str, encoding, cb) {
        if (str instanceof Uint8Array) {
          str = new TextDecoder().decode(str);
        }
        try {
          console.log(str);
        } catch {
        }
        cb && typeof cb === "function" && cb();
        return false;
      }
    };
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/tty.mjs
var init_tty = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/tty.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_read_stream();
    init_write_stream();
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION;
var init_node_version = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    NODE_VERSION = "22.14.0";
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";
var Process;
var init_process = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/process/process.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_tty();
    init_utils();
    init_node_version();
    Process = class _Process extends EventEmitter {
      static {
        __name(this, "Process");
      }
      env;
      hrtime;
      nextTick;
      constructor(impl) {
        super();
        this.env = impl.env;
        this.hrtime = impl.hrtime;
        this.nextTick = impl.nextTick;
        for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
          const value = this[prop];
          if (typeof value === "function") {
            this[prop] = value.bind(this);
          }
        }
      }
      // --- event emitter ---
      emitWarning(warning, type, code) {
        console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
      }
      emit(...args) {
        return super.emit(...args);
      }
      listeners(eventName) {
        return super.listeners(eventName);
      }
      // --- stdio (lazy initializers) ---
      #stdin;
      #stdout;
      #stderr;
      get stdin() {
        return this.#stdin ??= new ReadStream(0);
      }
      get stdout() {
        return this.#stdout ??= new WriteStream(1);
      }
      get stderr() {
        return this.#stderr ??= new WriteStream(2);
      }
      // --- cwd ---
      #cwd = "/";
      chdir(cwd2) {
        this.#cwd = cwd2;
      }
      cwd() {
        return this.#cwd;
      }
      // --- dummy props and getters ---
      arch = "";
      platform = "";
      argv = [];
      argv0 = "";
      execArgv = [];
      execPath = "";
      title = "";
      pid = 200;
      ppid = 100;
      get version() {
        return `v${NODE_VERSION}`;
      }
      get versions() {
        return { node: NODE_VERSION };
      }
      get allowedNodeEnvironmentFlags() {
        return /* @__PURE__ */ new Set();
      }
      get sourceMapsEnabled() {
        return false;
      }
      get debugPort() {
        return 0;
      }
      get throwDeprecation() {
        return false;
      }
      get traceDeprecation() {
        return false;
      }
      get features() {
        return {};
      }
      get release() {
        return {};
      }
      get connected() {
        return false;
      }
      get config() {
        return {};
      }
      get moduleLoadList() {
        return [];
      }
      constrainedMemory() {
        return 0;
      }
      availableMemory() {
        return 0;
      }
      uptime() {
        return 0;
      }
      resourceUsage() {
        return {};
      }
      // --- noop methods ---
      ref() {
      }
      unref() {
      }
      // --- unimplemented methods ---
      umask() {
        throw createNotImplementedError("process.umask");
      }
      getBuiltinModule() {
        return void 0;
      }
      getActiveResourcesInfo() {
        throw createNotImplementedError("process.getActiveResourcesInfo");
      }
      exit() {
        throw createNotImplementedError("process.exit");
      }
      reallyExit() {
        throw createNotImplementedError("process.reallyExit");
      }
      kill() {
        throw createNotImplementedError("process.kill");
      }
      abort() {
        throw createNotImplementedError("process.abort");
      }
      dlopen() {
        throw createNotImplementedError("process.dlopen");
      }
      setSourceMapsEnabled() {
        throw createNotImplementedError("process.setSourceMapsEnabled");
      }
      loadEnvFile() {
        throw createNotImplementedError("process.loadEnvFile");
      }
      disconnect() {
        throw createNotImplementedError("process.disconnect");
      }
      cpuUsage() {
        throw createNotImplementedError("process.cpuUsage");
      }
      setUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
      }
      hasUncaughtExceptionCaptureCallback() {
        throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
      }
      initgroups() {
        throw createNotImplementedError("process.initgroups");
      }
      openStdin() {
        throw createNotImplementedError("process.openStdin");
      }
      assert() {
        throw createNotImplementedError("process.assert");
      }
      binding() {
        throw createNotImplementedError("process.binding");
      }
      // --- attached interfaces ---
      permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
      report = {
        directory: "",
        filename: "",
        signal: "SIGUSR2",
        compact: false,
        reportOnFatalError: false,
        reportOnSignal: false,
        reportOnUncaughtException: false,
        getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
        writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
      };
      finalization = {
        register: /* @__PURE__ */ notImplemented("process.finalization.register"),
        unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
        registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
      };
      memoryUsage = Object.assign(() => ({
        arrayBuffers: 0,
        rss: 0,
        external: 0,
        heapTotal: 0,
        heapUsed: 0
      }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
      // --- undefined props ---
      mainModule = void 0;
      domain = void 0;
      // optional
      send = void 0;
      exitCode = void 0;
      channel = void 0;
      getegid = void 0;
      geteuid = void 0;
      getgid = void 0;
      getgroups = void 0;
      getuid = void 0;
      setegid = void 0;
      seteuid = void 0;
      setgid = void 0;
      setgroups = void 0;
      setuid = void 0;
      // internals
      _events = void 0;
      _eventsCount = void 0;
      _exiting = void 0;
      _maxListeners = void 0;
      _debugEnd = void 0;
      _debugProcess = void 0;
      _fatalException = void 0;
      _getActiveHandles = void 0;
      _getActiveRequests = void 0;
      _kill = void 0;
      _preload_modules = void 0;
      _rawDebug = void 0;
      _startProfilerIdleNotifier = void 0;
      _stopProfilerIdleNotifier = void 0;
      _tickCallback = void 0;
      _disconnect = void 0;
      _handleQueue = void 0;
      _pendingMessage = void 0;
      _channel = void 0;
      _send = void 0;
      _linkedBinding = void 0;
    };
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess, getBuiltinModule, workerdProcess, unenvProcess, exit, features, platform, _channel, _debugEnd, _debugProcess, _disconnect, _events, _eventsCount, _exiting, _fatalException, _getActiveHandles, _getActiveRequests, _handleQueue, _kill, _linkedBinding, _maxListeners, _pendingMessage, _preload_modules, _rawDebug, _send, _startProfilerIdleNotifier, _stopProfilerIdleNotifier, _tickCallback, abort, addListener, allowedNodeEnvironmentFlags, arch, argv, argv0, assert2, availableMemory, binding, channel, chdir, config, connected, constrainedMemory, cpuUsage, cwd, debugPort, disconnect, dlopen, domain, emit, emitWarning, env, eventNames, execArgv, execPath, exitCode, finalization, getActiveResourcesInfo, getegid, geteuid, getgid, getgroups, getMaxListeners, getuid, hasUncaughtExceptionCaptureCallback, hrtime3, initgroups, kill, listenerCount, listeners, loadEnvFile, mainModule, memoryUsage, moduleLoadList, nextTick, off, on, once, openStdin, permission, pid, ppid, prependListener, prependOnceListener, rawListeners, reallyExit, ref, release, removeAllListeners, removeListener, report, resourceUsage, send, setegid, seteuid, setgid, setgroups, setMaxListeners, setSourceMapsEnabled, setuid, setUncaughtExceptionCaptureCallback, sourceMapsEnabled, stderr, stdin, stdout, throwDeprecation, title, traceDeprecation, umask, unref, uptime, version, versions, _process, process_default;
var init_process2 = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_hrtime();
    init_process();
    globalProcess = globalThis["process"];
    getBuiltinModule = globalProcess.getBuiltinModule;
    workerdProcess = getBuiltinModule("node:process");
    unenvProcess = new Process({
      env: globalProcess.env,
      hrtime,
      // `nextTick` is available from workerd process v1
      nextTick: workerdProcess.nextTick
    });
    ({ exit, features, platform } = workerdProcess);
    ({
      _channel,
      _debugEnd,
      _debugProcess,
      _disconnect,
      _events,
      _eventsCount,
      _exiting,
      _fatalException,
      _getActiveHandles,
      _getActiveRequests,
      _handleQueue,
      _kill,
      _linkedBinding,
      _maxListeners,
      _pendingMessage,
      _preload_modules,
      _rawDebug,
      _send,
      _startProfilerIdleNotifier,
      _stopProfilerIdleNotifier,
      _tickCallback,
      abort,
      addListener,
      allowedNodeEnvironmentFlags,
      arch,
      argv,
      argv0,
      assert: assert2,
      availableMemory,
      binding,
      channel,
      chdir,
      config,
      connected,
      constrainedMemory,
      cpuUsage,
      cwd,
      debugPort,
      disconnect,
      dlopen,
      domain,
      emit,
      emitWarning,
      env,
      eventNames,
      execArgv,
      execPath,
      exitCode,
      finalization,
      getActiveResourcesInfo,
      getegid,
      geteuid,
      getgid,
      getgroups,
      getMaxListeners,
      getuid,
      hasUncaughtExceptionCaptureCallback,
      hrtime: hrtime3,
      initgroups,
      kill,
      listenerCount,
      listeners,
      loadEnvFile,
      mainModule,
      memoryUsage,
      moduleLoadList,
      nextTick,
      off,
      on,
      once,
      openStdin,
      permission,
      pid,
      ppid,
      prependListener,
      prependOnceListener,
      rawListeners,
      reallyExit,
      ref,
      release,
      removeAllListeners,
      removeListener,
      report,
      resourceUsage,
      send,
      setegid,
      seteuid,
      setgid,
      setgroups,
      setMaxListeners,
      setSourceMapsEnabled,
      setuid,
      setUncaughtExceptionCaptureCallback,
      sourceMapsEnabled,
      stderr,
      stdin,
      stdout,
      throwDeprecation,
      title,
      traceDeprecation,
      umask,
      unref,
      uptime,
      version,
      versions
    } = unenvProcess);
    _process = {
      abort,
      addListener,
      allowedNodeEnvironmentFlags,
      hasUncaughtExceptionCaptureCallback,
      setUncaughtExceptionCaptureCallback,
      loadEnvFile,
      sourceMapsEnabled,
      arch,
      argv,
      argv0,
      chdir,
      config,
      connected,
      constrainedMemory,
      availableMemory,
      cpuUsage,
      cwd,
      debugPort,
      dlopen,
      disconnect,
      emit,
      emitWarning,
      env,
      eventNames,
      execArgv,
      execPath,
      exit,
      finalization,
      features,
      getBuiltinModule,
      getActiveResourcesInfo,
      getMaxListeners,
      hrtime: hrtime3,
      kill,
      listeners,
      listenerCount,
      memoryUsage,
      nextTick,
      on,
      off,
      once,
      pid,
      platform,
      ppid,
      prependListener,
      prependOnceListener,
      rawListeners,
      release,
      removeAllListeners,
      removeListener,
      report,
      resourceUsage,
      setMaxListeners,
      setSourceMapsEnabled,
      stderr,
      stdin,
      stdout,
      title,
      throwDeprecation,
      traceDeprecation,
      umask,
      uptime,
      version,
      versions,
      // @ts-expect-error old API
      domain,
      initgroups,
      moduleLoadList,
      reallyExit,
      openStdin,
      assert: assert2,
      binding,
      send,
      exitCode,
      channel,
      getegid,
      geteuid,
      getgid,
      getgroups,
      getuid,
      setegid,
      seteuid,
      setgid,
      setgroups,
      setuid,
      permission,
      mainModule,
      _events,
      _eventsCount,
      _exiting,
      _maxListeners,
      _debugEnd,
      _debugProcess,
      _fatalException,
      _getActiveHandles,
      _getActiveRequests,
      _kill,
      _preload_modules,
      _rawDebug,
      _startProfilerIdleNotifier,
      _stopProfilerIdleNotifier,
      _tickCallback,
      _disconnect,
      _handleQueue,
      _pendingMessage,
      _channel,
      _send,
      _linkedBinding
    };
    process_default = _process;
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
var init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process"() {
    init_process2();
    globalThis.process = process_default;
  }
});

// wrangler-modules-watch:wrangler:modules-watch
var init_wrangler_modules_watch = __esm({
  "wrangler-modules-watch:wrangler:modules-watch"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/modules-watch-stub.js
var init_modules_watch_stub = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/modules-watch-stub.js"() {
    init_wrangler_modules_watch();
  }
});

// node_modules/hono/dist/cjs/http-exception.js
var require_http_exception = __commonJS({
  "node_modules/hono/dist/cjs/http-exception.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var HTTPException = class extends Error {
      static {
        __name(this, "HTTPException");
      }
      res;
      status;
      /**
      * Creates an instance of `HTTPException`.
      * @param status - HTTP status code for the exception. Defaults to 500.
      * @param options - Additional options for the exception.
      */
      constructor(status = 500, options) {
        super(options?.message, { cause: options?.cause });
        this.res = options?.res;
        this.status = status;
      }
      /**
      * Returns the response object associated with the exception.
      * If a response object is not provided, a new response is created with the error message and status code.
      * @returns The response object.
      */
      getResponse() {
        if (this.res) return new Response(this.res.body, {
          status: this.status,
          headers: this.res.headers
        });
        return new Response(this.message, { status: this.status });
      }
    };
    exports.HTTPException = HTTPException;
  }
});

// node_modules/hono/dist/cjs/request/constants.js
var require_constants = __commonJS({
  "node_modules/hono/dist/cjs/request/constants.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var GET_MATCH_RESULT = /* @__PURE__ */ Symbol();
    exports.GET_MATCH_RESULT = GET_MATCH_RESULT;
  }
});

// node_modules/hono/dist/cjs/utils/crypto.js
var require_crypto = __commonJS({
  "node_modules/hono/dist/cjs/utils/crypto.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var sha256 = /* @__PURE__ */ __name(async (data) => {
      return await createHash(data, {
        name: "SHA-256",
        alias: "sha256"
      });
    }, "sha256");
    var sha1 = /* @__PURE__ */ __name(async (data) => {
      return await createHash(data, {
        name: "SHA-1",
        alias: "sha1"
      });
    }, "sha1");
    var md5 = /* @__PURE__ */ __name(async (data) => {
      return await createHash(data, {
        name: "MD5",
        alias: "md5"
      });
    }, "md5");
    var createHash = /* @__PURE__ */ __name(async (data, algorithm) => {
      let sourceBuffer;
      if (ArrayBuffer.isView(data) || data instanceof ArrayBuffer) sourceBuffer = data;
      else {
        if (typeof data === "object") data = JSON.stringify(data);
        sourceBuffer = new TextEncoder().encode(String(data));
      }
      if (crypto && crypto.subtle) {
        const buffer = await crypto.subtle.digest({ name: algorithm.name }, sourceBuffer);
        return Array.prototype.map.call(new Uint8Array(buffer), (x) => ("00" + x.toString(16)).slice(-2)).join("");
      }
      return null;
    }, "createHash");
    exports.createHash = createHash;
    exports.md5 = md5;
    exports.sha1 = sha1;
    exports.sha256 = sha256;
  }
});

// node_modules/hono/dist/cjs/utils/buffer.js
var require_buffer = __commonJS({
  "node_modules/hono/dist/cjs/utils/buffer.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_utils_crypto = require_crypto();
    var equal = /* @__PURE__ */ __name((a, b) => {
      if (a === b) return true;
      if (a.byteLength !== b.byteLength) return false;
      const va = new DataView(a);
      const vb = new DataView(b);
      let i = va.byteLength;
      while (i--) if (va.getUint8(i) !== vb.getUint8(i)) return false;
      return true;
    }, "equal");
    var constantTimeEqualString = /* @__PURE__ */ __name((a, b) => {
      const aLen = a.length;
      const bLen = b.length;
      const maxLen = Math.max(aLen, bLen);
      let out = aLen ^ bLen;
      for (let i = 0; i < maxLen; i++) {
        const aChar = i < aLen ? a.charCodeAt(i) : 0;
        const bChar = i < bLen ? b.charCodeAt(i) : 0;
        out |= aChar ^ bChar;
      }
      return out === 0;
    }, "constantTimeEqualString");
    var timingSafeEqualString = /* @__PURE__ */ __name(async (a, b, hashFunction) => {
      if (!hashFunction) hashFunction = require_utils_crypto.sha256;
      const [sa, sb] = await Promise.all([hashFunction(a), hashFunction(b)]);
      if (sa == null || sb == null || typeof sa !== "string" || typeof sb !== "string") return false;
      const hashEqual = constantTimeEqualString(sa, sb);
      const originalEqual = constantTimeEqualString(a, b);
      return hashEqual && originalEqual;
    }, "timingSafeEqualString");
    var timingSafeEqual2 = /* @__PURE__ */ __name(async (a, b, hashFunction) => {
      if (typeof a === "string" && typeof b === "string") return timingSafeEqualString(a, b, hashFunction);
      if (!hashFunction) hashFunction = require_utils_crypto.sha256;
      const [sa, sb] = await Promise.all([hashFunction(a), hashFunction(b)]);
      if (!sa || !sb || typeof sa !== "string" || typeof sb !== "string") return false;
      return timingSafeEqualString(sa, sb);
    }, "timingSafeEqual");
    var bufferToString = /* @__PURE__ */ __name((buffer) => {
      if (buffer instanceof ArrayBuffer) return new TextDecoder("utf-8").decode(buffer);
      return buffer;
    }, "bufferToString");
    var bufferToFormData = /* @__PURE__ */ __name((arrayBuffer, contentType) => {
      return new Response(arrayBuffer, { headers: { "Content-Type": contentType.replace(/^[^;]+/, (mediaType) => mediaType.toLowerCase()) } }).formData();
    }, "bufferToFormData");
    exports.bufferToFormData = bufferToFormData;
    exports.bufferToString = bufferToString;
    exports.equal = equal;
    exports.timingSafeEqual = timingSafeEqual2;
  }
});

// node_modules/hono/dist/cjs/utils/body.js
var require_body = __commonJS({
  "node_modules/hono/dist/cjs/utils/body.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_utils_buffer = require_buffer();
    var MAX_NESTED_OBJECTS = 1e4;
    var isRawRequest = /* @__PURE__ */ __name((request) => "headers" in request, "isRawRequest");
    var parseBody = /* @__PURE__ */ __name(async (request, options = /* @__PURE__ */ Object.create(null)) => {
      const { all = false, dot = false } = options;
      const mediaType = (isRawRequest(request) ? request.headers : request.raw.headers).get("Content-Type")?.split(";")[0].trim().toLowerCase();
      if (mediaType === "multipart/form-data" || mediaType === "application/x-www-form-urlencoded") return parseFormData(request, {
        all,
        dot
      });
      return {};
    }, "parseBody");
    async function parseFormData(request, options) {
      if (!isRawRequest(request) && request.bodyCache.formData) return convertFormDataToBodyData(await request.bodyCache.formData, options);
      const headers = isRawRequest(request) ? request.headers : request.raw.headers;
      const arrayBuffer = await request.arrayBuffer();
      const formDataPromise = require_utils_buffer.bufferToFormData(arrayBuffer, headers.get("Content-Type") || "");
      if (!isRawRequest(request)) request.bodyCache.formData = formDataPromise;
      const formData = await formDataPromise;
      if (formData) return convertFormDataToBodyData(formData, options);
      return {};
    }
    __name(parseFormData, "parseFormData");
    function convertFormDataToBodyData(formData, options) {
      const form = /* @__PURE__ */ Object.create(null);
      const nestingState = { count: 0 };
      formData.forEach((value, key) => {
        if (!(options.all || key.endsWith("[]"))) form[key] = value;
        else handleParsingAllValues(form, key, value);
      });
      if (options.dot) Object.entries(form).forEach(([key, value]) => {
        if (key.includes(".")) {
          handleParsingNestedValues(form, key, value, nestingState);
          delete form[key];
        }
      });
      return form;
    }
    __name(convertFormDataToBodyData, "convertFormDataToBodyData");
    var handleParsingAllValues = /* @__PURE__ */ __name((form, key, value) => {
      if (form[key] !== void 0) {
        if (Array.isArray(form[key])) form[key].push(value);
        else form[key] = [form[key], value];
      } else if (!key.endsWith("[]")) form[key] = value;
      else form[key] = [value];
    }, "handleParsingAllValues");
    var handleParsingNestedValues = /* @__PURE__ */ __name((form, key, value, state) => {
      if (/(?:^|\.)(?:__proto__|constructor\.prototype)\./.test(key)) return;
      let nestedForm = form;
      const keys = key.split(".", 34);
      if (keys.length > 33) throwNestingLimitExceeded();
      keys.forEach((key2, index) => {
        if (index === keys.length - 1) nestedForm[key2] = value;
        else {
          if (!nestedForm[key2] || typeof nestedForm[key2] !== "object" || Array.isArray(nestedForm[key2]) || nestedForm[key2] instanceof File) {
            if (state.count++ >= MAX_NESTED_OBJECTS) throwNestingLimitExceeded();
            nestedForm[key2] = /* @__PURE__ */ Object.create(null);
          }
          nestedForm = nestedForm[key2];
        }
      });
    }, "handleParsingNestedValues");
    var throwNestingLimitExceeded = /* @__PURE__ */ __name(() => {
      throw new Error("Nesting limit exceeded");
    }, "throwNestingLimitExceeded");
    exports.parseBody = parseBody;
  }
});

// node_modules/hono/dist/cjs/utils/url.js
var require_url = __commonJS({
  "node_modules/hono/dist/cjs/utils/url.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var splitPath = /* @__PURE__ */ __name((path) => {
      const paths = path.split("/");
      if (paths[0] === "") paths.shift();
      return paths;
    }, "splitPath");
    var splitRoutingPath = /* @__PURE__ */ __name((routePath) => {
      const { groups, path } = extractGroupsFromPath(routePath);
      const paths = splitPath(path);
      return replaceGroupMarks(paths, groups);
    }, "splitRoutingPath");
    var extractGroupsFromPath = /* @__PURE__ */ __name((path) => {
      const groups = [];
      path = path.replace(/\{[^}]+\}/g, (match, index) => {
        const mark = `@${index}`;
        groups.push([mark, match]);
        return mark;
      });
      return {
        groups,
        path
      };
    }, "extractGroupsFromPath");
    var replaceGroupMarks = /* @__PURE__ */ __name((paths, groups) => {
      for (let i = groups.length - 1; i >= 0; i--) {
        const [mark] = groups[i];
        for (let j = paths.length - 1; j >= 0; j--) if (paths[j].includes(mark)) {
          paths[j] = paths[j].replace(mark, groups[i][1]);
          break;
        }
      }
      return paths;
    }, "replaceGroupMarks");
    var patternCache = {};
    var getPattern = /* @__PURE__ */ __name((label, next) => {
      if (label === "*") return "*";
      const match = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
      if (match) {
        const cacheKey = `${label}#${next}`;
        if (!patternCache[cacheKey]) {
          if (match[2]) patternCache[cacheKey] = next === "" ? [
            cacheKey,
            match[1],
            new RegExp(`^(?:${match[2]})(?=/$)`)
          ] : next && next[0] !== ":" && next[0] !== "*" ? [
            cacheKey,
            match[1],
            new RegExp(`^(?:${match[2]})(?=/${next})`)
          ] : [
            label,
            match[1],
            new RegExp(`^(?:${match[2]})$`)
          ];
          else patternCache[cacheKey] = [
            label,
            match[1],
            true
          ];
        }
        return patternCache[cacheKey];
      }
      return null;
    }, "getPattern");
    var tryDecode = /* @__PURE__ */ __name((str, decoder2) => {
      try {
        return decoder2(str);
      } catch {
        return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match) => {
          try {
            return decoder2(match);
          } catch {
            return match;
          }
        });
      }
    }, "tryDecode");
    var tryDecodeURI = /* @__PURE__ */ __name((str) => tryDecode(str, decodeURI), "tryDecodeURI");
    var decodeURIWithPreservedPercent = /* @__PURE__ */ __name((value) => decodeURI(value.includes("%25") ? value.replace(/%25/g, "%2525") : value), "decodeURIWithPreservedPercent");
    var getPath = /* @__PURE__ */ __name((request) => {
      const url = request.url;
      const start = url.charCodeAt(0) === 47 ? 0 : url.indexOf("/", url.indexOf(":") + 4);
      let i = start;
      for (; i < url.length; i++) {
        const charCode = url.charCodeAt(i);
        if (charCode === 37) {
          const queryIndex = url.indexOf("?", i);
          const hashIndex = url.indexOf("#", i);
          const end = queryIndex === -1 ? hashIndex === -1 ? void 0 : hashIndex : hashIndex === -1 ? queryIndex : Math.min(queryIndex, hashIndex);
          const path = url.slice(start, end);
          const decoded = tryDecode(path, decodeURIWithPreservedPercent);
          if (/%(?![0-9A-Fa-f]{2})/.test(path)) {
            const rewritten = new URL("http://localhost");
            rewritten.pathname = decoded.replace(/[\\\t\n\r]/g, encodeURIComponent);
            if (tryDecode(rewritten.pathname, decodeURIWithPreservedPercent) !== decoded) return tryDecode(path.replace(/%(?![0-9A-Fa-f]{2})/g, "%25"), decodeURIWithPreservedPercent);
          }
          return decoded;
        } else if (charCode === 63 || charCode === 35) break;
      }
      return url.slice(start, i);
    }, "getPath");
    var getQueryStrings = /* @__PURE__ */ __name((url) => {
      const queryIndex = url.indexOf("?", 8);
      if (queryIndex === -1) return "";
      const hashIndex = url.indexOf("#", 8);
      return hashIndex === -1 ? url.slice(queryIndex) : queryIndex < hashIndex ? url.slice(queryIndex, hashIndex) : "";
    }, "getQueryStrings");
    var getPathNoStrict = /* @__PURE__ */ __name((request) => {
      const result = getPath(request);
      return result.length > 1 && result.at(-1) === "/" ? result.slice(0, -1) : result;
    }, "getPathNoStrict");
    var mergePath = /* @__PURE__ */ __name((base, sub, ...rest) => {
      if (rest.length) sub = mergePath(sub, ...rest);
      return `${base?.[0] === "/" ? "" : "/"}${base}${sub === "/" ? "" : `${base?.at(-1) === "/" ? "" : "/"}${sub?.[0] === "/" ? sub.slice(1) : sub}`}`;
    }, "mergePath");
    var checkOptionalParameter = /* @__PURE__ */ __name((path) => {
      if (path.charCodeAt(path.length - 1) !== 63 || !path.includes(":")) return null;
      const segments = path.split("/");
      const results = [];
      let basePath = "";
      segments.forEach((segment) => {
        if (segment !== "" && !/\:/.test(segment)) basePath += "/" + segment;
        else if (/\:/.test(segment)) {
          if (segment.charCodeAt(segment.length - 1) === 63) {
            if (results.length === 0 && basePath === "") results.push("/");
            else results.push(basePath);
            const optionalSegment = segment.slice(0, -1);
            basePath += "/" + optionalSegment;
            results.push(basePath);
          } else basePath += "/" + segment;
        }
      });
      return results.filter((v, i, a) => a.indexOf(v) === i);
    }, "checkOptionalParameter");
    var tryDecodeURIComponent = /* @__PURE__ */ __name((str) => str.indexOf("%") !== -1 ? tryDecode(str, decodeURIComponent_) : str, "tryDecodeURIComponent");
    var _decodeURI = /* @__PURE__ */ __name((value) => {
      if (value.indexOf("+") !== -1) value = value.replace(/\+/g, " ");
      return tryDecodeURIComponent(value);
    }, "_decodeURI");
    var _getQueryParam = /* @__PURE__ */ __name((url, key, multiple) => {
      const hashIndex = url.indexOf("#", 8);
      if (hashIndex !== -1) url = url.slice(0, hashIndex);
      let encoded;
      if (!multiple && key && !/[%+&=]/.test(key)) {
        const queryIndex = url.indexOf("?", 8);
        let keyIndex2 = queryIndex;
        if (keyIndex2 === -1) return;
        if (!url.startsWith(key, keyIndex2 + 1)) keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
        while (keyIndex2 !== -1) {
          const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
          if (trailingKeyCode === 61 || trailingKeyCode === 38 || isNaN(trailingKeyCode)) {
            if (keyIndex2 > queryIndex && /(?:^|&)[^=&]*[%+]/.test(url.slice(queryIndex + 1, keyIndex2))) break;
            if (trailingKeyCode === 61) {
              const valueIndex = keyIndex2 + key.length + 2;
              const endIndex = url.indexOf("&", valueIndex);
              return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
            }
            return "";
          }
          keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
        }
        encoded = /[%+]/.test(url);
        if (!encoded) return;
      }
      const results = /* @__PURE__ */ Object.create(null);
      encoded ??= /[%+]/.test(url);
      let keyIndex = url.indexOf("?", 8);
      while (keyIndex !== -1) {
        const nextKeyIndex = url.indexOf("&", keyIndex + 1);
        let valueIndex = url.indexOf("=", keyIndex);
        if (valueIndex > nextKeyIndex && nextKeyIndex !== -1) valueIndex = -1;
        let name = url.slice(keyIndex + 1, valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex);
        if (encoded) name = _decodeURI(name);
        keyIndex = nextKeyIndex;
        if (name === "") continue;
        let value;
        if (valueIndex === -1) value = "";
        else {
          value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
          if (encoded) value = _decodeURI(value);
        }
        if (multiple) {
          if (!(results[name] && Array.isArray(results[name]))) results[name] = [];
          results[name].push(value);
        } else results[name] ??= value;
      }
      return key ? results[key] : results;
    }, "_getQueryParam");
    var getQueryParam = _getQueryParam;
    var getQueryParams = /* @__PURE__ */ __name((url, key) => {
      return _getQueryParam(url, key, true);
    }, "getQueryParams");
    var decodeURIComponent_ = decodeURIComponent;
    exports.checkOptionalParameter = checkOptionalParameter;
    exports.decodeURIComponent_ = decodeURIComponent_;
    exports.getPath = getPath;
    exports.getPathNoStrict = getPathNoStrict;
    exports.getPattern = getPattern;
    exports.getQueryParam = getQueryParam;
    exports.getQueryParams = getQueryParams;
    exports.getQueryStrings = getQueryStrings;
    exports.mergePath = mergePath;
    exports.splitPath = splitPath;
    exports.splitRoutingPath = splitRoutingPath;
    exports.tryDecode = tryDecode;
    exports.tryDecodeURI = tryDecodeURI;
    exports.tryDecodeURIComponent = tryDecodeURIComponent;
  }
});

// node_modules/hono/dist/cjs/request.js
var require_request = __commonJS({
  "node_modules/hono/dist/cjs/request.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_http_exception2 = require_http_exception();
    var require_request_constants = require_constants();
    var require_utils_body = require_body();
    var require_utils_url = require_url();
    var HonoRequest = class {
      static {
        __name(this, "HonoRequest");
      }
      /**
      * `.raw` can get the raw Request object.
      *
      * @see {@link https://hono.dev/docs/api/request#raw}
      *
      * @example
      * ```ts
      * // For Cloudflare Workers
      * app.post('/', async (c) => {
      *   const metadata = c.req.raw.cf?.hostMetadata?
      *   ...
      * })
      * ```
      */
      raw;
      #validatedData;
      #matchResult;
      routeIndex = 0;
      /**
      * `.path` can get the pathname of the request.
      *
      * @see {@link https://hono.dev/docs/api/request#path}
      *
      * @example
      * ```ts
      * app.get('/about/me', (c) => {
      *   const pathname = c.req.path // `/about/me`
      * })
      * ```
      */
      path;
      bodyCache = {};
      constructor(request, path = "/", matchResult = [[]]) {
        this.raw = request;
        this.path = path;
        this.#matchResult = matchResult;
      }
      param(key) {
        return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
      }
      #getDecodedParam(key) {
        const paramKey = this.#matchResult[0][this.routeIndex]?.[1][key];
        const param = this.#getParamValue(paramKey);
        return param && require_utils_url.tryDecodeURIComponent(param);
      }
      #getAllDecodedParams() {
        const decoded = {};
        const keys = Object.keys(this.#matchResult[0][this.routeIndex]?.[1] ?? {});
        for (const key of keys) {
          const value = this.#getParamValue(this.#matchResult[0][this.routeIndex][1][key]);
          if (value !== void 0) decoded[key] = require_utils_url.tryDecodeURIComponent(value);
        }
        return decoded;
      }
      #getParamValue(paramKey) {
        return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
      }
      query(key) {
        return require_utils_url.getQueryParam(this.url, key);
      }
      queries(key) {
        return require_utils_url.getQueryParams(this.url, key);
      }
      header(name) {
        if (name) return this.raw.headers.get(name) ?? void 0;
        const headerData = /* @__PURE__ */ Object.create(null);
        this.raw.headers.forEach((value, key) => {
          headerData[key] = value;
        });
        return headerData;
      }
      async parseBody(options) {
        return require_utils_body.parseBody(this, options);
      }
      #cachedBody = /* @__PURE__ */ __name((key) => {
        const { bodyCache, raw } = this;
        const cachedBody = bodyCache[key];
        if (cachedBody) return cachedBody;
        for (const anyCachedKey in bodyCache) return bodyCache[anyCachedKey].then((body) => {
          if (anyCachedKey === "json") body = JSON.stringify(body);
          const contentType = anyCachedKey === "formData" ? void 0 : raw.headers.get("content-type");
          return new Response(body, { headers: contentType ? { "Content-Type": contentType } : void 0 })[key]();
        });
        return bodyCache[key] = raw[key]();
      }, "#cachedBody");
      /**
      * `.json()` can parse Request body of type `application/json`
      *
      * @see {@link https://hono.dev/docs/api/request#json}
      *
      * @example
      * ```ts
      * app.post('/entry', async (c) => {
      *   const body = await c.req.json()
      * })
      * ```
      */
      json() {
        return this.#cachedBody("text").then((text) => JSON.parse(text));
      }
      /**
      * `.text()` can parse Request body of type `text/plain`
      *
      * @see {@link https://hono.dev/docs/api/request#text}
      *
      * @example
      * ```ts
      * app.post('/entry', async (c) => {
      *   const body = await c.req.text()
      * })
      * ```
      */
      text() {
        return this.#cachedBody("text");
      }
      /**
      * `.arrayBuffer()` parse Request body as an `ArrayBuffer`
      *
      * @see {@link https://hono.dev/docs/api/request#arraybuffer}
      *
      * @example
      * ```ts
      * app.post('/entry', async (c) => {
      *   const body = await c.req.arrayBuffer()
      * })
      * ```
      */
      arrayBuffer() {
        return this.#cachedBody("arrayBuffer");
      }
      /**
      * `.bytes()` parses the request body as a `Uint8Array`.
      *
      * @see {@link https://hono.dev/docs/api/request#bytes}
      *
      * @example
      * ```ts
      * app.post('/entry', async (c) => {
      *   const body = await c.req.bytes()
      * })
      * ```
      */
      bytes() {
        return this.#cachedBody("arrayBuffer").then((buffer) => new Uint8Array(buffer));
      }
      /**
      * Parses the request body as a `Blob`.
      * @example
      * ```ts
      * app.post('/entry', async (c) => {
      *   const body = await c.req.blob();
      * });
      * ```
      * @see https://hono.dev/docs/api/request#blob
      */
      blob() {
        return this.#cachedBody("blob");
      }
      /**
      * Parses the request body as `FormData`.
      * @example
      * ```ts
      * app.post('/entry', async (c) => {
      *   const body = await c.req.formData();
      * });
      * ```
      * @see https://hono.dev/docs/api/request#formdata
      */
      formData() {
        return this.#cachedBody("formData");
      }
      /**
      * Adds validated data to the request.
      *
      * @param target - The target of the validation.
      * @param data - The validated data to add.
      */
      addValidatedData(target, data) {
        (this.#validatedData ??= {})[target] = data;
      }
      valid(target) {
        return this.#validatedData?.[target];
      }
      /**
      * `.url` can get the request url strings.
      *
      * @see {@link https://hono.dev/docs/api/request#url}
      *
      * @example
      * ```ts
      * app.get('/about/me', (c) => {
      *   const url = c.req.url // `http://localhost:8787/about/me`
      *   ...
      * })
      * ```
      */
      get url() {
        return this.raw.url;
      }
      /**
      * `.method` can get the method name of the request.
      *
      * @see {@link https://hono.dev/docs/api/request#method}
      *
      * @example
      * ```ts
      * app.get('/about/me', (c) => {
      *   const method = c.req.method // `GET`
      * })
      * ```
      */
      get method() {
        return this.raw.method;
      }
      get [require_request_constants.GET_MATCH_RESULT]() {
        return this.#matchResult;
      }
      /**
      * `.matchedRoutes` can return a matched route in the handler
      *
      * @deprecated
      *
      * Use matchedRoutes helper defined in "hono/route" instead.
      *
      * @see {@link https://hono.dev/docs/api/request#matchedroutes}
      *
      * @example
      * ```ts
      * app.use('*', async function logger(c, next) {
      *   await next()
      *   c.req.matchedRoutes.forEach(({ handler, method, path }, i) => {
      *     const name = handler.name || (handler.length < 2 ? '[handler]' : '[middleware]')
      *     console.log(
      *       method,
      *       ' ',
      *       path,
      *       ' '.repeat(Math.max(10 - path.length, 0)),
      *       name,
      *       i === c.req.routeIndex ? '<- respond from here' : ''
      *     )
      *   })
      * })
      * ```
      */
      get matchedRoutes() {
        return this.#matchResult[0].map(([[, route]]) => route);
      }
      /**
      * `.routePath` can retrieve the path registered within the handler
      *
      * @deprecated
      *
      * Use routePath helper defined in "hono/route" instead.
      *
      * @see {@link https://hono.dev/docs/api/request#routepath}
      *
      * @example
      * ```ts
      * app.get('/posts/:id', (c) => {
      *   return c.json({ path: c.req.routePath })
      * })
      * ```
      */
      get routePath() {
        return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex].path;
      }
    };
    var cloneRawRequest = /* @__PURE__ */ __name(async (req) => {
      if (!req.raw.bodyUsed) return req.raw.clone();
      const cacheKey = Object.keys(req.bodyCache)[0];
      if (!cacheKey) throw new require_http_exception2.HTTPException(500, { message: "Cannot clone request: body was already consumed and not cached. Please use HonoRequest methods (e.g., req.json(), req.text()) instead of consuming req.raw directly." });
      let body = await req[cacheKey]();
      const headers = req.header();
      if (cacheKey === "json") {
        body = JSON.stringify(body);
        delete headers["content-length"];
      } else if (body instanceof FormData) {
        delete headers["content-type"];
        delete headers["content-length"];
      }
      const requestInit = {
        body,
        cache: req.raw.cache,
        credentials: req.raw.credentials,
        headers,
        integrity: req.raw.integrity,
        keepalive: req.raw.keepalive,
        method: req.method,
        mode: req.raw.mode,
        redirect: req.raw.redirect,
        referrer: req.raw.referrer,
        referrerPolicy: req.raw.referrerPolicy,
        signal: req.raw.signal
      };
      return new Request(req.url, requestInit);
    }, "cloneRawRequest");
    exports.HonoRequest = HonoRequest;
    exports.cloneRawRequest = cloneRawRequest;
  }
});

// node_modules/hono/dist/cjs/utils/html.js
var require_html = __commonJS({
  "node_modules/hono/dist/cjs/utils/html.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var HtmlEscapedCallbackPhase = {
      Stringify: 1,
      BeforeStream: 2,
      Stream: 3
    };
    var raw = /* @__PURE__ */ __name((value, callbacks) => {
      const escapedString = new String(value);
      escapedString.isEscaped = true;
      escapedString.callbacks = callbacks;
      return escapedString;
    }, "raw");
    var escapeRe = /[&<>'"]/;
    var stringBufferToString = /* @__PURE__ */ __name(async (buffer, callbacks) => {
      let str = "";
      callbacks ||= [];
      const resolvedBuffer = await Promise.all(buffer);
      for (let i = resolvedBuffer.length - 1; ; i--) {
        str += resolvedBuffer[i];
        i--;
        if (i < 0) break;
        let r = resolvedBuffer[i];
        if (r == null || typeof r === "boolean") continue;
        if (typeof r === "number") {
          str += r;
          continue;
        }
        if (typeof r === "object") callbacks.push(...r.callbacks || []);
        const isEscaped = r.isEscaped;
        r = await (typeof r === "object" ? r.toString() : r);
        if (typeof r === "object") callbacks.push(...r.callbacks || []);
        if (r.isEscaped ?? isEscaped) str += r;
        else {
          const buf = [str];
          escapeToBuffer(r, buf);
          str = buf[0];
        }
      }
      return raw(str, callbacks);
    }, "stringBufferToString");
    var escapeToBuffer = /* @__PURE__ */ __name((str, buffer) => {
      const match = str.search(escapeRe);
      if (match === -1) {
        buffer[0] += str;
        return;
      }
      let escape;
      let index;
      let lastIndex = 0;
      for (index = match; index < str.length; index++) {
        switch (str.charCodeAt(index)) {
          case 34:
            escape = "&quot;";
            break;
          case 39:
            escape = "&#39;";
            break;
          case 38:
            escape = "&amp;";
            break;
          case 60:
            escape = "&lt;";
            break;
          case 62:
            escape = "&gt;";
            break;
          default:
            continue;
        }
        buffer[0] += str.substring(lastIndex, index) + escape;
        lastIndex = index + 1;
      }
      buffer[0] += str.substring(lastIndex, index);
    }, "escapeToBuffer");
    var resolveCallbackSync = /* @__PURE__ */ __name((str) => {
      const callbacks = str.callbacks;
      if (!callbacks?.length) return str;
      const buffer = [str];
      const context2 = {};
      callbacks.forEach((c) => c({
        phase: HtmlEscapedCallbackPhase.Stringify,
        buffer,
        context: context2
      }));
      return buffer[0];
    }, "resolveCallbackSync");
    var resolveCallback = /* @__PURE__ */ __name(async (str, phase, preserveCallbacks, context2, buffer) => {
      if (typeof str === "object" && !(str instanceof String)) {
        if (!(str instanceof Promise)) str = str.toString();
        if (str instanceof Promise) str = await str;
      }
      const callbacks = str.callbacks;
      if (!callbacks?.length) return Promise.resolve(str);
      if (buffer) buffer[0] += str;
      else buffer = [str];
      const resStr = Promise.all(callbacks.map((c) => c({
        phase,
        buffer,
        context: context2
      }))).then((res) => Promise.all(res.filter(Boolean).map((str2) => resolveCallback(str2, phase, false, context2, buffer))).then(() => buffer[0]));
      if (preserveCallbacks) return raw(await resStr, callbacks);
      else return resStr;
    }, "resolveCallback");
    exports.HtmlEscapedCallbackPhase = HtmlEscapedCallbackPhase;
    exports.escapeToBuffer = escapeToBuffer;
    exports.raw = raw;
    exports.resolveCallback = resolveCallback;
    exports.resolveCallbackSync = resolveCallbackSync;
    exports.stringBufferToString = stringBufferToString;
  }
});

// node_modules/hono/dist/cjs/context.js
var require_context = __commonJS({
  "node_modules/hono/dist/cjs/context.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_request2 = require_request();
    var require_utils_html = require_html();
    var TEXT_PLAIN = "text/plain; charset=UTF-8";
    var setDefaultContentType = /* @__PURE__ */ __name((contentType, headers) => {
      return {
        "Content-Type": contentType,
        ...headers
      };
    }, "setDefaultContentType");
    var createResponseInstance = /* @__PURE__ */ __name((body, init) => new Response(body, init), "createResponseInstance");
    var Context = class {
      static {
        __name(this, "Context");
      }
      #rawRequest;
      #req;
      /**
      * `.env` can get bindings (environment variables, secrets, KV namespaces, D1 database, R2 bucket etc.) in Cloudflare Workers.
      *
      * @see {@link https://hono.dev/docs/api/context#env}
      *
      * @example
      * ```ts
      * // Environment object for Cloudflare Workers
      * app.get('*', async c => {
      *   const counter = c.env.COUNTER
      * })
      * ```
      */
      env = {};
      #var;
      finalized = false;
      /**
      * `.error` can get the error object from the middleware if the Handler throws an error.
      *
      * @see {@link https://hono.dev/docs/api/context#error}
      *
      * @example
      * ```ts
      * app.use('*', async (c, next) => {
      *   await next()
      *   if (c.error) {
      *     // do something...
      *   }
      * })
      * ```
      */
      error;
      #status;
      #executionCtx;
      #res;
      #layout;
      #renderer;
      #notFoundHandler;
      #preparedHeaders;
      #matchResult;
      #path;
      /**
      * Creates an instance of the Context class.
      *
      * @param req - The Request object.
      * @param options - Optional configuration options for the context.
      */
      constructor(req, options) {
        this.#rawRequest = req;
        if (options) {
          this.#executionCtx = options.executionCtx;
          this.env = options.env;
          this.#notFoundHandler = options.notFoundHandler;
          this.#path = options.path;
          this.#matchResult = options.matchResult;
        }
      }
      /**
      * `.req` is the instance of {@link HonoRequest}.
      */
      get req() {
        this.#req ??= new require_request2.HonoRequest(this.#rawRequest, this.#path, this.#matchResult);
        return this.#req;
      }
      /**
      * @see {@link https://hono.dev/docs/api/context#event}
      * The FetchEvent associated with the current request.
      *
      * @throws Will throw an error if the context does not have a FetchEvent.
      */
      get event() {
        if (this.#executionCtx && "respondWith" in this.#executionCtx) return this.#executionCtx;
        else throw Error("This context has no FetchEvent");
      }
      /**
      * @see {@link https://hono.dev/docs/api/context#executionctx}
      * The ExecutionContext associated with the current request.
      *
      * @throws Will throw an error if the context does not have an ExecutionContext.
      */
      get executionCtx() {
        if (this.#executionCtx) return this.#executionCtx;
        else throw Error("This context has no ExecutionContext");
      }
      /**
      * @see {@link https://hono.dev/docs/api/context#res}
      * The Response object for the current request.
      */
      get res() {
        return this.#res ||= createResponseInstance(null, { headers: this.#preparedHeaders ??= new Headers() });
      }
      /**
      * Sets the Response object for the current request.
      *
      * @param _res - The Response object to set.
      */
      set res(_res) {
        if (this.#res && _res) {
          _res = createResponseInstance(_res.body, _res);
          for (const [k, v] of this.#res.headers.entries()) {
            if (k === "content-type") continue;
            if (k === "set-cookie") {
              const cookies = this.#res.headers.getSetCookie();
              _res.headers.delete("set-cookie");
              for (const cookie of cookies) _res.headers.append("set-cookie", cookie);
            } else _res.headers.set(k, v);
          }
        }
        this.#res = _res;
        this.finalized = true;
      }
      /**
      * `.render()` can create a response within a layout.
      *
      * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
      *
      * @example
      * ```ts
      * app.get('/', (c) => {
      *   return c.render('Hello!')
      * })
      * ```
      */
      render = /* @__PURE__ */ __name((...args) => {
        this.#renderer ??= (content) => this.html(content);
        return this.#renderer(...args);
      }, "render");
      /**
      * Sets the layout for the response.
      *
      * @param layout - The layout to set.
      * @returns The layout function.
      */
      setLayout = /* @__PURE__ */ __name((layout) => this.#layout = layout, "setLayout");
      /**
      * Gets the current layout for the response.
      *
      * @returns The current layout function.
      */
      getLayout = /* @__PURE__ */ __name(() => this.#layout, "getLayout");
      /**
      * `.setRenderer()` can set the layout in the custom middleware.
      *
      * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
      *
      * @example
      * ```tsx
      * app.use('*', async (c, next) => {
      *   c.setRenderer((content) => {
      *     return c.html(
      *       <html>
      *         <body>
      *           <p>{content}</p>
      *         </body>
      *       </html>
      *     )
      *   })
      *   await next()
      * })
      * ```
      */
      setRenderer = /* @__PURE__ */ __name((renderer) => {
        this.#renderer = renderer;
      }, "setRenderer");
      /**
      * `.header()` can set headers.
      *
      * @see {@link https://hono.dev/docs/api/context#header}
      *
      * @example
      * ```ts
      * app.get('/welcome', (c) => {
      *   // Set headers
      *   c.header('X-Message', 'Hello!')
      *   c.header('Content-Type', 'text/plain')
      *
      *   // Append multiple headers using the append option (e.g. Vary)
      *   c.header('Vary', 'Accept-Encoding', { append: true })
      *   c.header('Vary', 'User-Agent', { append: true })
      *
      *   return c.body('Thank you for coming')
      * })
      * ```
      */
      header = /* @__PURE__ */ __name((name, value, options) => {
        if (this.finalized && !this.#res.bodyUsed) this.#res = createResponseInstance(this.#res.body, this.#res);
        const headers = this.#res ? this.#res.headers : this.#preparedHeaders ??= new Headers();
        if (value === void 0) headers.delete(name);
        else if (options?.append) headers.append(name, value);
        else headers.set(name, value);
      }, "header");
      status = /* @__PURE__ */ __name((status) => {
        this.#status = status;
      }, "status");
      /**
      * `.set()` can set the value specified by the key.
      *
      * @see {@link https://hono.dev/docs/api/context#set-get}
      *
      * @example
      * ```ts
      * app.use('*', async (c, next) => {
      *   c.set('message', 'Hono is hot!!')
      *   await next()
      * })
      * ```
      */
      set = /* @__PURE__ */ __name((key, value) => {
        this.#var ??= /* @__PURE__ */ new Map();
        this.#var.set(key, value);
      }, "set");
      /**
      * `.get()` can use the value specified by the key.
      *
      * @see {@link https://hono.dev/docs/api/context#set-get}
      *
      * @example
      * ```ts
      * app.get('/', (c) => {
      *   const message = c.get('message')
      *   return c.text(`The message is "${message}"`)
      * })
      * ```
      */
      get = /* @__PURE__ */ __name((key) => {
        return this.#var ? this.#var.get(key) : void 0;
      }, "get");
      /**
      * `.var` can access the value of a variable.
      *
      * @see {@link https://hono.dev/docs/api/context#var}
      *
      * @example
      * ```ts
      * const result = c.var.client.oneMethod()
      * ```
      */
      get var() {
        if (!this.#var) return {};
        return Object.fromEntries(this.#var);
      }
      #newResponse(data, arg, headers) {
        let responseHeaders = this.#res ? new Headers(this.#res.headers) : this.#preparedHeaders;
        if (typeof arg === "object" && arg.headers) {
          responseHeaders ??= new Headers();
          for (const [key, value] of new Headers(arg.headers)) if (key === "set-cookie") responseHeaders.append(key, value);
          else responseHeaders.set(key, value);
        }
        if (headers) {
          if (!responseHeaders) {
            let count3 = 0;
            for (const k in headers) if (++count3 > 1 || typeof headers[k] !== "string") {
              responseHeaders = new Headers();
              break;
            }
          }
          if (responseHeaders) for (const k in headers) {
            const v = headers[k];
            if (typeof v === "string") responseHeaders.set(k, v);
            else {
              responseHeaders.delete(k);
              for (const v2 of v) responseHeaders.append(k, v2);
            }
          }
        }
        const status = typeof arg === "number" ? arg : arg?.status ?? this.#status;
        return createResponseInstance(data, {
          status,
          headers: responseHeaders ?? headers
        });
      }
      newResponse = /* @__PURE__ */ __name((...args) => this.#newResponse(...args), "newResponse");
      /**
      * `.body()` can return the HTTP response.
      * You can set headers with `.header()` and set HTTP status code with `.status`.
      * This can also be set in `.text()`, `.json()` and so on.
      *
      * @see {@link https://hono.dev/docs/api/context#body}
      *
      * @example
      * ```ts
      * app.get('/welcome', (c) => {
      *   // Set headers
      *   c.header('X-Message', 'Hello!')
      *   c.header('Content-Type', 'text/plain')
      *   // Set HTTP status code
      *   c.status(201)
      *
      *   // Return the response body
      *   return c.body('Thank you for coming')
      * })
      * ```
      */
      body = /* @__PURE__ */ __name((data, arg, headers) => this.#newResponse(data, arg, headers), "body");
      /**
      * `.text()` can render text as `Content-Type:text/plain`.
      *
      * @see {@link https://hono.dev/docs/api/context#text}
      *
      * @example
      * ```ts
      * app.get('/say', (c) => {
      *   return c.text('Hello!')
      * })
      * ```
      */
      text = /* @__PURE__ */ __name((text, arg, headers) => {
        return !this.#preparedHeaders && !this.#status && !arg && !headers && !this.finalized ? new Response(text) : this.#newResponse(text, arg, setDefaultContentType(TEXT_PLAIN, headers));
      }, "text");
      /**
      * `.json()` can render JSON as `Content-Type:application/json`.
      *
      * @see {@link https://hono.dev/docs/api/context#json}
      *
      * @example
      * ```ts
      * app.get('/api', (c) => {
      *   return c.json({ message: 'Hello!' })
      * })
      * ```
      */
      json = /* @__PURE__ */ __name((object, arg, headers) => {
        return this.#newResponse(JSON.stringify(object), arg, setDefaultContentType("application/json", headers));
      }, "json");
      html = /* @__PURE__ */ __name((html, arg, headers) => {
        const res = /* @__PURE__ */ __name((html2) => this.#newResponse(html2, arg, setDefaultContentType("text/html; charset=UTF-8", headers)), "res");
        return typeof html === "object" ? require_utils_html.resolveCallback(html, require_utils_html.HtmlEscapedCallbackPhase.Stringify, false, {}).then(res) : res(html);
      }, "html");
      /**
      * `.redirect()` can Redirect, default status code is 302.
      *
      * @see {@link https://hono.dev/docs/api/context#redirect}
      *
      * @example
      * ```ts
      * app.get('/redirect', (c) => {
      *   return c.redirect('/')
      * })
      * app.get('/redirect-permanently', (c) => {
      *   return c.redirect('/', 301)
      * })
      * ```
      */
      redirect = /* @__PURE__ */ __name((location, status) => {
        const locationString = String(location);
        this.header("Location", !/[^\x00-\xFF]/.test(locationString) ? locationString : encodeURI(locationString));
        return this.newResponse(null, status ?? 302);
      }, "redirect");
      /**
      * `.notFound()` can return the Not Found Response.
      *
      * @see {@link https://hono.dev/docs/api/context#notfound}
      *
      * @example
      * ```ts
      * app.get('/notfound', (c) => {
      *   return c.notFound()
      * })
      * ```
      */
      notFound = /* @__PURE__ */ __name(() => {
        this.#notFoundHandler ??= () => createResponseInstance();
        return this.#notFoundHandler(this);
      }, "notFound");
    };
    exports.Context = Context;
    exports.TEXT_PLAIN = TEXT_PLAIN;
  }
});

// node_modules/hono/dist/cjs/compose.js
var require_compose = __commonJS({
  "node_modules/hono/dist/cjs/compose.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var compose = /* @__PURE__ */ __name((middleware, onError, onNotFound) => {
      return (context2, next) => {
        let index = -1;
        return dispatch(0);
        async function dispatch(i) {
          if (i <= index) throw new Error("next() called multiple times");
          index = i;
          let res;
          let isError = false;
          let handler;
          if (middleware[i]) {
            handler = middleware[i][0][0];
            context2.req.routeIndex = i;
          } else handler = i === middleware.length && next || void 0;
          if (handler) try {
            res = await handler(context2, () => dispatch(i + 1));
          } catch (err) {
            if (err instanceof Error && onError) {
              context2.error = err;
              res = await onError(err, context2);
              isError = true;
            } else throw err;
          }
          else if (context2.finalized === false && onNotFound) res = await onNotFound(context2);
          if (res && (context2.finalized === false || isError)) context2.res = res;
          return context2;
        }
        __name(dispatch, "dispatch");
      };
    }, "compose");
    exports.compose = compose;
  }
});

// node_modules/hono/dist/cjs/helper/route/index.js
var require_route = __commonJS({
  "node_modules/hono/dist/cjs/helper/route/index.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_request_constants = require_constants();
    var require_utils_url = require_url();
    var matchedRoutes = /* @__PURE__ */ __name((c) => c.req[require_request_constants.GET_MATCH_RESULT][0].map(([[, route]]) => route), "matchedRoutes");
    var routePath = /* @__PURE__ */ __name((c, index) => matchedRoutes(c).at(index ?? c.req.routeIndex)?.path ?? "", "routePath");
    var baseRoutePath = /* @__PURE__ */ __name((c, index) => matchedRoutes(c).at(index ?? c.req.routeIndex)?.basePath ?? "", "baseRoutePath");
    var basePathCacheMap = /* @__PURE__ */ new WeakMap();
    var basePath = /* @__PURE__ */ __name((c, index) => {
      index ??= c.req.routeIndex;
      const cache2 = basePathCacheMap.get(c) || [];
      if (typeof cache2[index] === "string") return cache2[index];
      let result;
      const rp = baseRoutePath(c, index);
      if (!/[:*]/.test(rp)) result = rp;
      else {
        const paths = require_utils_url.splitRoutingPath(rp);
        const reqPath = c.req.path;
        let basePathLength = 0;
        for (let i = 0, len = paths.length; i < len; i++) {
          const pattern = require_utils_url.getPattern(paths[i], paths[i + 1]);
          if (pattern) {
            const re = pattern[2] === true || pattern === "*" ? /[^\/]+/ : pattern[2];
            const restPath = reqPath.substring(basePathLength + 1);
            const segment = restPath.split("/", 1)[0];
            basePathLength += (restPath.match(re)?.[0] ?? (re.test(segment) ? segment : "")).length;
          } else basePathLength += paths[i].length;
          basePathLength += 1;
        }
        result = reqPath.substring(0, basePathLength);
      }
      cache2[index] = result;
      basePathCacheMap.set(c, cache2);
      return result;
    }, "basePath");
    exports.basePath = basePath;
    exports.baseRoutePath = baseRoutePath;
    exports.matchedRoutes = matchedRoutes;
    exports.routePath = routePath;
  }
});

// node_modules/hono/dist/cjs/router.js
var require_router = __commonJS({
  "node_modules/hono/dist/cjs/router.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var METHOD_NAME_ALL = "ALL";
    var METHOD_NAME_ALL_LOWERCASE = "all";
    var METHODS = [
      "get",
      "post",
      "put",
      "delete",
      "options",
      "patch",
      "query"
    ];
    var MESSAGE_MATCHER_IS_ALREADY_BUILT = "Can not add a route since the matcher is already built.";
    var UnsupportedPathError = class extends Error {
      static {
        __name(this, "UnsupportedPathError");
      }
    };
    exports.MESSAGE_MATCHER_IS_ALREADY_BUILT = MESSAGE_MATCHER_IS_ALREADY_BUILT;
    exports.METHODS = METHODS;
    exports.METHOD_NAME_ALL = METHOD_NAME_ALL;
    exports.METHOD_NAME_ALL_LOWERCASE = METHOD_NAME_ALL_LOWERCASE;
    exports.UnsupportedPathError = UnsupportedPathError;
  }
});

// node_modules/hono/dist/cjs/utils/constants.js
var require_constants2 = __commonJS({
  "node_modules/hono/dist/cjs/utils/constants.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var COMPOSED_HANDLER = "__COMPOSED_HANDLER";
    exports.COMPOSED_HANDLER = COMPOSED_HANDLER;
  }
});

// node_modules/hono/dist/cjs/utils/mount.js
var require_mount = __commonJS({
  "node_modules/hono/dist/cjs/utils/mount.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_http_exception2 = require_http_exception();
    var require_request_constants = require_constants();
    var require_utils_url = require_url();
    var countTrailingSlashes = /* @__PURE__ */ __name((path) => {
      let index = path.length;
      while (index > 0 && path.charCodeAt(index - 1) === 47) index--;
      return path.length - index;
    }, "countTrailingSlashes");
    var getPathPrefixLength = /* @__PURE__ */ __name((c, pathPrefix, routePath) => {
      if (!/[:*]/.test(pathPrefix)) return pathPrefix.length;
      const path = c.req.path;
      const matchResult = c.req[require_request_constants.GET_MATCH_RESULT];
      const paramNames = /* @__PURE__ */ new Set();
      let length = 0;
      for (const part of require_utils_url.splitRoutingPath(pathPrefix)) {
        if (part[0] === ":" && part.endsWith("}?")) throw new Error(`mount(): Optional regular expression parameters are not supported in "${routePath}".`);
        const pattern = require_utils_url.getPattern(part);
        if (pattern && pattern !== "*") {
          const name = pattern[1];
          if (paramNames.has(name)) throw new Error(`mount(): Duplicate path parameter "${name}" in "${routePath}".`);
          paramNames.add(name);
        }
        if (pattern && pattern !== "*" && pattern[2] !== true) {
          const value = matchResult.length === 2 ? matchResult[1][matchResult[0][c.req.routeIndex][1][pattern[1]]] : matchResult[0][c.req.routeIndex][1][pattern[1]];
          length += value.length + 1;
        } else if (pattern || part.endsWith("*")) {
          const end = path.indexOf("/", length + 1);
          length = end === -1 ? path.length : end;
        } else length += part.length + 1;
      }
      return length;
    }, "getPathPrefixLength");
    var createMountedRequest = /* @__PURE__ */ __name((c, pathPrefix, routePath) => {
      if (/[^/]\*$/.test(routePath)) throw new Error(`mount(): Wildcard must follow "/" in "${routePath}".`);
      const prefixLength = getPathPrefixLength(c, pathPrefix, routePath);
      const path = c.req.path.slice(prefixLength) || "/";
      if (prefixLength > c.req.path.length || path[0] !== "/" || /\/(?:\.|%2e){1,2}(?:\/|$)/i.test(path)) throw new require_http_exception2.HTTPException(400, { message: "Invalid mounted path" });
      const rawUrl = c.req.raw.url;
      if (/^[^/?#]*\/\/[^/?#\\]*[?#\\]/.test(rawUrl)) throw new require_http_exception2.HTTPException(400, { message: "Invalid mounted path" });
      const rawPathEnd = rawUrl.search(/[?#]/);
      const rawTrailingSlashes = countTrailingSlashes(rawPathEnd === -1 ? rawUrl : rawUrl.slice(0, rawPathEnd));
      if (rawTrailingSlashes > 1 && countTrailingSlashes(c.req.path) === rawTrailingSlashes - 1) throw new require_http_exception2.HTTPException(400, { message: "Invalid mounted path" });
      const url = new URL(rawUrl);
      url.pathname = path.replace(/[\\\t\n\r]/g, encodeURIComponent);
      if (path.includes("%")) {
        let decoded;
        try {
          decoded = decodeURI(path);
        } catch {
        }
        if (decoded === void 0) {
          if (require_utils_url.tryDecode(url.pathname, (value) => decodeURI(value.replace(/%25/g, "%2525"))) !== path) throw new require_http_exception2.HTTPException(400, { message: "Invalid mounted path" });
        }
      }
      return new Request(url, c.req.raw);
    }, "createMountedRequest");
    exports.createMountedRequest = createMountedRequest;
  }
});

// node_modules/hono/dist/cjs/hono-base.js
var require_hono_base = __commonJS({
  "node_modules/hono/dist/cjs/hono-base.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_compose2 = require_compose();
    var require_utils_url = require_url();
    var require_context2 = require_context();
    var require_helper_route_index = require_route();
    var require_router5 = require_router();
    var require_utils_constants = require_constants2();
    var require_utils_mount = require_mount();
    var notFoundHandler = /* @__PURE__ */ __name((c) => {
      return c.text("404 Not Found", 404);
    }, "notFoundHandler");
    var errorHandler = /* @__PURE__ */ __name((err, c) => {
      if ("getResponse" in err) {
        const res = err.getResponse();
        return c.newResponse(res.body, res);
      }
      console.error(err);
      return c.text("Internal Server Error", 500);
    }, "errorHandler");
    var Hono = class Hono2 {
      static {
        __name(this, "Hono");
      }
      get;
      post;
      put;
      delete;
      options;
      patch;
      query;
      all;
      on;
      use;
      router;
      getPath;
      _basePath = "/";
      #path = "/";
      routes = [];
      constructor(options = {}) {
        [...require_router5.METHODS, "all"].forEach((method) => {
          this[method] = (args1, ...args) => {
            const methodName = method.toUpperCase();
            if (typeof args1 === "string") this.#path = args1;
            else this.#addRoute(methodName, this.#path, args1);
            args.forEach((handler) => {
              this.#addRoute(methodName, this.#path, handler);
            });
            return this;
          };
        });
        this.on = (method, path, ...handlers) => {
          for (const p of [path].flat()) {
            this.#path = p;
            for (const m of [method].flat()) {
              const methodName = m.toUpperCase();
              for (const handler of handlers) this.#addRoute(methodName, this.#path, handler);
            }
          }
          return this;
        };
        this.use = (arg1, ...handlers) => {
          if (typeof arg1 === "string") this.#path = arg1;
          else {
            this.#path = "*";
            handlers.unshift(arg1);
          }
          handlers.forEach((handler) => {
            this.#addRoute("ALL", this.#path, handler);
          });
          return this;
        };
        const { strict, ...optionsWithoutStrict } = options;
        Object.assign(this, optionsWithoutStrict);
        this.getPath = strict ?? true ? options.getPath ?? require_utils_url.getPath : require_utils_url.getPathNoStrict;
      }
      #clone() {
        const clone = new Hono2({
          router: this.router,
          getPath: this.getPath
        });
        clone.errorHandler = this.errorHandler;
        clone.#notFoundHandler = this.#notFoundHandler;
        clone.routes = this.routes;
        return clone;
      }
      #notFoundHandler = notFoundHandler;
      errorHandler = errorHandler;
      /**
      * `.route()` allows grouping other Hono instance in routes.
      *
      * @see {@link https://hono.dev/docs/api/routing#grouping}
      *
      * @param {string} path - base Path
      * @param {Hono} app - other Hono instance
      * @returns {Hono} routed Hono instance
      *
      * @example
      * ```ts
      * const app = new Hono()
      * const app2 = new Hono()
      *
      * app2.get("/user", (c) => c.text("user"))
      * app.route("/api", app2) // GET /api/user
      * ```
      */
      route(path, app2) {
        const subApp = this.basePath(path);
        app2.routes.map((r) => {
          let handler;
          if (app2.errorHandler === errorHandler) handler = r.handler;
          else {
            handler = /* @__PURE__ */ __name(async (c, next) => (await require_compose2.compose([], app2.errorHandler)(c, () => r.handler(c, next))).res, "handler");
            handler[require_utils_constants.COMPOSED_HANDLER] = r.handler;
          }
          subApp.#addRoute(r.method, r.path, handler, r.basePath);
        });
        return this;
      }
      /**
      * `.basePath()` allows base paths to be specified.
      *
      * @see {@link https://hono.dev/docs/api/routing#base-path}
      *
      * @param {string} path - base Path
      * @returns {Hono} changed Hono instance
      *
      * @example
      * ```ts
      * const api = new Hono().basePath('/api')
      * ```
      */
      basePath(path) {
        const subApp = this.#clone();
        subApp._basePath = require_utils_url.mergePath(this._basePath, path);
        return subApp;
      }
      /**
      * `.onError()` handles an error and returns a customized Response.
      *
      * @see {@link https://hono.dev/docs/api/hono#error-handling}
      *
      * @param {ErrorHandler} handler - request Handler for error
      * @returns {Hono} changed Hono instance
      *
      * @example
      * ```ts
      * app.onError((err, c) => {
      *   console.error(`${err}`)
      *   return c.text('Custom Error Message', 500)
      * })
      * ```
      */
      onError = /* @__PURE__ */ __name((handler) => {
        this.errorHandler = handler;
        return this;
      }, "onError");
      /**
      * `.notFound()` allows you to customize a Not Found Response.
      *
      * @see {@link https://hono.dev/docs/api/hono#not-found}
      *
      * @param {NotFoundHandler} handler - request handler for not-found
      * @returns {Hono} changed Hono instance
      *
      * @example
      * ```ts
      * app.notFound((c) => {
      *   return c.text('Custom 404 Message', 404)
      * })
      * ```
      */
      notFound = /* @__PURE__ */ __name((handler) => {
        this.#notFoundHandler = handler;
        return this;
      }, "notFound");
      /**
      * `.mount()` allows you to mount applications built with other frameworks into your Hono application.
      *
      * @deprecated Use `mount()` from `hono/mount` instead. `.mount()` will be removed in v5.
      *
      * @see {@link https://hono.dev/docs/api/hono#mount}
      *
      * @param {string} path - base Path
      * @param {Function} applicationHandler - other Request Handler
      * @param {MountOptions} [options] - options of `.mount()`
      * @returns {Hono} mounted Hono instance
      * @throws {Error} If automatic request rewriting encounters duplicate path parameter names or an optional regular expression parameter.
      * @throws {HTTPException} With status 400 if automatic request rewriting cannot safely preserve the routed path.
      *
      * @example
      * ```ts
      * import { Router as IttyRouter } from 'itty-router'
      * import { Hono } from 'hono'
      * // Create itty-router application
      * const ittyRouter = IttyRouter()
      * // GET /itty-router/hello
      * ittyRouter.get('/hello', () => new Response('Hello from itty-router'))
      *
      * const app = new Hono()
      * app.mount('/itty-router', ittyRouter.handle)
      * ```
      *
      * @example
      * ```ts
      * const app = new Hono()
      * // Send the request to another application without modification.
      * app.mount('/app', anotherApp, {
      *   replaceRequest: (req) => req,
      * })
      * ```
      */
      mount(path, applicationHandler, options) {
        let replaceRequest;
        let optionHandler;
        if (options) {
          if (typeof options === "function") optionHandler = options;
          else {
            optionHandler = options.optionHandler;
            if (options.replaceRequest === false) replaceRequest = /* @__PURE__ */ __name((request) => request, "replaceRequest");
            else replaceRequest = options.replaceRequest;
          }
        }
        const getOptions = optionHandler ? (c) => {
          const options2 = optionHandler(c);
          return Array.isArray(options2) ? options2 : [options2];
        } : (c) => {
          let executionContext = void 0;
          try {
            executionContext = c.executionCtx;
          } catch {
          }
          return [c.env, executionContext];
        };
        const defaultReplaceRequest = /* @__PURE__ */ __name((c) => {
          const mountedRoutePath = require_helper_route_index.routePath(c);
          return require_utils_mount.createMountedRequest(c, mountedRoutePath.replace(/\/?\*$/, ""), mountedRoutePath);
        }, "defaultReplaceRequest");
        const handler = /* @__PURE__ */ __name(async (c, next) => {
          const res = await applicationHandler(replaceRequest ? replaceRequest(c.req.raw) : defaultReplaceRequest(c), ...getOptions(c));
          if (res) return res;
          await next();
        }, "handler");
        this.#addRoute("ALL", /(?:^|\/)\*$/.test(path) ? path : require_utils_url.mergePath(path, "*"), handler);
        return this;
      }
      #addRoute(method, path, handler, baseRoutePath) {
        path = require_utils_url.mergePath(this._basePath, path);
        const r = {
          basePath: baseRoutePath !== void 0 ? require_utils_url.mergePath(this._basePath, baseRoutePath) : this._basePath,
          path,
          method,
          handler
        };
        this.router.add(method, path, [handler, r]);
        this.routes.push(r);
      }
      #handleError(err, c) {
        if (err instanceof Error) return this.errorHandler(err, c);
        throw err;
      }
      #dispatch(request, executionCtx, env2, method) {
        if (method === "HEAD") return (async () => new Response(null, await this.#dispatch(request, executionCtx, env2, "GET")))();
        const path = this.getPath(request, { env: env2 });
        const matchResult = this.router.match(method, path);
        const c = new require_context2.Context(request, {
          path,
          matchResult,
          env: env2,
          executionCtx,
          notFoundHandler: this.#notFoundHandler
        });
        if (matchResult[0].length === 1) {
          let res;
          try {
            res = matchResult[0][0][0][0](c, async () => {
              c.res = await this.#notFoundHandler(c);
            });
          } catch (err) {
            return this.#handleError(err, c);
          }
          return res instanceof Promise ? res.then((resolved) => resolved || (c.finalized ? c.res : this.#notFoundHandler(c))).catch((err) => this.#handleError(err, c)) : res ?? this.#notFoundHandler(c);
        }
        const composed = require_compose2.compose(matchResult[0], this.errorHandler, this.#notFoundHandler);
        return (async () => {
          try {
            const context2 = await composed(c);
            if (!context2.finalized) throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");
            return context2.res;
          } catch (err) {
            return this.#handleError(err, c);
          }
        })();
      }
      /**
      * `.fetch()` will be entry point of your app.
      *
      * @see {@link https://hono.dev/docs/api/hono#fetch}
      *
      * @param {Request} request - request Object of request
      * @param {Env} env - env Object
      * @param {ExecutionContext} executionCtx - context of execution
      * @returns {Response | Promise<Response>} response of request
      *
      */
      fetch = /* @__PURE__ */ __name((request, ...rest) => {
        return this.#dispatch(request, rest[1], rest[0], request.method);
      }, "fetch");
      /**
      * `.request()` is a useful method for testing.
      * You can pass a URL or pathname to send a GET request.
      * app will return a Response object.
      * ```ts
      * test('GET /hello is ok', async () => {
      *   const res = await app.request('/hello')
      *   expect(res.status).toBe(200)
      * })
      * ```
      * @see https://hono.dev/docs/api/hono#request
      */
      request = /* @__PURE__ */ __name((input, requestInit, Env, executionCtx) => {
        if (input instanceof Request) return this.fetch(requestInit ? new Request(input, requestInit) : input, Env, executionCtx);
        input = input.toString();
        return this.fetch(new Request(/^https?:\/\//.test(input) ? input : `http://localhost${require_utils_url.mergePath("/", input)}`, requestInit), Env, executionCtx);
      }, "request");
      /**
      * `.fire()` automatically adds a global fetch event listener.
      * This can be useful for environments that adhere to the Service Worker API, such as non-ES module Cloudflare Workers.
      * @deprecated
      * Use `fire` from `hono/service-worker` instead.
      * ```ts
      * import { Hono } from 'hono'
      * import { fire } from 'hono/service-worker'
      *
      * const app = new Hono()
      * // ...
      * fire(app)
      * ```
      * @see https://hono.dev/docs/api/hono#fire
      * @see https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
      * @see https://developers.cloudflare.com/workers/reference/migrate-to-module-workers/
      */
      fire = /* @__PURE__ */ __name(() => {
        addEventListener("fetch", (event) => {
          event.respondWith(this.#dispatch(event.request, event, void 0, event.request.method));
        });
      }, "fire");
    };
    exports.HonoBase = Hono;
  }
});

// node_modules/hono/dist/cjs/router/utils.js
var require_utils = __commonJS({
  "node_modules/hono/dist/cjs/router/utils.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var createNullObject = /* @__PURE__ */ __name(() => /* @__PURE__ */ Object.create(null), "createNullObject");
    exports.createNullObject = createNullObject;
  }
});

// node_modules/hono/dist/cjs/router/reg-exp-router/matcher.js
var require_matcher = __commonJS({
  "node_modules/hono/dist/cjs/router/reg-exp-router/matcher.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    require_router();
    var emptyParam = [];
    function match(method, path) {
      const matchers = this.buildAllMatchers();
      const match2 = /* @__PURE__ */ __name(((method2, path2) => {
        const matcher = matchers[method2] || matchers["ALL"];
        const staticMatch = matcher[2][path2];
        if (staticMatch) return staticMatch;
        const match3 = path2.match(matcher[0]);
        if (!match3) return [[], emptyParam];
        const index = match3.indexOf("", 1);
        return [matcher[1][index], match3];
      }), "match");
      this.match = match2;
      return match2(method, path);
    }
    __name(match, "match");
    exports.emptyParam = emptyParam;
    exports.match = match;
  }
});

// node_modules/hono/dist/cjs/router/reg-exp-router/node.js
var require_node = __commonJS({
  "node_modules/hono/dist/cjs/router/reg-exp-router/node.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_router_utils = require_utils();
    var LABEL_REG_EXP_STR = "[^/]+";
    var ONLY_WILDCARD_REG_EXP_STR = "[^]*";
    var TAIL_WILDCARD_REG_EXP_STR = "(?:|/[^]*)";
    var PATH_ERROR = /* @__PURE__ */ Symbol();
    var regExpMetaChars = /* @__PURE__ */ new Set(".\\+*[^]$()");
    function compareKey(a, b) {
      if (a.length === 1) return b.length === 1 ? a < b ? -1 : 1 : -1;
      if (b.length === 1) return 1;
      if (a === "[^]*" || a === "(?:|/[^]*)") return b === "[^]*" ? -1 : 1;
      else if (b === "[^]*" || b === "(?:|/[^]*)") return -1;
      if (a === "[^/]+") return 1;
      else if (b === "[^/]+") return -1;
      return a.length === b.length ? a < b ? -1 : 1 : b.length - a.length;
    }
    __name(compareKey, "compareKey");
    var Node = class Node2 {
      static {
        __name(this, "Node");
      }
      #index;
      #varIndex;
      #children = require_router_utils.createNullObject();
      insert(tokens, index, paramMap, context2, keys) {
        let node = this;
        for (let i = 0, len = tokens.length; i < len; i++) {
          const token = tokens[i];
          const pattern = token.length === 1 ? token === "*" ? i === len - 1 ? [
            "",
            "",
            ONLY_WILDCARD_REG_EXP_STR
          ] : [
            "",
            "",
            LABEL_REG_EXP_STR
          ] : null : token === "/*" ? [
            "",
            "",
            TAIL_WILDCARD_REG_EXP_STR
          ] : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
          let nextNode;
          if (pattern) {
            const name = pattern[1];
            let regexpStr = pattern[2] || "[^/]+";
            if (name && pattern[2]) {
              if (new RegExp(regexpStr).test("")) throw PATH_ERROR;
              regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
              if (/\((?!\?:)/.test(regexpStr)) throw PATH_ERROR;
              if (regexpStr.length === 1 && regExpMetaChars.has(regexpStr)) throw PATH_ERROR;
            }
            keys.push(regexpStr);
            nextNode = node.#children[regexpStr];
            if (!nextNode) {
              if (regexpStr !== "[^]*" && regexpStr !== "(?:|/[^]*)") {
                for (const k in node.#children) if ((regexpStr.length > 1 || k.length > 1) && k !== "[^]*" && k !== "(?:|/[^]*)") throw PATH_ERROR;
              }
              nextNode = node.#children[regexpStr] = new Node2();
            }
            if (name !== "") {
              nextNode.#varIndex ??= context2.varIndex++;
              paramMap.push([name, nextNode.#varIndex]);
            }
          } else {
            keys.push(token);
            nextNode = node.#children[token];
            if (!nextNode) {
              for (const k in node.#children) if (k.length > 1 && k !== "[^]*" && k !== "(?:|/[^]*)") throw PATH_ERROR;
              nextNode = node.#children[token] = new Node2();
            }
          }
          node = nextNode;
        }
        if (node.#index !== void 0) throw PATH_ERROR;
        node.#index = index;
      }
      buildRegExpStr() {
        const strList = Object.keys(this.#children).sort(compareKey).map((k) => {
          const c = this.#children[k];
          const childStr = c.buildRegExpStr();
          return childStr === "" ? "" : (typeof c.#varIndex === "number" ? `(${k})@${c.#varIndex}` : regExpMetaChars.has(k) ? `\\${k}` : k) + childStr;
        }).filter(Boolean);
        if (typeof this.#index === "number" && this.#index !== -1) strList.unshift(`#${this.#index}`);
        if (strList.length === 0) return "";
        if (strList.length === 1) return strList[0];
        return "(?:" + strList.join("|") + ")";
      }
    };
    exports.LABEL_REG_EXP_STR = LABEL_REG_EXP_STR;
    exports.Node = Node;
    exports.ONLY_WILDCARD_REG_EXP_STR = ONLY_WILDCARD_REG_EXP_STR;
    exports.PATH_ERROR = PATH_ERROR;
    exports.TAIL_WILDCARD_REG_EXP_STR = TAIL_WILDCARD_REG_EXP_STR;
  }
});

// node_modules/hono/dist/cjs/router/reg-exp-router/trie.js
var require_trie = __commonJS({
  "node_modules/hono/dist/cjs/router/reg-exp-router/trie.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_router_utils = require_utils();
    var require_router_reg_exp_router_node = require_node();
    var Trie = class {
      static {
        __name(this, "Trie");
      }
      #context = { varIndex: 0 };
      #root = new require_router_reg_exp_router_node.Node();
      #index = 0;
      paths = require_router_utils.createNullObject();
      insert(path, isStatic) {
        const keys = [];
        if (isStatic) {
          this.#root.insert(path.split(""), -1, [], this.#context, keys);
          this.paths[path] = [
            -1,
            [],
            keys
          ];
          return;
        }
        const paramAssoc = [];
        const groups = [];
        let markedPath = path;
        for (let i = 0; ; ) {
          let replaced = false;
          markedPath = markedPath.replace(/\{(?:\{[\d,]+\}|[^}])+\}/g, (m) => {
            const mark = `@\\${i}`;
            groups[i] = [mark, m];
            i++;
            replaced = true;
            return mark;
          });
          if (!replaced) break;
        }
        const tokens = markedPath.match(/(?::[^\/]+)|(?:\/\*$)|./gs) || [];
        for (let i = groups.length - 1; i >= 0; i--) {
          const [mark] = groups[i];
          for (let j = tokens.length - 1; j >= 0; j--) if (tokens[j].indexOf(mark) !== -1) {
            tokens[j] = tokens[j].replace(mark, groups[i][1]);
            break;
          }
        }
        this.#root.insert(tokens, this.#index, paramAssoc, this.#context, keys);
        this.paths[path] = [
          this.#index++,
          paramAssoc,
          keys
        ];
      }
      buildRegExp() {
        let regexp = this.#root.buildRegExpStr();
        if (regexp === "") return [
          /^$/,
          [],
          []
        ];
        let captureIndex = 0;
        const indexReplacementMap = [];
        const paramReplacementMap = [];
        regexp = regexp.replace(/#(\d+)|@(\d+)|\.\*\$/g, (_, handlerIndex, paramIndex) => {
          if (handlerIndex !== void 0) {
            indexReplacementMap[++captureIndex] = Number(handlerIndex);
            return "$()";
          }
          if (paramIndex !== void 0) {
            paramReplacementMap[Number(paramIndex)] = ++captureIndex;
            return "";
          }
          return "";
        });
        return [
          new RegExp(`^${regexp}`),
          indexReplacementMap,
          paramReplacementMap
        ];
      }
    };
    exports.Trie = Trie;
  }
});

// node_modules/hono/dist/cjs/router/reg-exp-router/router.js
var require_router2 = __commonJS({
  "node_modules/hono/dist/cjs/router/reg-exp-router/router.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_utils_url = require_url();
    var require_router5 = require_router();
    var require_router_utils = require_utils();
    var require_router_reg_exp_router_matcher = require_matcher();
    var require_router_reg_exp_router_node = require_node();
    var require_router_reg_exp_router_trie = require_trie();
    function endsWithWildcard(keys) {
      const tail = keys[keys.length - 1];
      return tail === "[^]*" || tail === "(?:|/[^]*)";
    }
    __name(endsWithWildcard, "endsWithWildcard");
    function covers(wildcard, target) {
      const last = wildcard.length - 1;
      for (let i = 0; i < last; i++) if (wildcard[i] !== target[i]) return false;
      return wildcard[last] === "[^]*" || target.length === last || target[last] === "/";
    }
    __name(covers, "covers");
    var RegExpRouter = class {
      static {
        __name(this, "RegExpRouter");
      }
      name = "RegExpRouter";
      #handlers;
      #tries;
      constructor() {
        this.#handlers = { ["ALL"]: [] };
        this.#tries = { ["ALL"]: new require_router_reg_exp_router_trie.Trie() };
      }
      #insertPath(method, path) {
        try {
          this.#tries[method].insert(path, !/\*|\/:/.test(path));
        } catch (e) {
          throw e === require_router_reg_exp_router_node.PATH_ERROR ? new require_router5.UnsupportedPathError(path) : e;
        }
      }
      add(method, path, handler) {
        const handlers = this.#handlers;
        if (!handlers) throw new Error(require_router5.MESSAGE_MATCHER_IS_ALREADY_BUILT);
        const tries = this.#tries;
        if (!handlers[method]) {
          tries[method] = new require_router_reg_exp_router_trie.Trie();
          handlers[method] = [...handlers["ALL"]];
          for (const p in tries["ALL"].paths) this.#insertPath(method, p);
        }
        if (path === "/*") path = "*";
        const methods = method === "ALL" ? Object.keys(handlers) : [method];
        const paths = require_utils_url.checkOptionalParameter(path) || [path];
        for (const path2 of paths) for (const m of methods) {
          if (!tries[m].paths[path2]) this.#insertPath(m, path2);
          handlers[m].push([handler, path2]);
        }
      }
      match = require_router_reg_exp_router_matcher.match;
      buildAllMatchers() {
        const matchers = require_router_utils.createNullObject();
        for (const method of Object.keys(this.#handlers)) matchers[method] = this.#buildMatcher(method);
        this.#handlers = this.#tries = void 0;
        return matchers;
      }
      #buildMatcher(method) {
        const handlers = this.#handlers[method];
        const trie = this.#tries[method];
        const staticMap = require_router_utils.createNullObject();
        const handlerData = [];
        const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
        const own = require_router_utils.createNullObject();
        const entries = handlers.map(([h, p], i) => {
          (own[p] ??= []).push(i);
          return [h, trie.paths[p][1].reduceRight((map, [key, varIndex]) => {
            map[key] = paramReplacementMap[varIndex];
            return map;
          }, require_router_utils.createNullObject())];
        });
        const wildcards = Object.keys(own).filter((p) => endsWithWildcard(trie.paths[p][2]));
        for (const path in trie.paths) {
          const [index, , keys] = trie.paths[path];
          const indexes = [...own[path]];
          for (const p of wildcards) if (p !== path && covers(trie.paths[p][2], keys)) indexes.push(...own[p]);
          const data = indexes.sort((a, b) => a - b).map((i) => entries[i]);
          if (index === -1) {
            const last = Math.max(-1, ...data.flatMap(([, map]) => Object.values(map)));
            staticMap[path] = [data, last === -1 ? require_router_reg_exp_router_matcher.emptyParam : path.match(regexp).slice(0, last + 1)];
          } else handlerData[index] = data;
        }
        return [
          regexp,
          indexReplacementMap.map((i) => handlerData[i]),
          staticMap
        ];
      }
    };
    exports.RegExpRouter = RegExpRouter;
  }
});

// node_modules/hono/dist/cjs/router/smart-router/router.js
var require_router3 = __commonJS({
  "node_modules/hono/dist/cjs/router/smart-router/router.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_router5 = require_router();
    var SmartRouter = class {
      static {
        __name(this, "SmartRouter");
      }
      name = "SmartRouter";
      #routers = [];
      #routes = [];
      constructor(init) {
        this.#routers = init.routers;
      }
      add(method, path, handler) {
        if (!this.#routes) throw new Error(require_router5.MESSAGE_MATCHER_IS_ALREADY_BUILT);
        this.#routes.push([
          method,
          path,
          handler
        ]);
      }
      match(method, path) {
        if (!this.#routes) throw new Error("Fatal error");
        const routers = this.#routers;
        const routes = this.#routes;
        const len = routers.length;
        let i = 0;
        let res;
        for (; i < len; i++) {
          const router = routers[i];
          try {
            for (let i2 = 0, len2 = routes.length; i2 < len2; i2++) router.add(...routes[i2]);
            res = router.match(method, path);
          } catch (e) {
            if (e instanceof require_router5.UnsupportedPathError) continue;
            throw e;
          }
          this.match = router.match.bind(router);
          this.#routers = [router];
          this.#routes = void 0;
          break;
        }
        if (i === len) throw new Error("Fatal error");
        this.name = `SmartRouter + ${this.activeRouter.name}`;
        return res;
      }
      get activeRouter() {
        if (this.#routes || this.#routers.length !== 1) throw new Error("No active router has been determined yet.");
        return this.#routers[0];
      }
    };
    exports.SmartRouter = SmartRouter;
  }
});

// node_modules/hono/dist/cjs/router/trie-router/node.js
var require_node2 = __commonJS({
  "node_modules/hono/dist/cjs/router/trie-router/node.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_utils_url = require_url();
    require_router();
    var require_router_utils = require_utils();
    var emptyParams = require_router_utils.createNullObject();
    var order = 0;
    var Node = class Node2 {
      static {
        __name(this, "Node");
      }
      #methods = [];
      #children = require_router_utils.createNullObject();
      #patterns = [];
      #pattern;
      #params = emptyParams;
      insert(method, path, handler) {
        let curNode = this;
        const parts = require_utils_url.splitRoutingPath(path);
        const possibleKeys = /* @__PURE__ */ new Set();
        let i = 0;
        for (const p of parts) {
          const nextP = parts[++i];
          const pattern = require_utils_url.getPattern(p, nextP) || (nextP === void 0 && p && p.indexOf("*") === p.length - 1 ? p : null);
          const isParam = Array.isArray(pattern);
          const key = isParam ? pattern[0] : pattern || p;
          const child = curNode.#children[key] ||= new Node2();
          if (pattern && !child.#pattern) {
            child.#pattern = pattern;
            curNode.#patterns.push(child);
          }
          curNode = child;
          if (isParam) possibleKeys.add(pattern[1]);
        }
        const methodMap = require_router_utils.createNullObject();
        methodMap[method] = {
          handler,
          possibleKeys: [...possibleKeys],
          score: ++order
        };
        curNode.#methods.push(methodMap);
      }
      #pushHandlerSets(handlerSets, node, method, nodeParams, params) {
        for (let i = 0, len = node.#methods.length; i < len; i++) {
          const m = node.#methods[i];
          const handlerSet = m[method] || m["ALL"];
          if (handlerSet) {
            handlerSet.params = require_router_utils.createNullObject();
            handlerSets.push(handlerSet);
            for (let i2 = 0, len2 = handlerSet.possibleKeys.length; i2 < len2; i2++) {
              const key = handlerSet.possibleKeys[i2];
              handlerSet.params[key] = params?.[key] && !i2 ? params[key] : nodeParams[key] ?? params?.[key];
            }
          }
        }
      }
      search(method, path) {
        const handlerSets = [];
        this.#params = emptyParams;
        let curNodes = [this];
        const parts = require_utils_url.splitPath(path);
        const curNodesQueue = [];
        const len = parts.length;
        let partOffsets = null;
        for (let i = 0; i < len; i++) {
          const part = parts[i];
          const isLast = i === len - 1;
          const tempNodes = [];
          for (let j = 0, len2 = curNodes.length; j < len2; j++) {
            const node = curNodes[j];
            const nextNode = node.#children[part];
            if (nextNode) {
              nextNode.#params = node.#params;
              if (isLast) {
                if (nextNode.#children["*"]) this.#pushHandlerSets(handlerSets, nextNode.#children["*"], method, node.#params);
                this.#pushHandlerSets(handlerSets, nextNode, method, node.#params);
              } else tempNodes.push(nextNode);
            }
            for (const child of node.#patterns) {
              const pattern = child.#pattern;
              const params = node.#params === emptyParams ? {} : { ...node.#params };
              if (typeof pattern === "string") {
                if (pattern === "*" || part.startsWith(pattern.slice(0, -1))) {
                  this.#pushHandlerSets(handlerSets, child, method, node.#params);
                  if (pattern === "*" && part !== "") {
                    child.#params = params;
                    tempNodes.push(child);
                  }
                }
                continue;
              }
              const [, name, matcher] = pattern;
              if (!part && matcher === true) continue;
              if (matcher !== true) {
                if (!partOffsets) {
                  partOffsets = [];
                  let offset = path[0] === "/" ? 1 : 0;
                  for (let p = 0; p < len; p++) {
                    partOffsets[p] = offset;
                    offset += parts[p].length + 1;
                  }
                }
                const restPathString = path.slice(partOffsets[i]);
                const m = matcher.exec(restPathString);
                if (m) {
                  if (!Object.hasOwn(params, name)) params[name] = m[0];
                  this.#pushHandlerSets(handlerSets, child, method, node.#params, params);
                  if (m[0].length === restPathString.length && child.#children["*"]) this.#pushHandlerSets(handlerSets, child.#children["*"], method, node.#params, params);
                  for (const _ in child.#children) {
                    child.#params = params;
                    const componentCount = m[0].match(/\//g)?.length ?? 0;
                    (curNodesQueue[componentCount] ||= []).push(child);
                    break;
                  }
                  continue;
                }
              }
              if (matcher === true || matcher.test(part)) {
                if (!Object.hasOwn(params, name)) params[name] = part;
                if (isLast) {
                  this.#pushHandlerSets(handlerSets, child, method, params, node.#params);
                  if (child.#children["*"]) this.#pushHandlerSets(handlerSets, child.#children["*"], method, params, node.#params);
                } else {
                  child.#params = params;
                  tempNodes.push(child);
                }
              }
            }
          }
          const shifted = curNodesQueue.shift();
          curNodes = shifted ? tempNodes.concat(shifted) : tempNodes;
        }
        if (handlerSets[1]) handlerSets.sort((a, b) => {
          return a.score - b.score;
        });
        return [handlerSets.map(({ handler, params }) => [handler, params])];
      }
    };
    exports.Node = Node;
  }
});

// node_modules/hono/dist/cjs/router/trie-router/router.js
var require_router4 = __commonJS({
  "node_modules/hono/dist/cjs/router/trie-router/router.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_utils_url = require_url();
    var require_router_trie_router_node = require_node2();
    var TrieRouter = class {
      static {
        __name(this, "TrieRouter");
      }
      name = "TrieRouter";
      #node = new require_router_trie_router_node.Node();
      add(method, path, handler) {
        for (const result of require_utils_url.checkOptionalParameter(path) || [path]) this.#node.insert(method, result, handler);
      }
      match(method, path) {
        return this.#node.search(method, path);
      }
    };
    exports.TrieRouter = TrieRouter;
  }
});

// node_modules/hono/dist/cjs/router/trie-router/index.js
var require_trie_router = __commonJS({
  "node_modules/hono/dist/cjs/router/trie-router/index.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_router_trie_router_router = require_router4();
    exports.TrieRouter = require_router_trie_router_router.TrieRouter;
  }
});

// node_modules/hono/dist/cjs/hono.js
var require_hono = __commonJS({
  "node_modules/hono/dist/cjs/hono.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_hono_base2 = require_hono_base();
    var require_router_reg_exp_router_router = require_router2();
    var require_router_smart_router_router = require_router3();
    var require_router_trie_router_router = require_router4();
    require_trie_router();
    var Hono = class extends require_hono_base2.HonoBase {
      static {
        __name(this, "Hono");
      }
      /**
      * Creates an instance of the Hono class.
      *
      * @param options - Optional configuration options for the Hono instance.
      */
      constructor(options = {}) {
        super(options);
        this.router = options.router ?? new require_router_smart_router_router.SmartRouter({ routers: [new require_router_reg_exp_router_router.RegExpRouter(), new require_router_trie_router_router.TrieRouter()] });
      }
    };
    exports.Hono = Hono;
  }
});

// node_modules/hono/dist/cjs/index.js
var require_cjs = __commonJS({
  "node_modules/hono/dist/cjs/index.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var require_context2 = require_context();
    var require_hono2 = require_hono();
    exports.Context = require_context2.Context;
    exports.Hono = require_hono2.Hono;
  }
});

// node_modules/hono/dist/cjs/middleware/cors/index.js
var require_cors = __commonJS({
  "node_modules/hono/dist/cjs/middleware/cors/index.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var cors = /* @__PURE__ */ __name((options) => {
      const opts = {
        origin: "*",
        allowMethods: [
          "GET",
          "HEAD",
          "PUT",
          "POST",
          "DELETE",
          "PATCH",
          "QUERY"
        ],
        allowHeaders: [],
        exposeHeaders: [],
        ...options
      };
      const exposeHeadersStr = opts.exposeHeaders?.length ? opts.exposeHeaders.join(",") : void 0;
      const allowHeadersStr = opts.allowHeaders?.length ? opts.allowHeaders.join(",") : void 0;
      const findAllowOrigin = ((optsOrigin) => {
        if (typeof optsOrigin === "string") {
          if (optsOrigin === "*") return () => optsOrigin;
          else return (origin) => optsOrigin === origin ? origin : null;
        } else if (typeof optsOrigin === "function") return optsOrigin;
        else return (origin) => optsOrigin.includes(origin) ? origin : null;
      })(opts.origin);
      const findAllowMethods = ((optsAllowMethods) => {
        if (typeof optsAllowMethods === "function") return async (origin, c) => (await optsAllowMethods(origin, c)).join(",");
        else if (Array.isArray(optsAllowMethods)) {
          const methodsStr = optsAllowMethods.join(",");
          return () => methodsStr;
        } else return () => "";
      })(opts.allowMethods);
      return /* @__PURE__ */ __name(async function cors2(c, next) {
        function set(key, value) {
          c.res.headers.set(key, value);
        }
        __name(set, "set");
        const allowOrigin = await findAllowOrigin(c.req.header("origin") || "", c);
        if (allowOrigin) set("Access-Control-Allow-Origin", allowOrigin);
        if (opts.credentials) set("Access-Control-Allow-Credentials", "true");
        if (exposeHeadersStr) set("Access-Control-Expose-Headers", exposeHeadersStr);
        if (c.req.method === "OPTIONS") {
          if (opts.origin !== "*") c.res.headers.append("Vary", "Origin");
          if (opts.maxAge != null) set("Access-Control-Max-Age", opts.maxAge.toString());
          const allowMethods = await findAllowMethods(c.req.header("origin") || "", c);
          if (allowMethods) set("Access-Control-Allow-Methods", allowMethods);
          let headersStr = allowHeadersStr;
          if (!headersStr) {
            const requestHeaders = c.req.header("Access-Control-Request-Headers");
            if (requestHeaders) headersStr = requestHeaders.split(",").map((h) => h.trim()).join(",");
          }
          if (headersStr) {
            set("Access-Control-Allow-Headers", headersStr);
            c.res.headers.append("Vary", "Access-Control-Request-Headers");
          }
          c.res.headers.delete("Content-Length");
          c.res.headers.delete("Content-Type");
          return new Response(null, {
            headers: c.res.headers,
            status: 204,
            statusText: "No Content"
          });
        }
        await next();
        if (opts.origin !== "*") c.header("Vary", "Origin", { append: true });
      }, "cors");
    }, "cors");
    exports.cors = cors;
  }
});

// src/honoAdapter.js
var require_honoAdapter = __commonJS({
  "src/honoAdapter.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    async function buildReqFromHono(c) {
      const headersObj = {};
      c.req.raw.headers.forEach((value, key) => {
        headersObj[key.toLowerCase()] = value;
      });
      const contentType = (headersObj["content-type"] || "").toLowerCase();
      let body = {};
      const filesByField = {};
      let firstFile = null;
      if (c.req.method !== "GET" && c.req.method !== "HEAD") {
        if (contentType.includes("application/json")) {
          body = await c.req.json().catch(() => ({}));
          if (!body || typeof body !== "object") body = {};
        } else if (contentType.includes("multipart/form-data")) {
          const formData = await c.req.formData().catch(() => null);
          if (formData) {
            for (const [key, val] of formData.entries()) {
              if (val && typeof val === "object" && typeof val.arrayBuffer === "function") {
                const ab = await val.arrayBuffer();
                const fileObj = {
                  fieldname: key,
                  originalname: val.name || "upload.bin",
                  mimetype: val.type || "application/octet-stream",
                  size: ab.byteLength,
                  buffer: Buffer.from(ab)
                };
                if (!filesByField[key]) filesByField[key] = [];
                filesByField[key].push(fileObj);
                if (!firstFile) firstFile = fileObj;
              } else {
                body[key] = val;
              }
            }
          }
        } else if (contentType.includes("application/x-www-form-urlencoded")) {
          body = await c.req.parseBody().catch(() => ({}));
        }
      }
      return {
        method: c.req.method,
        url: c.req.url,
        path: c.req.path,
        headers: headersObj,
        params: c.req.param(),
        query: c.req.query(),
        body,
        file: firstFile,
        files: Object.keys(filesByField).length > 0 ? filesByField : void 0,
        ip: headersObj["cf-connecting-ip"] || headersObj["x-forwarded-for"] || "unknown",
        env: c.env,
        R2_BUCKET: c.env?.R2_BUCKET || null,
        is(type) {
          return contentType.includes(String(type || "").toLowerCase());
        },
        on() {
        }
      };
    }
    __name(buildReqFromHono, "buildReqFromHono");
    function adapt(...handlers) {
      return async (c) => {
        const req = await buildReqFromHono(c);
        let response = null;
        let statusCode = 200;
        const resHeaders = new Headers();
        const res = {
          headersSent: false,
          writableEnded: false,
          status(code) {
            statusCode = code;
            return res;
          },
          setHeader(name, value) {
            resHeaders.set(name, String(value));
            return res;
          },
          set(name, value) {
            resHeaders.set(name, String(value));
            return res;
          },
          json(data) {
            if (!resHeaders.has("Content-Type")) {
              resHeaders.set("Content-Type", "application/json; charset=utf-8");
            }
            res.headersSent = true;
            res.writableEnded = true;
            response = new Response(JSON.stringify(data), {
              status: statusCode,
              headers: resHeaders
            });
            return response;
          },
          send(payload) {
            res.headersSent = true;
            res.writableEnded = true;
            if (payload && typeof payload === "object" && !Buffer.isBuffer(payload) && !(payload instanceof Uint8Array)) {
              if (!resHeaders.has("Content-Type")) {
                resHeaders.set("Content-Type", "application/json; charset=utf-8");
              }
              response = new Response(JSON.stringify(payload), {
                status: statusCode,
                headers: resHeaders
              });
            } else {
              response = new Response(payload ?? "", {
                status: statusCode,
                headers: resHeaders
              });
            }
            return response;
          },
          redirect(statusOrUrl, maybeUrl) {
            res.headersSent = true;
            res.writableEnded = true;
            if (typeof statusOrUrl === "number") {
              response = Response.redirect(maybeUrl, statusOrUrl);
            } else {
              response = Response.redirect(statusOrUrl, 302);
            }
            return response;
          },
          on() {
          },
          destroy() {
          }
        };
        for (const handler of handlers) {
          if (response) break;
          let nextCalled = false;
          await new Promise((resolve, reject) => {
            const next = /* @__PURE__ */ __name((err) => {
              if (err) return reject(err);
              nextCalled = true;
              resolve();
            }, "next");
            Promise.resolve(handler(req, res, next)).then(() => {
              if (!nextCalled || response) resolve();
            }).catch(reject);
          });
        }
        if (response) return response;
        return c.json({ success: false, message: "Empty response from handler" }, 500);
      };
    }
    __name(adapt, "adapt");
    module.exports = { adapt };
  }
});

// node-built-in-modules:events
import libDefault from "events";
var require_events = __commonJS({
  "node-built-in-modules:events"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault;
  }
});

// node_modules/postgres-array/index.js
var require_postgres_array = __commonJS({
  "node_modules/postgres-array/index.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    exports.parse = function(source, transform2) {
      return new ArrayParser(source, transform2).parse();
    };
    var ArrayParser = class _ArrayParser {
      static {
        __name(this, "ArrayParser");
      }
      constructor(source, transform2) {
        this.source = source;
        this.transform = transform2 || identity;
        this.position = 0;
        this.entries = [];
        this.recorded = [];
        this.dimension = 0;
      }
      isEof() {
        return this.position >= this.source.length;
      }
      nextCharacter() {
        var character = this.source[this.position++];
        if (character === "\\") {
          return {
            value: this.source[this.position++],
            escaped: true
          };
        }
        return {
          value: character,
          escaped: false
        };
      }
      record(character) {
        this.recorded.push(character);
      }
      newEntry(includeEmpty) {
        var entry;
        if (this.recorded.length > 0 || includeEmpty) {
          entry = this.recorded.join("");
          if (entry === "NULL" && !includeEmpty) {
            entry = null;
          }
          if (entry !== null) entry = this.transform(entry);
          this.entries.push(entry);
          this.recorded = [];
        }
      }
      consumeDimensions() {
        if (this.source[0] === "[") {
          while (!this.isEof()) {
            var char = this.nextCharacter();
            if (char.value === "=") break;
          }
        }
      }
      parse(nested) {
        var character, parser, quote;
        this.consumeDimensions();
        while (!this.isEof()) {
          character = this.nextCharacter();
          if (character.value === "{" && !quote) {
            this.dimension++;
            if (this.dimension > 1) {
              parser = new _ArrayParser(this.source.substr(this.position - 1), this.transform);
              this.entries.push(parser.parse(true));
              this.position += parser.position - 2;
            }
          } else if (character.value === "}" && !quote) {
            this.dimension--;
            if (!this.dimension) {
              this.newEntry();
              if (nested) return this.entries;
            }
          } else if (character.value === '"' && !character.escaped) {
            if (quote) this.newEntry(true);
            quote = !quote;
          } else if (character.value === "," && !quote) {
            this.newEntry();
          } else {
            this.record(character.value);
          }
        }
        if (this.dimension !== 0) {
          throw new Error("array dimension not balanced");
        }
        return this.entries;
      }
    };
    function identity(value) {
      return value;
    }
    __name(identity, "identity");
  }
});

// node_modules/pg-types/lib/arrayParser.js
var require_arrayParser = __commonJS({
  "node_modules/pg-types/lib/arrayParser.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var array = require_postgres_array();
    module.exports = {
      create: /* @__PURE__ */ __name(function(source, transform2) {
        return {
          parse: /* @__PURE__ */ __name(function() {
            return array.parse(source, transform2);
          }, "parse")
        };
      }, "create")
    };
  }
});

// node_modules/postgres-date/index.js
var require_postgres_date = __commonJS({
  "node_modules/postgres-date/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var DATE_TIME = /(\d{1,})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(\.\d{1,})?.*?( BC)?$/;
    var DATE = /^(\d{1,})-(\d{2})-(\d{2})( BC)?$/;
    var TIME_ZONE = /([Z+-])(\d{2})?:?(\d{2})?:?(\d{2})?/;
    var INFINITY = /^-?infinity$/;
    module.exports = /* @__PURE__ */ __name(function parseDate(isoDate) {
      if (INFINITY.test(isoDate)) {
        return Number(isoDate.replace("i", "I"));
      }
      var matches = DATE_TIME.exec(isoDate);
      if (!matches) {
        return getDate(isoDate) || null;
      }
      var isBC = !!matches[8];
      var year = parseInt(matches[1], 10);
      if (isBC) {
        year = bcYearToNegativeYear(year);
      }
      var month = parseInt(matches[2], 10) - 1;
      var day = matches[3];
      var hour = parseInt(matches[4], 10);
      var minute = parseInt(matches[5], 10);
      var second = parseInt(matches[6], 10);
      var ms = matches[7];
      ms = ms ? 1e3 * parseFloat(ms) : 0;
      var date;
      var offset = timeZoneOffset(isoDate);
      if (offset != null) {
        date = new Date(Date.UTC(year, month, day, hour, minute, second, ms));
        if (is0To99(year)) {
          date.setUTCFullYear(year);
        }
        if (offset !== 0) {
          date.setTime(date.getTime() - offset);
        }
      } else {
        date = new Date(year, month, day, hour, minute, second, ms);
        if (is0To99(year)) {
          date.setFullYear(year);
        }
      }
      return date;
    }, "parseDate");
    function getDate(isoDate) {
      var matches = DATE.exec(isoDate);
      if (!matches) {
        return;
      }
      var year = parseInt(matches[1], 10);
      var isBC = !!matches[4];
      if (isBC) {
        year = bcYearToNegativeYear(year);
      }
      var month = parseInt(matches[2], 10) - 1;
      var day = matches[3];
      var date = new Date(year, month, day);
      if (is0To99(year)) {
        date.setFullYear(year);
      }
      return date;
    }
    __name(getDate, "getDate");
    function timeZoneOffset(isoDate) {
      if (isoDate.endsWith("+00")) {
        return 0;
      }
      var zone = TIME_ZONE.exec(isoDate.split(" ")[1]);
      if (!zone) return;
      var type = zone[1];
      if (type === "Z") {
        return 0;
      }
      var sign = type === "-" ? -1 : 1;
      var offset = parseInt(zone[2], 10) * 3600 + parseInt(zone[3] || 0, 10) * 60 + parseInt(zone[4] || 0, 10);
      return offset * sign * 1e3;
    }
    __name(timeZoneOffset, "timeZoneOffset");
    function bcYearToNegativeYear(year) {
      return -(year - 1);
    }
    __name(bcYearToNegativeYear, "bcYearToNegativeYear");
    function is0To99(num) {
      return num >= 0 && num < 100;
    }
    __name(is0To99, "is0To99");
  }
});

// node_modules/xtend/mutable.js
var require_mutable = __commonJS({
  "node_modules/xtend/mutable.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = extend;
    var hasOwnProperty = Object.prototype.hasOwnProperty;
    function extend(target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i];
        for (var key in source) {
          if (hasOwnProperty.call(source, key)) {
            target[key] = source[key];
          }
        }
      }
      return target;
    }
    __name(extend, "extend");
  }
});

// node_modules/postgres-interval/index.js
var require_postgres_interval = __commonJS({
  "node_modules/postgres-interval/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var extend = require_mutable();
    module.exports = PostgresInterval;
    function PostgresInterval(raw) {
      if (!(this instanceof PostgresInterval)) {
        return new PostgresInterval(raw);
      }
      extend(this, parse(raw));
    }
    __name(PostgresInterval, "PostgresInterval");
    var properties = ["seconds", "minutes", "hours", "days", "months", "years"];
    PostgresInterval.prototype.toPostgres = function() {
      var filtered = properties.filter(this.hasOwnProperty, this);
      if (this.milliseconds && filtered.indexOf("seconds") < 0) {
        filtered.push("seconds");
      }
      if (filtered.length === 0) return "0";
      return filtered.map(function(property) {
        var value = this[property] || 0;
        if (property === "seconds" && this.milliseconds) {
          value = (value + this.milliseconds / 1e3).toFixed(6).replace(/\.?0+$/, "");
        }
        return value + " " + property;
      }, this).join(" ");
    };
    var propertiesISOEquivalent = {
      years: "Y",
      months: "M",
      days: "D",
      hours: "H",
      minutes: "M",
      seconds: "S"
    };
    var dateProperties = ["years", "months", "days"];
    var timeProperties = ["hours", "minutes", "seconds"];
    PostgresInterval.prototype.toISOString = PostgresInterval.prototype.toISO = function() {
      var datePart = dateProperties.map(buildProperty, this).join("");
      var timePart = timeProperties.map(buildProperty, this).join("");
      return "P" + datePart + "T" + timePart;
      function buildProperty(property) {
        var value = this[property] || 0;
        if (property === "seconds" && this.milliseconds) {
          value = (value + this.milliseconds / 1e3).toFixed(6).replace(/0+$/, "");
        }
        return value + propertiesISOEquivalent[property];
      }
      __name(buildProperty, "buildProperty");
    };
    var NUMBER = "([+-]?\\d+)";
    var YEAR = NUMBER + "\\s+years?";
    var MONTH = NUMBER + "\\s+mons?";
    var DAY = NUMBER + "\\s+days?";
    var TIME = "([+-])?([\\d]*):(\\d\\d):(\\d\\d)\\.?(\\d{1,6})?";
    var INTERVAL = new RegExp([YEAR, MONTH, DAY, TIME].map(function(regexString) {
      return "(" + regexString + ")?";
    }).join("\\s*"));
    var positions = {
      years: 2,
      months: 4,
      days: 6,
      hours: 9,
      minutes: 10,
      seconds: 11,
      milliseconds: 12
    };
    var negatives = ["hours", "minutes", "seconds", "milliseconds"];
    function parseMilliseconds(fraction) {
      var microseconds = fraction + "000000".slice(fraction.length);
      return parseInt(microseconds, 10) / 1e3;
    }
    __name(parseMilliseconds, "parseMilliseconds");
    function parse(interval) {
      if (!interval) return {};
      var matches = INTERVAL.exec(interval);
      var isNegative = matches[8] === "-";
      return Object.keys(positions).reduce(function(parsed, property) {
        var position = positions[property];
        var value = matches[position];
        if (!value) return parsed;
        value = property === "milliseconds" ? parseMilliseconds(value) : parseInt(value, 10);
        if (!value) return parsed;
        if (isNegative && ~negatives.indexOf(property)) {
          value *= -1;
        }
        parsed[property] = value;
        return parsed;
      }, {});
    }
    __name(parse, "parse");
  }
});

// node_modules/postgres-bytea/index.js
var require_postgres_bytea = __commonJS({
  "node_modules/postgres-bytea/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var bufferFrom = Buffer.from || Buffer;
    module.exports = /* @__PURE__ */ __name(function parseBytea(input) {
      if (/^\\x/.test(input)) {
        return bufferFrom(input.substr(2), "hex");
      }
      var output = "";
      var i = 0;
      while (i < input.length) {
        if (input[i] !== "\\") {
          output += input[i];
          ++i;
        } else {
          if (/[0-7]{3}/.test(input.substr(i + 1, 3))) {
            output += String.fromCharCode(parseInt(input.substr(i + 1, 3), 8));
            i += 4;
          } else {
            var backslashes = 1;
            while (i + backslashes < input.length && input[i + backslashes] === "\\") {
              backslashes++;
            }
            for (var k = 0; k < Math.floor(backslashes / 2); ++k) {
              output += "\\";
            }
            i += Math.floor(backslashes / 2) * 2;
          }
        }
      }
      return bufferFrom(output, "binary");
    }, "parseBytea");
  }
});

// node_modules/pg-types/lib/textParsers.js
var require_textParsers = __commonJS({
  "node_modules/pg-types/lib/textParsers.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var array = require_postgres_array();
    var arrayParser = require_arrayParser();
    var parseDate = require_postgres_date();
    var parseInterval = require_postgres_interval();
    var parseByteA = require_postgres_bytea();
    function allowNull(fn) {
      return /* @__PURE__ */ __name(function nullAllowed(value) {
        if (value === null) return value;
        return fn(value);
      }, "nullAllowed");
    }
    __name(allowNull, "allowNull");
    function parseBool(value) {
      if (value === null) return value;
      return value === "TRUE" || value === "t" || value === "true" || value === "y" || value === "yes" || value === "on" || value === "1";
    }
    __name(parseBool, "parseBool");
    function parseBoolArray(value) {
      if (!value) return null;
      return array.parse(value, parseBool);
    }
    __name(parseBoolArray, "parseBoolArray");
    function parseBaseTenInt(string) {
      return parseInt(string, 10);
    }
    __name(parseBaseTenInt, "parseBaseTenInt");
    function parseIntegerArray(value) {
      if (!value) return null;
      return array.parse(value, allowNull(parseBaseTenInt));
    }
    __name(parseIntegerArray, "parseIntegerArray");
    function parseBigIntegerArray(value) {
      if (!value) return null;
      return array.parse(value, allowNull(function(entry) {
        return parseBigInteger(entry).trim();
      }));
    }
    __name(parseBigIntegerArray, "parseBigIntegerArray");
    var parsePointArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value, function(entry) {
        if (entry !== null) {
          entry = parsePoint(entry);
        }
        return entry;
      });
      return p.parse();
    }, "parsePointArray");
    var parseFloatArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value, function(entry) {
        if (entry !== null) {
          entry = parseFloat(entry);
        }
        return entry;
      });
      return p.parse();
    }, "parseFloatArray");
    var parseStringArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value);
      return p.parse();
    }, "parseStringArray");
    var parseDateArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value, function(entry) {
        if (entry !== null) {
          entry = parseDate(entry);
        }
        return entry;
      });
      return p.parse();
    }, "parseDateArray");
    var parseIntervalArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      var p = arrayParser.create(value, function(entry) {
        if (entry !== null) {
          entry = parseInterval(entry);
        }
        return entry;
      });
      return p.parse();
    }, "parseIntervalArray");
    var parseByteAArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      return array.parse(value, allowNull(parseByteA));
    }, "parseByteAArray");
    var parseInteger = /* @__PURE__ */ __name(function(value) {
      return parseInt(value, 10);
    }, "parseInteger");
    var parseBigInteger = /* @__PURE__ */ __name(function(value) {
      var valStr = String(value);
      if (/^\d+$/.test(valStr)) {
        return valStr;
      }
      return value;
    }, "parseBigInteger");
    var parseJsonArray = /* @__PURE__ */ __name(function(value) {
      if (!value) {
        return null;
      }
      return array.parse(value, allowNull(JSON.parse));
    }, "parseJsonArray");
    var parsePoint = /* @__PURE__ */ __name(function(value) {
      if (value[0] !== "(") {
        return null;
      }
      value = value.substring(1, value.length - 1).split(",");
      return {
        x: parseFloat(value[0]),
        y: parseFloat(value[1])
      };
    }, "parsePoint");
    var parseCircle = /* @__PURE__ */ __name(function(value) {
      if (value[0] !== "<" && value[1] !== "(") {
        return null;
      }
      var point = "(";
      var radius = "";
      var pointParsed = false;
      for (var i = 2; i < value.length - 1; i++) {
        if (!pointParsed) {
          point += value[i];
        }
        if (value[i] === ")") {
          pointParsed = true;
          continue;
        } else if (!pointParsed) {
          continue;
        }
        if (value[i] === ",") {
          continue;
        }
        radius += value[i];
      }
      var result = parsePoint(point);
      result.radius = parseFloat(radius);
      return result;
    }, "parseCircle");
    var init = /* @__PURE__ */ __name(function(register) {
      register(20, parseBigInteger);
      register(21, parseInteger);
      register(23, parseInteger);
      register(26, parseInteger);
      register(700, parseFloat);
      register(701, parseFloat);
      register(16, parseBool);
      register(1082, parseDate);
      register(1114, parseDate);
      register(1184, parseDate);
      register(600, parsePoint);
      register(651, parseStringArray);
      register(718, parseCircle);
      register(1e3, parseBoolArray);
      register(1001, parseByteAArray);
      register(1005, parseIntegerArray);
      register(1007, parseIntegerArray);
      register(1028, parseIntegerArray);
      register(1016, parseBigIntegerArray);
      register(1017, parsePointArray);
      register(1021, parseFloatArray);
      register(1022, parseFloatArray);
      register(1231, parseFloatArray);
      register(1014, parseStringArray);
      register(1015, parseStringArray);
      register(1008, parseStringArray);
      register(1009, parseStringArray);
      register(1040, parseStringArray);
      register(1041, parseStringArray);
      register(1115, parseDateArray);
      register(1182, parseDateArray);
      register(1185, parseDateArray);
      register(1186, parseInterval);
      register(1187, parseIntervalArray);
      register(17, parseByteA);
      register(114, JSON.parse.bind(JSON));
      register(3802, JSON.parse.bind(JSON));
      register(199, parseJsonArray);
      register(3807, parseJsonArray);
      register(3907, parseStringArray);
      register(2951, parseStringArray);
      register(791, parseStringArray);
      register(1183, parseStringArray);
      register(1270, parseStringArray);
    }, "init");
    module.exports = {
      init
    };
  }
});

// node_modules/pg-int8/index.js
var require_pg_int8 = __commonJS({
  "node_modules/pg-int8/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var BASE = 1e6;
    function readInt8(buffer) {
      var high = buffer.readInt32BE(0);
      var low = buffer.readUInt32BE(4);
      var sign = "";
      if (high < 0) {
        high = ~high + (low === 0);
        low = ~low + 1 >>> 0;
        sign = "-";
      }
      var result = "";
      var carry;
      var t;
      var digits;
      var pad;
      var l;
      var i;
      {
        carry = high % BASE;
        high = high / BASE >>> 0;
        t = 4294967296 * carry + low;
        low = t / BASE >>> 0;
        digits = "" + (t - BASE * low);
        if (low === 0 && high === 0) {
          return sign + digits + result;
        }
        pad = "";
        l = 6 - digits.length;
        for (i = 0; i < l; i++) {
          pad += "0";
        }
        result = pad + digits + result;
      }
      {
        carry = high % BASE;
        high = high / BASE >>> 0;
        t = 4294967296 * carry + low;
        low = t / BASE >>> 0;
        digits = "" + (t - BASE * low);
        if (low === 0 && high === 0) {
          return sign + digits + result;
        }
        pad = "";
        l = 6 - digits.length;
        for (i = 0; i < l; i++) {
          pad += "0";
        }
        result = pad + digits + result;
      }
      {
        carry = high % BASE;
        high = high / BASE >>> 0;
        t = 4294967296 * carry + low;
        low = t / BASE >>> 0;
        digits = "" + (t - BASE * low);
        if (low === 0 && high === 0) {
          return sign + digits + result;
        }
        pad = "";
        l = 6 - digits.length;
        for (i = 0; i < l; i++) {
          pad += "0";
        }
        result = pad + digits + result;
      }
      {
        carry = high % BASE;
        t = 4294967296 * carry + low;
        digits = "" + t % BASE;
        return sign + digits + result;
      }
    }
    __name(readInt8, "readInt8");
    module.exports = readInt8;
  }
});

// node_modules/pg-types/lib/binaryParsers.js
var require_binaryParsers = __commonJS({
  "node_modules/pg-types/lib/binaryParsers.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var parseInt64 = require_pg_int8();
    var parseBits = /* @__PURE__ */ __name(function(data, bits, offset, invert, callback) {
      offset = offset || 0;
      invert = invert || false;
      callback = callback || function(lastValue, newValue, bits2) {
        return lastValue * Math.pow(2, bits2) + newValue;
      };
      var offsetBytes = offset >> 3;
      var inv = /* @__PURE__ */ __name(function(value) {
        if (invert) {
          return ~value & 255;
        }
        return value;
      }, "inv");
      var mask = 255;
      var firstBits = 8 - offset % 8;
      if (bits < firstBits) {
        mask = 255 << 8 - bits & 255;
        firstBits = bits;
      }
      if (offset) {
        mask = mask >> offset % 8;
      }
      var result = 0;
      if (offset % 8 + bits >= 8) {
        result = callback(0, inv(data[offsetBytes]) & mask, firstBits);
      }
      var bytes = bits + offset >> 3;
      for (var i = offsetBytes + 1; i < bytes; i++) {
        result = callback(result, inv(data[i]), 8);
      }
      var lastBits = (bits + offset) % 8;
      if (lastBits > 0) {
        result = callback(result, inv(data[bytes]) >> 8 - lastBits, lastBits);
      }
      return result;
    }, "parseBits");
    var parseFloatFromBits = /* @__PURE__ */ __name(function(data, precisionBits, exponentBits) {
      var bias = Math.pow(2, exponentBits - 1) - 1;
      var sign = parseBits(data, 1);
      var exponent = parseBits(data, exponentBits, 1);
      if (exponent === 0) {
        return 0;
      }
      var precisionBitsCounter = 1;
      var parsePrecisionBits = /* @__PURE__ */ __name(function(lastValue, newValue, bits) {
        if (lastValue === 0) {
          lastValue = 1;
        }
        for (var i = 1; i <= bits; i++) {
          precisionBitsCounter /= 2;
          if ((newValue & 1 << bits - i) > 0) {
            lastValue += precisionBitsCounter;
          }
        }
        return lastValue;
      }, "parsePrecisionBits");
      var mantissa = parseBits(data, precisionBits, exponentBits + 1, false, parsePrecisionBits);
      if (exponent == Math.pow(2, exponentBits + 1) - 1) {
        if (mantissa === 0) {
          return sign === 0 ? Infinity : -Infinity;
        }
        return NaN;
      }
      return (sign === 0 ? 1 : -1) * Math.pow(2, exponent - bias) * mantissa;
    }, "parseFloatFromBits");
    var parseInt16 = /* @__PURE__ */ __name(function(value) {
      if (parseBits(value, 1) == 1) {
        return -1 * (parseBits(value, 15, 1, true) + 1);
      }
      return parseBits(value, 15, 1);
    }, "parseInt16");
    var parseInt32 = /* @__PURE__ */ __name(function(value) {
      if (parseBits(value, 1) == 1) {
        return -1 * (parseBits(value, 31, 1, true) + 1);
      }
      return parseBits(value, 31, 1);
    }, "parseInt32");
    var parseFloat32 = /* @__PURE__ */ __name(function(value) {
      return parseFloatFromBits(value, 23, 8);
    }, "parseFloat32");
    var parseFloat64 = /* @__PURE__ */ __name(function(value) {
      return parseFloatFromBits(value, 52, 11);
    }, "parseFloat64");
    var parseNumeric = /* @__PURE__ */ __name(function(value) {
      var sign = parseBits(value, 16, 32);
      if (sign == 49152) {
        return NaN;
      }
      var weight = Math.pow(1e4, parseBits(value, 16, 16));
      var result = 0;
      var digits = [];
      var ndigits = parseBits(value, 16);
      for (var i = 0; i < ndigits; i++) {
        result += parseBits(value, 16, 64 + 16 * i) * weight;
        weight /= 1e4;
      }
      var scale = Math.pow(10, parseBits(value, 16, 48));
      return (sign === 0 ? 1 : -1) * Math.round(result * scale) / scale;
    }, "parseNumeric");
    var parseDate = /* @__PURE__ */ __name(function(isUTC, value) {
      var sign = parseBits(value, 1);
      var rawValue = parseBits(value, 63, 1);
      var result = new Date((sign === 0 ? 1 : -1) * rawValue / 1e3 + 9466848e5);
      if (!isUTC) {
        result.setTime(result.getTime() + result.getTimezoneOffset() * 6e4);
      }
      result.usec = rawValue % 1e3;
      result.getMicroSeconds = function() {
        return this.usec;
      };
      result.setMicroSeconds = function(value2) {
        this.usec = value2;
      };
      result.getUTCMicroSeconds = function() {
        return this.usec;
      };
      return result;
    }, "parseDate");
    var parseArray = /* @__PURE__ */ __name(function(value) {
      var dim = parseBits(value, 32);
      var flags = parseBits(value, 32, 32);
      var elementType = parseBits(value, 32, 64);
      var offset = 96;
      var dims = [];
      for (var i = 0; i < dim; i++) {
        dims[i] = parseBits(value, 32, offset);
        offset += 32;
        offset += 32;
      }
      var parseElement = /* @__PURE__ */ __name(function(elementType2) {
        var length = parseBits(value, 32, offset);
        offset += 32;
        if (length == 4294967295) {
          return null;
        }
        var result;
        if (elementType2 == 23 || elementType2 == 20) {
          result = parseBits(value, length * 8, offset);
          offset += length * 8;
          return result;
        } else if (elementType2 == 25) {
          result = value.toString(this.encoding, offset >> 3, (offset += length << 3) >> 3);
          return result;
        } else {
          console.log("ERROR: ElementType not implemented: " + elementType2);
        }
      }, "parseElement");
      var parse = /* @__PURE__ */ __name(function(dimension, elementType2) {
        var array = [];
        var i2;
        if (dimension.length > 1) {
          var count3 = dimension.shift();
          for (i2 = 0; i2 < count3; i2++) {
            array[i2] = parse(dimension, elementType2);
          }
          dimension.unshift(count3);
        } else {
          for (i2 = 0; i2 < dimension[0]; i2++) {
            array[i2] = parseElement(elementType2);
          }
        }
        return array;
      }, "parse");
      return parse(dims, elementType);
    }, "parseArray");
    var parseText = /* @__PURE__ */ __name(function(value) {
      return value.toString("utf8");
    }, "parseText");
    var parseBool = /* @__PURE__ */ __name(function(value) {
      if (value === null) return null;
      return parseBits(value, 8) > 0;
    }, "parseBool");
    var init = /* @__PURE__ */ __name(function(register) {
      register(20, parseInt64);
      register(21, parseInt16);
      register(23, parseInt32);
      register(26, parseInt32);
      register(1700, parseNumeric);
      register(700, parseFloat32);
      register(701, parseFloat64);
      register(16, parseBool);
      register(1114, parseDate.bind(null, false));
      register(1184, parseDate.bind(null, true));
      register(1e3, parseArray);
      register(1007, parseArray);
      register(1016, parseArray);
      register(1008, parseArray);
      register(1009, parseArray);
      register(25, parseText);
    }, "init");
    module.exports = {
      init
    };
  }
});

// node_modules/pg-types/lib/builtins.js
var require_builtins = __commonJS({
  "node_modules/pg-types/lib/builtins.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = {
      BOOL: 16,
      BYTEA: 17,
      CHAR: 18,
      INT8: 20,
      INT2: 21,
      INT4: 23,
      REGPROC: 24,
      TEXT: 25,
      OID: 26,
      TID: 27,
      XID: 28,
      CID: 29,
      JSON: 114,
      XML: 142,
      PG_NODE_TREE: 194,
      SMGR: 210,
      PATH: 602,
      POLYGON: 604,
      CIDR: 650,
      FLOAT4: 700,
      FLOAT8: 701,
      ABSTIME: 702,
      RELTIME: 703,
      TINTERVAL: 704,
      CIRCLE: 718,
      MACADDR8: 774,
      MONEY: 790,
      MACADDR: 829,
      INET: 869,
      ACLITEM: 1033,
      BPCHAR: 1042,
      VARCHAR: 1043,
      DATE: 1082,
      TIME: 1083,
      TIMESTAMP: 1114,
      TIMESTAMPTZ: 1184,
      INTERVAL: 1186,
      TIMETZ: 1266,
      BIT: 1560,
      VARBIT: 1562,
      NUMERIC: 1700,
      REFCURSOR: 1790,
      REGPROCEDURE: 2202,
      REGOPER: 2203,
      REGOPERATOR: 2204,
      REGCLASS: 2205,
      REGTYPE: 2206,
      UUID: 2950,
      TXID_SNAPSHOT: 2970,
      PG_LSN: 3220,
      PG_NDISTINCT: 3361,
      PG_DEPENDENCIES: 3402,
      TSVECTOR: 3614,
      TSQUERY: 3615,
      GTSVECTOR: 3642,
      REGCONFIG: 3734,
      REGDICTIONARY: 3769,
      JSONB: 3802,
      REGNAMESPACE: 4089,
      REGROLE: 4096
    };
  }
});

// node_modules/pg-types/index.js
var require_pg_types = __commonJS({
  "node_modules/pg-types/index.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var textParsers = require_textParsers();
    var binaryParsers = require_binaryParsers();
    var arrayParser = require_arrayParser();
    var builtinTypes = require_builtins();
    exports.getTypeParser = getTypeParser;
    exports.setTypeParser = setTypeParser;
    exports.arrayParser = arrayParser;
    exports.builtins = builtinTypes;
    var typeParsers = {
      text: {},
      binary: {}
    };
    function noParse(val) {
      return String(val);
    }
    __name(noParse, "noParse");
    function getTypeParser(oid, format) {
      format = format || "text";
      if (!typeParsers[format]) {
        return noParse;
      }
      return typeParsers[format][oid] || noParse;
    }
    __name(getTypeParser, "getTypeParser");
    function setTypeParser(oid, format, parseFn) {
      if (typeof format == "function") {
        parseFn = format;
        format = "text";
      }
      typeParsers[format][oid] = parseFn;
    }
    __name(setTypeParser, "setTypeParser");
    textParsers.init(function(oid, converter) {
      typeParsers.text[oid] = converter;
    });
    binaryParsers.init(function(oid, converter) {
      typeParsers.binary[oid] = converter;
    });
  }
});

// node_modules/pg/lib/defaults.js
var require_defaults = __commonJS({
  "node_modules/pg/lib/defaults.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var user;
    try {
      user = process.platform === "win32" ? process.env.USERNAME : process.env.USER;
    } catch {
    }
    module.exports = {
      // database host. defaults to localhost
      host: "localhost",
      // database user's name
      user,
      // name of database to connect
      database: void 0,
      // database user's password
      password: null,
      // a Postgres connection string to be used instead of setting individual connection items
      // NOTE:  Setting this value will cause it to override any other value (such as database or user) defined
      // in the defaults object.
      connectionString: void 0,
      // database port
      port: 5432,
      // number of rows to return at a time from a prepared statement's
      // portal. 0 will return all rows at once
      rows: 0,
      // binary result mode
      binary: false,
      // Connection pool options - see https://github.com/brianc/node-pg-pool
      // number of connections to use in connection pool
      // 0 will disable connection pooling
      max: 10,
      // max milliseconds a client can go unused before it is removed
      // from the pool and destroyed
      idleTimeoutMillis: 3e4,
      client_encoding: "",
      ssl: false,
      // SSL negotiation style: 'postgres' (traditional SSLRequest) or 'direct'
      sslnegotiation: void 0,
      application_name: void 0,
      fallback_application_name: void 0,
      options: void 0,
      parseInputDatesAsUTC: false,
      // max milliseconds any query using this connection will execute for before timing out in error.
      // false=unlimited
      statement_timeout: false,
      // Abort any statement that waits longer than the specified duration in milliseconds while attempting to acquire a lock.
      // false=unlimited
      lock_timeout: false,
      // Terminate any session with an open transaction that has been idle for longer than the specified duration in milliseconds
      // false=unlimited
      idle_in_transaction_session_timeout: false,
      // max milliseconds to wait for query to complete (client side)
      query_timeout: false,
      connect_timeout: 0,
      keepalives: 1,
      keepalives_idle: 0
    };
    var pgTypes = require_pg_types();
    var parseBigInteger = pgTypes.getTypeParser(20, "text");
    var parseBigIntegerArray = pgTypes.getTypeParser(1016, "text");
    module.exports.__defineSetter__("parseInt8", function(val) {
      pgTypes.setTypeParser(20, "text", val ? pgTypes.getTypeParser(23, "text") : parseBigInteger);
      pgTypes.setTypeParser(1016, "text", val ? pgTypes.getTypeParser(1007, "text") : parseBigIntegerArray);
    });
  }
});

// node-built-in-modules:util
import libDefault2 from "util";
var require_util = __commonJS({
  "node-built-in-modules:util"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault2;
  }
});

// node-built-in-modules:util/types
import libDefault3 from "util/types";
var require_types = __commonJS({
  "node-built-in-modules:util/types"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault3;
  }
});

// node_modules/pg/lib/utils.js
var require_utils2 = __commonJS({
  "node_modules/pg/lib/utils.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var defaults = require_defaults();
    var nodeUtils = require_util();
    var { isDate } = require_types();
    var invalidDateDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Sending an invalid date to Postgres is deprecated and will throw an error in the next major version of pg. Ensure any Date object passed as a query parameter is valid.",
      "PG_INVALID_DATE"
    );
    function escapeElement(elementRepresentation) {
      const escaped = elementRepresentation.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
      return '"' + escaped + '"';
    }
    __name(escapeElement, "escapeElement");
    function arrayString(val) {
      let result = "{";
      for (let i = 0; i < val.length; i++) {
        if (i > 0) {
          result += ",";
        }
        let item = val[i];
        if (item == null) {
          result += "NULL";
        } else if (Array.isArray(item)) {
          result += arrayString(item);
        } else if (ArrayBuffer.isView(item)) {
          if (!(item instanceof Buffer)) {
            item = Buffer.from(item.buffer, item.byteOffset, item.byteLength);
          }
          result += "\\\\x" + item.toString("hex");
        } else {
          result += escapeElement(prepareValue(item));
        }
      }
      result += "}";
      return result;
    }
    __name(arrayString, "arrayString");
    var prepareValue = /* @__PURE__ */ __name(function(val, seen) {
      if (val == null) {
        return null;
      }
      if (typeof val === "object") {
        if (val instanceof Buffer) {
          return val;
        }
        if (ArrayBuffer.isView(val)) {
          return Buffer.from(val.buffer, val.byteOffset, val.byteLength);
        }
        if (isDate(val)) {
          if (isNaN(val.getTime())) {
            invalidDateDeprecationNotice();
          }
          if (defaults.parseInputDatesAsUTC) {
            return dateToStringUTC(val);
          } else {
            return dateToString(val);
          }
        }
        if (Array.isArray(val)) {
          return arrayString(val);
        }
        return prepareObject(val, seen);
      }
      return val.toString();
    }, "prepareValue");
    function prepareObject(val, seen) {
      if (val && typeof val.toPostgres === "function") {
        seen = seen || [];
        if (seen.indexOf(val) !== -1) {
          throw new Error('circular reference detected while preparing "' + val + '" for query');
        }
        seen.push(val);
        return prepareValue(val.toPostgres(prepareValue), seen);
      }
      return JSON.stringify(val);
    }
    __name(prepareObject, "prepareObject");
    function dateToString(date) {
      let offset = -date.getTimezoneOffset();
      let year = date.getFullYear();
      const isBCYear = year < 1;
      if (isBCYear) year = Math.abs(year) + 1;
      let ret = String(year).padStart(4, "0") + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0") + "T" + String(date.getHours()).padStart(2, "0") + ":" + String(date.getMinutes()).padStart(2, "0") + ":" + String(date.getSeconds()).padStart(2, "0") + "." + String(date.getMilliseconds()).padStart(3, "0");
      if (offset < 0) {
        ret += "-";
        offset *= -1;
      } else {
        ret += "+";
      }
      ret += String(Math.floor(offset / 60)).padStart(2, "0") + ":" + String(offset % 60).padStart(2, "0");
      if (isBCYear) ret += " BC";
      return ret;
    }
    __name(dateToString, "dateToString");
    function dateToStringUTC(date) {
      let year = date.getUTCFullYear();
      const isBCYear = year < 1;
      if (isBCYear) year = Math.abs(year) + 1;
      let ret = String(year).padStart(4, "0") + "-" + String(date.getUTCMonth() + 1).padStart(2, "0") + "-" + String(date.getUTCDate()).padStart(2, "0") + "T" + String(date.getUTCHours()).padStart(2, "0") + ":" + String(date.getUTCMinutes()).padStart(2, "0") + ":" + String(date.getUTCSeconds()).padStart(2, "0") + "." + String(date.getUTCMilliseconds()).padStart(3, "0");
      ret += "+00:00";
      if (isBCYear) ret += " BC";
      return ret;
    }
    __name(dateToStringUTC, "dateToStringUTC");
    function normalizeQueryConfig(config2, values, callback) {
      config2 = typeof config2 === "string" ? { text: config2 } : cloneQueryConfig(config2);
      if (values) {
        if (typeof values === "function") {
          config2.callback = values;
        } else {
          config2.values = values;
        }
      }
      if (callback) {
        config2.callback = callback;
      }
      return config2;
    }
    __name(normalizeQueryConfig, "normalizeQueryConfig");
    function cloneQueryConfig(config2) {
      if (config2 == null) {
        return config2;
      }
      return Object.defineProperties(Object.create(Object.getPrototypeOf(config2)), Object.getOwnPropertyDescriptors(config2));
    }
    __name(cloneQueryConfig, "cloneQueryConfig");
    var escapeIdentifier = /* @__PURE__ */ __name(function(str) {
      return '"' + str.replace(/"/g, '""') + '"';
    }, "escapeIdentifier");
    var escapeLiteral = /* @__PURE__ */ __name(function(str) {
      let hasBackslash = false;
      let escaped = "'";
      if (str == null) {
        return "''";
      }
      if (typeof str !== "string") {
        return "''";
      }
      for (let i = 0; i < str.length; i++) {
        const c = str[i];
        if (c === "'") {
          escaped += c + c;
        } else if (c === "\\") {
          escaped += c + c;
          hasBackslash = true;
        } else {
          escaped += c;
        }
      }
      escaped += "'";
      if (hasBackslash === true) {
        escaped = " E" + escaped;
      }
      return escaped;
    }, "escapeLiteral");
    module.exports = {
      prepareValue: /* @__PURE__ */ __name(function prepareValueWrapper(value) {
        return prepareValue(value);
      }, "prepareValueWrapper"),
      normalizeQueryConfig,
      escapeIdentifier,
      escapeLiteral
    };
  }
});

// node-built-in-modules:crypto
import libDefault4 from "crypto";
var require_crypto2 = __commonJS({
  "node-built-in-modules:crypto"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault4;
  }
});

// node_modules/pg/lib/crypto/utils.js
var require_utils3 = __commonJS({
  "node_modules/pg/lib/crypto/utils.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var nodeCrypto = require_crypto2();
    module.exports = {
      postgresMd5PasswordHash,
      randomBytes,
      deriveKey: deriveKey2,
      sha256,
      hashByName,
      hmacSha256,
      md5
    };
    var webCrypto = nodeCrypto.webcrypto || globalThis.crypto;
    var subtleCrypto = webCrypto.subtle;
    var textEncoder = new TextEncoder();
    function randomBytes(length) {
      return webCrypto.getRandomValues(Buffer.alloc(length));
    }
    __name(randomBytes, "randomBytes");
    async function md5(string) {
      try {
        return nodeCrypto.createHash("md5").update(string, "utf-8").digest("hex");
      } catch (e) {
        const data = typeof string === "string" ? textEncoder.encode(string) : string;
        const hash = await subtleCrypto.digest("MD5", data);
        return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
      }
    }
    __name(md5, "md5");
    async function postgresMd5PasswordHash(user, password, salt) {
      const inner = await md5(password + user);
      const outer = await md5(Buffer.concat([Buffer.from(inner), salt]));
      return "md5" + outer;
    }
    __name(postgresMd5PasswordHash, "postgresMd5PasswordHash");
    async function sha256(text) {
      return await subtleCrypto.digest("SHA-256", text);
    }
    __name(sha256, "sha256");
    async function hashByName(hashName, text) {
      return await subtleCrypto.digest(hashName, text);
    }
    __name(hashByName, "hashByName");
    async function hmacSha256(keyBuffer, msg) {
      const key = await subtleCrypto.importKey("raw", keyBuffer, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
      return await subtleCrypto.sign("HMAC", key, textEncoder.encode(msg));
    }
    __name(hmacSha256, "hmacSha256");
    async function deriveKey2(password, salt, iterations) {
      const key = await subtleCrypto.importKey("raw", textEncoder.encode(password), "PBKDF2", false, ["deriveBits"]);
      const params = { name: "PBKDF2", hash: "SHA-256", salt, iterations };
      return await subtleCrypto.deriveBits(params, key, 32 * 8, ["deriveBits"]);
    }
    __name(deriveKey2, "deriveKey");
  }
});

// node_modules/pg/lib/crypto/cert-signatures.js
var require_cert_signatures = __commonJS({
  "node_modules/pg/lib/crypto/cert-signatures.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    function x509Error(msg, cert) {
      return new Error("SASL channel binding: " + msg + " when parsing public certificate " + cert.toString("base64"));
    }
    __name(x509Error, "x509Error");
    function readASN1Length(data, index) {
      let length = data[index++];
      if (length < 128) return { length, index };
      const lengthBytes = length & 127;
      if (lengthBytes > 4) throw x509Error("bad length", data);
      length = 0;
      for (let i = 0; i < lengthBytes; i++) {
        length = length << 8 | data[index++];
      }
      return { length, index };
    }
    __name(readASN1Length, "readASN1Length");
    function readASN1OID(data, index) {
      if (data[index++] !== 6) throw x509Error("non-OID data", data);
      const { length: OIDLength, index: indexAfterOIDLength } = readASN1Length(data, index);
      index = indexAfterOIDLength;
      const lastIndex = index + OIDLength;
      const byte1 = data[index++];
      let oid = (byte1 / 40 >> 0) + "." + byte1 % 40;
      while (index < lastIndex) {
        let value = 0;
        while (index < lastIndex) {
          const nextByte = data[index++];
          value = value << 7 | nextByte & 127;
          if (nextByte < 128) break;
        }
        oid += "." + value;
      }
      return { oid, index };
    }
    __name(readASN1OID, "readASN1OID");
    function expectASN1Seq(data, index) {
      if (data[index++] !== 48) throw x509Error("non-sequence data", data);
      return readASN1Length(data, index);
    }
    __name(expectASN1Seq, "expectASN1Seq");
    function signatureAlgorithmHashFromCertificate(data, index) {
      if (index === void 0) index = 0;
      index = expectASN1Seq(data, index).index;
      const { length: certInfoLength, index: indexAfterCertInfoLength } = expectASN1Seq(data, index);
      index = indexAfterCertInfoLength + certInfoLength;
      index = expectASN1Seq(data, index).index;
      const { oid, index: indexAfterOID } = readASN1OID(data, index);
      switch (oid) {
        // RSA
        case "1.2.840.113549.1.1.4":
          return "MD5";
        case "1.2.840.113549.1.1.5":
          return "SHA-1";
        case "1.2.840.113549.1.1.11":
          return "SHA-256";
        case "1.2.840.113549.1.1.12":
          return "SHA-384";
        case "1.2.840.113549.1.1.13":
          return "SHA-512";
        case "1.2.840.113549.1.1.14":
          return "SHA-224";
        case "1.2.840.113549.1.1.15":
          return "SHA512-224";
        case "1.2.840.113549.1.1.16":
          return "SHA512-256";
        // ECDSA
        case "1.2.840.10045.4.1":
          return "SHA-1";
        case "1.2.840.10045.4.3.1":
          return "SHA-224";
        case "1.2.840.10045.4.3.2":
          return "SHA-256";
        case "1.2.840.10045.4.3.3":
          return "SHA-384";
        case "1.2.840.10045.4.3.4":
          return "SHA-512";
        // RSASSA-PSS: hash is indicated separately
        case "1.2.840.113549.1.1.10": {
          index = indexAfterOID;
          index = expectASN1Seq(data, index).index;
          if (data[index++] !== 160) throw x509Error("non-tag data", data);
          index = readASN1Length(data, index).index;
          index = expectASN1Seq(data, index).index;
          const { oid: hashOID } = readASN1OID(data, index);
          switch (hashOID) {
            // standalone hash OIDs
            case "1.2.840.113549.2.5":
              return "MD5";
            case "1.3.14.3.2.26":
              return "SHA-1";
            case "2.16.840.1.101.3.4.2.1":
              return "SHA-256";
            case "2.16.840.1.101.3.4.2.2":
              return "SHA-384";
            case "2.16.840.1.101.3.4.2.3":
              return "SHA-512";
          }
          throw x509Error("unknown hash OID " + hashOID, data);
        }
        // Ed25519 -- see https://github.com/openssl/openssl/issues/15477
        case "1.3.101.110":
        case "1.3.101.112":
          return "SHA-512";
        // Ed448 -- still not in pg 17.2 (if supported, digest would be SHAKE256 x 64 bytes)
        case "1.3.101.111":
        case "1.3.101.113":
          throw x509Error("Ed448 certificate channel binding is not currently supported by Postgres");
      }
      throw x509Error("unknown OID " + oid, data);
    }
    __name(signatureAlgorithmHashFromCertificate, "signatureAlgorithmHashFromCertificate");
    module.exports = { signatureAlgorithmHashFromCertificate };
  }
});

// node_modules/pg/lib/crypto/sasl.js
var require_sasl = __commonJS({
  "node_modules/pg/lib/crypto/sasl.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var crypto2 = require_utils3();
    var { signatureAlgorithmHashFromCertificate } = require_cert_signatures();
    function saslprep(password) {
      const nonAsciiSpace = /[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000]/g;
      const mappedToNothing = /[\u00AD\u034F\u1806\u180B\u180C\u180D\u200C\u200D\u2060\uFE00-\uFE0F\uFEFF]/g;
      return password.replace(nonAsciiSpace, " ").replace(mappedToNothing, "").normalize("NFKC");
    }
    __name(saslprep, "saslprep");
    var DEFAULT_MAX_SCRAM_ITERATIONS = 1e5;
    function startSession(mechanisms, stream, scramMaxIterations = DEFAULT_MAX_SCRAM_ITERATIONS) {
      const candidates = ["SCRAM-SHA-256"];
      if (stream) candidates.unshift("SCRAM-SHA-256-PLUS");
      const mechanism = candidates.find((candidate) => mechanisms.includes(candidate));
      if (!mechanism) {
        throw new Error("SASL: Only mechanism(s) " + candidates.join(" and ") + " are supported");
      }
      if (mechanism === "SCRAM-SHA-256-PLUS" && typeof stream.getPeerCertificate !== "function") {
        throw new Error("SASL: Mechanism SCRAM-SHA-256-PLUS requires a certificate");
      }
      const clientNonce = crypto2.randomBytes(18).toString("base64");
      const gs2Header = mechanism === "SCRAM-SHA-256-PLUS" ? "p=tls-server-end-point" : stream ? "y" : "n";
      return {
        mechanism,
        clientNonce,
        response: gs2Header + ",,n=*,r=" + clientNonce,
        message: "SASLInitialResponse",
        scramMaxIterations
      };
    }
    __name(startSession, "startSession");
    async function continueSession(session, password, serverData, stream) {
      if (session.message !== "SASLInitialResponse") {
        throw new Error("SASL: Last message was not SASLInitialResponse");
      }
      if (typeof password !== "string") {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string");
      }
      if (password === "") {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a non-empty string");
      }
      if (typeof serverData !== "string") {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: serverData must be a string");
      }
      const sv = parseServerFirstMessage(serverData);
      if (!sv.nonce.startsWith(session.clientNonce)) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
      } else if (sv.nonce.length === session.clientNonce.length) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
      }
      const scramMaxIterations = typeof session.scramMaxIterations === "number" ? session.scramMaxIterations : DEFAULT_MAX_SCRAM_ITERATIONS;
      if (scramMaxIterations !== 0 && sv.iteration > scramMaxIterations) {
        throw new Error(
          "SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration count " + sv.iteration + " exceeds scramMaxIterations of " + scramMaxIterations
        );
      }
      const clientFirstMessageBare = "n=*,r=" + session.clientNonce;
      const serverFirstMessage = "r=" + sv.nonce + ",s=" + sv.salt + ",i=" + sv.iteration;
      let channelBinding = stream ? "eSws" : "biws";
      if (session.mechanism === "SCRAM-SHA-256-PLUS") {
        const peerCert = stream.getPeerCertificate().raw;
        let hashName = signatureAlgorithmHashFromCertificate(peerCert);
        if (hashName === "MD5" || hashName === "SHA-1") hashName = "SHA-256";
        const certHash = await crypto2.hashByName(hashName, peerCert);
        const bindingData = Buffer.concat([Buffer.from("p=tls-server-end-point,,"), Buffer.from(certHash)]);
        channelBinding = bindingData.toString("base64");
      }
      const clientFinalMessageWithoutProof = "c=" + channelBinding + ",r=" + sv.nonce;
      const authMessage = clientFirstMessageBare + "," + serverFirstMessage + "," + clientFinalMessageWithoutProof;
      const saltBytes = Buffer.from(sv.salt, "base64");
      const saltedPassword = await crypto2.deriveKey(saslprep(password), saltBytes, sv.iteration);
      const clientKey = await crypto2.hmacSha256(saltedPassword, "Client Key");
      const storedKey = await crypto2.sha256(clientKey);
      const clientSignature = await crypto2.hmacSha256(storedKey, authMessage);
      const clientProof = xorBuffers(Buffer.from(clientKey), Buffer.from(clientSignature)).toString("base64");
      const serverKey = await crypto2.hmacSha256(saltedPassword, "Server Key");
      const serverSignatureBytes = await crypto2.hmacSha256(serverKey, authMessage);
      session.message = "SASLResponse";
      session.serverSignature = Buffer.from(serverSignatureBytes).toString("base64");
      session.response = clientFinalMessageWithoutProof + ",p=" + clientProof;
    }
    __name(continueSession, "continueSession");
    function finalizeSession(session, serverData) {
      if (session.message !== "SASLResponse") {
        throw new Error("SASL: Last message was not SASLResponse");
      }
      if (typeof serverData !== "string") {
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: serverData must be a string");
      }
      const { serverSignature } = parseServerFinalMessage(serverData);
      if (serverSignature !== session.serverSignature) {
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature does not match");
      }
    }
    __name(finalizeSession, "finalizeSession");
    function isPrintableChars(text) {
      if (typeof text !== "string") {
        throw new TypeError("SASL: text must be a string");
      }
      return text.split("").map((_, i) => text.charCodeAt(i)).every((c) => c >= 33 && c <= 43 || c >= 45 && c <= 126);
    }
    __name(isPrintableChars, "isPrintableChars");
    function isBase64(text) {
      return /^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(text);
    }
    __name(isBase64, "isBase64");
    function parseAttributePairs(text) {
      if (typeof text !== "string") {
        throw new TypeError("SASL: attribute pairs text must be a string");
      }
      return new Map(
        text.split(",").map((attrValue) => {
          if (!/^.=/.test(attrValue)) {
            throw new Error("SASL: Invalid attribute pair entry");
          }
          const name = attrValue[0];
          const value = attrValue.substring(2);
          return [name, value];
        })
      );
    }
    __name(parseAttributePairs, "parseAttributePairs");
    function parseServerFirstMessage(data) {
      const attrPairs = parseAttributePairs(data);
      const nonce = attrPairs.get("r");
      if (!nonce) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing");
      } else if (!isPrintableChars(nonce)) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce must only contain printable characters");
      }
      const salt = attrPairs.get("s");
      if (!salt) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing");
      } else if (!isBase64(salt)) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt must be base64");
      }
      const iterationText = attrPairs.get("i");
      if (!iterationText) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration missing");
      } else if (!/^[1-9][0-9]*$/.test(iterationText)) {
        throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: invalid iteration count");
      }
      const iteration = parseInt(iterationText, 10);
      return {
        nonce,
        salt,
        iteration
      };
    }
    __name(parseServerFirstMessage, "parseServerFirstMessage");
    function parseServerFinalMessage(serverData) {
      const attrPairs = parseAttributePairs(serverData);
      const error3 = attrPairs.get("e");
      const serverSignature = attrPairs.get("v");
      if (error3) {
        throw new Error(`SASL: SCRAM-SERVER-FINAL-MESSAGE: server returned error: "${error3}"`);
      }
      if (!serverSignature) {
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature is missing");
      } else if (!isBase64(serverSignature)) {
        throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature must be base64");
      }
      return {
        serverSignature
      };
    }
    __name(parseServerFinalMessage, "parseServerFinalMessage");
    function xorBuffers(a, b) {
      if (!Buffer.isBuffer(a)) {
        throw new TypeError("first argument must be a Buffer");
      }
      if (!Buffer.isBuffer(b)) {
        throw new TypeError("second argument must be a Buffer");
      }
      if (a.length !== b.length) {
        throw new Error("Buffer lengths must match");
      }
      if (a.length === 0) {
        throw new Error("Buffers cannot be empty");
      }
      return Buffer.from(a.map((_, i) => a[i] ^ b[i]));
    }
    __name(xorBuffers, "xorBuffers");
    module.exports = {
      startSession,
      continueSession,
      finalizeSession,
      DEFAULT_MAX_SCRAM_ITERATIONS
    };
  }
});

// node_modules/pg/lib/type-overrides.js
var require_type_overrides = __commonJS({
  "node_modules/pg/lib/type-overrides.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var types = require_pg_types();
    function TypeOverrides(userTypes) {
      this._types = userTypes || types;
      this.text = {};
      this.binary = {};
    }
    __name(TypeOverrides, "TypeOverrides");
    TypeOverrides.prototype.getOverrides = function(format) {
      switch (format) {
        case "text":
          return this.text;
        case "binary":
          return this.binary;
        default:
          return {};
      }
    };
    TypeOverrides.prototype.setTypeParser = function(oid, format, parseFn) {
      if (typeof format === "function") {
        parseFn = format;
        format = "text";
      }
      this.getOverrides(format)[oid] = parseFn;
    };
    TypeOverrides.prototype.getTypeParser = function(oid, format) {
      format = format || "text";
      return this.getOverrides(format)[oid] || this._types.getTypeParser(oid, format);
    };
    module.exports = TypeOverrides;
  }
});

// node-built-in-modules:dns
import libDefault5 from "dns";
var require_dns = __commonJS({
  "node-built-in-modules:dns"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault5;
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/promises.mjs
var access, copyFile, cp, open, opendir, rename, truncate, rm, rmdir, mkdir, readdir, readlink, symlink, lstat, stat, link, unlink, chmod, lchmod, lchown, chown, utimes, lutimes, realpath, mkdtemp, writeFile, appendFile, readFile, watch, statfs, glob;
var init_promises = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/promises.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_utils();
    access = /* @__PURE__ */ notImplemented("fs.access");
    copyFile = /* @__PURE__ */ notImplemented("fs.copyFile");
    cp = /* @__PURE__ */ notImplemented("fs.cp");
    open = /* @__PURE__ */ notImplemented("fs.open");
    opendir = /* @__PURE__ */ notImplemented("fs.opendir");
    rename = /* @__PURE__ */ notImplemented("fs.rename");
    truncate = /* @__PURE__ */ notImplemented("fs.truncate");
    rm = /* @__PURE__ */ notImplemented("fs.rm");
    rmdir = /* @__PURE__ */ notImplemented("fs.rmdir");
    mkdir = /* @__PURE__ */ notImplemented("fs.mkdir");
    readdir = /* @__PURE__ */ notImplemented("fs.readdir");
    readlink = /* @__PURE__ */ notImplemented("fs.readlink");
    symlink = /* @__PURE__ */ notImplemented("fs.symlink");
    lstat = /* @__PURE__ */ notImplemented("fs.lstat");
    stat = /* @__PURE__ */ notImplemented("fs.stat");
    link = /* @__PURE__ */ notImplemented("fs.link");
    unlink = /* @__PURE__ */ notImplemented("fs.unlink");
    chmod = /* @__PURE__ */ notImplemented("fs.chmod");
    lchmod = /* @__PURE__ */ notImplemented("fs.lchmod");
    lchown = /* @__PURE__ */ notImplemented("fs.lchown");
    chown = /* @__PURE__ */ notImplemented("fs.chown");
    utimes = /* @__PURE__ */ notImplemented("fs.utimes");
    lutimes = /* @__PURE__ */ notImplemented("fs.lutimes");
    realpath = /* @__PURE__ */ notImplemented("fs.realpath");
    mkdtemp = /* @__PURE__ */ notImplemented("fs.mkdtemp");
    writeFile = /* @__PURE__ */ notImplemented("fs.writeFile");
    appendFile = /* @__PURE__ */ notImplemented("fs.appendFile");
    readFile = /* @__PURE__ */ notImplemented("fs.readFile");
    watch = /* @__PURE__ */ notImplemented("fs.watch");
    statfs = /* @__PURE__ */ notImplemented("fs.statfs");
    glob = /* @__PURE__ */ notImplemented("fs.glob");
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/constants.mjs
var constants_exports = {};
__export(constants_exports, {
  COPYFILE_EXCL: () => COPYFILE_EXCL,
  COPYFILE_FICLONE: () => COPYFILE_FICLONE,
  COPYFILE_FICLONE_FORCE: () => COPYFILE_FICLONE_FORCE,
  EXTENSIONLESS_FORMAT_JAVASCRIPT: () => EXTENSIONLESS_FORMAT_JAVASCRIPT,
  EXTENSIONLESS_FORMAT_WASM: () => EXTENSIONLESS_FORMAT_WASM,
  F_OK: () => F_OK,
  O_APPEND: () => O_APPEND,
  O_CREAT: () => O_CREAT,
  O_DIRECT: () => O_DIRECT,
  O_DIRECTORY: () => O_DIRECTORY,
  O_DSYNC: () => O_DSYNC,
  O_EXCL: () => O_EXCL,
  O_NOATIME: () => O_NOATIME,
  O_NOCTTY: () => O_NOCTTY,
  O_NOFOLLOW: () => O_NOFOLLOW,
  O_NONBLOCK: () => O_NONBLOCK,
  O_RDONLY: () => O_RDONLY,
  O_RDWR: () => O_RDWR,
  O_SYNC: () => O_SYNC,
  O_TRUNC: () => O_TRUNC,
  O_WRONLY: () => O_WRONLY,
  R_OK: () => R_OK,
  S_IFBLK: () => S_IFBLK,
  S_IFCHR: () => S_IFCHR,
  S_IFDIR: () => S_IFDIR,
  S_IFIFO: () => S_IFIFO,
  S_IFLNK: () => S_IFLNK,
  S_IFMT: () => S_IFMT,
  S_IFREG: () => S_IFREG,
  S_IFSOCK: () => S_IFSOCK,
  S_IRGRP: () => S_IRGRP,
  S_IROTH: () => S_IROTH,
  S_IRUSR: () => S_IRUSR,
  S_IRWXG: () => S_IRWXG,
  S_IRWXO: () => S_IRWXO,
  S_IRWXU: () => S_IRWXU,
  S_IWGRP: () => S_IWGRP,
  S_IWOTH: () => S_IWOTH,
  S_IWUSR: () => S_IWUSR,
  S_IXGRP: () => S_IXGRP,
  S_IXOTH: () => S_IXOTH,
  S_IXUSR: () => S_IXUSR,
  UV_DIRENT_BLOCK: () => UV_DIRENT_BLOCK,
  UV_DIRENT_CHAR: () => UV_DIRENT_CHAR,
  UV_DIRENT_DIR: () => UV_DIRENT_DIR,
  UV_DIRENT_FIFO: () => UV_DIRENT_FIFO,
  UV_DIRENT_FILE: () => UV_DIRENT_FILE,
  UV_DIRENT_LINK: () => UV_DIRENT_LINK,
  UV_DIRENT_SOCKET: () => UV_DIRENT_SOCKET,
  UV_DIRENT_UNKNOWN: () => UV_DIRENT_UNKNOWN,
  UV_FS_COPYFILE_EXCL: () => UV_FS_COPYFILE_EXCL,
  UV_FS_COPYFILE_FICLONE: () => UV_FS_COPYFILE_FICLONE,
  UV_FS_COPYFILE_FICLONE_FORCE: () => UV_FS_COPYFILE_FICLONE_FORCE,
  UV_FS_O_FILEMAP: () => UV_FS_O_FILEMAP,
  UV_FS_SYMLINK_DIR: () => UV_FS_SYMLINK_DIR,
  UV_FS_SYMLINK_JUNCTION: () => UV_FS_SYMLINK_JUNCTION,
  W_OK: () => W_OK,
  X_OK: () => X_OK
});
var UV_FS_SYMLINK_DIR, UV_FS_SYMLINK_JUNCTION, O_RDONLY, O_WRONLY, O_RDWR, UV_DIRENT_UNKNOWN, UV_DIRENT_FILE, UV_DIRENT_DIR, UV_DIRENT_LINK, UV_DIRENT_FIFO, UV_DIRENT_SOCKET, UV_DIRENT_CHAR, UV_DIRENT_BLOCK, EXTENSIONLESS_FORMAT_JAVASCRIPT, EXTENSIONLESS_FORMAT_WASM, S_IFMT, S_IFREG, S_IFDIR, S_IFCHR, S_IFBLK, S_IFIFO, S_IFLNK, S_IFSOCK, O_CREAT, O_EXCL, UV_FS_O_FILEMAP, O_NOCTTY, O_TRUNC, O_APPEND, O_DIRECTORY, O_NOATIME, O_NOFOLLOW, O_SYNC, O_DSYNC, O_DIRECT, O_NONBLOCK, S_IRWXU, S_IRUSR, S_IWUSR, S_IXUSR, S_IRWXG, S_IRGRP, S_IWGRP, S_IXGRP, S_IRWXO, S_IROTH, S_IWOTH, S_IXOTH, F_OK, R_OK, W_OK, X_OK, UV_FS_COPYFILE_EXCL, COPYFILE_EXCL, UV_FS_COPYFILE_FICLONE, COPYFILE_FICLONE, UV_FS_COPYFILE_FICLONE_FORCE, COPYFILE_FICLONE_FORCE;
var init_constants = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/constants.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    UV_FS_SYMLINK_DIR = 1;
    UV_FS_SYMLINK_JUNCTION = 2;
    O_RDONLY = 0;
    O_WRONLY = 1;
    O_RDWR = 2;
    UV_DIRENT_UNKNOWN = 0;
    UV_DIRENT_FILE = 1;
    UV_DIRENT_DIR = 2;
    UV_DIRENT_LINK = 3;
    UV_DIRENT_FIFO = 4;
    UV_DIRENT_SOCKET = 5;
    UV_DIRENT_CHAR = 6;
    UV_DIRENT_BLOCK = 7;
    EXTENSIONLESS_FORMAT_JAVASCRIPT = 0;
    EXTENSIONLESS_FORMAT_WASM = 1;
    S_IFMT = 61440;
    S_IFREG = 32768;
    S_IFDIR = 16384;
    S_IFCHR = 8192;
    S_IFBLK = 24576;
    S_IFIFO = 4096;
    S_IFLNK = 40960;
    S_IFSOCK = 49152;
    O_CREAT = 64;
    O_EXCL = 128;
    UV_FS_O_FILEMAP = 0;
    O_NOCTTY = 256;
    O_TRUNC = 512;
    O_APPEND = 1024;
    O_DIRECTORY = 65536;
    O_NOATIME = 262144;
    O_NOFOLLOW = 131072;
    O_SYNC = 1052672;
    O_DSYNC = 4096;
    O_DIRECT = 16384;
    O_NONBLOCK = 2048;
    S_IRWXU = 448;
    S_IRUSR = 256;
    S_IWUSR = 128;
    S_IXUSR = 64;
    S_IRWXG = 56;
    S_IRGRP = 32;
    S_IWGRP = 16;
    S_IXGRP = 8;
    S_IRWXO = 7;
    S_IROTH = 4;
    S_IWOTH = 2;
    S_IXOTH = 1;
    F_OK = 0;
    R_OK = 4;
    W_OK = 2;
    X_OK = 1;
    UV_FS_COPYFILE_EXCL = 1;
    COPYFILE_EXCL = 1;
    UV_FS_COPYFILE_FICLONE = 2;
    COPYFILE_FICLONE = 2;
    UV_FS_COPYFILE_FICLONE_FORCE = 4;
    COPYFILE_FICLONE_FORCE = 4;
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/fs/promises.mjs
var promises_default;
var init_promises2 = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/fs/promises.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_promises();
    init_constants();
    init_promises();
    promises_default = {
      constants: constants_exports,
      access,
      appendFile,
      chmod,
      chown,
      copyFile,
      cp,
      glob,
      lchmod,
      lchown,
      link,
      lstat,
      lutimes,
      mkdir,
      mkdtemp,
      open,
      opendir,
      readFile,
      readdir,
      readlink,
      realpath,
      rename,
      rm,
      rmdir,
      stat,
      statfs,
      symlink,
      truncate,
      unlink,
      utimes,
      watch,
      writeFile
    };
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/classes.mjs
var Dir, Dirent, Stats, ReadStream2, WriteStream2, FileReadStream, FileWriteStream;
var init_classes = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/classes.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_utils();
    Dir = /* @__PURE__ */ notImplementedClass("fs.Dir");
    Dirent = /* @__PURE__ */ notImplementedClass("fs.Dirent");
    Stats = /* @__PURE__ */ notImplementedClass("fs.Stats");
    ReadStream2 = /* @__PURE__ */ notImplementedClass("fs.ReadStream");
    WriteStream2 = /* @__PURE__ */ notImplementedClass("fs.WriteStream");
    FileReadStream = ReadStream2;
    FileWriteStream = WriteStream2;
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/fs.mjs
function callbackify(fn) {
  const fnc = /* @__PURE__ */ __name(function(...args) {
    const cb = args.pop();
    fn().catch((error3) => cb(error3)).then((val) => cb(void 0, val));
  }, "fnc");
  fnc.__promisify__ = fn;
  fnc.native = fnc;
  return fnc;
}
var access2, appendFile2, chown2, chmod2, copyFile2, cp2, lchown2, lchmod2, link2, lstat2, lutimes2, mkdir2, mkdtemp2, realpath2, open2, opendir2, readdir2, readFile2, readlink2, rename2, rm2, rmdir2, stat2, symlink2, truncate2, unlink2, utimes2, writeFile2, statfs2, close, createReadStream, createWriteStream, exists, fchown, fchmod, fdatasync, fstat, fsync, ftruncate, futimes, lstatSync, read, readv, realpathSync, statSync, unwatchFile, watch2, watchFile, write, writev, _toUnixTimestamp, openAsBlob, glob2, appendFileSync, accessSync, chownSync, chmodSync, closeSync, copyFileSync, cpSync, existsSync, fchownSync, fchmodSync, fdatasyncSync, fstatSync, fsyncSync, ftruncateSync, futimesSync, lchownSync, lchmodSync, linkSync, lutimesSync, mkdirSync, mkdtempSync, openSync, opendirSync, readdirSync, readSync, readvSync, readFileSync, readlinkSync, renameSync, rmSync, rmdirSync, symlinkSync, truncateSync, unlinkSync, utimesSync, writeFileSync, writeSync, writevSync, statfsSync, globSync;
var init_fs = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/internal/fs/fs.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_utils();
    init_promises();
    __name(callbackify, "callbackify");
    access2 = callbackify(access);
    appendFile2 = callbackify(appendFile);
    chown2 = callbackify(chown);
    chmod2 = callbackify(chmod);
    copyFile2 = callbackify(copyFile);
    cp2 = callbackify(cp);
    lchown2 = callbackify(lchown);
    lchmod2 = callbackify(lchmod);
    link2 = callbackify(link);
    lstat2 = callbackify(lstat);
    lutimes2 = callbackify(lutimes);
    mkdir2 = callbackify(mkdir);
    mkdtemp2 = callbackify(mkdtemp);
    realpath2 = callbackify(realpath);
    open2 = callbackify(open);
    opendir2 = callbackify(opendir);
    readdir2 = callbackify(readdir);
    readFile2 = callbackify(readFile);
    readlink2 = callbackify(readlink);
    rename2 = callbackify(rename);
    rm2 = callbackify(rm);
    rmdir2 = callbackify(rmdir);
    stat2 = callbackify(stat);
    symlink2 = callbackify(symlink);
    truncate2 = callbackify(truncate);
    unlink2 = callbackify(unlink);
    utimes2 = callbackify(utimes);
    writeFile2 = callbackify(writeFile);
    statfs2 = callbackify(statfs);
    close = /* @__PURE__ */ notImplementedAsync("fs.close");
    createReadStream = /* @__PURE__ */ notImplementedAsync("fs.createReadStream");
    createWriteStream = /* @__PURE__ */ notImplementedAsync("fs.createWriteStream");
    exists = /* @__PURE__ */ notImplementedAsync("fs.exists");
    fchown = /* @__PURE__ */ notImplementedAsync("fs.fchown");
    fchmod = /* @__PURE__ */ notImplementedAsync("fs.fchmod");
    fdatasync = /* @__PURE__ */ notImplementedAsync("fs.fdatasync");
    fstat = /* @__PURE__ */ notImplementedAsync("fs.fstat");
    fsync = /* @__PURE__ */ notImplementedAsync("fs.fsync");
    ftruncate = /* @__PURE__ */ notImplementedAsync("fs.ftruncate");
    futimes = /* @__PURE__ */ notImplementedAsync("fs.futimes");
    lstatSync = /* @__PURE__ */ notImplementedAsync("fs.lstatSync");
    read = /* @__PURE__ */ notImplementedAsync("fs.read");
    readv = /* @__PURE__ */ notImplementedAsync("fs.readv");
    realpathSync = /* @__PURE__ */ notImplementedAsync("fs.realpathSync");
    statSync = /* @__PURE__ */ notImplementedAsync("fs.statSync");
    unwatchFile = /* @__PURE__ */ notImplementedAsync("fs.unwatchFile");
    watch2 = /* @__PURE__ */ notImplementedAsync("fs.watch");
    watchFile = /* @__PURE__ */ notImplementedAsync("fs.watchFile");
    write = /* @__PURE__ */ notImplementedAsync("fs.write");
    writev = /* @__PURE__ */ notImplementedAsync("fs.writev");
    _toUnixTimestamp = /* @__PURE__ */ notImplementedAsync("fs._toUnixTimestamp");
    openAsBlob = /* @__PURE__ */ notImplementedAsync("fs.openAsBlob");
    glob2 = /* @__PURE__ */ notImplementedAsync("fs.glob");
    appendFileSync = /* @__PURE__ */ notImplemented("fs.appendFileSync");
    accessSync = /* @__PURE__ */ notImplemented("fs.accessSync");
    chownSync = /* @__PURE__ */ notImplemented("fs.chownSync");
    chmodSync = /* @__PURE__ */ notImplemented("fs.chmodSync");
    closeSync = /* @__PURE__ */ notImplemented("fs.closeSync");
    copyFileSync = /* @__PURE__ */ notImplemented("fs.copyFileSync");
    cpSync = /* @__PURE__ */ notImplemented("fs.cpSync");
    existsSync = /* @__PURE__ */ __name(() => false, "existsSync");
    fchownSync = /* @__PURE__ */ notImplemented("fs.fchownSync");
    fchmodSync = /* @__PURE__ */ notImplemented("fs.fchmodSync");
    fdatasyncSync = /* @__PURE__ */ notImplemented("fs.fdatasyncSync");
    fstatSync = /* @__PURE__ */ notImplemented("fs.fstatSync");
    fsyncSync = /* @__PURE__ */ notImplemented("fs.fsyncSync");
    ftruncateSync = /* @__PURE__ */ notImplemented("fs.ftruncateSync");
    futimesSync = /* @__PURE__ */ notImplemented("fs.futimesSync");
    lchownSync = /* @__PURE__ */ notImplemented("fs.lchownSync");
    lchmodSync = /* @__PURE__ */ notImplemented("fs.lchmodSync");
    linkSync = /* @__PURE__ */ notImplemented("fs.linkSync");
    lutimesSync = /* @__PURE__ */ notImplemented("fs.lutimesSync");
    mkdirSync = /* @__PURE__ */ notImplemented("fs.mkdirSync");
    mkdtempSync = /* @__PURE__ */ notImplemented("fs.mkdtempSync");
    openSync = /* @__PURE__ */ notImplemented("fs.openSync");
    opendirSync = /* @__PURE__ */ notImplemented("fs.opendirSync");
    readdirSync = /* @__PURE__ */ notImplemented("fs.readdirSync");
    readSync = /* @__PURE__ */ notImplemented("fs.readSync");
    readvSync = /* @__PURE__ */ notImplemented("fs.readvSync");
    readFileSync = /* @__PURE__ */ notImplemented("fs.readFileSync");
    readlinkSync = /* @__PURE__ */ notImplemented("fs.readlinkSync");
    renameSync = /* @__PURE__ */ notImplemented("fs.renameSync");
    rmSync = /* @__PURE__ */ notImplemented("fs.rmSync");
    rmdirSync = /* @__PURE__ */ notImplemented("fs.rmdirSync");
    symlinkSync = /* @__PURE__ */ notImplemented("fs.symlinkSync");
    truncateSync = /* @__PURE__ */ notImplemented("fs.truncateSync");
    unlinkSync = /* @__PURE__ */ notImplemented("fs.unlinkSync");
    utimesSync = /* @__PURE__ */ notImplemented("fs.utimesSync");
    writeFileSync = /* @__PURE__ */ notImplemented("fs.writeFileSync");
    writeSync = /* @__PURE__ */ notImplemented("fs.writeSync");
    writevSync = /* @__PURE__ */ notImplemented("fs.writevSync");
    statfsSync = /* @__PURE__ */ notImplemented("fs.statfsSync");
    globSync = /* @__PURE__ */ notImplemented("fs.globSync");
  }
});

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/fs.mjs
var fs_default;
var init_fs2 = __esm({
  "C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/unenv/dist/runtime/node/fs.mjs"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_promises2();
    init_classes();
    init_fs();
    init_constants();
    init_constants();
    init_fs();
    init_classes();
    fs_default = {
      F_OK,
      R_OK,
      W_OK,
      X_OK,
      constants: constants_exports,
      promises: promises_default,
      Dir,
      Dirent,
      FileReadStream,
      FileWriteStream,
      ReadStream: ReadStream2,
      Stats,
      WriteStream: WriteStream2,
      _toUnixTimestamp,
      access: access2,
      accessSync,
      appendFile: appendFile2,
      appendFileSync,
      chmod: chmod2,
      chmodSync,
      chown: chown2,
      chownSync,
      close,
      closeSync,
      copyFile: copyFile2,
      copyFileSync,
      cp: cp2,
      cpSync,
      createReadStream,
      createWriteStream,
      exists,
      existsSync,
      fchmod,
      fchmodSync,
      fchown,
      fchownSync,
      fdatasync,
      fdatasyncSync,
      fstat,
      fstatSync,
      fsync,
      fsyncSync,
      ftruncate,
      ftruncateSync,
      futimes,
      futimesSync,
      glob: glob2,
      lchmod: lchmod2,
      globSync,
      lchmodSync,
      lchown: lchown2,
      lchownSync,
      link: link2,
      linkSync,
      lstat: lstat2,
      lstatSync,
      lutimes: lutimes2,
      lutimesSync,
      mkdir: mkdir2,
      mkdirSync,
      mkdtemp: mkdtemp2,
      mkdtempSync,
      open: open2,
      openAsBlob,
      openSync,
      opendir: opendir2,
      opendirSync,
      read,
      readFile: readFile2,
      readFileSync,
      readSync,
      readdir: readdir2,
      readdirSync,
      readlink: readlink2,
      readlinkSync,
      readv,
      readvSync,
      realpath: realpath2,
      realpathSync,
      rename: rename2,
      renameSync,
      rm: rm2,
      rmSync,
      rmdir: rmdir2,
      rmdirSync,
      stat: stat2,
      statSync,
      statfs: statfs2,
      statfsSync,
      symlink: symlink2,
      symlinkSync,
      truncate: truncate2,
      truncateSync,
      unlink: unlink2,
      unlinkSync,
      unwatchFile,
      utimes: utimes2,
      utimesSync,
      watch: watch2,
      watchFile,
      write,
      writeFile: writeFile2,
      writeFileSync,
      writeSync,
      writev,
      writevSync
    };
  }
});

// node-built-in-modules:fs
var require_fs = __commonJS({
  "node-built-in-modules:fs"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_fs2();
    module.exports = fs_default;
  }
});

// node_modules/pg-connection-string/index.js
var require_pg_connection_string = __commonJS({
  "node_modules/pg-connection-string/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    function parse(str, options = {}) {
      if (str.charAt(0) === "/") {
        const config3 = str.split(" ");
        return { host: config3[0], database: config3[1] };
      }
      const config2 = /* @__PURE__ */ Object.create(null);
      let result;
      let dummyHost = false;
      if (/ |%[^a-f0-9]|%[a-f0-9][^a-f0-9]/i.test(str)) {
        str = encodeURI(str).replace(/%25(\d\d)/g, "%$1");
      }
      try {
        try {
          result = new URL(str, "postgres://base");
        } catch (e) {
          result = new URL(str.replace("@/", "@___DUMMY___/"), "postgres://base");
          dummyHost = true;
        }
      } catch (err) {
        err.input && (err.input = "*****REDACTED*****");
        throw err;
      }
      for (const entry of result.searchParams.entries()) {
        config2[entry[0]] = entry[1];
      }
      config2.user = config2.user || decodeURIComponent(result.username);
      config2.password = config2.password || decodeURIComponent(result.password);
      if (result.protocol == "socket:") {
        config2.host = decodeURI(result.pathname);
        config2.database = result.searchParams.get("db");
        config2.client_encoding = result.searchParams.get("encoding");
        return config2;
      }
      const hostname = (dummyHost ? "" : result.hostname).replace(/^\[(.+)\]$/, "$1");
      if (!config2.host) {
        config2.host = decodeURIComponent(hostname);
      } else if (hostname && /^%2f/i.test(hostname)) {
        result.pathname = hostname + result.pathname;
      }
      if (!config2.port) {
        config2.port = result.port;
      }
      const pathname = result.pathname.slice(1) || null;
      config2.database = pathname ? decodeURI(pathname) : null;
      if (config2.ssl === "true" || config2.ssl === "1") {
        config2.ssl = true;
      }
      if (config2.ssl === "0") {
        config2.ssl = false;
      }
      if (config2.sslcert || config2.sslkey || config2.sslrootcert || config2.sslmode) {
        config2.ssl = {};
      }
      if (config2.sslnegotiation === "direct" && config2.ssl === void 0) {
        config2.ssl = true;
      }
      const fs = config2.sslcert || config2.sslkey || config2.sslrootcert ? require_fs() : null;
      if (config2.sslcert) {
        config2.ssl.cert = fs.readFileSync(config2.sslcert).toString();
      }
      if (config2.sslkey) {
        config2.ssl.key = fs.readFileSync(config2.sslkey).toString();
      }
      if (config2.sslrootcert) {
        config2.ssl.ca = fs.readFileSync(config2.sslrootcert).toString();
      }
      if (options.useLibpqCompat && config2.uselibpqcompat) {
        throw new Error("Both useLibpqCompat and uselibpqcompat are set. Please use only one of them.");
      }
      if (config2.uselibpqcompat === "true" || options.useLibpqCompat) {
        switch (config2.sslmode) {
          case "disable": {
            config2.ssl = false;
            break;
          }
          case "prefer": {
            config2.ssl.rejectUnauthorized = false;
            break;
          }
          case "require": {
            if (config2.sslrootcert) {
              config2.ssl.checkServerIdentity = function() {
              };
            } else {
              config2.ssl.rejectUnauthorized = false;
            }
            break;
          }
          case "verify-ca": {
            if (!config2.ssl.ca) {
              throw new Error(
                "SECURITY WARNING: Using sslmode=verify-ca requires specifying a CA with sslrootcert. If a public CA is used, verify-ca allows connections to a server that somebody else may have registered with the CA, making you vulnerable to Man-in-the-Middle attacks. Either specify a custom CA certificate with sslrootcert parameter or use sslmode=verify-full for proper security."
              );
            }
            config2.ssl.checkServerIdentity = function() {
            };
            break;
          }
          case "verify-full": {
            break;
          }
        }
      } else {
        switch (config2.sslmode) {
          case "disable": {
            config2.ssl = false;
            break;
          }
          case "prefer":
          case "require":
          case "verify-ca":
          case "verify-full": {
            if (config2.sslmode !== "verify-full") {
              deprecatedSslModeWarning(config2.sslmode);
            }
            break;
          }
          case "no-verify": {
            config2.ssl.rejectUnauthorized = false;
            break;
          }
        }
      }
      return config2;
    }
    __name(parse, "parse");
    function toConnectionOptions(sslConfig) {
      const connectionOptions = Object.entries(sslConfig).reduce((c, [key, value]) => {
        if (value !== void 0 && value !== null) {
          c[key] = value;
        }
        return c;
      }, /* @__PURE__ */ Object.create(null));
      return connectionOptions;
    }
    __name(toConnectionOptions, "toConnectionOptions");
    function toClientConfig(config2) {
      const poolConfig = Object.entries(config2).reduce((c, [key, value]) => {
        if (key === "ssl") {
          const sslConfig = value;
          if (typeof sslConfig === "boolean") {
            c[key] = sslConfig;
          }
          if (typeof sslConfig === "object") {
            c[key] = toConnectionOptions(sslConfig);
          }
        } else if (value !== void 0 && value !== null) {
          if (key === "port") {
            if (value !== "") {
              const v = parseInt(value, 10);
              if (isNaN(v)) {
                throw new Error(`Invalid ${key}: ${value}`);
              }
              c[key] = v;
            }
          } else {
            c[key] = value;
          }
        }
        return c;
      }, /* @__PURE__ */ Object.create(null));
      return poolConfig;
    }
    __name(toClientConfig, "toClientConfig");
    function parseIntoClientConfig(str) {
      return toClientConfig(parse(str));
    }
    __name(parseIntoClientConfig, "parseIntoClientConfig");
    function deprecatedSslModeWarning(sslmode) {
      if (!deprecatedSslModeWarning.warned && typeof process !== "undefined" && process.emitWarning) {
        deprecatedSslModeWarning.warned = true;
        process.emitWarning(`SECURITY WARNING: The SSL modes 'prefer', 'require', and 'verify-ca' are treated as aliases for 'verify-full'.
In the next major version (pg-connection-string v3.0.0 and pg v9.0.0), these modes will adopt standard libpq semantics, which have weaker security guarantees.

To prepare for this change:
- If you want the current behavior, explicitly use 'sslmode=verify-full'
- If you want libpq compatibility now, use 'uselibpqcompat=true&sslmode=${sslmode}'

See https://www.postgresql.org/docs/current/libpq-ssl.html for libpq SSL mode definitions.`);
      }
    }
    __name(deprecatedSslModeWarning, "deprecatedSslModeWarning");
    module.exports = parse;
    parse.parse = parse;
    parse.toClientConfig = toClientConfig;
    parse.parseIntoClientConfig = parseIntoClientConfig;
  }
});

// node_modules/pg/lib/connection-parameters.js
var require_connection_parameters = __commonJS({
  "node_modules/pg/lib/connection-parameters.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var dns = require_dns();
    var defaults = require_defaults();
    var parse = require_pg_connection_string().parse;
    var val = /* @__PURE__ */ __name(function(key, config2, envVar) {
      if (config2[key]) {
        return config2[key];
      }
      if (envVar === void 0) {
        envVar = process.env["PG" + key.toUpperCase()];
      } else if (envVar === false) {
      } else {
        envVar = process.env[envVar];
      }
      return envVar || defaults[key];
    }, "val");
    var readSSLConfigFromEnvironment = /* @__PURE__ */ __name(function() {
      switch (process.env.PGSSLMODE) {
        case "disable":
          return false;
        case "prefer":
        case "require":
        case "verify-ca":
        case "verify-full":
          return true;
        case "no-verify":
          return { rejectUnauthorized: false };
      }
      return defaults.ssl;
    }, "readSSLConfigFromEnvironment");
    var quoteParamValue = /* @__PURE__ */ __name(function(value) {
      return "'" + ("" + value).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
    }, "quoteParamValue");
    var add = /* @__PURE__ */ __name(function(params, config2, paramName) {
      const value = config2[paramName];
      if (value !== void 0 && value !== null) {
        params.push(paramName + "=" + quoteParamValue(value));
      }
    }, "add");
    var ConnectionParameters = class {
      static {
        __name(this, "ConnectionParameters");
      }
      constructor(config2) {
        config2 = typeof config2 === "string" ? parse(config2) : config2 || {};
        if (config2.connectionString) {
          config2 = Object.assign({}, config2, parse(config2.connectionString));
        }
        this.user = val("user", config2);
        this.database = val("database", config2);
        if (this.database === void 0) {
          this.database = this.user;
        }
        this.port = parseInt(val("port", config2), 10);
        this.host = val("host", config2);
        Object.defineProperty(this, "password", {
          configurable: true,
          enumerable: false,
          writable: true,
          value: val("password", config2)
        });
        this.binary = val("binary", config2);
        this.options = val("options", config2);
        this.ssl = typeof config2.ssl === "undefined" ? readSSLConfigFromEnvironment() : config2.ssl;
        if (typeof this.ssl === "string") {
          if (this.ssl === "true") {
            this.ssl = true;
          }
        }
        if (this.ssl === "no-verify") {
          this.ssl = { rejectUnauthorized: false };
        }
        if (this.ssl && this.ssl.key) {
          Object.defineProperty(this.ssl, "key", {
            enumerable: false
          });
        }
        this.sslnegotiation = val("sslnegotiation", config2, "PGSSLNEGOTIATION");
        if (this.sslnegotiation !== void 0 && this.sslnegotiation !== "postgres" && this.sslnegotiation !== "direct") {
          throw new Error(
            `Invalid sslnegotiation value: "${this.sslnegotiation}". Valid values are "postgres" and "direct".`
          );
        }
        if (this.sslnegotiation === "direct" && !this.ssl) {
          throw new Error("sslnegotiation=direct requires SSL to be enabled");
        }
        this.client_encoding = val("client_encoding", config2);
        this.replication = val("replication", config2);
        this.isDomainSocket = !(this.host || "").indexOf("/");
        this.application_name = val("application_name", config2, "PGAPPNAME");
        this.fallback_application_name = val("fallback_application_name", config2, false);
        this.statement_timeout = val("statement_timeout", config2, false);
        this.lock_timeout = val("lock_timeout", config2, false);
        this.idle_in_transaction_session_timeout = val("idle_in_transaction_session_timeout", config2, false);
        this.query_timeout = val("query_timeout", config2, false);
        if (config2.connectionTimeoutMillis === void 0) {
          this.connect_timeout = process.env.PGCONNECT_TIMEOUT || 0;
        } else {
          this.connect_timeout = Math.floor(config2.connectionTimeoutMillis / 1e3);
        }
        if (config2.keepAlive === false) {
          this.keepalives = 0;
        } else if (config2.keepAlive === true) {
          this.keepalives = 1;
        }
        if (typeof config2.keepAliveInitialDelayMillis === "number") {
          this.keepalives_idle = Math.floor(config2.keepAliveInitialDelayMillis / 1e3);
        }
      }
      getLibpqConnectionString(cb) {
        const params = [];
        add(params, this, "user");
        add(params, this, "password");
        add(params, this, "port");
        add(params, this, "application_name");
        add(params, this, "fallback_application_name");
        add(params, this, "connect_timeout");
        add(params, this, "options");
        const ssl = typeof this.ssl === "object" ? this.ssl : this.ssl ? { sslmode: this.ssl } : {};
        add(params, ssl, "sslmode");
        add(params, ssl, "sslca");
        add(params, ssl, "sslkey");
        add(params, ssl, "sslcert");
        add(params, ssl, "sslrootcert");
        add(params, this, "sslnegotiation");
        if (this.database) {
          params.push("dbname=" + quoteParamValue(this.database));
        }
        if (this.replication) {
          params.push("replication=" + quoteParamValue(this.replication));
        }
        if (this.host) {
          params.push("host=" + quoteParamValue(this.host));
        }
        if (this.isDomainSocket) {
          return cb(null, params.join(" "));
        }
        if (this.client_encoding) {
          params.push("client_encoding=" + quoteParamValue(this.client_encoding));
        }
        dns.lookup(this.host, function(err, address) {
          if (err) return cb(err, null);
          params.push("hostaddr=" + quoteParamValue(address));
          return cb(null, params.join(" "));
        });
      }
    };
    module.exports = ConnectionParameters;
  }
});

// node_modules/pg/lib/result.js
var require_result = __commonJS({
  "node_modules/pg/lib/result.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var types = require_pg_types();
    var matchRegexp = /^([A-Za-z]+)(?: (\d+))?(?: (\d+))?/;
    var Result = class {
      static {
        __name(this, "Result");
      }
      constructor(rowMode, types2) {
        this.command = null;
        this.rowCount = null;
        this.oid = null;
        this.rows = [];
        this.fields = [];
        this._parsers = void 0;
        this._types = types2;
        this.RowCtor = null;
        this.rowAsArray = rowMode === "array";
        if (this.rowAsArray) {
          this.parseRow = this._parseRowAsArray;
        }
        this._prebuiltEmptyResultObject = null;
      }
      // adds a command complete message
      addCommandComplete(msg) {
        let match;
        if (msg.text) {
          match = matchRegexp.exec(msg.text);
        } else {
          match = matchRegexp.exec(msg.command);
        }
        if (match) {
          this.command = match[1];
          if (match[3]) {
            this.oid = parseInt(match[2], 10);
            this.rowCount = parseInt(match[3], 10);
          } else if (match[2]) {
            this.rowCount = parseInt(match[2], 10);
          }
        }
      }
      _parseRowAsArray(rowData) {
        const row = new Array(rowData.length);
        for (let i = 0, len = rowData.length; i < len; i++) {
          const rawValue = rowData[i];
          if (rawValue !== null) {
            row[i] = this._parsers[i](rawValue);
          } else {
            row[i] = null;
          }
        }
        return row;
      }
      parseRow(rowData) {
        const row = { ...this._prebuiltEmptyResultObject };
        for (let i = 0, len = rowData.length; i < len; i++) {
          const rawValue = rowData[i];
          const field = this.fields[i].name;
          if (rawValue !== null) {
            const v = this.fields[i].format === "binary" ? Buffer.from(rawValue) : rawValue;
            row[field] = this._parsers[i](v);
          } else {
            row[field] = null;
          }
        }
        return row;
      }
      addRow(row) {
        this.rows.push(row);
      }
      addFields(fieldDescriptions) {
        this.fields = fieldDescriptions;
        if (this.fields.length) {
          this._parsers = new Array(fieldDescriptions.length);
        }
        const row = /* @__PURE__ */ Object.create(null);
        for (let i = 0; i < fieldDescriptions.length; i++) {
          const desc = fieldDescriptions[i];
          row[desc.name] = null;
          if (this._types) {
            this._parsers[i] = this._types.getTypeParser(desc.dataTypeID, desc.format || "text");
          } else {
            this._parsers[i] = types.getTypeParser(desc.dataTypeID, desc.format || "text");
          }
        }
        this._prebuiltEmptyResultObject = { ...row };
      }
    };
    module.exports = Result;
  }
});

// node_modules/pg/lib/query.js
var require_query = __commonJS({
  "node_modules/pg/lib/query.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { EventEmitter: EventEmitter2 } = require_events();
    var Result = require_result();
    var utils = require_utils2();
    var Query = class extends EventEmitter2 {
      static {
        __name(this, "Query");
      }
      constructor(config2, values, callback) {
        super();
        config2 = utils.normalizeQueryConfig(config2, values, callback);
        this.text = config2.text;
        this.values = config2.values;
        this.rows = config2.rows;
        this.types = config2.types;
        this.name = config2.name;
        this.queryMode = config2.queryMode;
        this.binary = config2.binary;
        this.portal = config2.portal || "";
        this.callback = config2.callback;
        this._rowMode = config2.rowMode;
        if (process.domain && config2.callback) {
          this.callback = process.domain.bind(config2.callback);
        }
        this._result = new Result(this._rowMode, this.types);
        this._results = this._result;
        this._canceledDueToError = false;
      }
      requiresPreparation() {
        if (this.queryMode === "extended") {
          return true;
        }
        if (this.name) {
          return true;
        }
        if (this.rows) {
          return true;
        }
        if (!this.text) {
          return false;
        }
        if (!this.values) {
          return false;
        }
        return this.values.length > 0;
      }
      _checkForMultirow() {
        if (this._result.command) {
          if (!Array.isArray(this._results)) {
            this._results = [this._result];
          }
          this._result = new Result(this._rowMode, this._result._types);
          this._results.push(this._result);
        }
      }
      // associates row metadata from the supplied
      // message with this query object
      // metadata used when parsing row results
      handleRowDescription(msg) {
        this._checkForMultirow();
        this._result.addFields(msg.fields);
        this._accumulateRows = this.callback || !this.listeners("row").length;
      }
      handleDataRow(msg) {
        let row;
        if (this._canceledDueToError) {
          return;
        }
        try {
          row = this._result.parseRow(msg.fields);
        } catch (err) {
          this._canceledDueToError = err;
          return;
        }
        this.emit("row", row, this._result);
        if (this._accumulateRows) {
          this._result.addRow(row);
        }
      }
      handleCommandComplete(msg, connection) {
        this._checkForMultirow();
        this._result.addCommandComplete(msg);
        if (this.rows) {
          connection.sync();
        }
      }
      // if a named prepared statement is created with empty query text
      // the backend will send an emptyQuery message but *not* a command complete message
      // since we pipeline sync immediately after execute we don't need to do anything here
      // unless we have rows specified, in which case we did not pipeline the initial sync call
      handleEmptyQuery(connection) {
        if (this.rows) {
          connection.sync();
        }
      }
      handleError(err, connection) {
        if (this._canceledDueToError) {
          err = this._canceledDueToError;
          this._canceledDueToError = false;
        }
        if (this.callback) {
          return this.callback(err);
        }
        this.emit("error", err);
      }
      handleReadyForQuery(con) {
        if (this._canceledDueToError) {
          return this.handleError(this._canceledDueToError, con);
        }
        if (this.callback) {
          try {
            this.callback(null, this._results);
          } catch (err) {
            process.nextTick(() => {
              throw err;
            });
          }
        }
        this.emit("end", this._results);
      }
      submit(connection) {
        if (typeof this.text !== "string" && typeof this.name !== "string") {
          return new Error("A query must have either text or a name. Supplying neither is unsupported.");
        }
        const previous = connection.parsedStatements[this.name] || connection.submittedNamedStatements[this.name];
        if (this.text && previous && this.text !== previous) {
          return new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
        }
        if (this.values && !Array.isArray(this.values)) {
          return new Error("Query values must be an array");
        }
        if (this.requiresPreparation()) {
          connection.stream.cork && connection.stream.cork();
          try {
            this.prepare(connection);
          } finally {
            connection.stream.uncork && connection.stream.uncork();
          }
        } else {
          connection.query(this.text);
        }
        return null;
      }
      hasBeenParsed(connection) {
        return this.name && (connection.parsedStatements[this.name] !== void 0 || connection.submittedNamedStatements[this.name] !== void 0);
      }
      handlePortalSuspended(connection) {
        this._getRows(connection, this.rows);
      }
      _getRows(connection, rows) {
        connection.execute({
          portal: this.portal,
          rows
        });
        if (!rows) {
          connection.sync();
        } else {
          connection.flush();
        }
      }
      // http://developer.postgresql.org/pgdocs/postgres/protocol-flow.html#PROTOCOL-FLOW-EXT-QUERY
      prepare(connection) {
        if (!this.hasBeenParsed(connection)) {
          connection.parse({
            text: this.text,
            name: this.name,
            types: this.types
          });
          if (this.name) {
            connection.submittedNamedStatements[this.name] = this.text;
          }
        }
        try {
          connection.bind({
            portal: this.portal,
            statement: this.name,
            values: this.values,
            binary: this.binary,
            valueMapper: utils.prepareValue
          });
        } catch (err) {
          connection.close({ type: "S", name: this.name });
          connection.sync();
          this.handleError(err, connection);
          return;
        }
        connection.describe({
          type: "P",
          name: this.portal || ""
        });
        this._getRows(connection, this.rows);
      }
      handleCopyInResponse(connection) {
        connection.sendCopyFail("No source stream defined");
      }
      handleCopyData(msg, connection) {
      }
    };
    module.exports = Query;
  }
});

// node_modules/pg-protocol/dist/messages.js
var require_messages = __commonJS({
  "node_modules/pg-protocol/dist/messages.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NoticeMessage = exports.DataRowMessage = exports.CommandCompleteMessage = exports.ReadyForQueryMessage = exports.NotificationResponseMessage = exports.BackendKeyDataMessage = exports.AuthenticationMD5Password = exports.ParameterStatusMessage = exports.ParameterDescriptionMessage = exports.RowDescriptionMessage = exports.Field = exports.CopyResponse = exports.CopyDataMessage = exports.DatabaseError = exports.copyDone = exports.emptyQuery = exports.replicationStart = exports.portalSuspended = exports.noData = exports.closeComplete = exports.bindComplete = exports.parseComplete = void 0;
    exports.parseComplete = {
      name: "parseComplete",
      length: 5
    };
    exports.bindComplete = {
      name: "bindComplete",
      length: 5
    };
    exports.closeComplete = {
      name: "closeComplete",
      length: 5
    };
    exports.noData = {
      name: "noData",
      length: 5
    };
    exports.portalSuspended = {
      name: "portalSuspended",
      length: 5
    };
    exports.replicationStart = {
      name: "replicationStart",
      length: 4
    };
    exports.emptyQuery = {
      name: "emptyQuery",
      length: 4
    };
    exports.copyDone = {
      name: "copyDone",
      length: 4
    };
    var DatabaseError = class extends Error {
      static {
        __name(this, "DatabaseError");
      }
      constructor(message2, length, name) {
        super(message2);
        this.length = length;
        this.name = name;
      }
    };
    exports.DatabaseError = DatabaseError;
    var CopyDataMessage = class {
      static {
        __name(this, "CopyDataMessage");
      }
      constructor(length, chunk) {
        this.length = length;
        this.chunk = chunk;
        this.name = "copyData";
      }
    };
    exports.CopyDataMessage = CopyDataMessage;
    var CopyResponse = class {
      static {
        __name(this, "CopyResponse");
      }
      constructor(length, name, binary, columnCount) {
        this.length = length;
        this.name = name;
        this.binary = binary;
        this.columnTypes = new Array(columnCount);
      }
    };
    exports.CopyResponse = CopyResponse;
    var Field = class {
      static {
        __name(this, "Field");
      }
      constructor(name, tableID, columnID, dataTypeID, dataTypeSize, dataTypeModifier, format) {
        this.name = name;
        this.tableID = tableID;
        this.columnID = columnID;
        this.dataTypeID = dataTypeID;
        this.dataTypeSize = dataTypeSize;
        this.dataTypeModifier = dataTypeModifier;
        this.format = format;
      }
    };
    exports.Field = Field;
    var RowDescriptionMessage = class {
      static {
        __name(this, "RowDescriptionMessage");
      }
      constructor(length, fieldCount) {
        this.length = length;
        this.fieldCount = fieldCount;
        this.name = "rowDescription";
        this.fields = new Array(this.fieldCount);
      }
    };
    exports.RowDescriptionMessage = RowDescriptionMessage;
    var ParameterDescriptionMessage = class {
      static {
        __name(this, "ParameterDescriptionMessage");
      }
      constructor(length, parameterCount) {
        this.length = length;
        this.parameterCount = parameterCount;
        this.name = "parameterDescription";
        this.dataTypeIDs = new Array(this.parameterCount);
      }
    };
    exports.ParameterDescriptionMessage = ParameterDescriptionMessage;
    var ParameterStatusMessage = class {
      static {
        __name(this, "ParameterStatusMessage");
      }
      constructor(length, parameterName, parameterValue) {
        this.length = length;
        this.parameterName = parameterName;
        this.parameterValue = parameterValue;
        this.name = "parameterStatus";
      }
    };
    exports.ParameterStatusMessage = ParameterStatusMessage;
    var AuthenticationMD5Password = class {
      static {
        __name(this, "AuthenticationMD5Password");
      }
      constructor(length, salt) {
        this.length = length;
        this.salt = salt;
        this.name = "authenticationMD5Password";
      }
    };
    exports.AuthenticationMD5Password = AuthenticationMD5Password;
    var BackendKeyDataMessage = class {
      static {
        __name(this, "BackendKeyDataMessage");
      }
      constructor(length, processID, secretKey) {
        this.length = length;
        this.processID = processID;
        this.secretKey = secretKey;
        this.name = "backendKeyData";
      }
    };
    exports.BackendKeyDataMessage = BackendKeyDataMessage;
    var NotificationResponseMessage = class {
      static {
        __name(this, "NotificationResponseMessage");
      }
      constructor(length, processId, channel2, payload) {
        this.length = length;
        this.processId = processId;
        this.channel = channel2;
        this.payload = payload;
        this.name = "notification";
      }
    };
    exports.NotificationResponseMessage = NotificationResponseMessage;
    var ReadyForQueryMessage = class {
      static {
        __name(this, "ReadyForQueryMessage");
      }
      constructor(length, status) {
        this.length = length;
        this.status = status;
        this.name = "readyForQuery";
      }
    };
    exports.ReadyForQueryMessage = ReadyForQueryMessage;
    var CommandCompleteMessage = class {
      static {
        __name(this, "CommandCompleteMessage");
      }
      constructor(length, text) {
        this.length = length;
        this.text = text;
        this.name = "commandComplete";
      }
    };
    exports.CommandCompleteMessage = CommandCompleteMessage;
    var DataRowMessage = class {
      static {
        __name(this, "DataRowMessage");
      }
      constructor(length, fields) {
        this.length = length;
        this.fields = fields;
        this.name = "dataRow";
        this.fieldCount = fields.length;
      }
    };
    exports.DataRowMessage = DataRowMessage;
    var NoticeMessage = class {
      static {
        __name(this, "NoticeMessage");
      }
      constructor(length, message2) {
        this.length = length;
        this.message = message2;
        this.name = "notice";
      }
    };
    exports.NoticeMessage = NoticeMessage;
  }
});

// node_modules/pg-protocol/dist/buffer-writer.js
var require_buffer_writer = __commonJS({
  "node_modules/pg-protocol/dist/buffer-writer.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Writer = void 0;
    var Writer = class {
      static {
        __name(this, "Writer");
      }
      constructor(size = 256) {
        this.size = size;
        this.offset = 5;
        this.headerPosition = 0;
        this.buffer = Buffer.allocUnsafe(size);
      }
      ensure(size) {
        const remaining = this.buffer.length - this.offset;
        if (remaining < size) {
          const oldBuffer = this.buffer;
          const newSize = oldBuffer.length + (oldBuffer.length >> 1) + size;
          this.buffer = Buffer.allocUnsafe(newSize);
          oldBuffer.copy(this.buffer, 0, 0, this.offset);
        }
      }
      addInt32(num) {
        this.ensure(4);
        this.buffer[this.offset++] = num >>> 24 & 255;
        this.buffer[this.offset++] = num >>> 16 & 255;
        this.buffer[this.offset++] = num >>> 8 & 255;
        this.buffer[this.offset++] = num >>> 0 & 255;
        return this;
      }
      addInt16(num) {
        this.ensure(2);
        this.buffer[this.offset++] = num >>> 8 & 255;
        this.buffer[this.offset++] = num >>> 0 & 255;
        return this;
      }
      addCString(string) {
        if (!string) {
          this.ensure(1);
        } else {
          const len = Buffer.byteLength(string);
          this.ensure(len + 1);
          this.buffer.write(string, this.offset, "utf-8");
          this.offset += len;
        }
        this.buffer[this.offset++] = 0;
        return this;
      }
      addString(string = "") {
        const len = Buffer.byteLength(string);
        this.ensure(len);
        this.buffer.write(string, this.offset);
        this.offset += len;
        return this;
      }
      // Write an Int32 byte-length prefix immediately followed by the string's UTF-8
      // bytes. Postgres' Bind wire format prefixes every parameter with its length,
      // and doing it in one method computes Buffer.byteLength ONCE — the previous
      // `addInt32(Buffer.byteLength(s)).addString(s)` pairing scanned the string
      // three times (byteLength for the prefix, byteLength again inside addString,
      // then the encode), which is costly for large text parameters.
      addInt32PrefixedString(string) {
        const len = Buffer.byteLength(string);
        this.ensure(4 + len);
        const buffer = this.buffer;
        let offset = this.offset;
        buffer[offset++] = len >>> 24 & 255;
        buffer[offset++] = len >>> 16 & 255;
        buffer[offset++] = len >>> 8 & 255;
        buffer[offset++] = len >>> 0 & 255;
        buffer.write(string, offset, "utf-8");
        this.offset = offset + len;
        return this;
      }
      add(otherBuffer) {
        this.ensure(otherBuffer.length);
        otherBuffer.copy(this.buffer, this.offset);
        this.offset += otherBuffer.length;
        return this;
      }
      /**
       * Appends an uninitialized block of {@link size} bytes to the buffer and returns its offset.
       */
      reserveUnsafe(size) {
        const offset = this.offset;
        this.ensure(size);
        this.offset += size;
        return offset;
      }
      join(code) {
        if (code) {
          this.buffer[this.headerPosition] = code;
          const length = this.offset - (this.headerPosition + 1);
          this.buffer.writeInt32BE(length, this.headerPosition + 1);
        }
        return this.buffer.slice(code ? 0 : 5, this.offset);
      }
      flush(code) {
        const result = this.join(code);
        this.offset = 5;
        this.headerPosition = 0;
        this.buffer = Buffer.allocUnsafe(this.size);
        return result;
      }
      clear() {
        this.offset = 5;
        this.headerPosition = 0;
      }
    };
    exports.Writer = Writer;
  }
});

// node_modules/pg-protocol/dist/serializer.js
var require_serializer = __commonJS({
  "node_modules/pg-protocol/dist/serializer.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.serialize = void 0;
    var buffer_writer_1 = require_buffer_writer();
    var writer = new buffer_writer_1.Writer();
    var startup = /* @__PURE__ */ __name((opts) => {
      writer.addInt16(3).addInt16(0);
      for (const key of Object.keys(opts)) {
        writer.addCString(key).addCString(opts[key]);
      }
      writer.addCString("client_encoding").addCString("UTF8");
      const bodyBuffer = writer.addCString("").flush();
      const length = bodyBuffer.length + 4;
      return new buffer_writer_1.Writer().addInt32(length).add(bodyBuffer).flush();
    }, "startup");
    var requestSsl = /* @__PURE__ */ __name(() => {
      const response = Buffer.allocUnsafe(8);
      response.writeInt32BE(8, 0);
      response.writeInt32BE(80877103, 4);
      return response;
    }, "requestSsl");
    var password = /* @__PURE__ */ __name((password2) => {
      return writer.addCString(password2).flush(
        112
        /* code.startup */
      );
    }, "password");
    var sendSASLInitialResponseMessage = /* @__PURE__ */ __name(function(mechanism, initialResponse) {
      writer.addCString(mechanism).addInt32PrefixedString(initialResponse);
      return writer.flush(
        112
        /* code.startup */
      );
    }, "sendSASLInitialResponseMessage");
    var sendSCRAMClientFinalMessage = /* @__PURE__ */ __name(function(additionalData) {
      return writer.addString(additionalData).flush(
        112
        /* code.startup */
      );
    }, "sendSCRAMClientFinalMessage");
    var query = /* @__PURE__ */ __name((text) => {
      return writer.addCString(text).flush(
        81
        /* code.query */
      );
    }, "query");
    var emptyArray = [];
    var parse = /* @__PURE__ */ __name((query2) => {
      const name = query2.name || "";
      if (name.length > 63) {
        console.error("Warning! Postgres only supports 63 characters for query names.");
        console.error("You supplied %s (%s)", name, name.length);
        console.error("This can cause conflicts and silent errors executing queries");
      }
      const types = query2.types || emptyArray;
      const len = types.length;
      const buffer = writer.addCString(name).addCString(query2.text).addInt16(len);
      for (let i = 0; i < len; i++) {
        buffer.addInt32(types[i]);
      }
      return writer.flush(
        80
        /* code.parse */
      );
    }, "parse");
    var writeValues = /* @__PURE__ */ __name(function(values, valueMapper, formatsOffset) {
      const len = values.length;
      for (let i = 0; i < len; i++) {
        const mappedVal = valueMapper ? valueMapper(values[i], i) : values[i];
        let formatByte = 0;
        if (mappedVal == null) {
          writer.addInt32(-1);
        } else if (mappedVal instanceof Buffer) {
          formatByte = 1;
          writer.addInt32(mappedVal.length);
          writer.add(mappedVal);
        } else {
          writer.addInt32PrefixedString(mappedVal);
        }
        const buf = writer.buffer;
        buf[formatsOffset++] = 0;
        buf[formatsOffset++] = formatByte;
      }
    }, "writeValues");
    var bind = /* @__PURE__ */ __name((config2 = {}) => {
      const portal = config2.portal || "";
      const statement = config2.statement || "";
      const binary = config2.binary || false;
      const values = config2.values || emptyArray;
      const len = values.length;
      writer.addCString(portal).addCString(statement);
      writer.addInt16(len);
      const formatsOffset = writer.reserveUnsafe(len * 2);
      writer.addInt16(len);
      try {
        writeValues(values, config2.valueMapper, formatsOffset);
      } catch (err) {
        writer.clear();
        throw err;
      }
      writer.addInt16(1);
      writer.addInt16(
        binary ? 1 : 0
        /* ParamType.STRING */
      );
      return writer.flush(
        66
        /* code.bind */
      );
    }, "bind");
    var emptyExecute = Buffer.from([69, 0, 0, 0, 9, 0, 0, 0, 0, 0]);
    var execute = /* @__PURE__ */ __name((config2) => {
      if (!config2 || !config2.portal && !config2.rows) {
        return emptyExecute;
      }
      const portal = config2.portal || "";
      const rows = config2.rows || 0;
      const portalLength = Buffer.byteLength(portal);
      const len = 4 + portalLength + 1 + 4;
      const buff = Buffer.allocUnsafe(1 + len);
      buff[0] = 69;
      buff.writeInt32BE(len, 1);
      buff.write(portal, 5, "utf-8");
      buff[portalLength + 5] = 0;
      buff.writeUInt32BE(rows, buff.length - 4);
      return buff;
    }, "execute");
    var cancel = /* @__PURE__ */ __name((processID, secretKey) => {
      const buffer = Buffer.allocUnsafe(16);
      buffer.writeInt32BE(16, 0);
      buffer.writeInt16BE(1234, 4);
      buffer.writeInt16BE(5678, 6);
      buffer.writeInt32BE(processID, 8);
      buffer.writeInt32BE(secretKey, 12);
      return buffer;
    }, "cancel");
    var cstringMessage = /* @__PURE__ */ __name((code, string) => {
      const stringLen = Buffer.byteLength(string);
      const len = 4 + stringLen + 1;
      const buffer = Buffer.allocUnsafe(1 + len);
      buffer[0] = code;
      buffer.writeInt32BE(len, 1);
      buffer.write(string, 5, "utf-8");
      buffer[len] = 0;
      return buffer;
    }, "cstringMessage");
    var emptyDescribePortal = writer.addCString("P").flush(
      68
      /* code.describe */
    );
    var emptyDescribeStatement = writer.addCString("S").flush(
      68
      /* code.describe */
    );
    var describe = /* @__PURE__ */ __name((msg) => {
      return msg.name ? cstringMessage(68, `${msg.type}${msg.name || ""}`) : msg.type === "P" ? emptyDescribePortal : emptyDescribeStatement;
    }, "describe");
    var close2 = /* @__PURE__ */ __name((msg) => {
      const text = `${msg.type}${msg.name || ""}`;
      return cstringMessage(67, text);
    }, "close");
    var copyData = /* @__PURE__ */ __name((chunk) => {
      return writer.add(chunk).flush(
        100
        /* code.copyFromChunk */
      );
    }, "copyData");
    var copyFail = /* @__PURE__ */ __name((message2) => {
      return cstringMessage(102, message2);
    }, "copyFail");
    var codeOnlyBuffer = /* @__PURE__ */ __name((code) => Buffer.from([code, 0, 0, 0, 4]), "codeOnlyBuffer");
    var flushBuffer = codeOnlyBuffer(
      72
      /* code.flush */
    );
    var syncBuffer = codeOnlyBuffer(
      83
      /* code.sync */
    );
    var endBuffer = codeOnlyBuffer(
      88
      /* code.end */
    );
    var copyDoneBuffer = codeOnlyBuffer(
      99
      /* code.copyDone */
    );
    var serialize = {
      startup,
      password,
      requestSsl,
      sendSASLInitialResponseMessage,
      sendSCRAMClientFinalMessage,
      query,
      parse,
      bind,
      execute,
      describe,
      close: close2,
      flush: /* @__PURE__ */ __name(() => flushBuffer, "flush"),
      sync: /* @__PURE__ */ __name(() => syncBuffer, "sync"),
      end: /* @__PURE__ */ __name(() => endBuffer, "end"),
      copyData,
      copyDone: /* @__PURE__ */ __name(() => copyDoneBuffer, "copyDone"),
      copyFail,
      cancel
    };
    exports.serialize = serialize;
  }
});

// node_modules/pg-protocol/dist/buffer-reader.js
var require_buffer_reader = __commonJS({
  "node_modules/pg-protocol/dist/buffer-reader.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BufferReader = void 0;
    var BufferReader = class {
      static {
        __name(this, "BufferReader");
      }
      constructor(offset = 0) {
        this.offset = offset;
        this.buffer = Buffer.allocUnsafe(0);
        this.encoding = "utf-8";
      }
      setBuffer(offset, buffer) {
        this.offset = offset;
        this.buffer = buffer;
      }
      int16() {
        const result = this.buffer.readInt16BE(this.offset);
        this.offset += 2;
        return result;
      }
      byte() {
        const result = this.buffer[this.offset];
        this.offset++;
        return result;
      }
      int32() {
        const result = this.buffer.readInt32BE(this.offset);
        this.offset += 4;
        return result;
      }
      uint32() {
        const result = this.buffer.readUInt32BE(this.offset);
        this.offset += 4;
        return result;
      }
      string(length) {
        const result = this.buffer.toString(this.encoding, this.offset, this.offset + length);
        this.offset += length;
        return result;
      }
      cstring() {
        const start = this.offset;
        let end = start;
        while (this.buffer[end++]) {
        }
        this.offset = end;
        return this.buffer.toString(this.encoding, start, end - 1);
      }
      bytes(length) {
        const result = this.buffer.slice(this.offset, this.offset + length);
        this.offset += length;
        return result;
      }
    };
    exports.BufferReader = BufferReader;
  }
});

// node_modules/pg-protocol/dist/parser.js
var require_parser = __commonJS({
  "node_modules/pg-protocol/dist/parser.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Parser = void 0;
    var messages_1 = require_messages();
    var buffer_reader_1 = require_buffer_reader();
    var CODE_LENGTH = 1;
    var LEN_LENGTH = 4;
    var HEADER_LENGTH = CODE_LENGTH + LEN_LENGTH;
    var LATEINIT_LENGTH = -1;
    var emptyBuffer = Buffer.allocUnsafe(0);
    var Parser = class {
      static {
        __name(this, "Parser");
      }
      constructor(opts) {
        this.buffer = emptyBuffer;
        this.bufferLength = 0;
        this.bufferOffset = 0;
        this.reader = new buffer_reader_1.BufferReader();
        if ((opts === null || opts === void 0 ? void 0 : opts.mode) === "binary") {
          throw new Error("Binary mode not supported yet");
        }
        this.mode = (opts === null || opts === void 0 ? void 0 : opts.mode) || "text";
      }
      parse(buffer, callback) {
        this.mergeBuffer(buffer);
        const bufferFullLength = this.bufferOffset + this.bufferLength;
        let offset = this.bufferOffset;
        while (offset + HEADER_LENGTH <= bufferFullLength) {
          const code = this.buffer[offset];
          const length = this.buffer.readUInt32BE(offset + CODE_LENGTH);
          const fullMessageLength = CODE_LENGTH + length;
          if (fullMessageLength + offset <= bufferFullLength) {
            const message2 = this.handlePacket(offset + HEADER_LENGTH, code, length, this.buffer);
            callback(message2);
            offset += fullMessageLength;
          } else {
            break;
          }
        }
        if (offset === bufferFullLength) {
          this.buffer = emptyBuffer;
          this.bufferLength = 0;
          this.bufferOffset = 0;
        } else {
          this.bufferLength = bufferFullLength - offset;
          this.bufferOffset = offset;
        }
      }
      mergeBuffer(buffer) {
        if (this.bufferLength > 0) {
          const newLength = this.bufferLength + buffer.byteLength;
          const newFullLength = newLength + this.bufferOffset;
          if (newFullLength > this.buffer.byteLength) {
            let newBuffer;
            if (newLength <= this.buffer.byteLength && this.bufferOffset >= this.bufferLength) {
              newBuffer = this.buffer;
            } else {
              let newBufferLength = this.buffer.byteLength * 2;
              while (newLength >= newBufferLength) {
                newBufferLength *= 2;
              }
              newBuffer = Buffer.allocUnsafe(newBufferLength);
            }
            this.buffer.copy(newBuffer, 0, this.bufferOffset, this.bufferOffset + this.bufferLength);
            this.buffer = newBuffer;
            this.bufferOffset = 0;
          }
          buffer.copy(this.buffer, this.bufferOffset + this.bufferLength);
          this.bufferLength = newLength;
        } else {
          this.buffer = buffer;
          this.bufferOffset = 0;
          this.bufferLength = buffer.byteLength;
        }
      }
      handlePacket(offset, code, length, bytes) {
        const { reader } = this;
        reader.setBuffer(offset, bytes);
        let message2;
        switch (code) {
          case 50:
            message2 = messages_1.bindComplete;
            break;
          case 49:
            message2 = messages_1.parseComplete;
            break;
          case 51:
            message2 = messages_1.closeComplete;
            break;
          case 110:
            message2 = messages_1.noData;
            break;
          case 115:
            message2 = messages_1.portalSuspended;
            break;
          case 99:
            message2 = messages_1.copyDone;
            break;
          case 87:
            message2 = messages_1.replicationStart;
            break;
          case 73:
            message2 = messages_1.emptyQuery;
            break;
          case 68:
            message2 = parseDataRowMessage(reader);
            break;
          case 67:
            message2 = parseCommandCompleteMessage(reader);
            break;
          case 90:
            message2 = parseReadyForQueryMessage(reader);
            break;
          case 65:
            message2 = parseNotificationMessage(reader);
            break;
          case 82:
            message2 = parseAuthenticationResponse(reader, length);
            break;
          case 83:
            message2 = parseParameterStatusMessage(reader);
            break;
          case 75:
            message2 = parseBackendKeyData(reader);
            break;
          case 69:
            message2 = parseErrorMessage(reader, "error");
            break;
          case 78:
            message2 = parseErrorMessage(reader, "notice");
            break;
          case 84:
            message2 = parseRowDescriptionMessage(reader);
            break;
          case 116:
            message2 = parseParameterDescriptionMessage(reader);
            break;
          case 71:
            message2 = parseCopyInMessage(reader);
            break;
          case 72:
            message2 = parseCopyOutMessage(reader);
            break;
          case 100:
            message2 = parseCopyData(reader, length);
            break;
          default:
            return new messages_1.DatabaseError("received invalid response: " + code.toString(16), length, "error");
        }
        reader.setBuffer(0, emptyBuffer);
        message2.length = length;
        return message2;
      }
    };
    exports.Parser = Parser;
    var parseReadyForQueryMessage = /* @__PURE__ */ __name((reader) => {
      const status = reader.string(1);
      return new messages_1.ReadyForQueryMessage(LATEINIT_LENGTH, status);
    }, "parseReadyForQueryMessage");
    var parseCommandCompleteMessage = /* @__PURE__ */ __name((reader) => {
      const text = reader.cstring();
      return new messages_1.CommandCompleteMessage(LATEINIT_LENGTH, text);
    }, "parseCommandCompleteMessage");
    var parseCopyData = /* @__PURE__ */ __name((reader, length) => {
      const chunk = reader.bytes(length - 4);
      return new messages_1.CopyDataMessage(LATEINIT_LENGTH, chunk);
    }, "parseCopyData");
    var parseCopyInMessage = /* @__PURE__ */ __name((reader) => parseCopyMessage(reader, "copyInResponse"), "parseCopyInMessage");
    var parseCopyOutMessage = /* @__PURE__ */ __name((reader) => parseCopyMessage(reader, "copyOutResponse"), "parseCopyOutMessage");
    var parseCopyMessage = /* @__PURE__ */ __name((reader, messageName) => {
      const isBinary = reader.byte() !== 0;
      const columnCount = reader.int16();
      const message2 = new messages_1.CopyResponse(LATEINIT_LENGTH, messageName, isBinary, columnCount);
      for (let i = 0; i < columnCount; i++) {
        message2.columnTypes[i] = reader.int16();
      }
      return message2;
    }, "parseCopyMessage");
    var parseNotificationMessage = /* @__PURE__ */ __name((reader) => {
      const processId = reader.int32();
      const channel2 = reader.cstring();
      const payload = reader.cstring();
      return new messages_1.NotificationResponseMessage(LATEINIT_LENGTH, processId, channel2, payload);
    }, "parseNotificationMessage");
    var parseRowDescriptionMessage = /* @__PURE__ */ __name((reader) => {
      const fieldCount = reader.int16();
      const message2 = new messages_1.RowDescriptionMessage(LATEINIT_LENGTH, fieldCount);
      for (let i = 0; i < fieldCount; i++) {
        message2.fields[i] = parseField(reader);
      }
      return message2;
    }, "parseRowDescriptionMessage");
    var parseField = /* @__PURE__ */ __name((reader) => {
      const name = reader.cstring();
      const tableID = reader.uint32();
      const columnID = reader.int16();
      const dataTypeID = reader.uint32();
      const dataTypeSize = reader.int16();
      const dataTypeModifier = reader.int32();
      const mode = reader.int16() === 0 ? "text" : "binary";
      return new messages_1.Field(name, tableID, columnID, dataTypeID, dataTypeSize, dataTypeModifier, mode);
    }, "parseField");
    var parseParameterDescriptionMessage = /* @__PURE__ */ __name((reader) => {
      const parameterCount = reader.int16();
      const message2 = new messages_1.ParameterDescriptionMessage(LATEINIT_LENGTH, parameterCount);
      for (let i = 0; i < parameterCount; i++) {
        message2.dataTypeIDs[i] = reader.uint32();
      }
      return message2;
    }, "parseParameterDescriptionMessage");
    var parseDataRowMessage = /* @__PURE__ */ __name((reader) => {
      const fieldCount = reader.int16();
      const fields = new Array(fieldCount);
      for (let i = 0; i < fieldCount; i++) {
        const len = reader.int32();
        fields[i] = len === -1 ? null : reader.string(len);
      }
      return new messages_1.DataRowMessage(LATEINIT_LENGTH, fields);
    }, "parseDataRowMessage");
    var parseParameterStatusMessage = /* @__PURE__ */ __name((reader) => {
      const name = reader.cstring();
      const value = reader.cstring();
      return new messages_1.ParameterStatusMessage(LATEINIT_LENGTH, name, value);
    }, "parseParameterStatusMessage");
    var parseBackendKeyData = /* @__PURE__ */ __name((reader) => {
      const processID = reader.int32();
      const secretKey = reader.int32();
      return new messages_1.BackendKeyDataMessage(LATEINIT_LENGTH, processID, secretKey);
    }, "parseBackendKeyData");
    var parseAuthenticationResponse = /* @__PURE__ */ __name((reader, length) => {
      const code = reader.int32();
      const message2 = {
        name: "authenticationOk",
        length
      };
      switch (code) {
        case 0:
          break;
        case 3:
          if (message2.length === 8) {
            message2.name = "authenticationCleartextPassword";
          }
          break;
        case 5:
          if (message2.length === 12) {
            message2.name = "authenticationMD5Password";
            const salt = reader.bytes(4);
            return new messages_1.AuthenticationMD5Password(LATEINIT_LENGTH, salt);
          }
          break;
        case 10:
          {
            message2.name = "authenticationSASL";
            message2.mechanisms = [];
            let mechanism;
            do {
              mechanism = reader.cstring();
              if (mechanism) {
                message2.mechanisms.push(mechanism);
              }
            } while (mechanism);
          }
          break;
        case 11:
          message2.name = "authenticationSASLContinue";
          message2.data = reader.string(length - 8);
          break;
        case 12:
          message2.name = "authenticationSASLFinal";
          message2.data = reader.string(length - 8);
          break;
        default:
          throw new Error("Unknown authenticationOk message type " + code);
      }
      return message2;
    }, "parseAuthenticationResponse");
    var parseErrorMessage = /* @__PURE__ */ __name((reader, name) => {
      const fields = {};
      let fieldType = reader.string(1);
      while (fieldType !== "\0") {
        fields[fieldType] = reader.cstring();
        fieldType = reader.string(1);
      }
      const messageValue = fields.M;
      const message2 = name === "notice" ? new messages_1.NoticeMessage(LATEINIT_LENGTH, messageValue) : new messages_1.DatabaseError(messageValue, LATEINIT_LENGTH, name);
      message2.severity = fields.S;
      message2.code = fields.C;
      message2.detail = fields.D;
      message2.hint = fields.H;
      message2.position = fields.P;
      message2.internalPosition = fields.p;
      message2.internalQuery = fields.q;
      message2.where = fields.W;
      message2.schema = fields.s;
      message2.table = fields.t;
      message2.column = fields.c;
      message2.dataType = fields.d;
      message2.constraint = fields.n;
      message2.file = fields.F;
      message2.line = fields.L;
      message2.routine = fields.R;
      return message2;
    }, "parseErrorMessage");
  }
});

// node_modules/pg-protocol/dist/index.js
var require_dist = __commonJS({
  "node_modules/pg-protocol/dist/index.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DatabaseError = exports.serialize = void 0;
    exports.parse = parse;
    var messages_1 = require_messages();
    Object.defineProperty(exports, "DatabaseError", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return messages_1.DatabaseError;
    }, "get") });
    var serializer_1 = require_serializer();
    Object.defineProperty(exports, "serialize", { enumerable: true, get: /* @__PURE__ */ __name(function() {
      return serializer_1.serialize;
    }, "get") });
    var parser_1 = require_parser();
    function parse(stream, callback) {
      const parser = new parser_1.Parser();
      stream.on("data", (buffer) => parser.parse(buffer, callback));
      return new Promise((resolve) => stream.on("end", () => resolve()));
    }
    __name(parse, "parse");
  }
});

// node-built-in-modules:net
import libDefault6 from "net";
var require_net = __commonJS({
  "node-built-in-modules:net"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault6;
  }
});

// node-built-in-modules:tls
import libDefault7 from "tls";
var require_tls = __commonJS({
  "node-built-in-modules:tls"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault7;
  }
});

// node_modules/pg-cloudflare/dist/index.js
var require_dist2 = __commonJS({
  "node_modules/pg-cloudflare/dist/index.js"(exports) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CloudflareSocket = void 0;
    var events_1 = require_events();
    var CloudflareSocket = class extends events_1.EventEmitter {
      static {
        __name(this, "CloudflareSocket");
      }
      constructor(ssl) {
        super();
        this.ssl = ssl;
        this.writable = false;
        this.destroyed = false;
        this._upgrading = false;
        this._upgraded = false;
        this._cfSocket = null;
        this._cfWriter = null;
        this._cfReader = null;
      }
      setNoDelay() {
        return this;
      }
      setKeepAlive() {
        return this;
      }
      ref() {
        return this;
      }
      unref() {
        return this;
      }
      async connect(port, host, connectListener) {
        try {
          log3("connecting");
          if (connectListener)
            this.once("connect", connectListener);
          const options = this.ssl ? { secureTransport: "starttls" } : {};
          const mod = await import("cloudflare:sockets");
          const connect = mod.connect;
          this._cfSocket = connect(`${host}:${port}`, options);
          this._cfWriter = this._cfSocket.writable.getWriter();
          this._addClosedHandler();
          this._cfReader = this._cfSocket.readable.getReader();
          if (this.ssl) {
            this._listenOnce().catch((e) => this.emit("error", e));
          } else {
            this._listen().catch((e) => this.emit("error", e));
          }
          await this._cfWriter.ready;
          log3("socket ready");
          this.writable = true;
          this.emit("connect");
          return this;
        } catch (e) {
          this.emit("error", e);
        }
      }
      async _listen() {
        while (true) {
          log3("awaiting receive from CF socket");
          const { done, value } = await this._cfReader.read();
          log3("CF socket received:", done, value);
          if (done) {
            log3("done");
            break;
          }
          this.emit("data", Buffer.from(value));
        }
      }
      async _listenOnce() {
        log3("awaiting first receive from CF socket");
        const { done, value } = await this._cfReader.read();
        log3("First CF socket received:", done, value);
        this.emit("data", Buffer.from(value));
      }
      write(data, encodingOrCallback = "utf8", callback = () => {
      }) {
        const encoding = typeof encodingOrCallback === "function" ? "utf8" : encodingOrCallback;
        if (typeof encodingOrCallback === "function")
          callback = encodingOrCallback;
        if (data.length === 0)
          return callback();
        if (typeof data === "string")
          data = Buffer.from(data, encoding);
        log3("sending data direct:", data);
        this._cfWriter.write(data).then(() => {
          log3("data sent");
          callback();
        }, (err) => {
          log3("send error", err);
          callback(err);
        });
        return true;
      }
      end(data = Buffer.alloc(0), encoding = "utf8", callback = () => {
      }) {
        log3("ending CF socket");
        this.write(data, encoding, (err) => {
          const socket = this._cfSocket;
          const closePromise = socket?.close();
          closePromise?.then(() => {
            if (this._cfSocket === socket) {
              this._cfSocket = null;
              this.emit("close");
            }
          }).catch((e) => this.emit("error", e));
          if (callback)
            callback(err);
        });
        return this;
      }
      destroy(reason) {
        log3("destroying CF socket", reason);
        this.destroyed = true;
        return this.end();
      }
      startTls(options) {
        if (this._upgraded) {
          this.emit("error", "Cannot call `startTls()` more than once on a socket");
          return;
        }
        this._cfWriter.releaseLock();
        this._cfReader.releaseLock();
        this._upgrading = true;
        this._cfSocket = this._cfSocket.startTls(options);
        this._cfWriter = this._cfSocket.writable.getWriter();
        this._cfReader = this._cfSocket.readable.getReader();
        this._addClosedHandler();
        this._listen().catch((e) => this.emit("error", e));
      }
      _addClosedHandler() {
        const socket = this._cfSocket;
        socket.closed.then(() => {
          if (!this._upgrading) {
            log3("CF socket closed");
            if (this._cfSocket === socket) {
              this._cfSocket = null;
              this.emit("close");
            }
          } else {
            this._upgrading = false;
            this._upgraded = true;
          }
        }).catch((e) => this.emit("error", e));
      }
    };
    exports.CloudflareSocket = CloudflareSocket;
    var debug3 = false;
    function dump(data) {
      if (data instanceof Uint8Array || data instanceof ArrayBuffer) {
        const buf = data instanceof Uint8Array ? Buffer.from(data) : Buffer.from(data);
        const hex = buf.toString("hex");
        const str = new TextDecoder().decode(data);
        return `
>>> STR: "${str.replace(/\n/g, "\\n")}"
>>> HEX: ${hex}
`;
      } else {
        return data;
      }
    }
    __name(dump, "dump");
    function log3(...args) {
      debug3 && console.log(...args.map(dump));
    }
    __name(log3, "log");
  }
});

// node_modules/pg/lib/stream.js
var require_stream = __commonJS({
  "node_modules/pg/lib/stream.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { getStream, getSecureStream } = getStreamFuncs();
    module.exports = {
      /**
       * Get a socket stream compatible with the current runtime environment.
       * @returns {Duplex}
       */
      getStream,
      /**
       * Get a TLS secured socket, compatible with the current environment,
       * using the socket and other settings given in `options`.
       * @returns {Duplex}
       */
      getSecureStream
    };
    function getNodejsStreamFuncs() {
      function getStream2(ssl) {
        const net = require_net();
        return new net.Socket();
      }
      __name(getStream2, "getStream");
      function getSecureStream2(options) {
        const tls = require_tls();
        return tls.connect(options);
      }
      __name(getSecureStream2, "getSecureStream");
      return {
        getStream: getStream2,
        getSecureStream: getSecureStream2
      };
    }
    __name(getNodejsStreamFuncs, "getNodejsStreamFuncs");
    function getCloudflareStreamFuncs() {
      function getStream2(ssl) {
        const { CloudflareSocket } = require_dist2();
        return new CloudflareSocket(ssl);
      }
      __name(getStream2, "getStream");
      function getSecureStream2(options) {
        options.socket.startTls(options);
        return options.socket;
      }
      __name(getSecureStream2, "getSecureStream");
      return {
        getStream: getStream2,
        getSecureStream: getSecureStream2
      };
    }
    __name(getCloudflareStreamFuncs, "getCloudflareStreamFuncs");
    function isCloudflareRuntime() {
      if (typeof navigator === "object" && navigator !== null && true) {
        return true;
      }
      if (typeof Response === "function") {
        const resp = new Response(null, { cf: { thing: true } });
        if (typeof resp.cf === "object" && resp.cf !== null && resp.cf.thing) {
          return true;
        }
      }
      return false;
    }
    __name(isCloudflareRuntime, "isCloudflareRuntime");
    function getStreamFuncs() {
      if (isCloudflareRuntime()) {
        return getCloudflareStreamFuncs();
      }
      return getNodejsStreamFuncs();
    }
    __name(getStreamFuncs, "getStreamFuncs");
  }
});

// node_modules/pg/lib/connection.js
var require_connection = __commonJS({
  "node_modules/pg/lib/connection.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var EventEmitter2 = require_events().EventEmitter;
    var { parse, serialize } = require_dist();
    var stream = require_stream();
    var { getStream } = stream;
    var flushBuffer = serialize.flush();
    var syncBuffer = serialize.sync();
    var endBuffer = serialize.end();
    var Connection = class extends EventEmitter2 {
      static {
        __name(this, "Connection");
      }
      constructor(config2) {
        super();
        config2 = config2 || {};
        this.stream = config2.stream || getStream(config2.ssl);
        if (typeof this.stream === "function") {
          this.stream = this.stream(config2);
        }
        this._keepAlive = config2.keepAlive;
        this._keepAliveInitialDelayMillis = config2.keepAliveInitialDelayMillis;
        this.parsedStatements = {};
        this.submittedNamedStatements = {};
        this.ssl = config2.ssl || false;
        this.sslNegotiation = config2.sslNegotiation || "postgres";
        this._ending = false;
        this._emitMessage = false;
        const self2 = this;
        this.on("newListener", function(eventName) {
          if (eventName === "message") {
            self2._emitMessage = true;
          }
        });
      }
      connect(port, host) {
        const self2 = this;
        this._connecting = true;
        this.stream.setNoDelay(true);
        this.stream.connect(port, host);
        this.stream.once("connect", function() {
          if (self2._keepAlive) {
            self2.stream.setKeepAlive(true, self2._keepAliveInitialDelayMillis);
          }
          self2.emit("connect");
        });
        const reportStreamError = /* @__PURE__ */ __name(function(error3) {
          if (self2._ending && (error3.code === "ECONNRESET" || error3.code === "EPIPE")) {
            return;
          }
          self2.emit("error", error3);
        }, "reportStreamError");
        this.stream.on("error", reportStreamError);
        this.stream.on("close", function() {
          self2.emit("end");
        });
        if (!this.ssl) {
          return this.attachListeners(this.stream);
        }
        if (this.sslNegotiation === "direct") {
          return this.stream.once("connect", function() {
            self2.upgradeToSSL(host, reportStreamError);
          });
        }
        this.stream.once("data", function(buffer) {
          const responseCode = buffer.toString("utf8");
          switch (responseCode) {
            case "S":
              break;
            case "N":
              self2.stream.end();
              return self2.emit("error", new Error("The server does not support SSL connections"));
            default:
              self2.stream.end();
              return self2.emit("error", new Error("There was an error establishing an SSL connection"));
          }
          self2.upgradeToSSL(host, reportStreamError);
        });
      }
      upgradeToSSL(host, reportStreamError) {
        const self2 = this;
        const options = {
          socket: self2.stream,
          // tls.connect checks the server identity against `servername`, falling
          // back to `host` and then to 'localhost'. `servername` must stay unset
          // for IP addresses (see below), so `host` is needed to keep certificate
          // validation working when connecting to an IP address.
          host
        };
        if (self2.ssl !== true) {
          Object.assign(options, self2.ssl);
          if ("key" in self2.ssl) {
            options.key = self2.ssl.key;
          }
        }
        if (self2.sslNegotiation === "direct") {
          options.ALPNProtocols = ["postgresql"];
        }
        const net = require_net();
        if (net.isIP && net.isIP(host) === 0) {
          options.servername = host;
        }
        try {
          self2.stream = stream.getSecureStream(options);
        } catch (err) {
          return self2.emit("error", err);
        }
        self2.attachListeners(self2.stream);
        self2.stream.on("error", reportStreamError);
        self2.emit("sslconnect");
      }
      attachListeners(stream2) {
        parse(stream2, (msg) => {
          const eventName = msg.name === "error" ? "errorMessage" : msg.name;
          if (this._emitMessage) {
            this.emit("message", msg);
          }
          this.emit(eventName, msg);
        });
      }
      requestSsl() {
        this.stream.write(serialize.requestSsl());
      }
      startup(config2) {
        this.stream.write(serialize.startup(config2));
      }
      cancel(processID, secretKey) {
        this._send(serialize.cancel(processID, secretKey));
      }
      password(password) {
        this._send(serialize.password(password));
      }
      sendSASLInitialResponseMessage(mechanism, initialResponse) {
        this._send(serialize.sendSASLInitialResponseMessage(mechanism, initialResponse));
      }
      sendSCRAMClientFinalMessage(additionalData) {
        this._send(serialize.sendSCRAMClientFinalMessage(additionalData));
      }
      _send(buffer) {
        if (!this.stream.writable) {
          return false;
        }
        return this.stream.write(buffer);
      }
      query(text) {
        this._send(serialize.query(text));
      }
      // send parse message
      parse(query) {
        this._send(serialize.parse(query));
      }
      // send bind message
      bind(config2) {
        this._send(serialize.bind(config2));
      }
      // send execute message
      execute(config2) {
        this._send(serialize.execute(config2));
      }
      flush() {
        if (this.stream.writable) {
          this.stream.write(flushBuffer);
        }
      }
      sync() {
        this._send(syncBuffer);
      }
      ref() {
        this.stream.ref();
      }
      unref() {
        this.stream.unref();
      }
      end() {
        this._ending = true;
        if (!this._connecting || !this.stream.writable) {
          this.stream.end();
          return;
        }
        return this.stream.write(endBuffer, () => {
          this.stream.end();
        });
      }
      close(msg) {
        this._send(serialize.close(msg));
      }
      describe(msg) {
        this._send(serialize.describe(msg));
      }
      sendCopyFromChunk(chunk) {
        this._send(serialize.copyData(chunk));
      }
      endCopyFrom() {
        this._send(serialize.copyDone());
      }
      sendCopyFail(msg) {
        this._send(serialize.copyFail(msg));
      }
    };
    module.exports = Connection;
  }
});

// node-built-in-modules:path
import libDefault8 from "path";
var require_path = __commonJS({
  "node-built-in-modules:path"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault8;
  }
});

// node-built-in-modules:stream
import libDefault9 from "stream";
var require_stream2 = __commonJS({
  "node-built-in-modules:stream"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault9;
  }
});

// node-built-in-modules:string_decoder
import libDefault10 from "string_decoder";
var require_string_decoder = __commonJS({
  "node-built-in-modules:string_decoder"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault10;
  }
});

// node_modules/split2/index.js
var require_split2 = __commonJS({
  "node_modules/split2/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { Transform } = require_stream2();
    var { StringDecoder } = require_string_decoder();
    var kLast = /* @__PURE__ */ Symbol("last");
    var kDecoder = /* @__PURE__ */ Symbol("decoder");
    function transform2(chunk, enc, cb) {
      let list;
      if (this.overflow) {
        const buf = this[kDecoder].write(chunk);
        list = buf.split(this.matcher);
        if (list.length === 1) return cb();
        list.shift();
        this.overflow = false;
      } else {
        this[kLast] += this[kDecoder].write(chunk);
        list = this[kLast].split(this.matcher);
      }
      this[kLast] = list.pop();
      for (let i = 0; i < list.length; i++) {
        try {
          push(this, this.mapper(list[i]));
        } catch (error3) {
          return cb(error3);
        }
      }
      this.overflow = this[kLast].length > this.maxLength;
      if (this.overflow && !this.skipOverflow) {
        cb(new Error("maximum buffer reached"));
        return;
      }
      cb();
    }
    __name(transform2, "transform");
    function flush(cb) {
      this[kLast] += this[kDecoder].end();
      if (this[kLast]) {
        try {
          push(this, this.mapper(this[kLast]));
        } catch (error3) {
          return cb(error3);
        }
      }
      cb();
    }
    __name(flush, "flush");
    function push(self2, val) {
      if (val !== void 0) {
        self2.push(val);
      }
    }
    __name(push, "push");
    function noop(incoming) {
      return incoming;
    }
    __name(noop, "noop");
    function split(matcher, mapper, options) {
      matcher = matcher || /\r?\n/;
      mapper = mapper || noop;
      options = options || {};
      switch (arguments.length) {
        case 1:
          if (typeof matcher === "function") {
            mapper = matcher;
            matcher = /\r?\n/;
          } else if (typeof matcher === "object" && !(matcher instanceof RegExp) && !matcher[Symbol.split]) {
            options = matcher;
            matcher = /\r?\n/;
          }
          break;
        case 2:
          if (typeof matcher === "function") {
            options = mapper;
            mapper = matcher;
            matcher = /\r?\n/;
          } else if (typeof mapper === "object") {
            options = mapper;
            mapper = noop;
          }
      }
      options = Object.assign({}, options);
      options.autoDestroy = true;
      options.transform = transform2;
      options.flush = flush;
      options.readableObjectMode = true;
      const stream = new Transform(options);
      stream[kLast] = "";
      stream[kDecoder] = new StringDecoder("utf8");
      stream.matcher = matcher;
      stream.mapper = mapper;
      stream.maxLength = options.maxLength;
      stream.skipOverflow = options.skipOverflow || false;
      stream.overflow = false;
      stream._destroy = function(err, cb) {
        this._writableState.errorEmitted = false;
        cb(err);
      };
      return stream;
    }
    __name(split, "split");
    module.exports = split;
  }
});

// node_modules/pgpass/lib/helper.js
var require_helper = __commonJS({
  "node_modules/pgpass/lib/helper.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var path = require_path();
    var Stream = require_stream2().Stream;
    var split = require_split2();
    var util = require_util();
    var defaultPort = 5432;
    var isWin = process.platform === "win32";
    var warnStream = process.stderr;
    var S_IRWXG2 = 56;
    var S_IRWXO2 = 7;
    var S_IFMT2 = 61440;
    var S_IFREG2 = 32768;
    function isRegFile(mode) {
      return (mode & S_IFMT2) == S_IFREG2;
    }
    __name(isRegFile, "isRegFile");
    var fieldNames = ["host", "port", "database", "user", "password"];
    var nrOfFields = fieldNames.length;
    var passKey = fieldNames[nrOfFields - 1];
    function warn3() {
      var isWritable = warnStream instanceof Stream && true === warnStream.writable;
      if (isWritable) {
        var args = Array.prototype.slice.call(arguments).concat("\n");
        warnStream.write(util.format.apply(util, args));
      }
    }
    __name(warn3, "warn");
    Object.defineProperty(module.exports, "isWin", {
      get: /* @__PURE__ */ __name(function() {
        return isWin;
      }, "get"),
      set: /* @__PURE__ */ __name(function(val) {
        isWin = val;
      }, "set")
    });
    module.exports.warnTo = function(stream) {
      var old = warnStream;
      warnStream = stream;
      return old;
    };
    module.exports.getFileName = function(rawEnv) {
      var env2 = rawEnv || process.env;
      var file = env2.PGPASSFILE || (isWin ? path.join(env2.APPDATA || "./", "postgresql", "pgpass.conf") : path.join(env2.HOME || "./", ".pgpass"));
      return file;
    };
    module.exports.usePgPass = function(stats, fname) {
      if (Object.prototype.hasOwnProperty.call(process.env, "PGPASSWORD")) {
        return false;
      }
      if (isWin) {
        return true;
      }
      fname = fname || "<unkn>";
      if (!isRegFile(stats.mode)) {
        warn3('WARNING: password file "%s" is not a plain file', fname);
        return false;
      }
      if (stats.mode & (S_IRWXG2 | S_IRWXO2)) {
        warn3('WARNING: password file "%s" has group or world access; permissions should be u=rw (0600) or less', fname);
        return false;
      }
      return true;
    };
    var matcher = module.exports.match = function(connInfo, entry) {
      return fieldNames.slice(0, -1).reduce(function(prev, field, idx) {
        if (idx == 1) {
          if (Number(connInfo[field] || defaultPort) === Number(entry[field])) {
            return prev && true;
          }
        }
        return prev && (entry[field] === "*" || entry[field] === connInfo[field]);
      }, true);
    };
    module.exports.getPassword = function(connInfo, stream, cb) {
      var pass;
      var lineStream = stream.pipe(split());
      function onLine(line) {
        var entry = parseLine(line);
        if (entry && isValidEntry(entry) && matcher(connInfo, entry)) {
          pass = entry[passKey];
          lineStream.end();
        }
      }
      __name(onLine, "onLine");
      var onEnd = /* @__PURE__ */ __name(function() {
        stream.destroy();
        cb(pass);
      }, "onEnd");
      var onErr = /* @__PURE__ */ __name(function(err) {
        stream.destroy();
        warn3("WARNING: error on reading file: %s", err);
        cb(void 0);
      }, "onErr");
      stream.on("error", onErr);
      lineStream.on("data", onLine).on("end", onEnd).on("error", onErr);
    };
    var parseLine = module.exports.parseLine = function(line) {
      if (line.length < 11 || line.match(/^\s+#/)) {
        return null;
      }
      var curChar = "";
      var prevChar = "";
      var fieldIdx = 0;
      var startIdx = 0;
      var endIdx = 0;
      var obj = {};
      var isLastField = false;
      var addToObj = /* @__PURE__ */ __name(function(idx, i0, i1) {
        var field = line.substring(i0, i1);
        if (!Object.hasOwnProperty.call(process.env, "PGPASS_NO_DEESCAPE")) {
          field = field.replace(/\\([:\\])/g, "$1");
        }
        obj[fieldNames[idx]] = field;
      }, "addToObj");
      for (var i = 0; i < line.length - 1; i += 1) {
        curChar = line.charAt(i + 1);
        prevChar = line.charAt(i);
        isLastField = fieldIdx == nrOfFields - 1;
        if (isLastField) {
          addToObj(fieldIdx, startIdx);
          break;
        }
        if (i >= 0 && curChar == ":" && prevChar !== "\\") {
          addToObj(fieldIdx, startIdx, i + 1);
          startIdx = i + 2;
          fieldIdx += 1;
        }
      }
      obj = Object.keys(obj).length === nrOfFields ? obj : null;
      return obj;
    };
    var isValidEntry = module.exports.isValidEntry = function(entry) {
      var rules = {
        // host
        0: function(x) {
          return x.length > 0;
        },
        // port
        1: function(x) {
          if (x === "*") {
            return true;
          }
          x = Number(x);
          return isFinite(x) && x > 0 && x < 9007199254740992 && Math.floor(x) === x;
        },
        // database
        2: function(x) {
          return x.length > 0;
        },
        // username
        3: function(x) {
          return x.length > 0;
        },
        // password
        4: function(x) {
          return x.length > 0;
        }
      };
      for (var idx = 0; idx < fieldNames.length; idx += 1) {
        var rule = rules[idx];
        var value = entry[fieldNames[idx]] || "";
        var res = rule(value);
        if (!res) {
          return false;
        }
      }
      return true;
    };
  }
});

// node_modules/pgpass/lib/index.js
var require_lib = __commonJS({
  "node_modules/pgpass/lib/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var path = require_path();
    var fs = require_fs();
    var helper = require_helper();
    module.exports = function(connInfo, cb) {
      var file = helper.getFileName();
      fs.stat(file, function(err, stat3) {
        if (err || !helper.usePgPass(stat3, file)) {
          return cb(void 0);
        }
        var st = fs.createReadStream(file);
        helper.getPassword(connInfo, st, cb);
      });
    };
    module.exports.warnTo = helper.warnTo;
  }
});

// node_modules/pg/lib/client.js
var require_client = __commonJS({
  "node_modules/pg/lib/client.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var EventEmitter2 = require_events().EventEmitter;
    var utils = require_utils2();
    var nodeUtils = require_util();
    var sasl = require_sasl();
    var TypeOverrides = require_type_overrides();
    var ConnectionParameters = require_connection_parameters();
    var Query = require_query();
    var defaults = require_defaults();
    var Connection = require_connection();
    var crypto2 = require_utils3();
    var activeQueryDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Client.activeQuery is deprecated and will be removed in pg@9.0"
    );
    var queryQueueDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Client.queryQueue is deprecated and will be removed in pg@9.0."
    );
    var pgPassDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "pgpass support is deprecated and will be removed in pg@9.0. You can provide an async function as the password property to the Client/Pool constructor that returns a password instead. Within this function you can call the pgpass module in your own code."
    );
    var byoPromiseDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Passing a custom Promise implementation to the Client/Pool constructor is deprecated and will be removed in pg@9.0."
    );
    var queryQueueLengthDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Calling client.query() when the client is already executing a query is deprecated and will be removed in pg@9.0. Use async/await or an external async flow control mechanism instead."
    );
    function coerceNumberOrDefault(value, defaultValue) {
      if (typeof value === "number") {
        return Number.isFinite(value) ? value : defaultValue;
      }
      if (typeof value === "string" && value.trim() !== "") {
        const n = Number(value);
        return Number.isFinite(n) ? n : defaultValue;
      }
      return defaultValue;
    }
    __name(coerceNumberOrDefault, "coerceNumberOrDefault");
    var Client = class extends EventEmitter2 {
      static {
        __name(this, "Client");
      }
      constructor(config2) {
        super();
        this.connectionParameters = new ConnectionParameters(config2);
        this.user = this.connectionParameters.user;
        this.database = this.connectionParameters.database;
        this.port = this.connectionParameters.port;
        this.host = this.connectionParameters.host;
        Object.defineProperty(this, "password", {
          configurable: true,
          enumerable: false,
          writable: true,
          value: this.connectionParameters.password
        });
        this.replication = this.connectionParameters.replication;
        const c = config2 || {};
        if (c.Promise) {
          byoPromiseDeprecationNotice();
        }
        this._Promise = c.Promise || global.Promise;
        this._types = new TypeOverrides(c.types);
        this._ending = false;
        this._ended = false;
        this._connecting = false;
        this._connected = false;
        this._connectionError = false;
        this._queryable = true;
        this._activeQuery = null;
        this._txStatus = null;
        this.enableChannelBinding = Boolean(c.enableChannelBinding);
        this.scramMaxIterations = coerceNumberOrDefault(c.scramMaxIterations, sasl.DEFAULT_MAX_SCRAM_ITERATIONS);
        this.connection = c.connection || new Connection({
          stream: c.stream,
          ssl: this.connectionParameters.ssl,
          sslNegotiation: this.connectionParameters.sslnegotiation,
          keepAlive: c.keepAlive || false,
          keepAliveInitialDelayMillis: c.keepAliveInitialDelayMillis || 0,
          encoding: this.connectionParameters.client_encoding || "utf8"
        });
        this._queryQueue = [];
        this._sentQueryQueue = [];
        this.pipeline = Boolean(c.pipeline);
        this.binary = c.binary || defaults.binary;
        this.processID = null;
        this.secretKey = null;
        this.ssl = this.connectionParameters.ssl || false;
        this.sslNegotiation = this.connectionParameters.sslnegotiation || "postgres";
        if (this.ssl && this.ssl.key) {
          Object.defineProperty(this.ssl, "key", {
            enumerable: false
          });
        }
        this._connectionTimeoutMillis = c.connectionTimeoutMillis || 0;
      }
      get activeQuery() {
        activeQueryDeprecationNotice();
        return this._activeQuery;
      }
      set activeQuery(val) {
        activeQueryDeprecationNotice();
        this._activeQuery = val;
      }
      _getActiveQuery() {
        return this._activeQuery;
      }
      _errorAllQueries(err) {
        const enqueueError = /* @__PURE__ */ __name((query) => {
          process.nextTick(() => {
            query.handleError(err, this.connection);
          });
        }, "enqueueError");
        const activeQuery = this._getActiveQuery();
        if (activeQuery) {
          enqueueError(activeQuery);
          this._activeQuery = null;
        }
        this._sentQueryQueue.forEach(enqueueError);
        this._sentQueryQueue.length = 0;
        this._queryQueue.forEach(enqueueError);
        this._queryQueue.length = 0;
      }
      _connect(callback) {
        const self2 = this;
        const con = this.connection;
        this._connectionCallback = callback;
        if (this._connecting || this._connected) {
          const err = new Error("Client has already been connected. You cannot reuse a client.");
          process.nextTick(() => {
            callback(err);
          });
          return;
        }
        this._connecting = true;
        if (this._connectionTimeoutMillis > 0) {
          this.connectionTimeoutHandle = setTimeout(() => {
            con._ending = true;
            con.stream.destroy(new Error("timeout expired"));
          }, this._connectionTimeoutMillis);
          if (this.connectionTimeoutHandle.unref) {
            this.connectionTimeoutHandle.unref();
          }
        }
        if (this.host && this.host.indexOf("/") === 0) {
          con.connect(this.host + "/.s.PGSQL." + this.port);
        } else {
          con.connect(this.port, this.host);
        }
        con.on("connect", function() {
          if (self2.ssl) {
            if (self2.sslNegotiation !== "direct") {
              con.requestSsl();
            }
          } else {
            con.startup(self2.getStartupConf());
          }
        });
        con.on("sslconnect", function() {
          con.startup(self2.getStartupConf());
        });
        this._attachListeners(con);
        con.once("end", () => {
          const error3 = this._ending ? new Error("Connection terminated") : new Error("Connection terminated unexpectedly");
          clearTimeout(this.connectionTimeoutHandle);
          this._errorAllQueries(error3);
          this._ended = true;
          if (!this._ending) {
            if (this._connecting && !this._connectionError) {
              if (this._connectionCallback) {
                this._connectionCallback(error3);
              } else {
                this._handleErrorEvent(error3);
              }
            } else if (!this._connectionError) {
              this._handleErrorEvent(error3);
            }
          }
          process.nextTick(() => {
            this.emit("end");
          });
        });
      }
      connect(callback) {
        if (callback) {
          this._connect(callback);
          return;
        }
        return new this._Promise((resolve, reject) => {
          this._connect((error3) => {
            if (error3) {
              reject(error3);
            } else {
              resolve(this);
            }
          });
        });
      }
      _attachListeners(con) {
        con.on("authenticationCleartextPassword", this._handleAuthCleartextPassword.bind(this));
        con.on("authenticationMD5Password", this._handleAuthMD5Password.bind(this));
        con.on("authenticationSASL", this._handleAuthSASL.bind(this));
        con.on("authenticationSASLContinue", this._handleAuthSASLContinue.bind(this));
        con.on("authenticationSASLFinal", this._handleAuthSASLFinal.bind(this));
        con.on("backendKeyData", this._handleBackendKeyData.bind(this));
        con.on("error", this._handleErrorEvent.bind(this));
        con.on("errorMessage", this._handleErrorMessage.bind(this));
        con.on("readyForQuery", this._handleReadyForQuery.bind(this));
        con.on("notice", this._handleNotice.bind(this));
        con.on("rowDescription", this._handleRowDescription.bind(this));
        con.on("dataRow", this._handleDataRow.bind(this));
        con.on("portalSuspended", this._handlePortalSuspended.bind(this));
        con.on("emptyQuery", this._handleEmptyQuery.bind(this));
        con.on("commandComplete", this._handleCommandComplete.bind(this));
        con.on("parseComplete", this._handleParseComplete.bind(this));
        con.on("copyInResponse", this._handleCopyInResponse.bind(this));
        con.on("copyData", this._handleCopyData.bind(this));
        con.on("notification", this._handleNotification.bind(this));
      }
      _getPassword(cb) {
        const con = this.connection;
        if (typeof this.password === "function") {
          this._Promise.resolve().then(() => this.password(this.connectionParameters)).then((pass) => {
            if (pass !== void 0) {
              if (typeof pass !== "string") {
                con.emit("error", new TypeError("Password must be a string"));
                return;
              }
              this.connectionParameters.password = this.password = pass;
            } else {
              this.connectionParameters.password = this.password = null;
            }
            cb();
          }).catch((err) => {
            con.emit("error", err);
          });
        } else if (this.password !== null) {
          cb();
        } else {
          try {
            const pgPass = require_lib();
            pgPass(this.connectionParameters, (pass) => {
              if (void 0 !== pass) {
                pgPassDeprecationNotice();
                this.connectionParameters.password = this.password = pass;
              }
              cb();
            });
          } catch (e) {
            this.emit("error", e);
          }
        }
      }
      _handleAuthCleartextPassword(msg) {
        this._getPassword(() => {
          this.connection.password(this.password);
        });
      }
      _handleAuthMD5Password(msg) {
        this._getPassword(async () => {
          try {
            const hashedPassword = await crypto2.postgresMd5PasswordHash(this.user, this.password, msg.salt);
            this.connection.password(hashedPassword);
          } catch (e) {
            this.emit("error", e);
          }
        });
      }
      _handleAuthSASL(msg) {
        this._getPassword(() => {
          try {
            this.saslSession = sasl.startSession(
              msg.mechanisms,
              this.enableChannelBinding && this.connection.stream,
              this.scramMaxIterations
            );
            this.connection.sendSASLInitialResponseMessage(this.saslSession.mechanism, this.saslSession.response);
          } catch (err) {
            this.connection.emit("error", err);
          }
        });
      }
      async _handleAuthSASLContinue(msg) {
        try {
          await sasl.continueSession(
            this.saslSession,
            this.password,
            msg.data,
            this.enableChannelBinding && this.connection.stream
          );
          this.connection.sendSCRAMClientFinalMessage(this.saslSession.response);
        } catch (err) {
          this.connection.emit("error", err);
        }
      }
      _handleAuthSASLFinal(msg) {
        try {
          sasl.finalizeSession(this.saslSession, msg.data);
          this.saslSession = null;
        } catch (err) {
          this.connection.emit("error", err);
        }
      }
      _handleBackendKeyData(msg) {
        this.processID = msg.processID;
        this.secretKey = msg.secretKey;
      }
      _handleReadyForQuery(msg) {
        if (this._connecting) {
          this._connecting = false;
          this._connected = true;
          clearTimeout(this.connectionTimeoutHandle);
          if (this._connectionCallback) {
            this._connectionCallback(null, this);
            this._connectionCallback = null;
          }
          this.emit("connect");
        }
        const activeQuery = this._getActiveQuery();
        this._activeQuery = null;
        this._txStatus = msg?.status ?? null;
        this.readyForQuery = true;
        if (activeQuery) {
          activeQuery.handleReadyForQuery(this.connection);
        }
        this._pulseQueryQueue();
      }
      // if we receive an error event or error message
      // during the connection process we handle it here
      _handleErrorWhileConnecting(err) {
        if (this._connectionError) {
          return;
        }
        this._connectionError = true;
        clearTimeout(this.connectionTimeoutHandle);
        if (this._connectionCallback) {
          return this._connectionCallback(err);
        }
        this.emit("error", err);
      }
      // if we're connected and we receive an error event from the connection
      // this means the socket is dead - do a hard abort of all queries and emit
      // the socket error on the client as well
      _handleErrorEvent(err) {
        if (this._connecting) {
          return this._handleErrorWhileConnecting(err);
        }
        this._queryable = false;
        this._errorAllQueries(err);
        this.emit("error", err);
      }
      // handle error messages from the postgres backend
      _handleErrorMessage(msg) {
        if (this._connecting) {
          return this._handleErrorWhileConnecting(msg);
        }
        const activeQuery = this._getActiveQuery();
        if (!activeQuery) {
          this._handleErrorEvent(msg);
          return;
        }
        this._activeQuery = null;
        if (activeQuery.name) {
          delete this.connection.submittedNamedStatements[activeQuery.name];
        }
        activeQuery.handleError(msg, this.connection);
      }
      _handleRowDescription(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error3 = new Error("Received unexpected rowDescription message from backend.");
          this._handleErrorEvent(error3);
          return;
        }
        activeQuery.handleRowDescription(msg);
      }
      _handleDataRow(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error3 = new Error("Received unexpected dataRow message from backend.");
          this._handleErrorEvent(error3);
          return;
        }
        activeQuery.handleDataRow(msg);
      }
      _handlePortalSuspended(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error3 = new Error("Received unexpected portalSuspended message from backend.");
          this._handleErrorEvent(error3);
          return;
        }
        activeQuery.handlePortalSuspended(this.connection);
      }
      _handleEmptyQuery(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error3 = new Error("Received unexpected emptyQuery message from backend.");
          this._handleErrorEvent(error3);
          return;
        }
        activeQuery.handleEmptyQuery(this.connection);
      }
      _handleCommandComplete(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error3 = new Error("Received unexpected commandComplete message from backend.");
          this._handleErrorEvent(error3);
          return;
        }
        activeQuery.handleCommandComplete(msg, this.connection);
      }
      _handleParseComplete() {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error3 = new Error("Received unexpected parseComplete message from backend.");
          this._handleErrorEvent(error3);
          return;
        }
        if (activeQuery.name) {
          this.connection.parsedStatements[activeQuery.name] = activeQuery.text;
          delete this.connection.submittedNamedStatements[activeQuery.name];
        }
      }
      _handleCopyInResponse(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error3 = new Error("Received unexpected copyInResponse message from backend.");
          this._handleErrorEvent(error3);
          return;
        }
        activeQuery.handleCopyInResponse(this.connection);
      }
      _handleCopyData(msg) {
        const activeQuery = this._getActiveQuery();
        if (activeQuery == null) {
          const error3 = new Error("Received unexpected copyData message from backend.");
          this._handleErrorEvent(error3);
          return;
        }
        activeQuery.handleCopyData(msg, this.connection);
      }
      _handleNotification(msg) {
        this.emit("notification", msg);
      }
      _handleNotice(msg) {
        this.emit("notice", msg);
      }
      getStartupConf() {
        const params = this.connectionParameters;
        const data = {
          user: params.user,
          database: params.database
        };
        const appName = params.application_name || params.fallback_application_name;
        if (appName) {
          data.application_name = appName;
        }
        if (params.replication) {
          data.replication = "" + params.replication;
        }
        if (params.statement_timeout) {
          data.statement_timeout = String(parseInt(params.statement_timeout, 10));
        }
        if (params.lock_timeout) {
          data.lock_timeout = String(parseInt(params.lock_timeout, 10));
        }
        if (params.idle_in_transaction_session_timeout) {
          data.idle_in_transaction_session_timeout = String(parseInt(params.idle_in_transaction_session_timeout, 10));
        }
        if (params.options) {
          data.options = params.options;
        }
        return data;
      }
      cancel(client, query) {
        if (client.activeQuery === query) {
          const con = this.connection;
          if (this.host && this.host.indexOf("/") === 0) {
            con.connect(this.host + "/.s.PGSQL." + this.port);
          } else {
            con.connect(this.port, this.host);
          }
          con.on("connect", function() {
            con.cancel(client.processID, client.secretKey);
          });
        } else if (client._queryQueue.indexOf(query) !== -1) {
          client._queryQueue.splice(client._queryQueue.indexOf(query), 1);
        } else if (client._sentQueryQueue.indexOf(query) !== -1) {
          query.callback = () => {
          };
        }
      }
      setTypeParser(oid, format, parseFn) {
        return this._types.setTypeParser(oid, format, parseFn);
      }
      getTypeParser(oid, format) {
        return this._types.getTypeParser(oid, format);
      }
      // escapeIdentifier and escapeLiteral moved to utility functions & exported
      // on PG
      // re-exported here for backwards compatibility
      escapeIdentifier(str) {
        return utils.escapeIdentifier(str);
      }
      escapeLiteral(str) {
        return utils.escapeLiteral(str);
      }
      _pulseQueryQueue() {
        if (this.pipeline) {
          this._pulsePipelinedQueryQueue();
          return;
        }
        if (this.readyForQuery === true) {
          this._activeQuery = this._queryQueue.shift();
          const activeQuery = this._getActiveQuery();
          if (activeQuery) {
            this.readyForQuery = false;
            this.hasExecuted = true;
            const queryError = activeQuery.submit(this.connection);
            if (queryError) {
              process.nextTick(() => {
                activeQuery.handleError(queryError, this.connection);
                this.readyForQuery = true;
                this._pulseQueryQueue();
              });
            }
          } else if (this.hasExecuted) {
            this._activeQuery = null;
            this.emit("drain");
          }
        }
      }
      _pulsePipelinedQueryQueue() {
        if (!this._connected || !this._queryable) {
          return;
        }
        while (this._queryQueue.length > 0) {
          const query = this._queryQueue.shift();
          this.hasExecuted = true;
          const queryError = query.submit(this.connection);
          if (queryError) {
            process.nextTick(() => {
              query.handleError(queryError, this.connection);
            });
            continue;
          }
          this._sentQueryQueue.push(query);
        }
        if (this.readyForQuery && !this._activeQuery && this._sentQueryQueue.length > 0) {
          this._activeQuery = this._sentQueryQueue.shift();
          this.readyForQuery = false;
        }
        if (!this._activeQuery && this._sentQueryQueue.length === 0 && this._queryQueue.length === 0 && this.hasExecuted) {
          this.emit("drain");
        }
      }
      query(config2, values, callback) {
        let query;
        let result;
        if (config2 == null) {
          throw new TypeError("Client was passed a null or undefined query");
        }
        if (typeof config2.submit === "function") {
          result = query = config2;
          if (!query.callback) {
            if (typeof values === "function") {
              query.callback = values;
            } else if (callback) {
              query.callback = callback;
            }
          }
        } else {
          query = new Query(config2, values, callback);
          if (!query.callback) {
            result = new this._Promise((resolve, reject) => {
              query.callback = (err, res) => err ? reject(err) : resolve(res);
            }).catch((err) => {
              Error.captureStackTrace(err);
              throw err;
            });
          } else if (typeof query.callback !== "function") {
            throw new TypeError("callback is not a function");
          }
        }
        const readTimeout = config2.query_timeout || this.connectionParameters.query_timeout;
        if (readTimeout) {
          const queryCallback = query.callback || (() => {
          });
          const readTimeoutTimer = setTimeout(() => {
            const error3 = new Error("Query read timeout");
            process.nextTick(() => {
              query.handleError(error3, this.connection);
            });
            queryCallback(error3);
            query.callback = () => {
            };
            const index = this._queryQueue.indexOf(query);
            if (index > -1) {
              this._queryQueue.splice(index, 1);
            } else if (this.pipeline) {
              this.connection.stream.destroy();
              return;
            }
            this._pulseQueryQueue();
          }, readTimeout);
          query.callback = (err, res) => {
            clearTimeout(readTimeoutTimer);
            queryCallback(err, res);
          };
        }
        if (this.binary && !query.binary) {
          query.binary = true;
        }
        if (query._result && !query._result._types) {
          query._result._types = this._types;
        }
        if (this.pipeline) {
          const portalQuery = typeof config2.submit === "function" && !(query instanceof Query) ? "Custom query classes such as pg-cursor and pg-query-stream are" : query.rows ? "The `rows` option is" : null;
          if (portalQuery) {
            process.nextTick(() => {
              query.handleError(new Error(`${portalQuery} not supported in pipeline mode`), this.connection);
            });
            return result;
          }
        }
        if (!this._queryable) {
          process.nextTick(() => {
            query.handleError(new Error("Client has encountered a connection error and is not queryable"), this.connection);
          });
          return result;
        }
        if (this._ending) {
          process.nextTick(() => {
            query.handleError(new Error("Client was closed and is not queryable"), this.connection);
          });
          return result;
        }
        if (this._queryQueue.length > 0 && !this.pipeline) {
          queryQueueLengthDeprecationNotice();
        }
        this._queryQueue.push(query);
        this._pulseQueryQueue();
        return result;
      }
      ref() {
        this.connection.ref();
      }
      unref() {
        this.connection.unref();
      }
      getTransactionStatus() {
        return this._txStatus;
      }
      end(cb) {
        this._ending = true;
        if (!this.connection._connecting || this._ended) {
          if (cb) {
            cb();
            return;
          } else {
            return this._Promise.resolve();
          }
        }
        if (!this._queryable) {
          this.connection.stream.destroy();
        } else if (this.pipeline && (this._getActiveQuery() || this._sentQueryQueue.length > 0 || this._queryQueue.length > 0)) {
          this.once("drain", () => this.connection.end());
        } else if (this._getActiveQuery()) {
          this.connection.stream.destroy();
        } else {
          this.connection.end();
        }
        if (cb) {
          this.connection.once("end", cb);
        } else {
          return new this._Promise((resolve) => {
            this.connection.once("end", resolve);
          });
        }
      }
      get queryQueue() {
        queryQueueDeprecationNotice();
        return this._queryQueue;
      }
    };
    Client.Query = Query;
    module.exports = Client;
  }
});

// node_modules/pg-pool/index.js
var require_pg_pool = __commonJS({
  "node_modules/pg-pool/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var EventEmitter2 = require_events().EventEmitter;
    var NOOP = /* @__PURE__ */ __name(function() {
    }, "NOOP");
    var removeWhere = /* @__PURE__ */ __name((list, predicate) => {
      const i = list.findIndex(predicate);
      return i === -1 ? void 0 : list.splice(i, 1)[0];
    }, "removeWhere");
    var IdleItem = class {
      static {
        __name(this, "IdleItem");
      }
      constructor(client, idleListener, timeoutId) {
        this.client = client;
        this.idleListener = idleListener;
        this.timeoutId = timeoutId;
      }
    };
    var PendingItem = class {
      static {
        __name(this, "PendingItem");
      }
      constructor(callback) {
        this.callback = callback;
      }
    };
    function throwOnDoubleRelease() {
      throw new Error("Release called on client which has already been released to the pool.");
    }
    __name(throwOnDoubleRelease, "throwOnDoubleRelease");
    function promisify(Promise2, callback) {
      if (callback) {
        return { callback, result: void 0 };
      }
      let rej;
      let res;
      const cb = /* @__PURE__ */ __name(function(err, client) {
        err ? rej(err) : res(client);
      }, "cb");
      const result = new Promise2(function(resolve, reject) {
        res = resolve;
        rej = reject;
      }).catch((err) => {
        Error.captureStackTrace(err);
        throw err;
      });
      return { callback: cb, result };
    }
    __name(promisify, "promisify");
    function makeIdleListener(pool, client) {
      return /* @__PURE__ */ __name(function idleListener(err) {
        err.client = client;
        client.removeListener("error", idleListener);
        client.on("error", () => {
          pool.log("additional client error after disconnection due to error", err);
        });
        pool._remove(client);
        pool.emit("error", err, client);
      }, "idleListener");
    }
    __name(makeIdleListener, "makeIdleListener");
    var Pool = class extends EventEmitter2 {
      static {
        __name(this, "Pool");
      }
      constructor(options, Client) {
        super();
        this.options = Object.assign({}, options);
        if (options != null && "password" in options) {
          Object.defineProperty(this.options, "password", {
            configurable: true,
            enumerable: false,
            writable: true,
            value: options.password
          });
        }
        if (options != null && options.ssl && options.ssl.key) {
          Object.defineProperty(this.options.ssl, "key", {
            enumerable: false
          });
        }
        this.options.max = this.options.max || this.options.poolSize || 10;
        this.options.min = this.options.min || 0;
        this.options.maxUses = this.options.maxUses || Infinity;
        this.options.allowExitOnIdle = this.options.allowExitOnIdle || false;
        this.options.maxLifetimeSeconds = this.options.maxLifetimeSeconds || 0;
        this.log = this.options.log || function() {
        };
        this.Client = this.options.Client || Client || require_lib2().Client;
        this.Promise = this.options.Promise || global.Promise;
        if (typeof this.options.idleTimeoutMillis === "undefined") {
          this.options.idleTimeoutMillis = 1e4;
        }
        this._clients = [];
        this._idle = [];
        this._expired = /* @__PURE__ */ new WeakSet();
        this._pendingQueue = [];
        this._endCallback = void 0;
        this.ending = false;
        this.ended = false;
      }
      _promiseTry(f) {
        const Promise2 = this.Promise;
        if (typeof Promise2.try === "function") {
          return Promise2.try(f);
        }
        return new Promise2((resolve) => resolve(f()));
      }
      _isFull() {
        return this._clients.length >= this.options.max;
      }
      _isAboveMin() {
        return this._clients.length > this.options.min;
      }
      _pulseQueue() {
        this.log("pulse queue");
        if (this.ended) {
          this.log("pulse queue ended");
          return;
        }
        if (this.ending) {
          this.log("pulse queue on ending");
          if (this._idle.length) {
            this._idle.slice().map((item) => {
              this._remove(item.client);
            });
          }
          if (!this._clients.length) {
            this.ended = true;
            this._endCallback();
          }
          return;
        }
        if (!this._pendingQueue.length) {
          this.log("no queued requests");
          return;
        }
        if (!this._idle.length && this._isFull()) {
          return;
        }
        const pendingItem = this._pendingQueue.shift();
        if (this._idle.length) {
          const idleItem = this._idle.pop();
          clearTimeout(idleItem.timeoutId);
          const client = idleItem.client;
          client.ref && client.ref();
          const idleListener = idleItem.idleListener;
          return this._acquireClient(client, pendingItem, idleListener, false);
        }
        if (!this._isFull()) {
          return this.newClient(pendingItem);
        }
        throw new Error("unexpected condition");
      }
      _remove(client, callback) {
        const removed = removeWhere(this._idle, (item) => item.client === client);
        if (removed !== void 0) {
          clearTimeout(removed.timeoutId);
        }
        this._clients = this._clients.filter((c) => c !== client);
        const context2 = this;
        client.end(() => {
          context2.emit("remove", client);
          if (typeof callback === "function") {
            callback();
          }
        });
      }
      connect(cb) {
        if (this.ending) {
          const err = new Error("Cannot use a pool after calling end on the pool");
          return cb ? cb(err) : this.Promise.reject(err);
        }
        const response = promisify(this.Promise, cb);
        const result = response.result;
        if (this._isFull() || this._idle.length) {
          if (this._idle.length) {
            process.nextTick(() => this._pulseQueue());
          }
          if (!this.options.connectionTimeoutMillis) {
            this._pendingQueue.push(new PendingItem(response.callback));
            return result;
          }
          const queueCallback = /* @__PURE__ */ __name((err, res, done) => {
            clearTimeout(tid);
            response.callback(err, res, done);
          }, "queueCallback");
          const pendingItem = new PendingItem(queueCallback);
          const tid = setTimeout(() => {
            removeWhere(this._pendingQueue, (i) => i.callback === queueCallback);
            pendingItem.timedOut = true;
            response.callback(new Error("timeout exceeded when trying to connect"));
          }, this.options.connectionTimeoutMillis);
          if (tid.unref) {
            tid.unref();
          }
          this._pendingQueue.push(pendingItem);
          return result;
        }
        this.newClient(new PendingItem(response.callback));
        return result;
      }
      newClient(pendingItem) {
        const client = new this.Client(this.options);
        this._clients.push(client);
        const idleListener = makeIdleListener(this, client);
        this.log("checking client timeout");
        let tid;
        let timeoutHit = false;
        if (this.options.connectionTimeoutMillis) {
          tid = setTimeout(() => {
            if (client.connection) {
              this.log("ending client due to timeout");
              timeoutHit = true;
              client.connection.stream.destroy();
            } else if (!client.isConnected()) {
              this.log("ending client due to timeout");
              timeoutHit = true;
              client.end();
            }
          }, this.options.connectionTimeoutMillis);
        }
        this.log("connecting new client");
        client.connect((err) => {
          if (tid) {
            clearTimeout(tid);
          }
          client.on("error", idleListener);
          if (err) {
            this.log("client failed to connect", err);
            this._clients = this._clients.filter((c) => c !== client);
            if (timeoutHit) {
              err = new Error("Connection terminated due to connection timeout", { cause: err });
            }
            this._pulseQueue();
            if (!pendingItem.timedOut) {
              pendingItem.callback(err, void 0, NOOP);
            }
          } else {
            this.log("new client connected");
            if (this.options.onConnect) {
              this._promiseTry(() => this.options.onConnect(client)).then(
                () => {
                  this._afterConnect(client, pendingItem, idleListener);
                },
                (hookErr) => {
                  this._clients = this._clients.filter((c) => c !== client);
                  client.end(() => {
                    this._pulseQueue();
                    if (!pendingItem.timedOut) {
                      pendingItem.callback(hookErr, void 0, NOOP);
                    }
                  });
                }
              );
              return;
            }
            return this._afterConnect(client, pendingItem, idleListener);
          }
        });
      }
      _afterConnect(client, pendingItem, idleListener) {
        if (this.options.maxLifetimeSeconds !== 0) {
          const maxLifetimeTimeout = setTimeout(() => {
            this.log("ending client due to expired lifetime");
            this._expired.add(client);
            const idleIndex = this._idle.findIndex((idleItem) => idleItem.client === client);
            if (idleIndex !== -1) {
              this._acquireClient(
                client,
                new PendingItem((err, client2, clientRelease) => clientRelease()),
                idleListener,
                false
              );
            }
          }, this.options.maxLifetimeSeconds * 1e3);
          maxLifetimeTimeout.unref();
          client.once("end", () => clearTimeout(maxLifetimeTimeout));
        }
        return this._acquireClient(client, pendingItem, idleListener, true);
      }
      // acquire a client for a pending work item
      _acquireClient(client, pendingItem, idleListener, isNew) {
        if (isNew) {
          this.emit("connect", client);
        }
        this.emit("acquire", client);
        client.release = this._releaseOnce(client, idleListener);
        client.removeListener("error", idleListener);
        if (!pendingItem.timedOut) {
          if (isNew && this.options.verify) {
            this.options.verify(client, (err) => {
              if (err) {
                client.release(err);
                return pendingItem.callback(err, void 0, NOOP);
              }
              pendingItem.callback(void 0, client, client.release);
            });
          } else {
            pendingItem.callback(void 0, client, client.release);
          }
        } else {
          if (isNew && this.options.verify) {
            this.options.verify(client, client.release);
          } else {
            client.release();
          }
        }
      }
      // returns a function that wraps _release and throws if called more than once
      _releaseOnce(client, idleListener) {
        let released = false;
        return (err) => {
          if (released) {
            throwOnDoubleRelease();
          }
          released = true;
          this._release(client, idleListener, err);
        };
      }
      // release a client back to the poll, include an error
      // to remove it from the pool
      _release(client, idleListener, err) {
        client.on("error", idleListener);
        client._poolUseCount = (client._poolUseCount || 0) + 1;
        this.emit("release", err, client);
        if (err || this.ending || !client._queryable || client._ending || client._poolUseCount >= this.options.maxUses) {
          if (client._poolUseCount >= this.options.maxUses) {
            this.log("remove expended client");
          }
          return this._remove(client, this._pulseQueue.bind(this));
        }
        const isExpired = this._expired.has(client);
        if (isExpired) {
          this.log("remove expired client");
          this._expired.delete(client);
          return this._remove(client, this._pulseQueue.bind(this));
        }
        let tid;
        if (this.options.idleTimeoutMillis && this._isAboveMin()) {
          tid = setTimeout(() => {
            if (this._isAboveMin()) {
              this.log("remove idle client");
              this._remove(client, this._pulseQueue.bind(this));
            }
          }, this.options.idleTimeoutMillis);
          if (this.options.allowExitOnIdle) {
            tid.unref();
          }
        }
        if (this.options.allowExitOnIdle) {
          client.unref();
        }
        this._idle.push(new IdleItem(client, idleListener, tid));
        this._pulseQueue();
      }
      query(text, values, cb) {
        if (typeof text === "function") {
          const response2 = promisify(this.Promise, text);
          setImmediate(function() {
            return response2.callback(new Error("Passing a function as the first parameter to pool.query is not supported"));
          });
          return response2.result;
        }
        if (typeof values === "function") {
          cb = values;
          values = void 0;
        }
        const response = promisify(this.Promise, cb);
        cb = response.callback;
        this.connect((err, client) => {
          if (err) {
            return cb(err);
          }
          let clientReleased = false;
          const onError = /* @__PURE__ */ __name((err2) => {
            if (clientReleased) {
              return;
            }
            clientReleased = true;
            client.release(err2);
            cb(err2);
          }, "onError");
          client.once("error", onError);
          this.log("dispatching query");
          try {
            client.query(text, values, (err2, res) => {
              this.log("query dispatched");
              client.removeListener("error", onError);
              if (clientReleased) {
                return;
              }
              clientReleased = true;
              client.release(err2);
              if (err2) {
                return cb(err2);
              }
              return cb(void 0, res);
            });
          } catch (err2) {
            client.release(err2);
            return cb(err2);
          }
        });
        return response.result;
      }
      end(cb) {
        this.log("ending");
        if (this.ending) {
          const err = new Error("Called end on pool more than once");
          return cb ? cb(err) : this.Promise.reject(err);
        }
        this.ending = true;
        const promised = promisify(this.Promise, cb);
        this._endCallback = promised.callback;
        this._pulseQueue();
        return promised.result;
      }
      get waitingCount() {
        return this._pendingQueue.length;
      }
      get idleCount() {
        return this._idle.length;
      }
      get expiredCount() {
        return this._clients.reduce((acc, client) => acc + (this._expired.has(client) ? 1 : 0), 0);
      }
      get totalCount() {
        return this._clients.length;
      }
    };
    module.exports = Pool;
  }
});

// node_modules/pg/lib/native/query.js
var require_query2 = __commonJS({
  "node_modules/pg/lib/native/query.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var EventEmitter2 = require_events().EventEmitter;
    var util = require_util();
    var utils = require_utils2();
    var NativeQuery = module.exports = function(config2, values, callback) {
      EventEmitter2.call(this);
      config2 = utils.normalizeQueryConfig(config2, values, callback);
      this.text = config2.text;
      this.values = config2.values;
      this.name = config2.name;
      this.queryMode = config2.queryMode;
      this.callback = config2.callback;
      this.state = "new";
      this._arrayMode = config2.rowMode === "array";
      this._emitRowEvents = false;
      this.on(
        "newListener",
        function(event) {
          if (event === "row") this._emitRowEvents = true;
        }.bind(this)
      );
    };
    util.inherits(NativeQuery, EventEmitter2);
    var errorFieldMap = {
      sqlState: "code",
      statementPosition: "position",
      messagePrimary: "message",
      messageDetail: "detail",
      messageHint: "hint",
      context: "where",
      schemaName: "schema",
      tableName: "table",
      columnName: "column",
      dataTypeName: "dataType",
      constraintName: "constraint",
      sourceFile: "file",
      sourceLine: "line",
      sourceFunction: "routine"
    };
    NativeQuery.prototype.handleError = function(err) {
      const fields = this.native && this.native.pq.resultErrorFields();
      if (fields) {
        for (const key in fields) {
          const normalizedFieldName = errorFieldMap[key] || key;
          err[normalizedFieldName] = fields[key];
        }
      }
      if (this.callback) {
        this.callback(err);
      } else {
        this.emit("error", err);
      }
      this.state = "error";
    };
    NativeQuery.prototype.then = function(onSuccess, onFailure) {
      return this._getPromise().then(onSuccess, onFailure);
    };
    NativeQuery.prototype.catch = function(callback) {
      return this._getPromise().catch(callback);
    };
    NativeQuery.prototype._getPromise = function() {
      if (this._promise) return this._promise;
      this._promise = new Promise(
        function(resolve, reject) {
          this._once("end", resolve);
          this._once("error", reject);
        }.bind(this)
      );
      return this._promise;
    };
    NativeQuery.prototype.submit = function(client) {
      this.state = "running";
      const self2 = this;
      this.native = client.native;
      client.native.arrayMode = this._arrayMode;
      let after = /* @__PURE__ */ __name(function(err, rows, results) {
        client.native.arrayMode = false;
        setImmediate(function() {
          self2.emit("_done");
        });
        if (err) {
          return self2.handleError(err);
        }
        if (self2._emitRowEvents) {
          if (results.length > 1) {
            rows.forEach((rowOfRows, i) => {
              rowOfRows.forEach((row) => {
                self2.emit("row", row, results[i]);
              });
            });
          } else {
            rows.forEach(function(row) {
              self2.emit("row", row, results);
            });
          }
        }
        self2.state = "end";
        self2.emit("end", results);
        if (self2.callback) {
          self2.callback(null, results);
        }
      }, "after");
      if (process.domain) {
        after = process.domain.bind(after);
      }
      if (this.name) {
        if (this.name.length > 63) {
          console.error("Warning! Postgres only supports 63 characters for query names.");
          console.error("You supplied %s (%s)", this.name, this.name.length);
          console.error("This can cause conflicts and silent errors executing queries");
        }
        const values = (this.values || []).map(utils.prepareValue);
        if (client.namedQueries[this.name] !== void 0) {
          if (this.text && client.namedQueries[this.name] !== this.text) {
            const err = new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
            return after(err);
          }
          return client.native.execute(this.name, values, after);
        }
        return client.native.prepare(this.name, this.text, values.length, function(err) {
          if (err) return after(err);
          client.namedQueries[self2.name] = self2.text;
          return self2.native.execute(self2.name, values, after);
        });
      } else if (this.values) {
        if (!Array.isArray(this.values)) {
          const err = new Error("Query values must be an array");
          return after(err);
        }
        const vals = this.values.map(utils.prepareValue);
        client.native.query(this.text, vals, after);
      } else if (this.queryMode === "extended") {
        client.native.query(this.text, [], after);
      } else {
        client.native.query(this.text, after);
      }
    };
  }
});

// node_modules/pg/lib/native/client.js
var require_client2 = __commonJS({
  "node_modules/pg/lib/native/client.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var nodeUtils = require_util();
    var Native;
    try {
      Native = __require("pg-native");
    } catch (e) {
      throw e;
    }
    var TypeOverrides = require_type_overrides();
    var EventEmitter2 = require_events().EventEmitter;
    var util = require_util();
    var ConnectionParameters = require_connection_parameters();
    var NativeQuery = require_query2();
    var queryQueueLengthDeprecationNotice = nodeUtils.deprecate(
      () => {
      },
      "Calling client.query() when the client is already executing a query is deprecated and will be removed in pg@9.0. Use async/await or an external async flow control mechanism instead."
    );
    var Client = module.exports = function(config2) {
      EventEmitter2.call(this);
      config2 = config2 || {};
      this._Promise = config2.Promise || global.Promise;
      this._types = new TypeOverrides(config2.types);
      this.native = new Native({
        types: this._types
      });
      this._queryQueue = [];
      this._ending = false;
      this._connecting = false;
      this._connected = false;
      this._queryable = true;
      this.pipeline = Boolean(config2.pipeline);
      this._pipelineInFlight = false;
      const cp3 = this.connectionParameters = new ConnectionParameters(config2);
      if (config2.nativeConnectionString) cp3.nativeConnectionString = config2.nativeConnectionString;
      this.user = cp3.user;
      Object.defineProperty(this, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: cp3.password
      });
      this.database = cp3.database;
      this.host = cp3.host;
      this.port = cp3.port;
      this.namedQueries = {};
    };
    Client.Query = NativeQuery;
    util.inherits(Client, EventEmitter2);
    Client.prototype._errorAllQueries = function(err) {
      const enqueueError = /* @__PURE__ */ __name((query) => {
        process.nextTick(() => {
          query.native = this.native;
          query.handleError(err);
        });
      }, "enqueueError");
      if (this._hasActiveQuery()) {
        enqueueError(this._activeQuery);
        this._activeQuery = null;
      }
      this._queryQueue.forEach(enqueueError);
      this._queryQueue.length = 0;
    };
    Client.prototype._connect = function(cb) {
      const self2 = this;
      if (this._connecting) {
        process.nextTick(() => cb(new Error("Client has already been connected. You cannot reuse a client.")));
        return;
      }
      this._connecting = true;
      this.connectionParameters.getLibpqConnectionString(function(err, conString) {
        if (self2.connectionParameters.nativeConnectionString) conString = self2.connectionParameters.nativeConnectionString;
        if (err) return cb(err);
        self2.native.connect(conString, function(err2) {
          if (err2) {
            self2.native.end();
            return cb(err2);
          }
          self2._connected = true;
          self2.native.on("error", function(err3) {
            self2._queryable = false;
            self2._errorAllQueries(err3);
            self2.emit("error", err3);
          });
          self2.native.on("notification", function(msg) {
            self2.emit("notification", {
              channel: msg.relname,
              payload: msg.extra
            });
          });
          self2.emit("connect");
          self2._pulseQueryQueue(true);
          cb(null, this);
        });
      });
    };
    Client.prototype.connect = function(callback) {
      if (callback) {
        this._connect(callback);
        return;
      }
      return new this._Promise((resolve, reject) => {
        this._connect((error3) => {
          if (error3) {
            reject(error3);
          } else {
            resolve(this);
          }
        });
      });
    };
    Client.prototype.query = function(config2, values, callback) {
      let query;
      let result;
      let readTimeout;
      let readTimeoutTimer;
      let queryCallback;
      if (config2 === null || config2 === void 0) {
        throw new TypeError("Client was passed a null or undefined query");
      } else if (typeof config2.submit === "function") {
        readTimeout = config2.query_timeout || this.connectionParameters.query_timeout;
        result = query = config2;
        if (typeof values === "function") {
          config2.callback = values;
        }
      } else {
        readTimeout = config2.query_timeout || this.connectionParameters.query_timeout;
        query = new NativeQuery(config2, values, callback);
        if (!query.callback) {
          let resolveOut, rejectOut;
          result = new this._Promise((resolve, reject) => {
            resolveOut = resolve;
            rejectOut = reject;
          }).catch((err) => {
            Error.captureStackTrace(err);
            throw err;
          });
          query.callback = (err, res) => err ? rejectOut(err) : resolveOut(res);
        }
      }
      if (readTimeout) {
        queryCallback = query.callback || (() => {
        });
        readTimeoutTimer = setTimeout(() => {
          const error3 = new Error("Query read timeout");
          process.nextTick(() => {
            query.handleError(error3, this.connection);
          });
          queryCallback(error3);
          query.callback = () => {
          };
          const index = this._queryQueue.indexOf(query);
          if (index > -1) {
            this._queryQueue.splice(index, 1);
          }
          this._pulseQueryQueue();
        }, readTimeout);
        query.callback = (err, res) => {
          clearTimeout(readTimeoutTimer);
          queryCallback(err, res);
        };
      }
      if (!this._queryable) {
        query.native = this.native;
        process.nextTick(() => {
          query.handleError(new Error("Client has encountered a connection error and is not queryable"));
        });
        return result;
      }
      if (this._ending) {
        query.native = this.native;
        process.nextTick(() => {
          query.handleError(new Error("Client was closed and is not queryable"));
        });
        return result;
      }
      if (this._queryQueue.length > 0 && !this.pipeline) {
        queryQueueLengthDeprecationNotice();
      }
      this._queryQueue.push(query);
      this._pulseQueryQueue();
      return result;
    };
    Client.prototype.end = function(cb) {
      const self2 = this;
      this._ending = true;
      if (this._connecting && !this._connected) {
        this.once("connect", () => {
          this.end(() => {
          });
        });
      }
      let result;
      if (!cb) {
        result = new this._Promise(function(resolve, reject) {
          cb = /* @__PURE__ */ __name((err) => err ? reject(err) : resolve(), "cb");
        });
      }
      const doEnd = /* @__PURE__ */ __name(function() {
        self2.native.end(function() {
          self2._connected = false;
          self2._errorAllQueries(new Error("Connection terminated"));
          process.nextTick(() => {
            self2.emit("end");
            if (cb) cb();
          });
        });
      }, "doEnd");
      if (this.pipeline && (this._pipelineInFlight || this._queryQueue.length > 0)) {
        this.once("drain", doEnd);
      } else {
        doEnd();
      }
      return result;
    };
    Client.prototype._hasActiveQuery = function() {
      return this._activeQuery && this._activeQuery.state !== "error" && this._activeQuery.state !== "end";
    };
    Client.prototype._pulseQueryQueue = function(initialConnection) {
      if (!this._connected) {
        return;
      }
      if (this.pipeline && !initialConnection) {
        return this._pulsePipelinedQueryQueue();
      }
      if (this._hasActiveQuery()) {
        return;
      }
      const query = this._queryQueue.shift();
      if (!query) {
        if (!initialConnection) {
          this.emit("drain");
        }
        return;
      }
      this._activeQuery = query;
      query.submit(this);
      const self2 = this;
      query.once("_done", function() {
        self2._pulseQueryQueue();
      });
    };
    Client.prototype._pulsePipelinedQueryQueue = function() {
      if (!this._connected || this._pipelineInFlight) {
        return;
      }
      if (this._queryQueue.length === 0) {
        if (this.hasExecuted) {
          this.emit("drain");
        }
        return;
      }
      this._pipelineInFlight = true;
      const self2 = this;
      const queries = [];
      const nativeQueries = [];
      const utils = require_utils2();
      while (this._queryQueue.length > 0) {
        const query = this._queryQueue.shift();
        this.hasExecuted = true;
        nativeQueries.push(query);
        const values = query.values ? query.values.map(utils.prepareValue) : null;
        const pipelineEntry = { text: query.text, name: query.name, arrayMode: query._arrayMode };
        if (values) {
          pipelineEntry.values = values;
        }
        if (query.name && this.namedQueries[query.name]) {
          pipelineEntry._alreadyPrepared = true;
        }
        queries.push(pipelineEntry);
      }
      this.native.pipeline(queries, function(err, results) {
        self2._pipelineInFlight = false;
        if (err) {
          self2._connected = false;
          self2._queryable = false;
          for (let i = 0; i < nativeQueries.length; i++) {
            const q = nativeQueries[i];
            q.native = self2.native;
            q.handleError(err);
          }
          self2._errorAllQueries(err);
          self2.emit("error", err);
          self2.emit("end");
          return;
        }
        for (let i = 0; i < nativeQueries.length; i++) {
          const q = nativeQueries[i];
          const r = results[i];
          q.native = self2.native;
          if (r.err) {
            q.handleError(r.err);
          } else {
            if (q.name) {
              self2.namedQueries[q.name] = q.text;
            }
            q.state = "end";
            q.emit("end", r.result);
            if (q.callback) {
              q.callback(null, r.result);
            }
          }
          setImmediate(function() {
            q.emit("_done");
          });
        }
        self2._pulsePipelinedQueryQueue();
      });
    };
    Client.prototype.cancel = function(query) {
      if (this._activeQuery === query) {
        this.native.cancel(function() {
        });
      } else if (this._queryQueue.indexOf(query) !== -1) {
        this._queryQueue.splice(this._queryQueue.indexOf(query), 1);
      }
    };
    Client.prototype.ref = function() {
    };
    Client.prototype.unref = function() {
    };
    Client.prototype.setTypeParser = function(oid, format, parseFn) {
      return this._types.setTypeParser(oid, format, parseFn);
    };
    Client.prototype.getTypeParser = function(oid, format) {
      return this._types.getTypeParser(oid, format);
    };
    Client.prototype.isConnected = function() {
      return this._connected;
    };
    Client.prototype.getTransactionStatus = function() {
      return this.native.getTransactionStatus();
    };
  }
});

// node_modules/pg/lib/native/index.js
var require_native = __commonJS({
  "node_modules/pg/lib/native/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = require_client2();
  }
});

// node_modules/pg/lib/index.js
var require_lib2 = __commonJS({
  "node_modules/pg/lib/index.js"(exports, module) {
    "use strict";
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var Client = require_client();
    var defaults = require_defaults();
    var Connection = require_connection();
    var Result = require_result();
    var utils = require_utils2();
    var Pool = require_pg_pool();
    var TypeOverrides = require_type_overrides();
    var { DatabaseError } = require_dist();
    var { escapeIdentifier, escapeLiteral } = require_utils2();
    var poolFactory = /* @__PURE__ */ __name((Client2) => {
      return class BoundPool extends Pool {
        static {
          __name(this, "BoundPool");
        }
        constructor(options) {
          super(options, Client2);
        }
      };
    }, "poolFactory");
    var PG = /* @__PURE__ */ __name(function(clientConstructor2) {
      this.defaults = defaults;
      this.Client = clientConstructor2;
      this.Query = this.Client.Query;
      this.Pool = poolFactory(this.Client);
      this._pools = [];
      this.Connection = Connection;
      this.types = require_pg_types();
      this.DatabaseError = DatabaseError;
      this.TypeOverrides = TypeOverrides;
      this.escapeIdentifier = escapeIdentifier;
      this.escapeLiteral = escapeLiteral;
      this.Result = Result;
      this.utils = utils;
    }, "PG");
    var clientConstructor = Client;
    var forceNative = false;
    try {
      forceNative = !!process.env.NODE_PG_FORCE_NATIVE;
    } catch {
    }
    if (forceNative) {
      clientConstructor = require_native();
    }
    module.exports = new PG(clientConstructor);
    Object.defineProperty(module.exports, "native", {
      configurable: true,
      enumerable: false,
      get() {
        let native = null;
        try {
          native = new PG(require_native());
        } catch (err) {
          if (err.code !== "MODULE_NOT_FOUND") {
            throw err;
          }
        }
        Object.defineProperty(module.exports, "native", {
          value: native
        });
        return native;
      }
    });
  }
});

// node-built-in-modules:async_hooks
import libDefault11 from "async_hooks";
var require_async_hooks = __commonJS({
  "node-built-in-modules:async_hooks"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    module.exports = libDefault11;
  }
});

// utils/runtimeEnv.js
var require_runtimeEnv = __commonJS({
  "utils/runtimeEnv.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { AsyncLocalStorage } = require_async_hooks();
    var requestStorage = new AsyncLocalStorage();
    function runWithRequestContext(store, fn) {
      return requestStorage.run(store, fn);
    }
    __name(runWithRequestContext, "runWithRequestContext");
    function getRequestStore() {
      return requestStorage.getStore() || null;
    }
    __name(getRequestStore, "getRequestStore");
    function getEnv(fallbackEnv = null) {
      if (fallbackEnv) return fallbackEnv;
      const store = getRequestStore();
      if (store && store.env) return store.env;
      return typeof process !== "undefined" && process.env ? process.env : {};
    }
    __name(getEnv, "getEnv");
    function getEnvVar(key, fallback = void 0) {
      const env2 = getEnv();
      if (env2 && env2[key] !== void 0 && env2[key] !== null && env2[key] !== "") {
        return env2[key];
      }
      if (typeof process !== "undefined" && process.env && process.env[key] !== void 0 && process.env[key] !== "") {
        return process.env[key];
      }
      return fallback;
    }
    __name(getEnvVar, "getEnvVar");
    module.exports = {
      runWithRequestContext,
      getRequestStore,
      getEnv,
      getEnvVar
    };
  }
});

// config/db.js
var require_db = __commonJS({
  "config/db.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { Client, Pool, types } = require_lib2();
    var { getRequestStore, getEnv } = require_runtimeEnv();
    types.setTypeParser(1700, (val) => val === null ? null : parseFloat(val));
    types.setTypeParser(20, (val) => val === null ? null : parseInt(val, 10));
    types.setTypeParser(1082, (val) => val);
    function buildConnectionConfig(env2) {
      if (env2 && env2.HYPERDRIVE && env2.HYPERDRIVE.connectionString) {
        return {
          connectionString: env2.HYPERDRIVE.connectionString
        };
      }
      if (env2 && env2.DATABASE_URL) {
        return {
          connectionString: env2.DATABASE_URL,
          ssl: env2.DB_SSL === "false" ? false : { rejectUnauthorized: false }
        };
      }
      const isRemoteDb = env2?.DB_SSL === "true" || env2?.DB_HOST && env2.DB_HOST !== "127.0.0.1" && env2.DB_HOST !== "localhost";
      return {
        host: env2?.DB_HOST || "127.0.0.1",
        port: parseInt(env2?.DB_PORT || "5432", 10),
        user: env2?.DB_USER || "postgres",
        password: env2?.DB_PASSWORD,
        database: env2?.DB_NAME || "tiffin_db",
        ssl: isRemoteDb ? { rejectUnauthorized: false } : false
      };
    }
    __name(buildConnectionConfig, "buildConnectionConfig");
    function createRequestDb(env2) {
      let sharedQueryClient = null;
      const openedClients = /* @__PURE__ */ new Set();
      async function openClient() {
        const client = new Client(buildConnectionConfig(env2));
        await client.connect();
        openedClients.add(client);
        return client;
      }
      __name(openClient, "openClient");
      async function query(text, params) {
        if (!sharedQueryClient) {
          sharedQueryClient = await openClient();
        }
        return sharedQueryClient.query(text, params);
      }
      __name(query, "query");
      async function getClient() {
        const client = await openClient();
        let released = false;
        const origEnd = client.end.bind(client);
        client.release = async () => {
          if (released) return;
          released = true;
          openedClients.delete(client);
          try {
            await origEnd();
          } catch (_) {
          }
        };
        return client;
      }
      __name(getClient, "getClient");
      async function close2() {
        sharedQueryClient = null;
        const closing = [];
        for (const client of openedClients) {
          openedClients.delete(client);
          closing.push(
            client.end().catch(() => {
            })
          );
        }
        await Promise.all(closing);
      }
      __name(close2, "close");
      return {
        query,
        getClient,
        close: close2
      };
    }
    __name(createRequestDb, "createRequestDb");
    var cliPool = null;
    function getCliPool() {
      if (!cliPool) {
        const env2 = getEnv();
        cliPool = new Pool({
          ...buildConnectionConfig(env2),
          max: 10,
          idleTimeoutMillis: 3e4
        });
        cliPool.on("error", (err) => {
          console.error("Unexpected error on idle PostgreSQL client", err);
        });
      }
      return cliPool;
    }
    __name(getCliPool, "getCliPool");
    function getActiveDb() {
      const store = getRequestStore();
      if (store && store.db) {
        return store.db;
      }
      return getCliPool();
    }
    __name(getActiveDb, "getActiveDb");
    module.exports = {
      createRequestDb,
      buildConnectionConfig,
      query: /* @__PURE__ */ __name((text, params) => getActiveDb().query(text, params), "query"),
      getClient: /* @__PURE__ */ __name(() => {
        const active = getActiveDb();
        return active.getClient ? active.getClient() : active.connect();
      }, "getClient")
    };
  }
});

// middlewares/rateLimit.js
var require_rateLimit = __commonJS({
  "middlewares/rateLimit.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { getEnv } = require_runtimeEnv();
    async function checkRateLimit({ keyPrefix, ip, maxHits = 15, windowSeconds = 15 * 60 }) {
      const env2 = getEnv();
      const key = `${keyPrefix}:${ip || "unknown"}`;
      if (env2 && env2.RATE_LIMITER && typeof env2.RATE_LIMITER.limit === "function") {
        const { success } = await env2.RATE_LIMITER.limit({ key });
        return { allowed: Boolean(success) };
      }
      if (env2 && env2.RATE_LIMIT_KV && typeof env2.RATE_LIMIT_KV.get === "function") {
        const windowBucket = Math.floor(Date.now() / (windowSeconds * 1e3));
        const kvKey = `rl:${key}:${windowBucket}`;
        const currentRaw = await env2.RATE_LIMIT_KV.get(kvKey);
        const currentCount = currentRaw ? parseInt(currentRaw, 10) : 0;
        if (currentCount >= maxHits) {
          return { allowed: false };
        }
        await env2.RATE_LIMIT_KV.put(kvKey, String(currentCount + 1), {
          expirationTtl: windowSeconds + 60
        });
        return { allowed: true };
      }
      return { allowed: true };
    }
    __name(checkRateLimit, "checkRateLimit");
    function createRateLimitMiddleware({ keyPrefix, maxHits = 15, windowMs = 15 * 60 * 1e3, message: message2 }) {
      const windowSeconds = Math.max(60, Math.ceil(windowMs / 1e3));
      return async (req, res, next) => {
        try {
          const ip = req.headers?.["cf-connecting-ip"] || req.ip || req.socket?.remoteAddress || "unknown";
          const result = await checkRateLimit({
            keyPrefix,
            ip,
            maxHits,
            windowSeconds
          });
          if (!result.allowed) {
            return res.status(429).json({
              success: false,
              message: message2 || "Too many requests. Please try again later."
            });
          }
          return next();
        } catch (err) {
          console.error("Rate limit check error:", err.message);
          return next();
        }
      };
    }
    __name(createRateLimitMiddleware, "createRateLimitMiddleware");
    module.exports = {
      checkRateLimit,
      createRateLimitMiddleware
    };
  }
});

// node_modules/jose/dist/webapi/lib/buffer_utils.js
function concat(...buffers) {
  const size = buffers.reduce((acc, { length }) => acc + length, 0), buf = new Uint8Array(size);
  let i = 0;
  for (const buffer of buffers)
    buf.set(buffer, i), i += buffer.length;
  return buf;
}
function writeUInt32BE(buf, value, offset) {
  if (value < 0 || value >= UINT32_RANGE)
    throw new RangeError(`value must be >= 0 and <= ${UINT32_RANGE - 1}. Received ${value}`);
  buf.set([value >>> 24, value >>> 16, value >>> 8, value & 255], offset);
}
function uint64be(value) {
  const high = Math.floor(value / UINT32_RANGE), low = value % UINT32_RANGE, buf = new Uint8Array(8);
  return writeUInt32BE(buf, high, 0), writeUInt32BE(buf, low, 4), buf;
}
function uint32be(value) {
  const buf = new Uint8Array(4);
  return writeUInt32BE(buf, value), buf;
}
function encode(string) {
  if (typeof string == "string" && string.length >= 128) {
    if (NON_ASCII.test(string))
      throw new TypeError("non-ASCII string encountered in encode()");
    return encoder.encode(string);
  }
  const bytes = new Uint8Array(string.length);
  for (let i = 0; i < string.length; i++) {
    const code = string.charCodeAt(i);
    if (code > 127)
      throw new TypeError("non-ASCII string encountered in encode()");
    bytes[i] = code;
  }
  return bytes;
}
function encodeBase64(input, url = false) {
  if (Uint8Array.prototype.toBase64)
    return input.toBase64({ alphabet: url ? "base64url" : "base64", omitPadding: url });
  const CHUNK_SIZE = 32768, arr = [];
  for (let i = 0; i < input.length; i += CHUNK_SIZE)
    arr.push(String.fromCharCode.apply(null, input.subarray(i, i + CHUNK_SIZE)));
  const encoded = btoa(arr.join(""));
  return url ? encoded.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_") : encoded;
}
function decodeBase64(encoded, url = false) {
  if (Uint8Array.fromBase64)
    return Uint8Array.fromBase64(encoded, { alphabet: url ? "base64url" : "base64" });
  if (url) {
    if (encoded.includes("+") || encoded.includes("/"))
      throw new TypeError("Invalid base64url");
    encoded = encoded.replace(/-/g, "+").replace(/_/g, "/");
  }
  const binary = atob(encoded), bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++)
    bytes[i] = binary.charCodeAt(i);
  return bytes;
}
async function digest(algorithm, data) {
  return new Uint8Array(await crypto.subtle.digest(algorithm, data));
}
var encoder, decoder, strictDecoder, UINT32_RANGE, NON_ASCII;
var init_buffer_utils = __esm({
  "node_modules/jose/dist/webapi/lib/buffer_utils.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    encoder = new TextEncoder();
    decoder = new TextDecoder();
    strictDecoder = new TextDecoder("utf-8", { fatal: true });
    UINT32_RANGE = 2 ** 32;
    __name(concat, "concat");
    __name(writeUInt32BE, "writeUInt32BE");
    __name(uint64be, "uint64be");
    __name(uint32be, "uint32be");
    NON_ASCII = /[^\x00-\x7f]/;
    __name(encode, "encode");
    __name(encodeBase64, "encodeBase64");
    __name(decodeBase64, "decodeBase64");
    __name(digest, "digest");
  }
});

// node_modules/jose/dist/webapi/util/errors.js
var errors_exports = {};
__export(errors_exports, {
  JOSEAlgNotAllowed: () => JOSEAlgNotAllowed,
  JOSEError: () => JOSEError,
  JOSENotSupported: () => JOSENotSupported,
  JWEDecryptionFailed: () => JWEDecryptionFailed,
  JWEInvalid: () => JWEInvalid,
  JWKInvalid: () => JWKInvalid,
  JWKSInvalid: () => JWKSInvalid,
  JWKSMultipleMatchingKeys: () => JWKSMultipleMatchingKeys,
  JWKSNoMatchingKey: () => JWKSNoMatchingKey,
  JWKSTimeout: () => JWKSTimeout,
  JWSInvalid: () => JWSInvalid,
  JWSSignatureVerificationFailed: () => JWSSignatureVerificationFailed,
  JWTClaimValidationFailed: () => JWTClaimValidationFailed,
  JWTExpired: () => JWTExpired,
  JWTInvalid: () => JWTInvalid
});
var JOSEError, JWTClaimValidationFailed, JWTExpired, JOSEAlgNotAllowed, JOSENotSupported, JWEDecryptionFailed, JWEInvalid, JWSInvalid, JWTInvalid, JWKInvalid, JWKSInvalid, JWKSNoMatchingKey, JWKSMultipleMatchingKeys, JWKSTimeout, JWSSignatureVerificationFailed;
var init_errors = __esm({
  "node_modules/jose/dist/webapi/util/errors.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    JOSEError = class extends Error {
      static {
        __name(this, "JOSEError");
      }
      static code = "ERR_JOSE_GENERIC";
      code = "ERR_JOSE_GENERIC";
      constructor(message2, options) {
        super(message2, options), this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
      }
    };
    JWTClaimValidationFailed = class extends JOSEError {
      static {
        __name(this, "JWTClaimValidationFailed");
      }
      static code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
      code = "ERR_JWT_CLAIM_VALIDATION_FAILED";
      claim;
      reason;
      payload;
      constructor(message2, payload, claim = "unspecified", reason = "unspecified") {
        super(message2, { cause: { claim, reason, payload } }), this.claim = claim, this.reason = reason, this.payload = payload;
      }
    };
    JWTExpired = class extends JOSEError {
      static {
        __name(this, "JWTExpired");
      }
      static code = "ERR_JWT_EXPIRED";
      code = "ERR_JWT_EXPIRED";
      claim;
      reason;
      payload;
      constructor(message2, payload, claim = "unspecified", reason = "unspecified") {
        super(message2, { cause: { claim, reason, payload } }), this.claim = claim, this.reason = reason, this.payload = payload;
      }
    };
    JOSEAlgNotAllowed = class extends JOSEError {
      static {
        __name(this, "JOSEAlgNotAllowed");
      }
      static code = "ERR_JOSE_ALG_NOT_ALLOWED";
      code = "ERR_JOSE_ALG_NOT_ALLOWED";
    };
    JOSENotSupported = class extends JOSEError {
      static {
        __name(this, "JOSENotSupported");
      }
      static code = "ERR_JOSE_NOT_SUPPORTED";
      code = "ERR_JOSE_NOT_SUPPORTED";
    };
    JWEDecryptionFailed = class extends JOSEError {
      static {
        __name(this, "JWEDecryptionFailed");
      }
      static code = "ERR_JWE_DECRYPTION_FAILED";
      code = "ERR_JWE_DECRYPTION_FAILED";
      constructor(message2 = "decryption operation failed", options) {
        super(message2, options);
      }
    };
    JWEInvalid = class extends JOSEError {
      static {
        __name(this, "JWEInvalid");
      }
      static code = "ERR_JWE_INVALID";
      code = "ERR_JWE_INVALID";
    };
    JWSInvalid = class extends JOSEError {
      static {
        __name(this, "JWSInvalid");
      }
      static code = "ERR_JWS_INVALID";
      code = "ERR_JWS_INVALID";
    };
    JWTInvalid = class extends JOSEError {
      static {
        __name(this, "JWTInvalid");
      }
      static code = "ERR_JWT_INVALID";
      code = "ERR_JWT_INVALID";
    };
    JWKInvalid = class extends JOSEError {
      static {
        __name(this, "JWKInvalid");
      }
      static code = "ERR_JWK_INVALID";
      code = "ERR_JWK_INVALID";
    };
    JWKSInvalid = class extends JOSEError {
      static {
        __name(this, "JWKSInvalid");
      }
      static code = "ERR_JWKS_INVALID";
      code = "ERR_JWKS_INVALID";
    };
    JWKSNoMatchingKey = class extends JOSEError {
      static {
        __name(this, "JWKSNoMatchingKey");
      }
      static code = "ERR_JWKS_NO_MATCHING_KEY";
      code = "ERR_JWKS_NO_MATCHING_KEY";
      constructor(message2 = "no applicable key found in the JSON Web Key Set", options) {
        super(message2, options);
      }
    };
    JWKSMultipleMatchingKeys = class extends JOSEError {
      static {
        __name(this, "JWKSMultipleMatchingKeys");
      }
      [Symbol.asyncIterator] = async function* () {
      };
      static code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
      code = "ERR_JWKS_MULTIPLE_MATCHING_KEYS";
      constructor(message2 = "multiple matching keys found in the JSON Web Key Set", options) {
        super(message2, options);
      }
    };
    JWKSTimeout = class extends JOSEError {
      static {
        __name(this, "JWKSTimeout");
      }
      static code = "ERR_JWKS_TIMEOUT";
      code = "ERR_JWKS_TIMEOUT";
      constructor(message2 = "request timed out", options) {
        super(message2, options);
      }
    };
    JWSSignatureVerificationFailed = class extends JOSEError {
      static {
        __name(this, "JWSSignatureVerificationFailed");
      }
      static code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
      code = "ERR_JWS_SIGNATURE_VERIFICATION_FAILED";
      constructor(message2 = "signature verification failed", options) {
        super(message2, options);
      }
    };
  }
});

// node_modules/jose/dist/webapi/util/base64url.js
var base64url_exports = {};
__export(base64url_exports, {
  decode: () => decode,
  encode: () => encode2
});
function decode(input) {
  try {
    return decodeBase64(typeof input == "string" ? input : decoder.decode(input), true);
  } catch (cause) {
    throw new TypeError(invalid, { cause });
  }
}
function encode2(input) {
  return encodeBase64(typeof input == "string" ? encoder.encode(input) : input, true);
}
var invalid;
var init_base64url = __esm({
  "node_modules/jose/dist/webapi/util/base64url.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_buffer_utils();
    invalid = "The input to be decoded is not correctly encoded.";
    __name(decode, "decode");
    __name(encode2, "encode");
  }
});

// node_modules/jose/dist/webapi/lib/validate.js
function assertUint8Array(input, label) {
  if (!(input instanceof Uint8Array))
    throw new TypeError(`${label} must be an instance of Uint8Array`);
}
function isObject(input) {
  if (typeof input != "object" || input === null || Object.prototype.toString.call(input) !== "[object Object]")
    return false;
  const prototype = Object.getPrototypeOf(input);
  return prototype === null || Object.getPrototypeOf(prototype) === null;
}
function isJwkSet(input) {
  return isObject(input) && Array.isArray(input.keys) && Array.from(input.keys).every(isObject);
}
function isDisjoint(...headers) {
  const parameters = /* @__PURE__ */ new Set();
  for (const header of headers)
    if (header)
      for (const parameter of Object.keys(header)) {
        if (parameters.has(parameter))
          return false;
        parameters.add(parameter);
      }
  return true;
}
function assertNotSet(value, name) {
  if (value !== void 0)
    throw new TypeError(`${name} can only be called once`);
}
function decodeBase64url(value, label, ErrorClass) {
  try {
    return decode(value);
  } catch (cause) {
    throw new ErrorClass(`Failed to base64url decode the ${label}`, { cause });
  }
}
function encodeAsciiMember(value, label, ErrorClass) {
  try {
    return encode(value);
  } catch (cause) {
    throw new ErrorClass(`The ${label} is not a valid base64url string`, { cause });
  }
}
function parseJoseHeader(encodedProtectedHeader, ErrorClass, message2) {
  let parsed;
  try {
    parsed = JSON.parse(strictDecoder.decode(decode(encodedProtectedHeader)));
  } catch (cause) {
    throw new ErrorClass(message2, { cause });
  }
  if (!isObject(parsed))
    throw new ErrorClass(message2);
  return parsed;
}
function validateAlgorithms(option, algorithms) {
  if (algorithms !== void 0 && (!Array.isArray(algorithms) || algorithms.some((s) => typeof s != "string")))
    throw new TypeError(`"${option}" option must be an array of strings`);
  return algorithms === void 0 ? void 0 : new Set(algorithms);
}
function validateCritDuplicates(Err, protectedHeader) {
  const { crit } = protectedHeader ?? {};
  if (Array.isArray(crit) && new Set(crit).size !== crit.length)
    throw new Err('"crit" (Critical) Header Parameter MUST NOT contain duplicate values');
}
function validateCrit(Err, recognizedDefault, recognizedOption, protectedHeader, joseHeader) {
  if (joseHeader.crit !== void 0 && protectedHeader?.crit === void 0)
    throw new Err('"crit" (Critical) Header Parameter MUST be integrity protected');
  if (!protectedHeader || protectedHeader.crit === void 0)
    return [];
  if (!Array.isArray(protectedHeader.crit) || protectedHeader.crit.length === 0 || protectedHeader.crit.some((input) => typeof input != "string" || input.length === 0))
    throw new Err('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
  const recognized = recognizedOption === void 0 ? recognizedDefault : { __proto__: null, ...recognizedOption, ...recognizedDefault };
  for (const parameter of protectedHeader.crit) {
    if (!(parameter in recognized))
      throw new JOSENotSupported(`Extension Header Parameter "${parameter}" is not recognized`);
    if (!Object.hasOwn(joseHeader, parameter) || joseHeader[parameter] === void 0)
      throw new Err(`Extension Header Parameter "${parameter}" is missing`);
    if (recognized[parameter] && (!Object.hasOwn(protectedHeader, parameter) || protectedHeader[parameter] === void 0))
      throw new Err(`Extension Header Parameter "${parameter}" MUST be integrity protected`);
  }
  return protectedHeader.crit;
}
function validateB64(protectedHeader, extensions) {
  if (extensions.includes("b64")) {
    const b64 = protectedHeader.b64;
    if (typeof b64 != "boolean")
      throw new JWSInvalid('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
    return b64;
  }
  return true;
}
function serializeJoseHeader(Err, header) {
  let serialized, parsed;
  try {
    serialized = JSON.stringify(header), parsed = JSON.parse(serialized);
  } catch (cause) {
    throw new Err("JOSE Header is not valid JSON", { cause });
  }
  if (!isObject(parsed))
    throw new Err("JOSE Header is not a JSON object");
  return [parsed, serialized];
}
var JWS_RECOGNIZED, JWE_RECOGNIZED;
var init_validate = __esm({
  "node_modules/jose/dist/webapi/lib/validate.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_base64url();
    init_buffer_utils();
    __name(assertUint8Array, "assertUint8Array");
    __name(isObject, "isObject");
    __name(isJwkSet, "isJwkSet");
    __name(isDisjoint, "isDisjoint");
    __name(assertNotSet, "assertNotSet");
    __name(decodeBase64url, "decodeBase64url");
    __name(encodeAsciiMember, "encodeAsciiMember");
    __name(parseJoseHeader, "parseJoseHeader");
    JWS_RECOGNIZED = { __proto__: null, b64: true };
    JWE_RECOGNIZED = { __proto__: null };
    __name(validateAlgorithms, "validateAlgorithms");
    __name(validateCritDuplicates, "validateCritDuplicates");
    __name(validateCrit, "validateCrit");
    __name(validateB64, "validateB64");
    __name(serializeJoseHeader, "serializeJoseHeader");
  }
});

// node_modules/jose/dist/webapi/lib/key.js
async function prepareKey(entry, key, usage) {
  const { alg, secret } = entry, requiresPrivateKey = usage === "decrypt" || usage === "sign";
  if (secret && key instanceof Uint8Array)
    return key;
  let normalized, keyObject;
  if (isObject(key)) {
    if (normalized = normalizeJwk(key), typeof normalized.kty != "string")
      throw invalidKeyType(alg, key, secret);
    if (!(secret ? normalized.kty === "oct" && typeof normalized.k == "string" : normalized.kty !== "oct" && (requiresPrivateKey ? normalized.kty === "AKP" && typeof normalized.priv == "string" || typeof normalized.d == "string" : normalized.d === void 0 && normalized.priv === void 0)))
      throw new TypeError(secret ? 'JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present' : `JSON Web Key for this operation must be a ${requiresPrivateKey ? "private" : "public"} JWK`);
    if (jwkMatchesOp(entry, normalized, usage), normalized.kty === "oct")
      return decode(normalized.k);
    if (!Object.isFrozen(key)) {
      const { key_ops } = key;
      Array.isArray(key_ops) && Object.freeze(key_ops), Object.freeze(key);
    }
  } else {
    if (!isKeyLike(key))
      throw invalidKeyType(alg, key, secret);
    const expectedType = secret ? "secret" : requiresPrivateKey ? "private" : "public";
    if (key.type !== expectedType && (secret || ["secret", "public", "private"].includes(key.type)))
      throw new TypeError(`${tag(key)} instances must be of type "${expectedType}" for the ${alg} algorithm`);
    if (isCryptoKey(key))
      return key;
    if (keyObject = key, keyObject.type === "secret")
      return keyObject.export();
  }
  cache ||= /* @__PURE__ */ new WeakMap();
  const cacheKey = key;
  let cached = cache.get(cacheKey);
  if (cached?.[alg])
    return cached[alg];
  if (cached || cache.set(cacheKey, cached = {}), keyObject && typeof keyObject.toCryptoKey == "function") {
    const isPublic = keyObject.type === "public", crv = nist[keyObject.asymmetricKeyDetails?.namedCurve], params = entry.resolve?.({ crv, asymmetricKeyType: keyObject.asymmetricKeyType }) ?? entry.subtle;
    return cached[alg] = keyObject.toCryptoKey(params, isPublic, entry.usages[isPublic ? 0 : 1]);
  }
  return normalized ??= keyObject.export({ format: "jwk" }), normalized.alg = alg, cached[alg] = await jwkToKey(entry, normalized);
}
function assertCryptoKey(key) {
  if (!isCryptoKey(key))
    throw new Error("CryptoKey instance expected");
}
function message(msg, actual, ...types) {
  if (types.length > 2) {
    const last = types.pop();
    msg += `one of type ${types.join(", ")}, or ${last}.`;
  } else types.length === 2 ? msg += `one of type ${types[0]} or ${types[1]}.` : msg += `of type ${types[0]}.`;
  return actual == null ? msg += ` Received ${actual}` : typeof actual == "function" && actual.name ? msg += ` Received function ${actual.name}` : typeof actual == "object" && actual != null && actual.constructor?.name && (msg += ` Received an instance of ${actual.constructor.name}`), msg;
}
function invalidKeyType(alg, actual, secret) {
  const types = ["CryptoKey", "KeyObject", "JSON Web Key"];
  return secret && types.push("Uint8Array"), new TypeError(message(`Key for the ${alg} algorithm must be `, actual, ...types));
}
function checkUsage(key, usage) {
  if (usage && !key.usages.includes(usage))
    throw new TypeError(`CryptoKey does not support this operation, its usages must include ${usage}.`);
}
function checkModulusLength(alg, key) {
  const { modulusLength } = key.algorithm;
  if (typeof modulusLength != "number" || modulusLength < 2048)
    throw new TypeError(`${alg} requires key modulusLength to be 2048 bits or larger`);
}
function checkCryptoKey(key, expected, usage) {
  const algorithm = key.algorithm;
  if (algorithm.name !== expected.name)
    throw unusable(expected.name);
  if (expected.hash && algorithm.hash?.name !== expected.hash)
    throw unusable(expected.hash, "algorithm.hash");
  if (expected.namedCurve && algorithm.namedCurve !== expected.namedCurve)
    throw unusable(expected.namedCurve, "algorithm.namedCurve");
  if (expected.length !== void 0 && algorithm.length !== expected.length)
    throw unusable(expected.length, "algorithm.length");
  checkUsage(key, usage);
}
function snapshotJwk(jwk) {
  return { __proto__: null, ...jwk };
}
function normalizeJwk(jwk) {
  const normalized = snapshotJwk(jwk);
  if (normalized.ext !== void 0 && typeof normalized.ext != "boolean")
    throw new TypeError('"ext" (Extractable) Parameter must be a boolean');
  if (normalized.key_ops !== void 0) {
    const value = normalized.key_ops, keyOps = Array.isArray(value) ? [...value] : void 0;
    if (!keyOps || keyOps.some((operation) => typeof operation != "string") || new Set(keyOps).size !== keyOps.length)
      throw new TypeError('"key_ops" (Key Operations) Parameter must be an array of unique strings');
    normalized.key_ops = keyOps;
  }
  return normalized;
}
function validateExtractableOption(extractable) {
  if (extractable !== void 0 && typeof extractable != "boolean")
    throw new TypeError('"extractable" option must be a boolean');
  return extractable;
}
async function jwkToKey(entry, jwk, extractable) {
  if (!entry.kty.includes(jwk.kty))
    throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
  const algorithm = entry.resolve?.({ kty: jwk.kty, crv: jwk.crv }) ?? entry.subtle, isPrivate = !!(jwk.d || jwk.priv), keyData = { ...jwk, ext: extractable ?? jwk.ext };
  return keyData.kty !== "AKP" && delete keyData.alg, delete keyData.use, crypto.subtle.importKey("jwk", keyData, algorithm, keyData.ext ?? !isPrivate, jwk.key_ops ?? entry.usages[isPrivate ? 1 : 0]);
}
async function rawKey(key, expected, usage, extractable = false) {
  return key instanceof Uint8Array && (key = await crypto.subtle.importKey("raw", key, expected, extractable, [usage])), checkCryptoKey(key, expected, usage), key;
}
var tag, jwkMatchesOp, cache, nist, isCryptoKey, isKeyObject, isKeyLike, invalidKeyInput, unusable;
var init_key = __esm({
  "node_modules/jose/dist/webapi/lib/key.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_validate();
    init_base64url();
    init_errors();
    tag = /* @__PURE__ */ __name((key) => key[Symbol.toStringTag], "tag");
    jwkMatchesOp = /* @__PURE__ */ __name((entry, key, usage) => {
      const { alg } = entry;
      if (key.use !== void 0) {
        const expected = usage === "sign" || usage === "verify" ? "sig" : "enc";
        if (key.use !== expected)
          throw new TypeError(`Invalid key for this operation, its "use" must be "${expected}" when present`);
      }
      if (key.kty === "AKP" && key.alg === void 0)
        throw new TypeError('missing "alg" (Algorithm) Parameter value');
      if (key.alg !== void 0 && key.alg !== alg)
        throw new TypeError(`Invalid key for this operation, its "alg" must be "${alg}" when present`);
      if (Array.isArray(key.key_ops)) {
        const expectedKeyOp = usage === "encrypt" || usage === "decrypt" ? entry.ops?.[usage === "encrypt" ? 0 : 1] : usage;
        if (expectedKeyOp && !key.key_ops.includes(expectedKeyOp))
          throw new TypeError(`Invalid key for this operation, its "key_ops" must include "${expectedKeyOp}" when present`);
      }
    }, "jwkMatchesOp");
    __name(prepareKey, "prepareKey");
    nist = {
      __proto__: null,
      prime256v1: "P-256",
      secp384r1: "P-384",
      secp521r1: "P-521"
    };
    __name(assertCryptoKey, "assertCryptoKey");
    isCryptoKey = /* @__PURE__ */ __name((key) => {
      if (key?.[Symbol.toStringTag] === "CryptoKey")
        return true;
      try {
        return key instanceof CryptoKey;
      } catch {
        return false;
      }
    }, "isCryptoKey");
    isKeyObject = /* @__PURE__ */ __name((key) => key?.[Symbol.toStringTag] === "KeyObject", "isKeyObject");
    isKeyLike = /* @__PURE__ */ __name((key) => isCryptoKey(key) || isKeyObject(key), "isKeyLike");
    __name(message, "message");
    invalidKeyInput = /* @__PURE__ */ __name((actual, ...types) => message("Key must be ", actual, ...types), "invalidKeyInput");
    __name(invalidKeyType, "invalidKeyType");
    unusable = /* @__PURE__ */ __name((name, prop = "algorithm.name") => new TypeError(`CryptoKey does not support this operation, its ${prop} must be ${name}`), "unusable");
    __name(checkUsage, "checkUsage");
    __name(checkModulusLength, "checkModulusLength");
    __name(checkCryptoKey, "checkCryptoKey");
    __name(snapshotJwk, "snapshotJwk");
    __name(normalizeJwk, "normalizeJwk");
    __name(validateExtractableOption, "validateExtractableOption");
    __name(jwkToKey, "jwkToKey");
    __name(rawKey, "rawKey");
  }
});

// node_modules/jose/dist/webapi/lib/content_encryption.js
function checkCekLength(cek, expected) {
  const actual = cek.byteLength << 3;
  if (actual !== expected)
    throw new JWEInvalid(`Invalid Content Encryption Key length. Expected ${expected} bits, got ${actual} bits`);
}
function checkIvLength(enc, iv) {
  if (iv.length << 3 !== enc.ivBits)
    throw new JWEInvalid("Invalid Initialization Vector length");
}
async function cbcKeySetup(enc, cek, usage) {
  if (!(cek instanceof Uint8Array))
    throw new TypeError(invalidKeyInput(cek, "Uint8Array"));
  const keyLengthBits = enc.cekBits >> 1, encKey = await crypto.subtle.importKey("raw", cek.subarray(keyLengthBits >> 3), "AES-CBC", false, [usage]), macKey = await crypto.subtle.importKey("raw", cek.subarray(0, keyLengthBits >> 3), {
    hash: `SHA-${keyLengthBits << 1}`,
    name: "HMAC"
  }, false, ["sign"]);
  return [encKey, macKey, keyLengthBits];
}
async function cbcHmacTag(macKey, macData, keyLengthBits) {
  return new Uint8Array((await crypto.subtle.sign("HMAC", macKey, macData)).slice(0, keyLengthBits >> 3));
}
async function cbcEncrypt(enc, plaintext, cek, iv, aad) {
  const [encKey, macKey, keyLengthBits] = await cbcKeySetup(enc, cek, "encrypt"), ciphertext = new Uint8Array(await crypto.subtle.encrypt({
    iv,
    name: "AES-CBC"
  }, encKey, plaintext)), al = uint64be(aad.length * 8), macData = concat(aad, iv, ciphertext, al), tag2 = await cbcHmacTag(macKey, macData, keyLengthBits);
  return { ciphertext, tag: tag2, iv };
}
async function timingSafeEqual(a, b) {
  const algorithm = { name: "HMAC", hash: "SHA-256" }, key = await crypto.subtle.generateKey(algorithm, false, ["sign", "verify"]), aHmac = await crypto.subtle.sign(algorithm, key, a);
  return crypto.subtle.verify(algorithm, key, aHmac, b);
}
async function cbcDecrypt(enc, cek, ciphertext, iv, tag2, aad) {
  const [encKey, macKey, keyLengthBits] = await cbcKeySetup(enc, cek, "decrypt"), al = uint64be(aad.length * 8), macData = concat(aad, iv, ciphertext, al), expectedTag = await cbcHmacTag(macKey, macData, keyLengthBits);
  try {
    if (await timingSafeEqual(tag2, expectedTag))
      return new Uint8Array(await crypto.subtle.decrypt({ iv, name: "AES-CBC" }, encKey, ciphertext));
  } catch {
  }
  throw new JWEDecryptionFailed();
}
async function encrypt(enc, plaintext, cek, iv, aad) {
  if (!isCryptoKey(cek) && !(cek instanceof Uint8Array))
    throw new TypeError(invalidKeyInput(cek, "CryptoKey", "KeyObject", "Uint8Array", "JSON Web Key"));
  if (iv ? checkIvLength(enc, iv) : iv = generateIv(enc), cek instanceof Uint8Array && checkCekLength(cek, enc.cekBits), enc.cbc)
    return cbcEncrypt(enc, plaintext, cek, iv, aad);
  const encKey = await rawKey(cek, enc.subtle, "encrypt"), encrypted = new Uint8Array(await crypto.subtle.encrypt({
    additionalData: aad,
    iv,
    name: "AES-GCM",
    tagLength: 128
  }, encKey, plaintext));
  return { ciphertext: encrypted.subarray(0, -16), tag: encrypted.subarray(-16), iv };
}
async function decrypt(enc, cek, ciphertext, iv, tag2, aad) {
  if (!isCryptoKey(cek) && !(cek instanceof Uint8Array))
    throw new TypeError(invalidKeyInput(cek, "CryptoKey", "KeyObject", "Uint8Array", "JSON Web Key"));
  if (!iv)
    throw new JWEInvalid("JWE Initialization Vector missing");
  if (!tag2)
    throw new JWEInvalid("JWE Authentication Tag missing");
  if (!enc.cbc && tag2.length !== 16)
    throw new JWEInvalid("Invalid Authentication Tag length");
  if (checkIvLength(enc, iv), cek instanceof Uint8Array && checkCekLength(cek, enc.cekBits), enc.cbc)
    return cbcDecrypt(enc, cek, ciphertext, iv, tag2, aad);
  const encKey = await rawKey(cek, enc.subtle, "decrypt");
  try {
    return new Uint8Array(await crypto.subtle.decrypt({
      additionalData: aad,
      iv,
      name: "AES-GCM",
      tagLength: 128
    }, encKey, concat(ciphertext, tag2)));
  } catch {
    throw new JWEDecryptionFailed();
  }
}
var generateCek, generateIv;
var init_content_encryption = __esm({
  "node_modules/jose/dist/webapi/lib/content_encryption.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_buffer_utils();
    init_key();
    init_errors();
    generateCek = /* @__PURE__ */ __name((enc) => crypto.getRandomValues(new Uint8Array(enc.cekBits >> 3)), "generateCek");
    __name(checkCekLength, "checkCekLength");
    generateIv = /* @__PURE__ */ __name((enc) => crypto.getRandomValues(new Uint8Array(enc.ivBits >> 3)), "generateIv");
    __name(checkIvLength, "checkIvLength");
    __name(cbcKeySetup, "cbcKeySetup");
    __name(cbcHmacTag, "cbcHmacTag");
    __name(cbcEncrypt, "cbcEncrypt");
    __name(timingSafeEqual, "timingSafeEqual");
    __name(cbcDecrypt, "cbcDecrypt");
    __name(encrypt, "encrypt");
    __name(decrypt, "decrypt");
  }
});

// node_modules/jose/dist/webapi/lib/key_descriptor.js
function table3(entries) {
  const out = { __proto__: null };
  for (const alg in entries)
    out[alg] = { ...entries[alg], alg };
  return out;
}
var init_key_descriptor = __esm({
  "node_modules/jose/dist/webapi/lib/key_descriptor.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    __name(table3, "table");
  }
});

// node_modules/jose/dist/webapi/lib/jwe_algorithms.js
function rsaes(bits) {
  return {
    kty: ["RSA"],
    mode: "key-encryption",
    subtle: { name: "RSA-OAEP", hash: `SHA-${bits}` },
    usages: wrap,
    ops: ["wrapKey", "unwrapKey"]
  };
}
function ecdh(mode) {
  return {
    kty: ["EC", "OKP"],
    rawKeyFormats: ["raw"],
    mode,
    subtle: { name: "ECDH" },
    resolve: /* @__PURE__ */ __name(({ kty, crv, asymmetricKeyType }) => {
      if (crv === "X25519" || asymmetricKeyType === "x25519")
        return { name: "X25519" };
      if (kty === "OKP")
        throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
      return { name: "ECDH", namedCurve: crv };
    }, "resolve"),
    usages: derive,
    ops: [void 0, "deriveBits"]
  };
}
function aeskw(bits, gcm = false) {
  return {
    kty: ["oct"],
    mode: "key-wrapping",
    secret: true,
    subtle: { name: gcm ? "AES-GCM" : "AES-KW", length: bits },
    usages: none,
    ops: gcm ? ["encrypt", "decrypt"] : ["wrapKey", "unwrapKey"]
  };
}
function pbes2() {
  return {
    kty: ["oct"],
    mode: "key-wrapping",
    secret: true,
    subtle: { name: "PBKDF2" },
    usages: none,
    ops: ["deriveBits", "deriveBits"]
  };
}
function contentEncryption(bits, cbc = false) {
  return {
    kty: ["oct"],
    secret: true,
    subtle: { name: cbc ? "AES-CBC" : "AES-GCM", length: bits },
    usages: none,
    ops: contentOps,
    cekBits: bits,
    ivBits: cbc ? 128 : 96,
    cbc
  };
}
function unsupported(parameter, name) {
  throw new JOSENotSupported(`Invalid or unsupported "${parameter}" (JWE ${name}) header value`);
}
function jweAlgorithm(alg) {
  return (typeof alg == "string" ? JWE[alg] : void 0) ?? unsupported("alg", "Algorithm");
}
function isJWECEKTransport(algorithm) {
  return algorithm.mode === "key-wrapping" || algorithm.mode === "key-encryption" || algorithm.mode === "key-agreement-with-key-wrapping";
}
function jweEncryption(enc) {
  return (typeof enc == "string" ? ENC[enc] : void 0) ?? unsupported("enc", "Encryption Algorithm");
}
var wrap, derive, none, JWE, contentOps, ENC;
var init_jwe_algorithms = __esm({
  "node_modules/jose/dist/webapi/lib/jwe_algorithms.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_key_descriptor();
    wrap = [
      ["encrypt", "wrapKey"],
      ["decrypt", "unwrapKey"]
    ];
    derive = [[], ["deriveBits"]];
    none = [[], []];
    __name(rsaes, "rsaes");
    __name(ecdh, "ecdh");
    __name(aeskw, "aeskw");
    __name(pbes2, "pbes2");
    JWE = table3({
      dir: {
        kty: ["oct"],
        mode: "direct-encryption",
        secret: true,
        subtle: { name: "AES-GCM" },
        usages: none,
        ops: ["encrypt", "decrypt"]
      },
      "RSA-OAEP": rsaes(1),
      "RSA-OAEP-256": rsaes(256),
      "RSA-OAEP-384": rsaes(384),
      "RSA-OAEP-512": rsaes(512),
      "ECDH-ES": ecdh("direct-key-agreement"),
      "ECDH-ES+A128KW": ecdh("key-agreement-with-key-wrapping"),
      "ECDH-ES+A192KW": ecdh("key-agreement-with-key-wrapping"),
      "ECDH-ES+A256KW": ecdh("key-agreement-with-key-wrapping"),
      A128KW: aeskw(128),
      A192KW: aeskw(192),
      A256KW: aeskw(256),
      A128GCMKW: aeskw(128, true),
      A192GCMKW: aeskw(192, true),
      A256GCMKW: aeskw(256, true),
      "PBES2-HS256+A128KW": pbes2(),
      "PBES2-HS384+A192KW": pbes2(),
      "PBES2-HS512+A256KW": pbes2()
    });
    contentOps = ["encrypt", "decrypt"];
    __name(contentEncryption, "contentEncryption");
    ENC = table3({
      A128GCM: contentEncryption(128),
      A192GCM: contentEncryption(192),
      A256GCM: contentEncryption(256),
      "A128CBC-HS256": contentEncryption(256, true),
      "A192CBC-HS384": contentEncryption(384, true),
      "A256CBC-HS512": contentEncryption(512, true)
    });
    __name(unsupported, "unsupported");
    __name(jweAlgorithm, "jweAlgorithm");
    __name(isJWECEKTransport, "isJWECEKTransport");
    __name(jweEncryption, "jweEncryption");
  }
});

// node_modules/jose/dist/webapi/lib/key_management.js
function checkEcdhCryptoKey(key, usage) {
  if (key.algorithm.name !== "ECDH" && key.algorithm.name !== "X25519")
    throw new TypeError("CryptoKey does not support this operation, its algorithm.name must be ECDH or X25519");
  checkUsage(key, usage);
}
async function aeskwWrap(alg, key, cek) {
  const cryptoKey = await rawKey(key, jweAlgorithm(alg).subtle, "wrapKey", true), cryptoKeyCek = await crypto.subtle.importKey("raw", cek, { hash: "SHA-256", name: "HMAC" }, true, ["sign"]);
  return new Uint8Array(await crypto.subtle.wrapKey("raw", cryptoKeyCek, cryptoKey, "AES-KW"));
}
async function aeskwUnwrap(alg, key, encryptedKey) {
  const cryptoKey = await rawKey(key, jweAlgorithm(alg).subtle, "unwrapKey", true), cryptoKeyCek = await crypto.subtle.unwrapKey("raw", encryptedKey, cryptoKey, "AES-KW", { hash: "SHA-256", name: "HMAC" }, true, ["sign"]);
  return new Uint8Array(await crypto.subtle.exportKey("raw", cryptoKeyCek));
}
function checkRsaKey(alg, key, usage) {
  checkCryptoKey(key, jweAlgorithm(alg).subtle, usage), checkModulusLength(alg, key);
}
async function deriveKey(p2s, alg, p2c, key) {
  if (!(p2s instanceof Uint8Array) || p2s.length < 8)
    throw new JWEInvalid("PBES2 Salt Input must be 8 or more octets");
  if (!Number.isSafeInteger(p2c) || Math.sign(p2c) !== 1)
    throw new JWEInvalid("PBES2 Count Input must be a positive integer");
  const salt = concat(encode(alg), Uint8Array.of(0), p2s), keyLengthBits = parseInt(alg.slice(13, 16), 10), subtleAlg = {
    hash: `SHA-${alg.slice(8, 11)}`,
    iterations: p2c,
    name: "PBKDF2",
    salt
  }, cryptoKey = await rawKey(key, jweAlgorithm(alg).subtle, "deriveBits");
  return new Uint8Array(await crypto.subtle.deriveBits(subtleAlg, cryptoKey, keyLengthBits));
}
function lengthAndInput(input) {
  return concat(uint32be(input.length), input);
}
async function concatKdf(Z, keyDataLength, OtherInfo) {
  const dkLen = keyDataLength >> 3, hashLen = 32, reps = Math.ceil(dkLen / hashLen), dk = new Uint8Array(reps * hashLen);
  for (let i = 1; i <= reps; i++) {
    const hashResult = await digest("SHA-256", concat(uint32be(i), Z, OtherInfo));
    dk.set(hashResult, (i - 1) * hashLen);
  }
  return dk.slice(0, dkLen);
}
async function ecdhesDeriveKey(publicKey, privateKey, algorithmId, keyDataLength, apu = new Uint8Array(), apv = new Uint8Array()) {
  checkEcdhCryptoKey(publicKey), checkEcdhCryptoKey(privateKey, "deriveBits");
  const otherInfo = concat(lengthAndInput(encode(algorithmId)), lengthAndInput(apu), lengthAndInput(apv), uint32be(keyDataLength)), Z = new Uint8Array(await crypto.subtle.deriveBits({
    name: publicKey.algorithm.name,
    public: publicKey
  }, privateKey, publicKey.algorithm.name === "X25519" ? 256 : Math.ceil(parseInt(publicKey.algorithm.namedCurve.slice(-3), 10) / 8) << 3));
  return concatKdf(Z, keyDataLength, otherInfo);
}
function assertEcdhKey(key) {
  assertCryptoKey(key);
  const curve = key.algorithm.namedCurve;
  if (curve !== "P-256" && curve !== "P-384" && curve !== "P-521" && key.algorithm.name !== "X25519")
    throw new JOSENotSupported("ECDH with the provided key is not allowed or not supported by your javascript runtime");
}
function partyInfo(joseHeader, name) {
  const value = joseHeader[name];
  if (value !== void 0) {
    if (typeof value != "string")
      throw new JWEInvalid(`JOSE Header "${name}" (Agreement Party${name === "apu" ? "U" : "V"}Info) invalid`);
    return decodeBase64url(value, name, JWEInvalid);
  }
}
function checkPartyInfo(apu, apv) {
  if (!(apu === void 0 || apv === void 0 || apu.byteLength !== apv.byteLength)) {
    for (let i = 0; i < apu.byteLength; i++)
      if (apu[i] !== apv[i])
        return;
    throw new JWEInvalid('JOSE Header "apu" and "apv" values must be distinct');
  }
}
function assertEncryptedKey(encryptedKey) {
  if (encryptedKey === void 0)
    throw new JWEInvalid("JWE Encrypted Key missing");
}
function assertNoEncryptedKey(encryptedKey) {
  if (encryptedKey !== void 0)
    throw new JWEInvalid("Encountered unexpected JWE Encrypted Key");
}
function validateMaxPBES2Count(value) {
  if (value !== void 0 && value !== 1 / 0 && (!Number.isSafeInteger(value) || value < 1))
    throw new TypeError("maxPBES2Count must be a positive safe integer or Infinity");
}
async function decryptKeyManagement(entry, enc, key, encryptedKey, joseHeader, maxPBES2Count) {
  const { alg } = entry, mode = entry.mode;
  if (mode === "direct-encryption")
    return assertNoEncryptedKey(encryptedKey), key;
  const direct = mode === "direct-key-agreement";
  switch (direct ? assertNoEncryptedKey(encryptedKey) : assertEncryptedKey(encryptedKey), entry.subtle.name) {
    case "ECDH": {
      const { epk } = joseHeader;
      if (!isObject(epk) || ["d", "k", "p", "q", "dp", "dq", "qi", "oth", "priv"].some((parameter) => Object.hasOwn(epk, parameter)))
        throw new JWEInvalid('JOSE Header "epk" (Ephemeral Public Key) missing or invalid');
      assertEcdhKey(key);
      const ephemeralPublicKey = await jwkToKey(entry, epk), partyUInfo = partyInfo(joseHeader, "apu"), partyVInfo = partyInfo(joseHeader, "apv");
      checkPartyInfo(partyUInfo, partyVInfo);
      const derivedKey = await ecdhesDeriveKey(ephemeralPublicKey, key, direct ? enc.alg : alg, direct ? enc.cekBits : parseInt(alg.slice(-5, -2), 10), partyUInfo, partyVInfo);
      if (direct)
        return derivedKey;
      key = derivedKey;
      break;
    }
    case "RSA-OAEP":
      return assertCryptoKey(key), checkRsaKey(alg, key, "decrypt"), new Uint8Array(await crypto.subtle.decrypt("RSA-OAEP", key, encryptedKey));
    case "PBKDF2": {
      if (typeof joseHeader.p2c != "number")
        throw new JWEInvalid('JOSE Header "p2c" (PBES2 Count) missing or invalid');
      const p2cLimit = maxPBES2Count ?? 1e4;
      if (joseHeader.p2c > p2cLimit)
        throw new JWEInvalid('JOSE Header "p2c" (PBES2 Count) out is of acceptable bounds');
      if (typeof joseHeader.p2s != "string")
        throw new JWEInvalid('JOSE Header "p2s" (PBES2 Salt) missing or invalid');
      const p2s = decodeBase64url(joseHeader.p2s, "p2s", JWEInvalid);
      key = await deriveKey(p2s, alg, joseHeader.p2c, key);
      break;
    }
    case "AES-GCM": {
      if (typeof joseHeader.iv != "string")
        throw new JWEInvalid('JOSE Header "iv" (Initialization Vector) missing or invalid');
      if (typeof joseHeader.tag != "string")
        throw new JWEInvalid('JOSE Header "tag" (Authentication Tag) missing or invalid');
      const iv = decodeBase64url(joseHeader.iv, "iv", JWEInvalid), tag2 = decodeBase64url(joseHeader.tag, "tag", JWEInvalid);
      if (iv.byteLength !== 12)
        throw new JWEInvalid("Invalid Initialization Vector length");
      if (tag2.byteLength !== 16)
        throw new JWEInvalid("Invalid Authentication Tag length");
      return decrypt(jweEncryption(alg.slice(0, -2)), key, encryptedKey, iv, tag2, new Uint8Array());
    }
  }
  return aeskwUnwrap(alg.slice(-6), key, encryptedKey);
}
async function encryptKeyManagement(entry, enc, inputKey, joseHeader, providedCek, providedParameters = {}) {
  const { alg, mode } = entry, transport = isJWECEKTransport(entry);
  if (providedCek !== void 0 && !transport)
    throw new TypeError(`setContentEncryptionKey cannot be called with JWE "alg" (Algorithm) Header ${alg}`);
  let key = await prepareKey(mode === "direct-encryption" ? enc : entry, inputKey, "encrypt");
  if (mode === "direct-encryption")
    return [key, void 0, void 0];
  const cek = transport ? providedCek ?? generateCek(enc) : void 0;
  cek && checkCekLength(cek, enc.cekBits);
  let encryptedKey, parameters;
  switch (entry.subtle.name) {
    case "ECDH": {
      assertEcdhKey(key);
      const { apu: providedApu, apv: providedApv } = providedParameters;
      providedApu !== void 0 && assertUint8Array(providedApu, '"apu"'), providedApv !== void 0 && assertUint8Array(providedApv, '"apv"');
      const apu = providedApu ?? partyInfo(joseHeader, "apu"), apv = providedApv ?? partyInfo(joseHeader, "apv");
      checkPartyInfo(apu, apv);
      let ephemeralPrivateKey;
      providedParameters.epk !== void 0 ? ephemeralPrivateKey = await prepareKey(entry, providedParameters.epk, "decrypt") : ephemeralPrivateKey = (await crypto.subtle.generateKey(key.algorithm, true, ["deriveBits"])).privateKey;
      const subtle = crypto.subtle;
      let exportableEpk = ephemeralPrivateKey;
      if (!exportableEpk.extractable) {
        if (typeof subtle.getPublicKey != "function")
          throw new TypeError('CryptoKey for "epk" must be extractable');
        exportableEpk = await subtle.getPublicKey(ephemeralPrivateKey, []);
      }
      const { x, y, crv, kty } = await subtle.exportKey("jwk", exportableEpk), direct = mode === "direct-key-agreement", derivedKey = await ecdhesDeriveKey(key, ephemeralPrivateKey, direct ? enc.alg : alg, direct ? enc.cekBits : parseInt(alg.slice(-5, -2), 10), apu, apv), epk = { x, crv, kty };
      if (kty === "EC" && (epk.y = y), parameters = { epk }, providedApu !== void 0 && (parameters.apu = encode2(providedApu)), providedApv !== void 0 && (parameters.apv = encode2(providedApv)), direct)
        return [derivedKey, void 0, parameters];
      key = derivedKey;
      break;
    }
    case "RSA-OAEP": {
      assertCryptoKey(key), checkRsaKey(alg, key, "encrypt"), encryptedKey = new Uint8Array(await crypto.subtle.encrypt("RSA-OAEP", key, cek));
      break;
    }
    case "PBKDF2": {
      const { p2c = 2048, p2s = crypto.getRandomValues(new Uint8Array(16)) } = providedParameters;
      key = await deriveKey(p2s, alg, p2c, key), parameters = { p2c, p2s: encode2(p2s) };
      break;
    }
    case "AES-GCM": {
      const iv = providedParameters.iv === void 0 ? crypto.getRandomValues(new Uint8Array(12)) : providedParameters.iv;
      if (!(iv instanceof Uint8Array))
        throw new TypeError('"iv" must be an instance of Uint8Array');
      const wrapped = await encrypt(jweEncryption(alg.slice(0, -2)), cek, key, iv, new Uint8Array());
      encryptedKey = wrapped.ciphertext, parameters = { iv: encode2(wrapped.iv), tag: encode2(wrapped.tag) };
    }
  }
  if (encryptedKey ??= await aeskwWrap(alg.slice(-6), key, cek), !(encryptedKey instanceof Uint8Array) || !encryptedKey.byteLength)
    throw new TypeError("JWE key management algorithm did not produce an Encrypted Key");
  return [cek, encryptedKey, parameters];
}
var init_key_management = __esm({
  "node_modules/jose/dist/webapi/lib/key_management.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_base64url();
    init_key();
    init_jwe_algorithms();
    init_errors();
    init_validate();
    init_buffer_utils();
    init_content_encryption();
    __name(checkEcdhCryptoKey, "checkEcdhCryptoKey");
    __name(aeskwWrap, "aeskwWrap");
    __name(aeskwUnwrap, "aeskwUnwrap");
    __name(checkRsaKey, "checkRsaKey");
    __name(deriveKey, "deriveKey");
    __name(lengthAndInput, "lengthAndInput");
    __name(concatKdf, "concatKdf");
    __name(ecdhesDeriveKey, "ecdhesDeriveKey");
    __name(assertEcdhKey, "assertEcdhKey");
    __name(partyInfo, "partyInfo");
    __name(checkPartyInfo, "checkPartyInfo");
    __name(assertEncryptedKey, "assertEncryptedKey");
    __name(assertNoEncryptedKey, "assertNoEncryptedKey");
    __name(validateMaxPBES2Count, "validateMaxPBES2Count");
    __name(decryptKeyManagement, "decryptKeyManagement");
    __name(encryptKeyManagement, "encryptKeyManagement");
  }
});

// node_modules/jose/dist/webapi/lib/deflate.js
function validateZip(joseHeader, protectedHeader) {
  if (joseHeader.zip !== void 0 && joseHeader.zip !== "DEF")
    throw new JOSENotSupported('Unsupported JWE "zip" (Compression Algorithm) Header Parameter value.');
  if (joseHeader.zip !== void 0 && !protectedHeader?.zip)
    throw new JWEInvalid('JWE "zip" (Compression Algorithm) Header Parameter MUST be in a protected header.');
}
function supported(name) {
  if (typeof globalThis[name] > "u")
    throw new JOSENotSupported(`JWE "zip" (Compression Algorithm) Header Parameter requires the ${name} API.`);
}
async function transform(stream, input, maxLength = 1 / 0) {
  const writer = stream.writable.getWriter();
  writer.write(input).catch(() => {
  }), writer.close().catch(() => {
  });
  const chunks = [];
  let length = 0;
  const reader = stream.readable.getReader();
  for (; ; ) {
    const { value, done } = await reader.read();
    if (done)
      break;
    if (chunks.push(value), length += value.byteLength, maxLength !== 1 / 0 && length > maxLength)
      throw await reader.cancel().catch(() => {
      }), new JWEInvalid("Decompressed plaintext exceeded the configured limit");
  }
  return concat(...chunks);
}
async function compress(input) {
  return supported("CompressionStream"), transform(new CompressionStream("deflate-raw"), input);
}
async function decompress(input, maxLength) {
  return supported("DecompressionStream"), transform(new DecompressionStream("deflate-raw"), input, maxLength);
}
var init_deflate = __esm({
  "node_modules/jose/dist/webapi/lib/deflate.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_buffer_utils();
    __name(validateZip, "validateZip");
    __name(supported, "supported");
    __name(transform, "transform");
    __name(compress, "compress");
    __name(decompress, "decompress");
  }
});

// node_modules/jose/dist/webapi/lib/jwe_decrypt.js
function snapshotSharedJWE(jwe) {
  const { aad, ciphertext, iv, protected: encodedProtected, tag: tag2, unprotected } = jwe;
  if (iv !== void 0 && (typeof iv != "string" || !iv))
    throw new JWEInvalid("JWE Initialization Vector incorrect type");
  if (typeof ciphertext != "string")
    throw new JWEInvalid("JWE Ciphertext missing or incorrect type");
  if (tag2 !== void 0 && (typeof tag2 != "string" || !tag2))
    throw new JWEInvalid("JWE Authentication Tag incorrect type");
  if (encodedProtected !== void 0 && typeof encodedProtected != "string")
    throw new JWEInvalid("JWE Protected Header incorrect type");
  if (aad !== void 0 && (typeof aad != "string" || !aad))
    throw new JWEInvalid("JWE AAD incorrect type");
  if (unprotected !== void 0 && !isObject(unprotected))
    throw new JWEInvalid("JWE Shared Unprotected Header incorrect type");
  return {
    aad,
    ciphertext,
    iv,
    protected: encodedProtected,
    tag: tag2,
    unprotected: unprotected === void 0 ? void 0 : { ...unprotected }
  };
}
function snapshotRecipientJWE(recipient) {
  let header, headerAlg;
  try {
    const { header: inputHeader } = recipient;
    if (isObject(inputHeader)) {
      headerAlg = inputHeader.alg;
      const parameters = Object.keys(inputHeader);
      parameters.includes("alg") || (headerAlg = void 0), header = Object.fromEntries(parameters.map((parameter) => [
        parameter,
        parameter === "alg" ? headerAlg : inputHeader[parameter]
      ]));
    } else
      header = inputHeader;
    const { encrypted_key: encryptedKey } = recipient;
    return [{ encrypted_key: encryptedKey, header }, headerAlg];
  } catch (error3) {
    return [void 0, headerAlg, error3];
  }
}
function checkRecipient(jwe) {
  const { encrypted_key: encryptedKey, header } = jwe;
  if (encryptedKey !== void 0 && typeof encryptedKey != "string")
    throw new JWEInvalid("JWE Encrypted Key incorrect type");
  if (header !== void 0 && !isObject(header))
    throw new JWEInvalid("JWE Per-Recipient Unprotected Header incorrect type");
  if (jwe.protected === void 0 && header === void 0 && jwe.unprotected === void 0)
    throw new JWEInvalid("JOSE Header missing");
}
function shareJWE(jwe) {
  const { protected: encodedProtected, ciphertext, iv, tag: tag2, aad } = jwe;
  let protectedHeader;
  return encodedProtected !== void 0 && (protectedHeader = parseJoseHeader(encodedProtected, JWEInvalid, "JWE Protected Header is invalid")), [
    protectedHeader,
    decodeBase64url(ciphertext, "ciphertext", JWEInvalid),
    iv !== void 0 ? decodeBase64url(iv, "iv", JWEInvalid) : void 0,
    tag2 !== void 0 ? decodeBase64url(tag2, "tag", JWEInvalid) : void 0,
    encodeAsciiMember((encodedProtected ?? "") + (aad !== void 0 ? `.${aad}` : ""), "aad", JWEInvalid)
  ];
}
function prepareDecrypt(options) {
  const keyManagementAlgorithms = options && validateAlgorithms("keyManagementAlgorithms", options.keyManagementAlgorithms), contentEncryptionAlgorithms = options && validateAlgorithms("contentEncryptionAlgorithms", options.contentEncryptionAlgorithms), { crit, maxPBES2Count, maxDecompressedLength } = options ?? {};
  validateMaxPBES2Count(maxPBES2Count);
  const decompressionLimit = maxDecompressedLength ?? 25e4;
  if (decompressionLimit !== 0 && decompressionLimit !== 1 / 0 && (!Number.isSafeInteger(decompressionLimit) || decompressionLimit < 1))
    throw new TypeError("maxDecompressedLength must be 0, a positive safe integer, or Infinity");
  return [
    keyManagementAlgorithms,
    contentEncryptionAlgorithms,
    crit,
    maxPBES2Count,
    maxDecompressedLength
  ];
}
async function decryptJWE(jwe, shared, key, token = shareJWE(jwe)) {
  const [protectedHeader, ciphertext, iv, tag2, additionalAuthenticatedData] = token, { header, unprotected, aad } = jwe;
  let joseHeader;
  if (header !== void 0 || unprotected !== void 0) {
    if (!isDisjoint(protectedHeader, header, unprotected))
      throw new JWEInvalid("JWE Protected, JWE Unprotected Header, and JWE Per-Recipient Unprotected Header Parameter names must be disjoint");
    joseHeader = { ...protectedHeader, ...header, ...unprotected };
  } else
    joseHeader = protectedHeader ?? {};
  const [keyManagementAlgorithms, contentEncryptionAlgorithms, crit, maxPBES2Count, maxDecompressedLength] = shared, { encrypted_key: encodedKey } = jwe;
  validateCrit(JWEInvalid, JWE_RECOGNIZED, crit, protectedHeader, joseHeader), validateZip(joseHeader, protectedHeader);
  const { alg, enc } = joseHeader;
  if (typeof alg != "string" || !alg)
    throw new JWEInvalid("missing JWE Algorithm (alg) in JWE Header");
  const selected = JWE[alg];
  if (encodedKey === "" && (!selected || !isJWECEKTransport(selected)))
    throw new JWEInvalid("JWE Encrypted Key incorrect type");
  const integrated = selected?.mode === "integrated-encryption";
  if (!integrated && (typeof enc != "string" || !enc))
    throw new JWEInvalid("missing JWE Encryption Algorithm (enc) in JWE Header");
  if (keyManagementAlgorithms && !keyManagementAlgorithms.has(alg) || !keyManagementAlgorithms && alg.startsWith("PBES2"))
    throw new JOSEAlgNotAllowed('"alg" (Algorithm) Header Parameter value not allowed');
  let encEntry;
  if (integrated) {
    if (enc !== void 0)
      throw new JWEInvalid('JWE "enc" (Encryption Algorithm) Header Parameter must not be present for integrated encryption');
    if (iv?.byteLength)
      throw new JWEInvalid("JWE Initialization Vector must be empty for integrated encryption");
    if (tag2?.byteLength)
      throw new JWEInvalid("JWE Authentication Tag must be empty for integrated encryption");
  } else {
    if (contentEncryptionAlgorithms && !contentEncryptionAlgorithms.has(enc))
      throw new JOSEAlgNotAllowed('"enc" (Encryption Algorithm) Header Parameter value not allowed');
    encEntry = jweEncryption(enc);
  }
  let encryptedKey;
  if (encodedKey !== void 0)
    try {
      encryptedKey = decodeBase64url(encodedKey, "encrypted_key", JWEInvalid);
    } catch (error3) {
      if (!selected || !isJWECEKTransport(selected))
        throw error3;
      encryptedKey = new Uint8Array();
    }
  let resolvedKey = false;
  typeof key == "function" && (key = await key(structuredClone(protectedHeader), structuredClone(jwe)), resolvedKey = true);
  const algEntry = selected ?? jweAlgorithm(alg);
  isJWECEKTransport(algEntry) && encryptedKey === void 0 && (encryptedKey = new Uint8Array());
  const k = await prepareKey(algEntry.mode === "direct-encryption" ? encEntry : algEntry, key, "decrypt");
  let plaintext;
  if (algEntry.mode === "integrated-encryption")
    plaintext = await algEntry.decrypt(k, encryptedKey, ciphertext, additionalAuthenticatedData, protectedHeader, joseHeader);
  else {
    const encryption = encEntry;
    let cek;
    try {
      cek = await decryptKeyManagement(algEntry, encryption, k, encryptedKey, joseHeader, maxPBES2Count), isJWECEKTransport(algEntry) && cek instanceof Uint8Array && cek.byteLength << 3 !== encryption.cekBits && (cek = generateCek(encryption));
    } catch (err) {
      if (err instanceof TypeError || err instanceof JWEInvalid || err instanceof JOSENotSupported)
        throw err;
      cek = generateCek(encryption);
    }
    plaintext = await decrypt(encryption, cek, ciphertext, iv, tag2, additionalAuthenticatedData);
  }
  if (joseHeader.zip === "DEF") {
    const decompressionLimit = maxDecompressedLength ?? 25e4;
    if (decompressionLimit === 0)
      throw new JOSENotSupported('JWE "zip" (Compression Algorithm) Header Parameter is not supported.');
    plaintext = await decompress(plaintext, decompressionLimit).catch((cause) => {
      throw cause instanceof JWEInvalid || cause instanceof JOSENotSupported ? cause : new JWEInvalid("Failed to decompress plaintext", { cause });
    });
  }
  return {
    plaintext,
    ...protectedHeader && { protectedHeader },
    ...aad !== void 0 && {
      additionalAuthenticatedData: decodeBase64url(aad, "aad", JWEInvalid)
    },
    ...unprotected && { sharedUnprotectedHeader: unprotected },
    ...header && { unprotectedHeader: header },
    ...resolvedKey && { key: k }
  };
}
async function decryptCompact(jwe, shared, key) {
  if (jwe instanceof Uint8Array && (jwe = decoder.decode(jwe)), typeof jwe != "string")
    throw new JWEInvalid("Compact JWE must be a string or Uint8Array");
  const { 0: protectedHeader, 1: encryptedKey, 2: iv, 3: ciphertext, 4: tag2, length } = jwe.split(".");
  if (length !== 5)
    throw new JWEInvalid("Invalid Compact JWE");
  return decryptJWE({
    ciphertext,
    iv: iv || void 0,
    protected: protectedHeader,
    tag: tag2 || void 0,
    encrypted_key: encryptedKey || void 0
  }, shared, key);
}
var init_jwe_decrypt = __esm({
  "node_modules/jose/dist/webapi/lib/jwe_decrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_content_encryption();
    init_validate();
    init_errors();
    init_key_management();
    init_buffer_utils();
    init_key();
    init_jwe_algorithms();
    init_deflate();
    __name(snapshotSharedJWE, "snapshotSharedJWE");
    __name(snapshotRecipientJWE, "snapshotRecipientJWE");
    __name(checkRecipient, "checkRecipient");
    __name(shareJWE, "shareJWE");
    __name(prepareDecrypt, "prepareDecrypt");
    __name(decryptJWE, "decryptJWE");
    __name(decryptCompact, "decryptCompact");
  }
});

// node_modules/jose/dist/webapi/jwe/compact/decrypt.js
async function compactDecrypt(jwe, key, options) {
  return decryptCompact(jwe, prepareDecrypt(options), key);
}
var init_decrypt = __esm({
  "node_modules/jose/dist/webapi/jwe/compact/decrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jwe_decrypt();
    __name(compactDecrypt, "compactDecrypt");
  }
});

// node_modules/jose/dist/webapi/jwe/flattened/decrypt.js
async function flattenedDecrypt(jwe, key, options) {
  if (!isObject(jwe))
    throw new JWEInvalid("Flattened JWE must be an object");
  const shared = snapshotSharedJWE(jwe), [recipient, , error3] = snapshotRecipientJWE(jwe);
  if (!recipient)
    throw error3;
  const snapshot = { ...shared, ...recipient };
  return checkRecipient(snapshot), decryptJWE(snapshot, prepareDecrypt(options), key);
}
var init_decrypt2 = __esm({
  "node_modules/jose/dist/webapi/jwe/flattened/decrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_validate();
    init_jwe_decrypt();
    __name(flattenedDecrypt, "flattenedDecrypt");
  }
});

// node_modules/jose/dist/webapi/jwe/general/decrypt.js
async function generalDecrypt(jwe, key, options) {
  if (!isObject(jwe))
    throw new JWEInvalid("General JWE must be an object");
  const inputRecipients = jwe.recipients;
  if (!Array.isArray(inputRecipients))
    throw new JWEInvalid("JWE Recipients missing or incorrect type");
  const recipients = Array.from(inputRecipients);
  if (!recipients.every(isObject))
    throw new JWEInvalid("JWE Recipients missing or incorrect type");
  if (!recipients.length)
    throw new JWEInvalid("JWE Recipients has no members");
  const shared = prepareDecrypt(options);
  let sharedJwe, token;
  try {
    sharedJwe = snapshotSharedJWE(jwe), token = shareJWE(sharedJwe);
  } catch {
    throw new JWEDecryptionFailed();
  }
  const recipientSnapshots = recipients.map((recipient) => snapshotRecipientJWE(recipient));
  if (recipients.length > 1)
    for (const [, headerAlg] of recipientSnapshots) {
      const alg = token[0]?.alg ?? headerAlg ?? sharedJwe.unprotected?.alg, algEntry = typeof alg == "string" ? JWE[alg] : void 0;
      if (algEntry && !isJWECEKTransport(algEntry))
        throw new JWEInvalid(`"${alg}" alg may only have a single recipient`);
    }
  for (const [recipient] of recipientSnapshots)
    if (recipient)
      try {
        const flattened = { ...sharedJwe, ...recipient };
        return checkRecipient(flattened), await decryptJWE(flattened, shared, key, token);
      } catch {
      }
  throw new JWEDecryptionFailed();
}
var init_decrypt3 = __esm({
  "node_modules/jose/dist/webapi/jwe/general/decrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jwe_decrypt();
    init_errors();
    init_validate();
    init_jwe_algorithms();
    __name(generalDecrypt, "generalDecrypt");
  }
});

// node_modules/jose/dist/webapi/lib/jwe_encrypt.js
function checkDisjoint(protectedHeader, unprotectedHeader, sharedUnprotectedHeader) {
  if (!isDisjoint(protectedHeader, unprotectedHeader, sharedUnprotectedHeader))
    throw new JWEInvalid("JWE Protected, JWE Shared Unprotected and JWE Per-Recipient Header Parameter names must be disjoint");
}
function checkEncryptHeaders(input, options, sharedHeadersNormalized = false) {
  if (!input[1] && !input[2] && !input[3])
    throw new JWEInvalid("either setProtectedHeader, setUnprotectedHeader, or sharedUnprotectedHeader must be called before #encrypt()");
  options !== void 0 && (input[8] = options?.crit);
  let [, protectedHeader, unprotectedHeader, sharedUnprotectedHeader, aad, cek, iv, keyManagementParameters, crit] = input;
  if (aad !== void 0 && assertUint8Array(aad, "JWE Additional Authenticated Data"), cek !== void 0 && assertUint8Array(cek, "JWE Content Encryption Key"), iv !== void 0 && assertUint8Array(iv, "JWE Initialization Vector"), !sharedHeadersNormalized && protectedHeader !== void 0 && (protectedHeader = serializeJoseHeader(JWEInvalid, protectedHeader)[0], input[1] = protectedHeader), unprotectedHeader !== void 0 && (unprotectedHeader = serializeJoseHeader(JWEInvalid, unprotectedHeader)[0], input[2] = unprotectedHeader), !sharedHeadersNormalized && sharedUnprotectedHeader !== void 0 && (sharedUnprotectedHeader = serializeJoseHeader(JWEInvalid, sharedUnprotectedHeader)[0], input[3] = sharedUnprotectedHeader), keyManagementParameters !== void 0 && !isObject(keyManagementParameters))
    throw new TypeError("JWE Key Management Parameters must be an object");
  checkDisjoint(protectedHeader, unprotectedHeader, sharedUnprotectedHeader);
  const joseHeader = {
    ...protectedHeader,
    ...unprotectedHeader,
    ...sharedUnprotectedHeader
  };
  validateCritDuplicates(JWEInvalid, protectedHeader), validateCrit(JWEInvalid, JWE_RECOGNIZED, crit, protectedHeader, joseHeader), validateZip(joseHeader, protectedHeader);
  const { alg, enc } = joseHeader;
  if (typeof alg != "string" || !alg)
    throw new JWEInvalid('JWE "alg" (Algorithm) Header Parameter missing or invalid');
  const algEntry = JWE[alg];
  if (algEntry?.mode === "integrated-encryption") {
    if (enc !== void 0)
      throw new JWEInvalid('JWE "enc" (Encryption Algorithm) Header Parameter must not be present for integrated encryption');
    if (cek !== void 0)
      throw new TypeError(`setContentEncryptionKey cannot be called with JWE "alg" (Algorithm) Header ${alg}`);
    if (iv !== void 0)
      throw new TypeError(`setInitializationVector cannot be called with JWE "alg" (Algorithm) Header ${alg}`);
    return [joseHeader, void 0, algEntry];
  }
  if (typeof enc != "string" || !enc)
    throw new JWEInvalid('JWE "enc" (Encryption Algorithm) Header Parameter missing or invalid');
  return [joseHeader, jweEncryption(enc), algEntry];
}
async function encryptJWE(input, checked, key) {
  const [joseHeader, encEntry, selected] = checked, [inputPlaintext, inputProtectedHeader, inputUnprotectedHeader, sharedUnprotectedHeader, aad, providedCek, inputIv, keyManagementParameters, , unprotectedParameters] = input;
  let protectedHeader = inputProtectedHeader, unprotectedHeader = inputUnprotectedHeader;
  const algEntry = selected ?? jweAlgorithm(joseHeader.alg);
  let encryptedKey, parameters, cek;
  algEntry.mode === "integrated-encryption" ? cek = await prepareKey(algEntry, key, "encrypt") : [cek, encryptedKey, parameters] = await encryptKeyManagement(algEntry, encEntry, key, joseHeader, providedCek, keyManagementParameters), parameters && (unprotectedParameters ? unprotectedHeader = unprotectedHeader ? { ...unprotectedHeader, ...parameters } : parameters : protectedHeader = protectedHeader ? { ...protectedHeader, ...parameters } : parameters, checkDisjoint(protectedHeader, unprotectedHeader, sharedUnprotectedHeader));
  const encodedProtectedHeader = protectedHeader ? encode2(JSON.stringify(protectedHeader)) : "", encodedAad = aad?.byteLength ? encode2(aad) : void 0, additionalAuthenticatedData = encode(encodedAad ? `${encodedProtectedHeader}.${encodedAad}` : encodedProtectedHeader);
  let plaintext = inputPlaintext;
  joseHeader.zip === "DEF" && (plaintext = await compress(plaintext).catch((cause) => {
    throw cause instanceof JOSENotSupported ? cause : new JWEInvalid("Failed to compress plaintext", { cause });
  }));
  let ciphertext, tag2, iv;
  algEntry.mode === "integrated-encryption" ? [encryptedKey, ciphertext] = await algEntry.encrypt(cek, plaintext, additionalAuthenticatedData, protectedHeader, joseHeader, keyManagementParameters) : { ciphertext, tag: tag2, iv } = await encrypt(encEntry, plaintext, cek, inputIv, additionalAuthenticatedData);
  const jwe = {
    ciphertext: encode2(ciphertext)
  };
  return iv && (jwe.iv = encode2(iv)), tag2 && (jwe.tag = encode2(tag2)), encryptedKey?.byteLength && (jwe.encrypted_key = encode2(encryptedKey)), encodedAad && (jwe.aad = encodedAad), protectedHeader && (jwe.protected = encodedProtectedHeader), sharedUnprotectedHeader && (jwe.unprotected = sharedUnprotectedHeader), unprotectedHeader && (jwe.header = unprotectedHeader), jwe;
}
async function createJWE(input, key, options) {
  return encryptJWE(input, checkEncryptHeaders(input, options), key);
}
function compactJWE(jwe) {
  return [jwe.protected, jwe.encrypted_key, jwe.iv, jwe.ciphertext, jwe.tag].join(".");
}
var init_jwe_encrypt = __esm({
  "node_modules/jose/dist/webapi/lib/jwe_encrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_base64url();
    init_content_encryption();
    init_key_management();
    init_errors();
    init_validate();
    init_buffer_utils();
    init_key();
    init_jwe_algorithms();
    init_deflate();
    __name(checkDisjoint, "checkDisjoint");
    __name(checkEncryptHeaders, "checkEncryptHeaders");
    __name(encryptJWE, "encryptJWE");
    __name(createJWE, "createJWE");
    __name(compactJWE, "compactJWE");
  }
});

// node_modules/jose/dist/webapi/jwe/general/encrypt.js
var IndividualRecipient, GeneralEncrypt;
var init_encrypt = __esm({
  "node_modules/jose/dist/webapi/jwe/general/encrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_validate();
    init_errors();
    init_content_encryption();
    init_base64url();
    init_jwe_encrypt();
    init_key_management();
    init_jwe_algorithms();
    IndividualRecipient = class {
      static {
        __name(this, "IndividualRecipient");
      }
      #parent;
      state;
      constructor(enc, key, crit) {
        this.#parent = enc, this.state = [void 0, void 0, key, crit];
      }
      setUnprotectedHeader(unprotectedHeader) {
        return assertNotSet(this.state[0], "setUnprotectedHeader"), this.state[0] = unprotectedHeader, this;
      }
      setKeyManagementParameters(parameters) {
        return assertNotSet(this.state[1], "setKeyManagementParameters"), this.state[1] = parameters, this;
      }
      addRecipient(...args) {
        return this.#parent.addRecipient(...args);
      }
      encrypt(...args) {
        return this.#parent.encrypt(...args);
      }
      done() {
        return this.#parent;
      }
    };
    GeneralEncrypt = class {
      static {
        __name(this, "GeneralEncrypt");
      }
      #plaintext;
      #recipients = [];
      #protectedHeader;
      #sharedUnprotectedHeader;
      #aad;
      constructor(plaintext) {
        this.#plaintext = plaintext;
      }
      addRecipient(key, options) {
        const recipient = new IndividualRecipient(this, key, options?.crit);
        return this.#recipients.push(recipient), recipient;
      }
      setProtectedHeader(protectedHeader) {
        return assertNotSet(this.#protectedHeader, "setProtectedHeader"), this.#protectedHeader = protectedHeader, this;
      }
      setSharedUnprotectedHeader(sharedUnprotectedHeader) {
        return assertNotSet(this.#sharedUnprotectedHeader, "setSharedUnprotectedHeader"), this.#sharedUnprotectedHeader = sharedUnprotectedHeader, this;
      }
      setAdditionalAuthenticatedData(aad) {
        return this.#aad = aad, this;
      }
      async encrypt() {
        if (!this.#recipients.length)
          throw new JWEInvalid("at least one recipient must be added");
        assertUint8Array(this.#plaintext, "plaintext");
        const multiple = this.#recipients.length > 1;
        let enc, protectedHeader = this.#protectedHeader, sharedUnprotectedHeader = this.#sharedUnprotectedHeader;
        const recipients = [];
        for (const recipient of this.#recipients) {
          const [unprotectedHeader, keyManagementParameters, key, crit] = recipient.state, input = [
            this.#plaintext,
            protectedHeader,
            unprotectedHeader,
            sharedUnprotectedHeader,
            this.#aad,
            void 0,
            void 0,
            keyManagementParameters,
            crit,
            multiple
          ], headers = checkEncryptHeaders(input, void 0, recipients.length > 0);
          recipients.length || (protectedHeader = input[1], sharedUnprotectedHeader = input[3]), recipients.push([input, headers, key]);
          const [{ alg, enc: recipientEnc }, , algEntry] = headers;
          if (multiple && algEntry && !isJWECEKTransport(algEntry))
            throw new JWEInvalid(`"${alg}" alg may only have a single recipient`);
          if (!enc)
            enc = recipientEnc;
          else if (enc !== recipientEnc)
            throw new JWEInvalid('JWE "enc" (Encryption Algorithm) Header Parameter must be the same for all recipients');
        }
        for (const [, headers] of recipients)
          headers[2] ??= jweAlgorithm(headers[0].alg);
        const [firstInput, firstHeaders, firstKey] = recipients[0], cek = multiple ? generateCek(firstHeaders[1]) : void 0;
        firstInput[5] = cek;
        const { encrypted_key, header, ...shared } = await encryptJWE(firstInput, firstHeaders, firstKey), jwe = {
          ...shared,
          recipients: [{}]
        };
        encrypted_key && (jwe.recipients[0].encrypted_key = encrypted_key), header && (jwe.recipients[0].header = header);
        for (let i = 1; i < recipients.length; i++) {
          const [input, [joseHeader, encEntry, algEntry], key] = recipients[i], unprotectedHeader = input[2], [, encryptedKey, parameters] = await encryptKeyManagement(algEntry, encEntry, key, joseHeader, cek, input[7]), target = {
            encrypted_key: encode2(encryptedKey)
          };
          if (unprotectedHeader || parameters) {
            const header2 = { ...unprotectedHeader, ...parameters };
            parameters && checkDisjoint(input[1], header2, input[3]), target.header = header2;
          }
          jwe.recipients.push(target);
        }
        return jwe;
      }
    };
  }
});

// node_modules/jose/dist/webapi/lib/jws_algorithms.js
function hmac(bits) {
  const subtle = { name: "HMAC", hash: `SHA-${bits}` };
  return { kty: ["oct"], secret: true, subtle, signing: subtle, usages: sig };
}
function rsa(bits, saltLength) {
  const subtle = { name: saltLength ? "RSA-PSS" : "RSASSA-PKCS1-v1_5", hash: `SHA-${bits}` };
  return {
    kty: ["RSA"],
    subtle,
    signing: saltLength ? { ...subtle, saltLength } : subtle,
    usages: sig,
    minRsaBits: 2048
  };
}
function ecdsa(crv, bits) {
  return {
    kty: ["EC"],
    crv,
    rawKeyFormats: ["raw"],
    subtle: { name: "ECDSA", namedCurve: crv },
    signing: { name: "ECDSA", hash: `SHA-${bits}` },
    usages: sig
  };
}
function eddsa() {
  const subtle = { name: "Ed25519" };
  return {
    kty: ["OKP"],
    crv: "Ed25519",
    rawKeyFormats: ["raw"],
    subtle,
    signing: subtle,
    usages: sig
  };
}
function mldsa(parameterSet) {
  const subtle = { name: `ML-DSA-${parameterSet}` };
  return {
    kty: ["AKP"],
    rawKeyFormats: ["raw-public", "raw-seed"],
    subtle,
    signing: subtle,
    usages: sig
  };
}
function jwsAlgorithm(alg) {
  const entry = typeof alg == "string" ? JWS[alg] : void 0;
  if (!entry)
    throw new JOSENotSupported(`alg ${alg} is not supported either by JOSE or your javascript runtime`);
  return entry;
}
var sig, JWS;
var init_jws_algorithms = __esm({
  "node_modules/jose/dist/webapi/lib/jws_algorithms.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_key_descriptor();
    sig = [["verify"], ["sign"]];
    __name(hmac, "hmac");
    __name(rsa, "rsa");
    __name(ecdsa, "ecdsa");
    __name(eddsa, "eddsa");
    __name(mldsa, "mldsa");
    JWS = table3({
      HS256: hmac(256),
      HS384: hmac(384),
      HS512: hmac(512),
      RS256: rsa(256),
      RS384: rsa(384),
      RS512: rsa(512),
      PS256: rsa(256, 32),
      PS384: rsa(384, 48),
      PS512: rsa(512, 64),
      ES256: ecdsa("P-256", 256),
      ES384: ecdsa("P-384", 384),
      ES512: ecdsa("P-521", 512),
      EdDSA: eddsa(),
      Ed25519: eddsa(),
      "ML-DSA-44": mldsa(44),
      "ML-DSA-65": mldsa(65),
      "ML-DSA-87": mldsa(87)
    });
    __name(jwsAlgorithm, "jwsAlgorithm");
  }
});

// node_modules/jose/dist/webapi/lib/jws_verify.js
function snapshotJws(jws, sharedPayload) {
  const encodedProtectedHeader = jws.protected, inputHeader = jws.header, header = isObject(inputHeader) ? { ...inputHeader } : inputHeader;
  let payload = sharedPayload ? sharedPayload[0] : jws.payload;
  !sharedPayload && payload instanceof Uint8Array && (payload = new Uint8Array(payload));
  const signature = jws.signature, snapshot = { payload, signature };
  if (encodedProtectedHeader !== void 0 && (snapshot.protected = encodedProtectedHeader), inputHeader !== void 0 && (snapshot.header = header), encodedProtectedHeader === void 0 && header === void 0)
    throw new JWSInvalid('Flattened JWS must have either of the "protected" or "header" members');
  if (encodedProtectedHeader !== void 0 && typeof encodedProtectedHeader != "string")
    throw new JWSInvalid("JWS Protected Header incorrect type");
  if (payload === void 0)
    throw new JWSInvalid("JWS Payload missing");
  if (typeof signature != "string")
    throw new JWSInvalid("JWS Signature missing or incorrect type");
  if (header !== void 0 && !isObject(header))
    throw new JWSInvalid("JWS Unprotected Header incorrect type");
  return snapshot;
}
function prepareVerify(options) {
  return [options && validateAlgorithms("algorithms", options.algorithms), options?.crit];
}
function parseProtectedHeader(encodedProtectedHeader) {
  return encodedProtectedHeader === void 0 ? {} : parseJoseHeader(encodedProtectedHeader, JWSInvalid, "JWS Protected Header is invalid");
}
function encodeJsonUnencodedPayload(payload) {
  const invalid2 = /[\p{Cs}\p{Cn}]/u.exec(payload)?.[0];
  if (invalid2 !== void 0)
    throw new JWSInvalid(/\p{Cs}/u.test(invalid2) ? "JWS Payload must be a well-formed Unicode string" : "JWS Payload must not contain unassigned Unicode code points");
  return encoder.encode(payload);
}
function encodeCompactUnencodedPayload(payload) {
  try {
    return encode(payload);
  } catch (cause) {
    throw new JWSInvalid("JWS Compact Serialization payload must use only ASCII characters", {
      cause
    });
  }
}
async function verifySignature(jws, shared, key, encodeUnencodedPayload, parsedProtected) {
  const { protected: encodedProtectedHeader, header, payload: inputPayload } = jws, protectedHeader = parsedProtected ?? parseProtectedHeader(encodedProtectedHeader);
  if (!isDisjoint(protectedHeader, header))
    throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
  const joseHeader = { ...protectedHeader, ...header }, b64 = validateB64(protectedHeader, validateCrit(JWSInvalid, JWS_RECOGNIZED, shared[1], protectedHeader, joseHeader)), { alg } = joseHeader;
  if (typeof alg != "string" || !alg)
    throw new JWSInvalid('JWS "alg" (Algorithm) Header Parameter missing or invalid');
  if (shared[0] && !shared[0].has(alg))
    throw new JOSEAlgNotAllowed('"alg" (Algorithm) Header Parameter value not allowed');
  if (b64) {
    if (typeof inputPayload != "string")
      throw new JWSInvalid("JWS Payload must be a string");
  } else if (typeof inputPayload != "string" && !(inputPayload instanceof Uint8Array))
    throw new JWSInvalid("JWS Payload must be a string or an Uint8Array instance");
  const signingPayload = b64 || typeof inputPayload != "string" ? inputPayload : encodeUnencodedPayload(inputPayload);
  let resolvedKey = false;
  typeof key == "function" && (key = await key(structuredClone(protectedHeader), structuredClone(jws)), resolvedKey = true);
  const entry = jwsAlgorithm(alg), signingInput = concat(encodedProtectedHeader !== void 0 ? encode(encodedProtectedHeader) : new Uint8Array(), encode("."), typeof signingPayload == "string" ? shared[2] ??= encodeAsciiMember(signingPayload, "payload", JWSInvalid) : signingPayload), signature = decodeBase64url(jws.signature, "signature", JWSInvalid), verificationKey = await prepareKey(entry, key, "verify"), cryptoKey = await rawKey(verificationKey, entry.subtle, "verify");
  entry.minRsaBits && checkModulusLength(entry.alg, cryptoKey);
  let verified = false;
  try {
    verified = await crypto.subtle.verify(entry.signing, cryptoKey, signature, signingInput);
  } catch (cause) {
    throw new JWSSignatureVerificationFailed(void 0, { cause });
  }
  if (!verified)
    throw new JWSSignatureVerificationFailed();
  const result = { payload: typeof signingPayload == "string" ? decodeBase64url(signingPayload, "payload", JWSInvalid) : signingPayload };
  return encodedProtectedHeader !== void 0 && (result.protectedHeader = protectedHeader), header !== void 0 && (result.unprotectedHeader = header), resolvedKey ? [{ ...result, key: verificationKey }, b64] : [result, b64];
}
async function verifyCompact(jws, shared, key) {
  if (jws instanceof Uint8Array && (jws = decoder.decode(jws)), typeof jws != "string")
    throw new JWSInvalid("Compact JWS must be a string or Uint8Array");
  const { 0: protectedHeader, 1: payload, 2: signature, length } = jws.split(".");
  if (length !== 3)
    throw new JWSInvalid("Invalid Compact JWS");
  return verifySignature({ payload, protected: protectedHeader, signature }, shared, key, encodeCompactUnencodedPayload);
}
var init_jws_verify = __esm({
  "node_modules/jose/dist/webapi/lib/jws_verify.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jws_algorithms();
    init_errors();
    init_buffer_utils();
    init_validate();
    init_key();
    __name(snapshotJws, "snapshotJws");
    __name(prepareVerify, "prepareVerify");
    __name(parseProtectedHeader, "parseProtectedHeader");
    __name(encodeJsonUnencodedPayload, "encodeJsonUnencodedPayload");
    __name(encodeCompactUnencodedPayload, "encodeCompactUnencodedPayload");
    __name(verifySignature, "verifySignature");
    __name(verifyCompact, "verifyCompact");
  }
});

// node_modules/jose/dist/webapi/jws/compact/verify.js
async function compactVerify(jws, key, options) {
  const [result] = await verifyCompact(jws, prepareVerify(options), key);
  return result;
}
var init_verify = __esm({
  "node_modules/jose/dist/webapi/jws/compact/verify.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jws_verify();
    __name(compactVerify, "compactVerify");
  }
});

// node_modules/jose/dist/webapi/jws/flattened/verify.js
async function flattenedVerify(jws, key, options) {
  if (!isObject(jws))
    throw new JWSInvalid("Flattened JWS must be an object");
  const snapshot = snapshotJws(jws), [result] = await verifySignature(snapshot, prepareVerify(options), key, encodeJsonUnencodedPayload);
  return result;
}
var init_verify2 = __esm({
  "node_modules/jose/dist/webapi/jws/flattened/verify.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_validate();
    init_jws_verify();
    __name(flattenedVerify, "flattenedVerify");
  }
});

// node_modules/jose/dist/webapi/jws/general/verify.js
function snapshotSignature(signature, payload) {
  try {
    const jws = snapshotJws(signature, [payload]), protectedHeader = parseProtectedHeader(jws.protected), { b64, crit } = protectedHeader;
    return [
      jws,
      protectedHeader,
      Array.isArray(crit) && crit.includes("b64") ? typeof b64 == "boolean" ? b64 ? 1 : 2 : 0 : 1
    ];
  } catch {
    return;
  }
}
async function generalVerify(jws, key, options) {
  if (!isObject(jws))
    throw new JWSInvalid("General JWS must be an object");
  const { signatures, payload: inputPayload } = jws;
  if (!Array.isArray(signatures))
    throw new JWSInvalid("JWS Signatures missing or incorrect type");
  const signatureEntries = Array.from(signatures);
  if (!signatureEntries.every(isObject))
    throw new JWSInvalid("JWS Signatures missing or incorrect type");
  if (inputPayload === void 0)
    throw new JWSSignatureVerificationFailed();
  const shared = prepareVerify(options), payload = inputPayload instanceof Uint8Array ? new Uint8Array(inputPayload) : inputPayload, candidates = signatureEntries.map((signature) => snapshotSignature(signature, payload)).filter((candidate) => candidate !== void 0);
  let payloadEncodings = 0;
  for (const [, , payloadEncoding] of candidates)
    if (payloadEncodings |= payloadEncoding, payloadEncodings === 3)
      throw new JWSInvalid("inconsistent use of JWS Unencoded Payload (RFC7797)");
  for (const candidate of candidates)
    try {
      const [result] = await verifySignature(candidate[0], shared, key, encodeJsonUnencodedPayload, candidate[1]);
      return result;
    } catch {
    }
  throw new JWSSignatureVerificationFailed();
}
var init_verify3 = __esm({
  "node_modules/jose/dist/webapi/jws/general/verify.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jws_verify();
    init_errors();
    init_validate();
    __name(snapshotSignature, "snapshotSignature");
    __name(generalVerify, "generalVerify");
  }
});

// node_modules/jose/dist/webapi/lib/jwt_claims_set.js
function invalidDuration() {
  throw new TypeError("Invalid time period format");
}
function secs(str) {
  typeof str != "string" && invalidDuration();
  const matched = REGEX.exec(str);
  (!matched || matched[4] && matched[1]) && invalidDuration();
  const value = parseFloat(matched[2]), durationSeconds = Math.round(value * multipliers[matched[3][0].toLowerCase()]);
  return Number.isFinite(durationSeconds) || invalidDuration(), matched[1] === "-" || matched[4]?.toLowerCase() === "ago" ? -durationSeconds : durationSeconds;
}
function validateInput(label, input) {
  if (!Number.isFinite(input))
    throw new TypeError(`Invalid ${label} input`);
  return input;
}
function validateStringClaim(claim, value) {
  if (typeof value != "string")
    throw new TypeError(`"${claim}" claim must be a string`);
}
function validateAudienceClaim(value) {
  if (typeof value != "string" && (!Array.isArray(value) || Array.from(value).some((member) => typeof member != "string")))
    throw new TypeError('"aud" claim must be a string or an array of strings');
}
function numericDate(value, label) {
  return typeof value == "number" ? validateInput(label, value) : value instanceof Date ? validateInput(label, epoch(value)) : epoch(/* @__PURE__ */ new Date()) + secs(value);
}
function validateNumericDate(claimsSet, claim, required = false) {
  const value = claimsSet[claim];
  if (!(value === void 0 && !required)) {
    if (typeof value != "number")
      throw new JWTClaimValidationFailed(`"${claim}" claim must be a number`, claimsSet, claim, "invalid");
    return value;
  }
}
function unexpectedClaim(claimsSet, claim) {
  throw new JWTClaimValidationFailed(`unexpected "${claim}" claim value`, claimsSet, claim, checkFailed);
}
function validateClaimsSet(protectedHeader, claimsSetBytes, options = {}) {
  let claimsSet;
  try {
    claimsSet = JSON.parse(strictDecoder.decode(claimsSetBytes));
  } catch (cause) {
    throw new JWTInvalid("JWT Claims Set must be a top-level JSON object", { cause });
  }
  if (!isObject(claimsSet))
    throw new JWTInvalid("JWT Claims Set must be a top-level JSON object");
  const { typ } = options;
  if (typ !== void 0 && (typeof protectedHeader.typ != "string" || normalizeTyp(protectedHeader.typ) !== normalizeTyp(typ)))
    throw new JWTClaimValidationFailed('unexpected "typ" JWT header value', claimsSet, "typ", checkFailed);
  const { requiredClaims = [], issuer, subject, audience, maxTokenAge } = options, presenceCheck = [...requiredClaims];
  maxTokenAge !== void 0 && presenceCheck.push("iat"), audience !== void 0 && presenceCheck.push("aud"), subject !== void 0 && presenceCheck.push("sub"), issuer !== void 0 && presenceCheck.push("iss");
  for (const claim of new Set(presenceCheck.reverse()))
    if (!Object.hasOwn(claimsSet, claim))
      throw new JWTClaimValidationFailed(`missing required "${claim}" claim`, claimsSet, claim, "missing");
  issuer !== void 0 && !(Array.isArray(issuer) ? issuer : [issuer]).includes(claimsSet.iss) && unexpectedClaim(claimsSet, "iss"), subject !== void 0 && claimsSet.sub !== subject && unexpectedClaim(claimsSet, "sub"), audience !== void 0 && !checkAudiencePresence(claimsSet.aud, audience) && unexpectedClaim(claimsSet, "aud");
  const { clockTolerance } = options;
  let tolerance = 0;
  if (typeof clockTolerance == "string")
    tolerance = secs(clockTolerance);
  else if (clockTolerance !== void 0) {
    if (typeof clockTolerance != "number")
      throw new TypeError("Invalid clockTolerance option type");
    tolerance = clockTolerance;
  }
  if (validateInput("clockTolerance option", tolerance), tolerance < 0)
    throw new TypeError("Invalid clockTolerance option input");
  const { currentDate } = options, now = validateInput("currentDate option", epoch(currentDate === void 0 ? /* @__PURE__ */ new Date() : currentDate)), iat = validateNumericDate(claimsSet, "iat", maxTokenAge !== void 0), nbf = validateNumericDate(claimsSet, "nbf");
  if (nbf !== void 0 && nbf > now + tolerance)
    throw new JWTClaimValidationFailed('"nbf" claim timestamp check failed', claimsSet, "nbf", checkFailed);
  const exp = validateNumericDate(claimsSet, "exp");
  if (exp !== void 0 && exp <= now - tolerance)
    throw new JWTExpired('"exp" claim timestamp check failed', claimsSet, "exp", checkFailed);
  if (maxTokenAge !== void 0) {
    const age = now - iat, max = validateInput("maxTokenAge option", typeof maxTokenAge == "number" ? maxTokenAge : secs(maxTokenAge));
    if (max < 0)
      throw new TypeError("Invalid maxTokenAge option input");
    if (age - tolerance > max)
      throw new JWTExpired('"iat" claim timestamp check failed (too far in the past)', claimsSet, "iat", checkFailed);
    if (age < -tolerance)
      throw new JWTClaimValidationFailed('"iat" claim timestamp check failed (it should be in the past)', claimsSet, "iat", checkFailed);
  }
  return claimsSet;
}
function producerClaimsSet(producer) {
  return producerClaimsSets.get(producer);
}
function jwtClaimsSetBytes(producer) {
  const claimsSet = producerClaimsSet(producer);
  for (const claim of ["iat", "nbf", "exp"]) {
    const value = claimsSet[claim];
    if (typeof value == "number" && !Number.isFinite(value))
      throw new TypeError(`"${claim}" claim must be a finite number`);
  }
  return encoder.encode(JSON.stringify(claimsSet));
}
function jwtClaim(producer, claim) {
  return producerClaimsSet(producer)[claim];
}
var epoch, multipliers, REGEX, checkFailed, normalizeTyp, checkAudiencePresence, producerClaimsSets, JWTClaimsBuilder;
var init_jwt_claims_set = __esm({
  "node_modules/jose/dist/webapi/lib/jwt_claims_set.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_buffer_utils();
    init_validate();
    epoch = /* @__PURE__ */ __name((date) => Math.floor(date.getTime() / 1e3), "epoch");
    multipliers = {
      s: 1,
      m: 60,
      h: 3600,
      d: 86400,
      w: 604800,
      y: 31557600
    };
    REGEX = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
    checkFailed = "check_failed";
    __name(invalidDuration, "invalidDuration");
    __name(secs, "secs");
    __name(validateInput, "validateInput");
    __name(validateStringClaim, "validateStringClaim");
    __name(validateAudienceClaim, "validateAudienceClaim");
    __name(numericDate, "numericDate");
    normalizeTyp = /* @__PURE__ */ __name((value) => {
      const normalized = value.toLowerCase();
      return value.includes("/") ? normalized : `application/${normalized}`;
    }, "normalizeTyp");
    checkAudiencePresence = /* @__PURE__ */ __name((audPayload, audOption) => {
      if (typeof audOption == "string")
        audOption = [audOption];
      else if (!Array.isArray(audOption))
        return false;
      return typeof audPayload == "string" ? audOption.includes(audPayload) : Array.isArray(audPayload) ? audOption.some((aud) => typeof aud == "string" && audPayload.includes(aud)) : false;
    }, "checkAudiencePresence");
    __name(validateNumericDate, "validateNumericDate");
    __name(unexpectedClaim, "unexpectedClaim");
    __name(validateClaimsSet, "validateClaimsSet");
    __name(producerClaimsSet, "producerClaimsSet");
    __name(jwtClaimsSetBytes, "jwtClaimsSetBytes");
    __name(jwtClaim, "jwtClaim");
    JWTClaimsBuilder = class {
      static {
        __name(this, "JWTClaimsBuilder");
      }
      constructor(claimsSet = {}) {
        if (!isObject(claimsSet))
          throw new TypeError("JWT Claims Set MUST be an object");
        (producerClaimsSets ||= /* @__PURE__ */ new WeakMap()).set(this, structuredClone(claimsSet));
      }
      setIssuer(value) {
        return validateStringClaim("iss", value), producerClaimsSet(this).iss = value, this;
      }
      setSubject(value) {
        return validateStringClaim("sub", value), producerClaimsSet(this).sub = value, this;
      }
      setAudience(value) {
        return validateAudienceClaim(value), producerClaimsSet(this).aud = value, this;
      }
      setJti(value) {
        return validateStringClaim("jti", value), producerClaimsSet(this).jti = value, this;
      }
      setNotBefore(value) {
        return producerClaimsSet(this).nbf = numericDate(value, "setNotBefore"), this;
      }
      setExpirationTime(value) {
        return producerClaimsSet(this).exp = numericDate(value, "setExpirationTime"), this;
      }
      setIssuedAt(value) {
        const claimsSet = producerClaimsSet(this);
        return value === void 0 ? claimsSet.iat = epoch(/* @__PURE__ */ new Date()) : typeof value == "string" ? claimsSet.iat = validateInput("setIssuedAt", epoch(/* @__PURE__ */ new Date()) + secs(value)) : claimsSet.iat = numericDate(value, "setIssuedAt"), this;
      }
    };
  }
});

// node_modules/jose/dist/webapi/jwt/verify.js
async function jwtVerify(jwt, key, options) {
  const [verified, b64] = await verifyCompact(jwt, prepareVerify(options), key);
  if (!b64)
    throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
  const payload = validateClaimsSet(verified.protectedHeader, verified.payload, options);
  return { ...verified, payload };
}
var init_verify4 = __esm({
  "node_modules/jose/dist/webapi/jwt/verify.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jws_verify();
    init_jwt_claims_set();
    init_errors();
    __name(jwtVerify, "jwtVerify");
  }
});

// node_modules/jose/dist/webapi/jwt/decrypt.js
async function jwtDecrypt(jwt, key, options) {
  const { plaintext, ...result } = await decryptCompact(jwt, prepareDecrypt(options), key), { protectedHeader } = result, payload = validateClaimsSet(protectedHeader, plaintext, options);
  for (const claim of ["iss", "sub", "aud"])
    if (protectedHeader[claim] !== void 0 && (claim === "aud" ? JSON.stringify(protectedHeader.aud) !== JSON.stringify(payload.aud) : protectedHeader[claim] !== payload[claim]))
      throw new JWTClaimValidationFailed(`replicated "${claim}" claim header parameter mismatch`, payload, claim, "mismatch");
  return { payload, ...result };
}
var init_decrypt4 = __esm({
  "node_modules/jose/dist/webapi/jwt/decrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jwe_decrypt();
    init_jwt_claims_set();
    init_errors();
    __name(jwtDecrypt, "jwtDecrypt");
  }
});

// node_modules/jose/dist/webapi/jwe/compact/encrypt.js
var CompactEncrypt;
var init_encrypt2 = __esm({
  "node_modules/jose/dist/webapi/jwe/compact/encrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_validate();
    init_jwe_encrypt();
    CompactEncrypt = class {
      static {
        __name(this, "CompactEncrypt");
      }
      #input;
      constructor(plaintext) {
        assertUint8Array(plaintext, "plaintext"), this.#input = [plaintext];
      }
      setContentEncryptionKey(cek) {
        return assertNotSet(this.#input[5], "setContentEncryptionKey"), this.#input[5] = cek, this;
      }
      setInitializationVector(iv) {
        return assertNotSet(this.#input[6], "setInitializationVector"), this.#input[6] = iv, this;
      }
      setProtectedHeader(protectedHeader) {
        return assertNotSet(this.#input[1], "setProtectedHeader"), this.#input[1] = protectedHeader, this;
      }
      setKeyManagementParameters(parameters) {
        return assertNotSet(this.#input[7], "setKeyManagementParameters"), this.#input[7] = parameters, this;
      }
      async encrypt(key, options) {
        return compactJWE(await createJWE([...this.#input], key, options));
      }
    };
  }
});

// node_modules/jose/dist/webapi/jwe/flattened/encrypt.js
var FlattenedEncrypt;
var init_encrypt3 = __esm({
  "node_modules/jose/dist/webapi/jwe/flattened/encrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_validate();
    init_jwe_encrypt();
    FlattenedEncrypt = class {
      static {
        __name(this, "FlattenedEncrypt");
      }
      #input;
      constructor(plaintext) {
        assertUint8Array(plaintext, "plaintext"), this.#input = [plaintext];
      }
      setKeyManagementParameters(parameters) {
        return assertNotSet(this.#input[7], "setKeyManagementParameters"), this.#input[7] = parameters, this;
      }
      setProtectedHeader(protectedHeader) {
        return assertNotSet(this.#input[1], "setProtectedHeader"), this.#input[1] = protectedHeader, this;
      }
      setSharedUnprotectedHeader(sharedUnprotectedHeader) {
        return assertNotSet(this.#input[3], "setSharedUnprotectedHeader"), this.#input[3] = sharedUnprotectedHeader, this;
      }
      setUnprotectedHeader(unprotectedHeader) {
        return assertNotSet(this.#input[2], "setUnprotectedHeader"), this.#input[2] = unprotectedHeader, this;
      }
      setAdditionalAuthenticatedData(aad) {
        return this.#input[4] = aad, this;
      }
      setContentEncryptionKey(cek) {
        return assertNotSet(this.#input[5], "setContentEncryptionKey"), this.#input[5] = cek, this;
      }
      setInitializationVector(iv) {
        return assertNotSet(this.#input[6], "setInitializationVector"), this.#input[6] = iv, this;
      }
      async encrypt(key, options) {
        return createJWE([...this.#input], key, options);
      }
    };
  }
});

// node_modules/jose/dist/webapi/lib/jws_sign.js
async function createSignature(input, key, rejectUnencoded) {
  let [payload, protectedHeader, unprotectedHeader, crit] = input, encodedProtectedHeader = "";
  if (protectedHeader !== void 0) {
    const normalized = serializeJoseHeader(JWSInvalid, protectedHeader);
    protectedHeader = normalized[0], encodedProtectedHeader = encode2(normalized[1]);
  }
  if (unprotectedHeader !== void 0 && (unprotectedHeader = serializeJoseHeader(JWSInvalid, unprotectedHeader)[0]), !protectedHeader && !unprotectedHeader)
    throw new JWSInvalid("either setProtectedHeader or setUnprotectedHeader must be called before #sign()");
  if (!isDisjoint(protectedHeader, unprotectedHeader))
    throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
  const joseHeader = { ...protectedHeader, ...unprotectedHeader };
  validateCritDuplicates(JWSInvalid, protectedHeader);
  const b64 = validateB64(protectedHeader, validateCrit(JWSInvalid, JWS_RECOGNIZED, crit, protectedHeader, joseHeader));
  b64 || rejectUnencoded?.();
  const { alg } = joseHeader;
  if (typeof alg != "string" || !alg)
    throw new JWSInvalid('JWS "alg" (Algorithm) Header Parameter missing or invalid');
  const entry = jwsAlgorithm(alg);
  let encodedPayload = "", signingPayload = payload, signingInput;
  if (b64) {
    const encodedPayloadCache = input[4];
    encodedPayloadCache ? (encodedPayload = encodedPayloadCache[0] ??= encode2(payload), signingPayload = encodedPayloadCache[1] ??= encode(encodedPayload)) : (encodedPayload = encode2(payload), signingInput = encoder.encode(`${encodedProtectedHeader}.${encodedPayload}`));
  }
  signingInput ??= concat(encode(encodedProtectedHeader), encode("."), signingPayload);
  const signingKey = await rawKey(await prepareKey(entry, key, "sign"), entry.subtle, "sign");
  entry.minRsaBits && checkModulusLength(entry.alg, signingKey);
  const jws = {
    signature: encode2(new Uint8Array(await crypto.subtle.sign(entry.signing, signingKey, signingInput))),
    payload: encodedPayload
  };
  return protectedHeader && (jws.protected = encodedProtectedHeader), unprotectedHeader && (jws.header = unprotectedHeader), [jws, b64];
}
async function createCompactSignature(payload, protectedHeader, crit, key, rejectUnencoded) {
  const [jws] = await createSignature([payload, protectedHeader, void 0, crit], key, rejectUnencoded);
  return `${jws.protected}.${jws.payload}.${jws.signature}`;
}
var init_jws_sign = __esm({
  "node_modules/jose/dist/webapi/lib/jws_sign.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_base64url();
    init_jws_algorithms();
    init_validate();
    init_errors();
    init_buffer_utils();
    init_key();
    __name(createSignature, "createSignature");
    __name(createCompactSignature, "createCompactSignature");
  }
});

// node_modules/jose/dist/webapi/jws/compact/sign.js
var CompactSign;
var init_sign = __esm({
  "node_modules/jose/dist/webapi/jws/compact/sign.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jws_sign();
    init_validate();
    CompactSign = class {
      static {
        __name(this, "CompactSign");
      }
      #payload;
      #protectedHeader;
      constructor(payload) {
        assertUint8Array(payload, "payload"), this.#payload = payload;
      }
      setProtectedHeader(protectedHeader) {
        return assertNotSet(this.#protectedHeader, "setProtectedHeader"), this.#protectedHeader = protectedHeader, this;
      }
      async sign(key, options) {
        return createCompactSignature(this.#payload, this.#protectedHeader, options?.crit, key, () => {
          throw new TypeError("use the flattened module for creating JWS with b64: false");
        });
      }
    };
  }
});

// node_modules/jose/dist/webapi/jws/flattened/sign.js
var FlattenedSign;
var init_sign2 = __esm({
  "node_modules/jose/dist/webapi/jws/flattened/sign.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jws_sign();
    init_validate();
    FlattenedSign = class {
      static {
        __name(this, "FlattenedSign");
      }
      #input;
      constructor(payload) {
        assertUint8Array(payload, "payload"), this.#input = [payload];
      }
      setProtectedHeader(protectedHeader) {
        return assertNotSet(this.#input[1], "setProtectedHeader"), this.#input[1] = protectedHeader, this;
      }
      setUnprotectedHeader(unprotectedHeader) {
        return assertNotSet(this.#input[2], "setUnprotectedHeader"), this.#input[2] = unprotectedHeader, this;
      }
      async sign(key, options) {
        const input = [...this.#input];
        input[3] = options?.crit;
        const [jws] = await createSignature(input, key);
        return jws;
      }
    };
  }
});

// node_modules/jose/dist/webapi/jws/general/sign.js
var IndividualSignature, GeneralSign;
var init_sign3 = __esm({
  "node_modules/jose/dist/webapi/jws/general/sign.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jws_sign();
    init_errors();
    init_validate();
    IndividualSignature = class {
      static {
        __name(this, "IndividualSignature");
      }
      #parent;
      state;
      constructor(sig2, key, options) {
        this.#parent = sig2, this.state = [void 0, void 0, key, options?.crit];
      }
      setProtectedHeader(protectedHeader) {
        return assertNotSet(this.state[0], "setProtectedHeader"), this.state[0] = protectedHeader, this;
      }
      setUnprotectedHeader(unprotectedHeader) {
        return assertNotSet(this.state[1], "setUnprotectedHeader"), this.state[1] = unprotectedHeader, this;
      }
      addSignature(...args) {
        return this.#parent.addSignature(...args);
      }
      sign(...args) {
        return this.#parent.sign(...args);
      }
      done() {
        return this.#parent;
      }
    };
    GeneralSign = class {
      static {
        __name(this, "GeneralSign");
      }
      #payload;
      #signatures = [];
      constructor(payload) {
        this.#payload = payload;
      }
      addSignature(key, options) {
        const signature = new IndividualSignature(this, key, options);
        return this.#signatures.push(signature), signature;
      }
      async sign() {
        if (!this.#signatures.length)
          throw new JWSInvalid("at least one signature must be added");
        assertUint8Array(this.#payload, "payload");
        const jws = {
          signatures: [],
          payload: ""
        }, encodedPayloadCache = [];
        let b64;
        for (const signature of this.#signatures) {
          const [protectedHeader, unprotectedHeader, key, crit] = signature.state, [{ payload, ...signatureMembers }, signatureB64] = await createSignature([this.#payload, protectedHeader, unprotectedHeader, crit, encodedPayloadCache], key);
          if (b64 === void 0)
            b64 = signatureB64, jws.payload = payload;
          else if (b64 !== signatureB64)
            throw new JWSInvalid("inconsistent use of JWS Unencoded Payload (RFC7797)");
          jws.signatures.push(signatureMembers);
        }
        return jws;
      }
    };
  }
});

// node_modules/jose/dist/webapi/jwt/sign.js
var SignJWT_base, SignJWT;
var init_sign4 = __esm({
  "node_modules/jose/dist/webapi/jwt/sign.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jws_sign();
    init_errors();
    init_jwt_claims_set();
    init_validate();
    SignJWT_base = JWTClaimsBuilder;
    SignJWT = class extends SignJWT_base {
      static {
        __name(this, "SignJWT");
      }
      #protectedHeader;
      setProtectedHeader(protectedHeader) {
        return assertNotSet(this.#protectedHeader, "setProtectedHeader"), this.#protectedHeader = protectedHeader, this;
      }
      async sign(key, options) {
        return createCompactSignature(jwtClaimsSetBytes(this), this.#protectedHeader, options?.crit, key, () => {
          throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
        });
      }
    };
  }
});

// node_modules/jose/dist/webapi/jwt/encrypt.js
var EncryptJWT_base, EncryptJWT;
var init_encrypt4 = __esm({
  "node_modules/jose/dist/webapi/jwt/encrypt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_jwe_encrypt();
    init_jwt_claims_set();
    init_validate();
    EncryptJWT_base = JWTClaimsBuilder;
    EncryptJWT = class extends EncryptJWT_base {
      static {
        __name(this, "EncryptJWT");
      }
      #input = [void 0];
      #replicateIssuerAsHeader;
      #replicateSubjectAsHeader;
      #replicateAudienceAsHeader;
      setProtectedHeader(protectedHeader) {
        return assertNotSet(this.#input[1], "setProtectedHeader"), this.#input[1] = protectedHeader, this;
      }
      setKeyManagementParameters(parameters) {
        return assertNotSet(this.#input[7], "setKeyManagementParameters"), this.#input[7] = parameters, this;
      }
      setContentEncryptionKey(cek) {
        return assertNotSet(this.#input[5], "setContentEncryptionKey"), this.#input[5] = cek, this;
      }
      setInitializationVector(iv) {
        return assertNotSet(this.#input[6], "setInitializationVector"), this.#input[6] = iv, this;
      }
      replicateIssuerAsHeader() {
        return this.#replicateIssuerAsHeader = true, this;
      }
      replicateSubjectAsHeader() {
        return this.#replicateSubjectAsHeader = true, this;
      }
      replicateAudienceAsHeader() {
        return this.#replicateAudienceAsHeader = true, this;
      }
      async encrypt(key, options) {
        const input = [...this.#input];
        if (input[0] = jwtClaimsSetBytes(this), input[1] && (this.#replicateIssuerAsHeader || this.#replicateSubjectAsHeader || this.#replicateAudienceAsHeader)) {
          const header = { ...input[1] };
          this.#replicateIssuerAsHeader && (header.iss = jwtClaim(this, "iss")), this.#replicateSubjectAsHeader && (header.sub = jwtClaim(this, "sub")), this.#replicateAudienceAsHeader && (header.aud = jwtClaim(this, "aud")), input[1] = header;
        }
        return compactJWE(await createJWE(input, key, options));
      }
    };
  }
});

// node_modules/jose/dist/webapi/lib/key_algorithm.js
function unsupportedAlg(source = 'JWK "alg" (Algorithm) Parameter') {
  throw new JOSENotSupported(`Invalid or unsupported ${source} value`);
}
function keyAlgorithm(alg, source) {
  return (typeof alg == "string" ? JWS[alg] ?? JWE[alg] : void 0) ?? unsupportedAlg(source);
}
var algArgument;
var init_key_algorithm = __esm({
  "node_modules/jose/dist/webapi/lib/key_algorithm.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_jws_algorithms();
    init_jwe_algorithms();
    algArgument = '"alg" (Algorithm)';
    __name(unsupportedAlg, "unsupportedAlg");
    __name(keyAlgorithm, "keyAlgorithm");
  }
});

// node_modules/jose/dist/webapi/lib/asn1.js
function parseKeyHeader(state, keyFormat) {
  if (expectTag(state, 48, `Invalid ${keyFormat === "spki" ? "SPKI" : "PKCS#8"} structure`), parseLength(state), keyFormat === "pkcs8") {
    expectTag(state, 2, "Expected version field");
    const length = parseLength(state);
    state.pos += length;
  }
  expectTag(state, 48, "Expected algorithm identifier"), parseLength(state);
}
function spkiFromX509(buf) {
  const state = createASN1State(buf);
  expectTag(state, 48, "Invalid certificate structure");
  const certificateLength = parseLength(state);
  if (certificateLength < 0 || state.pos + certificateLength > state.data.length)
    throw new Error("Unexpected end of ASN.1 input");
  expectTag(state, 48, "Invalid tbsCertificate structure"), parseLength(state), buf[state.pos] === 160 ? skipElement(state, 6) : skipElement(state, 5);
  const spkiStart = state.pos;
  expectTag(state, 48, "Invalid SPKI structure");
  const spkiContentLen = parseLength(state);
  return buf.subarray(spkiStart, spkiStart + spkiContentLen + (state.pos - spkiStart));
}
var formatPEM, genericExport, toSPKI, toPKCS8, bytesEqual, createASN1State, readByte, parseLength, skipElement, expectTag, getSubarray, parseAlgorithmOID, parseECAlgorithmIdentifier, genericImport, processPEMData, fromPKCS8, fromSPKI, fromX509;
var init_asn1 = __esm({
  "node_modules/jose/dist/webapi/lib/asn1.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_key();
    init_buffer_utils();
    init_errors();
    init_key_algorithm();
    formatPEM = /* @__PURE__ */ __name((b64, descriptor) => {
      const newlined = (b64.match(/.{1,64}/g) || []).join(`
`);
      return `-----BEGIN ${descriptor}-----
${newlined}
-----END ${descriptor}-----`;
    }, "formatPEM");
    genericExport = /* @__PURE__ */ __name(async (keyType, keyFormat, key) => {
      if (isKeyObject(key)) {
        if (key.type !== keyType)
          throw new TypeError(`key is not a ${keyType} key`);
        return key.export({ format: "pem", type: keyFormat });
      }
      if (!isCryptoKey(key))
        throw new TypeError(invalidKeyInput(key, "CryptoKey", "KeyObject"));
      if (!key.extractable)
        throw new TypeError("CryptoKey is not extractable");
      if (key.type !== keyType)
        throw new TypeError(`key is not a ${keyType} key`);
      return formatPEM(encodeBase64(new Uint8Array(await crypto.subtle.exportKey(keyFormat, key))), `${keyType.toUpperCase()} KEY`);
    }, "genericExport");
    toSPKI = /* @__PURE__ */ __name((key) => genericExport("public", "spki", key), "toSPKI");
    toPKCS8 = /* @__PURE__ */ __name((key) => genericExport("private", "pkcs8", key), "toPKCS8");
    bytesEqual = /* @__PURE__ */ __name((a, b) => {
      if (a.byteLength !== b.length)
        return false;
      for (let i = 0; i < a.byteLength; i++)
        if (a[i] !== b[i])
          return false;
      return true;
    }, "bytesEqual");
    createASN1State = /* @__PURE__ */ __name((data) => ({ data, pos: 0 }), "createASN1State");
    readByte = /* @__PURE__ */ __name((state) => {
      const byte = state.data[state.pos++];
      if (byte === void 0)
        throw new Error("Unexpected end of ASN.1 input");
      return byte;
    }, "readByte");
    parseLength = /* @__PURE__ */ __name((state) => {
      const first = readByte(state);
      if (first & 128) {
        const lengthOfLen = first & 127;
        let length = 0;
        for (let i = 0; i < lengthOfLen; i++)
          length = length << 8 | readByte(state);
        return length;
      }
      return first;
    }, "parseLength");
    skipElement = /* @__PURE__ */ __name((state, count3 = 1) => {
      for (; count3-- > 0; ) {
        state.pos++;
        const length = parseLength(state);
        state.pos += length;
      }
    }, "skipElement");
    expectTag = /* @__PURE__ */ __name((state, expectedTag, errorMessage) => {
      if (readByte(state) !== expectedTag)
        throw new Error(errorMessage);
    }, "expectTag");
    getSubarray = /* @__PURE__ */ __name((state, length) => {
      if (length < 0 || state.pos + length > state.data.length)
        throw new Error("Unexpected end of ASN.1 input");
      const result = state.data.subarray(state.pos, state.pos + length);
      return state.pos += length, result;
    }, "getSubarray");
    parseAlgorithmOID = /* @__PURE__ */ __name((state) => {
      expectTag(state, 6, "Expected algorithm OID");
      const oidLen = parseLength(state);
      return getSubarray(state, oidLen);
    }, "parseAlgorithmOID");
    __name(parseKeyHeader, "parseKeyHeader");
    parseECAlgorithmIdentifier = /* @__PURE__ */ __name((state) => {
      const algOid = parseAlgorithmOID(state);
      if (bytesEqual(algOid, [43, 101, 110]))
        return "X25519";
      if (!bytesEqual(algOid, [42, 134, 72, 206, 61, 2, 1]))
        throw new Error("Unsupported key algorithm");
      expectTag(state, 6, "Expected curve OID");
      const curveOidLen = parseLength(state), curveOid = getSubarray(state, curveOidLen);
      if (bytesEqual(curveOid, [42, 134, 72, 206, 61, 3, 1, 7]))
        return "P-256";
      if (bytesEqual(curveOid, [43, 129, 4, 0, 34]))
        return "P-384";
      if (bytesEqual(curveOid, [43, 129, 4, 0, 35]))
        return "P-521";
      throw new Error("Unsupported named curve");
    }, "parseECAlgorithmIdentifier");
    genericImport = /* @__PURE__ */ __name(async (keyFormat, keyData, alg, options) => {
      const extractable = validateExtractableOption(options?.extractable), entry = keyAlgorithm(alg, algArgument);
      entry.secret && unsupportedAlg(algArgument);
      const isPublic = keyFormat === "spki";
      let algorithm;
      if (entry.resolve)
        try {
          const state = createASN1State(keyData);
          parseKeyHeader(state, keyFormat), algorithm = entry.resolve({ crv: parseECAlgorithmIdentifier(state) });
        } catch (cause) {
          throw new JOSENotSupported("Invalid or unsupported key format", { cause });
        }
      else
        algorithm = entry.subtle;
      return crypto.subtle.importKey(keyFormat, keyData, algorithm, extractable ?? isPublic, entry.usages[isPublic ? 0 : 1]);
    }, "genericImport");
    processPEMData = /* @__PURE__ */ __name((pem, pattern) => decodeBase64(pem.replace(pattern, "")), "processPEMData");
    fromPKCS8 = /* @__PURE__ */ __name((pem, alg, options) => {
      const keyData = processPEMData(pem, /(?:-----(?:BEGIN|END) PRIVATE KEY-----|\s)/g);
      return genericImport("pkcs8", keyData, alg, options);
    }, "fromPKCS8");
    fromSPKI = /* @__PURE__ */ __name((pem, alg, options) => {
      const keyData = processPEMData(pem, /(?:-----(?:BEGIN|END) PUBLIC KEY-----|\s)/g);
      return genericImport("spki", keyData, alg, options);
    }, "fromSPKI");
    __name(spkiFromX509, "spkiFromX509");
    fromX509 = /* @__PURE__ */ __name((pem, alg, options) => {
      let spki;
      try {
        const certificate = processPEMData(pem, /(?:-----(?:BEGIN|END) CERTIFICATE-----|\s)/g);
        spki = spkiFromX509(certificate);
      } catch (cause) {
        throw new TypeError("Failed to parse the X.509 certificate", { cause });
      }
      return genericImport("spki", spki, alg, options);
    }, "fromX509");
  }
});

// node_modules/jose/dist/webapi/key/export.js
function exportSPKI(key) {
  return toSPKI(key);
}
function exportPKCS8(key) {
  return toPKCS8(key);
}
async function exportJWK(key) {
  if (isKeyObject(key))
    if (key.type === "secret")
      key = key.export();
    else
      return key.export({ format: "jwk" });
  if (key instanceof Uint8Array)
    return {
      kty: "oct",
      k: encode2(key)
    };
  if (!isCryptoKey(key))
    throw new TypeError(invalidKeyInput(key, "CryptoKey", "KeyObject", "Uint8Array"));
  if (!key.extractable)
    throw new TypeError("non-extractable CryptoKey cannot be exported as a JWK");
  const jwk = await crypto.subtle.exportKey("jwk", key);
  delete jwk.ext, delete jwk.key_ops, delete jwk.use, jwk.kty !== "AKP" && delete jwk.alg;
  for (const parameter of Object.keys(jwk))
    jwk[parameter] === void 0 && delete jwk[parameter];
  return jwk;
}
var init_export = __esm({
  "node_modules/jose/dist/webapi/key/export.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_asn1();
    init_key();
    init_base64url();
    __name(exportSPKI, "exportSPKI");
    __name(exportPKCS8, "exportPKCS8");
    __name(exportJWK, "exportJWK");
  }
});

// node_modules/jose/dist/webapi/jwk/thumbprint.js
async function calculateJwkThumbprint(key, digestAlgorithm) {
  let jwk;
  if (isObject(key)) {
    if (jwk = snapshotJwk(key), typeof jwk.kty != "string")
      throw new TypeError(invalidKeyInput(key, "CryptoKey", "KeyObject", "JSON Web Key"));
  } else if (isKeyLike(key))
    jwk = snapshotJwk(await exportJWK(key));
  else
    throw new TypeError(invalidKeyInput(key, "CryptoKey", "KeyObject", "JSON Web Key"));
  if (digestAlgorithm ??= "sha256", typeof digestAlgorithm != "string" || !Object.hasOwn(digestNames, digestAlgorithm))
    throw new TypeError('digestAlgorithm must be one of "sha256", "sha384", "sha512", "sha3-256", "sha3-384", or "sha3-512"');
  let requiredMembers;
  switch (jwk.kty) {
    case "AKP":
      check(jwk.alg, '"alg" (Algorithm) Parameter'), check(jwk.pub, '"pub" (Public key) Parameter'), requiredMembers = { alg: jwk.alg, kty: jwk.kty, pub: jwk.pub };
      break;
    case "EC":
      check(jwk.crv, '"crv" (Curve) Parameter'), check(jwk.x, '"x" (X Coordinate) Parameter'), check(jwk.y, '"y" (Y Coordinate) Parameter'), requiredMembers = { crv: jwk.crv, kty: jwk.kty, x: jwk.x, y: jwk.y };
      break;
    case "OKP":
      check(jwk.crv, '"crv" (Subtype of Key Pair) Parameter'), check(jwk.x, '"x" (Public Key) Parameter'), requiredMembers = { crv: jwk.crv, kty: jwk.kty, x: jwk.x };
      break;
    case "RSA":
      check(jwk.e, '"e" (Exponent) Parameter'), check(jwk.n, '"n" (Modulus) Parameter'), requiredMembers = { e: jwk.e, kty: jwk.kty, n: jwk.n };
      break;
    case "oct":
      if (typeof jwk.k != "string")
        throw new JWKInvalid('"k" (Key Value) Parameter missing or invalid');
      requiredMembers = { k: jwk.k, kty: jwk.kty };
      break;
    default:
      throw new JOSENotSupported('"kty" (Key Type) Parameter missing or unsupported');
  }
  const thumbprintInput = encode(JSON.stringify(requiredMembers));
  return encode2(await digest(digestNames[digestAlgorithm], thumbprintInput));
}
async function calculateJwkThumbprintUri(key, digestAlgorithm) {
  digestAlgorithm ??= "sha256";
  const thumbprint = await calculateJwkThumbprint(key, digestAlgorithm);
  return `urn:ietf:params:oauth:jwk-thumbprint:${digestNames[digestAlgorithm].toLowerCase()}:${thumbprint}`;
}
var digestNames, check;
var init_thumbprint = __esm({
  "node_modules/jose/dist/webapi/jwk/thumbprint.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_buffer_utils();
    init_base64url();
    init_errors();
    init_key();
    init_validate();
    init_export();
    digestNames = {
      sha256: "SHA-256",
      sha384: "SHA-384",
      sha512: "SHA-512",
      "sha3-256": "SHA3-256",
      "sha3-384": "SHA3-384",
      "sha3-512": "SHA3-512"
    };
    check = /* @__PURE__ */ __name((value, description) => {
      if (typeof value != "string" || !value)
        throw new JWKInvalid(`${description} missing or invalid`);
    }, "check");
    __name(calculateJwkThumbprint, "calculateJwkThumbprint");
    __name(calculateJwkThumbprintUri, "calculateJwkThumbprintUri");
  }
});

// node_modules/jose/dist/webapi/jwk/embedded.js
async function EmbeddedJWK(protectedHeader, token) {
  const joseHeader = {
    ...protectedHeader,
    ...token?.header
  };
  if (!isObject(joseHeader.jwk))
    throw new JWSInvalid('"jwk" (JSON Web Key) Header Parameter must be a JSON object');
  let jwk;
  try {
    jwk = normalizeJwk(joseHeader.jwk);
  } catch (cause) {
    throw new JWSInvalid("Invalid Embedded JWK", { cause });
  }
  const entry = jwsAlgorithm(joseHeader.alg);
  if (jwk.use !== void 0 && jwk.use !== "sig")
    throw new JWSInvalid('Invalid Embedded JWK, its "use" must be "sig" when present');
  if (jwk.alg !== void 0 && jwk.alg !== entry.alg)
    throw new JWSInvalid(`Invalid Embedded JWK, its "alg" must be "${entry.alg}" when present`);
  const key = await jwkToKey(entry, jwk, true);
  if (key.type !== "public")
    throw new JWSInvalid('"jwk" (JSON Web Key) Header Parameter must be a public key');
  return key;
}
var init_embedded = __esm({
  "node_modules/jose/dist/webapi/jwk/embedded.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_key();
    init_jws_algorithms();
    init_validate();
    init_errors();
    __name(EmbeddedJWK, "EmbeddedJWK");
  }
});

// node_modules/jose/dist/webapi/jwks/local.js
function isUsableJWK(jwk, entry, alg, kid) {
  const { kty, key_ops: keyOps, ext, kid: jwkKid, alg: jwkAlg, use, crv } = jwk;
  return (ext === void 0 || typeof ext == "boolean") && (keyOps === void 0 || Array.isArray(keyOps) && keyOps.every((operation, index) => typeof operation == "string" && keyOps.indexOf(operation) === index) && keyOps.includes("verify")) && entry.kty.includes(kty) && (kid === void 0 || typeof kid == "string" && kid === jwkKid) && (jwkAlg === void 0 ? kty !== "AKP" : alg === jwkAlg) && (use === void 0 || use === "sig") && (!entry.crv || crv === entry.crv);
}
async function importWithAlgCache(cache2, jwk, entry) {
  const cached = cache2.get(jwk) || cache2.set(jwk, {}).get(jwk), { alg } = entry;
  if (cached[alg] === void 0) {
    const pending = jwkToKey(entry, jwk, true).then((key) => {
      if (key.type !== "public")
        throw new JWKSInvalid("JSON Web Key Set members must be public keys");
      return cached[alg] = key, key;
    }).catch((error3) => {
      throw cached[alg] === pending && delete cached[alg], error3;
    });
    cached[alg] = pending;
  }
  return cached[alg];
}
function createLocalJWKSet(jwks) {
  let snapshot;
  try {
    snapshot = structuredClone(jwks);
  } catch (cause) {
    throw new JWKSInvalid("JSON Web Key Set malformed", { cause });
  }
  if (!isJwkSet(snapshot))
    throw new JWKSInvalid("JSON Web Key Set malformed");
  const metadata = snapshot.keys.map((jwk) => {
    const normalized = snapshotJwk(jwk);
    return Array.isArray(normalized.key_ops) && (normalized.key_ops = [...normalized.key_ops]), normalized;
  }), cached = /* @__PURE__ */ new WeakMap();
  return Object.defineProperty(async (protectedHeader, token) => {
    const { alg, kid } = { ...protectedHeader, ...token?.header }, entry = typeof alg == "string" ? JWS[alg] : void 0;
    if (!entry || entry.secret)
      throw new JOSENotSupported('Unsupported "alg" value for a JSON Web Key Set');
    const candidates = snapshot.keys.filter((_, index) => isUsableJWK(metadata[index], entry, alg, kid)), { 0: jwk, length } = candidates;
    if (!length)
      throw new JWKSNoMatchingKey();
    if (length !== 1) {
      const error3 = new JWKSMultipleMatchingKeys();
      throw error3[Symbol.asyncIterator] = async function* () {
        for (const jwk2 of candidates)
          try {
            yield await importWithAlgCache(cached, jwk2, entry);
          } catch {
          }
      }, error3;
    }
    return importWithAlgCache(cached, jwk, entry);
  }, "jwks", {
    value: /* @__PURE__ */ __name(() => structuredClone(snapshot), "value")
  });
}
var init_local = __esm({
  "node_modules/jose/dist/webapi/jwks/local.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_key();
    init_jws_algorithms();
    init_errors();
    init_validate();
    __name(isUsableJWK, "isUsableJWK");
    __name(importWithAlgCache, "importWithAlgCache");
    __name(createLocalJWKSet, "createLocalJWKSet");
  }
});

// node_modules/jose/dist/webapi/jwks/remote.js
function isCloudflareWorkers() {
  return typeof WebSocketPair < "u" || typeof navigator < "u" && true || typeof EdgeRuntime < "u" && EdgeRuntime === "vercel";
}
async function fetchJwks(url, headers, signal, fetchImpl = fetch) {
  const response = await fetchImpl(url, {
    method: "GET",
    signal,
    redirect: "manual",
    headers
  }).catch((err) => {
    throw err.name === "TimeoutError" ? new JWKSTimeout(void 0, { cause: err }) : err;
  });
  if (response.status !== 200)
    throw new JOSEError("Expected 200 OK from the JSON Web Key Set HTTP response");
  try {
    return await response.json();
  } catch (cause) {
    throw signal.aborted ? new JWKSTimeout(void 0, { cause }) : new JOSEError("Failed to parse the JSON Web Key Set HTTP response as JSON", { cause });
  }
}
function isFreshFor(timestamp, duration) {
  return Number.isFinite(timestamp) && Date.now() < timestamp + duration;
}
function validateDuration(value, fallback, option) {
  if (Number.isNaN(value))
    throw new TypeError(`"${option}" option must not be NaN`);
  if (typeof value == "number" && value < 0)
    throw new TypeError(`"${option}" option must not be negative`);
  return typeof value == "number" ? value : fallback;
}
function createRemoteJWKSet(url, options) {
  if (!(url instanceof URL))
    throw new TypeError("url must be an instance of URL");
  const href = new URL(url.href).href, opts = options ?? {}, timeoutOption = opts.timeoutDuration;
  if (typeof timeoutOption == "number" && (!Number.isInteger(timeoutOption) || timeoutOption < 0))
    throw new TypeError('"timeoutDuration" option must be a non-negative integer');
  const timeoutDuration = typeof timeoutOption == "number" ? timeoutOption : 5e3, cooldownDuration = validateDuration(opts.cooldownDuration, 3e4, "cooldownDuration"), cacheMaxAge = validateDuration(opts.cacheMaxAge, 6e5, "cacheMaxAge"), headers = new Headers(opts.headers);
  USER_AGENT && !headers.has("User-Agent") && headers.set("User-Agent", USER_AGENT), headers.has("accept") || headers.set("accept", "application/json, application/jwk-set+json");
  const fetchImpl = opts[customFetch], cache2 = opts[jwksCache];
  let jwksTimestamp, pendingFetch, reloadSequence = 0, appliedSequence = 0, local;
  if (cache2 && typeof cache2 == "object") {
    const { uat, jwks } = cache2;
    isFreshFor(uat, cacheMaxAge) && isJwkSet(jwks) && (jwksTimestamp = uat, local = createLocalJWKSet(jwks));
  }
  const reload = /* @__PURE__ */ __name(async () => {
    if (pendingFetch && isCloudflareWorkers() && (pendingFetch = void 0), !pendingFetch) {
      const sequence = ++reloadSequence, current = pendingFetch = fetchJwks(href, headers, AbortSignal.timeout(timeoutDuration), fetchImpl).then((json) => {
        const next = createLocalJWKSet(json);
        if (sequence <= appliedSequence)
          return;
        local = next;
        const updatedAt = Date.now();
        cache2 && (cache2.uat = updatedAt, cache2.jwks = json), jwksTimestamp = updatedAt, appliedSequence = sequence;
      }).finally(() => {
        pendingFetch === current && (pendingFetch = void 0);
      });
    }
    await pendingFetch;
  }, "reload");
  return Object.defineProperties(async (protectedHeader, token) => {
    (!local || !isFreshFor(jwksTimestamp, cacheMaxAge)) && await reload();
    try {
      return await local(protectedHeader, token);
    } catch (err) {
      if (err instanceof JWKSNoMatchingKey && !isFreshFor(jwksTimestamp, cooldownDuration))
        return await reload(), local(protectedHeader, token);
      throw err;
    }
  }, {
    coolingDown: {
      get: /* @__PURE__ */ __name(() => isFreshFor(jwksTimestamp, cooldownDuration), "get"),
      enumerable: true
    },
    fresh: {
      get: /* @__PURE__ */ __name(() => isFreshFor(jwksTimestamp, cacheMaxAge), "get"),
      enumerable: true
    },
    reload: {
      value: reload,
      enumerable: true
    },
    reloading: {
      get: /* @__PURE__ */ __name(() => !!pendingFetch, "get"),
      enumerable: true
    },
    jwks: {
      value: /* @__PURE__ */ __name(() => local?.jwks(), "value"),
      enumerable: true
    }
  });
}
var USER_AGENT, customFetch, jwksCache;
var init_remote = __esm({
  "node_modules/jose/dist/webapi/jwks/remote.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_local();
    init_validate();
    __name(isCloudflareWorkers, "isCloudflareWorkers");
    (typeof navigator > "u" || !"Cloudflare-Workers"?.startsWith?.("Mozilla/5.0 ")) && (USER_AGENT = "jose/v6.3.1");
    customFetch = /* @__PURE__ */ Symbol();
    __name(fetchJwks, "fetchJwks");
    jwksCache = /* @__PURE__ */ Symbol();
    __name(isFreshFor, "isFreshFor");
    __name(validateDuration, "validateDuration");
    __name(createRemoteJWKSet, "createRemoteJWKSet");
  }
});

// node_modules/jose/dist/webapi/jwt/unsecured.js
var UnsecuredJWT_base, UnsecuredJWT;
var init_unsecured = __esm({
  "node_modules/jose/dist/webapi/jwt/unsecured.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_base64url();
    init_validate();
    init_errors();
    init_jwt_claims_set();
    UnsecuredJWT_base = JWTClaimsBuilder;
    UnsecuredJWT = class extends UnsecuredJWT_base {
      static {
        __name(this, "UnsecuredJWT");
      }
      encode() {
        const encodedProtectedHeader = encode2(JSON.stringify({ alg: "none" })), encodedPayload = encode2(jwtClaimsSetBytes(this));
        return `${encodedProtectedHeader}.${encodedPayload}.`;
      }
      static decode(jwt, options) {
        if (typeof jwt != "string")
          throw new JWTInvalid("Unsecured JWT must be a string");
        const { 0: encodedHeader, 1: encodedPayload, 2: signature, length } = jwt.split(".");
        if (length !== 3 || signature !== "")
          throw new JWTInvalid("Invalid Unsecured JWT");
        let header, b64;
        try {
          header = parseJoseHeader(encodedHeader, JWSInvalid, "JWS Protected Header is invalid");
          const extensions = validateCrit(JWSInvalid, JWS_RECOGNIZED, void 0, header, header);
          b64 = validateB64(header, extensions);
        } catch (cause) {
          throw cause instanceof JWSInvalid ? new JWTInvalid("Invalid Unsecured JWT", { cause }) : cause;
        }
        if (header.alg !== "none")
          throw new JWTInvalid("Invalid Unsecured JWT");
        if (!b64)
          throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
        return { payload: validateClaimsSet(header, decodeBase64url(encodedPayload, "payload", JWTInvalid), options), header };
      }
    };
  }
});

// node_modules/jose/dist/webapi/key/import.js
async function importRawKey(keyData, alg, isPublic, options) {
  const extractable = validateExtractableOption(options?.extractable), entry = keyAlgorithm(alg, algArgument), keyIndex = isPublic ? 0 : 1, format = entry.rawKeyFormats?.[keyIndex];
  format || unsupportedAlg(algArgument);
  let algorithm = entry.subtle;
  if (format === "raw") {
    const crv = options?.crv;
    if (entry.resolve) {
      if (typeof crv != "string" || crv === "")
        throw new TypeError(`The "crv" option must be a non-empty string for ${alg}`);
      algorithm = entry.resolve({ crv });
    } else if (entry.crv !== void 0 && crv !== void 0 && crv !== entry.crv)
      throw new JOSENotSupported(`Invalid or unsupported crv option provided, the only supported value for ${alg} is ${entry.crv}`);
  }
  return crypto.subtle.importKey(format, keyData, algorithm, extractable ?? isPublic, entry.usages[keyIndex]);
}
async function importRawPublic(publicKey, alg, options) {
  return assertUint8Array(publicKey, "publicKey"), importRawKey(publicKey, alg, true, options);
}
async function importRawSeed(seed, alg, options) {
  return assertUint8Array(seed, "seed"), importRawKey(seed, alg, false, options);
}
async function importSPKI(spki, alg, options) {
  if (typeof spki != "string" || spki.indexOf("-----BEGIN PUBLIC KEY-----") !== 0)
    throw new TypeError('"spki" must be SPKI formatted string');
  return fromSPKI(spki, alg, options);
}
async function importX509(x509, alg, options) {
  if (typeof x509 != "string" || x509.indexOf("-----BEGIN CERTIFICATE-----") !== 0)
    throw new TypeError('"x509" must be X.509 formatted string');
  return fromX509(x509, alg, options);
}
async function importPKCS8(pkcs8, alg, options) {
  if (typeof pkcs8 != "string" || pkcs8.indexOf("-----BEGIN PRIVATE KEY-----") !== 0)
    throw new TypeError('"pkcs8" must be PKCS#8 formatted string');
  return fromPKCS8(pkcs8, alg, options);
}
async function importJWK(jwk, alg, options) {
  if (!isObject(jwk))
    throw new TypeError("JWK must be an object");
  const normalized = normalizeJwk(jwk), extractable = validateExtractableOption(options?.extractable), { alg: jwkAlg } = normalized;
  if (alg ??= jwkAlg, normalized.kty !== "oct" && !alg)
    throw new TypeError('"alg" argument is required when "jwk.alg" is not present');
  switch (normalized.kty) {
    case "oct":
      if (typeof normalized.k != "string")
        throw new TypeError('missing "k" (Key Value) Parameter value');
      return decode(normalized.k);
    case "AKP": {
      if (typeof jwkAlg != "string" || !jwkAlg)
        throw new TypeError('missing "alg" (Algorithm) Parameter value');
      if (alg !== jwkAlg)
        throw new TypeError("JWK alg and alg option value mismatch");
      return jwkToKey(keyAlgorithm(alg), normalized, extractable);
    }
    case "RSA":
    case "EC":
    case "OKP":
      return jwkToKey(keyAlgorithm(alg), normalized, extractable);
    default:
      throw new JOSENotSupported('Unsupported "kty" (Key Type) Parameter value');
  }
}
var init_import = __esm({
  "node_modules/jose/dist/webapi/key/import.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_base64url();
    init_asn1();
    init_key();
    init_key_algorithm();
    init_errors();
    init_validate();
    __name(importRawKey, "importRawKey");
    __name(importRawPublic, "importRawPublic");
    __name(importRawSeed, "importRawSeed");
    __name(importSPKI, "importSPKI");
    __name(importX509, "importX509");
    __name(importPKCS8, "importPKCS8");
    __name(importJWK, "importJWK");
  }
});

// node_modules/jose/dist/webapi/util/decode_protected_header.js
function decodeProtectedHeader(token) {
  let encodedProtectedHeader;
  if (typeof token == "string") {
    const parts = token.split(".");
    (parts.length === 3 || parts.length === 5) && ([encodedProtectedHeader] = parts);
  } else if (typeof token == "object" && token)
    if ("protected" in token)
      encodedProtectedHeader = token.protected;
    else
      throw new TypeError("Token does not contain a Protected Header");
  const invalid2 = "Invalid Token or Protected Header formatting";
  if (typeof encodedProtectedHeader != "string" || !encodedProtectedHeader)
    throw new TypeError(invalid2);
  return parseJoseHeader(encodedProtectedHeader, TypeError, invalid2);
}
var init_decode_protected_header = __esm({
  "node_modules/jose/dist/webapi/util/decode_protected_header.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_validate();
    __name(decodeProtectedHeader, "decodeProtectedHeader");
  }
});

// node_modules/jose/dist/webapi/util/decode_jwt.js
function decodeJwt(jwt) {
  if (typeof jwt != "string")
    throw new JWTInvalid("JWTs must use Compact JWS serialization, JWT must be a string");
  const { 1: encodedPayload, length } = jwt.split(".");
  if (length === 5)
    throw new JWTInvalid("Only JWTs using Compact JWS serialization can be decoded");
  if (length !== 3)
    throw new JWTInvalid("Invalid JWT");
  if (!encodedPayload)
    throw new JWTInvalid("JWTs must contain a payload");
  let claimsSetBytes;
  try {
    claimsSetBytes = decode(encodedPayload);
  } catch (cause) {
    throw new JWTInvalid("Failed to base64url decode the payload", { cause });
  }
  let claimsSet;
  try {
    claimsSet = JSON.parse(strictDecoder.decode(claimsSetBytes));
  } catch (cause) {
    throw new JWTInvalid("Failed to parse the decoded payload as JSON", { cause });
  }
  if (!isObject(claimsSet))
    throw new JWTInvalid("Invalid JWT Claims Set");
  return claimsSet;
}
var init_decode_jwt = __esm({
  "node_modules/jose/dist/webapi/util/decode_jwt.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_base64url();
    init_buffer_utils();
    init_validate();
    init_errors();
    __name(decodeJwt, "decodeJwt");
  }
});

// node_modules/jose/dist/webapi/key/generate_key_pair.js
function getModulusLengthOption(options) {
  const modulusLength = options?.modulusLength ?? 2048;
  if (typeof modulusLength != "number" || !Number.isInteger(modulusLength) || modulusLength < 2048)
    throw new JOSENotSupported("Invalid or unsupported modulusLength option provided, 2048 bits or larger keys must be used");
  return modulusLength;
}
async function generateKeyPair(alg, options) {
  const extractable = validateExtractableOption(options?.extractable), entry = keyAlgorithm(alg, algArgument);
  entry.secret && unsupportedAlg(algArgument);
  let algorithm;
  if (entry.resolve) {
    const crv = options?.crv ?? "P-256";
    if (!["P-256", "P-384", "P-521", "X25519"].includes(crv))
      throw new JOSENotSupported("Invalid or unsupported crv option provided, supported values are P-256, P-384, P-521, and X25519");
    algorithm = entry.resolve({ crv });
  } else {
    if (entry.crv !== void 0 && options?.crv !== void 0 && options.crv !== entry.crv)
      throw new JOSENotSupported(`Invalid or unsupported crv option provided, the only supported value for ${alg} is ${entry.crv}`);
    algorithm = entry.kty[0] === "RSA" ? {
      ...entry.subtle,
      publicExponent: Uint8Array.of(1, 0, 1),
      modulusLength: getModulusLengthOption(options)
    } : entry.subtle;
  }
  return crypto.subtle.generateKey(algorithm, extractable ?? false, [
    ...entry.usages[1],
    ...entry.usages[0]
  ]);
}
var init_generate_key_pair = __esm({
  "node_modules/jose/dist/webapi/key/generate_key_pair.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_errors();
    init_key();
    init_key_algorithm();
    __name(getModulusLengthOption, "getModulusLengthOption");
    __name(generateKeyPair, "generateKeyPair");
  }
});

// node_modules/jose/dist/webapi/key/generate_secret.js
async function generateSecret(alg, options) {
  const extractable = validateExtractableOption(options?.extractable);
  let keyLengthBits, algorithm, keyUsages;
  switch (alg) {
    case "HS256":
    case "HS384":
    case "HS512":
      keyLengthBits = +alg.slice(-3), algorithm = { name: "HMAC", hash: `SHA-${keyLengthBits}`, length: keyLengthBits }, keyUsages = ["sign", "verify"];
      break;
    case "A128CBC-HS256":
    case "A192CBC-HS384":
    case "A256CBC-HS512":
      return crypto.getRandomValues(new Uint8Array(+alg.slice(-3) >> 3));
    case "A128KW":
    case "A192KW":
    case "A256KW":
      keyLengthBits = +alg.slice(1, 4), algorithm = { name: "AES-KW", length: keyLengthBits }, keyUsages = ["wrapKey", "unwrapKey"];
      break;
    case "A128GCMKW":
    case "A192GCMKW":
    case "A256GCMKW":
    case "A128GCM":
    case "A192GCM":
    case "A256GCM":
      keyLengthBits = +alg.slice(1, 4), algorithm = { name: "AES-GCM", length: keyLengthBits }, keyUsages = ["encrypt", "decrypt"];
      break;
    default:
      unsupportedAlg(algArgument);
  }
  return crypto.subtle.generateKey(algorithm, extractable ?? false, keyUsages);
}
var init_generate_secret = __esm({
  "node_modules/jose/dist/webapi/key/generate_secret.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_key_algorithm();
    init_key();
    __name(generateSecret, "generateSecret");
  }
});

// node_modules/jose/dist/webapi/index.js
var webapi_exports = {};
__export(webapi_exports, {
  CompactEncrypt: () => CompactEncrypt,
  CompactSign: () => CompactSign,
  EmbeddedJWK: () => EmbeddedJWK,
  EncryptJWT: () => EncryptJWT,
  FlattenedEncrypt: () => FlattenedEncrypt,
  FlattenedSign: () => FlattenedSign,
  GeneralEncrypt: () => GeneralEncrypt,
  GeneralSign: () => GeneralSign,
  SignJWT: () => SignJWT,
  UnsecuredJWT: () => UnsecuredJWT,
  base64url: () => base64url_exports,
  calculateJwkThumbprint: () => calculateJwkThumbprint,
  calculateJwkThumbprintUri: () => calculateJwkThumbprintUri,
  compactDecrypt: () => compactDecrypt,
  compactVerify: () => compactVerify,
  createLocalJWKSet: () => createLocalJWKSet,
  createRemoteJWKSet: () => createRemoteJWKSet,
  cryptoRuntime: () => cryptoRuntime,
  customFetch: () => customFetch,
  decodeJwt: () => decodeJwt,
  decodeProtectedHeader: () => decodeProtectedHeader,
  errors: () => errors_exports,
  exportJWK: () => exportJWK,
  exportPKCS8: () => exportPKCS8,
  exportSPKI: () => exportSPKI,
  flattenedDecrypt: () => flattenedDecrypt,
  flattenedVerify: () => flattenedVerify,
  generalDecrypt: () => generalDecrypt,
  generalVerify: () => generalVerify,
  generateKeyPair: () => generateKeyPair,
  generateSecret: () => generateSecret,
  importJWK: () => importJWK,
  importPKCS8: () => importPKCS8,
  importRawPublic: () => importRawPublic,
  importRawSeed: () => importRawSeed,
  importSPKI: () => importSPKI,
  importX509: () => importX509,
  jwksCache: () => jwksCache,
  jwtDecrypt: () => jwtDecrypt,
  jwtVerify: () => jwtVerify
});
var cryptoRuntime;
var init_webapi = __esm({
  "node_modules/jose/dist/webapi/index.js"() {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    init_decrypt();
    init_decrypt2();
    init_decrypt3();
    init_encrypt();
    init_verify();
    init_verify2();
    init_verify3();
    init_verify4();
    init_decrypt4();
    init_encrypt2();
    init_encrypt3();
    init_sign();
    init_sign2();
    init_sign3();
    init_sign4();
    init_encrypt4();
    init_thumbprint();
    init_embedded();
    init_local();
    init_remote();
    init_unsecured();
    init_export();
    init_import();
    init_decode_protected_header();
    init_decode_jwt();
    init_errors();
    init_generate_key_pair();
    init_generate_secret();
    init_base64url();
    cryptoRuntime = "WebCryptoAPI";
  }
});

// utils/jwt.js
var require_jwt = __commonJS({
  "utils/jwt.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { SignJWT: SignJWT2, jwtVerify: jwtVerify2 } = (init_webapi(), __toCommonJS(webapi_exports));
    var { getEnvVar } = require_runtimeEnv();
    var DEFAULT_EXPIRES_IN = "30d";
    function getJwtSecretBytes() {
      const secret = getEnvVar("JWT_SECRET");
      if (!secret) {
        const err = new Error("JWT_SECRET is not configured on the server");
        err.statusCode = 500;
        throw err;
      }
      return new TextEncoder().encode(String(secret));
    }
    __name(getJwtSecretBytes, "getJwtSecretBytes");
    async function signAuthToken(payload, expiresIn = DEFAULT_EXPIRES_IN) {
      const secretKey = getJwtSecretBytes();
      return new SignJWT2(payload).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setIssuedAt().setExpirationTime(expiresIn).sign(secretKey);
    }
    __name(signAuthToken, "signAuthToken");
    async function verifyAuthToken(token) {
      const secretKey = getJwtSecretBytes();
      const { payload } = await jwtVerify2(token, secretKey, {
        algorithms: ["HS256"]
      });
      return payload;
    }
    __name(verifyAuthToken, "verifyAuthToken");
    module.exports = {
      signAuthToken,
      verifyAuthToken
    };
  }
});

// middlewares/auth.js
var require_auth = __commonJS({
  "middlewares/auth.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_db();
    var { verifyAuthToken } = require_jwt();
    var authenticate = /* @__PURE__ */ __name(async (req, res, next) => {
      try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
          return res.status(401).json({ success: false, message: "Authentication required" });
        }
        const token = authHeader.split(" ")[1];
        let decoded;
        try {
          decoded = await verifyAuthToken(token);
        } catch (err) {
          if (err && err.statusCode === 500) {
            return res.status(500).json({ success: false, message: "Server authentication configuration error" });
          }
          return res.status(401).json({ success: false, message: "Invalid or expired token" });
        }
        const result = await db.query(
          `SELECT id, name, phone, email, email_verified_at, role, preferred_language, avatar_url, is_active, token_version 
       FROM users WHERE id = $1`,
          [decoded.userId]
        );
        if (result.rowCount === 0) {
          return res.status(401).json({ success: false, message: "User account not found" });
        }
        const user = result.rows[0];
        if (!user.is_active) {
          return res.status(403).json({ success: false, message: "Account has been deactivated" });
        }
        const tokenVer = decoded.tokenVersion ?? 0;
        const currentVer = user.token_version ?? 0;
        if (tokenVer !== currentVer) {
          return res.status(401).json({ success: false, message: "Session expired. Please sign in again." });
        }
        req.user = user;
        next();
      } catch (error3) {
        console.error("Auth middleware error:", error3);
        return res.status(500).json({ success: false, message: "Internal server error" });
      }
    }, "authenticate");
    module.exports = authenticate;
  }
});

// middlewares/roles.js
var require_roles = __commonJS({
  "middlewares/roles.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_db();
    var requireRole = /* @__PURE__ */ __name((...allowedRoles) => {
      return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
          return res.status(403).json({
            success: false,
            message: "Forbidden: You do not have permission to access this resource"
          });
        }
        next();
      };
    }, "requireRole");
    var requireOwner = /* @__PURE__ */ __name(async (req, res, next) => {
      if (!req.user || req.user.role !== "owner") {
        return res.status(403).json({ success: false, message: "Forbidden: Owner access required" });
      }
      try {
        const resRest = await db.query(
          `SELECT * FROM restaurants WHERE owner_id = $1`,
          [req.user.id]
        );
        if (resRest.rowCount === 0) {
          return res.status(404).json({
            success: false,
            message: "No restaurant found associated with this owner account"
          });
        }
        req.restaurant = resRest.rows[0];
        next();
      } catch (error3) {
        console.error("Owner tenant middleware error:", error3);
        return res.status(500).json({ success: false, message: "Internal server error" });
      }
    }, "requireOwner");
    var requireOwnerOrStaff = /* @__PURE__ */ __name(async (req, res, next) => {
      const role = req.user?.role;
      if (!role) return res.status(403).json({ success: false, message: "Forbidden" });
      try {
        if (role === "owner") {
          const resRest = await db.query(`SELECT * FROM restaurants WHERE owner_id = $1`, [req.user.id]);
          if (resRest.rowCount === 0) return res.status(404).json({ success: false, message: "No restaurant found" });
          req.restaurant = resRest.rows[0];
          req.staffRole = "owner";
          return next();
        }
        if (role === "rider" || role === "manager") {
          const resStaff = await db.query(
            `SELECT r.*, rs.role as staff_role, rs.is_active as staff_active 
         FROM restaurant_staff rs 
         JOIN restaurants r ON r.id = rs.restaurant_id 
         WHERE rs.user_id = $1 AND rs.is_active = TRUE`,
            [req.user.id]
          );
          if (resStaff.rowCount === 0) return res.status(403).json({ success: false, message: "Forbidden: No active staff record found" });
          req.restaurant = resStaff.rows[0];
          req.staffRole = role;
          return next();
        }
        return res.status(403).json({ success: false, message: "Forbidden" });
      } catch (error3) {
        console.error("requireOwnerOrStaff error:", error3);
        return res.status(500).json({ success: false, message: "Internal server error" });
      }
    }, "requireOwnerOrStaff");
    var requireOwnerOnly = /* @__PURE__ */ __name((req, res, next) => {
      if (req.user?.role !== "owner") {
        return res.status(403).json({ success: false, message: "Forbidden: Owner access required" });
      }
      next();
    }, "requireOwnerOnly");
    var requireManagerOrAbove = /* @__PURE__ */ __name((req, res, next) => {
      if (!["owner", "manager"].includes(req.user?.role)) {
        return res.status(403).json({ success: false, message: "Forbidden: Manager or Owner access required" });
      }
      next();
    }, "requireManagerOrAbove");
    var requireRiderOrAbove = /* @__PURE__ */ __name((req, res, next) => {
      if (!["owner", "manager", "rider"].includes(req.user?.role)) {
        return res.status(403).json({ success: false, message: "Forbidden: Staff or Owner access required" });
      }
      next();
    }, "requireRiderOrAbove");
    var requireAdmin = /* @__PURE__ */ __name((req, res, next) => {
      if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({ success: false, message: "Forbidden: Admin access required" });
      }
      next();
    }, "requireAdmin");
    var requireCustomer = /* @__PURE__ */ __name(async (req, res, next) => {
      if (!req.user || req.user.role !== "customer") {
        return res.status(403).json({ success: false, message: "Forbidden: Customer access required" });
      }
      try {
        const resCust = await db.query(
          `SELECT cp.*, r.name as restaurant_name, r.approval_status as restaurant_status, r.contact_phone as restaurant_phone, r.upi_id as restaurant_upi
       FROM customer_profiles cp
       LEFT JOIN restaurants r ON r.id = cp.restaurant_id
       WHERE cp.user_id = $1`,
          [req.user.id]
        );
        req.customerProfile = resCust.rowCount > 0 ? resCust.rows[0] : null;
        next();
      } catch (error3) {
        console.error("Customer profile middleware error:", error3);
        return res.status(500).json({ success: false, message: "Internal server error" });
      }
    }, "requireCustomer");
    module.exports = {
      requireRole,
      requireOwner,
      requireOwnerOrStaff,
      requireOwnerOnly,
      requireManagerOrAbove,
      requireRiderOrAbove,
      requireAdmin,
      requireCustomer
    };
  }
});

// services/r2StorageService.js
var require_r2StorageService = __commonJS({
  "services/r2StorageService.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var crypto2 = require_crypto2();
    var { getEnv } = require_runtimeEnv();
    var MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
    var ALLOWED_UPLOAD_FOLDERS = /* @__PURE__ */ new Set(["avatars", "restaurants", "dishes"]);
    var SAFE_FILENAME_REGEX = /^[a-zA-Z0-9._-]+$/;
    var APK_R2_KEY = "release-app/app-release.apk";
    var MIME_TO_EXT = {
      "image/jpeg": ".jpg",
      "image/png": ".png",
      "image/webp": ".webp"
    };
    var EXT_TO_MIME = {
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".png": "image/png",
      ".webp": "image/webp"
    };
    var r2BucketOverride = null;
    function setR2BucketOverride(bucket) {
      r2BucketOverride = bucket || null;
    }
    __name(setR2BucketOverride, "setR2BucketOverride");
    function getR2Bucket(reqOrEnv) {
      if (reqOrEnv && reqOrEnv.R2_BUCKET) return reqOrEnv.R2_BUCKET;
      if (reqOrEnv && reqOrEnv.r2Bucket) return reqOrEnv.r2Bucket;
      if (r2BucketOverride) return r2BucketOverride;
      const runtimeEnv = getEnv();
      if (runtimeEnv && runtimeEnv.R2_BUCKET) return runtimeEnv.R2_BUCKET;
      if (typeof globalThis !== "undefined" && globalThis.__R2_BUCKET__) {
        return globalThis.__R2_BUCKET__;
      }
      return null;
    }
    __name(getR2Bucket, "getR2Bucket");
    function detectImageMagicTypeFromBytes(bytes) {
      if (!bytes || bytes.length < 3) return null;
      if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) {
        return { mimeType: "image/jpeg", ext: ".jpg" };
      }
      if (bytes.length >= 8 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71 && bytes[4] === 13 && bytes[5] === 10 && bytes[6] === 26 && bytes[7] === 10) {
        return { mimeType: "image/png", ext: ".png" };
      }
      if (bytes.length >= 12 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) {
        return { mimeType: "image/webp", ext: ".webp" };
      }
      return null;
    }
    __name(detectImageMagicTypeFromBytes, "detectImageMagicTypeFromBytes");
    function generateUniqueSuffix() {
      if (typeof crypto2.randomUUID === "function") {
        return `${Date.now()}_${crypto2.randomUUID().replace(/-/g, "").slice(0, 12)}`;
      }
      return `${Date.now()}_${crypto2.randomBytes(6).toString("hex")}`;
    }
    __name(generateUniqueSuffix, "generateUniqueSuffix");
    function buildUploadObjectKey({ folder, entityPrefix, entityId, ext }) {
      if (!ALLOWED_UPLOAD_FOLDERS.has(folder)) {
        throw new Error("Invalid upload folder");
      }
      const safePrefix = String(entityPrefix || "item").replace(/[^a-zA-Z0-9_-]/g, "");
      const safeId = entityId !== void 0 && entityId !== null && String(entityId).trim() !== "" ? String(entityId).replace(/[^a-zA-Z0-9_-]/g, "") : "temp";
      const safeExt = MIME_TO_EXT[EXT_TO_MIME[ext]] || ".jpg";
      const filename = `${safePrefix}_${safeId}_${generateUniqueSuffix()}${safeExt}`;
      const key = `uploads/${folder}/${filename}`;
      return { key, filename, url: `/${key}` };
    }
    __name(buildUploadObjectKey, "buildUploadObjectKey");
    async function extractFileBytes(file) {
      if (!file) return null;
      if (file.buffer) {
        return file.buffer instanceof Uint8Array ? file.buffer : new Uint8Array(file.buffer);
      }
      if (typeof file.arrayBuffer === "function") {
        const ab = await file.arrayBuffer();
        return new Uint8Array(ab);
      }
      return null;
    }
    __name(extractFileBytes, "extractFileBytes");
    async function uploadImageToR2(r2Bucket, file, { folder, entityPrefix, entityId }) {
      if (!r2Bucket) {
        const err = new Error("R2 storage binding (R2_BUCKET) is not configured");
        err.statusCode = 503;
        throw err;
      }
      const bytes = await extractFileBytes(file);
      if (!bytes || bytes.byteLength === 0) {
        const err = new Error("No image file provided");
        err.statusCode = 400;
        throw err;
      }
      if (bytes.byteLength > MAX_IMAGE_SIZE_BYTES) {
        const err = new Error("Image is too large. Maximum allowed size is 5 MB.");
        err.statusCode = 400;
        throw err;
      }
      const detected = detectImageMagicTypeFromBytes(bytes);
      if (!detected) {
        const err = new Error("Invalid image file content. Only JPEG, PNG, and WebP images are allowed.");
        err.statusCode = 400;
        throw err;
      }
      const { key, filename, url } = buildUploadObjectKey({
        folder,
        entityPrefix,
        entityId,
        ext: detected.ext
      });
      await r2Bucket.put(key, bytes, {
        httpMetadata: {
          contentType: detected.mimeType,
          cacheControl: "public, max-age=31536000, immutable"
        }
      });
      return {
        key,
        filename,
        url,
        contentType: detected.mimeType,
        size: bytes.byteLength
      };
    }
    __name(uploadImageToR2, "uploadImageToR2");
    function resolveSafeUploadKey(folder, filename) {
      if (!ALLOWED_UPLOAD_FOLDERS.has(folder)) return null;
      if (!filename || typeof filename !== "string") return null;
      if (!SAFE_FILENAME_REGEX.test(filename) || filename.includes("..")) return null;
      return `uploads/${folder}/${filename}`;
    }
    __name(resolveSafeUploadKey, "resolveSafeUploadKey");
    function r2KeyFromUploadUrl(urlPath) {
      if (!urlPath || typeof urlPath !== "string") return null;
      const match = urlPath.match(/^\/uploads\/(avatars|restaurants|dishes)\/([a-zA-Z0-9._-]+)$/);
      if (!match) return null;
      const [, folder, filename] = match;
      return resolveSafeUploadKey(folder, filename);
    }
    __name(r2KeyFromUploadUrl, "r2KeyFromUploadUrl");
    function inferContentTypeFromFilename(filename) {
      const lower = String(filename || "").toLowerCase();
      const dotIdx = lower.lastIndexOf(".");
      if (dotIdx === -1) return "application/octet-stream";
      return EXT_TO_MIME[lower.slice(dotIdx)] || "application/octet-stream";
    }
    __name(inferContentTypeFromFilename, "inferContentTypeFromFilename");
    async function getImageFromR2(r2Bucket, folder, filename) {
      const key = resolveSafeUploadKey(folder, filename);
      if (!key || !r2Bucket) return null;
      const obj = await r2Bucket.get(key);
      if (!obj) return null;
      return {
        key,
        object: obj,
        contentType: obj.httpMetadata?.contentType || inferContentTypeFromFilename(filename),
        cacheControl: obj.httpMetadata?.cacheControl || "public, max-age=31536000, immutable"
      };
    }
    __name(getImageFromR2, "getImageFromR2");
    async function deleteR2ObjectByUrl(r2Bucket, urlPath) {
      if (!r2Bucket) return;
      const key = r2KeyFromUploadUrl(urlPath);
      if (!key) return;
      try {
        await r2Bucket.delete(key);
      } catch (err) {
        console.error("R2 delete error:", err.message);
      }
    }
    __name(deleteR2ObjectByUrl, "deleteR2ObjectByUrl");
    async function safeDeleteR2UploadIfUnreferenced(db, r2Bucket, urlPath) {
      if (!urlPath || typeof urlPath !== "string" || !urlPath.startsWith("/uploads/")) {
        return;
      }
      try {
        const refCheck = await db.query(
          `SELECT 1 FROM users WHERE avatar_url = $1
       UNION ALL
       SELECT 1 FROM restaurants WHERE photo_url = $1 OR logo_url = $1
       UNION ALL
       SELECT 1 FROM food_items WHERE photo_url = $1
       LIMIT 1`,
          [urlPath]
        );
        if (refCheck.rowCount === 0) {
          await deleteR2ObjectByUrl(r2Bucket, urlPath);
        }
      } catch (err) {
        console.error("safeDeleteR2UploadIfUnreferenced error:", err);
      }
    }
    __name(safeDeleteR2UploadIfUnreferenced, "safeDeleteR2UploadIfUnreferenced");
    async function headApkFromR2(r2Bucket) {
      if (!r2Bucket) return null;
      if (typeof r2Bucket.head === "function") {
        return r2Bucket.head(APK_R2_KEY);
      }
      const obj = await r2Bucket.get(APK_R2_KEY);
      return obj || null;
    }
    __name(headApkFromR2, "headApkFromR2");
    async function getApkFromR2(r2Bucket) {
      if (!r2Bucket) return null;
      return r2Bucket.get(APK_R2_KEY);
    }
    __name(getApkFromR2, "getApkFromR2");
    module.exports = {
      MAX_IMAGE_SIZE_BYTES,
      ALLOWED_UPLOAD_FOLDERS,
      APK_R2_KEY,
      setR2BucketOverride,
      getR2Bucket,
      detectImageMagicTypeFromBytes,
      buildUploadObjectKey,
      uploadImageToR2,
      resolveSafeUploadKey,
      r2KeyFromUploadUrl,
      getImageFromR2,
      deleteR2ObjectByUrl,
      safeDeleteR2UploadIfUnreferenced,
      headApkFromR2,
      getApkFromR2
    };
  }
});

// middlewares/upload.js
var require_upload = __commonJS({
  "middlewares/upload.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var {
      MAX_IMAGE_SIZE_BYTES,
      detectImageMagicTypeFromBytes,
      getR2Bucket,
      safeDeleteR2UploadIfUnreferenced
    } = require_r2StorageService();
    var ALLOWED_MIME_TYPES = /* @__PURE__ */ new Set([
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "application/octet-stream"
    ]);
    var ALLOWED_EXTENSIONS = /* @__PURE__ */ new Set([".jpg", ".jpeg", ".png", ".webp"]);
    function getExtension(filename = "") {
      const idx = String(filename).lastIndexOf(".");
      return idx === -1 ? "" : String(filename).slice(idx).toLowerCase();
    }
    __name(getExtension, "getExtension");
    function validateUploadedFile(file) {
      if (!file) return null;
      const size = file.size ?? file.buffer?.byteLength ?? 0;
      if (size > MAX_IMAGE_SIZE_BYTES) {
        return "Image is too large. Maximum allowed size is 5 MB.";
      }
      const mime = (file.mimetype || "").toLowerCase();
      const ext = getExtension(file.originalname || "");
      if (mime === "application/octet-stream") {
        if (ext && !ALLOWED_EXTENSIONS.has(ext)) {
          return "Invalid file type. Only JPEG, PNG, and WebP images are allowed.";
        }
      } else if (mime && !ALLOWED_MIME_TYPES.has(mime)) {
        return "Invalid file type. Only JPEG, PNG, and WebP images are allowed.";
      }
      const detected = detectImageMagicTypeFromBytes(file.buffer);
      if (!detected) {
        return "Invalid image file content. Only JPEG, PNG, and WebP images are allowed.";
      }
      file.detectedMimeType = detected.mimeType;
      file.detectedExt = detected.ext;
      return null;
    }
    __name(validateUploadedFile, "validateUploadedFile");
    function validateRequestImages(req) {
      const files = [];
      if (req.file) files.push(req.file);
      if (req.files) {
        if (Array.isArray(req.files)) {
          files.push(...req.files);
        } else {
          for (const arr of Object.values(req.files)) {
            if (Array.isArray(arr)) files.push(...arr);
          }
        }
      }
      for (const f of files) {
        const err = validateUploadedFile(f);
        if (err) return err;
      }
      return null;
    }
    __name(validateRequestImages, "validateRequestImages");
    function handleSingleImageUpload(_uploader, fieldName, handler) {
      return (req, res) => {
        if (!req.file && req.files && !Array.isArray(req.files) && req.files[fieldName]?.[0]) {
          req.file = req.files[fieldName][0];
        }
        const magicErr = validateRequestImages(req);
        if (magicErr) {
          return res.status(400).json({ success: false, message: magicErr });
        }
        return handler(req, res);
      };
    }
    __name(handleSingleImageUpload, "handleSingleImageUpload");
    async function safeDeleteUploadIfUnreferenced(db, urlPath, r2Bucket) {
      return safeDeleteR2UploadIfUnreferenced(db, r2Bucket || getR2Bucket(), urlPath);
    }
    __name(safeDeleteUploadIfUnreferenced, "safeDeleteUploadIfUnreferenced");
    module.exports = {
      MAX_IMAGE_SIZE_BYTES,
      validateUploadedFile,
      validateRequestImages,
      handleSingleImageUpload,
      safeDeleteUploadIfUnreferenced
    };
  }
});

// services/notificationService.js
var require_notificationService = __commonJS({
  "services/notificationService.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_db();
    var NOTIFICATION_TEMPLATES = {
      order_placed_customer: {
        en: {
          title: "Order Placed Successfully",
          body: /* @__PURE__ */ __name((data) => `Your order #${data.orderId} with ${data.restaurantName} for \u20B9${data.totalAmount} has been placed.`, "body")
        },
        hi: {
          title: "\u0911\u0930\u094D\u0921\u0930 \u0938\u092B\u0932\u0924\u093E\u092A\u0942\u0930\u094D\u0935\u0915 \u0926\u0930\u094D\u091C",
          body: /* @__PURE__ */ __name((data) => `${data.restaurantName} \u0915\u0947 \u0938\u093E\u0925 \u0906\u092A\u0915\u093E \u0911\u0930\u094D\u0921\u0930 #${data.orderId} (\u20B9${data.totalAmount}) \u0926\u0930\u094D\u091C \u0939\u094B \u0917\u092F\u093E \u0939\u0948\u0964`, "body")
        },
        gu: {
          title: "\u0A93\u0AB0\u0ACD\u0AA1\u0AB0 \u0AB8\u0AAB\u0AB3\u0AA4\u0ABE\u0AAA\u0AC2\u0AB0\u0ACD\u0AB5\u0A95 \u0AAE\u0AC2\u0A95\u0ABE\u0AAF\u0ACB",
          body: /* @__PURE__ */ __name((data) => `${data.restaurantName} \u0AB8\u0ABE\u0AA5\u0AC7 \u0AA4\u0AAE\u0ABE\u0AB0\u0ACB \u0A93\u0AB0\u0ACD\u0AA1\u0AB0 #${data.orderId} (\u20B9${data.totalAmount}) \u0AB8\u0AAB\u0AB3\u0AA4\u0ABE\u0AAA\u0AC2\u0AB0\u0ACD\u0AB5\u0A95 \u0AAE\u0AC1\u0A95\u0ABE\u0A88 \u0A97\u0AAF\u0ACB \u0A9B\u0AC7.`, "body")
        }
      },
      order_placed_owner: {
        en: {
          title: "New Incoming Order",
          body: /* @__PURE__ */ __name((data) => `New order #${data.orderId} received for \u20B9${data.totalAmount} (${data.paymentMethod.toUpperCase()}).`, "body")
        },
        hi: {
          title: "\u0928\u092F\u093E \u0911\u0930\u094D\u0921\u0930 \u092A\u094D\u0930\u093E\u092A\u094D\u0924 \u0939\u0941\u0906",
          body: /* @__PURE__ */ __name((data) => `\u20B9${data.totalAmount} (${data.paymentMethod.toUpperCase()}) \u0915\u093E \u0928\u092F\u093E \u0911\u0930\u094D\u0921\u0930 #${data.orderId} \u092A\u094D\u0930\u093E\u092A\u094D\u0924 \u0939\u0941\u0906 \u0939\u0948\u0964`, "body")
        },
        gu: {
          title: "\u0AA8\u0AB5\u0ACB \u0A93\u0AB0\u0ACD\u0AA1\u0AB0 \u0AAE\u0AB3\u0ACD\u0AAF\u0ACB",
          body: /* @__PURE__ */ __name((data) => `\u20B9${data.totalAmount} (${data.paymentMethod.toUpperCase()}) \u0AAE\u0ABE\u0A9F\u0AC7 \u0AA8\u0AB5\u0ACB \u0A93\u0AB0\u0ACD\u0AA1\u0AB0 #${data.orderId} \u0AAE\u0AB3\u0ACD\u0AAF\u0ACB \u0A9B\u0AC7.`, "body")
        }
      },
      order_cancelled_customer: {
        en: {
          title: "Order Cancelled",
          body: /* @__PURE__ */ __name((data) => `Your order #${data.orderId} was cancelled.${data.reason ? ` Reason: ${data.reason}` : ""}`, "body")
        },
        hi: {
          title: "\u0911\u0930\u094D\u0921\u0930 \u0930\u0926\u094D\u0926 \u0915\u093F\u092F\u093E \u0917\u092F\u093E",
          body: /* @__PURE__ */ __name((data) => `\u0906\u092A\u0915\u093E \u0911\u0930\u094D\u0921\u0930 #${data.orderId} \u0930\u0926\u094D\u0926 \u0915\u0930 \u0926\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964${data.reason ? ` \u0915\u093E\u0930\u0923: ${data.reason}` : ""}`, "body")
        },
        gu: {
          title: "\u0A93\u0AB0\u0ACD\u0AA1\u0AB0 \u0AB0\u0AA6 \u0A95\u0AB0\u0AB5\u0ABE\u0AAE\u0ABE\u0A82 \u0A86\u0AB5\u0ACD\u0AAF\u0ACB",
          body: /* @__PURE__ */ __name((data) => `\u0AA4\u0AAE\u0ABE\u0AB0\u0ACB \u0A93\u0AB0\u0ACD\u0AA1\u0AB0 #${data.orderId} \u0AB0\u0AA6 \u0A95\u0AB0\u0AB5\u0ABE\u0AAE\u0ABE\u0A82 \u0A86\u0AB5\u0ACD\u0AAF\u0ACB \u0A9B\u0AC7.${data.reason ? ` \u0A95\u0ABE\u0AB0\u0AA3: ${data.reason}` : ""}`, "body")
        }
      },
      order_cancelled_owner: {
        en: {
          title: "Order Cancelled",
          body: /* @__PURE__ */ __name((data) => `Order #${data.orderId} has been cancelled.${data.reason ? ` Reason: ${data.reason}` : ""}`, "body")
        },
        hi: {
          title: "\u0911\u0930\u094D\u0921\u0930 \u0930\u0926\u094D\u0926 \u0939\u0941\u0906",
          body: /* @__PURE__ */ __name((data) => `\u0911\u0930\u094D\u0921\u0930 #${data.orderId} \u0930\u0926\u094D\u0926 \u0939\u094B \u0917\u092F\u093E \u0939\u0948\u0964${data.reason ? ` \u0915\u093E\u0930\u0923: ${data.reason}` : ""}`, "body")
        },
        gu: {
          title: "\u0A93\u0AB0\u0ACD\u0AA1\u0AB0 \u0AB0\u0AA6 \u0AA5\u0AAF\u0ACB",
          body: /* @__PURE__ */ __name((data) => `\u0A93\u0AB0\u0ACD\u0AA1\u0AB0 #${data.orderId} \u0AB0\u0AA6 \u0A95\u0AB0\u0AB5\u0ABE\u0AAE\u0ABE\u0A82 \u0A86\u0AB5\u0ACD\u0AAF\u0ACB \u0A9B\u0AC7.${data.reason ? ` \u0A95\u0ABE\u0AB0\u0AA3: ${data.reason}` : ""}`, "body")
        }
      },
      order_revived_owner: {
        en: {
          title: "Order Revived & Active",
          body: /* @__PURE__ */ __name((data) => `Order #${data.orderId} has been revived and restored to active/pending status.`, "body")
        },
        hi: {
          title: "\u0911\u0930\u094D\u0921\u0930 \u092A\u0941\u0928\u0903 \u0938\u0915\u094D\u0930\u093F\u092F \u0915\u093F\u092F\u093E \u0917\u092F\u093E",
          body: /* @__PURE__ */ __name((data) => `\u0911\u0930\u094D\u0921\u0930 #${data.orderId} \u0915\u094B \u092A\u0941\u0928\u0903 \u0938\u0915\u094D\u0930\u093F\u092F/\u0932\u0902\u092C\u093F\u0924 \u0938\u094D\u0925\u093F\u0924\u093F \u092E\u0947\u0902 \u092C\u0939\u093E\u0932 \u0915\u0930 \u0926\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964`, "body")
        },
        gu: {
          title: "\u0A93\u0AB0\u0ACD\u0AA1\u0AB0 \u0AAB\u0AB0\u0AC0 \u0AB8\u0A95\u0ACD\u0AB0\u0ABF\u0AAF \u0A95\u0AB0\u0ACD\u0AAF\u0ACB",
          body: /* @__PURE__ */ __name((data) => `\u0A93\u0AB0\u0ACD\u0AA1\u0AB0 #${data.orderId} \u0AA8\u0AC7 \u0AAB\u0AB0\u0AC0\u0AA5\u0AC0 \u0AB8\u0A95\u0ACD\u0AB0\u0ABF\u0AAF/\u0AAA\u0AC7\u0AA8\u0ACD\u0AA1\u0ABF\u0A82\u0A97 \u0AB8\u0ACD\u0AA5\u0ABF\u0AA4\u0ABF\u0AAE\u0ABE\u0A82 \u0AAA\u0AC1\u0AA8\u0A83\u0AB8\u0ACD\u0AA5\u0ABE\u0AAA\u0ABF\u0AA4 \u0A95\u0AB0\u0AB5\u0ABE\u0AAE\u0ABE\u0A82 \u0A86\u0AB5\u0ACD\u0AAF\u0ACB \u0A9B\u0AC7.`, "body")
        }
      },
      restaurant_approved_owner: {
        en: {
          title: "Restaurant Onboarding Approved!",
          body: /* @__PURE__ */ __name((data) => `Great news! "${data.restaurantName}" has been approved by platform administration. You can now publish menus.`, "body")
        },
        hi: {
          title: "\u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F \u0911\u0928\u092C\u094B\u0930\u094D\u0921\u093F\u0902\u0917 \u0938\u094D\u0935\u0940\u0915\u0943\u0924!",
          body: /* @__PURE__ */ __name((data) => `\u092C\u0927\u093E\u0908! "${data.restaurantName}" \u0915\u094B \u092A\u094D\u0932\u0947\u091F\u092B\u0949\u0930\u094D\u092E \u092A\u094D\u0930\u0936\u093E\u0938\u0928 \u0926\u094D\u0935\u093E\u0930\u093E \u0905\u0928\u0941\u092E\u094B\u0926\u093F\u0924 \u0915\u0930 \u0926\u093F\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964`, "body")
        },
        gu: {
          title: "\u0AB0\u0AC7\u0AB8\u0ACD\u0A9F\u0ACB\u0AB0\u0AA8\u0ACD\u0A9F \u0AAE\u0A82\u0A9C\u0AC2\u0AB0 \u0AA5\u0AAF\u0AC7\u0AB2 \u0A9B\u0AC7!",
          body: /* @__PURE__ */ __name((data) => `\u0A85\u0AAD\u0ABF\u0AA8\u0A82\u0AA6\u0AA8! "${data.restaurantName}" \u0AA8\u0AC7 \u0AAA\u0ACD\u0AB2\u0AC7\u0A9F\u0AAB\u0ACB\u0AB0\u0ACD\u0AAE \u0A8F\u0AA1\u0AAE\u0ABF\u0AA8\u0ABF\u0AB8\u0ACD\u0A9F\u0ACD\u0AB0\u0AC7\u0AB6\u0AA8 \u0AA6\u0ACD\u0AB5\u0ABE\u0AB0\u0ABE \u0AAE\u0A82\u0A9C\u0AC2\u0AB0 \u0A95\u0AB0\u0AB5\u0ABE\u0AAE\u0ABE\u0A82 \u0A86\u0AB5\u0ACD\u0AAF\u0AC1\u0A82 \u0A9B\u0AC7.`, "body")
        }
      },
      approval_request_admin: {
        en: {
          title: "New Restaurant Approval Request",
          body: /* @__PURE__ */ __name((data) => `New restaurant "${data.restaurantName}" registered by ${data.ownerName} (${data.ownerPhone}). Awaiting approval.`, "body")
        },
        hi: {
          title: "\u0928\u092F\u093E \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F \u0905\u0928\u0941\u092E\u094B\u0926\u0928 \u0905\u0928\u0941\u0930\u094B\u0927",
          body: /* @__PURE__ */ __name((data) => `${data.ownerName} (${data.ownerPhone}) \u0926\u094D\u0935\u093E\u0930\u093E \u0928\u092F\u093E \u0930\u0947\u0938\u094D\u091F\u094B\u0930\u0947\u0902\u091F "${data.restaurantName}" \u092A\u0902\u091C\u0940\u0915\u0943\u0924 \u0915\u093F\u092F\u093E \u0917\u092F\u093E\u0964`, "body")
        },
        gu: {
          title: "\u0AA8\u0AB5\u0AC0 \u0AB0\u0AC7\u0AB8\u0ACD\u0A9F\u0ACB\u0AB0\u0AA8\u0ACD\u0A9F \u0AAE\u0A82\u0A9C\u0AC2\u0AB0\u0AC0 \u0AB5\u0ABF\u0AA8\u0A82\u0AA4\u0AC0",
          body: /* @__PURE__ */ __name((data) => `${data.ownerName} (${data.ownerPhone}) \u0AA6\u0ACD\u0AB5\u0ABE\u0AB0\u0ABE \u0AA8\u0AB5\u0AC0 \u0AB0\u0AC7\u0AB8\u0ACD\u0A9F\u0ACB\u0AB0\u0AA8\u0ACD\u0A9F "${data.restaurantName}" \u0AA8\u0ACB\u0A82\u0AA7\u0ABE\u0AAF\u0AC7\u0AB2 \u0A9B\u0AC7.`, "body")
        }
      },
      new_menu_posted_customer: {
        en: {
          title: "Today's Menu is Live!",
          body: /* @__PURE__ */ __name((data) => `${data.restaurantName} posted today's menu: ${data.menuName || "Fresh Home Thali"}. Place your order now!`, "body")
        },
        hi: {
          title: "\u0906\u091C \u0915\u093E \u092E\u0947\u0928\u0942 \u0909\u092A\u0932\u092C\u094D\u0927 \u0939\u0948!",
          body: /* @__PURE__ */ __name((data) => `${data.restaurantName} \u0928\u0947 \u0906\u091C \u0915\u093E \u092E\u0947\u0928\u0942 \u092A\u094B\u0938\u094D\u091F \u0915\u093F\u092F\u093E: ${data.menuName || "\u0924\u093E\u091C\u093C\u093E \u0925\u093E\u0932\u0940"}\u0964 \u0905\u092D\u0940 \u0911\u0930\u094D\u0921\u0930 \u0915\u0930\u0947\u0902!`, "body")
        },
        gu: {
          title: "\u0A86\u0A9C\u0AA8\u0AC1\u0A82 \u0AAE\u0AC7\u0AA8\u0AC1 \u0AB2\u0ABE\u0A88\u0AB5 \u0A9B\u0AC7!",
          body: /* @__PURE__ */ __name((data) => `${data.restaurantName} \u0A8F \u0A86\u0A9C\u0AA8\u0AC1\u0A82 \u0AAE\u0AC7\u0AA8\u0AC1 \u0AAA\u0ACB\u0AB8\u0ACD\u0A9F \u0A95\u0AB0\u0ACD\u0AAF\u0AC1\u0A82 \u0A9B\u0AC7: ${data.menuName || "\u0A97\u0AB0\u0AAE\u0ABE \u0A97\u0AB0\u0AAE \u0AA5\u0ABE\u0AB3\u0AC0"}. \u0AB9\u0AAE\u0AA3\u0ABE\u0A82 \u0A9C \u0A93\u0AB0\u0ACD\u0AA1\u0AB0 \u0A95\u0AB0\u0ACB!`, "body")
        }
      }
    };
    var NotificationService = class {
      static {
        __name(this, "NotificationService");
      }
      /**
       * Helper to resolve localized title and body
       */
      static getLocalizedContent(templateKey, lang, data) {
        const template = NOTIFICATION_TEMPLATES[templateKey];
        if (!template) {
          return {
            title: data.defaultTitle || "Dream Thali Notification",
            message: data.defaultBody || ""
          };
        }
        const resolvedLang = template[lang] ? lang : "en";
        const loc = template[resolvedLang];
        return {
          title: loc.title,
          message: loc.body(data)
        };
      }
      /**
       * Insert notification into DB and track for push dispatch
       */
      static async createNotification(clientOrDb, { userId, orderId = null, paymentId = null, type, title: title2, message: message2 }) {
        const runner = clientOrDb || db;
        const res = await runner.query(
          `INSERT INTO notifications (user_id, order_id, payment_id, notification_type, title, message)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
          [userId, orderId, paymentId, type, title2, message2]
        );
        return res.rows[0];
      }
      /**
       * Fetch user's preferred language
       */
      static async getUserLanguage(clientOrDb, userId) {
        const runner = clientOrDb || db;
        const res = await runner.query(
          "SELECT preferred_language FROM users WHERE id = $1",
          [userId]
        );
        return res.rows[0]?.preferred_language || "en";
      }
      /**
       * 1. Order Placed event: Notifies Customer and Restaurant Owner
       */
      static async notifyOrderPlaced(clientOrDb, { order, restaurant, customer }) {
        const customerLang = customer && customer.preferred_language || "en";
        const custContent = this.getLocalizedContent("order_placed_customer", customerLang, {
          orderId: order.id,
          restaurantName: restaurant.name,
          totalAmount: parseFloat(order.total_amount).toFixed(2)
        });
        const custNotif = await this.createNotification(clientOrDb, {
          userId: customer ? customer.id : order.customer_id,
          orderId: order.id,
          type: "order_placed",
          title: custContent.title,
          message: custContent.message
        });
        const ownerLang = await this.getUserLanguage(clientOrDb, restaurant.owner_id);
        const ownerContent = this.getLocalizedContent("order_placed_owner", ownerLang, {
          orderId: order.id,
          totalAmount: parseFloat(order.total_amount).toFixed(2),
          paymentMethod: order.payment_method || "COD"
        });
        const ownerNotif = await this.createNotification(clientOrDb, {
          userId: restaurant.owner_id,
          orderId: order.id,
          type: "new_order",
          title: ownerContent.title,
          message: ownerContent.message
        });
        return { customerNotification: custNotif, ownerNotification: ownerNotif };
      }
      /**
       * 2. Order Cancelled event: Notifies Customer and Restaurant Owner
       */
      static async notifyOrderCancelled(clientOrDb, { order, restaurant, customerId, reason }) {
        const customerLang = await this.getUserLanguage(clientOrDb, customerId);
        const custContent = this.getLocalizedContent("order_cancelled_customer", customerLang, {
          orderId: order.id,
          reason
        });
        const custNotif = await this.createNotification(clientOrDb, {
          userId: customerId,
          orderId: order.id,
          type: "order_cancelled",
          title: custContent.title,
          message: custContent.message
        });
        if (restaurant && restaurant.owner_id) {
          const ownerLang = await this.getUserLanguage(clientOrDb, restaurant.owner_id);
          const ownerContent = this.getLocalizedContent("order_cancelled_owner", ownerLang, {
            orderId: order.id,
            reason
          });
          await this.createNotification(clientOrDb, {
            userId: restaurant.owner_id,
            orderId: order.id,
            type: "order_cancelled",
            title: ownerContent.title,
            message: ownerContent.message
          });
        }
        return custNotif;
      }
      /**
       * 3. Order Revived event: Notifies Restaurant Owner
       */
      static async notifyOrderRevived(clientOrDb, { order, restaurant }) {
        const ownerLang = await this.getUserLanguage(clientOrDb, restaurant.owner_id);
        const content = this.getLocalizedContent("order_revived_owner", ownerLang, {
          orderId: order.id
        });
        return await this.createNotification(clientOrDb, {
          userId: restaurant.owner_id,
          orderId: order.id,
          type: "order_revived",
          title: content.title,
          message: content.message
        });
      }
      /**
       * 4. Restaurant Approved event: Notifies Restaurant Owner
       */
      static async notifyRestaurantApproved(clientOrDb, { restaurant, ownerId }) {
        const targetOwnerId = ownerId || restaurant.owner_id;
        const ownerLang = await this.getUserLanguage(clientOrDb, targetOwnerId);
        const content = this.getLocalizedContent("restaurant_approved_owner", ownerLang, {
          restaurantName: restaurant.name
        });
        return await this.createNotification(clientOrDb, {
          userId: targetOwnerId,
          type: "restaurant_approved",
          title: content.title,
          message: content.message
        });
      }
      /**
       * 5. Approval Request Received: Notifies Platform Administrator(s)
       */
      static async notifyApprovalRequestReceived(clientOrDb, { restaurant, owner }) {
        const runner = clientOrDb || db;
        const adminsRes = await runner.query(
          "SELECT id, preferred_language FROM users WHERE role = 'admin'"
        );
        const notifications = [];
        for (const admin of adminsRes.rows) {
          const content = this.getLocalizedContent("approval_request_admin", admin.preferred_language || "en", {
            restaurantName: restaurant.name,
            ownerName: owner.name,
            ownerPhone: owner.phone
          });
          const notif = await this.createNotification(clientOrDb, {
            userId: admin.id,
            type: "restaurant_approval_request",
            title: content.title,
            message: content.message
          });
          notifications.push(notif);
        }
        return notifications;
      }
      /**
       * 6. New Menu Posted event: Notifies all Customers linked to that restaurant
       */
      static async notifyNewMenuPosted(clientOrDb, { dailyMenu, restaurant }) {
        const runner = clientOrDb || db;
        const customersRes = await runner.query(
          `SELECT u.id, u.preferred_language 
       FROM users u
       JOIN customer_profiles cp ON cp.user_id = u.id
       WHERE cp.restaurant_id = $1 AND u.role = 'customer'`,
          [restaurant.id]
        );
        const notifications = [];
        for (const customer of customersRes.rows) {
          const content = this.getLocalizedContent(
            "new_menu_posted_customer",
            customer.preferred_language || "en",
            {
              restaurantName: restaurant.name,
              menuName: dailyMenu.title_en || dailyMenu.name_en_snapshot || "Daily Special Thali"
            }
          );
          const notif = await this.createNotification(clientOrDb, {
            userId: customer.id,
            type: "new_menu_posted",
            title: content.title,
            message: content.message
          });
          notifications.push(notif);
        }
        return notifications;
      }
      /**
       * Register or update Android device push token
       */
      static async registerDeviceToken(clientOrDb, { userId, token, platform: platform2 = "android" }) {
        const runner = clientOrDb || db;
        const res = await runner.query(
          `INSERT INTO user_device_tokens (user_id, token, platform, updated_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (user_id, token) 
       DO UPDATE SET platform = EXCLUDED.platform, updated_at = NOW()
       RETURNING *`,
          [userId, token, platform2]
        );
        return res.rows[0];
      }
      /**
       * Retrieve notifications for user (with tenant / user isolation)
       */
      static async getUserNotifications(clientOrDb, { userId, unreadOnly = false, limit = 50, offset = 0 }) {
        const runner = clientOrDb || db;
        let query = `
      SELECT id, user_id, order_id, payment_id, notification_type, title, message, is_read, created_at, read_at
      FROM notifications
      WHERE user_id = $1
    `;
        const params = [userId];
        if (unreadOnly) {
          query += ` AND is_read = FALSE`;
        }
        query += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
        params.push(limit, offset);
        const notifRes = await runner.query(query, params);
        const countRes = await runner.query(
          `SELECT COUNT(*) as total, 
              COUNT(*) FILTER (WHERE is_read = FALSE) as unread
       FROM notifications
       WHERE user_id = $1`,
          [userId]
        );
        return {
          notifications: notifRes.rows,
          total: parseInt(countRes.rows[0].total, 10),
          unread: parseInt(countRes.rows[0].unread, 10)
        };
      }
      /**
       * Mark single notification as read
       */
      static async markAsRead(clientOrDb, { notificationId, userId }) {
        const runner = clientOrDb || db;
        const res = await runner.query(
          `UPDATE notifications 
       SET is_read = TRUE, read_at = NOW()
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
          [notificationId, userId]
        );
        return res.rows[0] || null;
      }
      /**
       * Mark all notifications as read for user
       */
      static async markAllAsRead(clientOrDb, { userId }) {
        const runner = clientOrDb || db;
        const res = await runner.query(
          `UPDATE notifications 
       SET is_read = TRUE, read_at = NOW()
       WHERE user_id = $1 AND is_read = FALSE
       RETURNING id`,
          [userId]
        );
        return { markedCount: res.rowCount };
      }
    };
    module.exports = NotificationService;
  }
});

// services/mailService.js
var require_mailService = __commonJS({
  "services/mailService.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { getEnvVar } = require_runtimeEnv();
    var customTransportOverride = null;
    function isPlaceholder(val) {
      if (!val) return true;
      const lower = String(val).trim().toLowerCase();
      return !lower || lower.includes("your_google_") || lower.includes("your_email") || lower.includes("your_app_password") || lower.includes("re_your_api_key_here");
    }
    __name(isPlaceholder, "isPlaceholder");
    function escapeHtml(str) {
      return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    __name(escapeHtml, "escapeHtml");
    function getMailConfig(envOverride = null) {
      const read2 = /* @__PURE__ */ __name((key) => envOverride && envOverride[key] !== void 0 ? envOverride[key] : getEnvVar(key, ""), "read");
      return {
        gmailUser: String(read2("GMAIL_USER") || "").trim(),
        clientId: String(read2("GOOGLE_CLIENT_ID") || "").trim(),
        clientSecret: String(read2("GOOGLE_CLIENT_SECRET") || "").trim(),
        redirectUri: String(read2("GOOGLE_REDIRECT_URI") || "").trim(),
        refreshToken: String(read2("GOOGLE_REFRESH_TOKEN") || "").trim()
      };
    }
    __name(getMailConfig, "getMailConfig");
    function isConfigured(envOverride = null) {
      if (customTransportOverride) return true;
      const cfg = getMailConfig(envOverride);
      return !isPlaceholder(cfg.gmailUser) && !isPlaceholder(cfg.clientId) && !isPlaceholder(cfg.clientSecret) && !isPlaceholder(cfg.refreshToken);
    }
    __name(isConfigured, "isConfigured");
    function getDiagnosticSummary(envOverride = null) {
      const cfg = getMailConfig(envOverride);
      return {
        provider: "gmail_api",
        configured: isConfigured(envOverride),
        gmailUser: isPlaceholder(cfg.gmailUser) ? null : cfg.gmailUser,
        clientIdConfigured: !isPlaceholder(cfg.clientId),
        clientSecretConfigured: !isPlaceholder(cfg.clientSecret),
        redirectUriConfigured: !isPlaceholder(cfg.redirectUri),
        refreshTokenConfigured: !isPlaceholder(cfg.refreshToken)
      };
    }
    __name(getDiagnosticSummary, "getDiagnosticSummary");
    function getRecoveryPageUrl(envOverride = null) {
      const rawBase = envOverride && envOverride.APP_PUBLIC_URL || getEnvVar("APP_PUBLIC_URL", "https://api-snaporder.onrender.com");
      const base = String(rawBase).replace(/\/+$/, "");
      return `${base}/recovery`;
    }
    __name(getRecoveryPageUrl, "getRecoveryPageUrl");
    function encodeBase64Url(str) {
      return Buffer.from(str, "utf8").toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    }
    __name(encodeBase64Url, "encodeBase64Url");
    function buildRawMimeMessage({ from, to, subject, text, html }) {
      const boundary = `----=_DreamThali_${Date.now()}_${Math.random().toString(36).slice(2)}`;
      const encodedSubject = `=?UTF-8?B?${Buffer.from(String(subject || ""), "utf8").toString("base64")}?=`;
      const lines = [
        `From: ${from}`,
        `To: ${to}`,
        `Subject: ${encodedSubject}`,
        "MIME-Version: 1.0",
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        "",
        `--${boundary}`,
        'Content-Type: text/plain; charset="UTF-8"',
        "Content-Transfer-Encoding: 7bit",
        "",
        text || "",
        "",
        `--${boundary}`,
        'Content-Type: text/html; charset="UTF-8"',
        "Content-Transfer-Encoding: 7bit",
        "",
        html || text || "",
        "",
        `--${boundary}--`
      ];
      return encodeBase64Url(lines.join("\r\n"));
    }
    __name(buildRawMimeMessage, "buildRawMimeMessage");
    async function fetchGoogleAccessToken(cfg) {
      const body = new URLSearchParams({
        client_id: cfg.clientId,
        client_secret: cfg.clientSecret,
        refresh_token: cfg.refreshToken,
        grant_type: "refresh_token"
      });
      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: body.toString()
      });
      const tokenData = await tokenRes.json().catch(() => ({}));
      if (!tokenRes.ok || !tokenData.access_token) {
        const errMsg = tokenData.error_description || tokenData.error || `HTTP ${tokenRes.status} from Google OAuth token endpoint`;
        throw new Error(`Gmail OAuth token refresh failed: ${errMsg}`);
      }
      return tokenData.access_token;
    }
    __name(fetchGoogleAccessToken, "fetchGoogleAccessToken");
    async function sendMail({ to, subject, text, html }) {
      const recipient = String(to || "").trim();
      if (!recipient || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(recipient)) {
        throw new Error("Invalid recipient email address.");
      }
      const cfg = getMailConfig();
      const fromEmail = !isPlaceholder(cfg.gmailUser) ? cfg.gmailUser : "dreamthali.info@gmail.com";
      const fromHeader = `"Dream Thali" <${fromEmail}>`;
      if (customTransportOverride) {
        return customTransportOverride.sendMail({
          from: fromHeader,
          to: recipient,
          subject,
          text,
          html
        });
      }
      if (isPlaceholder(cfg.gmailUser)) {
        throw new Error("GMAIL_USER is missing or not configured on the server.");
      }
      if (isPlaceholder(cfg.clientId)) {
        throw new Error("GOOGLE_CLIENT_ID is missing or not configured on the server.");
      }
      if (isPlaceholder(cfg.clientSecret)) {
        throw new Error("GOOGLE_CLIENT_SECRET is missing or not configured on the server.");
      }
      if (isPlaceholder(cfg.refreshToken)) {
        throw new Error("GOOGLE_REFRESH_TOKEN is missing or not configured on the server.");
      }
      const raw = buildRawMimeMessage({
        from: fromHeader,
        to: recipient,
        subject,
        text,
        html
      });
      try {
        const accessToken = await fetchGoogleAccessToken(cfg);
        const gmailRes = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ raw })
        });
        const responseData = await gmailRes.json().catch(() => ({}));
        if (!gmailRes.ok) {
          const apiErr = responseData?.error?.message || `HTTP ${gmailRes.status}`;
          throw new Error(apiErr);
        }
        const messageId = responseData?.id;
        if (!messageId) {
          throw new Error("Gmail API did not return a message ID.");
        }
        return {
          accepted: [recipient],
          messageId,
          threadId: responseData?.threadId || null,
          provider: "gmail_api"
        };
      } catch (err) {
        console.error("Gmail API sendMail error:", err.message);
        throw new Error(`Gmail API delivery failed: ${err.message}`);
      }
    }
    __name(sendMail, "sendMail");
    async function sendVerificationOtpEmail({ to, name, otp, expiryMinutes = 10 }) {
      const safeName = escapeHtml(name || "User");
      const safeOtp = escapeHtml(otp);
      const recoveryUrl = getRecoveryPageUrl();
      const subject = "Dream Thali \u2014 Email Verification Code";
      const text = `Hello ${name || "User"},

Your Dream Thali email verification code is: ${otp}

This code expires in ${expiryMinutes} minutes. If you did not request this, please ignore this email.

\u2014 Dream Thali (${recoveryUrl})`;
      const html = `<div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #f0e4dc; border-radius: 12px; background: #ffffff;">
    <h2 style="color: #FF6B2C; margin: 0 0 12px;">Dream Thali</h2>
    <p style="color: #333; line-height: 1.5;">Hello ${safeName},</p>
    <p style="color: #333; line-height: 1.5;">Use the verification code below to confirm your email address:</p>
    <div style="margin: 20px 0; padding: 16px; background: #FFF4EE; border-radius: 10px; text-align: center; font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #FF6B2C;">
      ${safeOtp}
    </div>
    <p style="color: #666; font-size: 13px;">This code expires in ${expiryMinutes} minutes. Never share it with anyone.</p>
    <hr style="border: none; border-top: 1px solid #f2e8e2; margin: 20px 0;" />
    <p style="color: #888; font-size: 12px; margin: 0;">Sent by Dream Thali (dreamthali.info@gmail.com). <a href="${recoveryUrl}" style="color: #FF6B2C;">Account Recovery Help</a></p>
  </div>`;
      return sendMail({ to, subject, text, html });
    }
    __name(sendVerificationOtpEmail, "sendVerificationOtpEmail");
    async function sendPasswordResetOtpEmail({ to, name, otp, expiryMinutes = 10 }) {
      const safeName = escapeHtml(name || "User");
      const safeOtp = escapeHtml(otp);
      const recoveryUrl = getRecoveryPageUrl();
      const subject = "Dream Thali \u2014 Password Reset Code";
      const text = `Hello ${name || "User"},

We received a request to reset your Dream Thali password.

Your password reset code is: ${otp}

Enter this 6-digit code inside the Dream Thali app to set a new password. The code expires in ${expiryMinutes} minutes.
If you did not request a password reset, you can safely ignore this email.

Recovery instructions: ${recoveryUrl}`;
      const html = `<div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; border: 1px solid #f0e4dc; border-radius: 12px; background: #ffffff;">
    <h2 style="color: #FF6B2C; margin: 0 0 12px;">Dream Thali Password Reset</h2>
    <p style="color: #333; line-height: 1.5;">Hello ${safeName},</p>
    <p style="color: #333; line-height: 1.5;">Use the 6-digit code below inside the Dream Thali app to reset your password:</p>
    <div style="margin: 20px 0; padding: 16px; background: #FFF4EE; border-radius: 10px; text-align: center; font-size: 28px; font-weight: bold; letter-spacing: 6px; color: #FF6B2C;">
      ${safeOtp}
    </div>
    <p style="color: #666; font-size: 13px;">This code expires in ${expiryMinutes} minutes. If you did not request this reset, ignore this email.</p>
    <hr style="border: none; border-top: 1px solid #f2e8e2; margin: 20px 0;" />
    <p style="color: #888; font-size: 12px; margin: 0;">Sent by Dream Thali (dreamthali.info@gmail.com). <a href="${recoveryUrl}" style="color: #FF6B2C;">Need help?</a></p>
  </div>`;
      return sendMail({ to, subject, text, html });
    }
    __name(sendPasswordResetOtpEmail, "sendPasswordResetOtpEmail");
    function setCustomTransportForTests(transport) {
      customTransportOverride = transport || null;
    }
    __name(setCustomTransportForTests, "setCustomTransportForTests");
    module.exports = {
      isConfigured,
      getDiagnosticSummary,
      buildRawMimeMessage,
      sendMail,
      sendVerificationOtpEmail,
      sendEmailVerificationOtp: sendVerificationOtpEmail,
      sendPasswordResetOtpEmail,
      sendPasswordResetOtp: sendPasswordResetOtpEmail,
      setCustomTransportForTests,
      setTestTransport: setCustomTransportForTests
    };
  }
});

// node_modules/bcryptjs/umd/index.js
var require_umd = __commonJS({
  "node_modules/bcryptjs/umd/index.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    (function(global2, factory) {
      function preferDefault(exports2) {
        return exports2.default || exports2;
      }
      __name(preferDefault, "preferDefault");
      if (typeof define === "function" && define.amd) {
        define(["crypto"], function(_crypto) {
          var exports2 = {};
          factory(exports2, _crypto);
          return preferDefault(exports2);
        });
      } else if (typeof exports === "object") {
        factory(exports, require_crypto2());
        if (typeof module === "object") module.exports = preferDefault(exports);
      } else {
        (function() {
          var exports2 = {};
          factory(exports2, global2.crypto);
          global2.bcrypt = preferDefault(exports2);
        })();
      }
    })(
      typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : exports,
      function(_exports, _crypto) {
        "use strict";
        Object.defineProperty(_exports, "__esModule", {
          value: true
        });
        _exports.compare = compare;
        _exports.compareSync = compareSync;
        _exports.decodeBase64 = decodeBase642;
        _exports.default = void 0;
        _exports.encodeBase64 = encodeBase642;
        _exports.genSalt = genSalt;
        _exports.genSaltSync = genSaltSync;
        _exports.getRounds = getRounds;
        _exports.getSalt = getSalt;
        _exports.hash = hash;
        _exports.hashSync = hashSync;
        _exports.setRandomFallback = setRandomFallback;
        _exports.truncates = truncates;
        _crypto = _interopRequireDefault(_crypto);
        function _interopRequireDefault(e) {
          return e && e.__esModule ? e : { default: e };
        }
        __name(_interopRequireDefault, "_interopRequireDefault");
        var randomFallback = null;
        function randomBytes(len) {
          try {
            return crypto.getRandomValues(new Uint8Array(len));
          } catch {
          }
          try {
            return _crypto.default.randomBytes(len);
          } catch {
          }
          if (!randomFallback) {
            throw Error(
              "Neither WebCryptoAPI nor a crypto module is available. Use bcrypt.setRandomFallback to set an alternative"
            );
          }
          return randomFallback(len);
        }
        __name(randomBytes, "randomBytes");
        function setRandomFallback(random) {
          randomFallback = random;
        }
        __name(setRandomFallback, "setRandomFallback");
        function genSaltSync(rounds, seed_length) {
          rounds = rounds || GENSALT_DEFAULT_LOG2_ROUNDS;
          if (typeof rounds !== "number")
            throw Error(
              "Illegal arguments: " + typeof rounds + ", " + typeof seed_length
            );
          if (rounds < 4) rounds = 4;
          else if (rounds > 31) rounds = 31;
          var salt = [];
          salt.push("$2b$");
          if (rounds < 10) salt.push("0");
          salt.push(rounds.toString());
          salt.push("$");
          salt.push(base64_encode(randomBytes(BCRYPT_SALT_LEN), BCRYPT_SALT_LEN));
          return salt.join("");
        }
        __name(genSaltSync, "genSaltSync");
        function genSalt(rounds, seed_length, callback) {
          if (typeof seed_length === "function")
            callback = seed_length, seed_length = void 0;
          if (typeof rounds === "function")
            callback = rounds, rounds = void 0;
          if (typeof rounds === "undefined") rounds = GENSALT_DEFAULT_LOG2_ROUNDS;
          else if (typeof rounds !== "number")
            throw Error("illegal arguments: " + typeof rounds);
          function _async(callback2) {
            nextTick2(function() {
              try {
                callback2(null, genSaltSync(rounds));
              } catch (err) {
                callback2(err);
              }
            });
          }
          __name(_async, "_async");
          if (callback) {
            if (typeof callback !== "function")
              throw Error("Illegal callback: " + typeof callback);
            _async(callback);
          } else
            return new Promise(function(resolve, reject) {
              _async(function(err, res) {
                if (err) {
                  reject(err);
                  return;
                }
                resolve(res);
              });
            });
        }
        __name(genSalt, "genSalt");
        function hashSync(password, salt) {
          if (typeof salt === "undefined") salt = GENSALT_DEFAULT_LOG2_ROUNDS;
          if (typeof salt === "number") salt = genSaltSync(salt);
          if (typeof password !== "string" || typeof salt !== "string")
            throw Error(
              "Illegal arguments: " + typeof password + ", " + typeof salt
            );
          return _hash(password, salt);
        }
        __name(hashSync, "hashSync");
        function hash(password, salt, callback, progressCallback) {
          function _async(callback2) {
            if (typeof password === "string" && typeof salt === "number")
              genSalt(salt, function(err, salt2) {
                _hash(password, salt2, callback2, progressCallback);
              });
            else if (typeof password === "string" && typeof salt === "string")
              _hash(password, salt, callback2, progressCallback);
            else
              nextTick2(
                callback2.bind(
                  this,
                  Error(
                    "Illegal arguments: " + typeof password + ", " + typeof salt
                  )
                )
              );
          }
          __name(_async, "_async");
          if (callback) {
            if (typeof callback !== "function")
              throw Error("Illegal callback: " + typeof callback);
            _async(callback);
          } else
            return new Promise(function(resolve, reject) {
              _async(function(err, res) {
                if (err) {
                  reject(err);
                  return;
                }
                resolve(res);
              });
            });
        }
        __name(hash, "hash");
        function safeStringCompare(known, unknown) {
          var diff = known.length ^ unknown.length;
          for (var i = 0; i < known.length; ++i) {
            diff |= known.charCodeAt(i) ^ unknown.charCodeAt(i);
          }
          return diff === 0;
        }
        __name(safeStringCompare, "safeStringCompare");
        function compareSync(password, hash2) {
          if (typeof password !== "string" || typeof hash2 !== "string")
            throw Error(
              "Illegal arguments: " + typeof password + ", " + typeof hash2
            );
          if (hash2.length !== 60) return false;
          return safeStringCompare(
            hashSync(password, hash2.substring(0, hash2.length - 31)),
            hash2
          );
        }
        __name(compareSync, "compareSync");
        function compare(password, hashValue, callback, progressCallback) {
          function _async(callback2) {
            if (typeof password !== "string" || typeof hashValue !== "string") {
              nextTick2(
                callback2.bind(
                  this,
                  Error(
                    "Illegal arguments: " + typeof password + ", " + typeof hashValue
                  )
                )
              );
              return;
            }
            if (hashValue.length !== 60) {
              nextTick2(callback2.bind(this, null, false));
              return;
            }
            hash(
              password,
              hashValue.substring(0, 29),
              function(err, comp) {
                if (err) callback2(err);
                else callback2(null, safeStringCompare(comp, hashValue));
              },
              progressCallback
            );
          }
          __name(_async, "_async");
          if (callback) {
            if (typeof callback !== "function")
              throw Error("Illegal callback: " + typeof callback);
            _async(callback);
          } else
            return new Promise(function(resolve, reject) {
              _async(function(err, res) {
                if (err) {
                  reject(err);
                  return;
                }
                resolve(res);
              });
            });
        }
        __name(compare, "compare");
        function getRounds(hash2) {
          if (typeof hash2 !== "string")
            throw Error("Illegal arguments: " + typeof hash2);
          return parseInt(hash2.split("$")[2], 10);
        }
        __name(getRounds, "getRounds");
        function getSalt(hash2) {
          if (typeof hash2 !== "string")
            throw Error("Illegal arguments: " + typeof hash2);
          if (hash2.length !== 60)
            throw Error("Illegal hash length: " + hash2.length + " != 60");
          return hash2.substring(0, 29);
        }
        __name(getSalt, "getSalt");
        function truncates(password) {
          if (typeof password !== "string")
            throw Error("Illegal arguments: " + typeof password);
          return utf8Length(password) > 72;
        }
        __name(truncates, "truncates");
        var nextTick2 = typeof setImmediate === "function" ? setImmediate : typeof scheduler === "object" && typeof scheduler.postTask === "function" ? scheduler.postTask.bind(scheduler) : setTimeout;
        function utf8Length(string) {
          var len = 0, c = 0;
          for (var i = 0; i < string.length; ++i) {
            c = string.charCodeAt(i);
            if (c < 128) len += 1;
            else if (c < 2048) len += 2;
            else if ((c & 64512) === 55296 && (string.charCodeAt(i + 1) & 64512) === 56320) {
              ++i;
              len += 4;
            } else len += 3;
          }
          return len;
        }
        __name(utf8Length, "utf8Length");
        function utf8Array(string) {
          var offset = 0, c1, c2;
          var buffer = new Array(utf8Length(string));
          for (var i = 0, k = string.length; i < k; ++i) {
            c1 = string.charCodeAt(i);
            if (c1 < 128) {
              buffer[offset++] = c1;
            } else if (c1 < 2048) {
              buffer[offset++] = c1 >> 6 | 192;
              buffer[offset++] = c1 & 63 | 128;
            } else if ((c1 & 64512) === 55296 && ((c2 = string.charCodeAt(i + 1)) & 64512) === 56320) {
              c1 = 65536 + ((c1 & 1023) << 10) + (c2 & 1023);
              ++i;
              buffer[offset++] = c1 >> 18 | 240;
              buffer[offset++] = c1 >> 12 & 63 | 128;
              buffer[offset++] = c1 >> 6 & 63 | 128;
              buffer[offset++] = c1 & 63 | 128;
            } else {
              buffer[offset++] = c1 >> 12 | 224;
              buffer[offset++] = c1 >> 6 & 63 | 128;
              buffer[offset++] = c1 & 63 | 128;
            }
          }
          return buffer;
        }
        __name(utf8Array, "utf8Array");
        var BASE64_CODE = "./ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(
          ""
        );
        var BASE64_INDEX = [
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          0,
          1,
          54,
          55,
          56,
          57,
          58,
          59,
          60,
          61,
          62,
          63,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          2,
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          12,
          13,
          14,
          15,
          16,
          17,
          18,
          19,
          20,
          21,
          22,
          23,
          24,
          25,
          26,
          27,
          -1,
          -1,
          -1,
          -1,
          -1,
          -1,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          46,
          47,
          48,
          49,
          50,
          51,
          52,
          53,
          -1,
          -1,
          -1,
          -1,
          -1
        ];
        function base64_encode(b, len) {
          var off2 = 0, rs = [], c1, c2;
          if (len <= 0 || len > b.length) throw Error("Illegal len: " + len);
          while (off2 < len) {
            c1 = b[off2++] & 255;
            rs.push(BASE64_CODE[c1 >> 2 & 63]);
            c1 = (c1 & 3) << 4;
            if (off2 >= len) {
              rs.push(BASE64_CODE[c1 & 63]);
              break;
            }
            c2 = b[off2++] & 255;
            c1 |= c2 >> 4 & 15;
            rs.push(BASE64_CODE[c1 & 63]);
            c1 = (c2 & 15) << 2;
            if (off2 >= len) {
              rs.push(BASE64_CODE[c1 & 63]);
              break;
            }
            c2 = b[off2++] & 255;
            c1 |= c2 >> 6 & 3;
            rs.push(BASE64_CODE[c1 & 63]);
            rs.push(BASE64_CODE[c2 & 63]);
          }
          return rs.join("");
        }
        __name(base64_encode, "base64_encode");
        function base64_decode(s, len) {
          var off2 = 0, slen = s.length, olen = 0, rs = [], c1, c2, c3, c4, o, code;
          if (len <= 0) throw Error("Illegal len: " + len);
          while (off2 < slen - 1 && olen < len) {
            code = s.charCodeAt(off2++);
            c1 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            code = s.charCodeAt(off2++);
            c2 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            if (c1 == -1 || c2 == -1) break;
            o = c1 << 2 >>> 0;
            o |= (c2 & 48) >> 4;
            rs.push(String.fromCharCode(o));
            if (++olen >= len || off2 >= slen) break;
            code = s.charCodeAt(off2++);
            c3 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            if (c3 == -1) break;
            o = (c2 & 15) << 4 >>> 0;
            o |= (c3 & 60) >> 2;
            rs.push(String.fromCharCode(o));
            if (++olen >= len || off2 >= slen) break;
            code = s.charCodeAt(off2++);
            c4 = code < BASE64_INDEX.length ? BASE64_INDEX[code] : -1;
            o = (c3 & 3) << 6 >>> 0;
            o |= c4;
            rs.push(String.fromCharCode(o));
            ++olen;
          }
          var res = [];
          for (off2 = 0; off2 < olen; off2++) res.push(rs[off2].charCodeAt(0));
          return res;
        }
        __name(base64_decode, "base64_decode");
        var BCRYPT_SALT_LEN = 16;
        var GENSALT_DEFAULT_LOG2_ROUNDS = 10;
        var BLOWFISH_NUM_ROUNDS = 16;
        var MAX_EXECUTION_TIME = 100;
        var P_ORIG = [
          608135816,
          2242054355,
          320440878,
          57701188,
          2752067618,
          698298832,
          137296536,
          3964562569,
          1160258022,
          953160567,
          3193202383,
          887688300,
          3232508343,
          3380367581,
          1065670069,
          3041331479,
          2450970073,
          2306472731
        ];
        var S_ORIG = [
          3509652390,
          2564797868,
          805139163,
          3491422135,
          3101798381,
          1780907670,
          3128725573,
          4046225305,
          614570311,
          3012652279,
          134345442,
          2240740374,
          1667834072,
          1901547113,
          2757295779,
          4103290238,
          227898511,
          1921955416,
          1904987480,
          2182433518,
          2069144605,
          3260701109,
          2620446009,
          720527379,
          3318853667,
          677414384,
          3393288472,
          3101374703,
          2390351024,
          1614419982,
          1822297739,
          2954791486,
          3608508353,
          3174124327,
          2024746970,
          1432378464,
          3864339955,
          2857741204,
          1464375394,
          1676153920,
          1439316330,
          715854006,
          3033291828,
          289532110,
          2706671279,
          2087905683,
          3018724369,
          1668267050,
          732546397,
          1947742710,
          3462151702,
          2609353502,
          2950085171,
          1814351708,
          2050118529,
          680887927,
          999245976,
          1800124847,
          3300911131,
          1713906067,
          1641548236,
          4213287313,
          1216130144,
          1575780402,
          4018429277,
          3917837745,
          3693486850,
          3949271944,
          596196993,
          3549867205,
          258830323,
          2213823033,
          772490370,
          2760122372,
          1774776394,
          2652871518,
          566650946,
          4142492826,
          1728879713,
          2882767088,
          1783734482,
          3629395816,
          2517608232,
          2874225571,
          1861159788,
          326777828,
          3124490320,
          2130389656,
          2716951837,
          967770486,
          1724537150,
          2185432712,
          2364442137,
          1164943284,
          2105845187,
          998989502,
          3765401048,
          2244026483,
          1075463327,
          1455516326,
          1322494562,
          910128902,
          469688178,
          1117454909,
          936433444,
          3490320968,
          3675253459,
          1240580251,
          122909385,
          2157517691,
          634681816,
          4142456567,
          3825094682,
          3061402683,
          2540495037,
          79693498,
          3249098678,
          1084186820,
          1583128258,
          426386531,
          1761308591,
          1047286709,
          322548459,
          995290223,
          1845252383,
          2603652396,
          3431023940,
          2942221577,
          3202600964,
          3727903485,
          1712269319,
          422464435,
          3234572375,
          1170764815,
          3523960633,
          3117677531,
          1434042557,
          442511882,
          3600875718,
          1076654713,
          1738483198,
          4213154764,
          2393238008,
          3677496056,
          1014306527,
          4251020053,
          793779912,
          2902807211,
          842905082,
          4246964064,
          1395751752,
          1040244610,
          2656851899,
          3396308128,
          445077038,
          3742853595,
          3577915638,
          679411651,
          2892444358,
          2354009459,
          1767581616,
          3150600392,
          3791627101,
          3102740896,
          284835224,
          4246832056,
          1258075500,
          768725851,
          2589189241,
          3069724005,
          3532540348,
          1274779536,
          3789419226,
          2764799539,
          1660621633,
          3471099624,
          4011903706,
          913787905,
          3497959166,
          737222580,
          2514213453,
          2928710040,
          3937242737,
          1804850592,
          3499020752,
          2949064160,
          2386320175,
          2390070455,
          2415321851,
          4061277028,
          2290661394,
          2416832540,
          1336762016,
          1754252060,
          3520065937,
          3014181293,
          791618072,
          3188594551,
          3933548030,
          2332172193,
          3852520463,
          3043980520,
          413987798,
          3465142937,
          3030929376,
          4245938359,
          2093235073,
          3534596313,
          375366246,
          2157278981,
          2479649556,
          555357303,
          3870105701,
          2008414854,
          3344188149,
          4221384143,
          3956125452,
          2067696032,
          3594591187,
          2921233993,
          2428461,
          544322398,
          577241275,
          1471733935,
          610547355,
          4027169054,
          1432588573,
          1507829418,
          2025931657,
          3646575487,
          545086370,
          48609733,
          2200306550,
          1653985193,
          298326376,
          1316178497,
          3007786442,
          2064951626,
          458293330,
          2589141269,
          3591329599,
          3164325604,
          727753846,
          2179363840,
          146436021,
          1461446943,
          4069977195,
          705550613,
          3059967265,
          3887724982,
          4281599278,
          3313849956,
          1404054877,
          2845806497,
          146425753,
          1854211946,
          1266315497,
          3048417604,
          3681880366,
          3289982499,
          290971e4,
          1235738493,
          2632868024,
          2414719590,
          3970600049,
          1771706367,
          1449415276,
          3266420449,
          422970021,
          1963543593,
          2690192192,
          3826793022,
          1062508698,
          1531092325,
          1804592342,
          2583117782,
          2714934279,
          4024971509,
          1294809318,
          4028980673,
          1289560198,
          2221992742,
          1669523910,
          35572830,
          157838143,
          1052438473,
          1016535060,
          1802137761,
          1753167236,
          1386275462,
          3080475397,
          2857371447,
          1040679964,
          2145300060,
          2390574316,
          1461121720,
          2956646967,
          4031777805,
          4028374788,
          33600511,
          2920084762,
          1018524850,
          629373528,
          3691585981,
          3515945977,
          2091462646,
          2486323059,
          586499841,
          988145025,
          935516892,
          3367335476,
          2599673255,
          2839830854,
          265290510,
          3972581182,
          2759138881,
          3795373465,
          1005194799,
          847297441,
          406762289,
          1314163512,
          1332590856,
          1866599683,
          4127851711,
          750260880,
          613907577,
          1450815602,
          3165620655,
          3734664991,
          3650291728,
          3012275730,
          3704569646,
          1427272223,
          778793252,
          1343938022,
          2676280711,
          2052605720,
          1946737175,
          3164576444,
          3914038668,
          3967478842,
          3682934266,
          1661551462,
          3294938066,
          4011595847,
          840292616,
          3712170807,
          616741398,
          312560963,
          711312465,
          1351876610,
          322626781,
          1910503582,
          271666773,
          2175563734,
          1594956187,
          70604529,
          3617834859,
          1007753275,
          1495573769,
          4069517037,
          2549218298,
          2663038764,
          504708206,
          2263041392,
          3941167025,
          2249088522,
          1514023603,
          1998579484,
          1312622330,
          694541497,
          2582060303,
          2151582166,
          1382467621,
          776784248,
          2618340202,
          3323268794,
          2497899128,
          2784771155,
          503983604,
          4076293799,
          907881277,
          423175695,
          432175456,
          1378068232,
          4145222326,
          3954048622,
          3938656102,
          3820766613,
          2793130115,
          2977904593,
          26017576,
          3274890735,
          3194772133,
          1700274565,
          1756076034,
          4006520079,
          3677328699,
          720338349,
          1533947780,
          354530856,
          688349552,
          3973924725,
          1637815568,
          332179504,
          3949051286,
          53804574,
          2852348879,
          3044236432,
          1282449977,
          3583942155,
          3416972820,
          4006381244,
          1617046695,
          2628476075,
          3002303598,
          1686838959,
          431878346,
          2686675385,
          1700445008,
          1080580658,
          1009431731,
          832498133,
          3223435511,
          2605976345,
          2271191193,
          2516031870,
          1648197032,
          4164389018,
          2548247927,
          300782431,
          375919233,
          238389289,
          3353747414,
          2531188641,
          2019080857,
          1475708069,
          455242339,
          2609103871,
          448939670,
          3451063019,
          1395535956,
          2413381860,
          1841049896,
          1491858159,
          885456874,
          4264095073,
          4001119347,
          1565136089,
          3898914787,
          1108368660,
          540939232,
          1173283510,
          2745871338,
          3681308437,
          4207628240,
          3343053890,
          4016749493,
          1699691293,
          1103962373,
          3625875870,
          2256883143,
          3830138730,
          1031889488,
          3479347698,
          1535977030,
          4236805024,
          3251091107,
          2132092099,
          1774941330,
          1199868427,
          1452454533,
          157007616,
          2904115357,
          342012276,
          595725824,
          1480756522,
          206960106,
          497939518,
          591360097,
          863170706,
          2375253569,
          3596610801,
          1814182875,
          2094937945,
          3421402208,
          1082520231,
          3463918190,
          2785509508,
          435703966,
          3908032597,
          1641649973,
          2842273706,
          3305899714,
          1510255612,
          2148256476,
          2655287854,
          3276092548,
          4258621189,
          236887753,
          3681803219,
          274041037,
          1734335097,
          3815195456,
          3317970021,
          1899903192,
          1026095262,
          4050517792,
          356393447,
          2410691914,
          3873677099,
          3682840055,
          3913112168,
          2491498743,
          4132185628,
          2489919796,
          1091903735,
          1979897079,
          3170134830,
          3567386728,
          3557303409,
          857797738,
          1136121015,
          1342202287,
          507115054,
          2535736646,
          337727348,
          3213592640,
          1301675037,
          2528481711,
          1895095763,
          1721773893,
          3216771564,
          62756741,
          2142006736,
          835421444,
          2531993523,
          1442658625,
          3659876326,
          2882144922,
          676362277,
          1392781812,
          170690266,
          3921047035,
          1759253602,
          3611846912,
          1745797284,
          664899054,
          1329594018,
          3901205900,
          3045908486,
          2062866102,
          2865634940,
          3543621612,
          3464012697,
          1080764994,
          553557557,
          3656615353,
          3996768171,
          991055499,
          499776247,
          1265440854,
          648242737,
          3940784050,
          980351604,
          3713745714,
          1749149687,
          3396870395,
          4211799374,
          3640570775,
          1161844396,
          3125318951,
          1431517754,
          545492359,
          4268468663,
          3499529547,
          1437099964,
          2702547544,
          3433638243,
          2581715763,
          2787789398,
          1060185593,
          1593081372,
          2418618748,
          4260947970,
          69676912,
          2159744348,
          86519011,
          2512459080,
          3838209314,
          1220612927,
          3339683548,
          133810670,
          1090789135,
          1078426020,
          1569222167,
          845107691,
          3583754449,
          4072456591,
          1091646820,
          628848692,
          1613405280,
          3757631651,
          526609435,
          236106946,
          48312990,
          2942717905,
          3402727701,
          1797494240,
          859738849,
          992217954,
          4005476642,
          2243076622,
          3870952857,
          3732016268,
          765654824,
          3490871365,
          2511836413,
          1685915746,
          3888969200,
          1414112111,
          2273134842,
          3281911079,
          4080962846,
          172450625,
          2569994100,
          980381355,
          4109958455,
          2819808352,
          2716589560,
          2568741196,
          3681446669,
          3329971472,
          1835478071,
          660984891,
          3704678404,
          4045999559,
          3422617507,
          3040415634,
          1762651403,
          1719377915,
          3470491036,
          2693910283,
          3642056355,
          3138596744,
          1364962596,
          2073328063,
          1983633131,
          926494387,
          3423689081,
          2150032023,
          4096667949,
          1749200295,
          3328846651,
          309677260,
          2016342300,
          1779581495,
          3079819751,
          111262694,
          1274766160,
          443224088,
          298511866,
          1025883608,
          3806446537,
          1145181785,
          168956806,
          3641502830,
          3584813610,
          1689216846,
          3666258015,
          3200248200,
          1692713982,
          2646376535,
          4042768518,
          1618508792,
          1610833997,
          3523052358,
          4130873264,
          2001055236,
          3610705100,
          2202168115,
          4028541809,
          2961195399,
          1006657119,
          2006996926,
          3186142756,
          1430667929,
          3210227297,
          1314452623,
          4074634658,
          4101304120,
          2273951170,
          1399257539,
          3367210612,
          3027628629,
          1190975929,
          2062231137,
          2333990788,
          2221543033,
          2438960610,
          1181637006,
          548689776,
          2362791313,
          3372408396,
          3104550113,
          3145860560,
          296247880,
          1970579870,
          3078560182,
          3769228297,
          1714227617,
          3291629107,
          3898220290,
          166772364,
          1251581989,
          493813264,
          448347421,
          195405023,
          2709975567,
          677966185,
          3703036547,
          1463355134,
          2715995803,
          1338867538,
          1343315457,
          2802222074,
          2684532164,
          233230375,
          2599980071,
          2000651841,
          3277868038,
          1638401717,
          4028070440,
          3237316320,
          6314154,
          819756386,
          300326615,
          590932579,
          1405279636,
          3267499572,
          3150704214,
          2428286686,
          3959192993,
          3461946742,
          1862657033,
          1266418056,
          963775037,
          2089974820,
          2263052895,
          1917689273,
          448879540,
          3550394620,
          3981727096,
          150775221,
          3627908307,
          1303187396,
          508620638,
          2975983352,
          2726630617,
          1817252668,
          1876281319,
          1457606340,
          908771278,
          3720792119,
          3617206836,
          2455994898,
          1729034894,
          1080033504,
          976866871,
          3556439503,
          2881648439,
          1522871579,
          1555064734,
          1336096578,
          3548522304,
          2579274686,
          3574697629,
          3205460757,
          3593280638,
          3338716283,
          3079412587,
          564236357,
          2993598910,
          1781952180,
          1464380207,
          3163844217,
          3332601554,
          1699332808,
          1393555694,
          1183702653,
          3581086237,
          1288719814,
          691649499,
          2847557200,
          2895455976,
          3193889540,
          2717570544,
          1781354906,
          1676643554,
          2592534050,
          3230253752,
          1126444790,
          2770207658,
          2633158820,
          2210423226,
          2615765581,
          2414155088,
          3127139286,
          673620729,
          2805611233,
          1269405062,
          4015350505,
          3341807571,
          4149409754,
          1057255273,
          2012875353,
          2162469141,
          2276492801,
          2601117357,
          993977747,
          3918593370,
          2654263191,
          753973209,
          36408145,
          2530585658,
          25011837,
          3520020182,
          2088578344,
          530523599,
          2918365339,
          1524020338,
          1518925132,
          3760827505,
          3759777254,
          1202760957,
          3985898139,
          3906192525,
          674977740,
          4174734889,
          2031300136,
          2019492241,
          3983892565,
          4153806404,
          3822280332,
          352677332,
          2297720250,
          60907813,
          90501309,
          3286998549,
          1016092578,
          2535922412,
          2839152426,
          457141659,
          509813237,
          4120667899,
          652014361,
          1966332200,
          2975202805,
          55981186,
          2327461051,
          676427537,
          3255491064,
          2882294119,
          3433927263,
          1307055953,
          942726286,
          933058658,
          2468411793,
          3933900994,
          4215176142,
          1361170020,
          2001714738,
          2830558078,
          3274259782,
          1222529897,
          1679025792,
          2729314320,
          3714953764,
          1770335741,
          151462246,
          3013232138,
          1682292957,
          1483529935,
          471910574,
          1539241949,
          458788160,
          3436315007,
          1807016891,
          3718408830,
          978976581,
          1043663428,
          3165965781,
          1927990952,
          4200891579,
          2372276910,
          3208408903,
          3533431907,
          1412390302,
          2931980059,
          4132332400,
          1947078029,
          3881505623,
          4168226417,
          2941484381,
          1077988104,
          1320477388,
          886195818,
          18198404,
          3786409e3,
          2509781533,
          112762804,
          3463356488,
          1866414978,
          891333506,
          18488651,
          661792760,
          1628790961,
          3885187036,
          3141171499,
          876946877,
          2693282273,
          1372485963,
          791857591,
          2686433993,
          3759982718,
          3167212022,
          3472953795,
          2716379847,
          445679433,
          3561995674,
          3504004811,
          3574258232,
          54117162,
          3331405415,
          2381918588,
          3769707343,
          4154350007,
          1140177722,
          4074052095,
          668550556,
          3214352940,
          367459370,
          261225585,
          2610173221,
          4209349473,
          3468074219,
          3265815641,
          314222801,
          3066103646,
          3808782860,
          282218597,
          3406013506,
          3773591054,
          379116347,
          1285071038,
          846784868,
          2669647154,
          3771962079,
          3550491691,
          2305946142,
          453669953,
          1268987020,
          3317592352,
          3279303384,
          3744833421,
          2610507566,
          3859509063,
          266596637,
          3847019092,
          517658769,
          3462560207,
          3443424879,
          370717030,
          4247526661,
          2224018117,
          4143653529,
          4112773975,
          2788324899,
          2477274417,
          1456262402,
          2901442914,
          1517677493,
          1846949527,
          2295493580,
          3734397586,
          2176403920,
          1280348187,
          1908823572,
          3871786941,
          846861322,
          1172426758,
          3287448474,
          3383383037,
          1655181056,
          3139813346,
          901632758,
          1897031941,
          2986607138,
          3066810236,
          3447102507,
          1393639104,
          373351379,
          950779232,
          625454576,
          3124240540,
          4148612726,
          2007998917,
          544563296,
          2244738638,
          2330496472,
          2058025392,
          1291430526,
          424198748,
          50039436,
          29584100,
          3605783033,
          2429876329,
          2791104160,
          1057563949,
          3255363231,
          3075367218,
          3463963227,
          1469046755,
          985887462
        ];
        var C_ORIG = [
          1332899944,
          1700884034,
          1701343084,
          1684370003,
          1668446532,
          1869963892
        ];
        function _encipher(lr, off2, P, S) {
          var n, l = lr[off2], r = lr[off2 + 1];
          l ^= P[0];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[1];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[2];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[3];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[4];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[5];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[6];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[7];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[8];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[9];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[10];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[11];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[12];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[13];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[14];
          n = S[l >>> 24];
          n += S[256 | l >> 16 & 255];
          n ^= S[512 | l >> 8 & 255];
          n += S[768 | l & 255];
          r ^= n ^ P[15];
          n = S[r >>> 24];
          n += S[256 | r >> 16 & 255];
          n ^= S[512 | r >> 8 & 255];
          n += S[768 | r & 255];
          l ^= n ^ P[16];
          lr[off2] = r ^ P[BLOWFISH_NUM_ROUNDS + 1];
          lr[off2 + 1] = l;
          return lr;
        }
        __name(_encipher, "_encipher");
        function _streamtoword(data, offp) {
          for (var i = 0, word = 0; i < 4; ++i)
            word = word << 8 | data[offp] & 255, offp = (offp + 1) % data.length;
          return {
            key: word,
            offp
          };
        }
        __name(_streamtoword, "_streamtoword");
        function _key(key, P, S) {
          var offset = 0, lr = [0, 0], plen = P.length, slen = S.length, sw;
          for (var i = 0; i < plen; i++)
            sw = _streamtoword(key, offset), offset = sw.offp, P[i] = P[i] ^ sw.key;
          for (i = 0; i < plen; i += 2)
            lr = _encipher(lr, 0, P, S), P[i] = lr[0], P[i + 1] = lr[1];
          for (i = 0; i < slen; i += 2)
            lr = _encipher(lr, 0, P, S), S[i] = lr[0], S[i + 1] = lr[1];
        }
        __name(_key, "_key");
        function _ekskey(data, key, P, S) {
          var offp = 0, lr = [0, 0], plen = P.length, slen = S.length, sw;
          for (var i = 0; i < plen; i++)
            sw = _streamtoword(key, offp), offp = sw.offp, P[i] = P[i] ^ sw.key;
          offp = 0;
          for (i = 0; i < plen; i += 2)
            sw = _streamtoword(data, offp), offp = sw.offp, lr[0] ^= sw.key, sw = _streamtoword(data, offp), offp = sw.offp, lr[1] ^= sw.key, lr = _encipher(lr, 0, P, S), P[i] = lr[0], P[i + 1] = lr[1];
          for (i = 0; i < slen; i += 2)
            sw = _streamtoword(data, offp), offp = sw.offp, lr[0] ^= sw.key, sw = _streamtoword(data, offp), offp = sw.offp, lr[1] ^= sw.key, lr = _encipher(lr, 0, P, S), S[i] = lr[0], S[i + 1] = lr[1];
        }
        __name(_ekskey, "_ekskey");
        function _crypt(b, salt, rounds, callback, progressCallback) {
          var cdata = C_ORIG.slice(), clen = cdata.length, err;
          if (rounds < 4 || rounds > 31) {
            err = Error("Illegal number of rounds (4-31): " + rounds);
            if (callback) {
              nextTick2(callback.bind(this, err));
              return;
            } else throw err;
          }
          if (salt.length !== BCRYPT_SALT_LEN) {
            err = Error(
              "Illegal salt length: " + salt.length + " != " + BCRYPT_SALT_LEN
            );
            if (callback) {
              nextTick2(callback.bind(this, err));
              return;
            } else throw err;
          }
          rounds = 1 << rounds >>> 0;
          var P, S, i = 0, j;
          if (typeof Int32Array === "function") {
            P = new Int32Array(P_ORIG);
            S = new Int32Array(S_ORIG);
          } else {
            P = P_ORIG.slice();
            S = S_ORIG.slice();
          }
          _ekskey(salt, b, P, S);
          function next() {
            if (progressCallback) progressCallback(i / rounds);
            if (i < rounds) {
              var start = Date.now();
              for (; i < rounds; ) {
                i = i + 1;
                _key(b, P, S);
                _key(salt, P, S);
                if (Date.now() - start > MAX_EXECUTION_TIME) break;
              }
            } else {
              for (i = 0; i < 64; i++)
                for (j = 0; j < clen >> 1; j++) _encipher(cdata, j << 1, P, S);
              var ret = [];
              for (i = 0; i < clen; i++)
                ret.push((cdata[i] >> 24 & 255) >>> 0), ret.push((cdata[i] >> 16 & 255) >>> 0), ret.push((cdata[i] >> 8 & 255) >>> 0), ret.push((cdata[i] & 255) >>> 0);
              if (callback) {
                callback(null, ret);
                return;
              } else return ret;
            }
            if (callback) nextTick2(next);
          }
          __name(next, "next");
          if (typeof callback !== "undefined") {
            next();
          } else {
            var res;
            while (true)
              if (typeof (res = next()) !== "undefined") return res || [];
          }
        }
        __name(_crypt, "_crypt");
        function _hash(password, salt, callback, progressCallback) {
          var err;
          if (typeof password !== "string" || typeof salt !== "string") {
            err = Error("Invalid string / salt: Not a string");
            if (callback) {
              nextTick2(callback.bind(this, err));
              return;
            } else throw err;
          }
          var minor, offset;
          if (salt.charAt(0) !== "$" || salt.charAt(1) !== "2") {
            err = Error("Invalid salt version: " + salt.substring(0, 2));
            if (callback) {
              nextTick2(callback.bind(this, err));
              return;
            } else throw err;
          }
          if (salt.charAt(2) === "$")
            minor = String.fromCharCode(0), offset = 3;
          else {
            minor = salt.charAt(2);
            if (minor !== "a" && minor !== "b" && minor !== "y" || salt.charAt(3) !== "$") {
              err = Error("Invalid salt revision: " + salt.substring(2, 4));
              if (callback) {
                nextTick2(callback.bind(this, err));
                return;
              } else throw err;
            }
            offset = 4;
          }
          if (salt.charAt(offset + 2) > "$") {
            err = Error("Missing salt rounds");
            if (callback) {
              nextTick2(callback.bind(this, err));
              return;
            } else throw err;
          }
          var r1 = parseInt(salt.substring(offset, offset + 1), 10) * 10, r2 = parseInt(salt.substring(offset + 1, offset + 2), 10), rounds = r1 + r2, real_salt = salt.substring(offset + 3, offset + 25);
          password += minor >= "a" ? "\0" : "";
          var passwordb = utf8Array(password), saltb = base64_decode(real_salt, BCRYPT_SALT_LEN);
          function finish(bytes) {
            var res = [];
            res.push("$2");
            if (minor >= "a") res.push(minor);
            res.push("$");
            if (rounds < 10) res.push("0");
            res.push(rounds.toString());
            res.push("$");
            res.push(base64_encode(saltb, saltb.length));
            res.push(base64_encode(bytes, C_ORIG.length * 4 - 1));
            return res.join("");
          }
          __name(finish, "finish");
          if (typeof callback == "undefined")
            return finish(_crypt(passwordb, saltb, rounds));
          else {
            _crypt(
              passwordb,
              saltb,
              rounds,
              function(err2, bytes) {
                if (err2) callback(err2, null);
                else callback(null, finish(bytes));
              },
              progressCallback
            );
          }
        }
        __name(_hash, "_hash");
        function encodeBase642(bytes, length) {
          return base64_encode(bytes, length);
        }
        __name(encodeBase642, "encodeBase64");
        function decodeBase642(string, length) {
          return base64_decode(string, length);
        }
        __name(decodeBase642, "decodeBase64");
        var _default = _exports.default = {
          setRandomFallback,
          genSaltSync,
          genSalt,
          hashSync,
          hash,
          compareSync,
          compare,
          getRounds,
          getSalt,
          truncates,
          encodeBase64: encodeBase642,
          decodeBase64: decodeBase642
        };
      }
    );
  }
});

// utils/password.js
var require_password = __commonJS({
  "utils/password.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var bcrypt = require_umd();
    var PBKDF2_PREFIX = "pbkdf2_sha256";
    var PBKDF2_ITERATIONS = 1e5;
    var SALT_BYTES = 16;
    var DERIVED_BITS = 256;
    function toHex(uint8) {
      let out = "";
      for (let i = 0; i < uint8.length; i++) {
        out += uint8[i].toString(16).padStart(2, "0");
      }
      return out;
    }
    __name(toHex, "toHex");
    function fromHex(hex) {
      if (typeof hex !== "string" || hex.length % 2 !== 0) return null;
      const bytes = new Uint8Array(hex.length / 2);
      for (let i = 0; i < bytes.length; i++) {
        const parsed = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
        if (Number.isNaN(parsed)) return null;
        bytes[i] = parsed;
      }
      return bytes;
    }
    __name(fromHex, "fromHex");
    function timingSafeEqualBytes(a, b) {
      if (!a || !b || a.length !== b.length) return false;
      let diff = 0;
      for (let i = 0; i < a.length; i++) {
        diff |= a[i] ^ b[i];
      }
      return diff === 0;
    }
    __name(timingSafeEqualBytes, "timingSafeEqualBytes");
    async function derivePbkdf2Bits(password, saltBytes, iterations) {
      const encoder2 = new TextEncoder();
      const keyMaterial = await crypto.subtle.importKey(
        "raw",
        encoder2.encode(String(password)),
        "PBKDF2",
        false,
        ["deriveBits"]
      );
      const derived = await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: saltBytes,
          iterations,
          hash: "SHA-256"
        },
        keyMaterial,
        DERIVED_BITS
      );
      return new Uint8Array(derived);
    }
    __name(derivePbkdf2Bits, "derivePbkdf2Bits");
    async function hashPassword(password) {
      if (typeof password !== "string" || password.length === 0) {
        throw new Error("Password must be a non-empty string");
      }
      const saltBytes = new Uint8Array(SALT_BYTES);
      crypto.getRandomValues(saltBytes);
      const derived = await derivePbkdf2Bits(password, saltBytes, PBKDF2_ITERATIONS);
      return `${PBKDF2_PREFIX}$${PBKDF2_ITERATIONS}$${toHex(saltBytes)}$${toHex(derived)}`;
    }
    __name(hashPassword, "hashPassword");
    async function verifyPassword(password, storedHash) {
      if (!password || !storedHash || typeof storedHash !== "string") {
        return false;
      }
      if (storedHash.startsWith(`${PBKDF2_PREFIX}$`)) {
        const parts = storedHash.split("$");
        if (parts.length !== 4) return false;
        const iterations = parseInt(parts[1], 10);
        const saltBytes = fromHex(parts[2]);
        const expectedBytes = fromHex(parts[3]);
        if (!iterations || iterations < 1e3 || !saltBytes || !expectedBytes) {
          return false;
        }
        const candidateBytes = await derivePbkdf2Bits(password, saltBytes, iterations);
        return timingSafeEqualBytes(candidateBytes, expectedBytes);
      }
      if (/^\$2[aby]\$\d{2}\$/.test(storedHash)) {
        try {
          return await bcrypt.compare(String(password), storedHash);
        } catch (_) {
          return false;
        }
      }
      return false;
    }
    __name(verifyPassword, "verifyPassword");
    function needsRehash(storedHash) {
      if (!storedHash || typeof storedHash !== "string") return false;
      return !storedHash.startsWith(`${PBKDF2_PREFIX}$`);
    }
    __name(needsRehash, "needsRehash");
    module.exports = {
      PBKDF2_PREFIX,
      PBKDF2_ITERATIONS,
      hashPassword,
      verifyPassword,
      needsRehash
    };
  }
});

// utils/validation.js
var require_validation = __commonJS({
  "utils/validation.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var crypto2 = require_crypto2();
    var { getEnvVar } = require_runtimeEnv();
    var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function normalizeEmail(email) {
      if (typeof email !== "string") return "";
      return email.trim().toLowerCase();
    }
    __name(normalizeEmail, "normalizeEmail");
    function isValidEmail(email) {
      const normalized = normalizeEmail(email);
      if (!normalized || normalized.length > 254) return false;
      return EMAIL_REGEX.test(normalized);
    }
    __name(isValidEmail, "isValidEmail");
    function generateSecureOtp() {
      const arr = new Uint32Array(1);
      crypto2.getRandomValues(arr);
      return String(1e5 + arr[0] % 9e5);
    }
    __name(generateSecureOtp, "generateSecureOtp");
    function getOtpHmacSecret() {
      const secret = getEnvVar("OTP_HMAC_SECRET") || getEnvVar("JWT_SECRET");
      if (!secret) {
        throw new Error("OTP_HMAC_SECRET or JWT_SECRET must be configured");
      }
      return String(secret);
    }
    __name(getOtpHmacSecret, "getOtpHmacSecret");
    function hashOtp(otp) {
      return crypto2.createHmac("sha256", getOtpHmacSecret()).update(String(otp).trim()).digest("hex");
    }
    __name(hashOtp, "hashOtp");
    function verifyOtpHash(otp, storedHash) {
      if (!otp || !storedHash) return false;
      const candidate = hashOtp(otp);
      const a = Buffer.from(candidate, "hex");
      const b = Buffer.from(String(storedHash), "hex");
      if (a.length !== b.length) return false;
      return crypto2.timingSafeEqual(a, b);
    }
    __name(verifyOtpHash, "verifyOtpHash");
    module.exports = {
      normalizeEmail,
      isValidEmail,
      generateSecureOtp,
      hashOtp,
      verifyOtpHash
    };
  }
});

// controllers/authController.js
var require_authController = __commonJS({
  "controllers/authController.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_db();
    var NotificationService = require_notificationService();
    var MailService = require_mailService();
    var { safeDeleteUploadIfUnreferenced } = require_upload();
    var { getR2Bucket, uploadImageToR2, deleteR2ObjectByUrl } = require_r2StorageService();
    var { hashPassword, verifyPassword, needsRehash } = require_password();
    var { signAuthToken } = require_jwt();
    var {
      normalizeEmail,
      isValidEmail,
      generateSecureOtp,
      hashOtp,
      verifyOtpHash
    } = require_validation();
    var OTP_EXPIRY_MINUTES = 10;
    var OTP_COOLDOWN_SECONDS = 60;
    var OTP_MAX_ATTEMPTS = 5;
    var GENERIC_RECOVERY_MESSAGE = "If an account with these details exists and has a verified email, a recovery code will be sent.";
    var generateToken = /* @__PURE__ */ __name((userId, role, tokenVersion = 0) => {
      return signAuthToken({ userId, role, tokenVersion }, "30d");
    }, "generateToken");
    var AuthController = {
      // Register Customer
      registerCustomer: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        const { name, phone, email, password, preferred_language, restaurant_id, address_line, landmark, avatar_url } = req.body;
        try {
          if (!name || !phone || !password || !email) {
            if (avatar_url) await safeDeleteUploadIfUnreferenced(db, avatar_url);
            return res.status(400).json({
              success: false,
              message: "Name, phone number, email address, and password are required"
            });
          }
          const normalizedEmail = normalizeEmail(email);
          if (!isValidEmail(normalizedEmail)) {
            if (avatar_url) await safeDeleteUploadIfUnreferenced(db, avatar_url);
            return res.status(400).json({
              success: false,
              message: "Please enter a valid email address"
            });
          }
          const existing = await client.query("SELECT id FROM users WHERE phone = $1", [phone.trim()]);
          if (existing.rowCount > 0) {
            if (avatar_url) await safeDeleteUploadIfUnreferenced(db, avatar_url);
            return res.status(409).json({
              success: false,
              message: "An account with this phone number already exists"
            });
          }
          const existingEmail = await client.query(
            "SELECT id FROM users WHERE LOWER(BTRIM(email)) = $1",
            [normalizedEmail]
          );
          if (existingEmail.rowCount > 0) {
            if (avatar_url) await safeDeleteUploadIfUnreferenced(db, avatar_url);
            return res.status(409).json({
              success: false,
              message: "An account with this email address already exists"
            });
          }
          await client.query("BEGIN");
          const passwordHash = await hashPassword(password);
          const lang = ["en", "hi", "gu"].includes(preferred_language) ? preferred_language : "en";
          const userRes = await client.query(
            `INSERT INTO users (name, phone, email, email_verified_at, password_hash, role, preferred_language, avatar_url)
         VALUES ($1, $2, $3, NOW(), $4, 'customer', $5, $6)
         RETURNING id, name, phone, email, email_verified_at, role, preferred_language, avatar_url, token_version`,
            [name.trim(), phone.trim(), normalizedEmail, passwordHash, lang, avatar_url ? avatar_url.trim() : null]
          );
          const user = userRes.rows[0];
          let targetRestaurantId = null;
          if (restaurant_id) {
            const restRes = await client.query(
              "SELECT id FROM restaurants WHERE id = $1 AND approval_status = 'approved'",
              [restaurant_id]
            );
            if (restRes.rowCount > 0) {
              targetRestaurantId = restRes.rows[0].id;
            }
          }
          await client.query(
            `INSERT INTO customer_profiles (user_id, restaurant_id) VALUES ($1, $2)`,
            [user.id, targetRestaurantId]
          );
          if (address_line) {
            await client.query(
              `INSERT INTO customer_addresses 
            (customer_id, label, recipient_name, phone, address_line, landmark, is_default)
           VALUES ($1, 'Home', $2, $3, $4, $5, TRUE)`,
              [user.id, user.name, user.phone, address_line.trim(), landmark ? landmark.trim() : null]
            );
          }
          await client.query("COMMIT");
          const token = await generateToken(user.id, user.role, user.token_version ?? 0);
          delete user.token_version;
          return res.status(201).json({
            success: true,
            message: "Customer registered successfully",
            token,
            user,
            linked_restaurant_id: targetRestaurantId
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          if (avatar_url) await safeDeleteUploadIfUnreferenced(db, avatar_url);
          if (error3.code === "23505") {
            return res.status(409).json({
              success: false,
              message: "Phone number or email address is already registered"
            });
          }
          console.error("Register customer error:", error3);
          return res.status(500).json({ success: false, message: "Error registering customer account" });
        } finally {
          client.release();
        }
      }, "registerCustomer"),
      // Register Restaurant Owner (Pending admin approval)
      registerOwner: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        const {
          name,
          phone,
          email,
          password,
          preferred_language,
          restaurant_name,
          restaurant_address,
          restaurant_phone,
          upi_id,
          upi_account_type,
          avatar_url,
          photo_url,
          auto_upi_verification_enabled
        } = req.body;
        const uploadedAvatarFile = req.files?.avatar?.[0];
        const uploadedRestaurantPhotoFile = req.files?.restaurant_photo?.[0];
        let resolvedAvatarUrl = avatar_url ? avatar_url.trim() : null;
        let resolvedRestaurantPhotoUrl = photo_url ? photo_url.trim() : null;
        const uploadedR2Urls = [];
        try {
          if (!name || !phone || !email || !password || !restaurant_name || !restaurant_phone) {
            return res.status(400).json({
              success: false,
              message: "Owner name, phone, email, password, restaurant name, and restaurant contact phone are required"
            });
          }
          const normalizedEmail = normalizeEmail(email);
          if (!isValidEmail(normalizedEmail)) {
            return res.status(400).json({
              success: false,
              message: "Please enter a valid email address"
            });
          }
          const existing = await client.query("SELECT id FROM users WHERE phone = $1", [phone.trim()]);
          if (existing.rowCount > 0) {
            return res.status(409).json({
              success: false,
              message: "An account with this phone number already exists"
            });
          }
          const existingEmail = await client.query(
            "SELECT id FROM users WHERE LOWER(BTRIM(email)) = $1",
            [normalizedEmail]
          );
          if (existingEmail.rowCount > 0) {
            return res.status(409).json({
              success: false,
              message: "An account with this email address already exists"
            });
          }
          const trimmedUpi = upi_id ? upi_id.trim() : null;
          if (trimmedUpi) {
            const vpaRegex = /^[\w.\-]+@[\w.\-]+$/;
            if (!vpaRegex.test(trimmedUpi)) {
              return res.status(400).json({
                success: false,
                message: "Invalid UPI ID format (e.g., username@bank)"
              });
            }
            if (!["personal", "merchant"].includes(upi_account_type)) {
              return res.status(400).json({
                success: false,
                message: "UPI account type must be either 'personal' or 'merchant'"
              });
            }
          }
          const autoUpiEnabled = auto_upi_verification_enabled === true || auto_upi_verification_enabled === "true";
          await client.query("BEGIN");
          const passwordHash = await hashPassword(password);
          const lang = ["en", "hi", "gu"].includes(preferred_language) ? preferred_language : "en";
          const userRes = await client.query(
            `INSERT INTO users (name, phone, email, email_verified_at, password_hash, role, preferred_language, avatar_url)
         VALUES ($1, $2, $3, NOW(), $4, 'owner', $5, $6)
         RETURNING id, name, phone, email, email_verified_at, role, preferred_language, avatar_url, token_version`,
            [name.trim(), phone.trim(), normalizedEmail, passwordHash, lang, resolvedAvatarUrl]
          );
          let user = userRes.rows[0];
          const restRes = await client.query(
            `INSERT INTO restaurants 
          (owner_id, name, address, contact_phone, photo_url, approval_status, upi_id, upi_account_type, upi_verification_status, auto_upi_verification_enabled)
         VALUES ($1, $2, $3, $4, $5, 'pending', $6, $7, 'pending', $8)
         RETURNING *`,
            [
              user.id,
              restaurant_name.trim(),
              restaurant_address ? restaurant_address.trim() : null,
              restaurant_phone.trim(),
              resolvedRestaurantPhotoUrl,
              trimmedUpi,
              trimmedUpi ? upi_account_type : null,
              autoUpiEnabled
            ]
          );
          let restaurant = restRes.rows[0];
          const r2Bucket = getR2Bucket(req);
          if (uploadedAvatarFile) {
            const uploadedAvatar = await uploadImageToR2(r2Bucket, uploadedAvatarFile, {
              folder: "avatars",
              entityPrefix: "user",
              entityId: user.id
            });
            resolvedAvatarUrl = uploadedAvatar.url;
            uploadedR2Urls.push(resolvedAvatarUrl);
            const updUser = await client.query(
              `UPDATE users SET avatar_url = $1 WHERE id = $2
           RETURNING id, name, phone, email, email_verified_at, role, preferred_language, avatar_url, token_version`,
              [resolvedAvatarUrl, user.id]
            );
            user = updUser.rows[0];
          }
          if (uploadedRestaurantPhotoFile) {
            const uploadedRestPhoto = await uploadImageToR2(r2Bucket, uploadedRestaurantPhotoFile, {
              folder: "restaurants",
              entityPrefix: "restaurant",
              entityId: restaurant.id
            });
            resolvedRestaurantPhotoUrl = uploadedRestPhoto.url;
            uploadedR2Urls.push(resolvedRestaurantPhotoUrl);
            const updRest = await client.query(
              `UPDATE restaurants SET photo_url = $1 WHERE id = $2 RETURNING *`,
              [resolvedRestaurantPhotoUrl, restaurant.id]
            );
            restaurant = updRest.rows[0];
          }
          try {
            await NotificationService.notifyApprovalRequestReceived(client, {
              restaurant,
              owner: user
            });
          } catch (notifErr) {
            console.error("Error notifying admin of restaurant approval request:", notifErr);
          }
          await client.query("COMMIT");
          const token = await generateToken(user.id, user.role, user.token_version ?? 0);
          delete user.token_version;
          return res.status(201).json({
            success: true,
            message: "Restaurant owner account created. Restaurant is pending platform administrator approval.",
            token,
            user,
            restaurant
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          const r2Bucket = getR2Bucket(req);
          for (const u of uploadedR2Urls) {
            await deleteR2ObjectByUrl(r2Bucket, u);
          }
          if (error3.code === "23505") {
            return res.status(409).json({
              success: false,
              message: "Phone number or email address is already registered"
            });
          }
          console.error("Register owner error:", error3);
          return res.status(500).json({ success: false, message: "Error registering restaurant owner" });
        } finally {
          client.release();
        }
      }, "registerOwner"),
      // Login (supports legacy users with NULL email; phone remains login identifier)
      login: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { phone, password } = req.body;
          if (!phone || !password) {
            return res.status(400).json({
              success: false,
              message: "Phone number and password are required"
            });
          }
          const userRes = await db.query(
            `SELECT id, name, phone, email, email_verified_at, password_hash, role, preferred_language, avatar_url, is_active, token_version
         FROM users WHERE phone = $1`,
            [phone.trim()]
          );
          if (userRes.rowCount === 0) {
            return res.status(401).json({ success: false, message: "Invalid phone number or password" });
          }
          const user = userRes.rows[0];
          if (!user.is_active) {
            return res.status(403).json({ success: false, message: "This account has been deactivated" });
          }
          const isMatch = await verifyPassword(password, user.password_hash);
          if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid phone number or password" });
          }
          if (needsRehash(user.password_hash)) {
            try {
              const upgradedHash = await hashPassword(password);
              await db.query("UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2", [
                upgradedHash,
                user.id
              ]);
            } catch (rehashErr) {
              console.error("Non-fatal PBKDF2 rehash error:", rehashErr.message);
            }
          }
          const token = await generateToken(user.id, user.role, user.token_version ?? 0);
          delete user.password_hash;
          delete user.token_version;
          let restaurant = null;
          let customerProfile = null;
          if (user.role === "owner") {
            const restRes = await db.query("SELECT * FROM restaurants WHERE owner_id = $1", [user.id]);
            restaurant = restRes.rowCount > 0 ? restRes.rows[0] : null;
          } else if (user.role === "rider" || user.role === "manager") {
            const staffRes = await db.query(
              `SELECT r.*, rs.role as staff_role, rs.is_active as staff_active 
           FROM restaurant_staff rs 
           JOIN restaurants r ON r.id = rs.restaurant_id 
           WHERE rs.user_id = $1 AND rs.is_active = TRUE`,
              [user.id]
            );
            restaurant = staffRes.rowCount > 0 ? staffRes.rows[0] : null;
          } else if (user.role === "customer") {
            const custRes = await db.query(
              `SELECT cp.*, r.name as restaurant_name, r.approval_status as restaurant_status, r.contact_phone as restaurant_phone, r.upi_id as restaurant_upi, r.photo_url as restaurant_photo_url
           FROM customer_profiles cp
           LEFT JOIN restaurants r ON r.id = cp.restaurant_id
           WHERE cp.user_id = $1`,
              [user.id]
            );
            customerProfile = custRes.rowCount > 0 ? custRes.rows[0] : null;
          }
          return res.json({
            success: true,
            message: "Login successful",
            token,
            user,
            restaurant,
            customerProfile
          });
        } catch (error3) {
          console.error("Login error:", error3);
          return res.status(500).json({ success: false, message: "Internal server error" });
        }
      }, "login"),
      // Get current user profile details
      getMe: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const user = { ...req.user };
          delete user.token_version;
          let restaurant = null;
          let customerProfile = null;
          let addresses = [];
          if (user.role === "owner") {
            const restRes = await db.query("SELECT * FROM restaurants WHERE owner_id = $1", [user.id]);
            restaurant = restRes.rowCount > 0 ? restRes.rows[0] : null;
          } else if (user.role === "rider" || user.role === "manager") {
            const staffRes = await db.query(
              `SELECT r.*, rs.role as staff_role, rs.is_active as staff_active 
           FROM restaurant_staff rs 
           JOIN restaurants r ON r.id = rs.restaurant_id 
           WHERE rs.user_id = $1 AND rs.is_active = TRUE`,
              [user.id]
            );
            restaurant = staffRes.rowCount > 0 ? staffRes.rows[0] : null;
          } else if (user.role === "customer") {
            const custRes = await db.query(
              `SELECT cp.*, r.name as restaurant_name, r.approval_status as restaurant_status, r.contact_phone as restaurant_phone, r.upi_id as restaurant_upi, r.photo_url as restaurant_photo_url
           FROM customer_profiles cp
           LEFT JOIN restaurants r ON r.id = cp.restaurant_id
           WHERE cp.user_id = $1`,
              [user.id]
            );
            customerProfile = custRes.rowCount > 0 ? custRes.rows[0] : null;
            const addrRes = await db.query(
              "SELECT * FROM customer_addresses WHERE customer_id = $1 ORDER BY is_default DESC, id DESC",
              [user.id]
            );
            addresses = addrRes.rows;
          }
          return res.json({
            success: true,
            user,
            restaurant,
            customerProfile,
            addresses
          });
        } catch (error3) {
          console.error("GetMe error:", error3);
          return res.status(500).json({ success: false, message: "Internal server error" });
        }
      }, "getMe"),
      // Authenticated profile avatar upload (Customer, Owner, Staff, Admin)
      uploadProfileAvatar: /* @__PURE__ */ __name(async (req, res) => {
        if (!req.file) {
          return res.status(400).json({ success: false, message: "No avatar image provided" });
        }
        const r2Bucket = getR2Bucket(req);
        let uploadedAvatar = null;
        try {
          const oldAvatarUrl = req.user.avatar_url;
          uploadedAvatar = await uploadImageToR2(r2Bucket, req.file, {
            folder: "avatars",
            entityPrefix: "user",
            entityId: req.user.id
          });
          const newAvatarUrl = uploadedAvatar.url;
          const result = await db.query(
            `UPDATE users SET avatar_url = $1, updated_at = NOW()
         WHERE id = $2
         RETURNING id, name, phone, email, email_verified_at, role, preferred_language, avatar_url`,
            [newAvatarUrl, req.user.id]
          );
          if (oldAvatarUrl && oldAvatarUrl !== newAvatarUrl) {
            await safeDeleteUploadIfUnreferenced(db, oldAvatarUrl, r2Bucket);
          }
          return res.json({
            success: true,
            message: "Profile photo updated successfully",
            avatar_url: newAvatarUrl,
            user: result.rows[0]
          });
        } catch (error3) {
          if (uploadedAvatar) {
            await deleteR2ObjectByUrl(r2Bucket, uploadedAvatar.url);
          }
          console.error("uploadProfileAvatar error:", error3);
          return res.status(error3.statusCode || 500).json({
            success: false,
            message: error3.statusCode ? error3.message : "Error uploading profile photo"
          });
        }
      }, "uploadProfileAvatar"),
      // Authenticated profile avatar delete (restores initials fallback)
      deleteProfileAvatar: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const oldAvatarUrl = req.user.avatar_url;
          const result = await db.query(
            `UPDATE users SET avatar_url = NULL, updated_at = NOW()
         WHERE id = $1
         RETURNING id, name, phone, email, email_verified_at, role, preferred_language, avatar_url`,
            [req.user.id]
          );
          if (oldAvatarUrl) {
            await safeDeleteUploadIfUnreferenced(db, oldAvatarUrl);
          }
          return res.json({
            success: true,
            message: "Profile photo removed",
            user: result.rows[0]
          });
        } catch (error3) {
          console.error("deleteProfileAvatar error:", error3);
          return res.status(500).json({ success: false, message: "Error removing profile photo" });
        }
      }, "deleteProfileAvatar"),
      // Update profile
      updateProfile: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { name, preferred_language, avatar_url, email } = req.body;
          const updates = [];
          const values = [];
          let idx = 1;
          const oldAvatarUrl = req.user.avatar_url;
          if (name !== void 0) {
            if (!name || !name.trim()) {
              return res.status(400).json({ success: false, message: "Name cannot be empty" });
            }
            updates.push(`name = $${idx++}`);
            values.push(name.trim());
          }
          if (preferred_language && ["en", "hi", "gu"].includes(preferred_language)) {
            updates.push(`preferred_language = $${idx++}`);
            values.push(preferred_language);
          }
          if (avatar_url !== void 0) {
            updates.push(`avatar_url = $${idx++}`);
            values.push(avatar_url ? avatar_url.trim() : null);
          }
          if (email !== void 0) {
            const normalized = normalizeEmail(email);
            if (!normalized || !isValidEmail(normalized)) {
              return res.status(400).json({ success: false, message: "Please enter a valid email address" });
            }
            const dup = await db.query(
              "SELECT id FROM users WHERE LOWER(BTRIM(email)) = $1 AND id <> $2",
              [normalized, req.user.id]
            );
            if (dup.rowCount > 0) {
              return res.status(409).json({
                success: false,
                message: "This email address is already in use by another account"
              });
            }
            if (normalized !== normalizeEmail(req.user.email || "")) {
              updates.push(`email = $${idx++}`);
              values.push(normalized);
              updates.push(`email_verified_at = NULL`);
            }
          }
          if (updates.length === 0) {
            const safeUser = { ...req.user };
            delete safeUser.token_version;
            return res.json({ success: true, user: safeUser });
          }
          updates.push(`updated_at = NOW()`);
          values.push(req.user.id);
          const q = `UPDATE users SET ${updates.join(", ")} WHERE id = $${idx}
                 RETURNING id, name, phone, email, email_verified_at, role, preferred_language, avatar_url`;
          const result = await db.query(q, values);
          if (avatar_url !== void 0 && oldAvatarUrl && oldAvatarUrl !== result.rows[0].avatar_url) {
            await safeDeleteUploadIfUnreferenced(db, oldAvatarUrl);
          }
          return res.json({
            success: true,
            message: "Profile updated successfully",
            user: result.rows[0]
          });
        } catch (error3) {
          if (error3.code === "23505") {
            return res.status(409).json({
              success: false,
              message: "This email address is already in use by another account"
            });
          }
          console.error("Update profile error:", error3);
          return res.status(500).json({ success: false, message: "Error updating profile" });
        }
      }, "updateProfile"),
      // Send OTP to verify a new/changed email address in Edit Profile
      sendEmailVerificationOtp: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const normalized = normalizeEmail(req.body.email);
          if (!isValidEmail(normalized)) {
            return res.status(400).json({ success: false, message: "Please enter a valid email address" });
          }
          const dup = await db.query(
            "SELECT id FROM users WHERE LOWER(BTRIM(email)) = $1 AND id <> $2",
            [normalized, req.user.id]
          );
          if (dup.rowCount > 0) {
            return res.status(409).json({
              success: false,
              message: "This email address is already in use by another account"
            });
          }
          const userRow = (await db.query(
            "SELECT email_verification_last_sent_at FROM users WHERE id = $1",
            [req.user.id]
          )).rows[0];
          if (userRow?.email_verification_last_sent_at) {
            const elapsed = (Date.now() - new Date(userRow.email_verification_last_sent_at).getTime()) / 1e3;
            if (elapsed < OTP_COOLDOWN_SECONDS) {
              const waitSec = Math.ceil(OTP_COOLDOWN_SECONDS - elapsed);
              return res.status(429).json({
                success: false,
                message: `Please wait ${waitSec} seconds before requesting another code.`
              });
            }
          }
          const otp = generateSecureOtp();
          const otpHash = hashOtp(otp);
          await db.query(
            `UPDATE users
         SET email_verification_pending_email = $1,
             email_verification_otp_hash = $2,
             email_verification_otp_expires_at = NOW() + INTERVAL '${OTP_EXPIRY_MINUTES} minutes',
             email_verification_otp_attempts = 0,
             email_verification_last_sent_at = NOW(),
             updated_at = NOW()
         WHERE id = $3`,
            [normalized, otpHash, req.user.id]
          );
          try {
            await MailService.sendEmailVerificationOtp({
              to: normalized,
              userName: req.user.name,
              otp,
              expiryMinutes: OTP_EXPIRY_MINUTES
            });
          } catch (mailErr) {
            await db.query(
              `UPDATE users
           SET email_verification_pending_email = NULL,
               email_verification_otp_hash = NULL,
               email_verification_otp_expires_at = NULL,
               email_verification_otp_attempts = 0,
               email_verification_last_sent_at = NULL
           WHERE id = $1`,
              [req.user.id]
            );
            console.error("sendEmailVerificationOtp mail error:", mailErr.code || "", mailErr.message);
            const detail = !MailService.isConfigured() ? "Email service is not configured on the server (GMAIL_USER / GOOGLE_* OAuth credentials)." : "Unable to send verification email right now. Please try again later.";
            return res.status(503).json({
              success: false,
              message: detail
            });
          }
          return res.json({
            success: true,
            message: "Verification code sent to your email address."
          });
        } catch (error3) {
          console.error("sendEmailVerificationOtp error:", error3);
          return res.status(500).json({ success: false, message: "Error sending verification code" });
        }
      }, "sendEmailVerificationOtp"),
      // Verify OTP and persist verified email in users table
      verifyEmailOtp: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const otp = String(req.body.otp || "").trim();
          if (!/^\d{6}$/.test(otp)) {
            return res.status(400).json({ success: false, message: "Please enter the 6-digit verification code" });
          }
          await client.query("BEGIN");
          const userRes = await client.query(
            `SELECT id, email_verification_pending_email, email_verification_otp_hash,
                email_verification_otp_expires_at, email_verification_otp_attempts
         FROM users WHERE id = $1 FOR UPDATE`,
            [req.user.id]
          );
          const user = userRes.rows[0];
          if (!user || !user.email_verification_pending_email || !user.email_verification_otp_hash || !user.email_verification_otp_expires_at) {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: "No pending email verification found. Please request a new code."
            });
          }
          if (new Date(user.email_verification_otp_expires_at).getTime() <= Date.now()) {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: "Verification code has expired. Please request a new code."
            });
          }
          if ((user.email_verification_otp_attempts || 0) >= OTP_MAX_ATTEMPTS) {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: "Maximum verification attempts exceeded. Please request a new code."
            });
          }
          if (!verifyOtpHash(otp, user.email_verification_otp_hash)) {
            const nextAttempts = (user.email_verification_otp_attempts || 0) + 1;
            const exhausted = nextAttempts >= OTP_MAX_ATTEMPTS;
            await client.query(
              `UPDATE users
           SET email_verification_otp_attempts = $1,
               email_verification_otp_hash = CASE WHEN $2 THEN NULL ELSE email_verification_otp_hash END,
               email_verification_otp_expires_at = CASE WHEN $2 THEN NULL ELSE email_verification_otp_expires_at END
           WHERE id = $3`,
              [nextAttempts, exhausted, req.user.id]
            );
            await client.query("COMMIT");
            return res.status(400).json({ success: false, message: "Invalid verification code." });
          }
          const verifiedEmail = normalizeEmail(user.email_verification_pending_email);
          const dup = await client.query(
            "SELECT id FROM users WHERE LOWER(BTRIM(email)) = $1 AND id <> $2",
            [verifiedEmail, req.user.id]
          );
          if (dup.rowCount > 0) {
            await client.query("ROLLBACK");
            return res.status(409).json({
              success: false,
              message: "This email address is already in use by another account"
            });
          }
          const updated = await client.query(
            `UPDATE users
         SET email = $1,
             email_verified_at = NOW(),
             email_verification_pending_email = NULL,
             email_verification_otp_hash = NULL,
             email_verification_otp_expires_at = NULL,
             email_verification_otp_attempts = 0,
             email_verification_last_sent_at = NULL,
             updated_at = NOW()
         WHERE id = $2
         RETURNING id, name, phone, email, email_verified_at, role, preferred_language, avatar_url`,
            [verifiedEmail, req.user.id]
          );
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "Email verified successfully",
            user: updated.rows[0]
          });
        } catch (error3) {
          try {
            await client.query("ROLLBACK");
          } catch (_) {
          }
          console.error("verifyEmailOtp error:", error3);
          return res.status(500).json({ success: false, message: "Error verifying email" });
        } finally {
          client.release();
        }
      }, "verifyEmailOtp"),
      // Public Forgot Password: request 6-digit OTP to verified email (all roles)
      forgotPassword: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const rawIdentifier = String(req.body.identifier || req.body.email || req.body.phone || "").trim();
          if (!rawIdentifier) {
            return res.status(400).json({
              success: false,
              message: "Please enter your phone number or verified email address"
            });
          }
          const normalizedEmail = normalizeEmail(rawIdentifier);
          const userRes = await db.query(
            `SELECT id, name, phone, email, email_verified_at, is_active, password_reset_last_sent_at
         FROM users
         WHERE phone = $1 OR (LOWER(BTRIM(email)) = $2 AND email_verified_at IS NOT NULL)
         LIMIT 1`,
            [rawIdentifier, normalizedEmail]
          );
          if (userRes.rowCount === 0) {
            return res.json({ success: true, message: GENERIC_RECOVERY_MESSAGE });
          }
          const user = userRes.rows[0];
          if (!user.is_active || !user.email || !user.email_verified_at) {
            return res.json({ success: true, message: GENERIC_RECOVERY_MESSAGE });
          }
          if (user.password_reset_last_sent_at) {
            const elapsedSec = (Date.now() - new Date(user.password_reset_last_sent_at).getTime()) / 1e3;
            if (elapsedSec < OTP_COOLDOWN_SECONDS) {
              return res.json({ success: true, message: GENERIC_RECOVERY_MESSAGE });
            }
          }
          const otp = generateSecureOtp();
          const otpHash = hashOtp(otp);
          await db.query(
            `UPDATE users
         SET password_reset_otp_hash = $1,
             password_reset_otp_expires_at = NOW() + INTERVAL '${OTP_EXPIRY_MINUTES} minutes',
             password_reset_otp_attempts = 0,
             password_reset_last_sent_at = NOW(),
             updated_at = NOW()
         WHERE id = $2`,
            [otpHash, user.id]
          );
          try {
            await MailService.sendPasswordResetOtp({
              to: user.email,
              userName: user.name,
              otp,
              expiryMinutes: OTP_EXPIRY_MINUTES
            });
          } catch (mailErr) {
            await db.query(
              `UPDATE users
           SET password_reset_otp_hash = NULL,
               password_reset_otp_expires_at = NULL,
               password_reset_otp_attempts = 0,
               password_reset_last_sent_at = NULL
           WHERE id = $1`,
              [user.id]
            );
            console.error("forgotPassword mail delivery error:", mailErr.message);
            return res.status(503).json({
              success: false,
              message: "Unable to send recovery email at the moment. Please try again later."
            });
          }
          return res.json({ success: true, message: GENERIC_RECOVERY_MESSAGE });
        } catch (error3) {
          console.error("forgotPassword error:", error3);
          return res.status(500).json({ success: false, message: "Error processing password recovery request" });
        }
      }, "forgotPassword"),
      // Public Reset Password: verify OTP, update password, clear OTP fields to NULL, revoke sessions
      resetPassword: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const rawIdentifier = String(req.body.identifier || req.body.email || req.body.phone || "").trim();
          const otp = String(req.body.otp || "").trim();
          const newPassword = String(req.body.new_password || "");
          if (!rawIdentifier || !/^\d{6}$/.test(otp) || newPassword.length < 6) {
            return res.status(400).json({
              success: false,
              message: "Phone/email, 6-digit recovery code, and a new password (min 6 characters) are required"
            });
          }
          const normalizedEmail = normalizeEmail(rawIdentifier);
          await client.query("BEGIN");
          const userRes = await client.query(
            `SELECT id, email, email_verified_at, is_active,
                password_reset_otp_hash, password_reset_otp_expires_at, password_reset_otp_attempts
         FROM users
         WHERE phone = $1 OR (LOWER(BTRIM(email)) = $2 AND email_verified_at IS NOT NULL)
         LIMIT 1
         FOR UPDATE`,
            [rawIdentifier, normalizedEmail]
          );
          if (userRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(400).json({ success: false, message: "Invalid or expired recovery code." });
          }
          const user = userRes.rows[0];
          if (!user.is_active || !user.email || !user.email_verified_at || !user.password_reset_otp_hash || !user.password_reset_otp_expires_at) {
            await client.query("ROLLBACK");
            return res.status(400).json({ success: false, message: "Invalid or expired recovery code." });
          }
          if (new Date(user.password_reset_otp_expires_at).getTime() <= Date.now()) {
            await client.query(
              `UPDATE users
           SET password_reset_otp_hash = NULL,
               password_reset_otp_expires_at = NULL,
               password_reset_otp_attempts = 0
           WHERE id = $1`,
              [user.id]
            );
            await client.query("COMMIT");
            return res.status(400).json({ success: false, message: "Invalid or expired recovery code." });
          }
          if ((user.password_reset_otp_attempts || 0) >= OTP_MAX_ATTEMPTS) {
            await client.query("ROLLBACK");
            return res.status(400).json({ success: false, message: "Invalid or expired recovery code." });
          }
          if (!verifyOtpHash(otp, user.password_reset_otp_hash)) {
            const nextAttempts = (user.password_reset_otp_attempts || 0) + 1;
            const exhausted = nextAttempts >= OTP_MAX_ATTEMPTS;
            await client.query(
              `UPDATE users
           SET password_reset_otp_attempts = $1,
               password_reset_otp_hash = CASE WHEN $2 THEN NULL ELSE password_reset_otp_hash END,
               password_reset_otp_expires_at = CASE WHEN $2 THEN NULL ELSE password_reset_otp_expires_at END
           WHERE id = $3`,
              [nextAttempts, exhausted, user.id]
            );
            await client.query("COMMIT");
            return res.status(400).json({ success: false, message: "Invalid or expired recovery code." });
          }
          const newHash = await hashPassword(newPassword);
          await client.query(
            `UPDATE users
         SET password_hash = $1,
             password_reset_otp_hash = NULL,
             password_reset_otp_expires_at = NULL,
             password_reset_otp_attempts = 0,
             password_reset_last_sent_at = NULL,
             token_version = token_version + 1,
             updated_at = NOW()
         WHERE id = $2`,
            [newHash, user.id]
          );
          await client.query(
            `INSERT INTO audit_events (actor_user_id, event_type, entity_type, entity_id, details)
         VALUES ($1, 'password_reset_via_otp', 'user', $1, '{}'::jsonb)`,
            [user.id]
          );
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "Password reset successfully. Please sign in with your new password."
          });
        } catch (error3) {
          try {
            await client.query("ROLLBACK");
          } catch (_) {
          }
          console.error("resetPassword error:", error3);
          return res.status(500).json({ success: false, message: "Error resetting password" });
        } finally {
          client.release();
        }
      }, "resetPassword")
    };
    module.exports = AuthController;
  }
});

// controllers/adminController.js
var require_adminController = __commonJS({
  "controllers/adminController.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_db();
    var NotificationService = require_notificationService();
    var { safeDeleteUploadIfUnreferenced } = require_upload();
    var { getR2Bucket, uploadImageToR2, deleteR2ObjectByUrl } = require_r2StorageService();
    var { normalizeEmail, isValidEmail } = require_validation();
    var { hashPassword } = require_password();
    var AdminController = {
      // Get all restaurants with owner info
      getRestaurants: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { status } = req.query;
          let query = `
        SELECT r.*, u.name as owner_name, u.phone as owner_phone, u.email as owner_email,
               u.email_verified_at as owner_email_verified_at, u.is_active as owner_is_active,
               u.avatar_url as owner_avatar_url
        FROM restaurants r
        JOIN users u ON u.id = r.owner_id
      `;
          const params = [];
          if (status) {
            query += ` WHERE r.approval_status = $1`;
            params.push(status);
          }
          query += ` ORDER BY r.created_at DESC`;
          const result = await db.query(query, params);
          return res.json({ success: true, data: result.rows });
        } catch (error3) {
          console.error("Admin getRestaurants error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching restaurants" });
        }
      }, "getRestaurants"),
      // Approve restaurant
      approveRestaurant: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          const { verify_upi } = req.body;
          await client.query("BEGIN");
          let query = `
        UPDATE restaurants 
        SET approval_status = 'approved', approved_at = NOW(), updated_at = NOW()
      `;
          if (verify_upi) {
            query += `, upi_verification_status = 'verified', upi_verified_at = NOW()`;
          }
          query += ` WHERE id = $1 RETURNING *`;
          const result = await client.query(query, [id]);
          if (result.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Restaurant not found" });
          }
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'restaurant_approved', 'restaurant', $2, $3)`,
            [req.user.id, id, JSON.stringify({ verify_upi: !!verify_upi })]
          );
          try {
            await NotificationService.notifyRestaurantApproved(client, {
              restaurant: result.rows[0],
              ownerId: result.rows[0].owner_id
            });
          } catch (notifErr) {
            console.error("Error notifying owner of approval:", notifErr);
          }
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "Restaurant approved successfully",
            restaurant: result.rows[0]
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Admin approveRestaurant error:", error3);
          return res.status(500).json({ success: false, message: "Error approving restaurant" });
        } finally {
          client.release();
        }
      }, "approveRestaurant"),
      // Reject / Suspend restaurant
      updateRestaurantStatus: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          const { status, reason } = req.body;
          if (!["rejected", "suspended", "approved", "pending"].includes(status)) {
            return res.status(400).json({ success: false, message: "Invalid status value" });
          }
          await client.query("BEGIN");
          const result = await client.query(
            `UPDATE restaurants SET approval_status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`,
            [status, id]
          );
          if (result.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Restaurant not found" });
          }
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'restaurant_status_updated', 'restaurant', $2, $3)`,
            [req.user.id, id, JSON.stringify({ new_status: status, reason })]
          );
          if (status === "approved") {
            try {
              await NotificationService.notifyRestaurantApproved(client, {
                restaurant: result.rows[0],
                ownerId: result.rows[0].owner_id
              });
            } catch (notifErr) {
              console.error("Error notifying owner of status approval:", notifErr);
            }
          }
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: `Restaurant status updated to ${status}`,
            restaurant: result.rows[0]
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Admin updateRestaurantStatus error:", error3);
          return res.status(500).json({ success: false, message: "Error updating restaurant status" });
        } finally {
          client.release();
        }
      }, "updateRestaurantStatus"),
      // Verify / Reject UPI
      verifyUpi: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const { status } = req.body;
          if (!["verified", "rejected"].includes(status)) {
            return res.status(400).json({ success: false, message: "Status must be 'verified' or 'rejected'" });
          }
          let q = `UPDATE restaurants SET upi_verification_status = $1, updated_at = NOW()`;
          if (status === "verified") {
            q += `, upi_verified_at = NOW()`;
          }
          q += ` WHERE id = $2 AND upi_id IS NOT NULL RETURNING *`;
          const result = await db.query(q, [status, id]);
          if (result.rowCount === 0) {
            return res.status(400).json({
              success: false,
              message: "Restaurant not found or does not have a UPI ID configured"
            });
          }
          return res.json({
            success: true,
            message: `UPI verification status updated to ${status}`,
            restaurant: result.rows[0]
          });
        } catch (error3) {
          console.error("Admin verifyUpi error:", error3);
          return res.status(500).json({ success: false, message: "Error verifying UPI" });
        }
      }, "verifyUpi"),
      // Platform Statistics
      getStats: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const restStats = await db.query(`
        SELECT 
          COUNT(*) as total_restaurants,
          COUNT(*) FILTER (WHERE approval_status = 'approved') as approved_restaurants,
          COUNT(*) FILTER (WHERE approval_status = 'pending') as pending_restaurants
        FROM restaurants
      `);
          const userStats = await db.query(`
        SELECT 
          COUNT(*) FILTER (WHERE role = 'customer') as total_customers,
          COUNT(*) FILTER (WHERE role = 'owner') as total_owners
        FROM users
      `);
          const orderStats = await db.query(`
        SELECT 
          COUNT(*) as total_orders,
          COUNT(*) FILTER (WHERE order_status = 'delivered') as completed_orders,
          COUNT(*) FILTER (WHERE order_status = 'cancelled') as cancelled_orders,
          COALESCE(SUM(total_amount) FILTER (WHERE order_status = 'delivered'), 0) as total_delivered_volume
        FROM orders
      `);
          return res.json({
            success: true,
            stats: {
              restaurants: restStats.rows[0],
              users: userStats.rows[0],
              orders: orderStats.rows[0]
            }
          });
        } catch (error3) {
          console.error("Admin getStats error:", error3);
          return res.status(500).json({ success: false, message: "Error loading statistics" });
        }
      }, "getStats"),
      // Edit restaurant & owner info (Admin privileged)
      updateRestaurantAndOwner: /* @__PURE__ */ __name(async (req, res) => {
        const restaurantId = parseInt(req.params.id, 10);
        if (isNaN(restaurantId) || restaurantId <= 0) {
          return res.status(400).json({ success: false, message: "Invalid restaurant ID" });
        }
        const client = await db.getClient();
        try {
          const {
            name,
            address,
            contact_phone,
            upi_id,
            upi_account_type,
            upi_verification_status,
            auto_upi_verification_enabled,
            approval_status,
            owner_name,
            owner_phone,
            owner_email
          } = req.body;
          await client.query("BEGIN");
          const existingRes = await client.query(
            `SELECT r.*, u.id as owner_user_id, u.name as cur_owner_name, u.phone as cur_owner_phone, u.email as cur_owner_email
         FROM restaurants r
         JOIN users u ON u.id = r.owner_id
         WHERE r.id = $1 FOR UPDATE OF r`,
            [restaurantId]
          );
          if (existingRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Restaurant not found" });
          }
          const cur = existingRes.rows[0];
          const changedFields = [];
          const restUpdates = [];
          const restValues = [];
          let rIdx = 1;
          if (name !== void 0) {
            if (!String(name).trim()) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Restaurant name cannot be empty" });
            }
            restUpdates.push(`name = $${rIdx++}`);
            restValues.push(String(name).trim());
            changedFields.push("restaurant.name");
          }
          if (address !== void 0) {
            restUpdates.push(`address = $${rIdx++}`);
            restValues.push(address ? String(address).trim() : null);
            changedFields.push("restaurant.address");
          }
          if (contact_phone !== void 0) {
            if (!String(contact_phone).trim()) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Contact phone cannot be empty" });
            }
            restUpdates.push(`contact_phone = $${rIdx++}`);
            restValues.push(String(contact_phone).trim());
            changedFields.push("restaurant.contact_phone");
          }
          if (upi_id !== void 0) {
            const trimmedUpi = upi_id ? String(upi_id).trim() : null;
            if (trimmedUpi) {
              const vpaRegex = /^[\w.\-]+@[\w.\-]+$/;
              if (!vpaRegex.test(trimmedUpi)) {
                await client.query("ROLLBACK");
                return res.status(400).json({ success: false, message: "Invalid UPI ID format (e.g., username@bank)" });
              }
              const resolvedType = upi_account_type || cur.upi_account_type || "merchant";
              if (!["personal", "merchant"].includes(resolvedType)) {
                await client.query("ROLLBACK");
                return res.status(400).json({ success: false, message: "Invalid UPI account type" });
              }
              restUpdates.push(`upi_id = $${rIdx++}`);
              restValues.push(trimmedUpi);
              restUpdates.push(`upi_account_type = $${rIdx++}`);
              restValues.push(resolvedType);
            } else {
              restUpdates.push(`upi_id = NULL`);
              restUpdates.push(`upi_account_type = NULL`);
            }
            changedFields.push("restaurant.upi_id");
          } else if (upi_account_type !== void 0) {
            if (!["personal", "merchant"].includes(upi_account_type)) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Invalid UPI account type" });
            }
            if (cur.upi_id) {
              restUpdates.push(`upi_account_type = $${rIdx++}`);
              restValues.push(upi_account_type);
              changedFields.push("restaurant.upi_account_type");
            }
          }
          if (upi_verification_status !== void 0) {
            if (!["pending", "verified", "rejected"].includes(upi_verification_status)) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Invalid UPI verification status" });
            }
            restUpdates.push(`upi_verification_status = $${rIdx++}`);
            restValues.push(upi_verification_status);
            if (upi_verification_status === "verified") {
              restUpdates.push(`upi_verified_at = NOW()`);
            }
            changedFields.push("restaurant.upi_verification_status");
          }
          if (auto_upi_verification_enabled !== void 0) {
            restUpdates.push(`auto_upi_verification_enabled = $${rIdx++}`);
            restValues.push(Boolean(auto_upi_verification_enabled));
            changedFields.push("restaurant.auto_upi_verification_enabled");
          }
          if (approval_status !== void 0) {
            if (!["pending", "approved", "rejected", "suspended"].includes(approval_status)) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Invalid approval status" });
            }
            restUpdates.push(`approval_status = $${rIdx++}`);
            restValues.push(approval_status);
            if (approval_status === "approved") {
              restUpdates.push(`approved_at = COALESCE(approved_at, NOW())`);
            }
            changedFields.push("restaurant.approval_status");
          }
          if (restUpdates.length > 0) {
            restUpdates.push(`updated_at = NOW()`);
            restValues.push(restaurantId);
            await client.query(
              `UPDATE restaurants SET ${restUpdates.join(", ")} WHERE id = $${rIdx}`,
              restValues
            );
          }
          const userUpdates = [];
          const userValues = [];
          let uIdx = 1;
          if (owner_name !== void 0) {
            if (!String(owner_name).trim()) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Owner name cannot be empty" });
            }
            userUpdates.push(`name = $${uIdx++}`);
            userValues.push(String(owner_name).trim());
            changedFields.push("owner.name");
          }
          if (owner_phone !== void 0) {
            const trimmedPhone = String(owner_phone).trim();
            if (!trimmedPhone) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Owner phone cannot be empty" });
            }
            const dupPhone = await client.query(
              "SELECT id FROM users WHERE phone = $1 AND id <> $2",
              [trimmedPhone, cur.owner_user_id]
            );
            if (dupPhone.rowCount > 0) {
              await client.query("ROLLBACK");
              return res.status(409).json({ success: false, message: "Phone number already in use by another user" });
            }
            userUpdates.push(`phone = $${uIdx++}`);
            userValues.push(trimmedPhone);
            changedFields.push("owner.phone");
          }
          if (owner_email !== void 0) {
            const normalizedEmail = owner_email ? normalizeEmail(owner_email) : null;
            if (normalizedEmail) {
              if (!isValidEmail(normalizedEmail)) {
                await client.query("ROLLBACK");
                return res.status(400).json({ success: false, message: "Please enter a valid owner email address" });
              }
              const dupEmail = await client.query(
                "SELECT id FROM users WHERE LOWER(BTRIM(email)) = $1 AND id <> $2",
                [normalizedEmail, cur.owner_user_id]
              );
              if (dupEmail.rowCount > 0) {
                await client.query("ROLLBACK");
                return res.status(409).json({ success: false, message: "Email address already in use by another user" });
              }
              if (normalizedEmail !== normalizeEmail(cur.cur_owner_email || "")) {
                userUpdates.push(`email = $${uIdx++}`);
                userValues.push(normalizedEmail);
                userUpdates.push(`email_verified_at = NOW()`);
                changedFields.push("owner.email");
              }
            }
          }
          if (userUpdates.length > 0) {
            userUpdates.push(`updated_at = NOW()`);
            userValues.push(cur.owner_user_id);
            await client.query(
              `UPDATE users SET ${userUpdates.join(", ")} WHERE id = $${uIdx}`,
              userValues
            );
          }
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'admin_restaurant_owner_updated', 'restaurant', $2, $3::jsonb)`,
            [
              req.user.id,
              restaurantId,
              JSON.stringify({ owner_id: cur.owner_user_id, changed_fields: changedFields })
            ]
          );
          const refreshed = await client.query(
            `SELECT r.*, u.name as owner_name, u.phone as owner_phone, u.email as owner_email,
                u.email_verified_at as owner_email_verified_at, u.is_active as owner_is_active,
                u.avatar_url as owner_avatar_url
         FROM restaurants r
         JOIN users u ON u.id = r.owner_id
         WHERE r.id = $1`,
            [restaurantId]
          );
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "Restaurant and owner details updated successfully",
            restaurant: refreshed.rows[0]
          });
        } catch (error3) {
          try {
            await client.query("ROLLBACK");
          } catch (_) {
          }
          if (error3.code === "23505") {
            return res.status(409).json({ success: false, message: "Phone number or email is already in use" });
          }
          console.error("Admin updateRestaurantAndOwner error:", error3);
          return res.status(500).json({ success: false, message: "Error updating restaurant and owner details" });
        } finally {
          client.release();
        }
      }, "updateRestaurantAndOwner"),
      uploadRestaurantPhoto: /* @__PURE__ */ __name(async (req, res) => {
        const restaurantId = parseInt(req.params.id, 10);
        if (!req.file) {
          return res.status(400).json({ success: false, message: "No photo provided" });
        }
        const r2Bucket = getR2Bucket(req);
        let uploadedPhoto = null;
        try {
          const restRes = await db.query("SELECT id, owner_id, photo_url FROM restaurants WHERE id = $1", [restaurantId]);
          if (restRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Restaurant not found" });
          }
          const oldPhoto = restRes.rows[0].photo_url;
          uploadedPhoto = await uploadImageToR2(r2Bucket, req.file, {
            folder: "restaurants",
            entityPrefix: "restaurant",
            entityId: restaurantId
          });
          const newPhotoUrl = uploadedPhoto.url;
          await db.query("UPDATE restaurants SET photo_url = $1, updated_at = NOW() WHERE id = $2", [
            newPhotoUrl,
            restaurantId
          ]);
          if (oldPhoto && oldPhoto !== newPhotoUrl) {
            await safeDeleteUploadIfUnreferenced(db, oldPhoto, r2Bucket);
          }
          await db.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'admin_restaurant_photo_updated', 'restaurant', $2, $3::jsonb)`,
            [req.user.id, restaurantId, JSON.stringify({ changed_fields: ["restaurant.photo_url"] })]
          );
          return res.json({ success: true, photo_url: newPhotoUrl });
        } catch (error3) {
          if (uploadedPhoto) {
            await deleteR2ObjectByUrl(r2Bucket, uploadedPhoto.url);
          }
          console.error("Admin uploadRestaurantPhoto error:", error3);
          return res.status(error3.statusCode || 500).json({
            success: false,
            message: error3.statusCode ? error3.message : "Error uploading restaurant photo"
          });
        }
      }, "uploadRestaurantPhoto"),
      deleteRestaurantPhoto: /* @__PURE__ */ __name(async (req, res) => {
        const restaurantId = parseInt(req.params.id, 10);
        try {
          const restRes = await db.query("SELECT id, photo_url FROM restaurants WHERE id = $1", [restaurantId]);
          if (restRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Restaurant not found" });
          }
          const oldPhoto = restRes.rows[0].photo_url;
          await db.query("UPDATE restaurants SET photo_url = NULL, updated_at = NOW() WHERE id = $1", [restaurantId]);
          if (oldPhoto) {
            await safeDeleteUploadIfUnreferenced(db, oldPhoto);
          }
          await db.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'admin_restaurant_photo_removed', 'restaurant', $2, $3::jsonb)`,
            [req.user.id, restaurantId, JSON.stringify({ changed_fields: ["restaurant.photo_url"] })]
          );
          return res.json({ success: true, message: "Restaurant photo removed" });
        } catch (error3) {
          console.error("Admin deleteRestaurantPhoto error:", error3);
          return res.status(500).json({ success: false, message: "Error removing restaurant photo" });
        }
      }, "deleteRestaurantPhoto"),
      // Privileged owner password reset (no old password required; revokes owner sessions)
      resetOwnerPassword: /* @__PURE__ */ __name(async (req, res) => {
        const restaurantId = parseInt(req.params.id, 10);
        if (isNaN(restaurantId) || restaurantId <= 0) {
          return res.status(400).json({ success: false, message: "Invalid restaurant ID" });
        }
        const { new_password } = req.body;
        if (!new_password || String(new_password).length < 6) {
          return res.status(400).json({
            success: false,
            message: "New password must be at least 6 characters"
          });
        }
        const client = await db.getClient();
        try {
          await client.query("BEGIN");
          const restRes = await client.query(
            "SELECT id, owner_id FROM restaurants WHERE id = $1",
            [restaurantId]
          );
          if (restRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Restaurant not found" });
          }
          const ownerId = restRes.rows[0].owner_id;
          const newHash = await hashPassword(String(new_password));
          await client.query(
            `UPDATE users
         SET password_hash = $1,
             token_version = token_version + 1,
             password_reset_otp_hash = NULL,
             password_reset_otp_expires_at = NULL,
             password_reset_otp_attempts = 0,
             updated_at = NOW()
         WHERE id = $2`,
            [newHash, ownerId]
          );
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'admin_reset_owner_password', 'user', $3, $4::jsonb)`,
            [
              req.user.id,
              restaurantId,
              ownerId,
              JSON.stringify({ restaurant_id: restaurantId, owner_id: ownerId, changed_fields: ["password_hash", "token_version"] })
            ]
          );
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "Owner password reset successfully. Active owner sessions have been revoked."
          });
        } catch (error3) {
          try {
            await client.query("ROLLBACK");
          } catch (_) {
          }
          console.error("Admin resetOwnerPassword error:", error3);
          return res.status(500).json({ success: false, message: "Error resetting owner password" });
        } finally {
          client.release();
        }
      }, "resetOwnerPassword")
    };
    module.exports = AdminController;
  }
});

// services/translationService.js
var require_translationService = __commonJS({
  "services/translationService.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var EXACT_PHRASES = {
      "special kathiyawadi thali": {
        hi: "\u0938\u094D\u092A\u0947\u0936\u0932 \u0915\u093E\u0920\u093F\u092F\u093E\u0935\u093E\u0921\u093C\u0940 \u0925\u093E\u0932\u0940",
        gu: "\u0AB8\u0ACD\u0AAA\u0AC7\u0AB6\u0ABF\u0AAF\u0AB2 \u0A95\u0ABE\u0AA0\u0ABF\u0AAF\u0ABE\u0AB5\u0ABE\u0AA1\u0AC0 \u0AA5\u0ABE\u0AB3\u0AC0"
      },
      "executive punjabi thali": {
        hi: "\u090F\u0917\u094D\u091C\u0940\u0915\u094D\u092F\u0942\u091F\u093F\u0935 \u092A\u0902\u091C\u093E\u092C\u0940 \u0925\u093E\u0932\u0940",
        gu: "\u0A8F\u0A95\u0ACD\u0A9D\u0ABF\u0A95\u0ACD\u0AAF\u0AC1\u0A9F\u0ABF\u0AB5 \u0AAA\u0A82\u0A9C\u0ABE\u0AAC\u0AC0 \u0AA5\u0ABE\u0AB3\u0AC0"
      },
      "lite diet thali": {
        hi: "\u0932\u093E\u0907\u091F \u0921\u093E\u0907\u091F \u0925\u093E\u0932\u0940",
        gu: "\u0AB2\u0ABE\u0A87\u0A9F \u0AA1\u0ABE\u0AAF\u0AC7\u0A9F \u0AA5\u0ABE\u0AB3\u0AC0"
      },
      "premium royal punjabi thali": {
        hi: "\u092A\u094D\u0930\u0940\u092E\u093F\u092F\u092E \u0930\u0949\u092F\u0932 \u092A\u0902\u091C\u093E\u092C\u0940 \u0925\u093E\u0932\u0940",
        gu: "\u0AAA\u0ACD\u0AB0\u0AC0\u0AAE\u0ABF\u0AAF\u0AAE \u0AB0\u0ACB\u0AAF\u0AB2 \u0AAA\u0A82\u0A9C\u0ABE\u0AAC\u0AC0 \u0AA5\u0ABE\u0AB3\u0AC0"
      },
      "phulka roti": {
        hi: "\u092B\u0941\u0932\u094D\u0915\u093E \u0930\u094B\u091F\u0940",
        gu: "\u0AAB\u0AC1\u0AB2\u0A95\u0ABE \u0AB0\u0ACB\u0A9F\u0AB2\u0AC0"
      },
      "extra ghee phulka roti": {
        hi: "\u0905\u0924\u093F\u0930\u093F\u0915\u094D\u0924 \u0918\u0940 \u092B\u0941\u0932\u094D\u0915\u093E \u0930\u094B\u091F\u0940",
        gu: "\u0AB5\u0AA7\u0ABE\u0AB0\u0ABE\u0AA8\u0AC0 \u0A98\u0AC0 \u0AB5\u0ABE\u0AB3\u0AC0 \u0AAB\u0AC1\u0AB2\u0A95\u0ABE \u0AB0\u0ACB\u0A9F\u0AB2\u0AC0"
      },
      "sev tameta": {
        hi: "\u0938\u0947\u0935 \u091F\u092E\u093E\u091F\u0930",
        gu: "\u0AB8\u0AC7\u0AB5 \u0A9F\u0ABE\u0AAE\u0AC7\u0A9F\u0ABE"
      },
      "sev tameta nu shaak": {
        hi: "\u0938\u0947\u0935 \u091F\u092E\u093E\u091F\u0930 \u0915\u0940 \u0938\u092C\u094D\u091C\u093C\u0940",
        gu: "\u0AB8\u0AC7\u0AB5 \u0A9F\u0ABE\u0AAE\u0AC7\u0A9F\u0ABE\u0AA8\u0AC1\u0A82 \u0AB6\u0ABE\u0A95"
      },
      "dal fry": {
        hi: "\u0926\u093E\u0932 \u092B\u094D\u0930\u093E\u0908",
        gu: "\u0AA6\u0ABE\u0AB3 \u0AAB\u0ACD\u0AB0\u0ABE\u0AAF"
      },
      "steamed jeera rice": {
        hi: "\u091C\u0940\u0930\u093E \u0930\u093E\u0907\u0938",
        gu: "\u0A9C\u0AC0\u0AB0\u0ABE \u0AB0\u0ABE\u0A87\u0AB8"
      },
      "masala chaas": {
        hi: "\u092E\u0938\u093E\u0932\u093E \u091B\u093E\u091B",
        gu: "\u0AAE\u0AB8\u0ABE\u0AB2\u0ABE \u0A9B\u0ABE\u0AB6"
      },
      "gulab jamun": {
        hi: "\u0917\u0941\u0932\u093E\u092C \u091C\u093E\u092E\u0941\u0928",
        gu: "\u0A97\u0AC1\u0AB2\u0ABE\u0AAC \u0A9C\u0ABE\u0A82\u0AAC\u0AC1"
      },
      "gulab jamun (2 pcs)": {
        hi: "\u0917\u0941\u0932\u093E\u092C \u091C\u093E\u092E\u0941\u0928 (2 \u0928\u0917)",
        gu: "\u0A97\u0AC1\u0AB2\u0ABE\u0AAC \u0A9C\u0ABE\u0A82\u0AAC\u0AC1 (2 \u0AA8\u0A82\u0A97)"
      },
      "butter paneer": {
        hi: "\u092C\u091F\u0930 \u092A\u0928\u0940\u0930",
        gu: "\u0AAC\u0A9F\u0AB0 \u0AAA\u0AA8\u0AC0\u0AB0"
      },
      "paneer butter masala": {
        hi: "\u092A\u0928\u0940\u0930 \u092C\u091F\u0930 \u092E\u0938\u093E\u0932\u093E",
        gu: "\u0AAA\u0AA8\u0AC0\u0AB0 \u0AAC\u0A9F\u0AB0 \u0AAE\u0AB8\u0ABE\u0AB2\u0ABE"
      },
      "dal makhani": {
        hi: "\u0926\u093E\u0932 \u092E\u0916\u0928\u0940",
        gu: "\u0AA6\u0ABE\u0AB3 \u0AAE\u0A96\u0AA8\u0AC0"
      },
      "butter naan": {
        hi: "\u092C\u091F\u0930 \u0928\u093E\u0928",
        gu: "\u0AAC\u0A9F\u0AB0 \u0AA8\u0ABE\u0AA8"
      },
      "green salad": {
        hi: "\u0939\u0930\u093E \u0938\u0932\u093E\u0926",
        gu: "\u0AB2\u0AC0\u0AB2\u0AC1\u0A82 \u0AB8\u0AB2\u0ABE\u0AA1"
      },
      "roasted papad": {
        hi: "\u0938\u093F\u0915\u093E \u0939\u0941\u0906 \u092A\u093E\u092A\u0921\u093C",
        gu: "\u0AB6\u0AC7\u0A95\u0AC7\u0AB2\u0ACB \u0AAA\u0ABE\u0AAA\u0AA1"
      },
      "daily thali": {
        hi: "\u0926\u0948\u0928\u093F\u0915 \u0925\u093E\u0932\u0940",
        gu: "\u0AA6\u0AC8\u0AA8\u0ABF\u0A95 \u0AA5\u0ABE\u0AB3\u0AC0"
      },
      "standard lunch thali": {
        hi: "\u092E\u093E\u0928\u0915 \u0926\u094B\u092A\u0939\u0930 \u0915\u0940 \u0925\u093E\u0932\u0940",
        gu: "\u0AB8\u0ACD\u0A9F\u0ABE\u0AA8\u0ACD\u0AA1\u0AB0\u0ACD\u0AA1 \u0AAC\u0AAA\u0ACB\u0AB0\u0AA8\u0AC0 \u0AA5\u0ABE\u0AB3\u0AC0"
      }
    };
    var WORD_DICTIONARY = {
      thali: { hi: "\u0925\u093E\u0932\u0940", gu: "\u0AA5\u0ABE\u0AB3\u0AC0" },
      thalis: { hi: "\u0925\u093E\u0932\u093F\u092F\u093E\u0902", gu: "\u0AA5\u0ABE\u0AB3\u0AC0\u0A93" },
      special: { hi: "\u0938\u094D\u092A\u0947\u0936\u0932", gu: "\u0AB8\u0ACD\u0AAA\u0AC7\u0AB6\u0ABF\u0AAF\u0AB2" },
      kathiyawadi: { hi: "\u0915\u093E\u0920\u093F\u092F\u093E\u0935\u093E\u0921\u093C\u0940", gu: "\u0A95\u0ABE\u0AA0\u0ABF\u0AAF\u0ABE\u0AB5\u0ABE\u0AA1\u0AC0" },
      gujarati: { hi: "\u0917\u0941\u091C\u0930\u093E\u0924\u0940", gu: "\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0" },
      punjabi: { hi: "\u092A\u0902\u091C\u093E\u092C\u0940", gu: "\u0AAA\u0A82\u0A9C\u0ABE\u0AAC\u0AC0" },
      executive: { hi: "\u090F\u0917\u094D\u091C\u0940\u0915\u094D\u092F\u0942\u091F\u093F\u0935", gu: "\u0A8F\u0A95\u0ACD\u0A9D\u0ABF\u0A95\u0ACD\u0AAF\u0AC1\u0A9F\u0ABF\u0AB5" },
      premium: { hi: "\u092A\u094D\u0930\u0940\u092E\u093F\u092F\u092E", gu: "\u0AAA\u0ACD\u0AB0\u0AC0\u0AAE\u0ABF\u0AAF\u0AAE" },
      royal: { hi: "\u0936\u093E\u0939\u0940", gu: "\u0AB6\u0ABE\u0AB9\u0AC0" },
      lite: { hi: "\u0932\u093E\u0907\u091F", gu: "\u0AB2\u0ABE\u0A87\u0A9F" },
      diet: { hi: "\u0921\u093E\u0907\u091F", gu: "\u0AA1\u0ABE\u0AAF\u0AC7\u0A9F" },
      daily: { hi: "\u0926\u0948\u0928\u093F\u0915", gu: "\u0AA6\u0AC8\u0AA8\u0ABF\u0A95" },
      standard: { hi: "\u092E\u093E\u0928\u0915", gu: "\u0AB8\u0ACD\u0A9F\u0ABE\u0AA8\u0ACD\u0AA1\u0AB0\u0ACD\u0AA1" },
      unlimited: { hi: "\u0905\u0928\u0932\u093F\u092E\u093F\u091F\u0947\u0921", gu: "\u0A85\u0AA8\u0AB2\u0ABF\u0AAE\u0ABF\u0A9F\u0AC7\u0AA1" },
      lunch: { hi: "\u0926\u094B\u092A\u0939\u0930 \u0915\u093E \u092D\u094B\u091C\u0928", gu: "\u0AAC\u0AAA\u0ACB\u0AB0\u0AA8\u0AC1\u0A82 \u0AAD\u0ACB\u0A9C\u0AA8" },
      dinner: { hi: "\u0930\u093E\u0924 \u0915\u093E \u092D\u094B\u091C\u0928", gu: "\u0AB8\u0ABE\u0A82\u0A9C\u0AA8\u0AC1\u0A82 \u0AAD\u0ACB\u0A9C\u0AA8" },
      pack: { hi: "\u092A\u0948\u0915", gu: "\u0AAA\u0AC7\u0A95" },
      meal: { hi: "\u092D\u094B\u091C\u0928", gu: "\u0AAD\u0ACB\u0A9C\u0AA8" },
      roti: { hi: "\u0930\u094B\u091F\u0940", gu: "\u0AB0\u0ACB\u0A9F\u0AB2\u0AC0" },
      rotis: { hi: "\u0930\u094B\u091F\u093F\u092F\u093E\u0902", gu: "\u0AB0\u0ACB\u0A9F\u0AB2\u0AC0\u0A93" },
      phulka: { hi: "\u092B\u0941\u0932\u094D\u0915\u093E", gu: "\u0AAB\u0AC1\u0AB2\u0A95\u0ABE" },
      chapati: { hi: "\u091A\u092A\u093E\u0924\u0940", gu: "\u0A9A\u0AAA\u0ABE\u0AA4\u0AC0" },
      bhakri: { hi: "\u092D\u093E\u0916\u0930\u0940", gu: "\u0AAD\u0ABE\u0A96\u0AB0\u0AC0" },
      thepla: { hi: "\u0925\u0947\u092A\u0932\u093E", gu: "\u0AA5\u0AC7\u0AAA\u0AB2\u0ABE" },
      paratha: { hi: "\u092A\u0930\u093E\u0920\u093E", gu: "\u0AAA\u0AB0\u0ACB\u0AA0\u0ABE" },
      puri: { hi: "\u092A\u0942\u0930\u0940", gu: "\u0AAA\u0AC2\u0AB0\u0AC0" },
      naan: { hi: "\u0928\u093E\u0928", gu: "\u0AA8\u0ABE\u0AA8" },
      butter: { hi: "\u092C\u091F\u0930", gu: "\u0AAC\u0A9F\u0AB0" },
      ghee: { hi: "\u0918\u0940", gu: "\u0A98\u0AC0" },
      dal: { hi: "\u0926\u093E\u0932", gu: "\u0AA6\u0ABE\u0AB3" },
      kadhi: { hi: "\u0915\u0922\u093C\u0940", gu: "\u0A95\u0AA2\u0AC0" },
      makhani: { hi: "\u092E\u0916\u0928\u0940", gu: "\u0AAE\u0A96\u0AA8\u0AC0" },
      fry: { hi: "\u092B\u094D\u0930\u093E\u0908", gu: "\u0AAB\u0ACD\u0AB0\u0ABE\u0AAF" },
      tadka: { hi: "\u0924\u0921\u093C\u0915\u093E", gu: "\u0AA4\u0AA1\u0A95\u0ABE" },
      sambhar: { hi: "\u0938\u093E\u0902\u092D\u0930", gu: "\u0AB8\u0A82\u0AAD\u0ABE\u0AB0" },
      sabzi: { hi: "\u0938\u092C\u094D\u091C\u093C\u0940", gu: "\u0AB6\u0ABE\u0A95" },
      shaak: { hi: "\u0938\u092C\u094D\u091C\u093C\u0940", gu: "\u0AB6\u0ABE\u0A95" },
      curry: { hi: "\u0915\u0930\u0940", gu: "\u0A95\u0AB0\u0AC0" },
      paneer: { hi: "\u092A\u0928\u0940\u0930", gu: "\u0AAA\u0AA8\u0AC0\u0AB0" },
      tikka: { hi: "\u091F\u093F\u0915\u094D\u0915\u093E", gu: "\u0A9F\u0ABF\u0A95\u0ACD\u0A95\u0ABE" },
      masala: { hi: "\u092E\u0938\u093E\u0932\u093E", gu: "\u0AAE\u0AB8\u0ABE\u0AB2\u0ABE" },
      sev: { hi: "\u0938\u0947\u0935", gu: "\u0AB8\u0AC7\u0AB5" },
      tameta: { hi: "\u091F\u092E\u093E\u091F\u0930", gu: "\u0A9F\u0ABE\u0AAE\u0AC7\u0A9F\u0ABE" },
      tomato: { hi: "\u091F\u092E\u093E\u091F\u0930", gu: "\u0A9F\u0ABE\u0AAE\u0AC7\u0A9F\u0ABE" },
      aloo: { hi: "\u0906\u0932\u0942", gu: "\u0AAC\u0A9F\u0ABE\u0A95\u0ABE" },
      potato: { hi: "\u0906\u0932\u0942", gu: "\u0AAC\u0A9F\u0ABE\u0A95\u0ABE" },
      gobi: { hi: "\u0917\u094B\u092D\u0940", gu: "\u0AAB\u0ACD\u0AB2\u0ABE\u0AB5\u0AB0" },
      matar: { hi: "\u092E\u091F\u0930", gu: "\u0AB5\u0A9F\u0ABE\u0AA3\u0ABE" },
      peas: { hi: "\u092E\u091F\u0930", gu: "\u0AB5\u0A9F\u0ABE\u0AA3\u0ABE" },
      chana: { hi: "\u091A\u0928\u093E", gu: "\u0A9A\u0AA3\u0ABE" },
      chole: { hi: "\u091B\u094B\u0932\u0947", gu: "\u0A9B\u0ACB\u0AB2\u0AC7" },
      rajma: { hi: "\u0930\u093E\u091C\u092E\u093E", gu: "\u0AB0\u0ABE\u0A9C\u0AAE\u0ABE" },
      palak: { hi: "\u092A\u093E\u0932\u0915", gu: "\u0AAA\u0ABE\u0AB2\u0A95" },
      methi: { hi: "\u092E\u0947\u0925\u0940", gu: "\u0AAE\u0AC7\u0AA5\u0AC0" },
      bhindi: { hi: "\u092D\u093F\u0902\u0921\u0940", gu: "\u0AAD\u0AC0\u0A82\u0AA1\u0ABE" },
      baingan: { hi: "\u092C\u0948\u0902\u0917\u0928", gu: "\u0AB0\u0AC0\u0A82\u0A97\u0AA3" },
      ringna: { hi: "\u092C\u0948\u0902\u0917\u0928", gu: "\u0AB0\u0AC0\u0A82\u0A97\u0AA3" },
      bhartha: { hi: "\u092D\u0930\u094D\u0924\u093E", gu: "\u0A93\u0AB3\u0ACB" },
      olo: { hi: "\u092D\u0930\u094D\u0924\u093E", gu: "\u0A93\u0AB3\u0ACB" },
      undhiyu: { hi: "\u0909\u0902\u0927\u093F\u092F\u0942", gu: "\u0A89\u0A82\u0AA7\u0AC0\u0AAF\u0AC1\u0A82" },
      mix: { hi: "\u092E\u093F\u0915\u094D\u0938", gu: "\u0AAE\u0ABF\u0A95\u0ACD\u0AB8" },
      veg: { hi: "\u0935\u0947\u091C\u093F\u091F\u0947\u092C\u0932", gu: "\u0AB5\u0AC7\u0A9C" },
      vegetable: { hi: "\u0938\u092C\u094D\u091C\u093C\u0940", gu: "\u0AB6\u0ABE\u0A95\u0AAD\u0ABE\u0A9C\u0AC0" },
      rice: { hi: "\u091A\u093E\u0935\u0932", gu: "\u0AAD\u0ABE\u0AA4" },
      jeera: { hi: "\u091C\u0940\u0930\u093E", gu: "\u0A9C\u0AC0\u0AB0\u0AC1\u0A82" },
      steamed: { hi: "\u0938\u093E\u0926\u093E", gu: "\u0AB8\u0ABE\u0AA6\u0ACB" },
      pulao: { hi: "\u092A\u0941\u0932\u093E\u0935", gu: "\u0AAA\u0AC1\u0AB2\u0ABE\u0AB5" },
      biryani: { hi: "\u092C\u093F\u0930\u092F\u093E\u0928\u0940", gu: "\u0AAC\u0ABF\u0AB0\u0AAF\u0ABE\u0AA8\u0AC0" },
      khichdi: { hi: "\u0916\u093F\u091A\u0921\u093C\u0940", gu: "\u0A96\u0AC0\u0A9A\u0AA1\u0AC0" },
      chaas: { hi: "\u091B\u093E\u091B", gu: "\u0A9B\u0ABE\u0AB6" },
      buttermilk: { hi: "\u091B\u093E\u091B", gu: "\u0A9B\u0ABE\u0AB6" },
      curd: { hi: "\u0926\u0939\u0940", gu: "\u0AA6\u0AB9\u0AC0\u0A82" },
      dahi: { hi: "\u0926\u0939\u0940", gu: "\u0AA6\u0AB9\u0AC0\u0A82" },
      raita: { hi: "\u0930\u093E\u092F\u0924\u093E", gu: "\u0AB0\u0ABE\u0AAF\u0AA4\u0AC1\u0A82" },
      salad: { hi: "\u0938\u0932\u093E\u0926", gu: "\u0AB8\u0AB2\u0ABE\u0AA1" },
      papad: { hi: "\u092A\u093E\u092A\u0921\u093C", gu: "\u0AAA\u0ABE\u0AAA\u0AA1" },
      pickle: { hi: "\u0905\u091A\u093E\u0930", gu: "\u0A85\u0AA5\u0ABE\u0AA3\u0AC1\u0A82" },
      achar: { hi: "\u0905\u091A\u093E\u0930", gu: "\u0A85\u0AA5\u0ABE\u0AA3\u0AC1\u0A82" },
      chutney: { hi: "\u091A\u091F\u0928\u0940", gu: "\u0A9A\u0A9F\u0AA3\u0AC0" },
      gulab: { hi: "\u0917\u0941\u0932\u093E\u092C", gu: "\u0A97\u0AC1\u0AB2\u0ABE\u0AAC" },
      jamun: { hi: "\u091C\u093E\u092E\u0941\u0928", gu: "\u0A9C\u0ABE\u0A82\u0AAC\u0AC1" },
      sweet: { hi: "\u092E\u093F\u0920\u093E\u0908", gu: "\u0AAE\u0AC0\u0AA0\u0ABE\u0A88" },
      shrikhand: { hi: "\u0936\u094D\u0930\u0940\u0916\u0902\u0921", gu: "\u0AB6\u0ACD\u0AB0\u0AC0\u0A96\u0A82\u0AA1" },
      kheer: { hi: "\u0916\u0940\u0930", gu: "\u0A96\u0AC0\u0AB0" },
      halwa: { hi: "\u0939\u0932\u0935\u093E", gu: "\u0AB6\u0AC0\u0AB0\u0ACB" },
      shiro: { hi: "\u0939\u0932\u0935\u093E", gu: "\u0AB6\u0AC0\u0AB0\u0ACB" },
      laddoo: { hi: "\u0932\u0921\u094D\u0921\u0942", gu: "\u0AB2\u0ABE\u0AA1\u0AC1" },
      lassi: { hi: "\u0932\u0938\u094D\u0938\u0940", gu: "\u0AB2\u0AB8\u0ACD\u0AB8\u0AC0" },
      water: { hi: "\u092A\u093E\u0928\u0940", gu: "\u0AAA\u0ABE\u0AA3\u0AC0" },
      extra: { hi: "\u0905\u0924\u093F\u0930\u093F\u0915\u094D\u0924", gu: "\u0AB5\u0AA7\u0ABE\u0AB0\u0ABE\u0AA8\u0AC0" },
      fresh: { hi: "\u0924\u093E\u091C\u093C\u093E", gu: "\u0AA4\u0ABE\u0A9C\u0AC1\u0A82" },
      hot: { hi: "\u0917\u0930\u092E", gu: "\u0A97\u0AB0\u0AAE" },
      cold: { hi: "\u0920\u0902\u0921\u093E", gu: "\u0AA0\u0A82\u0AA1\u0AC1\u0A82" },
      rich: { hi: "\u0938\u094D\u0935\u093E\u0926\u093F\u0937\u094D\u091F", gu: "\u0AB8\u0ACD\u0AB5\u0ABE\u0AA6\u0ABF\u0AB7\u0ACD\u0A9F" },
      with: { hi: "\u0915\u0947 \u0938\u093E\u0925", gu: "\u0AB8\u0ABE\u0AA5\u0AC7" },
      and: { hi: "\u0914\u0930", gu: "\u0A85\u0AA8\u0AC7" }
    };
    function translateText(text, lang) {
      if (!text || typeof text !== "string") return text;
      if (!["hi", "gu"].includes(lang)) return text;
      const normalized = text.trim().toLowerCase();
      if (EXACT_PHRASES[normalized] && EXACT_PHRASES[normalized][lang]) {
        return EXACT_PHRASES[normalized][lang];
      }
      const tokens = text.split(/(\s+|[(),\-/])/);
      let translatedTokens = tokens.map((token) => {
        const clean = token.toLowerCase();
        if (WORD_DICTIONARY[clean] && WORD_DICTIONARY[clean][lang]) {
          return WORD_DICTIONARY[clean][lang];
        }
        return token;
      });
      const result = translatedTokens.join("");
      return result.trim() ? result : text;
    }
    __name(translateText, "translateText");
    function translateDish(nameEn, descEn = "") {
      return {
        hi: {
          name: translateText(nameEn, "hi"),
          description: descEn ? translateText(descEn, "hi") : null
        },
        gu: {
          name: translateText(nameEn, "gu"),
          description: descEn ? translateText(descEn, "gu") : null
        }
      };
    }
    __name(translateDish, "translateDish");
    async function ensureTranslations(client, contentType, contentId, nameEn, descEn = "") {
      if (!contentId || !nameEn) return;
      const translations = translateDish(nameEn, descEn);
      for (const lang of ["hi", "gu"]) {
        const t = translations[lang];
        if (t && t.name) {
          await client.query(
            `INSERT INTO content_translations 
          (content_type, content_id, language_code, translated_name, translated_description, translation_source, is_reviewed)
         VALUES ($1, $2, $3, $4, $5, 'machine', TRUE)
         ON CONFLICT (content_type, content_id, language_code)
         DO UPDATE SET 
           translated_name = EXCLUDED.translated_name,
           translated_description = EXCLUDED.translated_description,
           updated_at = NOW()`,
            [contentType, contentId, lang, t.name, t.description]
          );
        }
      }
    }
    __name(ensureTranslations, "ensureTranslations");
    async function backfillTranslations(pool) {
      try {
        const client = pool.getClient ? await pool.getClient() : pool.connect ? await pool.connect() : pool;
        try {
          const foodItems = await client.query("SELECT id, name_en, description_en FROM food_items");
          for (const item of foodItems.rows) {
            await ensureTranslations(client, "food_item", item.id, item.name_en, item.description_en);
          }
          const templates = await client.query("SELECT id, name_en, description FROM thali_templates");
          for (const t of templates.rows) {
            await ensureTranslations(client, "thali_template", t.id, t.name_en, t.description);
          }
          const dmis = await client.query("SELECT id, name_en_snapshot FROM daily_menu_items");
          for (const dmi of dmis.rows) {
            await ensureTranslations(client, "daily_menu_item", dmi.id, dmi.name_en_snapshot);
          }
          const dmcs = await client.query("SELECT id, component_name_snapshot FROM daily_menu_item_components");
          for (const dmc of dmcs.rows) {
            await ensureTranslations(client, "daily_menu_item_component", dmc.id, dmc.component_name_snapshot);
          }
        } finally {
          client.release();
        }
      } catch (err) {
        console.error("Error backfilling translations:", err);
      }
    }
    __name(backfillTranslations, "backfillTranslations");
    module.exports = {
      translateText,
      translateDish,
      ensureTranslations,
      backfillTranslations
    };
  }
});

// controllers/ownerController.js
var require_ownerController = __commonJS({
  "controllers/ownerController.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_db();
    var translationService = require_translationService();
    var NotificationService = require_notificationService();
    var { safeDeleteUploadIfUnreferenced } = require_upload();
    var { getR2Bucket, uploadImageToR2, deleteR2ObjectByUrl } = require_r2StorageService();
    var { normalizeEmail, isValidEmail } = require_validation();
    var { hashPassword } = require_password();
    var getTodayDateString = /* @__PURE__ */ __name((tz = "Asia/Kolkata") => {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: tz,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(/* @__PURE__ */ new Date());
    }, "getTodayDateString");
    var OwnerController = {
      // 1. Restaurant Profile
      getRestaurant: /* @__PURE__ */ __name(async (req, res) => {
        try {
          return res.json({ success: true, restaurant: req.restaurant });
        } catch (error3) {
          console.error("Owner getRestaurant error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching restaurant details" });
        }
      }, "getRestaurant"),
      updateRestaurant: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { name, address, contact_phone, upi_id, upi_account_type } = req.body;
          const restaurantId = req.restaurant.id;
          const updates = [];
          const values = [];
          let idx = 1;
          if (name) {
            updates.push(`name = $${idx++}`);
            values.push(name.trim());
          }
          if (address !== void 0) {
            updates.push(`address = $${idx++}`);
            values.push(address ? address.trim() : null);
          }
          if (contact_phone) {
            updates.push(`contact_phone = $${idx++}`);
            values.push(contact_phone.trim());
          }
          if (upi_id !== void 0) {
            if (upi_id && upi_id.trim()) {
              const vpaRegex = /^[\w.\-]+@[\w.\-]+$/;
              if (!vpaRegex.test(upi_id.trim())) {
                return res.status(400).json({ success: false, message: "Invalid UPI ID format (e.g., username@bank)" });
              }
            }
            updates.push(`upi_id = $${idx++}`);
            values.push(upi_id ? upi_id.trim() : null);
            if (upi_id) {
              updates.push(`upi_verification_status = 'pending'`);
              updates.push(`upi_verified_at = NULL`);
            } else {
              updates.push(`upi_verification_status = 'pending'`);
              updates.push(`upi_verified_at = NULL`);
            }
          }
          if (upi_account_type !== void 0) {
            updates.push(`upi_account_type = $${idx++}`);
            values.push(upi_account_type || null);
          }
          if (req.body.auto_upi_verification_enabled !== void 0) {
            updates.push(`auto_upi_verification_enabled = $${idx++}`);
            values.push(Boolean(req.body.auto_upi_verification_enabled));
          }
          if (updates.length === 0) {
            return res.json({ success: true, restaurant: req.restaurant });
          }
          updates.push(`updated_at = NOW()`);
          values.push(restaurantId);
          const q = `UPDATE restaurants SET ${updates.join(", ")} WHERE id = $${idx} RETURNING *`;
          const result = await db.query(q, values);
          return res.json({
            success: true,
            message: "Restaurant details updated successfully",
            restaurant: result.rows[0]
          });
        } catch (error3) {
          console.error("Owner updateRestaurant error:", error3);
          return res.status(500).json({ success: false, message: "Error updating restaurant details" });
        }
      }, "updateRestaurant"),
      // 2. Categories
      getCategories: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const result = await db.query(
            "SELECT * FROM food_categories WHERE restaurant_id = $1 ORDER BY name_en ASC",
            [req.restaurant.id]
          );
          return res.json({ success: true, categories: result.rows });
        } catch (error3) {
          console.error("Owner getCategories error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching categories" });
        }
      }, "getCategories"),
      createCategory: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { name_en } = req.body;
          if (!name_en) {
            return res.status(400).json({ success: false, message: "Category name is required" });
          }
          const result = await db.query(
            `INSERT INTO food_categories (restaurant_id, name_en) 
         VALUES ($1, $2) 
         ON CONFLICT (restaurant_id, name_en) DO UPDATE SET is_active = TRUE, updated_at = NOW()
         RETURNING *`,
            [req.restaurant.id, name_en.trim()]
          );
          return res.status(201).json({ success: true, category: result.rows[0] });
        } catch (error3) {
          console.error("Owner createCategory error:", error3);
          return res.status(500).json({ success: false, message: "Error creating category" });
        }
      }, "createCategory"),
      // 3. Catalogue / Food items
      getCatalogue: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const itemsRes = await db.query(
            `SELECT fi.*, fc.name_en as category_name, ac.name as addon_category_name
         FROM food_items fi
         LEFT JOIN food_categories fc ON fc.id = fi.category_id
         LEFT JOIN addon_categories ac ON ac.id = fi.addon_category_id
         WHERE fi.restaurant_id = $1 AND fi.is_active = TRUE
         ORDER BY fi.id DESC`,
            [req.restaurant.id]
          );
          const itemIds = itemsRes.rows.map((i) => i.id);
          let translationsMap = {};
          if (itemIds.length > 0) {
            const transRes = await db.query(
              `SELECT * FROM content_translations 
           WHERE content_type = 'food_item' AND content_id = ANY($1)`,
              [itemIds]
            );
            transRes.rows.forEach((t) => {
              if (!translationsMap[t.content_id]) translationsMap[t.content_id] = {};
              translationsMap[t.content_id][t.language_code] = t;
            });
          }
          const items = itemsRes.rows.map((item) => ({
            ...item,
            translations: translationsMap[item.id] || {}
          }));
          return res.json({ success: true, items });
        } catch (error3) {
          console.error("Owner getCatalogue error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching catalogue" });
        }
      }, "getCatalogue"),
      createFoodItem: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { name_en, description_en, category_id, addon_category_id, price, pieces, is_visible, is_available, photo_url, translations } = req.body;
          if (!name_en) {
            return res.status(400).json({ success: false, message: "Item name in English is required" });
          }
          const numPieces = parseInt(pieces, 10) > 0 ? parseInt(pieces, 10) : 1;
          await client.query("BEGIN");
          const itemRes = await client.query(
            `INSERT INTO food_items (restaurant_id, category_id, addon_category_id, name_en, description_en, price, pieces, is_visible, is_available, photo_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) RETURNING *`,
            [
              req.restaurant.id,
              category_id || null,
              addon_category_id || null,
              name_en.trim(),
              description_en ? description_en.trim() : null,
              parseFloat(price) || 0,
              numPieces,
              is_visible !== false,
              is_available !== false,
              photo_url ? photo_url.trim() : null
            ]
          );
          const item = itemRes.rows[0];
          await translationService.ensureTranslations(client, "food_item", item.id, item.name_en, item.description_en);
          if (translations && typeof translations === "object") {
            for (const [lang, trans] of Object.entries(translations)) {
              if (["hi", "gu"].includes(lang) && (trans.name || trans.description)) {
                await client.query(
                  `INSERT INTO content_translations 
                (content_type, content_id, language_code, translated_name, translated_description, translation_source, is_reviewed)
               VALUES ('food_item', $1, $2, $3, $4, 'manual', TRUE)
               ON CONFLICT (content_type, content_id, language_code)
               DO UPDATE SET translated_name = $3, translated_description = $4, is_reviewed = TRUE, updated_at = NOW()`,
                  [item.id, lang, trans.name ? trans.name.trim() : null, trans.description ? trans.description.trim() : null]
                );
              }
            }
          }
          await client.query("COMMIT");
          return res.status(201).json({ success: true, item });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner createFoodItem error:", error3);
          return res.status(500).json({ success: false, message: "Error creating catalogue item" });
        } finally {
          client.release();
        }
      }, "createFoodItem"),
      updateFoodItem: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          const { name_en, description_en, category_id, addon_category_id, price, pieces, is_visible, is_available, photo_url, translations } = req.body;
          await client.query("BEGIN");
          const updates = [];
          const values = [];
          let idx = 1;
          if (name_en) {
            updates.push(`name_en = $${idx++}`);
            values.push(name_en.trim());
          }
          if (description_en !== void 0) {
            updates.push(`description_en = $${idx++}`);
            values.push(description_en ? description_en.trim() : null);
          }
          if (category_id !== void 0) {
            updates.push(`category_id = $${idx++}`);
            values.push(category_id || null);
          }
          if (addon_category_id !== void 0) {
            updates.push(`addon_category_id = $${idx++}`);
            values.push(addon_category_id || null);
          }
          if (price !== void 0) {
            updates.push(`price = $${idx++}`);
            values.push(parseFloat(price) || 0);
          }
          if (pieces !== void 0) {
            const numPieces = parseInt(pieces, 10) > 0 ? parseInt(pieces, 10) : 1;
            updates.push(`pieces = $${idx++}`);
            values.push(numPieces);
          }
          if (is_visible !== void 0) {
            updates.push(`is_visible = $${idx++}`);
            values.push(!!is_visible);
          }
          if (is_available !== void 0) {
            updates.push(`is_available = $${idx++}`);
            values.push(!!is_available);
          }
          if (photo_url !== void 0) {
            updates.push(`photo_url = $${idx++}`);
            values.push(photo_url ? photo_url.trim() : null);
          }
          updates.push(`updated_at = NOW()`);
          values.push(id);
          values.push(req.restaurant.id);
          const q = `UPDATE food_items SET ${updates.join(", ")} WHERE id = $${idx++} AND restaurant_id = $${idx} RETURNING *`;
          const itemRes = await client.query(q, values);
          if (itemRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Item not found" });
          }
          if (name_en || description_en !== void 0) {
            await translationService.ensureTranslations(
              client,
              "food_item",
              itemRes.rows[0].id,
              itemRes.rows[0].name_en,
              itemRes.rows[0].description_en
            );
          }
          if (translations && typeof translations === "object") {
            for (const [lang, trans] of Object.entries(translations)) {
              if (["hi", "gu"].includes(lang)) {
                await client.query(
                  `INSERT INTO content_translations 
                (content_type, content_id, language_code, translated_name, translated_description, translation_source, is_reviewed)
               VALUES ('food_item', $1, $2, $3, $4, 'manual', TRUE)
               ON CONFLICT (content_type, content_id, language_code)
               DO UPDATE SET translated_name = $3, translated_description = $4, is_reviewed = TRUE, updated_at = NOW()`,
                  [id, lang, trans.name ? trans.name.trim() : null, trans.description ? trans.description.trim() : null]
                );
              }
            }
          }
          await client.query("COMMIT");
          return res.json({ success: true, item: itemRes.rows[0] });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner updateFoodItem error:", error3);
          return res.status(500).json({ success: false, message: "Error updating catalogue item" });
        } finally {
          client.release();
        }
      }, "updateFoodItem"),
      deleteFoodItem: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const result = await db.query(
            `UPDATE food_items 
         SET is_active = FALSE, is_visible = FALSE, updated_at = NOW() 
         WHERE id = $1 AND restaurant_id = $2 AND is_active = TRUE RETURNING *`,
            [id, req.restaurant.id]
          );
          if (result.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Add-on item not found" });
          }
          return res.json({
            success: true,
            message: "Add-on deleted successfully",
            item: result.rows[0]
          });
        } catch (error3) {
          console.error("Owner deleteFoodItem error:", error3);
          return res.status(500).json({ success: false, message: "Error deleting add-on item" });
        }
      }, "deleteFoodItem"),
      toggleFoodItemVisibility: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const { is_visible } = req.body;
          const result = await db.query(
            `UPDATE food_items 
         SET is_visible = $1, updated_at = NOW() 
         WHERE id = $2 AND restaurant_id = $3 AND is_active = TRUE RETURNING *`,
            [is_visible !== false, id, req.restaurant.id]
          );
          if (result.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Add-on item not found" });
          }
          return res.json({
            success: true,
            message: `Add-on is now ${result.rows[0].is_visible ? "visible" : "invisible"} to customers`,
            item: result.rows[0]
          });
        } catch (error3) {
          console.error("Owner toggleFoodItemVisibility error:", error3);
          return res.status(500).json({ success: false, message: "Error updating add-on visibility" });
        }
      }, "toggleFoodItemVisibility"),
      // Dish Photo Support (Backend Only)
      uploadDishPhoto: /* @__PURE__ */ __name(async (req, res) => {
        const r2Bucket = getR2Bucket(req);
        let uploadedDish = null;
        try {
          const { id } = req.params;
          if (!req.file) {
            return res.status(400).json({ success: false, message: "No image file provided" });
          }
          const itemRes = await db.query(
            "SELECT * FROM food_items WHERE id = $1 AND restaurant_id = $2 AND is_active = TRUE",
            [id, req.restaurant.id]
          );
          if (itemRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Food item not found or unauthorized" });
          }
          const oldPhotoUrl = itemRes.rows[0].photo_url;
          uploadedDish = await uploadImageToR2(r2Bucket, req.file, {
            folder: "dishes",
            entityPrefix: "dish",
            entityId: id
          });
          const newPhotoUrl = uploadedDish.url;
          await db.query(
            "UPDATE food_items SET photo_url = $1, updated_at = NOW() WHERE id = $2 AND restaurant_id = $3",
            [newPhotoUrl, id, req.restaurant.id]
          );
          if (oldPhotoUrl && oldPhotoUrl !== newPhotoUrl) {
            await safeDeleteUploadIfUnreferenced(db, oldPhotoUrl, r2Bucket);
          }
          return res.json({ success: true, photo_url: newPhotoUrl });
        } catch (error3) {
          if (uploadedDish) {
            await deleteR2ObjectByUrl(r2Bucket, uploadedDish.url);
          }
          console.error("Owner uploadDishPhoto error:", error3);
          return res.status(error3.statusCode || 500).json({
            success: false,
            message: error3.statusCode ? error3.message : "Error uploading dish photo"
          });
        }
      }, "uploadDishPhoto"),
      deleteDishPhoto: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const itemRes = await db.query(
            "SELECT * FROM food_items WHERE id = $1 AND restaurant_id = $2 AND is_active = TRUE",
            [id, req.restaurant.id]
          );
          if (itemRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Food item not found or unauthorized" });
          }
          const oldPhotoUrl = itemRes.rows[0].photo_url;
          await db.query(
            "UPDATE food_items SET photo_url = NULL, updated_at = NOW() WHERE id = $1 AND restaurant_id = $2",
            [id, req.restaurant.id]
          );
          if (oldPhotoUrl) {
            await safeDeleteUploadIfUnreferenced(db, oldPhotoUrl, getR2Bucket(req));
          }
          return res.json({ success: true, message: "Dish photo removed" });
        } catch (error3) {
          console.error("Owner deleteDishPhoto error:", error3);
          return res.status(500).json({ success: false, message: "Error deleting dish photo" });
        }
      }, "deleteDishPhoto"),
      // 4. Thali Templates
      getTemplates: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const templatesRes = await db.query(
            "SELECT * FROM thali_templates WHERE restaurant_id = $1 AND is_active = TRUE ORDER BY id ASC",
            [req.restaurant.id]
          );
          const templates = [];
          for (const t of templatesRes.rows) {
            const compsRes = await db.query(
              `SELECT tc.*, fc.name_en as category_name
           FROM thali_template_components tc
           LEFT JOIN food_categories fc ON fc.id = tc.category_id
           WHERE tc.thali_template_id = $1
           ORDER BY tc.display_order ASC, tc.slot_number ASC`,
              [t.id]
            );
            const compIds = compsRes.rows.map((c) => c.id);
            let rulesMap = {};
            if (compIds.length > 0) {
              const rulesRes = await db.query(
                "SELECT * FROM thali_modification_rules WHERE component_id = ANY($1)",
                [compIds]
              );
              rulesRes.rows.forEach((r) => {
                if (!rulesMap[r.component_id]) rulesMap[r.component_id] = [];
                rulesMap[r.component_id].push(r);
              });
            }
            const components = compsRes.rows.map((c) => ({
              ...c,
              modification_rules: rulesMap[c.id] || []
            }));
            templates.push({
              ...t,
              components
            });
          }
          return res.json({ success: true, templates });
        } catch (error3) {
          console.error("Owner getTemplates error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching templates" });
        }
      }, "getTemplates"),
      getTemplateById: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const tRes = await db.query(
            "SELECT * FROM thali_templates WHERE id = $1 AND restaurant_id = $2 AND is_active = TRUE",
            [id, req.restaurant.id]
          );
          if (tRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Template not found" });
          }
          const template = tRes.rows[0];
          const compsRes = await db.query(
            `SELECT tc.*, fc.name_en as category_name
         FROM thali_template_components tc
         LEFT JOIN food_categories fc ON fc.id = tc.category_id
         WHERE tc.thali_template_id = $1
         ORDER BY tc.display_order ASC, tc.slot_number ASC`,
            [template.id]
          );
          const compIds = compsRes.rows.map((c) => c.id);
          let rulesMap = {};
          if (compIds.length > 0) {
            const rulesRes = await db.query(
              "SELECT * FROM thali_modification_rules WHERE component_id = ANY($1)",
              [compIds]
            );
            rulesRes.rows.forEach((r) => {
              if (!rulesMap[r.component_id]) rulesMap[r.component_id] = [];
              rulesMap[r.component_id].push(r);
            });
          }
          const components = compsRes.rows.map((c) => ({
            ...c,
            modification_rules: rulesMap[c.id] || []
          }));
          return res.json({ success: true, template: { ...template, components } });
        } catch (error3) {
          console.error("Owner getTemplateById error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching template details" });
        }
      }, "getTemplateById"),
      createTemplate: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { name_en, standard_price, description, components } = req.body;
          if (!name_en || !name_en.trim() || standard_price === void 0) {
            return res.status(400).json({ success: false, message: "Template name and price are required" });
          }
          const parsedPrice = parseFloat(standard_price);
          if (isNaN(parsedPrice) || parsedPrice < 0) {
            return res.status(400).json({ success: false, message: "Price must be a valid non-negative number" });
          }
          await client.query("BEGIN");
          const tRes = await client.query(
            `INSERT INTO thali_templates (restaurant_id, name_en, standard_price, description)
         VALUES ($1, $2, $3, $4) RETURNING *`,
            [req.restaurant.id, name_en.trim(), parsedPrice, description ? description.trim() : null]
          );
          const template = tRes.rows[0];
          const createdComponents = [];
          if (Array.isArray(components)) {
            for (let i = 0; i < components.length; i++) {
              const c = components[i];
              const label = (c.component_label_en || c.component_name || "").trim();
              if (!label) continue;
              const cRes = await client.query(
                `INSERT INTO thali_template_components 
              (thali_template_id, category_id, component_label_en, slot_number, default_quantity, is_required, is_modifiable, display_order)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
                [
                  template.id,
                  c.category_id || null,
                  label,
                  c.slot_number || i + 1,
                  parseFloat(c.default_quantity || c.quantity) || 1,
                  c.is_required !== false,
                  c.is_modifiable !== false,
                  i + 1
                ]
              );
              createdComponents.push(cRes.rows[0]);
              if (Array.isArray(c.modification_rules)) {
                for (const r of c.modification_rules) {
                  await client.query(
                    `INSERT INTO thali_modification_rules 
                  (component_id, modification_type, price_adjustment, adjustment_basis, is_allowed)
                 VALUES ($1, $2, $3, $4, $5)`,
                    [
                      cRes.rows[0].id,
                      r.modification_type,
                      parseFloat(r.price_adjustment) || 0,
                      r.adjustment_basis || "fixed",
                      r.is_allowed !== false
                    ]
                  );
                }
              }
            }
          }
          await translationService.ensureTranslations(
            client,
            "thali_template",
            template.id,
            template.name_en,
            template.description
          );
          await client.query("COMMIT");
          return res.status(201).json({
            success: true,
            template: { ...template, components: createdComponents }
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner createTemplate error:", error3);
          return res.status(500).json({ success: false, message: "Error creating thali template" });
        } finally {
          client.release();
        }
      }, "createTemplate"),
      updateTemplate: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          const { name_en, standard_price, description, components } = req.body;
          const checkRes = await client.query(
            "SELECT * FROM thali_templates WHERE id = $1 AND restaurant_id = $2 AND is_active = TRUE",
            [id, req.restaurant.id]
          );
          if (checkRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Template not found" });
          }
          if (name_en !== void 0 && (!name_en || !name_en.trim())) {
            return res.status(400).json({ success: false, message: "Template name cannot be empty" });
          }
          let parsedPrice;
          if (standard_price !== void 0) {
            parsedPrice = parseFloat(standard_price);
            if (isNaN(parsedPrice) || parsedPrice < 0) {
              return res.status(400).json({ success: false, message: "Price must be a valid non-negative number" });
            }
          }
          await client.query("BEGIN");
          const updateFields = [];
          const values = [];
          let idx = 1;
          if (name_en !== void 0) {
            updateFields.push(`name_en = $${idx++}`);
            values.push(name_en.trim());
          }
          if (parsedPrice !== void 0) {
            updateFields.push(`standard_price = $${idx++}`);
            values.push(parsedPrice);
          }
          if (description !== void 0) {
            updateFields.push(`description = $${idx++}`);
            values.push(description ? description.trim() : null);
          }
          updateFields.push(`updated_at = NOW()`);
          values.push(id, req.restaurant.id);
          const updatedTRes = await client.query(
            `UPDATE thali_templates SET ${updateFields.join(", ")} WHERE id = $${idx++} AND restaurant_id = $${idx++} RETURNING *`,
            values
          );
          const updatedTemplate = updatedTRes.rows[0];
          if (Array.isArray(components)) {
            await client.query(
              "DELETE FROM thali_modification_rules WHERE component_id IN (SELECT id FROM thali_template_components WHERE thali_template_id = $1)",
              [id]
            );
            await client.query(
              "DELETE FROM thali_template_components WHERE thali_template_id = $1",
              [id]
            );
            for (let i = 0; i < components.length; i++) {
              const c = components[i];
              const label = (c.component_label_en || c.component_name || "").trim();
              if (!label) continue;
              const cRes = await client.query(
                `INSERT INTO thali_template_components 
              (thali_template_id, category_id, component_label_en, slot_number, default_quantity, is_required, is_modifiable, display_order)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
                [
                  id,
                  c.category_id || null,
                  label,
                  c.slot_number || i + 1,
                  parseFloat(c.default_quantity || c.quantity) || 1,
                  c.is_required !== false,
                  c.is_modifiable !== false,
                  i + 1
                ]
              );
              if (Array.isArray(c.modification_rules)) {
                for (const r of c.modification_rules) {
                  await client.query(
                    `INSERT INTO thali_modification_rules 
                  (component_id, modification_type, price_adjustment, adjustment_basis, is_allowed)
                 VALUES ($1, $2, $3, $4, $5)`,
                    [
                      cRes.rows[0].id,
                      r.modification_type,
                      parseFloat(r.price_adjustment) || 0,
                      r.adjustment_basis || "fixed",
                      r.is_allowed !== false
                    ]
                  );
                }
              }
            }
          }
          await translationService.ensureTranslations(
            client,
            "thali_template",
            updatedTemplate.id,
            updatedTemplate.name_en,
            updatedTemplate.description
          );
          await client.query("COMMIT");
          const compsRes = await client.query(
            `SELECT tc.*, fc.name_en as category_name
         FROM thali_template_components tc
         LEFT JOIN food_categories fc ON fc.id = tc.category_id
         WHERE tc.thali_template_id = $1
         ORDER BY tc.display_order ASC, tc.slot_number ASC`,
            [id]
          );
          return res.json({
            success: true,
            message: "Thali template updated successfully",
            template: {
              ...updatedTemplate,
              components: compsRes.rows
            }
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner updateTemplate error:", error3);
          return res.status(500).json({ success: false, message: "Error updating thali template" });
        } finally {
          client.release();
        }
      }, "updateTemplate"),
      // 5. Daily Menus
      getDailyMenus: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const result = await db.query(
            `SELECT dm.*, 
          (SELECT COUNT(*) FROM daily_menu_items WHERE daily_menu_id = dm.id) as item_count,
          (SELECT COUNT(*) FROM daily_menu_item_components dmc JOIN daily_menu_items dmi ON dmi.id = dmc.daily_menu_item_id WHERE dmi.daily_menu_id = dm.id) as component_count,
          (SELECT name_en_snapshot FROM daily_menu_items WHERE daily_menu_id = dm.id ORDER BY display_order ASC LIMIT 1) as name_en_snapshot,
          (SELECT price FROM daily_menu_items WHERE daily_menu_id = dm.id ORDER BY display_order ASC LIMIT 1) as price
         FROM daily_menus dm
         WHERE dm.restaurant_id = $1
         ORDER BY dm.menu_date DESC, dm.id DESC`,
            [req.restaurant.id]
          );
          return res.json({ success: true, menus: result.rows });
        } catch (error3) {
          console.error("Owner getDailyMenus error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching daily menus" });
        }
      }, "getDailyMenus"),
      getDailyMenuByDate: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { date } = req.params;
          const menuRes = await db.query(
            "SELECT * FROM daily_menus WHERE restaurant_id = $1 AND menu_date = $2 ORDER BY id ASC",
            [req.restaurant.id, date]
          );
          if (menuRes.rowCount === 0) {
            return res.json({ success: true, menu: null, menus: [] });
          }
          const menus = [];
          for (const menu of menuRes.rows) {
            const itemsRes = await db.query(
              `SELECT dmi.*, tt.name_en as template_name
           FROM daily_menu_items dmi
           LEFT JOIN thali_templates tt ON tt.id = dmi.thali_template_id
           WHERE dmi.daily_menu_id = $1
           ORDER BY dmi.display_order ASC`,
              [menu.id]
            );
            const items = [];
            for (const item of itemsRes.rows) {
              const compsRes = await db.query(
                `SELECT dmc.*, fi.name_en as food_name, fi.price as food_price
             FROM daily_menu_item_components dmc
             LEFT JOIN food_items fi ON fi.id = dmc.food_item_id
             WHERE dmc.daily_menu_item_id = $1
             ORDER BY dmc.display_order ASC, dmc.slot_number ASC`,
                [item.id]
              );
              const compIds = compsRes.rows.map((c) => c.id);
              let rulesMap = {};
              if (compIds.length > 0) {
                const rulesRes = await db.query(
                  "SELECT * FROM daily_menu_modification_rules WHERE daily_menu_item_id = $1",
                  [item.id]
                );
                rulesRes.rows.forEach((r) => {
                  if (!rulesMap[r.component_id]) rulesMap[r.component_id] = [];
                  rulesMap[r.component_id].push(r);
                });
              }
              const components = compsRes.rows.map((c) => ({
                ...c,
                modification_rules: rulesMap[c.id] || []
              }));
              items.push({
                ...item,
                components
              });
            }
            menus.push({ ...menu, items });
          }
          return res.json({ success: true, menus, menu: menus[0] });
        } catch (error3) {
          console.error("Owner getDailyMenuByDate error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching daily menu" });
        }
      }, "getDailyMenuByDate"),
      // Create or copy daily menu draft
      createDailyMenuDraft: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { menu_date, copy_from_date, template_id } = req.body;
          if (!menu_date) {
            return res.status(400).json({ success: false, message: "Menu date is required" });
          }
          await client.query("BEGIN");
          const menuRes = await client.query(
            `INSERT INTO daily_menus (restaurant_id, menu_date, status)
         VALUES ($1, $2, 'draft') RETURNING *`,
            [req.restaurant.id, menu_date]
          );
          const newMenu = menuRes.rows[0];
          if (copy_from_date) {
            const prevMenuRes = await client.query(
              "SELECT id FROM daily_menus WHERE restaurant_id = $1 AND menu_date = $2",
              [req.restaurant.id, copy_from_date]
            );
            if (prevMenuRes.rowCount > 0) {
              const prevMenuId = prevMenuRes.rows[0].id;
              const prevItems = await client.query(
                "SELECT * FROM daily_menu_items WHERE daily_menu_id = $1",
                [prevMenuId]
              );
              for (const pItem of prevItems.rows) {
                const newItemRes = await client.query(
                  `INSERT INTO daily_menu_items 
                (daily_menu_id, thali_template_id, name_en_snapshot, price, is_available, display_order)
               VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
                  [
                    newMenu.id,
                    pItem.thali_template_id,
                    pItem.name_en_snapshot,
                    pItem.price,
                    pItem.is_available,
                    pItem.display_order
                  ]
                );
                const newItemId = newItemRes.rows[0].id;
                const prevComps = await client.query(
                  "SELECT * FROM daily_menu_item_components WHERE daily_menu_item_id = $1",
                  [pItem.id]
                );
                const compMap = {};
                for (const pComp of prevComps.rows) {
                  const newCompRes = await client.query(
                    `INSERT INTO daily_menu_item_components 
                  (daily_menu_item_id, food_item_id, component_name_snapshot, slot_number, quantity, is_required, is_modifiable, is_muted, display_order)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
                    [
                      newItemId,
                      pComp.food_item_id,
                      pComp.component_name_snapshot,
                      pComp.slot_number,
                      pComp.quantity,
                      pComp.is_required,
                      pComp.is_modifiable,
                      pComp.is_muted,
                      pComp.display_order
                    ]
                  );
                  compMap[pComp.id] = newCompRes.rows[0].id;
                }
                const prevRules = await client.query(
                  "SELECT * FROM daily_menu_modification_rules WHERE daily_menu_item_id = $1",
                  [pItem.id]
                );
                for (const pRule of prevRules.rows) {
                  const mappedCompId = compMap[pRule.component_id];
                  if (mappedCompId) {
                    await client.query(
                      `INSERT INTO daily_menu_modification_rules 
                    (daily_menu_item_id, component_id, modification_type, price_adjustment, adjustment_basis, is_allowed)
                   VALUES ($1, $2, $3, $4, $5, $6)`,
                      [
                        newItemId,
                        mappedCompId,
                        pRule.modification_type,
                        pRule.price_adjustment,
                        pRule.adjustment_basis,
                        pRule.is_allowed
                      ]
                    );
                  }
                }
              }
            }
          } else {
            let targetTemplateId = template_id;
            if (!targetTemplateId) {
              const defT = await client.query(
                "SELECT id FROM thali_templates WHERE restaurant_id = $1 AND is_active = TRUE ORDER BY id ASC LIMIT 1",
                [req.restaurant.id]
              );
              if (defT.rowCount > 0) {
                targetTemplateId = defT.rows[0].id;
              } else {
                const newTmplRes = await client.query(
                  `INSERT INTO thali_templates (restaurant_id, name_en, standard_price, is_active)
               VALUES ($1, 'Standard Daily Thali', 120.00, TRUE) RETURNING id`,
                  [req.restaurant.id]
                );
                targetTemplateId = newTmplRes.rows[0].id;
                const starterComponents = [
                  { label: "Phulka Roti (4 pcs)", slot: 1, qty: 4, order: 1 },
                  { label: "Dry Sabzi", slot: 2, qty: 1, order: 2 },
                  { label: "Gravy Sabzi", slot: 3, qty: 1, order: 3 },
                  { label: "Dal / Kadhi", slot: 4, qty: 1, order: 4 },
                  { label: "Steamed Rice", slot: 5, qty: 1, order: 5 }
                ];
                for (const sc of starterComponents) {
                  await client.query(
                    `INSERT INTO thali_template_components 
                  (thali_template_id, component_label_en, slot_number, default_quantity, is_required, is_modifiable, display_order)
                 VALUES ($1, $2, $3, $4, TRUE, TRUE, $5)`,
                    [targetTemplateId, sc.label, sc.slot, sc.qty, sc.order]
                  );
                }
              }
            }
            if (targetTemplateId) {
              const tRes = await client.query(
                "SELECT * FROM thali_templates WHERE id = $1 AND restaurant_id = $2",
                [targetTemplateId, req.restaurant.id]
              );
              if (tRes.rowCount > 0) {
                const tmpl = tRes.rows[0];
                const itemRes = await client.query(
                  `INSERT INTO daily_menu_items (daily_menu_id, thali_template_id, name_en_snapshot, price, is_available, display_order)
               VALUES ($1, $2, $3, $4, TRUE, 1) RETURNING id`,
                  [newMenu.id, tmpl.id, tmpl.name_en, tmpl.standard_price]
                );
                const newItemId = itemRes.rows[0].id;
                const comps = await client.query(
                  "SELECT * FROM thali_template_components WHERE thali_template_id = $1",
                  [tmpl.id]
                );
                for (const c of comps.rows) {
                  await client.query(
                    `INSERT INTO daily_menu_item_components 
                  (daily_menu_item_id, food_item_id, component_name_snapshot, slot_number, quantity, is_required, is_modifiable, display_order)
                 VALUES ($1, NULL, $2, $3, $4, $5, $6, $7)`,
                    [newItemId, c.component_label_en, c.slot_number, c.default_quantity, c.is_required, c.is_modifiable, c.display_order]
                  );
                }
              }
            }
          }
          await client.query("COMMIT");
          return res.status(201).json({ success: true, menu: newMenu });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner createDailyMenuDraft error:", error3);
          return res.status(500).json({ success: false, message: "Error creating daily menu draft" });
        } finally {
          client.release();
        }
      }, "createDailyMenuDraft"),
      // Publish daily menu
      publishDailyMenu: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const checkRes = await db.query(
            "SELECT * FROM daily_menus WHERE id = $1 AND restaurant_id = $2",
            [id, req.restaurant.id]
          );
          if (checkRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Daily menu not found" });
          }
          const compCountRes = await db.query(
            `SELECT COUNT(*) FROM daily_menu_item_components dmc
         JOIN daily_menu_items dmi ON dmi.id = dmc.daily_menu_item_id
         WHERE dmi.daily_menu_id = $1`,
            [id]
          );
          if (parseInt(compCountRes.rows[0].count, 10) === 0) {
            return res.status(400).json({
              success: false,
              message: "The thali is empty!"
            });
          }
          const result = await db.query(
            `UPDATE daily_menus 
         SET status = 'published', published_at = NOW(), updated_at = NOW() 
         WHERE id = $1 RETURNING *`,
            [id]
          );
          try {
            await NotificationService.notifyNewMenuPosted(db, {
              dailyMenu: result.rows[0],
              restaurant: req.restaurant
            });
          } catch (notifErr) {
            console.error("Error notifying customers of new menu:", notifErr);
          }
          return res.json({
            success: true,
            message: "Daily menu published successfully! Customers can now order.",
            menu: result.rows[0]
          });
        } catch (error3) {
          console.error("Owner publishDailyMenu error:", error3);
          return res.status(500).json({ success: false, message: "Error publishing daily menu" });
        }
      }, "publishDailyMenu"),
      // Unpublish daily menu
      unpublishDailyMenu: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const checkRes = await db.query(
            "SELECT * FROM daily_menus WHERE id = $1 AND restaurant_id = $2",
            [id, req.restaurant.id]
          );
          if (checkRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Daily menu not found" });
          }
          const menu = checkRes.rows[0];
          if (menu.status !== "published") {
            return res.status(400).json({
              success: false,
              message: "Menu is not currently published"
            });
          }
          const result = await db.query(
            `UPDATE daily_menus 
         SET status = 'draft', published_at = NULL, updated_at = NOW() 
         WHERE id = $1 RETURNING *`,
            [id]
          );
          return res.json({
            success: true,
            message: "Daily menu unpublished successfully! Customers can no longer place new orders for it.",
            menu: result.rows[0]
          });
        } catch (error3) {
          console.error("Owner unpublishDailyMenu error:", error3);
          return res.status(500).json({ success: false, message: "Error unpublishing daily menu" });
        }
      }, "unpublishDailyMenu"),
      deleteDailyMenuDraft: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          await client.query("BEGIN");
          const checkRes = await client.query(
            "SELECT * FROM daily_menus WHERE id = $1 AND restaurant_id = $2",
            [id, req.restaurant.id]
          );
          if (checkRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Daily menu not found" });
          }
          const menu = checkRes.rows[0];
          if (menu.status !== "draft") {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: "Only draft menus can be deleted"
            });
          }
          const orderCheck = await client.query(
            `SELECT 1 FROM order_items oi
         JOIN daily_menu_items dmi ON dmi.id = oi.daily_menu_item_id
         WHERE dmi.daily_menu_id = $1 LIMIT 1`,
            [id]
          );
          if (orderCheck.rowCount > 0) {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: "Cannot delete a menu that has associated orders"
            });
          }
          await client.query(
            `DELETE FROM daily_menu_modification_rules
         WHERE daily_menu_item_id IN (SELECT id FROM daily_menu_items WHERE daily_menu_id = $1)`,
            [id]
          );
          await client.query(
            `DELETE FROM daily_menu_item_components
         WHERE daily_menu_item_id IN (SELECT id FROM daily_menu_items WHERE daily_menu_id = $1)`,
            [id]
          );
          await client.query(
            `DELETE FROM content_translations
         WHERE content_type = 'daily_menu_item'
           AND content_id IN (SELECT id FROM daily_menu_items WHERE daily_menu_id = $1)`,
            [id]
          );
          await client.query("DELETE FROM daily_menu_items WHERE daily_menu_id = $1", [id]);
          await client.query("DELETE FROM daily_menus WHERE id = $1", [id]);
          await client.query("COMMIT");
          return res.json({ success: true, message: "Draft menu deleted successfully" });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner deleteDailyMenuDraft error:", error3);
          return res.status(500).json({ success: false, message: "Error deleting draft menu" });
        } finally {
          client.release();
        }
      }, "deleteDailyMenuDraft"),
      // Get daily menu by ID
      getDailyMenuById: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const menuRes = await db.query(
            "SELECT * FROM daily_menus WHERE id = $1 AND restaurant_id = $2",
            [id, req.restaurant.id]
          );
          if (menuRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Daily menu not found" });
          }
          const menu = menuRes.rows[0];
          const itemsRes = await db.query(
            `SELECT dmi.*, tt.name_en as template_name
         FROM daily_menu_items dmi
         LEFT JOIN thali_templates tt ON tt.id = dmi.thali_template_id
         WHERE dmi.daily_menu_id = $1
         ORDER BY dmi.display_order ASC`,
            [menu.id]
          );
          const items = [];
          for (const item of itemsRes.rows) {
            const compsRes = await db.query(
              `SELECT dmc.*, fi.name_en as food_name, fi.price as food_price
           FROM daily_menu_item_components dmc
           LEFT JOIN food_items fi ON fi.id = dmc.food_item_id
           WHERE dmc.daily_menu_item_id = $1
           ORDER BY dmc.display_order ASC, dmc.slot_number ASC`,
              [item.id]
            );
            const compIds = compsRes.rows.map((c) => c.id);
            let rulesMap = {};
            if (compIds.length > 0) {
              const rulesRes = await db.query(
                "SELECT * FROM daily_menu_modification_rules WHERE daily_menu_item_id = $1",
                [item.id]
              );
              rulesRes.rows.forEach((r) => {
                if (!rulesMap[r.component_id]) rulesMap[r.component_id] = [];
                rulesMap[r.component_id].push(r);
              });
            }
            const components = compsRes.rows.map((c) => ({
              ...c,
              modification_rules: rulesMap[c.id] || []
            }));
            items.push({
              ...item,
              components
            });
          }
          return res.json({ success: true, menu: { ...menu, items } });
        } catch (error3) {
          console.error("Owner getDailyMenuById error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching daily menu details" });
        }
      }, "getDailyMenuById"),
      // Update daily menu (works for both draft and published menus)
      updateDailyMenu: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          const { thali_template_id, price, name_en_snapshot, components } = req.body;
          const checkRes = await client.query(
            "SELECT * FROM daily_menus WHERE id = $1 AND restaurant_id = $2",
            [id, req.restaurant.id]
          );
          if (checkRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Daily menu not found" });
          }
          let parsedPrice;
          if (price !== void 0) {
            parsedPrice = parseFloat(price);
            if (isNaN(parsedPrice) || parsedPrice < 0) {
              return res.status(400).json({ success: false, message: "Price must be a valid non-negative number" });
            }
          }
          await client.query("BEGIN");
          await client.query("UPDATE daily_menus SET updated_at = NOW() WHERE id = $1", [id]);
          const itemRes = await client.query(
            "SELECT * FROM daily_menu_items WHERE daily_menu_id = $1 ORDER BY display_order ASC LIMIT 1",
            [id]
          );
          let dmiId;
          if (itemRes.rowCount > 0) {
            dmiId = itemRes.rows[0].id;
            const updates = [];
            const vals = [];
            let vIdx = 1;
            if (parsedPrice !== void 0) {
              updates.push(`price = $${vIdx++}`);
              vals.push(parsedPrice);
            }
            if (name_en_snapshot !== void 0 && name_en_snapshot.trim()) {
              updates.push(`name_en_snapshot = $${vIdx++}`);
              vals.push(name_en_snapshot.trim());
            }
            if (thali_template_id !== void 0) {
              updates.push(`thali_template_id = $${vIdx++}`);
              vals.push(thali_template_id ? parseInt(thali_template_id, 10) : null);
            }
            if (updates.length > 0) {
              updates.push(`updated_at = NOW()`);
              vals.push(dmiId);
              await client.query(
                `UPDATE daily_menu_items SET ${updates.join(", ")} WHERE id = $${vIdx}`,
                vals
              );
            }
          } else {
            const insertRes = await client.query(
              `INSERT INTO daily_menu_items (daily_menu_id, thali_template_id, name_en_snapshot, price, is_available, display_order)
           VALUES ($1, $2, $3, $4, TRUE, 1) RETURNING id`,
              [id, thali_template_id || null, (name_en_snapshot || "Daily Thali").trim(), parsedPrice || 0]
            );
            dmiId = insertRes.rows[0].id;
          }
          if (Array.isArray(components)) {
            await client.query("DELETE FROM daily_menu_modification_rules WHERE daily_menu_item_id = $1", [dmiId]);
            await client.query("DELETE FROM daily_menu_item_components WHERE daily_menu_item_id = $1", [dmiId]);
            for (let i = 0; i < components.length; i++) {
              const c = components[i];
              const label = (c.component_name || c.component_name_snapshot || c.component_label_en || c.food_name || "").trim();
              if (!label) continue;
              const compRes = await client.query(
                `INSERT INTO daily_menu_item_components 
              (daily_menu_item_id, food_item_id, component_name_snapshot, slot_number, quantity, is_required, is_modifiable, is_muted, display_order)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
                [
                  dmiId,
                  c.food_item_id || null,
                  label,
                  c.slot_number || i + 1,
                  parseFloat(c.quantity || c.default_quantity) || 1,
                  c.is_required !== false,
                  c.is_modifiable !== false,
                  c.is_muted === true,
                  i + 1
                ]
              );
              if (Array.isArray(c.modification_rules)) {
                for (const r of c.modification_rules) {
                  await client.query(
                    `INSERT INTO daily_menu_modification_rules 
                  (daily_menu_item_id, component_id, modification_type, price_adjustment, adjustment_basis, is_allowed)
                 VALUES ($1, $2, $3, $4, $5, $6)`,
                    [
                      dmiId,
                      compRes.rows[0].id,
                      r.modification_type,
                      parseFloat(r.price_adjustment) || 0,
                      r.adjustment_basis || "fixed",
                      r.is_allowed !== false
                    ]
                  );
                }
              }
            }
          }
          await client.query("COMMIT");
          const updatedMenuRes = await db.query("SELECT * FROM daily_menus WHERE id = $1", [id]);
          const compsRes = await db.query(
            "SELECT * FROM daily_menu_item_components WHERE daily_menu_item_id = $1 ORDER BY display_order ASC",
            [dmiId]
          );
          return res.json({
            success: true,
            message: "Daily menu updated successfully",
            menu: {
              ...updatedMenuRes.rows[0],
              items: [
                {
                  id: dmiId,
                  price: parsedPrice,
                  name_en_snapshot,
                  components: compsRes.rows
                }
              ]
            }
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner updateDailyMenu error:", error3);
          return res.status(500).json({ success: false, message: "Error updating daily menu" });
        } finally {
          client.release();
        }
      }, "updateDailyMenu"),
      // 6. Orders
      getOrders: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { status, date } = req.query;
          let query = `
        SELECT o.*, 
          COALESCE(u.name, o.guest_customer_name, 'New Customer') as customer_name,
          COALESCE(u.phone, o.guest_contact_phone, '') as customer_phone,
          p.payment_method, p.payment_status, p.verification_status, p.amount as payment_amount,
          p.verified_at, p.refund_status
        FROM orders o
        LEFT JOIN users u ON u.id = o.customer_id
        LEFT JOIN payments p ON p.order_id = o.id
        WHERE o.restaurant_id = $1
      `;
          const params = [req.restaurant.id];
          let idx = 2;
          if (status) {
            query += ` AND o.order_status = $${idx++}`;
            params.push(status);
          }
          if (date) {
            query += ` AND (o.created_at AT TIME ZONE 'Asia/Kolkata')::DATE = $${idx++}::DATE`;
            params.push(date);
          }
          query += ` ORDER BY o.created_at DESC`;
          const ordersRes = await db.query(query, params);
          const orderIds = ordersRes.rows.map((o) => o.id);
          let itemsMap = {};
          if (orderIds.length > 0) {
            const itemsRes = await db.query(
              `SELECT oi.* 
           FROM order_items oi
           WHERE oi.order_id = ANY($1)`,
              [orderIds]
            );
            for (const item of itemsRes.rows) {
              if (!itemsMap[item.order_id]) itemsMap[item.order_id] = [];
              itemsMap[item.order_id].push(item);
            }
          }
          const orders = ordersRes.rows.map((o) => ({
            ...o,
            customer_id: o.customer_id || 1,
            user_id: o.customer_id || 1,
            customer_name: o.customer_name || "New Customer",
            customer_phone: o.customer_phone || "",
            is_manual_order: Boolean(o.is_manual_order),
            status: o.order_status,
            total_price: o.total_amount,
            items: itemsMap[o.id] || []
          }));
          return res.json({ success: true, orders });
        } catch (error3) {
          console.error("Owner getOrders error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching orders" });
        }
      }, "getOrders"),
      // COD single action: Delivered & Payment Received
      deliverCodOrder: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          await client.query("BEGIN");
          const orderRes = await client.query(
            "SELECT * FROM orders WHERE id = $1 AND restaurant_id = $2 FOR UPDATE",
            [id, req.restaurant.id]
          );
          if (orderRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Order not found" });
          }
          const order = orderRes.rows[0];
          if (order.order_status !== "pending") {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: `Cannot deliver order that is already ${order.order_status}`
            });
          }
          const pRes = await client.query(
            "SELECT * FROM payments WHERE order_id = $1 FOR UPDATE",
            [id]
          );
          if (pRes.rowCount === 0 || pRes.rows[0].payment_method !== "cash") {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: "This action is only valid for Cash on Delivery orders"
            });
          }
          const updatedOrder = (await client.query(
            `UPDATE orders 
           SET order_status = 'delivered', delivered_at = NOW() 
           WHERE id = $1 RETURNING *`,
            [id]
          )).rows[0];
          await client.query(
            `UPDATE payments 
         SET payment_status = 'paid', updated_at = NOW() 
         WHERE order_id = $1`,
            [id]
          );
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'order_delivered_cod_paid', 'order', $3, '{}'::jsonb)`,
            [req.user.id, req.restaurant.id, id]
          );
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "Order marked delivered & cash payment recorded as paid!",
            order: updatedOrder
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner deliverCodOrder error:", error3);
          return res.status(500).json({ success: false, message: "Error completing COD delivery" });
        } finally {
          client.release();
        }
      }, "deliverCodOrder"),
      // Mark as Delivered (for online UPI verified orders)
      deliverOnlineOrder: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const pRes = await db.query(
            "SELECT * FROM payments WHERE order_id = $1 AND payment_method = 'upi'",
            [id]
          );
          if (pRes.rowCount === 0) {
            return res.status(400).json({ success: false, message: "UPI payment not found for this order" });
          }
          if (pRes.rows[0].payment_status !== "paid") {
            return res.status(400).json({
              success: false,
              message: "Cannot mark order delivered before UPI payment is verified and paid"
            });
          }
          const updatedOrder = await db.query(
            `UPDATE orders 
         SET order_status = 'delivered', delivered_at = NOW() 
         WHERE id = $1 AND restaurant_id = $2 AND order_status = 'pending' 
         RETURNING *`,
            [id, req.restaurant.id]
          );
          if (updatedOrder.rowCount === 0) {
            return res.status(400).json({ success: false, message: "Order not found or not in pending status" });
          }
          return res.json({
            success: true,
            message: "Order marked as delivered successfully!",
            order: updatedOrder.rows[0]
          });
        } catch (error3) {
          console.error("Owner deliverOnlineOrder error:", error3);
          return res.status(500).json({ success: false, message: "Error marking order delivered" });
        }
      }, "deliverOnlineOrder"),
      // Automatic UPI payment verification from notification listener
      processUpiNotificationEvent: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { amount, transaction_ref, sender_name, raw_text } = req.body;
          const numAmount = parseFloat(amount);
          if (isNaN(numAmount) || numAmount <= 0) {
            return res.status(400).json({ success: false, message: "Valid positive amount is required" });
          }
          if (!req.restaurant.auto_upi_verification_enabled) {
            return res.status(403).json({
              success: false,
              message: "Automatic UPI verification is disabled for this restaurant"
            });
          }
          await client.query("BEGIN");
          const cleanRef = transaction_ref ? transaction_ref.toString().trim() : null;
          const pRes = await client.query(
            `SELECT p.*, o.id as order_id, o.customer_id
         FROM payments p
         JOIN orders o ON o.id = p.order_id
         WHERE o.restaurant_id = $1
           AND p.payment_method = 'upi'
           AND p.verification_status = 'pending'
           AND ABS(p.amount - $2) < 0.01
         ORDER BY
           CASE WHEN $3::text IS NOT NULL AND p.transaction_reference IS NOT NULL AND p.transaction_reference ILIKE ('%' || $3::text || '%') THEN 0 ELSE 1 END,
           o.id DESC
         LIMIT 1
         FOR UPDATE`,
            [req.restaurant.id, numAmount, cleanRef]
          );
          if (pRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.json({
              success: true,
              matched: false,
              message: `Notification event received for \u20B9${numAmount.toFixed(2)}, but no matching pending UPI order was found.`
            });
          }
          const payment = pRes.rows[0];
          const note = `Auto-verified via device notification listener${cleanRef ? ` (UTR: ${cleanRef})` : ""}${sender_name ? ` from ${sender_name}` : ""}`;
          const updatedP = await client.query(
            `UPDATE payments 
         SET verification_status = 'verified',
             payment_status = 'paid',
             transaction_reference = COALESCE($1, transaction_reference),
             verified_by = $2,
             verified_at = NOW(),
             verification_note = $3,
             updated_at = NOW()
         WHERE id = $4
         RETURNING *`,
            [cleanRef, req.user.id, note, payment.id]
          );
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'upi_payment_auto_verified_by_listener', 'payment', $3, $4)`,
            [
              req.user.id,
              req.restaurant.id,
              payment.id,
              JSON.stringify({ amount: numAmount, transaction_ref: cleanRef, sender_name, raw_text })
            ]
          );
          await client.query("COMMIT");
          return res.json({
            success: true,
            matched: true,
            order_id: payment.order_id,
            message: `Order #${payment.order_id} (\u20B9${numAmount.toFixed(2)}) auto-verified successfully!`,
            payment: updatedP.rows[0]
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner processUpiNotificationEvent error:", error3);
          return res.status(500).json({ success: false, message: "Error processing notification event" });
        } finally {
          client.release();
        }
      }, "processUpiNotificationEvent"),
      // Manually verify UPI payment
      verifyUpiPayment: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          const { note } = req.body;
          await client.query("BEGIN");
          const pRes = await client.query(
            `SELECT p.*, o.restaurant_id 
         FROM payments p
         JOIN orders o ON o.id = p.order_id
         WHERE p.order_id = $1 AND o.restaurant_id = $2 FOR UPDATE`,
            [id, req.restaurant.id]
          );
          if (pRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Payment not found" });
          }
          const payment = pRes.rows[0];
          if (payment.payment_method !== "upi") {
            await client.query("ROLLBACK");
            return res.status(400).json({ success: false, message: "Only UPI payments can be verified" });
          }
          const updatedP = await client.query(
            `UPDATE payments 
         SET verification_status = 'verified', payment_status = 'paid', 
             verified_by = $1, verified_at = NOW(), verification_note = $2, updated_at = NOW()
         WHERE id = $3 RETURNING *`,
            [req.user.id, note || "Owner verified receipt via bank/UPI app", payment.id]
          );
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'upi_payment_verified_by_owner', 'payment', $3, $4)`,
            [req.user.id, req.restaurant.id, payment.id, JSON.stringify({ note })]
          );
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "UPI payment verified! Order confirmed for delivery.",
            payment: updatedP.rows[0]
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner verifyUpiPayment error:", error3);
          return res.status(500).json({ success: false, message: "Error verifying payment" });
        } finally {
          client.release();
        }
      }, "verifyUpiPayment"),
      // Cancel order (initiated by customer call, performed by owner)
      cancelOrder: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          const { reason } = req.body;
          await client.query("BEGIN");
          const orderRes = await client.query(
            "SELECT * FROM orders WHERE id = $1 AND restaurant_id = $2 FOR UPDATE",
            [id, req.restaurant.id]
          );
          if (orderRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Order not found" });
          }
          const order = orderRes.rows[0];
          if (order.order_status !== "pending") {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: `Cannot cancel an order that is already ${order.order_status}`
            });
          }
          const updated = await client.query(
            `UPDATE orders 
         SET order_status = 'cancelled', cancelled_by = $1, cancellation_reason = $2, cancelled_at = NOW()
         WHERE id = $3 RETURNING *`,
            [req.user.id, reason ? reason.trim() : "Cancelled after discussion with customer", id]
          );
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'order_cancelled', 'order', $3, $4)`,
            [req.user.id, req.restaurant.id, id, JSON.stringify({ reason })]
          );
          try {
            await NotificationService.notifyOrderCancelled(client, {
              order: updated.rows[0],
              restaurant: req.restaurant,
              customerId: order.customer_id,
              reason
            });
          } catch (notifErr) {
            console.error("Error sending order cancelled notification:", notifErr);
          }
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "Order cancelled successfully.",
            order: updated.rows[0]
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner cancelOrder error:", error3);
          return res.status(500).json({ success: false, message: "Error cancelling order" });
        } finally {
          client.release();
        }
      }, "cancelOrder"),
      // Revive / Restore cancelled order back to active/pending status
      reviveOrder: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { id } = req.params;
          await client.query("BEGIN");
          const orderRes = await client.query(
            "SELECT * FROM orders WHERE id = $1 AND restaurant_id = $2 FOR UPDATE",
            [id, req.restaurant.id]
          );
          if (orderRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Order not found" });
          }
          const order = orderRes.rows[0];
          if (order.order_status !== "cancelled") {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: `Cannot revive order with status '${order.order_status}'. Only cancelled orders can be revived.`
            });
          }
          const updated = await client.query(
            `UPDATE orders 
         SET order_status = 'pending', cancelled_by = NULL, cancellation_reason = NULL, cancelled_at = NULL
         WHERE id = $1 RETURNING *`,
            [id]
          );
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'order_revived', 'order', $3, $4)`,
            [req.user.id, req.restaurant.id, id, JSON.stringify({ previous_status: "cancelled", restored_status: "pending" })]
          );
          try {
            await NotificationService.notifyOrderRevived(client, {
              order: updated.rows[0],
              restaurant: req.restaurant
            });
          } catch (notifErr) {
            console.error("Error sending order revived notification:", notifErr);
          }
          await client.query("COMMIT");
          return res.json({
            success: true,
            message: "Order revived successfully and restored to pending status.",
            order: updated.rows[0]
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner reviveOrder error:", error3);
          return res.status(500).json({ success: false, message: "Error reviving order" });
        } finally {
          client.release();
        }
      }, "reviveOrder"),
      // 7. Menu History
      getMenuHistory: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const restaurantId = req.restaurant.id;
          const page = Math.max(1, parseInt(req.query.page, 10) || 1);
          const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 30));
          const offset = (page - 1) * limit;
          const menusRes = await db.query(
            `SELECT dm.id, dm.menu_date, dm.status, dm.published_at, dm.created_at,
                (SELECT COUNT(*) FROM daily_menu_items WHERE daily_menu_id = dm.id) as item_count,
                (SELECT dmi.name_en_snapshot FROM daily_menu_items dmi WHERE dmi.daily_menu_id = dm.id ORDER BY dmi.display_order ASC LIMIT 1) as name_en_snapshot,
                (SELECT dmi.price FROM daily_menu_items dmi WHERE dmi.daily_menu_id = dm.id ORDER BY dmi.display_order ASC LIMIT 1) as price
         FROM daily_menus dm
         WHERE dm.restaurant_id = $1
         ORDER BY dm.menu_date DESC, dm.id DESC
         LIMIT $2 OFFSET $3`,
            [restaurantId, limit, offset]
          );
          const countRes = await db.query(
            "SELECT COUNT(*) FROM daily_menus WHERE restaurant_id = $1",
            [restaurantId]
          );
          return res.json({
            success: true,
            menus: menusRes.rows,
            pagination: {
              page,
              limit,
              total: parseInt(countRes.rows[0].count, 10),
              pages: Math.ceil(parseInt(countRes.rows[0].count, 10) / limit)
            }
          });
        } catch (error3) {
          console.error("Owner getMenuHistory error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching menu history" });
        }
      }, "getMenuHistory"),
      // 8. Daily Reports
      getDailyReports: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const reports = await db.query(
            `SELECT 
          (o.created_at AT TIME ZONE 'Asia/Kolkata')::DATE as service_date,
          COUNT(*) as total_orders,
          COUNT(*) FILTER (WHERE o.order_status = 'delivered') as delivered_orders,
          COUNT(*) FILTER (WHERE o.order_status = 'cancelled') as cancelled_orders,
          COALESCE(SUM(o.total_amount), 0) as gross_order_value,
          COALESCE(
            SUM(
              CASE
                WHEN o.order_status = 'delivered' AND p.payment_status = 'paid' THEN o.total_amount
                WHEN o.order_status = 'delivered' AND COALESCE(p.payment_status, 'pending') <> 'paid' THEN
                  LEAST(o.total_amount, COALESCE((
                    SELECT SUM(l.amount)
                    FROM customer_balance_ledger l
                    WHERE l.order_id = o.id AND l.entry_type = 'collection_credit'
                  ), 0))
                ELSE 0
              END
            ),
            0
          ) as collected_sales,
          COALESCE(SUM(o.total_amount) FILTER (WHERE o.order_status = 'cancelled'), 0) as cancelled_value
         FROM orders o
         LEFT JOIN payments p ON p.order_id = o.id
         WHERE o.restaurant_id = $1
         GROUP BY (o.created_at AT TIME ZONE 'Asia/Kolkata')::DATE
         ORDER BY service_date DESC`,
            [req.restaurant.id]
          );
          return res.json({ success: true, reports: reports.rows });
        } catch (error3) {
          console.error("Owner getDailyReports error:", error3);
          return res.status(500).json({ success: false, message: "Error generating reports" });
        }
      }, "getDailyReports"),
      // 9. Manual Orders & Customer Lookup
      getCustomers: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { search } = req.query;
          const restaurantId = req.restaurant.id;
          let query = `
        SELECT DISTINCT u.id, u.name, u.phone, u.avatar_url, u.is_active, u.created_at,
               COALESCE(cb.balance, 0) as balance
        FROM users u
        JOIN orders o ON o.customer_id = u.id AND o.restaurant_id = $1
        LEFT JOIN customer_balances cb ON cb.customer_id = u.id AND cb.restaurant_id = $1
        WHERE u.role = 'customer' AND u.is_active = TRUE
      `;
          const params = [restaurantId];
          if (search && search.trim().length > 0) {
            query += ` AND (u.name ILIKE $2 OR u.phone ILIKE $2)`;
            params.push(`%${search.trim()}%`);
          }
          query += ` ORDER BY u.name ASC, u.id ASC`;
          const result = await db.query(query, params);
          return res.json({ success: true, customers: result.rows });
        } catch (error3) {
          console.error("Owner getCustomers error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching customers" });
        }
      }, "getCustomers"),
      createManualOrder: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          if (req.restaurant.approval_status !== "approved") {
            return res.status(403).json({
              success: false,
              message: "Restaurant is not approved or currently inactive"
            });
          }
          const {
            is_new_customer,
            customer_id,
            guest_name,
            guest_phone,
            items,
            addons,
            payment_method = "cash",
            payment_status = "pending",
            delivery_address,
            delivery_instructions
          } = req.body;
          if (!["cash", "upi"].includes(payment_method)) {
            return res.status(400).json({
              success: false,
              message: "Valid payment method ('cash' or 'upi') is required"
            });
          }
          if ((!items || items.length === 0) && (!addons || addons.length === 0)) {
            return res.status(400).json({
              success: false,
              message: "Your order must contain at least one item"
            });
          }
          const restaurantId = req.restaurant.id;
          const isGuest = Boolean(is_new_customer);
          let customerObj = null;
          let dbCustomerId = null;
          let guestCustomerName = null;
          let guestContactPhone = null;
          if (isGuest) {
            dbCustomerId = null;
            guestCustomerName = guest_name && guest_name.trim() ? guest_name.trim() : "New Customer";
            guestContactPhone = guest_phone && guest_phone.trim() ? guest_phone.trim() : null;
          } else {
            if (!customer_id) {
              return res.status(400).json({
                success: false,
                message: "Customer ID is required for existing customer order"
              });
            }
            const custRes = await client.query(
              "SELECT id, name, phone, preferred_language FROM users WHERE id = $1 AND role = 'customer' AND is_active = TRUE",
              [customer_id]
            );
            if (custRes.rowCount === 0) {
              return res.status(400).json({
                success: false,
                message: "Invalid customer selected"
              });
            }
            customerObj = custRes.rows[0];
            dbCustomerId = customerObj.id;
          }
          await client.query("BEGIN");
          const todayStr = getTodayDateString();
          if (Array.isArray(items) && items.length > 0) {
            const anyMenuRes = await client.query(
              "SELECT id FROM daily_menus WHERE restaurant_id = $1 AND (menu_date = $2 OR menu_date = (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata')::DATE) AND status = 'published' LIMIT 1",
              [restaurantId, todayStr]
            );
            if (anyMenuRes.rowCount === 0) {
              await client.query("ROLLBACK");
              return res.status(400).json({
                success: false,
                message: "Today's menu is no longer available for ordering"
              });
            }
          }
          let calculatedSubtotal = 0;
          const orderItemsToInsert = [];
          if (Array.isArray(items)) {
            for (const itm of items) {
              const qty = parseInt(itm.quantity, 10);
              if (isNaN(qty) || qty <= 0) continue;
              const dmiRes = await client.query(
                `SELECT dmi.* FROM daily_menu_items dmi
             JOIN daily_menus dm ON dm.id = dmi.daily_menu_id
             WHERE dmi.id = $1 AND dm.restaurant_id = $2
             AND (dm.menu_date = $3 OR dm.menu_date = (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata')::DATE)
             AND dm.status = 'published' AND dmi.is_available = TRUE`,
                [itm.daily_menu_item_id, restaurantId, todayStr]
              );
              if (dmiRes.rowCount === 0) {
                await client.query("ROLLBACK");
                return res.status(400).json({
                  success: false,
                  message: `Thali item #${itm.daily_menu_item_id} is unavailable`
                });
              }
              const dmi = dmiRes.rows[0];
              let itemUnitPrice = parseFloat(dmi.price);
              let adjustmentsTotal = 0;
              const validAdjustments = [];
              if (Array.isArray(itm.adjustments)) {
                for (const adj of itm.adjustments) {
                  const ruleRes = await client.query(
                    `SELECT * FROM daily_menu_modification_rules 
                 WHERE daily_menu_item_id = $1 AND component_id = $2 AND modification_type = $3 AND is_allowed = TRUE`,
                    [dmi.id, adj.component_id, adj.type]
                  );
                  if (ruleRes.rowCount > 0) {
                    const rule = ruleRes.rows[0];
                    const adjAmount = parseFloat(rule.price_adjustment);
                    adjustmentsTotal += adjAmount;
                    validAdjustments.push({
                      adjustment_type: adjAmount < 0 ? "discount" : "extra_charge",
                      description_snapshot: `${rule.modification_type} adjustment`,
                      amount: Math.abs(adjAmount)
                    });
                  }
                }
              }
              const effectiveUnitPrice = Math.max(0, itemUnitPrice + adjustmentsTotal);
              const lineSubtotal = effectiveUnitPrice * qty;
              calculatedSubtotal += lineSubtotal;
              orderItemsToInsert.push({
                item_type: "thali",
                daily_menu_item_id: dmi.id,
                food_item_id: null,
                item_name_snapshot: dmi.name_en_snapshot,
                quantity: qty,
                unit_price: effectiveUnitPrice,
                subtotal: lineSubtotal,
                adjustments: validAdjustments
              });
            }
          }
          if (Array.isArray(addons)) {
            for (const ad of addons) {
              const qty = parseInt(ad.quantity, 10);
              if (isNaN(qty) || qty <= 0) continue;
              const fiRes = await client.query(
                "SELECT * FROM food_items WHERE id = $1 AND restaurant_id = $2 AND is_available = TRUE AND is_active = TRUE AND is_visible = TRUE",
                [ad.food_item_id, restaurantId]
              );
              if (fiRes.rowCount === 0) {
                await client.query("ROLLBACK");
                return res.status(400).json({
                  success: false,
                  message: `Addon item #${ad.food_item_id} is unavailable`
                });
              }
              const fi = fiRes.rows[0];
              const unitPrice = parseFloat(fi.price);
              const lineSubtotal = unitPrice * qty;
              calculatedSubtotal += lineSubtotal;
              const fiPieces = parseInt(fi.pieces, 10) > 0 ? parseInt(fi.pieces, 10) : 1;
              const nameSnapshot = fiPieces > 1 ? `${fi.name_en} (${fiPieces} pcs)` : fi.name_en;
              orderItemsToInsert.push({
                item_type: "extra_item",
                daily_menu_item_id: null,
                food_item_id: fi.id,
                item_name_snapshot: nameSnapshot,
                quantity: qty,
                unit_price: unitPrice,
                subtotal: lineSubtotal,
                adjustments: []
              });
            }
          }
          if (orderItemsToInsert.length === 0) {
            await client.query("ROLLBACK");
            return res.status(400).json({ success: false, message: "No valid items selected for order" });
          }
          const deliveryCharge = 0;
          const discountAmount = 0;
          const totalAmount = calculatedSubtotal + deliveryCharge - discountAmount;
          const resolvedAddress = delivery_address && delivery_address.address_line ? delivery_address : {
            recipient_name: isGuest ? guestCustomerName : customerObj.name,
            phone: isGuest ? guestContactPhone || "" : customerObj.phone,
            address_line: "Manual Call-in / Counter Order"
          };
          const orderRes = await client.query(
            `INSERT INTO orders 
          (customer_id, restaurant_id, order_status, is_manual_order, order_source, created_by_user_id,
           guest_customer_name, guest_contact_phone, delivery_address_snapshot, delivery_instructions,
           subtotal, discount_amount, delivery_charge, total_amount)
         VALUES ($1, $2, 'pending', TRUE, 'manual', $3, $4, $5, $6, $7, $8, $9, $10, $11)
         RETURNING *`,
            [
              dbCustomerId,
              restaurantId,
              req.user.id,
              guestCustomerName,
              guestContactPhone,
              JSON.stringify(resolvedAddress),
              delivery_instructions ? delivery_instructions.trim() : null,
              calculatedSubtotal,
              discountAmount,
              deliveryCharge,
              totalAmount
            ]
          );
          const order = orderRes.rows[0];
          for (const item of orderItemsToInsert) {
            const oiRes = await client.query(
              `INSERT INTO order_items 
            (order_id, item_type, daily_menu_item_id, food_item_id, item_name_snapshot, quantity, unit_price, subtotal)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
              [
                order.id,
                item.item_type,
                item.daily_menu_item_id,
                item.food_item_id,
                item.item_name_snapshot,
                item.quantity,
                item.unit_price,
                item.subtotal
              ]
            );
            const orderItemId = oiRes.rows[0].id;
            for (const adj of item.adjustments) {
              await client.query(
                `INSERT INTO order_item_price_adjustments (order_item_id, adjustment_type, description_snapshot, amount)
             VALUES ($1, $2, $3, $4)`,
                [orderItemId, adj.adjustment_type, adj.description_snapshot, adj.amount]
              );
            }
          }
          const isPaid = payment_status === "paid";
          let paymentRecord = null;
          if (payment_method === "cash") {
            const pRes = await client.query(
              `INSERT INTO payments 
            (order_id, payment_method, payment_status, verification_status, amount, verified_at)
           VALUES ($1, 'cash', $2, 'not_required', $3, $4) RETURNING *`,
              [order.id, isPaid ? "paid" : "pending", totalAmount, isPaid ? /* @__PURE__ */ new Date() : null]
            );
            paymentRecord = pRes.rows[0];
          } else {
            const pRes = await client.query(
              `INSERT INTO payments 
            (order_id, payment_method, payment_status, verification_status, amount, provider_name, verified_at)
           VALUES ($1, 'upi', $2, $3, $4, 'Direct UPI', $5) RETURNING *`,
              [
                order.id,
                isPaid ? "paid" : "pending",
                isPaid ? "verified" : "pending",
                totalAmount,
                isPaid ? /* @__PURE__ */ new Date() : null
              ]
            );
            paymentRecord = pRes.rows[0];
          }
          await client.query(
            `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
         VALUES ($1, $2, 'order_created_manual', 'order', $3, $4)`,
            [
              req.user.id,
              restaurantId,
              order.id,
              JSON.stringify({
                is_new_customer: isGuest,
                customer_id: dbCustomerId,
                total_amount: totalAmount,
                created_by: req.user.id
              })
            ]
          );
          if (customerObj) {
            try {
              await NotificationService.notifyOrderPlaced(client, {
                order: { ...order, payment_method },
                restaurant: req.restaurant,
                customer: customerObj
              });
            } catch (notifErr) {
              console.error("Error creating manual order notification:", notifErr);
            }
          }
          await client.query("COMMIT");
          const formattedOrder = {
            ...order,
            customer_id: order.customer_id || 1,
            user_id: order.customer_id || 1,
            customer_name: isGuest ? guestCustomerName : customerObj.name,
            customer_phone: isGuest ? guestContactPhone || "" : customerObj.phone,
            status: order.order_status,
            total_price: order.total_amount,
            is_manual_order: true,
            items: orderItemsToInsert
          };
          return res.status(201).json({
            success: true,
            message: "Manual order created successfully",
            order: formattedOrder,
            payment: paymentRecord
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Owner createManualOrder error:", error3);
          return res.status(500).json({ success: false, message: "Error creating manual order" });
        } finally {
          client.release();
        }
      }, "createManualOrder")
    };
    OwnerController.uploadRestaurantPhoto = async (req, res) => {
      if (!req.file) {
        return res.status(400).json({ success: false, message: "No photo provided" });
      }
      const r2Bucket = getR2Bucket(req);
      let uploadedPhoto = null;
      try {
        const restRes = await db.query("SELECT photo_url FROM restaurants WHERE id = $1", [req.restaurant.id]);
        const oldPhoto = restRes.rows[0]?.photo_url;
        uploadedPhoto = await uploadImageToR2(r2Bucket, req.file, {
          folder: "restaurants",
          entityPrefix: "restaurant",
          entityId: req.restaurant.id
        });
        const newPhotoUrl = uploadedPhoto.url;
        const updated = await db.query(
          "UPDATE restaurants SET photo_url = $1, updated_at = NOW() WHERE id = $2 RETURNING *",
          [newPhotoUrl, req.restaurant.id]
        );
        if (oldPhoto && oldPhoto !== newPhotoUrl) {
          await safeDeleteUploadIfUnreferenced(db, oldPhoto, r2Bucket);
        }
        return res.json({
          success: true,
          message: "Restaurant photo uploaded successfully",
          photo_url: newPhotoUrl,
          restaurant: updated.rows[0]
        });
      } catch (error3) {
        if (uploadedPhoto) {
          await deleteR2ObjectByUrl(r2Bucket, uploadedPhoto.url);
        }
        console.error("uploadRestaurantPhoto error:", error3);
        return res.status(error3.statusCode || 500).json({
          success: false,
          message: error3.statusCode ? error3.message : "Error uploading restaurant photo"
        });
      }
    };
    OwnerController.deleteRestaurantPhoto = async (req, res) => {
      try {
        const restRes = await db.query("SELECT photo_url FROM restaurants WHERE id = $1", [req.restaurant.id]);
        const oldPhoto = restRes.rows[0]?.photo_url;
        const updated = await db.query(
          "UPDATE restaurants SET photo_url = NULL, updated_at = NOW() WHERE id = $1 RETURNING *",
          [req.restaurant.id]
        );
        if (oldPhoto) {
          await safeDeleteUploadIfUnreferenced(db, oldPhoto);
        }
        return res.json({
          success: true,
          message: "Restaurant photo removed",
          restaurant: updated.rows[0]
        });
      } catch (error3) {
        console.error("deleteRestaurantPhoto error:", error3);
        return res.status(500).json({ success: false, message: "Error deleting restaurant photo" });
      }
    };
    OwnerController.getAddonCategories = async (req, res) => {
      try {
        const result = await db.query(
          "SELECT * FROM addon_categories WHERE restaurant_id = $1 ORDER BY sort_order ASC, name ASC",
          [req.restaurant.id]
        );
        return res.json({ success: true, categories: result.rows });
      } catch (error3) {
        console.error("getAddonCategories error:", error3);
        return res.status(500).json({ success: false, message: "Error fetching addon categories" });
      }
    };
    OwnerController.createAddonCategory = async (req, res) => {
      try {
        const { name, sort_order = 0 } = req.body;
        if (!name || !name.trim()) return res.status(400).json({ success: false, message: "Category name is required" });
        const result = await db.query(
          "INSERT INTO addon_categories (restaurant_id, name, sort_order) VALUES ($1, $2, $3) RETURNING *",
          [req.restaurant.id, name.trim(), sort_order]
        );
        return res.status(201).json({ success: true, category: result.rows[0] });
      } catch (error3) {
        if (error3.code === "23505") return res.status(400).json({ success: false, message: "A category with this name already exists" });
        console.error("createAddonCategory error:", error3);
        return res.status(500).json({ success: false, message: "Error creating addon category" });
      }
    };
    OwnerController.updateAddonCategory = async (req, res) => {
      try {
        const { id } = req.params;
        const { name, sort_order } = req.body;
        const updates = [];
        const values = [];
        let idx = 1;
        if (name) {
          updates.push(`name = $${idx++}`);
          values.push(name.trim());
        }
        if (sort_order !== void 0) {
          updates.push(`sort_order = $${idx++}`);
          values.push(sort_order);
        }
        if (updates.length === 0) return res.status(400).json({ success: false, message: "Nothing to update" });
        updates.push(`updated_at = NOW()`);
        values.push(id);
        values.push(req.restaurant.id);
        const result = await db.query(
          `UPDATE addon_categories SET ${updates.join(", ")} WHERE id = $${idx++} AND restaurant_id = $${idx} RETURNING *`,
          values
        );
        if (result.rowCount === 0) return res.status(404).json({ success: false, message: "Category not found" });
        return res.json({ success: true, category: result.rows[0] });
      } catch (error3) {
        console.error("updateAddonCategory error:", error3);
        return res.status(500).json({ success: false, message: "Error updating addon category" });
      }
    };
    OwnerController.deleteAddonCategory = async (req, res) => {
      const client = await db.getClient();
      try {
        const { id } = req.params;
        const { move_to } = req.query;
        const catRes = await client.query("SELECT * FROM addon_categories WHERE id = $1 AND restaurant_id = $2", [id, req.restaurant.id]);
        if (catRes.rowCount === 0) return res.status(404).json({ success: false, message: "Category not found" });
        const itemCount = await client.query("SELECT COUNT(*) FROM food_items WHERE addon_category_id = $1 AND is_active = TRUE", [id]);
        const count3 = parseInt(itemCount.rows[0].count, 10);
        await client.query("BEGIN");
        if (count3 > 0) {
          if (move_to) {
            const targetCat = await client.query("SELECT id FROM addon_categories WHERE id = $1 AND restaurant_id = $2", [move_to, req.restaurant.id]);
            if (targetCat.rowCount === 0) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Target category not found" });
            }
            await client.query("UPDATE food_items SET addon_category_id = $1 WHERE addon_category_id = $2", [move_to, id]);
          } else {
            await client.query("UPDATE food_items SET addon_category_id = NULL WHERE addon_category_id = $1", [id]);
          }
        }
        await client.query("DELETE FROM addon_categories WHERE id = $1", [id]);
        await client.query("COMMIT");
        return res.json({ success: true, message: "Category deleted", items_affected: count3 });
      } catch (error3) {
        await client.query("ROLLBACK");
        console.error("deleteAddonCategory error:", error3);
        return res.status(500).json({ success: false, message: "Error deleting addon category" });
      } finally {
        client.release();
      }
    };
    OwnerController.toggleAddonCategoryVisibility = async (req, res) => {
      const client = await db.getClient();
      try {
        const { id } = req.params;
        const { is_visible } = req.body;
        if (typeof is_visible !== "boolean") return res.status(400).json({ success: false, message: "is_visible (boolean) is required" });
        await client.query("BEGIN");
        const catRes = await client.query(
          "UPDATE addon_categories SET is_visible = $1, updated_at = NOW() WHERE id = $2 AND restaurant_id = $3 RETURNING *",
          [is_visible, id, req.restaurant.id]
        );
        if (catRes.rowCount === 0) {
          await client.query("ROLLBACK");
          return res.status(404).json({ success: false, message: "Category not found" });
        }
        if (!is_visible) {
          await client.query("UPDATE food_items SET is_visible = FALSE WHERE addon_category_id = $1 AND restaurant_id = $2", [id, req.restaurant.id]);
        }
        await client.query("COMMIT");
        return res.json({ success: true, category: catRes.rows[0] });
      } catch (error3) {
        await client.query("ROLLBACK");
        console.error("toggleAddonCategoryVisibility error:", error3);
        return res.status(500).json({ success: false, message: "Error updating category visibility" });
      } finally {
        client.release();
      }
    };
    OwnerController.deliverPendingOrder = async (req, res) => {
      const orderId = parseInt(req.params.id, 10);
      if (isNaN(orderId) || orderId <= 0) {
        return res.status(400).json({ success: false, message: "Invalid order ID" });
      }
      const client = await db.getClient();
      try {
        await client.query("BEGIN");
        const orderRes = await client.query(
          "SELECT * FROM orders WHERE id = $1 AND restaurant_id = $2 FOR UPDATE",
          [orderId, req.restaurant.id]
        );
        if (orderRes.rowCount === 0) {
          await client.query("ROLLBACK");
          return res.status(404).json({ success: false, message: "Order not found" });
        }
        const order = orderRes.rows[0];
        if (order.order_status === "cancelled") {
          await client.query("ROLLBACK");
          return res.status(400).json({
            success: false,
            message: "Cannot mark a cancelled order as delivered"
          });
        }
        const pRes = await client.query(
          "SELECT * FROM payments WHERE order_id = $1 FOR UPDATE",
          [orderId]
        );
        const paymentRows = pRes.rows;
        const orderIdempotencyKey = `pending_${orderId}_${req.restaurant.id}`;
        const existingLedgerRes = await client.query(
          "SELECT * FROM customer_balance_ledger WHERE idempotency_key = $1",
          [orderIdempotencyKey]
        );
        const totalAmount = parseFloat(order.total_amount);
        const paidFromPayments = paymentRows.filter((p) => p.payment_status === "paid").reduce((acc, p) => acc + parseFloat(p.amount || 0), 0);
        let alreadyPaid = paidFromPayments;
        if (alreadyPaid === 0) {
          const creditRes = await client.query(
            `SELECT COALESCE(SUM(amount), 0) as collected
         FROM customer_balance_ledger
         WHERE order_id = $1 AND entry_type = 'collection_credit'`,
            [orderId]
          );
          alreadyPaid = parseFloat(creditRes.rows[0].collected || 0);
        }
        const outstanding = Math.max(0, Math.round((totalAmount - alreadyPaid) * 100) / 100);
        if (order.order_status === "delivered") {
          if (existingLedgerRes.rowCount > 0 && outstanding > 0) {
            let currentBalance = null;
            if (order.customer_id) {
              const balRes = await client.query(
                "SELECT balance FROM customer_balances WHERE restaurant_id = $1 AND customer_id = $2",
                [req.restaurant.id, order.customer_id]
              );
              currentBalance = balRes.rowCount > 0 ? parseFloat(balRes.rows[0].balance) : 0;
            }
            await client.query("COMMIT");
            return res.json({
              success: true,
              already_processed: true,
              message: "Order is already marked as Delivered & Pending.",
              order,
              outstanding_amount: outstanding,
              customer_balance: currentBalance
            });
          }
          await client.query("ROLLBACK");
          return res.status(400).json({
            success: false,
            message: "Order has already been marked as delivered and paid"
          });
        }
        const updatedOrder = (await client.query(
          "UPDATE orders SET order_status = 'delivered', delivered_at = NOW() WHERE id = $1 RETURNING *",
          [orderId]
        )).rows[0];
        let updatedCustomerBalance = null;
        if (outstanding > 0) {
          const insertedLedger = await client.query(
            `INSERT INTO customer_balance_ledger 
          (restaurant_id, customer_id, guest_name, guest_phone, entry_type, amount, order_id, note, created_by, idempotency_key)
         VALUES ($1, $2, $3, $4, 'pending_debit', $5, $6, $7, $8, $9)
         ON CONFLICT (idempotency_key) DO NOTHING
         RETURNING id`,
            [
              req.restaurant.id,
              order.customer_id || null,
              order.guest_customer_name || null,
              order.guest_contact_phone || null,
              outstanding,
              orderId,
              `Delivered & Pending: \u20B9${outstanding.toFixed(2)} outstanding`,
              req.user.id,
              orderIdempotencyKey
            ]
          );
          if (insertedLedger.rowCount > 0 && order.customer_id) {
            const balUpsert = await client.query(
              `INSERT INTO customer_balances (restaurant_id, customer_id, balance, updated_at)
           VALUES ($1, $2, $3, NOW())
           ON CONFLICT (restaurant_id, customer_id)
           DO UPDATE SET balance = ROUND((customer_balances.balance + $3)::numeric, 2), updated_at = NOW()
           RETURNING balance`,
              [req.restaurant.id, order.customer_id, outstanding]
            );
            updatedCustomerBalance = parseFloat(balUpsert.rows[0].balance);
          }
        }
        await client.query(
          `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
       VALUES ($1, $2, 'order_delivered_pending', 'order', $3, $4::jsonb)`,
          [req.user.id, req.restaurant.id, orderId, JSON.stringify({ outstanding_amount: outstanding })]
        );
        await client.query("COMMIT");
        return res.json({
          success: true,
          message: "Order marked as delivered. Outstanding amount recorded.",
          order: updatedOrder,
          outstanding_amount: outstanding,
          customer_balance: updatedCustomerBalance
        });
      } catch (error3) {
        try {
          await client.query("ROLLBACK");
        } catch (_) {
        }
        console.error("deliverPendingOrder error:", error3);
        return res.status(500).json({ success: false, message: "Error completing delivery" });
      } finally {
        client.release();
      }
    };
    OwnerController.getCustomerDetails = async (req, res) => {
      try {
        const customerId = parseInt(req.params.customerId, 10);
        if (isNaN(customerId) || customerId <= 0) {
          return res.status(400).json({ success: false, message: "Invalid customer ID" });
        }
        const restaurantId = req.restaurant.id;
        const custRes = await db.query(
          "SELECT id, name, phone, avatar_url, is_active, created_at FROM users WHERE id = $1 AND role = 'customer'",
          [customerId]
        );
        if (custRes.rowCount === 0) return res.status(404).json({ success: false, message: "Customer not found" });
        const customer = custRes.rows[0];
        const balRes = await db.query(
          "SELECT balance FROM customer_balances WHERE restaurant_id = $1 AND customer_id = $2",
          [restaurantId, customerId]
        );
        const balance = balRes.rowCount > 0 ? parseFloat(balRes.rows[0].balance) : 0;
        const ordersRes = await db.query(
          `SELECT o.id, o.created_at, o.order_status, o.total_amount, o.delivered_at,
              p.payment_method, p.payment_status, p.amount as payment_record_amount,
              COALESCE((
                SELECT SUM(l.amount)
                FROM customer_balance_ledger l
                WHERE l.order_id = o.id AND l.entry_type = 'collection_credit'
              ), 0) as ledger_collected
       FROM orders o
       LEFT JOIN payments p ON p.order_id = o.id
       WHERE o.customer_id = $1 AND o.restaurant_id = $2
       ORDER BY o.created_at DESC`,
          [customerId, restaurantId]
        );
        const orders = ordersRes.rows.map((o) => {
          const totalAmt = parseFloat(o.total_amount || 0);
          const isPaid = o.payment_status === "paid";
          const collected = isPaid ? parseFloat(o.payment_record_amount || totalAmt) : parseFloat(o.ledger_collected || 0);
          const amountPaid = Math.min(totalAmt, Math.max(0, Math.round(collected * 100) / 100));
          const outstanding = o.order_status === "cancelled" ? 0 : Math.max(0, Math.round((totalAmt - amountPaid) * 100) / 100);
          return {
            ...o,
            amount_paid: amountPaid,
            outstanding_amount: outstanding
          };
        });
        const ledgerRes = await db.query(
          "SELECT * FROM customer_balance_ledger WHERE restaurant_id = $1 AND customer_id = $2 ORDER BY created_at DESC LIMIT 50",
          [restaurantId, customerId]
        );
        return res.json({
          success: true,
          customer,
          balance,
          orders,
          ledger: ledgerRes.rows
        });
      } catch (error3) {
        console.error("getCustomerDetails error:", error3);
        return res.status(500).json({ success: false, message: "Error fetching customer details" });
      }
    };
    OwnerController.collectCustomerPayment = async (req, res) => {
      const customerId = parseInt(req.params.customerId, 10);
      if (isNaN(customerId) || customerId <= 0) {
        return res.status(400).json({ success: false, message: "Invalid customer ID" });
      }
      const client = await db.getClient();
      try {
        const { amount, note, payment_method = "cash", idempotency_key: bodyIdempKey } = req.body;
        const clientIdempKey = req.headers["idempotency-key"] || bodyIdempKey;
        const restaurantId = req.restaurant.id;
        const collectAmount = Math.round(parseFloat(amount) * 100) / 100;
        if (isNaN(collectAmount) || collectAmount <= 0) {
          return res.status(400).json({ success: false, message: "Amount must be greater than zero" });
        }
        await client.query("BEGIN");
        const safeClientKey = clientIdempKey ? `collect_${customerId}_${restaurantId}_${String(clientIdempKey).slice(0, 64)}` : null;
        if (safeClientKey) {
          const priorRes = await client.query(
            "SELECT * FROM customer_balance_ledger WHERE restaurant_id = $1 AND customer_id = $2 AND idempotency_key LIKE $3",
            [restaurantId, customerId, `${safeClientKey}%`]
          );
          if (priorRes.rowCount > 0) {
            const balRes2 = await client.query(
              "SELECT balance FROM customer_balances WHERE restaurant_id = $1 AND customer_id = $2",
              [restaurantId, customerId]
            );
            const curBal = balRes2.rowCount > 0 ? parseFloat(balRes2.rows[0].balance) : 0;
            const prevCollected = priorRes.rows.reduce((s, r) => s + parseFloat(r.amount || 0), 0);
            await client.query("COMMIT");
            return res.json({
              success: true,
              already_processed: true,
              message: "Payment already recorded",
              amount_collected: prevCollected,
              new_balance: curBal,
              allocations: priorRes.rows.map((r) => ({
                order_id: r.order_id,
                allocated_amount: parseFloat(r.amount)
              }))
            });
          }
        }
        const balRes = await client.query(
          "SELECT balance FROM customer_balances WHERE restaurant_id = $1 AND customer_id = $2 FOR UPDATE",
          [restaurantId, customerId]
        );
        const currentBalance = balRes.rowCount > 0 ? parseFloat(balRes.rows[0].balance) : 0;
        if (currentBalance <= 0) {
          await client.query("ROLLBACK");
          return res.status(400).json({ success: false, message: "No outstanding balance for this customer" });
        }
        const actualCollect = Math.min(collectAmount, currentBalance);
        let remainingToAllocate = actualCollect;
        const baseKey = safeClientKey || `collect_${customerId}_${restaurantId}_${Date.now()}_${Math.floor(Math.random() * 1e4)}`;
        const allocations = [];
        const pendingOrdersRes = await client.query(
          `SELECT o.id, o.total_amount, p.payment_method, p.payment_status,
              COALESCE((
                SELECT SUM(l.amount)
                FROM customer_balance_ledger l
                WHERE l.order_id = o.id AND l.entry_type = 'collection_credit'
              ), 0) as already_collected
       FROM orders o
       LEFT JOIN payments p ON p.order_id = o.id
       WHERE o.restaurant_id = $1 AND o.customer_id = $2
         AND o.order_status = 'delivered'
         AND COALESCE(p.payment_status, 'pending') <> 'paid'
       ORDER BY o.delivered_at ASC NULLS FIRST, o.created_at ASC, o.id ASC
       FOR UPDATE OF o`,
          [restaurantId, customerId]
        );
        for (const ord of pendingOrdersRes.rows) {
          if (remainingToAllocate <= 9e-3) break;
          const ordTotal = parseFloat(ord.total_amount || 0);
          const ordPaid = parseFloat(ord.already_collected || 0);
          const ordDue = Math.max(0, Math.round((ordTotal - ordPaid) * 100) / 100);
          if (ordDue <= 0) continue;
          const alloc = Math.min(remainingToAllocate, ordDue);
          remainingToAllocate = Math.round((remainingToAllocate - alloc) * 100) / 100;
          await client.query(
            `INSERT INTO customer_balance_ledger
          (restaurant_id, customer_id, entry_type, amount, order_id, note, created_by, idempotency_key)
         VALUES ($1, $2, 'collection_credit', $3, $4, $5, $6, $7)`,
            [
              restaurantId,
              customerId,
              alloc,
              ord.id,
              note && note.trim() ? note.trim() : `Payment collected (${payment_method}) for Order #${ord.id}`,
              req.user.id,
              `${baseKey}_ord_${ord.id}`
            ]
          );
          const settled = ordPaid + alloc >= ordTotal - 9e-3;
          if (settled) {
            await client.query(
              `UPDATE payments
           SET payment_status = 'paid',
               verification_status = CASE WHEN payment_method = 'upi' THEN 'verified' ELSE 'not_required' END,
               verified_by = CASE WHEN payment_method = 'upi' THEN $1 ELSE verified_by END,
               verified_at = CASE WHEN payment_method = 'upi' THEN NOW() ELSE verified_at END,
               updated_at = NOW()
           WHERE order_id = $2`,
              [req.user.id, ord.id]
            );
          }
          allocations.push({
            order_id: ord.id,
            allocated_amount: alloc,
            settled
          });
        }
        if (remainingToAllocate > 9e-3) {
          await client.query(
            `INSERT INTO customer_balance_ledger
          (restaurant_id, customer_id, entry_type, amount, order_id, note, created_by, idempotency_key)
         VALUES ($1, $2, 'collection_credit', $3, NULL, $4, $5, $6)`,
            [
              restaurantId,
              customerId,
              remainingToAllocate,
              note && note.trim() ? note.trim() : `Payment collected (${payment_method})`,
              req.user.id,
              `${baseKey}_unalloc`
            ]
          );
          allocations.push({
            order_id: null,
            allocated_amount: remainingToAllocate,
            settled: false
          });
        }
        const newBalance = Math.max(0, Math.round((currentBalance - actualCollect) * 100) / 100);
        await client.query(
          "UPDATE customer_balances SET balance = $1, updated_at = NOW() WHERE restaurant_id = $2 AND customer_id = $3",
          [newBalance, restaurantId, customerId]
        );
        await client.query(
          `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
       VALUES ($1, $2, 'customer_payment_collected', 'user', $3, $4::jsonb)`,
          [
            req.user.id,
            restaurantId,
            customerId,
            JSON.stringify({ amount_collected: actualCollect, payment_method, allocations })
          ]
        );
        await client.query("COMMIT");
        return res.json({
          success: true,
          message: "Payment collected",
          amount_collected: actualCollect,
          new_balance: newBalance,
          allocations
        });
      } catch (error3) {
        try {
          await client.query("ROLLBACK");
        } catch (_) {
        }
        console.error("collectCustomerPayment error:", error3);
        return res.status(500).json({ success: false, message: "Error recording payment" });
      } finally {
        client.release();
      }
    };
    OwnerController.getStaff = async (req, res) => {
      try {
        const result = await db.query(
          `SELECT rs.id, rs.role, rs.is_active, rs.created_at,
              u.id as user_id, u.name, u.phone, u.email, u.email_verified_at, u.avatar_url
       FROM restaurant_staff rs
       JOIN users u ON u.id = rs.user_id
       WHERE rs.restaurant_id = $1
       ORDER BY rs.created_at DESC`,
          [req.restaurant.id]
        );
        return res.json({ success: true, staff: result.rows });
      } catch (error3) {
        console.error("getStaff error:", error3);
        return res.status(500).json({ success: false, message: "Error fetching staff" });
      }
    };
    OwnerController.createStaff = async (req, res) => {
      const client = await db.getClient();
      try {
        const { name, phone, email, password, role } = req.body;
        if (!name || !phone || !email || !password || !role) {
          return res.status(400).json({
            success: false,
            message: "Name, phone, email, password, and role are required"
          });
        }
        if (!["rider", "manager"].includes(role)) {
          return res.status(400).json({ success: false, message: "Role must be 'rider' or 'manager'" });
        }
        const normalizedEmail = normalizeEmail(email);
        if (!isValidEmail(normalizedEmail)) {
          return res.status(400).json({ success: false, message: "Please enter a valid email address" });
        }
        if (String(password).length < 6) {
          return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
        }
        const passwordHash = await hashPassword(password);
        await client.query("BEGIN");
        const existing = await client.query("SELECT id FROM users WHERE phone = $1", [phone.trim()]);
        if (existing.rowCount > 0) {
          await client.query("ROLLBACK");
          return res.status(400).json({ success: false, message: "Phone number already registered" });
        }
        const existingEmail = await client.query(
          "SELECT id FROM users WHERE LOWER(BTRIM(email)) = $1",
          [normalizedEmail]
        );
        if (existingEmail.rowCount > 0) {
          await client.query("ROLLBACK");
          return res.status(409).json({ success: false, message: "Email address already registered" });
        }
        const userRes = await client.query(
          `INSERT INTO users (name, phone, email, email_verified_at, password_hash, role, preferred_language)
       VALUES ($1, $2, $3, NOW(), $4, $5, 'en')
       RETURNING id, name, phone, email, email_verified_at, role`,
          [name.trim(), phone.trim(), normalizedEmail, passwordHash, role]
        );
        const user = userRes.rows[0];
        const staffRes = await client.query(
          `INSERT INTO restaurant_staff (restaurant_id, user_id, role, created_by)
       VALUES ($1, $2, $3, $4) RETURNING *`,
          [req.restaurant.id, user.id, role, req.user.id]
        );
        await client.query(
          `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
       VALUES ($1, $2, 'owner_staff_created', 'user', $3, $4::jsonb)`,
          [req.user.id, req.restaurant.id, user.id, JSON.stringify({ staff_id: staffRes.rows[0].id, role })]
        );
        await client.query("COMMIT");
        return res.status(201).json({ success: true, staff: { ...user, ...staffRes.rows[0] } });
      } catch (error3) {
        try {
          await client.query("ROLLBACK");
        } catch (_) {
        }
        if (error3.code === "23505") {
          return res.status(409).json({ success: false, message: "Phone number or email is already registered" });
        }
        console.error("createStaff error:", error3);
        return res.status(500).json({ success: false, message: "Error creating staff account" });
      } finally {
        client.release();
      }
    };
    OwnerController.updateStaff = async (req, res) => {
      const client = await db.getClient();
      try {
        const { id } = req.params;
        const { name, phone, email, role } = req.body;
        await client.query("BEGIN");
        const staffRes = await client.query(
          `SELECT rs.*, u.email as current_email
       FROM restaurant_staff rs
       JOIN users u ON u.id = rs.user_id
       WHERE rs.id = $1 AND rs.restaurant_id = $2
       FOR UPDATE OF rs`,
          [id, req.restaurant.id]
        );
        if (staffRes.rowCount === 0) {
          await client.query("ROLLBACK");
          return res.status(404).json({ success: false, message: "Staff not found" });
        }
        const staff = staffRes.rows[0];
        const changedFields = [];
        if (role !== void 0 && !["rider", "manager"].includes(role)) {
          await client.query("ROLLBACK");
          return res.status(400).json({ success: false, message: "Role must be 'rider' or 'manager'" });
        }
        const userUpdates = [];
        const userValues = [];
        let uIdx = 1;
        if (name !== void 0) {
          if (!String(name).trim()) {
            await client.query("ROLLBACK");
            return res.status(400).json({ success: false, message: "Staff name cannot be empty" });
          }
          userUpdates.push(`name = $${uIdx++}`);
          userValues.push(String(name).trim());
          changedFields.push("name");
        }
        if (phone !== void 0) {
          const trimmedPhone = String(phone).trim();
          if (!trimmedPhone) {
            await client.query("ROLLBACK");
            return res.status(400).json({ success: false, message: "Staff phone cannot be empty" });
          }
          const dupPhone = await client.query(
            "SELECT id FROM users WHERE phone = $1 AND id <> $2",
            [trimmedPhone, staff.user_id]
          );
          if (dupPhone.rowCount > 0) {
            await client.query("ROLLBACK");
            return res.status(409).json({ success: false, message: "Phone number already in use by another user" });
          }
          userUpdates.push(`phone = $${uIdx++}`);
          userValues.push(trimmedPhone);
          changedFields.push("phone");
        }
        if (email !== void 0) {
          const normalizedEmail = email ? normalizeEmail(email) : null;
          if (normalizedEmail) {
            if (!isValidEmail(normalizedEmail)) {
              await client.query("ROLLBACK");
              return res.status(400).json({ success: false, message: "Please enter a valid email address" });
            }
            const dupEmail = await client.query(
              "SELECT id FROM users WHERE LOWER(BTRIM(email)) = $1 AND id <> $2",
              [normalizedEmail, staff.user_id]
            );
            if (dupEmail.rowCount > 0) {
              await client.query("ROLLBACK");
              return res.status(409).json({ success: false, message: "Email address already in use by another user" });
            }
            if (normalizedEmail !== normalizeEmail(staff.current_email || "")) {
              userUpdates.push(`email = $${uIdx++}`);
              userValues.push(normalizedEmail);
              userUpdates.push(`email_verified_at = NOW()`);
              changedFields.push("email");
            }
          }
        }
        if (role !== void 0 && role !== staff.role) {
          userUpdates.push(`role = $${uIdx++}`);
          userValues.push(role);
          await client.query(
            "UPDATE restaurant_staff SET role = $1, updated_at = NOW() WHERE id = $2",
            [role, id]
          );
          changedFields.push("role");
        }
        if (userUpdates.length > 0) {
          userUpdates.push(`updated_at = NOW()`);
          userValues.push(staff.user_id);
          await client.query(
            `UPDATE users SET ${userUpdates.join(", ")} WHERE id = $${uIdx}`,
            userValues
          );
        }
        await client.query(
          `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
       VALUES ($1, $2, 'owner_staff_updated', 'user', $3, $4::jsonb)`,
          [
            req.user.id,
            req.restaurant.id,
            staff.user_id,
            JSON.stringify({ staff_id: staff.id, changed_fields: changedFields })
          ]
        );
        await client.query("COMMIT");
        return res.json({ success: true, message: "Staff updated" });
      } catch (error3) {
        try {
          await client.query("ROLLBACK");
        } catch (_) {
        }
        if (error3.code === "23505") {
          return res.status(409).json({ success: false, message: "Phone number or email is already in use" });
        }
        console.error("updateStaff error:", error3);
        return res.status(500).json({ success: false, message: "Error updating staff" });
      } finally {
        client.release();
      }
    };
    OwnerController.resetStaffPassword = async (req, res) => {
      const staffId = parseInt(req.params.id, 10);
      if (isNaN(staffId) || staffId <= 0) {
        return res.status(400).json({ success: false, message: "Invalid staff ID" });
      }
      const { new_password } = req.body;
      if (!new_password || String(new_password).length < 6) {
        return res.status(400).json({ success: false, message: "New password must be at least 6 characters" });
      }
      const client = await db.getClient();
      try {
        await client.query("BEGIN");
        const staffRes = await client.query(
          "SELECT * FROM restaurant_staff WHERE id = $1 AND restaurant_id = $2",
          [staffId, req.restaurant.id]
        );
        if (staffRes.rowCount === 0) {
          await client.query("ROLLBACK");
          return res.status(404).json({ success: false, message: "Staff not found" });
        }
        const staff = staffRes.rows[0];
        const newHash = await hashPassword(String(new_password));
        await client.query(
          `UPDATE users
       SET password_hash = $1,
           token_version = token_version + 1,
           password_reset_otp_hash = NULL,
           password_reset_otp_expires_at = NULL,
           password_reset_otp_attempts = 0,
           updated_at = NOW()
       WHERE id = $2`,
          [newHash, staff.user_id]
        );
        await client.query(
          `INSERT INTO audit_events (actor_user_id, restaurant_id, event_type, entity_type, entity_id, details)
       VALUES ($1, $2, 'owner_reset_staff_password', 'user', $3, $4::jsonb)`,
          [
            req.user.id,
            req.restaurant.id,
            staff.user_id,
            JSON.stringify({ staff_id: staff.id, changed_fields: ["password_hash", "token_version"] })
          ]
        );
        await client.query("COMMIT");
        return res.json({
          success: true,
          message: "Staff password reset successfully. Active staff sessions have been revoked."
        });
      } catch (error3) {
        try {
          await client.query("ROLLBACK");
        } catch (_) {
        }
        console.error("resetStaffPassword error:", error3);
        return res.status(500).json({ success: false, message: "Error resetting staff password" });
      } finally {
        client.release();
      }
    };
    OwnerController.deactivateStaff = async (req, res) => {
      try {
        const { id } = req.params;
        const result = await db.query(
          "UPDATE restaurant_staff SET is_active = FALSE, updated_at = NOW() WHERE id = $1 AND restaurant_id = $2 RETURNING user_id",
          [id, req.restaurant.id]
        );
        if (result.rowCount === 0) return res.status(404).json({ success: false, message: "Staff not found" });
        await db.query(
          "UPDATE users SET is_active = FALSE, token_version = token_version + 1, updated_at = NOW() WHERE id = $1",
          [result.rows[0].user_id]
        );
        return res.json({ success: true, message: "Staff deactivated" });
      } catch (error3) {
        console.error("deactivateStaff error:", error3);
        return res.status(500).json({ success: false, message: "Error deactivating staff" });
      }
    };
    OwnerController.activateStaff = async (req, res) => {
      try {
        const { id } = req.params;
        const result = await db.query(
          "UPDATE restaurant_staff SET is_active = TRUE, updated_at = NOW() WHERE id = $1 AND restaurant_id = $2 RETURNING user_id",
          [id, req.restaurant.id]
        );
        if (result.rowCount === 0) return res.status(404).json({ success: false, message: "Staff not found" });
        await db.query("UPDATE users SET is_active = TRUE WHERE id = $1", [result.rows[0].user_id]);
        return res.json({ success: true, message: "Staff activated" });
      } catch (error3) {
        console.error("activateStaff error:", error3);
        return res.status(500).json({ success: false, message: "Error activating staff" });
      }
    };
    module.exports = OwnerController;
  }
});

// controllers/customerController.js
var require_customerController = __commonJS({
  "controllers/customerController.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var db = require_db();
    var translationService = require_translationService();
    var NotificationService = require_notificationService();
    var getTodayDateString = /* @__PURE__ */ __name((tz = "Asia/Kolkata") => {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: tz,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
      }).format(/* @__PURE__ */ new Date());
    }, "getTodayDateString");
    var CustomerController = {
      // 1. Restaurant linking
      getLinkedRestaurant: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const result = await db.query(
            `SELECT cp.restaurant_id, r.id, r.name, r.address, r.contact_phone, r.logo_url, r.photo_url,
                r.approval_status, r.upi_id, r.upi_account_type, r.upi_verification_status
         FROM customer_profiles cp
         LEFT JOIN restaurants r ON r.id = cp.restaurant_id
         WHERE cp.user_id = $1`,
            [req.user.id]
          );
          if (result.rowCount === 0 || !result.rows[0].restaurant_id) {
            return res.json({ success: true, restaurant: null });
          }
          return res.json({ success: true, restaurant: result.rows[0] });
        } catch (error3) {
          console.error("Customer getLinkedRestaurant error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching linked restaurant" });
        }
      }, "getLinkedRestaurant"),
      getApprovedRestaurants: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const result = await db.query(
            `SELECT id, name, address, contact_phone, logo_url, photo_url
         FROM restaurants
         WHERE approval_status = 'approved'
         ORDER BY name ASC`
          );
          return res.json({ success: true, restaurants: result.rows });
        } catch (error3) {
          console.error("Customer getApprovedRestaurants error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching restaurants" });
        }
      }, "getApprovedRestaurants"),
      linkRestaurant: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { restaurant_id } = req.body;
          if (!restaurant_id) {
            return res.status(400).json({ success: false, message: "Restaurant ID is required" });
          }
          const restRes = await db.query(
            "SELECT id, name FROM restaurants WHERE id = $1 AND approval_status = 'approved'",
            [restaurant_id]
          );
          if (restRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Restaurant not found or not approved" });
          }
          await db.query(
            `INSERT INTO customer_profiles (user_id, restaurant_id)
         VALUES ($1, $2)
         ON CONFLICT (user_id) DO UPDATE SET restaurant_id = $2, updated_at = NOW()`,
            [req.user.id, restaurant_id]
          );
          return res.json({
            success: true,
            message: `Successfully linked to ${restRes.rows[0].name}`,
            restaurant_id
          });
        } catch (error3) {
          console.error("Customer linkRestaurant error:", error3);
          return res.status(500).json({ success: false, message: "Error linking restaurant" });
        }
      }, "linkRestaurant"),
      // 2. Saved Addresses
      getAddresses: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const result = await db.query(
            "SELECT * FROM customer_addresses WHERE customer_id = $1 ORDER BY is_default DESC, id DESC",
            [req.user.id]
          );
          return res.json({ success: true, addresses: result.rows });
        } catch (error3) {
          console.error("Customer getAddresses error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching addresses" });
        }
      }, "getAddresses"),
      addAddress: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const { label, recipient_name, phone, address_line, landmark, latitude, longitude, is_default } = req.body;
          if (!recipient_name || !phone || !address_line) {
            return res.status(400).json({
              success: false,
              message: "Recipient name, phone number, and address line are required"
            });
          }
          await client.query("BEGIN");
          if (is_default) {
            await client.query(
              "UPDATE customer_addresses SET is_default = FALSE WHERE customer_id = $1",
              [req.user.id]
            );
          }
          const countRes = await client.query(
            "SELECT COUNT(*) FROM customer_addresses WHERE customer_id = $1",
            [req.user.id]
          );
          const shouldBeDefault = is_default || parseInt(countRes.rows[0].count, 10) === 0;
          const result = await client.query(
            `INSERT INTO customer_addresses 
          (customer_id, label, recipient_name, phone, address_line, landmark, latitude, longitude, is_default)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
            [
              req.user.id,
              label || "Home",
              recipient_name.trim(),
              phone.trim(),
              address_line.trim(),
              landmark ? landmark.trim() : null,
              latitude || null,
              longitude || null,
              shouldBeDefault
            ]
          );
          await client.query("COMMIT");
          return res.status(201).json({ success: true, address: result.rows[0] });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Customer addAddress error:", error3);
          return res.status(500).json({ success: false, message: "Error adding address" });
        } finally {
          client.release();
        }
      }, "addAddress"),
      updateAddress: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const addressId = parseInt(req.params.id, 10);
          if (isNaN(addressId)) {
            return res.status(400).json({ success: false, message: "Invalid address ID" });
          }
          const { label, recipient_name, phone, address_line, landmark, latitude, longitude, is_default } = req.body;
          if (!recipient_name || !phone || !address_line) {
            return res.status(400).json({
              success: false,
              message: "Recipient name, phone number, and address line are required"
            });
          }
          await client.query("BEGIN");
          const existingRes = await client.query(
            "SELECT * FROM customer_addresses WHERE id = $1 AND customer_id = $2",
            [addressId, req.user.id]
          );
          if (existingRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Address not found or unauthorized" });
          }
          if (is_default) {
            await client.query(
              "UPDATE customer_addresses SET is_default = FALSE WHERE customer_id = $1",
              [req.user.id]
            );
          }
          const updateRes = await client.query(
            `UPDATE customer_addresses
         SET label = COALESCE($1, label),
             recipient_name = $2,
             phone = $3,
             address_line = $4,
             landmark = $5,
             latitude = COALESCE($6, latitude),
             longitude = COALESCE($7, longitude),
             is_default = COALESCE($8, is_default)
         WHERE id = $9 AND customer_id = $10
         RETURNING *`,
            [
              label ? label.trim() : null,
              recipient_name.trim(),
              phone.trim(),
              address_line.trim(),
              landmark ? landmark.trim() : null,
              latitude !== void 0 ? latitude : null,
              longitude !== void 0 ? longitude : null,
              is_default !== void 0 ? is_default : null,
              addressId,
              req.user.id
            ]
          );
          await client.query("COMMIT");
          return res.json({ success: true, address: updateRes.rows[0] });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Customer updateAddress error:", error3);
          return res.status(500).json({ success: false, message: "Error updating address" });
        } finally {
          client.release();
        }
      }, "updateAddress"),
      deleteAddress: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const addressId = parseInt(req.params.id, 10);
          if (isNaN(addressId)) {
            return res.status(400).json({ success: false, message: "Invalid address ID" });
          }
          await client.query("BEGIN");
          const existingRes = await client.query(
            "SELECT * FROM customer_addresses WHERE id = $1 AND customer_id = $2",
            [addressId, req.user.id]
          );
          if (existingRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({ success: false, message: "Address not found or unauthorized" });
          }
          const wasDefault = existingRes.rows[0].is_default;
          await client.query(
            "DELETE FROM customer_addresses WHERE id = $1 AND customer_id = $2",
            [addressId, req.user.id]
          );
          if (wasDefault) {
            const remainingRes = await client.query(
              "SELECT id FROM customer_addresses WHERE customer_id = $1 ORDER BY id DESC LIMIT 1",
              [req.user.id]
            );
            if (remainingRes.rowCount > 0) {
              await client.query(
                "UPDATE customer_addresses SET is_default = TRUE WHERE id = $1",
                [remainingRes.rows[0].id]
              );
            }
          }
          await client.query("COMMIT");
          return res.json({ success: true, message: "Address deleted successfully" });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Customer deleteAddress error:", error3);
          return res.status(500).json({ success: false, message: "Error deleting address" });
        } finally {
          client.release();
        }
      }, "deleteAddress"),
      // 3. Today's Menu
      getTodayMenu: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const cpRes = await db.query(
            "SELECT restaurant_id FROM customer_profiles WHERE user_id = $1",
            [req.user.id]
          );
          if (cpRes.rowCount === 0 || !cpRes.rows[0].restaurant_id) {
            return res.status(400).json({
              success: false,
              message: "Please choose your linked tiffin service first",
              not_linked: true
            });
          }
          const restaurantId = cpRes.rows[0].restaurant_id;
          const targetDate = req.query.date || getTodayDateString();
          const lang = req.query.lang || req.headers["accept-language"] || req.user.preferred_language || "en";
          const restRes = await db.query(
            "SELECT id, name, address, contact_phone, logo_url, photo_url, upi_id, approval_status FROM restaurants WHERE id = $1",
            [restaurantId]
          );
          const restaurant = restRes.rows[0];
          if (restaurant.approval_status !== "approved") {
            return res.json({
              success: true,
              restaurant,
              menu: null,
              message: "This restaurant is temporarily unavailable (pending administrator approval)."
            });
          }
          const menusRes = await db.query(
            `SELECT * FROM daily_menus 
         WHERE restaurant_id = $1 AND (menu_date = $2 OR menu_date = (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata')::DATE OR menu_date = CURRENT_DATE) AND status = 'published'
         ORDER BY id ASC`,
            [restaurantId, targetDate]
          );
          if (menusRes.rowCount === 0) {
            return res.json({
              success: true,
              restaurant,
              menu: null,
              menus: [],
              message: "Today's menu has not been published yet. Please check back shortly!"
            });
          }
          const allItems = [];
          const publishedMenusWithItems = [];
          for (const menu of menusRes.rows) {
            const itemsRes = await db.query(
              `SELECT dmi.*,
                  ct.translated_name as dmi_translated_name
           FROM daily_menu_items dmi
           LEFT JOIN content_translations ct ON ct.content_id = dmi.id AND ct.content_type = 'daily_menu_item' AND ct.language_code = $2
           WHERE dmi.daily_menu_id = $1 AND dmi.is_available = TRUE 
           ORDER BY dmi.display_order ASC`,
              [menu.id, lang]
            );
            const items = [];
            for (const item of itemsRes.rows) {
              const compsRes = await db.query(
                `SELECT dmc.*, fi.name_en as food_name, fi.photo_url as food_photo_url,
                    ct_fi.translated_name as fi_translated_name,
                    ct_dmc.translated_name as dmc_translated_name
             FROM daily_menu_item_components dmc
             LEFT JOIN food_items fi ON fi.id = dmc.food_item_id
             LEFT JOIN content_translations ct_fi ON ct_fi.content_id = fi.id AND ct_fi.content_type = 'food_item' AND ct_fi.language_code = $2
             LEFT JOIN content_translations ct_dmc ON ct_dmc.content_id = dmc.id AND ct_dmc.content_type = 'daily_menu_item_component' AND ct_dmc.language_code = $2
             WHERE dmc.daily_menu_item_id = $1 AND dmc.is_muted = FALSE
             ORDER BY dmc.display_order ASC, dmc.slot_number ASC`,
                [item.id, lang]
              );
              const rulesRes = await db.query(
                `SELECT * FROM daily_menu_modification_rules 
             WHERE daily_menu_item_id = $1 AND is_allowed = TRUE`,
                [item.id]
              );
              const rulesMap = {};
              rulesRes.rows.forEach((r) => {
                if (!rulesMap[r.component_id]) rulesMap[r.component_id] = [];
                rulesMap[r.component_id].push(r);
              });
              const components = compsRes.rows.map((c) => {
                const compTrans = c.dmc_translated_name || c.fi_translated_name || (lang !== "en" ? translationService.translateText(c.component_name_snapshot || c.food_name, lang) : null);
                return {
                  ...c,
                  display_name: lang !== "en" && compTrans ? compTrans : c.component_name_snapshot || c.food_name,
                  photo_url: c.food_photo_url || null,
                  modification_rules: rulesMap[c.id] || []
                };
              });
              const itemTrans = item.dmi_translated_name || (lang !== "en" ? translationService.translateText(item.name_en_snapshot, lang) : null);
              const itemObj = {
                ...item,
                display_name: lang !== "en" && itemTrans ? itemTrans : item.name_en_snapshot || "Daily Thali",
                components
              };
              items.push(itemObj);
              allItems.push(itemObj);
            }
            publishedMenusWithItems.push({
              ...menu,
              items
            });
          }
          const addonsRes = await db.query(
            `SELECT fi.*, fc.name_en as category_name, ac.name as addon_category_name,
                ct.translated_name, ct.translated_description
         FROM food_items fi
         LEFT JOIN food_categories fc ON fc.id = fi.category_id
         LEFT JOIN addon_categories ac ON ac.id = fi.addon_category_id
         LEFT JOIN content_translations ct ON ct.content_id = fi.id AND ct.content_type = 'food_item' AND ct.language_code = $2
         WHERE fi.restaurant_id = $1 AND fi.is_active = TRUE AND fi.is_visible = TRUE AND fi.is_available = TRUE
           AND (fi.addon_category_id IS NULL OR ac.is_visible = TRUE)
         ORDER BY fi.id ASC`,
            [restaurantId, lang]
          );
          const addons = addonsRes.rows.map((a) => {
            const transName = a.translated_name || (lang !== "en" ? translationService.translateText(a.name_en, lang) : null);
            const transDesc = a.translated_description || (lang !== "en" ? translationService.translateText(a.description_en, lang) : null);
            return {
              ...a,
              display_name: lang !== "en" && transName ? transName : a.name_en,
              display_description: lang !== "en" && transDesc ? transDesc : a.description_en,
              photo_url: a.photo_url || null
            };
          });
          return res.json({
            success: true,
            restaurant,
            menus: publishedMenusWithItems,
            menu: {
              id: publishedMenusWithItems[0]?.id,
              menu_date: publishedMenusWithItems[0]?.menu_date,
              items: allItems,
              addons
            }
          });
        } catch (error3) {
          console.error("Customer getTodayMenu error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching today's menu" });
        }
      }, "getTodayMenu"),
      // 4. Place Order
      placeOrder: /* @__PURE__ */ __name(async (req, res) => {
        const client = await db.getClient();
        try {
          const {
            items,
            // array of { daily_menu_item_id, quantity, adjustments: [{ component_id, type, amount, description }] }
            addons,
            // array of { food_item_id, quantity }
            delivery_address,
            // object: { recipient_name, phone, address_line, landmark, latitude, longitude }
            delivery_instructions,
            payment_method,
            // 'cash' or 'upi'
            transaction_ref,
            // optional UPI transaction reference / UTR
            order_lat,
            // optional: order-time GPS latitude
            order_lng,
            // optional: order-time GPS longitude
            location_source
            // optional: 'device_gps' or 'saved_address'
          } = req.body;
          if (!payment_method || !["cash", "upi"].includes(payment_method)) {
            return res.status(400).json({ success: false, message: "Valid payment method ('cash' or 'upi') is required" });
          }
          if (!delivery_address || !delivery_address.address_line || !delivery_address.recipient_name) {
            return res.status(400).json({ success: false, message: "Complete delivery address is required" });
          }
          if ((!items || items.length === 0) && (!addons || addons.length === 0)) {
            return res.status(400).json({ success: false, message: "Your order must contain at least one item" });
          }
          const cpRes = await client.query(
            "SELECT restaurant_id FROM customer_profiles WHERE user_id = $1",
            [req.user.id]
          );
          if (cpRes.rowCount === 0 || !cpRes.rows[0].restaurant_id) {
            return res.status(400).json({ success: false, message: "No restaurant linked to customer account" });
          }
          const restaurantId = cpRes.rows[0].restaurant_id;
          const restRes = await client.query(
            "SELECT * FROM restaurants WHERE id = $1 AND approval_status = 'approved'",
            [restaurantId]
          );
          if (restRes.rowCount === 0) {
            return res.status(400).json({ success: false, message: "Restaurant is not approved or currently inactive" });
          }
          const restaurant = restRes.rows[0];
          if (payment_method === "upi" && !restaurant.upi_id) {
            return res.status(400).json({
              success: false,
              message: "Online UPI payment is not configured for this restaurant. Please choose Cash on Delivery."
            });
          }
          await client.query("BEGIN");
          const todayStr = getTodayDateString();
          const anyMenuRes = await client.query(
            "SELECT id FROM daily_menus WHERE restaurant_id = $1 AND (menu_date = $2 OR menu_date = (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata')::DATE OR menu_date = CURRENT_DATE) AND status = 'published' LIMIT 1",
            [restaurantId, todayStr]
          );
          if (anyMenuRes.rowCount === 0) {
            await client.query("ROLLBACK");
            return res.status(400).json({
              success: false,
              message: "Today's menu is no longer available for ordering"
            });
          }
          let calculatedSubtotal = 0;
          const orderItemsToInsert = [];
          if (Array.isArray(items)) {
            for (const itm of items) {
              const qty = parseInt(itm.quantity, 10);
              if (isNaN(qty) || qty <= 0) continue;
              const dmiRes = await client.query(
                `SELECT dmi.* FROM daily_menu_items dmi
             JOIN daily_menus dm ON dm.id = dmi.daily_menu_id
             WHERE dmi.id = $1 AND dm.restaurant_id = $2
             AND (dm.menu_date = $3 OR dm.menu_date = (CURRENT_TIMESTAMP AT TIME ZONE 'Asia/Kolkata')::DATE OR dm.menu_date = CURRENT_DATE)
             AND dm.status = 'published' AND dmi.is_available = TRUE`,
                [itm.daily_menu_item_id, restaurantId, todayStr]
              );
              if (dmiRes.rowCount === 0) {
                await client.query("ROLLBACK");
                return res.status(400).json({
                  success: false,
                  message: `Thali item #${itm.daily_menu_item_id} is unavailable`
                });
              }
              const dmi = dmiRes.rows[0];
              let itemUnitPrice = parseFloat(dmi.price);
              let adjustmentsTotal = 0;
              const validAdjustments = [];
              if (Array.isArray(itm.adjustments)) {
                for (const adj of itm.adjustments) {
                  const ruleRes = await client.query(
                    `SELECT * FROM daily_menu_modification_rules 
                 WHERE daily_menu_item_id = $1 AND component_id = $2 AND modification_type = $3 AND is_allowed = TRUE`,
                    [dmi.id, adj.component_id, adj.type]
                  );
                  if (ruleRes.rowCount > 0) {
                    const rule = ruleRes.rows[0];
                    const adjAmount = parseFloat(rule.price_adjustment);
                    adjustmentsTotal += adjAmount;
                    validAdjustments.push({
                      adjustment_type: adjAmount < 0 ? "discount" : "extra_charge",
                      description_snapshot: `${rule.modification_type} adjustment`,
                      amount: Math.abs(adjAmount)
                    });
                  }
                }
              }
              const effectiveUnitPrice = Math.max(0, itemUnitPrice + adjustmentsTotal);
              const lineSubtotal = effectiveUnitPrice * qty;
              calculatedSubtotal += lineSubtotal;
              orderItemsToInsert.push({
                item_type: "thali",
                daily_menu_item_id: dmi.id,
                food_item_id: null,
                item_name_snapshot: dmi.name_en_snapshot,
                quantity: qty,
                unit_price: effectiveUnitPrice,
                subtotal: lineSubtotal,
                adjustments: validAdjustments
              });
            }
          }
          if (Array.isArray(addons)) {
            for (const ad of addons) {
              const qty = parseInt(ad.quantity, 10);
              if (isNaN(qty) || qty <= 0) continue;
              const fiRes = await client.query(
                "SELECT * FROM food_items WHERE id = $1 AND restaurant_id = $2 AND is_available = TRUE AND is_active = TRUE AND is_visible = TRUE",
                [ad.food_item_id, restaurantId]
              );
              if (fiRes.rowCount === 0) {
                await client.query("ROLLBACK");
                return res.status(400).json({
                  success: false,
                  message: `Addon item #${ad.food_item_id} is unavailable`
                });
              }
              const fi = fiRes.rows[0];
              const unitPrice = parseFloat(fi.price);
              const lineSubtotal = unitPrice * qty;
              calculatedSubtotal += lineSubtotal;
              const fiPieces = parseInt(fi.pieces, 10) > 0 ? parseInt(fi.pieces, 10) : 1;
              const nameSnapshot = fiPieces > 1 ? `${fi.name_en} (${fiPieces} pcs)` : fi.name_en;
              orderItemsToInsert.push({
                item_type: "extra_item",
                daily_menu_item_id: null,
                food_item_id: fi.id,
                item_name_snapshot: nameSnapshot,
                quantity: qty,
                unit_price: unitPrice,
                subtotal: lineSubtotal,
                adjustments: []
              });
            }
          }
          if (orderItemsToInsert.length === 0) {
            await client.query("ROLLBACK");
            return res.status(400).json({ success: false, message: "No valid items selected for order" });
          }
          const deliveryCharge = 0;
          const discountAmount = 0;
          const totalAmount = calculatedSubtotal + deliveryCharge - discountAmount;
          const validLat = typeof order_lat === "number" && order_lat >= -90 && order_lat <= 90 ? order_lat : null;
          const validLng = typeof order_lng === "number" && order_lng >= -180 && order_lng <= 180 ? order_lng : null;
          const hasGps = validLat !== null && validLng !== null;
          const orderRes = await client.query(
            `INSERT INTO orders 
          (customer_id, restaurant_id, order_status, delivery_address_snapshot, delivery_instructions, subtotal, discount_amount, delivery_charge, total_amount, customer_lat, customer_lng, location_source)
         VALUES ($1, $2, 'pending', $3, $4, $5, $6, $7, $8, $9, $10, $11)
         RETURNING *`,
            [
              req.user.id,
              restaurantId,
              JSON.stringify(delivery_address),
              delivery_instructions ? delivery_instructions.trim() : null,
              calculatedSubtotal,
              discountAmount,
              deliveryCharge,
              totalAmount,
              hasGps ? validLat : null,
              hasGps ? validLng : null,
              hasGps ? location_source || "device_gps" : delivery_address?.latitude ? "saved_address" : null
            ]
          );
          const order = orderRes.rows[0];
          for (const item of orderItemsToInsert) {
            const oiRes = await client.query(
              `INSERT INTO order_items 
            (order_id, item_type, daily_menu_item_id, food_item_id, item_name_snapshot, quantity, unit_price, subtotal)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
              [
                order.id,
                item.item_type,
                item.daily_menu_item_id,
                item.food_item_id,
                item.item_name_snapshot,
                item.quantity,
                item.unit_price,
                item.subtotal
              ]
            );
            const orderItemId = oiRes.rows[0].id;
            for (const adj of item.adjustments) {
              await client.query(
                `INSERT INTO order_item_price_adjustments (order_item_id, adjustment_type, description_snapshot, amount)
             VALUES ($1, $2, $3, $4)`,
                [orderItemId, adj.adjustment_type, adj.description_snapshot, adj.amount]
              );
            }
          }
          let paymentRecord = null;
          if (payment_method === "cash") {
            const pRes = await client.query(
              `INSERT INTO payments 
            (order_id, payment_method, payment_status, verification_status, amount)
           VALUES ($1, 'cash', 'pending', 'not_required', $2) RETURNING *`,
              [order.id, totalAmount]
            );
            paymentRecord = pRes.rows[0];
          } else {
            const pRes = await client.query(
              `INSERT INTO payments 
            (order_id, payment_method, payment_status, verification_status, amount, provider_name, provider_transaction_id)
           VALUES ($1, 'upi', 'pending', 'pending', $2, 'Direct UPI', $3) RETURNING *`,
              [order.id, totalAmount, transaction_ref ? transaction_ref.trim() : null]
            );
            paymentRecord = pRes.rows[0];
          }
          try {
            await NotificationService.notifyOrderPlaced(client, {
              order: { ...order, payment_method },
              restaurant,
              customer: req.user
            });
          } catch (notifErr) {
            console.error("Error creating order placed notifications:", notifErr);
          }
          await client.query("COMMIT");
          let upiUri = null;
          if (payment_method === "upi" && restaurant.upi_id) {
            const encName = encodeURIComponent(restaurant.name);
            const encNote = encodeURIComponent(`Order #${order.id} Dream Thali`);
            upiUri = `upi://pay?pa=${restaurant.upi_id}&pn=${encName}&am=${totalAmount.toFixed(2)}&cu=INR&tn=${encNote}`;
          }
          return res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            order,
            payment: paymentRecord,
            upi_uri: upiUri,
            restaurant_phone: restaurant.contact_phone
          });
        } catch (error3) {
          await client.query("ROLLBACK");
          console.error("Customer placeOrder error:", error3);
          return res.status(500).json({ success: false, message: "Error processing order" });
        } finally {
          client.release();
        }
      }, "placeOrder"),
      // 5. Customer Orders List & Details
      getOrders: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const ordersRes = await db.query(
            `SELECT o.*, r.name as restaurant_name, r.contact_phone as restaurant_phone,
                p.payment_method, p.payment_status, p.verification_status, p.refund_status
         FROM orders o
         JOIN restaurants r ON r.id = o.restaurant_id
         LEFT JOIN payments p ON p.order_id = o.id
         WHERE o.customer_id = $1
         ORDER BY o.created_at DESC`,
            [req.user.id]
          );
          const orderIds = ordersRes.rows.map((o) => o.id);
          let itemsMap = {};
          if (orderIds.length > 0) {
            const itemsRes = await db.query(
              `SELECT oi.* 
           FROM order_items oi
           WHERE oi.order_id = ANY($1)`,
              [orderIds]
            );
            itemsRes.rows.forEach((itm) => {
              if (!itemsMap[itm.order_id]) itemsMap[itm.order_id] = [];
              itemsMap[itm.order_id].push(itm);
            });
          }
          const orders = ordersRes.rows.map((o) => ({
            ...o,
            items: itemsMap[o.id] || []
          }));
          return res.json({ success: true, orders });
        } catch (error3) {
          console.error("Customer getOrders error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching past orders" });
        }
      }, "getOrders"),
      getOrderById: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const orderRes = await db.query(
            `SELECT o.*, r.name as restaurant_name, r.contact_phone as restaurant_phone, r.upi_id,
                p.payment_method, p.payment_status, p.verification_status, p.refund_status
         FROM orders o
         JOIN restaurants r ON r.id = o.restaurant_id
         LEFT JOIN payments p ON p.order_id = o.id
         WHERE o.id = $1 AND o.customer_id = $2`,
            [id, req.user.id]
          );
          if (orderRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Order not found" });
          }
          const order = orderRes.rows[0];
          const itemsRes = await db.query(
            "SELECT * FROM order_items WHERE order_id = $1",
            [order.id]
          );
          return res.json({
            success: true,
            order: {
              ...order,
              items: itemsRes.rows
            }
          });
        } catch (error3) {
          console.error("Customer getOrderById error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching order details" });
        }
      }, "getOrderById"),
      confirmUpiPayment: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const orderId = parseInt(req.params.id, 10);
          const { transaction_ref } = req.body;
          const orderRes = await db.query(
            "SELECT * FROM orders WHERE id = $1 AND customer_id = $2",
            [orderId, req.user.id]
          );
          if (orderRes.rowCount === 0) {
            return res.status(404).json({ success: false, message: "Order not found" });
          }
          await db.query(
            `UPDATE payments
         SET transaction_reference = COALESCE($1, transaction_reference),
             updated_at = NOW()
         WHERE order_id = $2 AND payment_method = 'upi'`,
            [transaction_ref ? transaction_ref.trim() : null, orderId]
          );
          return res.json({
            success: true,
            message: "Payment reference submitted successfully"
          });
        } catch (error3) {
          console.error("Customer confirmUpiPayment error:", error3);
          return res.status(500).json({ success: false, message: "Error updating payment" });
        }
      }, "confirmUpiPayment")
    };
    module.exports = CustomerController;
  }
});

// controllers/notificationController.js
var require_notificationController = __commonJS({
  "controllers/notificationController.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var NotificationService = require_notificationService();
    var NotificationController = {
      getNotifications: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const unreadOnly = req.query.unread === "true";
          const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 50));
          const offset = Math.max(0, parseInt(req.query.offset, 10) || 0);
          const result = await NotificationService.getUserNotifications(null, {
            userId: req.user.id,
            unreadOnly,
            limit,
            offset
          });
          return res.json({
            success: true,
            notifications: result.notifications,
            total: result.total,
            unread: result.unread
          });
        } catch (error3) {
          console.error("getNotifications error:", error3);
          return res.status(500).json({ success: false, message: "Error fetching notifications" });
        }
      }, "getNotifications"),
      markAsRead: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { id } = req.params;
          const updated = await NotificationService.markAsRead(null, {
            notificationId: id,
            userId: req.user.id
          });
          if (!updated) {
            return res.status(404).json({ success: false, message: "Notification not found" });
          }
          return res.json({
            success: true,
            message: "Notification marked as read",
            notification: updated
          });
        } catch (error3) {
          console.error("markAsRead error:", error3);
          return res.status(500).json({ success: false, message: "Error updating notification" });
        }
      }, "markAsRead"),
      markAllAsRead: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const result = await NotificationService.markAllAsRead(null, {
            userId: req.user.id
          });
          return res.json({
            success: true,
            message: "All notifications marked as read",
            markedCount: result.markedCount
          });
        } catch (error3) {
          console.error("markAllAsRead error:", error3);
          return res.status(500).json({ success: false, message: "Error updating notifications" });
        }
      }, "markAllAsRead"),
      registerDeviceToken: /* @__PURE__ */ __name(async (req, res) => {
        try {
          const { token, platform: platform2 = "android" } = req.body;
          if (!token || typeof token !== "string" || !token.trim()) {
            return res.status(400).json({ success: false, message: "Device token is required" });
          }
          const saved = await NotificationService.registerDeviceToken(null, {
            userId: req.user.id,
            token: token.trim(),
            platform: platform2
          });
          return res.status(201).json({
            success: true,
            message: "Device token registered successfully",
            device_token: saved
          });
        } catch (error3) {
          console.error("registerDeviceToken error:", error3);
          return res.status(500).json({ success: false, message: "Error registering device token" });
        }
      }, "registerDeviceToken")
    };
    module.exports = NotificationController;
  }
});

// controllers/appController.js
var require_appController = __commonJS({
  "controllers/appController.js"(exports) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { Readable } = require_stream2();
    var { getR2Bucket, headApkFromR2, getApkFromR2 } = require_r2StorageService();
    var { getEnv } = require_runtimeEnv();
    var APK_FILENAME = "app-release.apk";
    function getConfiguredReleaseUrl(envOverride = null) {
      const env2 = envOverride || getEnv();
      const raw = String(env2 && env2.APP_RELEASE_URL || "").trim();
      if (!raw) {
        return null;
      }
      try {
        const parsed = new URL(raw);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
          return null;
        }
        return parsed.toString();
      } catch (_) {
        return null;
      }
    }
    __name(getConfiguredReleaseUrl, "getConfiguredReleaseUrl");
    function isBrowserPageRequest(req) {
      if (req.query?.direct === "1" || req.query?.raw === "1") {
        return false;
      }
      const accept = String(req.headers?.accept || "");
      return accept.includes("text/html");
    }
    __name(isBrowserPageRequest, "isBrowserPageRequest");
    function renderOneShotDownloadPage() {
      return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dream Thali \u2014 Downloading App</title>
  <style>
    body { font-family: Arial, sans-serif; background: #fff9f6; color: #222; margin: 0; padding: 32px 16px; display: flex; justify-content: center; align-items: center; min-height: 85vh; }
    .card { max-width: 440px; width: 100%; background: #fff; border: 1px solid #f0dfd6; border-radius: 14px; padding: 28px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); text-align: center; }
    h1 { color: #FF6B2C; font-size: 22px; margin-top: 0; }
    p { line-height: 1.5; color: #444; font-size: 15px; }
    .btn { display: inline-block; margin-top: 14px; padding: 12px 22px; background: #FF6B2C; color: #fff; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 14px; }
    .note { margin-top: 16px; font-size: 13px; color: #777; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Dream Thali App</h1>
    <p id="status">Starting your download...</p>
    <a id="manual-link" class="btn" href="/api/app/download?direct=1" download="app-release.apk">Download APK</a>
    <p class="note">Once the download begins, you can safely close this tab.</p>
  </div>
  <script>
    (function () {
      var key = "dream_thali_apk_download_started";
      var statusEl = document.getElementById("status");
      var directUrl = "/api/app/download?direct=1";

      function startDownloadOnce() {
        var link = document.createElement("a");
        link.href = directUrl;
        link.setAttribute("download", "app-release.apk");
        link.style.display = "none";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, "1");
        startDownloadOnce();
        statusEl.textContent = "Your download has started. Open app-release.apk from your notifications or Downloads folder to install.";
        setTimeout(function () {
          try {
            window.close();
          } catch (_) {}
        }, 1500);
      } else {
        statusEl.textContent = "Download was already started in this tab. Tap below only if you need to download it again.";
      }
    })();
  <\/script>
</body>
</html>`;
    }
    __name(renderOneShotDownloadPage, "renderOneShotDownloadPage");
    exports.getAppVersion = async (req, res) => {
      try {
        const r2Bucket = getR2Bucket(req);
        const r2Head = await headApkFromR2(r2Bucket);
        if (r2Head) {
          return res.status(200).json({
            success: true,
            available: true,
            fileName: APK_FILENAME,
            fileSize: r2Head.size,
            downloadUrl: "/api/app/download"
          });
        }
        const releaseUrl = getConfiguredReleaseUrl();
        if (releaseUrl) {
          return res.status(200).json({
            success: true,
            available: true,
            fileName: APK_FILENAME,
            downloadUrl: "/api/app/download"
          });
        }
        return res.status(200).json({
          success: true,
          available: false,
          message: "No app release is currently available."
        });
      } catch (err) {
        console.error("Failed to check app release status:", err.code || err.message);
        return res.status(500).json({
          success: false,
          message: "Unable to check app release status."
        });
      }
    };
    exports.downloadApp = async (req, res) => {
      try {
        const r2Bucket = getR2Bucket(req);
        const r2Head = await headApkFromR2(r2Bucket);
        const releaseUrl = !r2Head ? getConfiguredReleaseUrl() : null;
        if (!r2Head && !releaseUrl) {
          return res.status(404).json({
            success: false,
            message: "The latest app release is currently unavailable."
          });
        }
        if (isBrowserPageRequest(req)) {
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.setHeader("Cache-Control", "no-store");
          return res.status(200).send(renderOneShotDownloadPage());
        }
        if (!r2Head && releaseUrl) {
          return res.redirect(302, releaseUrl);
        }
        const r2Obj = await getApkFromR2(r2Bucket);
        if (!r2Obj || !r2Obj.body) {
          return res.status(404).json({
            success: false,
            message: "The latest app release is currently unavailable."
          });
        }
        res.setHeader("Content-Type", "application/vnd.android.package-archive");
        res.setHeader("Content-Disposition", `attachment; filename="${APK_FILENAME}"`);
        if (typeof r2Obj.size === "number") {
          res.setHeader("Content-Length", r2Obj.size);
        }
        if (r2Obj.body instanceof Uint8Array || Buffer.isBuffer(r2Obj.body)) {
          return res.status(200).send(Buffer.from(r2Obj.body));
        }
        const nodeStream = typeof r2Obj.body.getReader === "function" ? Readable.fromWeb(r2Obj.body) : r2Obj.body;
        const cleanup = /* @__PURE__ */ __name(() => {
          if (typeof nodeStream.destroy === "function" && !nodeStream.destroyed) {
            nodeStream.destroy();
          }
        }, "cleanup");
        req.on("aborted", cleanup);
        res.on("close", () => {
          if (!res.writableEnded) {
            cleanup();
          }
        });
        nodeStream.on("error", (err) => {
          console.error("Error streaming app release from R2:", err.code || err.message);
          cleanup();
          if (!res.headersSent) {
            return res.status(500).json({
              success: false,
              message: "Failed to download the latest app release."
            });
          }
          if (!res.destroyed) {
            res.destroy();
          }
        });
        nodeStream.pipe(res);
      } catch (err) {
        console.error("Failed to initiate app download:", err.code || err.message);
        if (!res.headersSent) {
          return res.status(500).json({
            success: false,
            message: "Failed to download the latest app release."
          });
        }
      }
    };
    exports.APK_FILENAME = APK_FILENAME;
    exports.getConfiguredReleaseUrl = getConfiguredReleaseUrl;
    exports.isBrowserPageRequest = isBrowserPageRequest;
    exports.renderOneShotDownloadPage = renderOneShotDownloadPage;
  }
});

// src/honoApp.js
var require_honoApp = __commonJS({
  "src/honoApp.js"(exports, module) {
    init_modules_watch_stub();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
    init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
    init_performance2();
    var { Hono } = require_cjs();
    var { cors } = require_cors();
    var { adapt } = require_honoAdapter();
    var { createRequestDb } = require_db();
    var { runWithRequestContext } = require_runtimeEnv();
    var { createRateLimitMiddleware } = require_rateLimit();
    var authenticate = require_auth();
    var {
      requireAdmin,
      requireOwnerOrStaff,
      requireOwnerOnly,
      requireManagerOrAbove,
      requireRiderOrAbove,
      requireCustomer
    } = require_roles();
    var {
      handleSingleImageUpload,
      validateRequestImages
    } = require_upload();
    var AuthController = require_authController();
    var AdminController = require_adminController();
    var OwnerController = require_ownerController();
    var CustomerController = require_customerController();
    var NotificationController = require_notificationController();
    var AppController = require_appController();
    var MailService = require_mailService();
    var { normalizeEmail, isValidEmail } = require_validation();
    var { getR2Bucket, uploadImageToR2, getImageFromR2 } = require_r2StorageService();
    function createHonoApp2() {
      const app2 = new Hono();
      app2.use(
        "*",
        cors({
          origin: "*",
          allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
          allowHeaders: ["Content-Type", "Authorization"]
        })
      );
      app2.use("*", async (c, next) => {
        const requestDb = createRequestDb(c.env);
        try {
          await runWithRequestContext({ env: c.env || {}, db: requestDb }, async () => {
            await next();
          });
        } finally {
          await requestDb.close();
        }
      });
      app2.onError((err, c) => {
        console.error("Unhandled Worker error:", err);
        return c.json(
          {
            success: false,
            message: "An internal server error occurred"
          },
          500
        );
      });
      async function handleImageGet(c) {
        try {
          const folder = c.req.param("folder");
          const file = c.req.param("file");
          const r2Bucket = getR2Bucket(c.env);
          const result = await getImageFromR2(r2Bucket, folder, file);
          if (!result || !result.object || !result.object.body) {
            return c.json({ success: false, message: "Image not found" }, 404);
          }
          const headers = new Headers({
            "Content-Type": result.contentType,
            "Cache-Control": result.cacheControl
          });
          if (typeof result.object.size === "number") {
            headers.set("Content-Length", String(result.object.size));
          }
          return new Response(result.object.body, { status: 200, headers });
        } catch (err) {
          console.error("Image retrieval error:", err.message);
          return c.json({ success: false, message: "Error retrieving image" }, 500);
        }
      }
      __name(handleImageGet, "handleImageGet");
      app2.get("/uploads/:folder/:file", handleImageGet);
      app2.get("/api/uploads/:folder/:file", handleImageGet);
      app2.get("/api/health", (c) => {
        return c.json({
          status: "healthy",
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          service: "Dream Thali API"
        });
      });
      app2.get("/api/health/mail", (c) => {
        const mailConfig = MailService.getDiagnosticSummary(c.env);
        return c.json(
          {
            success: mailConfig.configured,
            mailConfig
          },
          mailConfig.configured ? 200 : 503
        );
      });
      const testEmailRateLimit = createRateLimitMiddleware({
        keyPrefix: "test_email",
        maxHits: 10,
        windowMs: 15 * 60 * 1e3,
        message: "Too many test email requests. Please wait a few minutes."
      });
      const handleTestEmail = adapt(testEmailRateLimit, async (req, res) => {
        const rawTo = String(req.query.email || req.query.to || "").trim();
        const to = normalizeEmail(rawTo);
        if (!to || !isValidEmail(to)) {
          return res.status(400).json({
            success: false,
            message: "Please provide a valid email in the URL query parameter, e.g. ?email=you@example.com"
          });
        }
        const mailConfig = MailService.getDiagnosticSummary(req.env);
        if (!mailConfig.configured) {
          return res.status(503).json({
            success: false,
            message: "Mail service is not configured on the server (check GMAIL_USER and GOOGLE_* OAuth variables).",
            mailConfig
          });
        }
        try {
          const info3 = await MailService.sendMail({
            to,
            subject: "Dream Thali \u2014 Gmail API Test Email",
            text: `Hello!

This is a test email from the Dream Thali backend sent at ${(/* @__PURE__ */ new Date()).toISOString()} via Gmail API (OAuth 2.0 over HTTPS).

\u2014 Dream Thali`,
            html: `<div style="font-family: Arial, sans-serif; max-width: 520px; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #FF6B2C; margin-top: 0;">Dream Thali Gmail API Test</h2>
          <p>Your backend Gmail API OAuth 2.0 email configuration is working!</p>
          <p style="font-size: 13px; color: #666;">Sent at: ${(/* @__PURE__ */ new Date()).toISOString()}</p>
        </div>`
          });
          return res.json({
            success: true,
            message: `Test email sent successfully to ${to}`,
            to,
            messageId: info3?.messageId || null,
            mailConfig
          });
        } catch (err) {
          console.error("Test email delivery failed:", err.message);
          return res.status(502).json({
            success: false,
            message: "Failed to send test email",
            error: err.message,
            mailConfig
          });
        }
      });
      app2.get("/api/test-email", handleTestEmail);
      app2.get("/api/health/test-email", handleTestEmail);
      app2.get("/recovery", (c) => {
        return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Dream Thali \u2014 Password Recovery</title>
  <style>
    body { font-family: Arial, sans-serif; background: #fff9f6; color: #222; margin: 0; padding: 32px 16px; }
    .card { max-width: 460px; margin: 0 auto; background: #fff; border: 1px solid #f0dfd6; border-radius: 14px; padding: 28px; box-shadow: 0 4px 16px rgba(0,0,0,0.05); }
    h1 { color: #FF6B2C; font-size: 22px; margin-top: 0; }
    p { line-height: 1.5; color: #444; }
    .tip { background: #FFF4EE; border-left: 4px solid #FF6B2C; padding: 12px 14px; border-radius: 6px; font-size: 14px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Dream Thali Password Recovery</h1>
    <p>Copy the 6-digit verification code from your email and enter it in the <strong>Reset Password</strong> screen inside the Dream Thali app.</p>
    <div class="tip">For your security, recovery codes expire in 10 minutes and are never placed in web links.</div>
  </div>
</body>
</html>`);
      });
      app2.get("/api/app/version", adapt(AppController.getAppVersion));
      app2.get("/api/app/download", async (c) => {
        const r2Bucket = getR2Bucket(c.env);
        const { headApkFromR2, getApkFromR2 } = require_r2StorageService();
        const r2Head = await headApkFromR2(r2Bucket);
        const releaseUrl = !r2Head ? AppController.getConfiguredReleaseUrl(c.env) : null;
        if (!r2Head && !releaseUrl) {
          return c.json(
            { success: false, message: "The latest app release is currently unavailable." },
            404
          );
        }
        const direct = c.req.query("direct") === "1" || c.req.query("raw") === "1";
        const accept = c.req.header("accept") || "";
        if (!direct && accept.includes("text/html")) {
          return new Response(AppController.renderOneShotDownloadPage(), {
            status: 200,
            headers: {
              "Content-Type": "text/html; charset=utf-8",
              "Cache-Control": "no-store"
            }
          });
        }
        if (!r2Head && releaseUrl) {
          return c.redirect(releaseUrl, 302);
        }
        const r2Obj = await getApkFromR2(r2Bucket);
        if (!r2Obj || !r2Obj.body) {
          return c.json(
            { success: false, message: "The latest app release is currently unavailable." },
            404
          );
        }
        const headers = new Headers({
          "Content-Type": "application/vnd.android.package-archive",
          "Content-Disposition": `attachment; filename="${AppController.APK_FILENAME}"`
        });
        if (typeof r2Obj.size === "number") {
          headers.set("Content-Length", String(r2Obj.size));
        }
        return new Response(r2Obj.body, { status: 200, headers });
      });
      const recoveryRateLimit = createRateLimitMiddleware({
        keyPrefix: "auth_recovery",
        maxHits: 15,
        windowMs: 15 * 60 * 1e3,
        message: "Too many recovery requests. Please try again later."
      });
      app2.post(
        "/api/auth/avatar",
        adapt(
          handleSingleImageUpload(null, "avatar", async (req, res) => {
            if (!req.file) {
              return res.status(400).json({ success: false, message: "No avatar image provided" });
            }
            try {
              const uploaded = await uploadImageToR2(getR2Bucket(req), req.file, {
                folder: "avatars",
                entityPrefix: "user",
                entityId: "guest"
              });
              return res.status(201).json({ success: true, avatar_url: uploaded.url });
            } catch (err) {
              return res.status(err.statusCode || 500).json({
                success: false,
                message: err.message || "Error uploading avatar"
              });
            }
          })
        )
      );
      app2.post(
        "/api/auth/profile/avatar",
        adapt(authenticate, handleSingleImageUpload(null, "avatar", AuthController.uploadProfileAvatar))
      );
      app2.delete("/api/auth/profile/avatar", adapt(authenticate, AuthController.deleteProfileAvatar));
      app2.post("/api/auth/register", adapt(AuthController.registerCustomer));
      app2.post(
        "/api/auth/register-owner",
        adapt((req, res, next) => {
          if (req.is("multipart/form-data")) {
            const magicErr = validateRequestImages(req);
            if (magicErr) {
              return res.status(400).json({ success: false, message: magicErr });
            }
          }
          return next();
        }, AuthController.registerOwner)
      );
      app2.post("/api/auth/login", adapt(AuthController.login));
      app2.get("/api/auth/me", adapt(authenticate, AuthController.getMe));
      app2.put("/api/auth/profile", adapt(authenticate, AuthController.updateProfile));
      app2.post("/api/auth/email/send-otp", adapt(authenticate, AuthController.sendEmailVerificationOtp));
      app2.post("/api/auth/email/verify-otp", adapt(authenticate, AuthController.verifyEmailOtp));
      app2.post("/api/auth/forgot-password", adapt(recoveryRateLimit, AuthController.forgotPassword));
      app2.post("/api/auth/reset-password", adapt(recoveryRateLimit, AuthController.resetPassword));
      app2.get("/api/admin/restaurants", adapt(authenticate, requireAdmin, AdminController.getRestaurants));
      app2.put("/api/admin/restaurants/:id", adapt(authenticate, requireAdmin, AdminController.updateRestaurantAndOwner));
      app2.post(
        "/api/admin/restaurants/:id/photo",
        adapt(authenticate, requireAdmin, handleSingleImageUpload(null, "photo", AdminController.uploadRestaurantPhoto))
      );
      app2.delete("/api/admin/restaurants/:id/photo", adapt(authenticate, requireAdmin, AdminController.deleteRestaurantPhoto));
      app2.post(
        "/api/admin/restaurants/:id/reset-owner-password",
        adapt(authenticate, requireAdmin, AdminController.resetOwnerPassword)
      );
      app2.post("/api/admin/restaurants/:id/approve", adapt(authenticate, requireAdmin, AdminController.approveRestaurant));
      app2.post("/api/admin/restaurants/:id/status", adapt(authenticate, requireAdmin, AdminController.updateRestaurantStatus));
      app2.post("/api/admin/restaurants/:id/verify-upi", adapt(authenticate, requireAdmin, AdminController.verifyUpi));
      app2.get("/api/admin/stats", adapt(authenticate, requireAdmin, AdminController.getStats));
      app2.get("/api/owner/restaurant", adapt(authenticate, requireOwnerOrStaff, OwnerController.getRestaurant));
      app2.put("/api/owner/restaurant", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.updateRestaurant));
      app2.post(
        "/api/owner/restaurant/photo",
        adapt(
          authenticate,
          requireOwnerOrStaff,
          requireOwnerOnly,
          handleSingleImageUpload(null, "photo", OwnerController.uploadRestaurantPhoto)
        )
      );
      app2.delete(
        "/api/owner/restaurant/photo",
        adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.deleteRestaurantPhoto)
      );
      app2.get("/api/owner/addon-categories", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getAddonCategories));
      app2.post("/api/owner/addon-categories", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createAddonCategory));
      app2.put("/api/owner/addon-categories/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.updateAddonCategory));
      app2.delete("/api/owner/addon-categories/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.deleteAddonCategory));
      app2.patch(
        "/api/owner/addon-categories/:id/visibility",
        adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.toggleAddonCategoryVisibility)
      );
      app2.get("/api/owner/categories", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getCategories));
      app2.post("/api/owner/categories", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createCategory));
      app2.get("/api/owner/catalogue", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getCatalogue));
      app2.post("/api/owner/catalogue", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createFoodItem));
      app2.put("/api/owner/catalogue/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.updateFoodItem));
      app2.delete("/api/owner/catalogue/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.deleteFoodItem));
      app2.patch(
        "/api/owner/catalogue/:id/visibility",
        adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.toggleFoodItemVisibility)
      );
      app2.post(
        "/api/owner/catalogue/:id/photo",
        adapt(
          authenticate,
          requireOwnerOrStaff,
          requireManagerOrAbove,
          handleSingleImageUpload(null, "photo", OwnerController.uploadDishPhoto)
        )
      );
      app2.delete(
        "/api/owner/catalogue/:id/photo",
        adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.deleteDishPhoto)
      );
      app2.get("/api/owner/templates", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getTemplates));
      app2.get("/api/owner/templates/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getTemplateById));
      app2.post("/api/owner/templates", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createTemplate));
      app2.put("/api/owner/templates/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.updateTemplate));
      app2.get("/api/owner/menus", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyMenus));
      app2.get("/api/owner/menus/history", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getMenuHistory));
      app2.get("/api/owner/menus/date/:date", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyMenuByDate));
      app2.get("/api/owner/menus/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyMenuById));
      app2.post("/api/owner/menus/draft", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createDailyMenuDraft));
      app2.put("/api/owner/menus/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.updateDailyMenu));
      app2.post("/api/owner/menus/:id/publish", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.publishDailyMenu));
      app2.post("/api/owner/menus/:id/unpublish", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.unpublishDailyMenu));
      app2.delete("/api/owner/menus/:id", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.deleteDailyMenuDraft));
      app2.get("/api/owner/customers", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getCustomers));
      app2.get("/api/owner/customers/:customerId/details", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getCustomerDetails));
      app2.post("/api/owner/customers/:customerId/collect-payment", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.collectCustomerPayment));
      app2.get("/api/owner/orders", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.getOrders));
      app2.post("/api/owner/orders/manual", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.createManualOrder));
      app2.post("/api/owner/orders/:id/deliver-cod", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.deliverCodOrder));
      app2.post("/api/owner/orders/:id/deliver-pending", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.deliverPendingOrder));
      app2.post("/api/owner/orders/:id/deliver", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.deliverOnlineOrder));
      app2.post("/api/owner/orders/:id/verify-upi", adapt(authenticate, requireOwnerOrStaff, requireRiderOrAbove, OwnerController.verifyUpiPayment));
      app2.post("/api/owner/upi-notification-event", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.processUpiNotificationEvent));
      app2.post("/api/owner/orders/:id/cancel", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.cancelOrder));
      app2.post("/api/owner/orders/:id/revive", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.reviveOrder));
      app2.get("/api/owner/staff", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.getStaff));
      app2.post("/api/owner/staff", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.createStaff));
      app2.put("/api/owner/staff/:id", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.updateStaff));
      app2.post("/api/owner/staff/:id/reset-password", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.resetStaffPassword));
      app2.patch("/api/owner/staff/:id/deactivate", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.deactivateStaff));
      app2.patch("/api/owner/staff/:id/activate", adapt(authenticate, requireOwnerOrStaff, requireOwnerOnly, OwnerController.activateStaff));
      app2.get("/api/owner/reports", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyReports));
      app2.get("/api/owner/reports/daily", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getDailyReports));
      app2.get("/api/owner/reports/orders", adapt(authenticate, requireOwnerOrStaff, requireManagerOrAbove, OwnerController.getOrders));
      app2.get("/api/customer/restaurant", adapt(authenticate, requireCustomer, CustomerController.getLinkedRestaurant));
      app2.get("/api/customer/approved-restaurants", adapt(authenticate, requireCustomer, CustomerController.getApprovedRestaurants));
      app2.post("/api/customer/link-restaurant", adapt(authenticate, requireCustomer, CustomerController.linkRestaurant));
      app2.get("/api/customer/addresses", adapt(authenticate, requireCustomer, CustomerController.getAddresses));
      app2.post("/api/customer/addresses", adapt(authenticate, requireCustomer, CustomerController.addAddress));
      app2.put("/api/customer/addresses/:id", adapt(authenticate, requireCustomer, CustomerController.updateAddress));
      app2.delete("/api/customer/addresses/:id", adapt(authenticate, requireCustomer, CustomerController.deleteAddress));
      app2.get("/api/customer/menu/today", adapt(authenticate, requireCustomer, CustomerController.getTodayMenu));
      app2.post("/api/customer/orders", adapt(authenticate, requireCustomer, CustomerController.placeOrder));
      app2.get("/api/customer/orders", adapt(authenticate, requireCustomer, CustomerController.getOrders));
      app2.get("/api/customer/orders/:id", adapt(authenticate, requireCustomer, CustomerController.getOrderById));
      app2.post("/api/customer/orders/:id/verify-payment", adapt(authenticate, requireCustomer, CustomerController.confirmUpiPayment));
      app2.get("/api/notifications", adapt(authenticate, NotificationController.getNotifications));
      app2.patch("/api/notifications/:id/read", adapt(authenticate, NotificationController.markAsRead));
      app2.post("/api/notifications/read-all", adapt(authenticate, NotificationController.markAllAsRead));
      app2.post("/api/notifications/device-token", adapt(authenticate, NotificationController.registerDeviceToken));
      return app2;
    }
    __name(createHonoApp2, "createHonoApp");
    module.exports = { createHonoApp: createHonoApp2 };
  }
});

// .wrangler/tmp/bundle-IsHduZ/middleware-loader.entry.ts
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();

// .wrangler/tmp/bundle-IsHduZ/middleware-insertion-facade.js
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();

// src/worker.js
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
var { createHonoApp } = require_honoApp();
var app = createHonoApp();
var worker_default = {
  fetch(request, env2, ctx) {
    return app.fetch(request, env2, ctx);
  }
};

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
var drainBody = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-IsHduZ/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = worker_default;

// C:/Users/Daivik/AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/middleware/common.ts
init_modules_watch_stub();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_process();
init_virtual_unenv_global_polyfill_cloudflare_unenv_preset_node_console();
init_performance2();
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env2, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-IsHduZ/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=worker.js.map
